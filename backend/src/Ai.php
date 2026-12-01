<?php

declare(strict_types=1);

namespace App;

/**
 * Thin server-side client for the Anthropic Messages API. The API key only ever
 * lives in the server environment (ANTHROPIC_API_KEY); the browser never sees it.
 */
final class Ai
{
    public static function apiKey(): ?string
    {
        $k = Config::env('ANTHROPIC_API_KEY');
        return ($k !== null && trim($k) !== '') ? trim($k) : null;
    }

    public static function model(): string
    {
        return Config::env('AI_MODEL', 'claude-sonnet-5-5') ?? 'claude-sonnet-5-5';
    }

    /** Maximum successful AI calls per user per rolling 24 h. */
    public static function dailyLimit(): int
    {
        return max(1, (int) Config::env('AI_DAILY_LIMIT', '5'));
    }

    /** Maximum tutor replies per user per rolling 24 h (short answers, so a higher cap). */
    public static function tutorLimit(): int
    {
        return max(1, (int) Config::env('AI_TUTOR_DAILY_LIMIT', '30'));
    }

    /**
     * Completion from a single user message or a full message list. Returns the text of the reply.
     * @throws \RuntimeException on transport / API errors (message never contains the key)
     */
    public static function complete(string $system, string|array $user, int $maxTokens = 1800): string
    {
        $key = self::apiKey();
        if ($key === null) {
            throw new \RuntimeException('ai-unavailable');
        }
        $base = rtrim(Config::env('AI_API_URL', 'https://api.anthropic.com') ?? 'https://api.anthropic.com', '/');
        $payload = json_encode([
            'model' => self::model(),
            'max_tokens' => $maxTokens,
            'system' => $system,
            'messages' => is_array($user) ? $user : [['role' => 'user', 'content' => $user]],
        ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

        $ch = curl_init($base . '/v1/messages');
        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => $payload,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 90,
            CURLOPT_CONNECTTIMEOUT => 10,
            CURLOPT_HTTPHEADER => [
                'content-type: application/json',
                'x-api-key: ' . $key,
                'anthropic-version: 2023-06-01',
            ],
        ]);
        $raw = curl_exec($ch);
        $status = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
        $err = curl_error($ch);
        curl_close($ch);

        if ($raw === false) {
            error_log('[ai] transport error: ' . $err);
            throw new \RuntimeException('ai-failed');
        }
        $data = json_decode((string) $raw, true);
        if ($status < 200 || $status >= 300 || !is_array($data)) {
            error_log('[ai] http ' . $status . ': ' . substr((string) $raw, 0, 300));
            throw new \RuntimeException('ai-failed');
        }
        $text = '';
        foreach ($data['content'] ?? [] as $block) {
            if (($block['type'] ?? '') === 'text') {
                $text .= (string) $block['text'];
            }
        }
        if ($text === '') {
            throw new \RuntimeException('ai-failed');
        }
        return $text;
    }

    /** Extract the first JSON object from a model reply (tolerates code fences / chatter). */
    public static function extractJson(string $text): ?array
    {
        $start = strpos($text, '{');
        $end = strrpos($text, '}');
        if ($start === false || $end === false || $end <= $start) {
            return null;
        }
        $decoded = json_decode(substr($text, $start, $end - $start + 1), true);
        return is_array($decoded) ? $decoded : null;
    }
}
