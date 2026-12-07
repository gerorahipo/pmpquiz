<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Auth;
use App\Database;
use App\Questions;
use App\Request;
use App\Response;
use PDO;

/**
 * Public content endpoints: the question bank (with the same draw logic the
 * client used to run against IndexedDB), concepts, glossary and ECO tasks.
 */
final class ContentController
{
    /** ECO 2026 exam ratios over 180 questions: People 33%, Process 41%, Business Environment 26%. */
    private const EXAM_DISTRIBUTION = ['people' => 60, 'process' => 74, 'business' => 46];
    private const EXAM_TOTAL = 180;
    /** ECO 2026: about 60 % of the exam is agile or hybrid (108 of 180), spread over the domains. */
    private const EXAM_AGILE = ['people' => 36, 'process' => 44, 'business' => 28];
    private const IS_AGILE = "approach IN ('agile','hybrid')";
    /** Questions per theme in the agile diagnostic. */
    private const DIAGNOSTIC_PER_THEME = 3;
    /** Number of multi-question case studies drawn per domain in a mock exam. */
    private const EXAM_CASES = ['people' => 2, 'process' => 3, 'business' => 2];

    /** Signed-in learner, when there is one: random draws then serve unseen questions first. */
    private ?int $userId = null;

    public function questions(Request $req): void
    {
        $this->userId = Auth::optionalUserId($req);
        $pdo = Database::pdo();
        $mode = $req->query('mode');
        $task = $req->query('task');
        $tasks = $req->query('tasks');
        $difficulty = $req->query('difficulty');
        $limit = (int) ($req->query('limit') ?? '0');

        $ids = $req->query('ids');
        $agile = $req->query('agile');
        $isDraw = true;

        if ($ids !== null && $ids !== '') {
            $rows = $this->drawByIds($pdo, array_values(array_filter(array_map('trim', explode(',', $ids)))));
        } elseif ($agile !== null && $agile !== '') {
            $rows = $this->drawAgile($pdo, $agile, $limit > 0 ? min($limit, 60) : 15);
        } elseif ($tasks !== null && $tasks !== '') {
            $taskIds = array_values(array_filter(array_map('trim', explode(',', $tasks))));
            $rows = $this->drawByTasks($pdo, $taskIds, $limit > 0 ? $limit : 15);
        } elseif ($task !== null && $task !== '') {
            $rows = $this->drawByTask($pdo, $task, $limit > 0 ? $limit : 15);
        } elseif ($mode === 'exam') {
            $rows = $this->drawExam($pdo);
        } elseif ($mode === 'easy') {
            $rows = $this->drawByDifficulty($pdo, 'easy', random_int(10, 15));
        } elseif ($mode === 'medium') {
            $rows = $this->drawByDifficulty($pdo, 'medium', 50);
        } elseif ($mode === 'expert') {
            $rows = $this->drawByDifficulty($pdo, 'hard', 120);
        } elseif ($difficulty !== null && in_array($difficulty, ['easy', 'medium', 'hard'], true)) {
            $rows = $this->drawByDifficulty($pdo, $difficulty, $limit > 0 ? $limit : 50);
        } else {
            $isDraw = false; // the whole bank, in its stored order
            $rows = $pdo->query('SELECT * FROM questions')->fetchAll(PDO::FETCH_ASSOC);
        }

        // Draws come back sorted unseen-first; mix them again (the exam already shuffles its blocks).
        if ($isDraw && $mode !== 'exam') {
            shuffle($rows);
        }

        // Explicit id lists (drills) keep every requested question; random draws keep their size.
        $trim = $ids === null || $ids === '';
        Response::json(Questions::hydrate($pdo, $this->keepCasesTogether($pdo, $rows, $trim)));
    }

    public function concepts(Request $req): void
    {
        $rows = Database::pdo()->query('SELECT * FROM concepts')->fetchAll(PDO::FETCH_ASSOC);
        $out = array_map(static function (array $r): array {
            $concept = [
                'id' => $r['id'],
                'category' => $r['category'],
                'title' => ['fr' => $r['title_fr'], 'en' => $r['title_en']],
                'summary' => ['fr' => $r['summary_fr'], 'en' => $r['summary_en']],
                'body' => ['fr' => $r['body_fr'], 'en' => $r['body_en']],
            ];
            if ($r['details_fr'] !== null || $r['details_en'] !== null) {
                $concept['details'] = ['fr' => $r['details_fr'], 'en' => $r['details_en']];
            }
            if ($r['examples_fr'] !== null || $r['examples_en'] !== null) {
                $concept['examples'] = ['fr' => $r['examples_fr'], 'en' => $r['examples_en']];
            }
            if (($r['traps_fr'] ?? null) !== null || ($r['traps_en'] ?? null) !== null) {
                $concept['traps'] = ['fr' => $r['traps_fr'], 'en' => $r['traps_en']];
            }
            return $concept;
        }, $rows);
        Response::json($out);
    }

