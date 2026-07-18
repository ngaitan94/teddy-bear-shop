<?php
/**
 * Backend configuration
 * Database credentials and app settings.
 * For production: use environment variables or a .env file outside public.
 */

// Prevent direct access if needed
defined('BACKEND_CONFIG') or define('BACKEND_CONFIG', true);

// Database
$config = [
    'db' => [
        'host'     => getenv('DB_HOST')     ?: 'localhost',
        'database' => getenv('DB_NAME')     ?: 'inadaptado_db',
        'username' => getenv('DB_USER')     ?: 'root',
        'password' => getenv('DB_PASS')     ?: '',
        'charset'  => 'utf8mb4',
    ],
    'app' => [
        'timezone' => 'America/Santiago',
        'debug'    => false,
    ],
];

date_default_timezone_set($config['app']['timezone']);

return $config;
