<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Auth;
use App\Database;
use App\Request;
use App\Response;
use PDO;

/**
 * Account management for the signed-in user: display name, e-mail and
 * password changes, data export, progress reset and account deletion.
 * Sensitive operations require the current password.
 */
final class ProfileController
{
    private const NAME_MAX = 80;

    /** PUT /api/profile — { displayName } (empty string clears it) */
    public function updateName(Request $req): void
    {
        $userId = Auth::requireUserId($req);
        $name = trim((string) $req->input('displayName', ''));
        if (mb_strlen($name) > self::NAME_MAX) {
            Response::error('Display name is too long', 422);
        }

        $stmt = Database::pdo()->prepare('UPDATE users SET display_name = ? WHERE id = ?');
        $stmt->execute([$name === '' ? null : $name, $userId]);

        Response::json(['user' => $this->loadUser($userId)]);
    }

    /** PUT /api/profile/email — { email, password }; returns a fresh token (it embeds the e-mail). */
    public function updateEmail(Request $req): void
    {
        $userId = Auth::requireUserId($req);
        $email = strtolower(trim((string) $req->input('email', '')));
        $password = (string) $req->input('password', '');

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            Response::error('A valid email is required', 422);
        }
        $this->assertPassword($userId, $password);

        $pdo = Database::pdo();
        $taken = $pdo->prepare('SELECT 1 FROM users WHERE email = ? AND id <> ?');
        $taken->execute([$email, $userId]);
        if ($taken->fetchColumn()) {
            Response::error('Email already registered', 409);
        }

        $pdo->prepare('UPDATE users SET email = ? WHERE id = ?')->execute([$email, $userId]);

        Response::json([
            'token' => Auth::issueToken($userId, $email),
            'user' => $this->loadUser($userId),
        ]);
    }

    /** PUT /api/profile/password — { currentPassword, newPassword } */
    public function updatePassword(Request $req): void
    {
        $userId = Auth::requireUserId($req);
        $current = (string) $req->input('currentPassword', '');
        $next = (string) $req->input('newPassword', '');

        if (strlen($next) < 8) {
            Response::error('Password must be at least 8 characters', 422);
        }
        $this->assertPassword($userId, $current);
        if (hash_equals($current, $next)) {
            Response::error('New password must differ from the current one', 422);
        }

        Database::pdo()
            ->prepare('UPDATE users SET password_hash = ? WHERE id = ?')
            ->execute([password_hash($next, PASSWORD_BCRYPT), $userId]);

        Response::json(['ok' => true]);
    }

    /** GET /api/profile/export — everything stored about the user, as JSON. */
    public function export(Request $req): void
    {
        $userId = Auth::requireUserId($req);
        $pdo = Database::pdo();

        $attempts = $pdo->prepare('SELECT taken_at, mode, total, correct, duration_sec, domains_json FROM attempts WHERE user_id = ? ORDER BY taken_at');
        $attempts->execute([$userId]);
        $missed = $pdo->prepare('SELECT question_id, count, last_missed, streak, interval_days, ease_factor, due_date FROM missed WHERE user_id = ?');
        $missed->execute([$userId]);
        $stats = $pdo->prepare('SELECT task_id, correct, total FROM task_stats WHERE user_id = ?');
        $stats->execute([$userId]);
        $themes = $pdo->prepare('SELECT theme, correct, total FROM theme_stats WHERE user_id = ?');
        $themes->execute([$userId]);

        $seen = $pdo->prepare('SELECT question_id, times, last_seen FROM question_seen WHERE user_id = ?');
        $seen->execute([$userId]);

        Response::json([
            'exportedAt' => gmdate('c'),
            'user' => $this->loadUser($userId),
            'attempts' => array_map(static fn (array $r): array => [
                'date' => (int) $r['taken_at'],
                'mode' => $r['mode'],
                'total' => (int) $r['total'],
                'correct' => (int) $r['correct'],
                'durationSec' => $r['duration_sec'] !== null ? (int) $r['duration_sec'] : null,
                'domains' => json_decode((string) $r['domains_json'], true),
            ], $attempts->fetchAll(PDO::FETCH_ASSOC)),
            'missedQuestions' => $missed->fetchAll(PDO::FETCH_ASSOC),
            'taskStats' => $stats->fetchAll(PDO::FETCH_ASSOC),
            'agileThemeStats' => $themes->fetchAll(PDO::FETCH_ASSOC),
            'seenQuestions' => $seen->fetchAll(PDO::FETCH_ASSOC),
        ]);
    }

    /** DELETE /api/profile/progress — { password }: wipe quiz history, spaced repetition and stats. */
    public function resetProgress(Request $req): void
    {
        $userId = Auth::requireUserId($req);
        $this->assertPassword($userId, (string) $req->input('password', ''));

        $pdo = Database::pdo();
        $pdo->beginTransaction();
        foreach (['attempts', 'missed', 'task_stats', 'theme_stats', 'question_seen', 'study_plans'] as $table) {
            $pdo->prepare("DELETE FROM $table WHERE user_id = ?")->execute([$userId]);
        }
        $pdo->commit();

        Response::json(['ok' => true]);
    }

    /** DELETE /api/profile — { password }: permanently delete the account (FKs cascade user data). */
    public function deleteAccount(Request $req): void
    {
        $userId = Auth::requireUserId($req);
        $this->assertPassword($userId, (string) $req->input('password', ''));

        Database::pdo()->prepare('DELETE FROM users WHERE id = ?')->execute([$userId]);

        Response::noContent();
    }

    /** @return array{id:int,email:string,displayName:?string,createdAt:string} */
    public static function userPayload(array $row): array
    {
        return [
            'id' => (int) $row['id'],
            'email' => $row['email'],
            'displayName' => $row['display_name'] ?? null,
            'createdAt' => $row['created_at'] ?? null,
        ];
    }

    private function loadUser(int $userId): array
    {
        $stmt = Database::pdo()->prepare('SELECT id, email, display_name, created_at FROM users WHERE id = ?');
        $stmt->execute([$userId]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        if (!$row) {
            Response::error('User not found', 404);
        }
        return self::userPayload($row);
    }

    /** Re-authenticate for sensitive actions. 403 (not 401) so the client doesn't treat it as an expired session. */
    private function assertPassword(int $userId, string $password): void
    {
        $stmt = Database::pdo()->prepare('SELECT password_hash FROM users WHERE id = ?');
        $stmt->execute([$userId]);
        $hash = $stmt->fetchColumn();
        if (!is_string($hash) || $password === '' || !password_verify($password, $hash)) {
            Response::error('Current password is incorrect', 403);
        }
    }
}
