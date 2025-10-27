<?php

namespace App\Services;

use App\Services\AI\McpClient;
use Illuminate\Support\Facades\Cache;

class BotService
{
    protected $mcp;

    public function __construct(McpClient $mcp)
    {
        $this->mcp = $mcp;
    }

    public function generateResponse(string $prompt, string $sessionId)
    {
        // Cargar historial del usuario
        $history = Cache::get("chat_history_{$sessionId}", []);

        // Llamar al MCP server
        $answer = $this->mcp->sendPrompt($prompt, $history);

        // Guardar la interacción en caché
        $history[] = ['role' => 'user', 'content' => $prompt];
        $history[] = ['role' => 'assistant', 'content' => $answer];

        Cache::put("chat_history_{$sessionId}", $history, 3600);

        return $answer;
    }

    public function clearChatHistory(string $sessionId)
    {
        Cache::forget("chat_history_{$sessionId}");
    }
}
