<?php

declare(strict_types=1);

/**
 * Apply the schema and (re)seed content from the JSON files in db/seed/.
 * Non-destructive to user data: only content tables are cleared and refilled.
 *
 * Run inside the DDEV web container:
 *   ddev exec php db/migrate.php
 */

use App\Database;

require __DIR__ . '/../src/bootstrap.php';

$pdo = Database::pdo();

echo "→ Applying schema…\n";
applySchema($pdo, __DIR__ . '/schema.sql');

echo "→ Ensuring newer columns on existing tables…\n";
ensureColumn($pdo, 'users', 'display_name', 'VARCHAR(80) NULL');
ensureColumn($pdo, 'concepts', 'traps_fr', 'MEDIUMTEXT NULL');
ensureColumn($pdo, 'concepts', 'traps_en', 'MEDIUMTEXT NULL');
ensureColumn($pdo, 'questions', 'correct_multiple', 'JSON NULL');
ensureColumn($pdo, 'questions', 'case_id', 'VARCHAR(32) NULL');
ensureColumn($pdo, 'questions', 'case_index', 'TINYINT UNSIGNED NULL');
ensureColumn($pdo, 'questions', 'case_total', 'TINYINT UNSIGNED NULL');
ensureColumn($pdo, 'questions', 'exhibit_json', 'MEDIUMTEXT NULL');
ensureColumn($pdo, 'questions', 'matching_json', 'MEDIUMTEXT NULL');
ensureColumn($pdo, 'questions', 'approach', "VARCHAR(12) NOT NULL DEFAULT 'general'");
ensureColumn($pdo, 'questions', 'agile_theme', 'VARCHAR(16) NULL');
ensureColumn($pdo, 'questions', 'case_scenario_fr', 'TEXT NULL');
ensureColumn($pdo, 'questions', 'case_scenario_en', 'TEXT NULL');
ensureColumn($pdo, 'question_options', 'note_fr', 'TEXT NULL');
ensureColumn($pdo, 'question_options', 'note_en', 'TEXT NULL');

echo "→ Migrating legacy per-task stats (ECO 2021 → ECO 2026)…\n";
remapLegacyTaskStats($pdo);

