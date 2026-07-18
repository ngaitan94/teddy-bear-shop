<?php
/**
 * Backend root - no direct access to API info.
 */
http_response_code(404);
header('Content-Type: application/json; charset=utf-8');
echo json_encode(['error' => 'Not Found']);