    public function glossary(Request $req): void
    {
        $rows = Database::pdo()->query('SELECT * FROM glossary')->fetchAll(PDO::FETCH_ASSOC);
        $out = array_map(static fn (array $r): array => [
            'id' => $r['id'],
            'category' => $r['category'],
            'term' => ['fr' => $r['term_fr'], 'en' => $r['term_en']],
            'definition' => ['fr' => $r['definition_fr'], 'en' => $r['definition_en']],
        ], $rows);
        Response::json($out);
    }

    public function ecoTasks(Request $req): void
    {
        $rows = Database::pdo()->query('SELECT * FROM eco_tasks')->fetchAll(PDO::FETCH_ASSOC);
        $out = array_map(static fn (array $r): array => [
            'id' => $r['id'],
            'domain' => $r['domain'],
            'label' => ['fr' => $r['label_fr'], 'en' => $r['label_en']],
        ], $rows);
        Response::json($out);
    }

    /** FROM clause of a draw: the questions, joined to what the learner has already answered. */
    private function from(): string
    {
        return $this->userId === null
            ? 'questions'
            : 'questions LEFT JOIN question_seen s ON s.question_id = questions.id AND s.user_id = ' . $this->userId;
    }

    /** ORDER BY of a draw: never answered first, then the longest ago (by day), random within each. */
    private function order(): string
    {
        return $this->userId === null
            ? 'RAND()'
            : 's.last_seen IS NOT NULL, FLOOR(s.last_seen / 86400000), RAND()';
    }

