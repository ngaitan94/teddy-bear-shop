<?php
/**
 * CORS headers for API requests from the frontend.
 * Include this at the top of endpoints that accept browser requests.
 */

$allowedOrigin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowedHosts = ['localhost', '127.0.0.1'];
$isLocal = false;
if ($allowedOrigin) {
    $host = parse_url($allowedOrigin, PHP_URL_HOST);
    $isLocal = in_array($host, $allowedHosts, true);
}
if ($allowedOrigin && ($isLocal || str_ends_with($allowedOrigin, '.inadaptado.cl'))) {
    header('Access-Control-Allow-Origin: ' . $allowedOrigin);
}
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Max-Age: 86400');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}
