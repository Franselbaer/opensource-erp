<?php
// ci/router.php

/**
 * Router für den PHP-Entwicklungsserver in der CI
 *
 * Bildet die Apache-Konfiguration aus docker/web/apache-http.conf nach:
 *   /api/...   -> backend/api/... (Verzeichnisse über index.php)
 *   alles sonst -> gebautes Frontend (dist/), unbekannte Pfade fallen auf index.html
 *
 * Aufruf (Dokumentenwurzel ist dist/):
 *   php -S 127.0.0.1:8080 -t dist ci/router.php
 */

$root = dirname(__DIR__);
$uri = rawurldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?? '/');

if ($uri === '/api' || strpos($uri, '/api/') === 0) {
    $apiRoot = realpath($root . '/backend/api');
    $target = realpath($apiRoot . substr($uri, 4));
    if ($target !== false && is_dir($target)) {
        $target = is_file($target . '/index.php') ? $target . '/index.php' : false;
    }
    if ($target === false || strpos($target, $apiRoot . '/') !== 0 || substr($target, -4) !== '.php') {
        http_response_code(404);
        header('Content-Type: application/json');
        echo '{"success":false,"text":"Nicht gefunden"}';
        return true;
    }
    $_SERVER['SCRIPT_FILENAME'] = $target;
    $_SERVER['SCRIPT_NAME'] = $_SERVER['PHP_SELF'] = '/api' . substr($target, strlen($apiRoot));
    chdir(dirname($target));
    require $target;
    return true;
}

$static = realpath($root . '/dist' . $uri);
if ($static !== false && is_file($static) && strpos($static, $root . '/dist/') === 0) {
    return false; // PHP-Server liefert die Datei mit passendem Content-Type aus
}
header('Content-Type: text/html; charset=utf-8');
readfile($root . '/dist/index.html');
return true;