    /**
     * Explicit question ids (e.g. the "frequent confusions" drills).
     * @param string[] $ids
     * @return array<int,array<string,mixed>>
     */
    private function drawByIds(PDO $pdo, array $ids): array
    {
        $ids = array_slice($ids, 0, 60);
        if ($ids === []) {
            return [];
        }
        $placeholders = implode(',', array_fill(0, count($ids), '?'));
        $stmt = $pdo->prepare("SELECT * FROM questions WHERE id IN ($placeholders) ORDER BY RAND()");
        $stmt->execute($ids);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /** @return array<int,array<string,mixed>> */
    private function drawByDifficulty(PDO $pdo, string $difficulty, int $count): array
    {
        $stmt = $pdo->prepare("SELECT questions.* FROM {$this->from()} WHERE difficulty = ? ORDER BY {$this->order()} LIMIT ?");
        $stmt->bindValue(1, $difficulty);
        $stmt->bindValue(2, $count, PDO::PARAM_INT);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /** @return array<int,array<string,mixed>> */
    private function drawByTask(PDO $pdo, string $taskId, int $count): array
    {
        $stmt = $pdo->prepare("SELECT questions.* FROM {$this->from()} WHERE eco_task_id = ? ORDER BY {$this->order()} LIMIT ?");
        $stmt->bindValue(1, $taskId);
        $stmt->bindValue(2, $count, PDO::PARAM_INT);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Draw from a SET of ECO tasks — used for "drill" practice launched from
     * a concept sheet, which typically maps to several related exam tasks.
     * @param string[] $taskIds
     * @return array<int,array<string,mixed>>
     */
    private function drawByTasks(PDO $pdo, array $taskIds, int $count): array
    {
        if ($taskIds === []) {
            return [];
        }
        $placeholders = implode(',', array_fill(0, count($taskIds), '?'));
        $stmt = $pdo->prepare("SELECT questions.* FROM {$this->from()} WHERE eco_task_id IN ($placeholders) ORDER BY {$this->order()} LIMIT ?");
        $i = 1;
        foreach ($taskIds as $id) {
            $stmt->bindValue($i++, $id);
        }
        $stmt->bindValue($i, $count, PDO::PARAM_INT);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Agile menu: 'all', a comma-separated list of themes, or 'diagnostic' (a few of each theme).
     * @return array<int,array<string,mixed>>
     */
    private function drawAgile(PDO $pdo, string $spec, int $count): array
    {
        if ($spec === 'diagnostic') {
            $rows = [];
            $themes = $pdo->query('SELECT DISTINCT agile_theme FROM questions WHERE agile_theme IS NOT NULL')
                ->fetchAll(PDO::FETCH_COLUMN);
            $stmt = $pdo->prepare(
                "SELECT questions.* FROM {$this->from()} WHERE agile_theme = ? AND case_id IS NULL ORDER BY {$this->order()} LIMIT "
                . self::DIAGNOSTIC_PER_THEME
            );
            foreach ($themes as $theme) {
                $stmt->execute([$theme]);
                array_push($rows, ...$stmt->fetchAll(PDO::FETCH_ASSOC));
            }
            shuffle($rows);
            return $rows;
        }

        $where = 'agile_theme IS NOT NULL';
        $themes = [];
        if ($spec !== 'all') {
            $themes = array_values(array_filter(array_map('trim', explode(',', $spec))));
            if ($themes === []) {
                return [];
            }
            $where = 'agile_theme IN (' . implode(',', array_fill(0, count($themes), '?')) . ')';
        }
        $stmt = $pdo->prepare("SELECT questions.* FROM {$this->from()} WHERE $where ORDER BY {$this->order()} LIMIT ?");
        $i = 1;
        foreach ($themes as $theme) {
            $stmt->bindValue($i++, $theme);
        }
        $stmt->bindValue($i, $count, PDO::PARAM_INT);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Mock exam: exact per-domain quotas, including a few multi-question case studies
     * (whose questions stay contiguous); the rest is filled with standalone questions so that
     * each domain also meets its agile/hybrid quota.
     * @return array<int,array<string,mixed>>
     */
    private function drawExam(PDO $pdo): array
    {
        $blocks = []; // each block = rows that must stay together
        $have = [];
        foreach (self::EXAM_DISTRIBUTION as $domain => $n) {
            $used = 0;
            $usedAgile = 0;
            $caseOrder = $this->userId === null
                ? 'RAND()'
                : 'MAX(s.last_seen) IS NOT NULL, FLOOR(MAX(s.last_seen) / 86400000), RAND()';
            $caseIds = $pdo->prepare(
                "SELECT case_id FROM {$this->from()} WHERE domain = ? AND case_id IS NOT NULL
                  GROUP BY case_id ORDER BY $caseOrder LIMIT ?"
            );
            $caseIds->bindValue(1, $domain);
            $caseIds->bindValue(2, self::EXAM_CASES[$domain] ?? 0, PDO::PARAM_INT);
            $caseIds->execute();
            foreach ($caseIds->fetchAll(PDO::FETCH_COLUMN) as $cid) {
                $rows = $this->caseRows($pdo, (string) $cid);
                if ($used + count($rows) > $n) {
                    continue;
                }
                $blocks[] = $rows;
                $used += count($rows);
                foreach ($rows as $r) {
                    $have[] = $r['id'];
                    $usedAgile += in_array($r['approach'], ['agile', 'hybrid'], true) ? 1 : 0;
                }
            }
            $agile = max(0, min($n - $used, (self::EXAM_AGILE[$domain] ?? 0) - $usedAgile));
            foreach ([self::IS_AGILE => $agile, 'NOT ' . self::IS_AGILE => $n - $used - $agile] as $filter => $wanted) {
                $stmt = $pdo->prepare("SELECT questions.* FROM {$this->from()} WHERE domain = ? AND case_id IS NULL AND $filter ORDER BY {$this->order()} LIMIT ?");
                $stmt->bindValue(1, $domain);
                $stmt->bindValue(2, $wanted, PDO::PARAM_INT);
                $stmt->execute();
                foreach ($stmt->fetchAll(PDO::FETCH_ASSOC) as $row) {
                    $blocks[] = [$row];
                    $have[] = $row['id'];
                }
            }
        }
        // top up from anywhere if a domain pool was short
        $count = array_sum(array_map('count', $blocks));
        if ($count < self::EXAM_TOTAL) {
            $placeholders = $have ? implode(',', array_fill(0, count($have), '?')) : "''";
            $stmt = $pdo->prepare("SELECT questions.* FROM {$this->from()} WHERE case_id IS NULL AND id NOT IN ($placeholders) ORDER BY {$this->order()} LIMIT ?");
            $i = 1;
            foreach ($have as $id) {
                $stmt->bindValue($i++, $id);
            }
            $stmt->bindValue($i, self::EXAM_TOTAL - $count, PDO::PARAM_INT);
            $stmt->execute();
            foreach ($stmt->fetchAll(PDO::FETCH_ASSOC) as $row) {
                $blocks[] = [$row];
            }
        }
        shuffle($blocks);
        return $blocks === [] ? [] : array_merge(...$blocks);
    }

    /**
     * All questions of one case study, in order.
     * @return array<int,array<string,mixed>>
     */
    private function caseRows(PDO $pdo, string $caseId): array
    {
        $stmt = $pdo->prepare('SELECT * FROM questions WHERE case_id = ? ORDER BY case_index');
        $stmt->execute([$caseId]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Whatever the draw mode, a case study is never split: every question drawn from a case
     * brings its siblings along, placed contiguously (in order) where the first one appeared.
     * With $trim, the result keeps the size of the original draw by dropping trailing
     * standalone questions made redundant by the siblings that were added.
     * @param array<int,array<string,mixed>> $rows
     * @return array<int,array<string,mixed>>
     */
    private function keepCasesTogether(PDO $pdo, array $rows, bool $trim = false): array
    {
        $target = count($rows);
        $out = [];
        $done = [];
        foreach ($rows as $row) {
            $cid = $row['case_id'] ?? null;
            if ($cid === null || $cid === '') {
                $out[] = $row;
                continue;
            }
            if (isset($done[$cid])) {
                continue;
            }
            $done[$cid] = true;
            foreach ($this->caseRows($pdo, (string) $cid) as $sibling) {
                $out[] = $sibling;
            }
        }
        if ($trim) {
            for ($i = count($out) - 1; $i >= 0 && count($out) > $target; $i--) {
                $caseId = $out[$i]['case_id'] ?? null;
                if ($caseId === null || $caseId === '') {
                    array_splice($out, $i, 1);
                }
            }
        }
        return $out;
    }
}