// Questions already in the review queue were necessarily seen before question_seen existed.
$pdo->exec('INSERT IGNORE INTO question_seen (user_id, question_id, times, last_seen)
            SELECT user_id, question_id, count, last_missed FROM missed');

echo "→ Seeding content…\n";
seedContent($pdo, __DIR__ . '/seed');

echo "✓ Migration complete.\n";

/** Execute a .sql file statement by statement. */
function applySchema(PDO $pdo, string $file): void
{
    $sql = file_get_contents($file);
    if ($sql === false) {
        throw new RuntimeException("Cannot read $file");
    }
    // Strip ALL "--" comments (full-line and trailing/inline) before splitting,
    // because a comment may itself contain a ';'. The schema has no ';' inside
    // string values, so splitting on ';' is then safe.
    $sql = preg_replace('/--[^\r\n]*/', '', $sql) ?? $sql;
    foreach (explode(';', $sql) as $statement) {
        $statement = trim($statement);
        if ($statement !== '') {
            $pdo->exec($statement);
        }
    }
}

/**
 * CREATE TABLE IF NOT EXISTS does not alter existing tables, so columns added
 * to schema.sql after a database was first created must be back-filled here.
 */
function ensureColumn(PDO $pdo, string $table, string $column, string $definition): void
{
    $stmt = $pdo->prepare(
        'SELECT COUNT(*) FROM information_schema.columns
          WHERE table_schema = DATABASE() AND table_name = ? AND column_name = ?'
    );
    $stmt->execute([$table, $column]);
    if ((int) $stmt->fetchColumn() === 0) {
        $pdo->exec("ALTER TABLE $table ADD COLUMN $column $definition");
        echo "  added $table.$column\n";
    }
}

function seedContent(PDO $pdo, string $seedDir): void
{
    $ecoTasks = loadJson("$seedDir/eco_tasks.json");
    $questions = loadJson("$seedDir/questions.json");
    $concepts = loadJson("$seedDir/concepts.json");
    $glossary = loadJson("$seedDir/glossary.json");

    $pdo->exec('SET FOREIGN_KEY_CHECKS = 0');
    // DELETE (not TRUNCATE) because these tables are FK targets.
    foreach (['question_options', 'questions', 'eco_tasks', 'concepts', 'glossary'] as $table) {
        $pdo->exec("DELETE FROM $table");
    }

    $pdo->beginTransaction();

    $ecoStmt = $pdo->prepare(
        'INSERT INTO eco_tasks (id, domain, label_fr, label_en) VALUES (?, ?, ?, ?)'
    );
    foreach ($ecoTasks as $t) {
        $ecoStmt->execute([$t['id'], $t['domain'], $t['label']['fr'], $t['label']['en']]);
    }
    echo "  eco_tasks: " . count($ecoTasks) . "\n";

    $qStmt = $pdo->prepare(
        'INSERT INTO questions
           (id, domain, difficulty, eco_task_id, correct, correct_multiple, question_fr, question_en, explanation_fr, explanation_en,
            case_id, case_index, case_total, case_scenario_fr, case_scenario_en, exhibit_json, matching_json, approach, agile_theme)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );
    $oStmt = $pdo->prepare(
        'INSERT INTO question_options (question_id, position, text_fr, text_en, note_fr, note_en) VALUES (?, ?, ?, ?, ?, ?)'
    );
    $optionCount = 0;
    foreach ($questions as $q) {
        $qStmt->execute([
            $q['id'],
            $q['domain'],
            $q['difficulty'],
            $q['ecoTask'] ?? null,
            (int) $q['correct'],
            isset($q['correctMultiple']) ? json_encode($q['correctMultiple']) : null,
            $q['question']['fr'],
            $q['question']['en'],
            $q['explanation']['fr'],
            $q['explanation']['en'],
            $q['case']['id'] ?? null,
            $q['case']['index'] ?? null,
            $q['case']['total'] ?? null,
            $q['case']['scenario']['fr'] ?? null,
            $q['case']['scenario']['en'] ?? null,
            isset($q['exhibit']) ? json_encode($q['exhibit'], JSON_UNESCAPED_UNICODE) : null,
            isset($q['matching']) ? json_encode($q['matching'], JSON_UNESCAPED_UNICODE) : null,
            $q['approach'] ?? 'general',
            $q['agileTheme'] ?? null,
        ]);
        foreach ($q['options'] as $i => $opt) {
            $oStmt->execute([$q['id'], $i, $opt['fr'], $opt['en'], $opt['note']['fr'] ?? null, $opt['note']['en'] ?? null]);
            $optionCount++;
        }
    }
    echo "  questions: " . count($questions) . " (options: $optionCount)\n";

    $cStmt = $pdo->prepare(
        'INSERT INTO concepts
           (id, category, title_fr, title_en, summary_fr, summary_en, body_fr, body_en,
            details_fr, details_en, examples_fr, examples_en, traps_fr, traps_en)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );
    foreach ($concepts as $c) {
        $cStmt->execute([
            $c['id'],
            $c['category'],
            $c['title']['fr'], $c['title']['en'],
            $c['summary']['fr'], $c['summary']['en'],
            $c['body']['fr'], $c['body']['en'],
            $c['details']['fr'] ?? null, $c['details']['en'] ?? null,
            $c['examples']['fr'] ?? null, $c['examples']['en'] ?? null,
            $c['traps']['fr'] ?? null, $c['traps']['en'] ?? null,
        ]);
    }
    echo "  concepts: " . count($concepts) . "\n";

    $gStmt = $pdo->prepare(
        'INSERT INTO glossary (id, category, term_fr, term_en, definition_fr, definition_en)
         VALUES (?, ?, ?, ?, ?, ?)'
    );
    foreach ($glossary as $g) {
        $gStmt->execute([
            $g['id'],
            $g['category'],
            $g['term']['fr'], $g['term']['en'],
            $g['definition']['fr'], $g['definition']['en'],
        ]);
    }
    echo "  glossary: " . count($glossary) . "\n";

    $pdo->commit();
    $pdo->exec('SET FOREIGN_KEY_CHECKS = 1');
}

/** @return array<int,array<string,mixed>> */
function loadJson(string $file): array
{
    $raw = file_get_contents($file);
    if ($raw === false) {
        throw new RuntimeException("Missing seed file: $file (run `node scripts/gen-seed.mjs` first)");
    }
    $data = json_decode($raw, true);
    if (!is_array($data)) {
        throw new RuntimeException("Invalid JSON in $file");
    }
    return $data;
}

/**
 * The ECO moved from 35 tasks (2021) to 26 (July 2026). User accuracy per ECO task
 * (task_stats) is cumulative, so on a database that still holds the 2021 task ids we fold
 * the old rows into the closest 2026 task instead of discarding user progress. Detected by
 * the presence of the retired id 'people-14'; idempotent (no-op afterwards).
 */
function remapLegacyTaskStats(PDO $pdo): void
{
    $legacy = $pdo->query("SELECT COUNT(*) FROM eco_tasks WHERE id = 'people-14'")->fetchColumn();
    if ((int) $legacy === 0) {
        echo "  nothing to migrate\n";
        return;
    }
    $map = [
        'people-01' => 'people-02', 'people-02' => 'people-03', 'people-03' => 'people-03', 'people-04' => 'people-03',
        'people-05' => 'people-07', 'people-06' => 'people-03', 'people-07' => 'business-04', 'people-08' => 'people-05',
        'people-09' => 'people-04', 'people-10' => 'people-01', 'people-11' => 'people-03', 'people-12' => 'people-02',
        'people-13' => 'people-05', 'people-14' => 'people-03',
        'process-01' => 'process-09', 'process-02' => 'people-08', 'process-03' => 'business-05', 'process-04' => 'people-04',
        'process-05' => 'process-06', 'process-06' => 'process-08', 'process-07' => 'process-07', 'process-08' => 'process-02',
        'process-09' => 'process-01', 'process-10' => 'business-03', 'process-11' => 'process-05', 'process-12' => 'process-09',
        'process-13' => 'process-01', 'process-14' => 'business-01', 'process-15' => 'business-04', 'process-16' => 'people-07',
        'process-17' => 'process-10',
        'business-01' => 'business-02', 'business-02' => 'process-03', 'business-03' => 'business-08', 'business-04' => 'business-07',
    ];
    $rows = $pdo->query('SELECT user_id, task_id, correct, total FROM task_stats')->fetchAll(PDO::FETCH_ASSOC);
    $folded = [];
    foreach ($rows as $r) {
        $new = $map[$r['task_id']] ?? null;
        if ($new === null) {
            continue;
        }
        $key = $r['user_id'] . '|' . $new;
        $folded[$key] ??= ['user_id' => (int) $r['user_id'], 'task_id' => $new, 'correct' => 0, 'total' => 0];
        $folded[$key]['correct'] += (int) $r['correct'];
        $folded[$key]['total'] += (int) $r['total'];
    }
    $pdo->exec('SET FOREIGN_KEY_CHECKS = 0');
    $pdo->beginTransaction();
    $pdo->exec('DELETE FROM task_stats');
    $ins = $pdo->prepare('INSERT INTO task_stats (user_id, task_id, correct, total) VALUES (?, ?, ?, ?)');
    foreach ($folded as $f) {
        $ins->execute([$f['user_id'], $f['task_id'], $f['correct'], $f['total']]);
    }
    $pdo->commit();
    $pdo->exec('SET FOREIGN_KEY_CHECKS = 1');
    echo '  folded ' . count($rows) . ' legacy rows into ' . count($folded) . " ECO 2026 rows\n";
}
