<?php
// Blog list. Served at /blog (see .htaccess); posts come from the blog panel API.
require __DIR__ . '/includes/blog-lib.php';

$page = max((int) ($_GET['page'] ?? 1), 1);
$categorySlug = strtolower(preg_replace('/[^a-z0-9-]/i', '', $_GET['category'] ?? ''));
// true shows "N Min Read" next to the date on every card.
$showReadTime = true;

$feed = api_get(blog_feed_url($page, 9, $categorySlug));
$matchedSite = is_array($feed) ? ($feed['website'] ?? null) : null;
$blogs = array_values(is_array($feed) ? ($feed['blogs'] ?? []) : []);
$pagination = is_array($feed) ? ($feed['pagination'] ?? ['page' => $page, 'pages' => 1]) : ['page' => $page, 'pages' => 1];
$pages = max(1, (int) ($pagination['pages'] ?? 1));
$current = max(1, (int) ($pagination['page'] ?? $page));

$categories = [];
if (!empty($matchedSite['_id'])) {
    $catList = api_get(MMW_BLOG_API . '/api/blog-categories?status=active&websiteId=' . rawurlencode($matchedSite['_id']), 3600);
    $categories = is_array($catList) ? $catList : [];
}
$selectedCategory = 'All Categories';
foreach ($categories as $cat) {
    if ($categorySlug !== '' && ($cat['slug'] ?? '') === $categorySlug) $selectedCategory = $cat['name'] ?? $selectedCategory;
}

// A page number past the end, or an unknown category, is not a real page.
if (is_array($feed) && !$blogs && ($page > 1 || $categorySlug !== '')) {
    http_response_code(404);
}

$titleBits = 'Printing & Packaging Machinery Blog | Industrial Insights';
if ($selectedCategory !== 'All Categories') $titleBits = $selectedCategory . ' | Printing & Packaging Machinery Blog';
if ($page > 1) $titleBits .= ' - Page ' . $page;
$canonical = MMW_SITE_URL . blogs_url($page, $categorySlug);

$itemList = [];
foreach ($blogs as $i => $blog) {
    $itemList[] = ['@type' => 'ListItem', 'position' => $i + 1, 'url' => MMW_SITE_URL . blog_url($blog['slug'] ?? '')];
}
$mmwHead = mmw_head([
    'title' => $titleBits,
    'description' => 'Read about printing and packaging machinery, machine selection, manufacturing processes, industrial applications, maintenance tips and industry trends.',
    'keywords' => 'printing machine blog, packaging machinery blog, rotogravure printing process, lamination process, slitting machine guide, coating technology, packaging industry news, industrial machinery maintenance',
    'canonical' => $canonical,
    'robots' => http_response_code() === 404 ? 'noindex, follow' : null,
    'prev' => $current > 1 ? MMW_SITE_URL . blogs_url($current - 1, $categorySlug) : '',
    'next' => $current < $pages ? MMW_SITE_URL . blogs_url($current + 1, $categorySlug) : '',
    'jsonld' => array_filter([
        breadcrumb_ld([['Home', '/'], ['Blog', '/blog']]),
        $itemList ? ['@context' => 'https://schema.org', '@type' => 'CollectionPage', 'name' => 'Blog - ' . MMW_SITE_NAME, 'url' => $canonical,
            'mainEntity' => ['@type' => 'ItemList', 'itemListElement' => $itemList]] : null,
    ]),
]);
mmw_site_header($mmwHead);
?>
<div class="mmw-page-hero">
  <div class="container">
    <h1>Our Blog</h1>
    <p>Guides and insights on printing, packaging and converting machines.</p>
    <div class="crumb">
      <a href="/" title="Home">Home</a>
      <i class="fas fa-chevron-right"></i>
      <span>Blog</span>
    </div>
  </div>
</div>

