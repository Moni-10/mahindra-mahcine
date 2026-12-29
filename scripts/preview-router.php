<?php
// Local stand-in for .htaccess (no https/www redirect).
$root = $_SERVER['DOCUMENT_ROOT'];
$p = rawurldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?: '/');
function run_php($f) { $_SERVER['SCRIPT_NAME'] = $_SERVER['PHP_SELF'] = '/' . basename($f); chdir(dirname($f)); require $f; }
if (preg_match('#^/(includes|cache|mmw-private)(/|$)|^/(mail-config|smtp-send)\.php|sendmail-log\.txt|/\.ht#i', $p) || strpos($p, '..') !== false) {
    http_response_code(403); echo 'Forbidden'; return true;
}
if ($p !== '/' && substr($p, -1) === '/') { header('Location: ' . rtrim($p, '/'), true, 302); return true; }
if ($p === '/team') { header('Location: /about', true, 302); return true; }
if ($p === '/machines') { header('Location: /our-machines', true, 302); return true; }
if ($p === '/blog') { run_php("$root/blogs.php"); return true; }
if (preg_match('#^/blog/([A-Za-z0-9-]+)$#', $p, $m)) { $_GET['slug'] = $m[1]; run_php("$root/blog.php"); return true; }
if ($p === '/blog-sitemap.xml') { run_php("$root/blog-sitemap.php"); return true; }
if ($p === '/') { header('Content-Type: text/html; charset=utf-8'); readfile("$root/index.html"); return true; }
if (is_file($root . $p)) return false;
header('Content-Type: text/html; charset=utf-8');
if (is_file("$root$p.html")) { readfile("$root$p.html"); return true; }
http_response_code(404); readfile("$root/404.html"); return true;
