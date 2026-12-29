<?php
// Served as /blog-sitemap.xml (see .htaccess): every published post from the blog panel.
require __DIR__ . '/includes/blog-lib.php';

$urls = [];
$failed = false;
$latest = 0;
for ($page = 1, $pages = 1; $page <= $pages && $page <= 50; $page++) {
    $feed = api_get(blog_feed_url($page, 100));
    if (!is_array($feed)) {
        // 404 = the blog panel works but has no blog for this site yet: a sitemap with only /blog is correct then.
        $failed = ($GLOBALS['mmwApiStatus'] ?? 0) !== 404;
        break;
    }
    $pages = (int) ($feed['pagination']['pages'] ?? 1);
    foreach (($feed['blogs'] ?? []) as $blog) {
        if (empty($blog['slug']) || ($blog['robotsIndex'] ?? 'index') === 'noindex') continue;
        $modified = strtotime($blog['updatedAt'] ?? '') ?: blog_date($blog);
        $latest = max($latest, $modified);
        $urls[] = ['loc' => MMW_SITE_URL . blog_url($blog['slug']), 'lastmod' => date('c', $modified), 'image' => $blog['featuredImage'] ?? ''];
    }
}
// If the blog API is down, answer 503 so Google retries later instead of
// reading an empty sitemap and dropping the blog URLs.
if ($failed && !$urls) {
    http_response_code(503);
    header('Retry-After: 3600');
    exit;
}
header('Content-Type: application/xml; charset=UTF-8');
echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">' . "\n";
echo '<url><loc>' . e(MMW_SITE_URL . '/blog') . '</loc>' . ($latest ? '<lastmod>' . date('c', $latest) . '</lastmod>' : '') . '<changefreq>daily</changefreq><priority>0.8</priority></url>' . "\n";
foreach ($urls as $u) {
    echo '<url><loc>' . e($u['loc']) . '</loc><lastmod>' . $u['lastmod'] . '</lastmod><changefreq>monthly</changefreq><priority>0.7</priority>'
        . ($u['image'] ? '<image:image><image:loc>' . e($u['image']) . '</image:loc></image:image>' : '') . "</url>\n";
}
echo '</urlset>' . "\n";