<section class="container-fluid pg-sec mb-list">
  <div class="container">
    <div class="pg-head">
      <div class="eyebrow section-title px-3">Our Blog</div>
      <h2 class="mb-3"><?= $selectedCategory !== 'All Categories' ? e($selectedCategory) : 'Latest Machine Guides &amp; Insights' ?></h2>
      <p class="mb-0">Machine selection, printing and lamination processes, maintenance tips and packaging industry news from our engineers.</p>
    </div>

    <?php if ($categories): ?>
      <nav class="mb-chips" aria-label="Blog categories">
        <a class="<?= $categorySlug === '' ? 'active' : '' ?>" href="<?= e(blogs_url()) ?>" title="All Articles">All Articles</a>
        <?php foreach ($categories as $cat): ?>
          <a class="<?= ($cat['slug'] ?? '') === $categorySlug ? 'active' : '' ?>" href="<?= e(blogs_url(1, $cat['slug'] ?? '')) ?>" title="<?= e($cat['name'] ?? '') ?>"><?= e($cat['name'] ?? '') ?></a>
        <?php endforeach; ?>
      </nav>
    <?php endif; ?>

    <?php if (!is_array($feed)): ?>
      <div class="mb-empty">
        <i class="fas fa-plug"></i>
        <h3>Blogs could not be loaded</h3>
        <p>Please try again in a moment.</p>
      </div>
    <?php elseif (!$blogs): ?>
      <div class="mb-empty">
        <i class="far fa-newspaper"></i>
        <h3>No blogs found</h3>
        <p>New articles will appear here soon.</p>
        <?php if ($categorySlug !== ''): ?><a class="mc-btn" href="<?= e(blogs_url()) ?>" title="View all articles">View all articles</a><?php endif; ?>
      </div>
    <?php else: ?>
      <div class="row g-4 justify-content-center">
        <?php foreach ($blogs as $index => $blog):
          $image = ($blog['featuredImage'] ?? '') ?: ($blog['images'][0] ?? '');
          $published = blog_date($blog);
          $link = blog_url($blog['slug'] ?? ''); ?>
          <div class="col-md-6 col-lg-4">
            <article class="mb-card">
              <div class="mb-top">
                <?php if ($image): ?>
                  <img src="<?= e($image) ?>" alt="<?= e(($blog['featuredImageAlt'] ?? '') ?: ($blog['title'] ?? '')) ?>" title="<?= e($blog['title'] ?? '') ?>" width="640" height="400" loading="<?= $index < 3 ? 'eager' : 'lazy' ?>">
                <?php else: ?>
                  <div class="mb-ph"><img src="/images/logo.png" alt="Mohindra Machine logo" title="Mohindra Machine logo"></div>
                <?php endif; ?>
                <span class="mb-cat"><?= e($blog['category']['name'] ?? 'Industry') ?></span>
                <svg class="mc-wave" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 22 C70 4 130 4 200 18 S330 36 400 14 V40 H0Z" fill="#fff" />
                  <path d="M0 22 C70 4 130 4 200 18 S330 36 400 14" fill="none" stroke="#D4A017" stroke-width="4" />
                  <path d="M0 30 C70 12 130 12 200 26 S330 44 400 22" fill="none" stroke="#c9bfb4" stroke-width="1.5" />
                </svg>
              </div>
              <div class="mb-body">
                <div class="mb-meta">
                  <span><i class="far fa-calendar-alt"></i><time datetime="<?= e(date('Y-m-d', $published)) ?>"><?= e(date('M d, Y', $published)) ?></time></span>
                  <?php if ($showReadTime): ?><span><i class="far fa-clock"></i><?= (int) read_time($blog) ?> min read</span><?php endif; ?>
                </div>
                <h3><a href="<?= e($link) ?>" class="card-link" title="<?= e($blog['title'] ?? '') ?>"><?= e($blog['title'] ?? '') ?></a></h3>
                <?php if ($desc = excerpt($blog)): ?><p class="mb-desc"><?= e($desc) ?></p><?php endif; ?>
                <a class="mc-btn mb-read" href="<?= e($link) ?>" title="Read Article" aria-hidden="true" tabindex="-1">Read Article <i class="fas fa-arrow-right ms-2"></i></a>
              </div>
            </article>
          </div>
        <?php endforeach; ?>
      </div>
      <?php if ($pages > 1): ?>
        <nav class="mb-pages" aria-label="Blog pages">
          <a class="<?= $current <= 1 ? 'disabled' : '' ?>" href="<?= e(blogs_url(max(1, $current - 1), $categorySlug)) ?>" aria-label="Previous page" title="Previous page"><i class="fas fa-chevron-left"></i></a>
          <?php for ($i = 1; $i <= $pages; $i++): ?><a class="<?= $i === $current ? 'active' : '' ?>" title="Page <?= $i ?>" href="<?= e(blogs_url($i, $categorySlug)) ?>"<?= $i === $current ? ' aria-current="page"' : '' ?>><?= $i ?></a><?php endfor; ?>
          <a class="<?= $current >= $pages ? 'disabled' : '' ?>" href="<?= e(blogs_url(min($pages, $current + 1), $categorySlug)) ?>" aria-label="Next page" title="Next page"><i class="fas fa-chevron-right"></i></a>
        </nav>
      <?php endif; ?>
    <?php endif; ?>
  </div>
</section>
<?php mmw_site_footer(); ?>
