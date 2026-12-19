<?php
/**
 * MCP server for veronicapasqualin.com (Streamable HTTP, stateless, read only).
 * Endpoint: https://veronicapasqualin.com/mcp
 * Tools: search_site, get_page_markdown, get_contact_info.
 * Data: search-index.json and the .md files built by tools/build_markdown.py.
 */

const SITE = 'https://veronicapasqualin.com';
const SERVER_NAME = 'veronicapasqualin-site';
const SERVER_VERSION = '1.0.0';
const PROTOCOL_VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version, Last-Event-ID');
header('Access-Control-Expose-Headers: Mcp-Session-Id, Mcp-Protocol-Version');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}
if ($method === 'GET') {
    // No server-initiated stream. A plain browser visit gets a short description.
    $accept = $_SERVER['HTTP_ACCEPT'] ?? '';
    if (stripos($accept, 'text/event-stream') !== false) {
        http_response_code(405);
        header('Allow: POST, OPTIONS');
        exit;
    }
    header('Content-Type: text/plain; charset=utf-8');
    echo "MCP server of veronicapasqualin.com (Streamable HTTP).\n"
        . "Add this URL to an MCP client: " . SITE . "/mcp\n"
        . "Tools: search_site, get_page_markdown, get_contact_info (read only).\n"
        . "Server card: " . SITE . "/.well-known/mcp/server-card.json\n";
    exit;
}
if ($method !== 'POST') {
    http_response_code(405);
    header('Allow: POST, GET, OPTIONS');
    exit;
}

$raw = file_get_contents('php://input');
$msg = json_decode($raw, true);
if (!is_array($msg)) {
    reply(rpc_error(null, -32700, 'Parse error'));
}
// Batches (2025-03-26) are answered one by one; notifications get no answer.
$isBatch = $msg !== [] && array_keys($msg) === range(0, count($msg) - 1);
$messages = $isBatch ? $msg : [$msg];
$out = [];
foreach ($messages as $m) {
    $r = handle(is_array($m) ? $m : []);
    if ($r !== null) {
        $out[] = $r;
    }
}
if (!$out) {
    http_response_code(202);
    exit;
}
reply($isBatch ? $out : $out[0]);

function reply(array $payload)
{
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function rpc_result($id, $result): array
{
    return ['jsonrpc' => '2.0', 'id' => $id, 'result' => $result];
}

function rpc_error($id, int $code, string $message): array
{
    return ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $message]];
}

function handle(array $m)
{
    $id = $m['id'] ?? null;
    $method = $m['method'] ?? '';
    $params = is_array($m['params'] ?? null) ? $m['params'] : [];
    if (!array_key_exists('id', $m)) {
        return null; // notification, e.g. notifications/initialized
    }
    switch ($method) {
        case 'initialize':
            $asked = $params['protocolVersion'] ?? '';
            $version = in_array($asked, PROTOCOL_VERSIONS, true) ? $asked : PROTOCOL_VERSIONS[0];
            header('Mcp-Protocol-Version: ' . $version);
            return rpc_result($id, [
                'protocolVersion' => $version,
                'capabilities' => ['tools' => ['listChanged' => false]],
                'serverInfo' => [
                    'name' => SERVER_NAME,
                    'title' => 'Veronica Pasqualin: website',
                    'version' => SERVER_VERSION,
                    'websiteUrl' => SITE . '/',
                ],
                'instructions' => 'Read-only access to the website of Veronica Pasqualin, International Performance '
                    . 'Digital Marketing Manager (SEO, PPC, GEO, Agentic AI). Use search_site to find pages, '
                    . 'get_page_markdown to read one, get_contact_info for contact details. Pages are in Italian and English.',
            ]);
        case 'ping':
            return rpc_result($id, (object) []);
        case 'tools/list':
            return rpc_result($id, ['tools' => tool_definitions()]);
        case 'tools/call':
            return rpc_result($id, call_tool($params['name'] ?? '', is_array($params['arguments'] ?? null) ? $params['arguments'] : []));
        case 'resources/list':
            return rpc_result($id, ['resources' => []]);
        case 'prompts/list':
            return rpc_result($id, ['prompts' => []]);
        default:
            return rpc_error($id, -32601, 'Method not found: ' . $method);
    }
}

