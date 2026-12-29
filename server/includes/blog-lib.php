<?php
// Shared code of the blog pages (blogs.php, blog.php, blog-sitemap.php).
// .htaccess blocks this folder in the browser; PHP includes it from disk.

const MMW_SITE_URL = 'https://www.mahindramachine.com';
const MMW_SITE_NAME = 'Mohindra Machine';
// The domain exactly as it is added in the blog panel.
const MMW_BLOG_DOMAIN = 'mahindramachine.com';
define('MMW_BLOG_API', rtrim(getenv('BLOG_API_BASE_URL') ?: 'https://blog-backend.mohindramachine.tech', '/'));

function blog_url($slug)
{
    return '/blog/' . rawurlencode((string) $slug);
}

function blogs_url($page = 1, $category = '')
{
    $query = [];
    if ($category !== '') $query['category'] = $category;
    if ($page > 1) $query['page'] = (int) $page;
    return '/blog' . ($query ? '?' . http_build_query($query) : '');
}

/** GET a JSON API URL. Answers are cached for 5 minutes so the pages stay fast. */
function api_get($url, $ttl = 300)
{
    $dir = __DIR__ . '/../cache/blog';
    $file = $dir . '/' . md5($url) . '.json';
    if ($ttl > 0 && is_file($file) && filemtime($file) > time() - $ttl) {
        $cached = json_decode((string) @file_get_contents($file), true);
        if (is_array($cached)) return $cached;
    }
    $body = false;
    $code = 0;
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 12, CURLOPT_CONNECTTIMEOUT => 6, CURLOPT_HTTPHEADER => ['Accept: application/json']]);
        $body = curl_exec($ch);
        $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
    } else {
        $body = @file_get_contents($url);
        $code = $body === false ? 0 : 200;
    }
    $GLOBALS['mmwApiStatus'] = $code;
    $data = ($body !== false && $code >= 200 && $code < 300) ? json_decode($body, true) : null;
    if (is_array($data)) {
        if ($ttl > 0 && (is_dir($dir) || @mkdir($dir, 0750, true))) @file_put_contents($file, json_encode($data), LOCK_EX);
        return $data;
    }
    // API down: an old copy is better than an empty page.
    if (is_file($file)) {
        $cached = json_decode((string) @file_get_contents($file), true);
        if (is_array($cached)) return $cached;
    }
    return null;
}

function e($value)
{
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
}

function blog_feed_url($page = 1, $limit = 9, $category = '')
{
    $url = MMW_BLOG_API . '/api/blogs/public/' . rawurlencode(MMW_BLOG_DOMAIN) . '?page=' . (int) $page . '&limit=' . (int) $limit;
    if ($category !== '') $url .= '&category=' . rawurlencode($category);
    return $url;
}

/** Short description for a card: the blog's excerpt, else the start of its content. */
function excerpt($blog, $max = 120)
{
    $text = trim($blog['excerpt'] ?? '');
    if (!$text) $text = trim(html_entity_decode(strip_tags($blog['content'] ?? ''), ENT_QUOTES, 'UTF-8'));
    $text = trim(preg_replace('/\s+/u', ' ', $text));
    return mb_strlen($text) > $max ? rtrim(mb_substr($text, 0, $max - 3)) . '...' : $text;
}

/** Estimated reading time in minutes (about 200 words a minute). */
function read_time($blog)
{
    $words = str_word_count(strip_tags((string) ($blog['content'] ?? '')));
    return max(1, (int) ceil($words / 200));
}

function blog_date($blog)
{
    $t = strtotime($blog['publishedAt'] ?? $blog['publishDate'] ?? $blog['createdAt'] ?? 'now');
    return $t ?: time();
}

/** Meta tags + JSON-LD for the <head>; printed by includes/site-header.php as $mmwHead. */
function mmw_head(array $o)
{
    $title = $o['title'];
    $desc = mb_substr(trim(preg_replace('/\s+/u', ' ', (string) ($o['description'] ?? ''))), 0, 300);
    $url = $o['canonical'];
    $image = $o['image'] ?? (MMW_SITE_URL . '/images/machines/rotogravure-printing-machines.webp');
    $robots = $o['robots'] ?? 'index, follow, max-image-preview:large, max-snippet:-1';
    $h = '<title>' . e($title) . '</title>' . "\n"
        . '<meta name="description" content="' . e($desc) . '"/>' . "\n"
        . (!empty($o['keywords']) ? '<meta name="keywords" content="' . e($o['keywords']) . '"/>' . "\n" : '')
        . '<meta name="robots" content="' . e($robots) . '"/>' . "\n"
        . '<link rel="canonical" href="' . e($url) . '"/>' . "\n"
        . (!empty($o['prev']) ? '<link rel="prev" href="' . e($o['prev']) . '"/>' . "\n" : '')
        . (!empty($o['next']) ? '<link rel="next" href="' . e($o['next']) . '"/>' . "\n" : '')
        . '<meta property="og:type" content="' . e($o['ogType'] ?? 'website') . '"/>' . "\n"
        . '<meta property="og:site_name" content="' . e(MMW_SITE_NAME) . '"/>' . "\n"
        . '<meta property="og:locale" content="en_IN"/>' . "\n"
        . '<meta property="og:title" content="' . e($o['ogTitle'] ?? $title) . '"/>' . "\n"
        . '<meta property="og:description" content="' . e($o['ogDescription'] ?? $desc) . '"/>' . "\n"
        . '<meta property="og:url" content="' . e($url) . '"/>' . "\n"
        . '<meta property="og:image" content="' . e($image) . '"/>' . "\n"
        . '<meta name="twitter:card" content="summary_large_image"/>' . "\n"
        . '<meta name="twitter:title" content="' . e($o['ogTitle'] ?? $title) . '"/>' . "\n"
        . '<meta name="twitter:description" content="' . e($o['ogDescription'] ?? $desc) . '"/>' . "\n"
        . '<meta name="twitter:image" content="' . e($image) . '"/>' . "\n"
        . '<link rel="stylesheet" href="/css/blog.css?v=' . @filemtime(__DIR__ . '/../css/blog.css') . '"/>' . "\n";
    foreach (($o['jsonld'] ?? []) as $ld) {
        $h .= '<script type="application/ld+json">' . json_encode($ld, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) . '</script>' . "\n";
    }
    return $h;
}

function breadcrumb_ld(array $items)
{
    $list = [];
    foreach (array_values($items) as $i => $item) {
        $list[] = ['@type' => 'ListItem', 'position' => $i + 1, 'name' => $item[0], 'item' => MMW_SITE_URL . ($item[1] === '/' ? '' : $item[1])];
    }
    return ['@context' => 'https://schema.org', '@type' => 'BreadcrumbList', 'itemListElement' => $list];
}

/** Prints the site's header (doctype, <head>, top bar, menu). $mmwHead must be set. */
function mmw_site_header($mmwHead)
{
    include __DIR__ . '/site-header.php';
}

function mmw_site_footer()
{
    include __DIR__ . '/site-footer.php';
}
