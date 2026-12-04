<?php

declare(strict_types=1);

namespace App;

use PDO;

/**
 * Shapes question rows (+ their options) into the JSON structure the client
 * expects: localized text objects and an options array indexed to `correct`.
 */
final class Questions
{
    /**
     * @param array<int,array<string,mixed>> $rows question table rows
     * @return array<int,array<string,mixed>>
     */
    public static function hydrate(PDO $pdo, array $rows): array
    {
        if ($rows === []) {
            return [];
        }
        $ids = array_column($rows, 'id');
        $placeholders = implode(',', array_fill(0, count($ids), '?'));
        $stmt = $pdo->prepare(
            "SELECT question_id, position, text_fr, text_en, note_fr, note_en
               FROM question_options
              WHERE question_id IN ($placeholders)
              ORDER BY question_id, position"
        );
        $stmt->execute($ids);

        $optionsByQuestion = [];
        foreach ($stmt->fetchAll(PDO::FETCH_ASSOC) as $opt) {
            $option = ['fr' => $opt['text_fr'], 'en' => $opt['text_en']];
            if ($opt['note_fr'] !== null || $opt['note_en'] !== null) {
                $option['note'] = ['fr' => $opt['note_fr'] ?? '', 'en' => $opt['note_en'] ?? ''];
            }
            $optionsByQuestion[$opt['question_id']][] = $option;
        }

        $out = [];
        foreach ($rows as $r) {
            $item = [
                'id' => $r['id'],
                'domain' => $r['domain'],
                'difficulty' => $r['difficulty'],
                'question' => ['fr' => $r['question_fr'], 'en' => $r['question_en']],
                'options' => $optionsByQuestion[$r['id']] ?? [],
                'correct' => (int) $r['correct'],
                'explanation' => ['fr' => $r['explanation_fr'], 'en' => $r['explanation_en']],
            ];
            if (!empty($r['eco_task_id'])) {
                $item['ecoTask'] = $r['eco_task_id'];
            }
            $item['approach'] = $r['approach'] ?? 'general';
            if (!empty($r['agile_theme'])) {
                $item['agileTheme'] = $r['agile_theme'];
            }
            if (!empty($r['case_id'])) {
                $item['case'] = [
                    'id' => $r['case_id'],
                    'index' => (int) $r['case_index'],
                    'total' => (int) $r['case_total'],
                    'scenario' => ['fr' => $r['case_scenario_fr'], 'en' => $r['case_scenario_en']],
                ];
            }
            if (!empty($r['exhibit_json'])) {
                $ex = json_decode((string) $r['exhibit_json'], true);
                if (is_array($ex)) {
                    $item['exhibit'] = $ex;
                }
            }
            if (!empty($r['matching_json'])) {
                $matching = json_decode((string) $r['matching_json'], true);
                if (is_array($matching)) {
                    $item['matching'] = $matching;
                }
            }
            if (!empty($r['correct_multiple'])) {
                $decoded = json_decode((string) $r['correct_multiple'], true);
                if (is_array($decoded)) {
                    $item['correctMultiple'] = array_map('intval', $decoded);
                }
            }
            $out[] = $item;
        }
        return $out;
    }
}