function tool_definitions(): array
{
    $readOnly = ['readOnlyHint' => true, 'openWorldHint' => false];
    return [
        [
            'name' => 'search_site',
            'title' => 'Search the website',
            'description' => "Search Veronica Pasqualin's website (diary articles, GEO and PPC engineering guides, "
                . 'case studies, profile) and return the best matching pages with URL and summary. '
                . 'Content is in Italian (it) and English (en).',
            'inputSchema' => [
                'type' => 'object',
                'properties' => [
                    'query' => ['type' => 'string', 'description' => "What to look for, e.g. 'Google Ads audit' or 'chunking'"],
                    'language' => ['type' => 'string', 'enum' => ['it', 'en'], 'description' => 'Optional: only pages in this language'],
                    'limit' => ['type' => 'integer', 'minimum' => 1, 'maximum' => 10, 'description' => 'Maximum results (default 5)'],
                ],
                'required' => ['query'],
            ],
            'annotations' => $readOnly,
        ],
        [
            'name' => 'get_page_markdown',
            'title' => 'Read a page as Markdown',
            'description' => "Read a page of veronicapasqualin.com as clean Markdown. Pass its path, e.g. '/diario', "
                . "'/en/diary/google-ads-audit-ai-agents' or '/' for the home page.",
            'inputSchema' => [
                'type' => 'object',
                'properties' => [
                    'path' => ['type' => 'string', 'description' => 'Path or full URL of the page on veronicapasqualin.com'],
                ],
                'required' => ['path'],
            ],
            'annotations' => $readOnly,
        ],
        [
            'name' => 'get_contact_info',
            'title' => 'Contact details',
            'description' => "Get Veronica Pasqualin's contact details and profiles: email, LinkedIn, GitHub and the link to book a call.",
            'inputSchema' => ['type' => 'object', 'properties' => (object) []],
            'annotations' => $readOnly,
        ],
    ];
}

function tool_text(string $text, bool $isError = false): array
{
    $r = ['content' => [['type' => 'text', 'text' => $text]]];
    if ($isError) {
        $r['isError'] = true;
    }
    return $r;
}

function call_tool(string $name, array $args): array
{
    switch ($name) {
        case 'search_site':
            return tool_search((string) ($args['query'] ?? ''), (string) ($args['language'] ?? ''), (int) ($args['limit'] ?? 5));
        case 'get_page_markdown':
            return tool_page((string) ($args['path'] ?? '/'));
        case 'get_contact_info':
            return tool_text(implode("\n", [
                'Veronica Pasqualin, International Performance Digital Marketing Manager (SEO, PPC, GEO, Agentic AI).',
                'Email: pasqualin.veronica@gmail.com',
                'LinkedIn: https://www.linkedin.com/in/veronica-pasqualin/',
                'GitHub: https://github.com/veronicapasqualin',
                'Book a call: https://calendly.com/pasqualin-veronica/let-s-connect',
                'Website: ' . SITE . '/ (English: ' . SITE . '/en)',
            ]));
        default:
            return tool_text('Unknown tool: ' . $name, true);
    }
}

function words(string $s): array
{
    $s = mb_strtolower($s, 'UTF-8');
    if (class_exists('Normalizer')) {
        $s = preg_replace('/\p{Mn}+/u', '', Normalizer::normalize($s, Normalizer::FORM_D));
    }
    return array_values(array_filter(preg_split('/[^\p{L}\p{N}]+/u', $s), fn($w) => mb_strlen($w) > 1));
}

function tool_search(string $query, string $language, int $limit): array
{
    $q = words($query);
    if (!$q) {
        return tool_text('Please give a search query.', true);
    }
    $index = json_decode((string) @file_get_contents(__DIR__ . '/search-index.json'), true);
    if (!is_array($index)) {
        return tool_text('The search index is not available right now.', true);
    }
    $limit = max(1, min($limit ?: 5, 10));
    $hits = [];
    foreach ($index as $p) {
        if ($language !== '' && strpos($p['language'] ?? '', $language) !== 0) {
            continue;
        }
        $title = ' ' . implode(' ', words($p['title'] ?? '')) . ' ';
        $desc = ' ' . implode(' ', words($p['description'] ?? '')) . ' ';
        $body = ' ' . implode(' ', words($p['text'] ?? '')) . ' ';
        $score = 0;
        foreach ($q as $w) {
            if (strpos($title, $w) !== false) $score += 5;
            if (strpos($desc, $w) !== false) $score += 3;
            $score += min(substr_count($body, $w), 10);
        }
        if ($score > 0) {
            $hits[] = [$score, $p];
        }
    }
    if (!$hits) {
        return tool_text('No pages found for: ' . $query);
    }
    usort($hits, fn($a, $b) => $b[0] <=> $a[0]);
    $lines = [];
    foreach (array_slice($hits, 0, $limit) as $i => [$score, $p]) {
        $lines[] = ($i + 1) . '. ' . $p['title'] . "\n   " . $p['url'] . "\n   Markdown: " . SITE . $p['markdown']
            . (($p['description'] ?? '') !== '' ? "\n   " . $p['description'] : '');
    }
    return tool_text(implode("\n\n", $lines));
}

function tool_page(string $path): array
{
    $path = preg_replace('#^https?://[^/]+#i', '', trim($path));
    $path = preg_replace('/[?#].*$/', '', $path);
    $path = '/' . trim($path, '/');
    if (!preg_match('#^/[a-z0-9/_-]*$#i', $path) || strpos($path, '..') !== false) {
        return tool_text('Invalid path. Use search_site to find the right path.', true);
    }
    $file = $path === '/' ? __DIR__ . '/index.md' : __DIR__ . $path . '.md';
    $real = realpath($file);
    if ($real === false || strpos($real, realpath(__DIR__) . DIRECTORY_SEPARATOR) !== 0) {
        return tool_text('No page found at ' . $path . '. Use search_site to find the right path.', true);
    }
    return tool_text((string) file_get_contents($real));
}
