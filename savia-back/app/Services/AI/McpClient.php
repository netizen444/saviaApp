<?php

namespace App\Services\AI;

use GuzzleHttp\Client;
use Illuminate\Support\Facades\Log;

class McpClient
{
    protected $client;
    protected $baseUrl;

    public function __construct()
    {
        $this->client  = new Client();
        $this->baseUrl = env('MCP_SERVER_URL', 'http://localhost:4000');
    }

    public function sendPrompt(string $prompt, array $history = [])
    {
        try {
            $res = $this->client->post("{$this->baseUrl}/invoke", [
                'json'    => ['prompt' => $prompt, 'history' => $history],
                'timeout' => 30,
            ]);

            $body = json_decode($res->getBody(), true);
            return $body['answer'] ?? '[Sin respuesta del MCP]';
        } catch (\Exception $e) {
            Log::error("MCP error: " . $e->getMessage());
            return "[Error: no se pudo obtener respuesta del MCP]";
        }
    }
}
