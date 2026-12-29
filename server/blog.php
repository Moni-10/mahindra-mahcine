<?php
// One blog post. Served at /blog/<slug> (see .htaccess); the post comes from the blog panel API.
require __DIR__ . '/includes/blog-lib.php';

$slug = strtolower(preg_replace('/[^a-z0-9-]/i', '', $_GET['slug'] ?? ''));
if ($slug === '') {
    header('Location: /blog', true, 301);
    exit;
}

/** Gives every <h2> of the article an id and returns the table of contents built from them. */
function add_toc($html, &$toc)
{
    $toc = [];
    if (trim($html) === '' || !class_exists('DOMDocument')) return $html;
    $dom = new DOMDocument();
    libxml_use_internal_errors(true);
    $dom->loadHTML('<?xml encoding="utf-8" ?><div id="mb-root">' . $html . '</div>', LIBXML_HTML_NOIMPLIED | LIBXML_HTML_NODEFDTD);
    libxml_clear_errors();
    $root = $dom->getElementById('mb-root');
    if (!$root) return $html;
    $used = [];
    foreach ($root->getElementsByTagName('h2') as $heading) {
        $text = trim(preg_replace('/\s+/u', ' ', $heading->textContent));
        if ($text === '') continue;
        $id = trim(preg_replace('/[^a-z0-9]+/', '-', strtolower($text)), '-') ?: 'section';
        $base = $id;
        for ($n = 2; isset($used[$id]); $n++) $id = $base . '-' . $n;
        $used[$id] = true;
        $heading->setAttribute('id', $id);
        $toc[] = ['id' => $id, 'text' => $text];
    }
    // The article's own <h1> would be a second h1 on the page: show it as h2.
    foreach (iterator_to_array($root->getElementsByTagName('h1')) as $h1) {
        $h2 = $dom->createElement('h2');
        while ($h1->firstChild) $h2->appendChild($h1->firstChild);
        $h1->parentNode->replaceChild($h2, $h1);
    }
    $out = '';
    foreach ($root->childNodes as $child) $out .= $dom->saveHTML($child);
    return $out;
}

/** Sidebar list of posts: round thumbnail and title. */
function article_links($items)
{
    $html = '';
    foreach ($items as $item) {
        $img = ($item['featuredImage'] ?? '') ?: ($item['images'][0] ?? '');
        $html .= '<a class="mb-rel" href="' . e(blog_url($item['slug'] ?? '')) . '" title="' . e($item['title'] ?? '') . '">'
            . ($img ? '<img src="' . e($img) . '" alt="' . e(($item['featuredImageAlt'] ?? '') ?: ($item['title'] ?? '')) . '" title="' . e($item['title'] ?? '') . '" width="100" height="100" loading="lazy">' : '<span class="mb-rel-ph"></span>')
            . '<span><strong>' . e($item['title'] ?? 'Blog') . '</strong></span></a>';
    }
    return $html;
}

$detail = api_get(MMW_BLOG_API . '/api/blogs/public/' . rawurlencode(MMW_BLOG_DOMAIN) . '/' . rawurlencode($slug));
$blog = is_array($detail) ? ($detail['blog'] ?? null) : null;
$recentFeed = api_get(blog_feed_url(1, 8));
$recentBlogs = is_array($recentFeed) ? ($recentFeed['blogs'] ?? []) : [];
if (!$blog) http_response_code(404);

$canonical = MMW_SITE_URL . blog_url($slug);
$custom = trim((string) ($blog['canonicalUrl'] ?? ''));
if ($custom !== '' && preg_match('#^https?://#i', $custom)) $canonical = $custom;

$toc = [];
$articleHtml = $blog ? add_toc((string) ($blog['content'] ?? ''), $toc) : '';

// "Related Articles": posts picked in the panel, else others of the same category, else the newest.
$otherBlogs = array_values(array_filter($recentBlogs, function ($r) use ($slug) {
    return ($r['slug'] ?? '') !== $slug;
}));
$sameCategory = array_values(array_filter($otherBlogs, function ($r) use ($blog) {
    return ($r['category']['name'] ?? '') === ($blog['category']['name'] ?? '');
}));
$picked = array_values(array_filter((array) ($blog['relatedBlogs'] ?? []), function ($r) {
    return is_array($r) && !empty($r['slug']);
}));
$relatedArticles = array_slice($picked ?: ($sameCategory ?: $otherBlogs), 0, 3);

$jsonld = [breadcrumb_ld($blog ? [['Home', '/'], ['Blog', '/blog'], [$blog['title'] ?? 'Post', blog_url($slug)]] : [['Home', '/'], ['Blog', '/blog']])];
$image = '';
if ($blog) {
    $image = ($blog['ogImage'] ?? '') ?: ($blog['featuredImage'] ?? '');
    $published = blog_date($blog);
    $jsonld[] = [
        '@context' => 'https://schema.org',
        '@type' => in_array($blog['schemaType'] ?? '', ['Article', 'NewsArticle', 'BlogPosting'], true) ? $blog['schemaType'] : 'BlogPosting',
        'headline' => mb_substr($blog['title'] ?? '', 0, 110),
        'description' => ($blog['metaDescription'] ?? '') ?: excerpt($blog, 160),
        'image' => $image ? [$image] : [MMW_SITE_URL . '/images/logo.png'],
        'datePublished' => date('c', $published),
        'dateModified' => date('c', strtotime($blog['updatedAt'] ?? '') ?: $published),
        'author' => ['@type' => empty($blog['authorName']) ? 'Organization' : 'Person', 'name' => ($blog['authorName'] ?? '') ?: 'Mohindra Mechanical Works'],
        'publisher' => ['@type' => 'Organization', 'name' => 'Mohindra Mechanical Works', 'logo' => ['@type' => 'ImageObject', 'url' => MMW_SITE_URL . '/images/logo.png']],
        'mainEntityOfPage' => ['@type' => 'WebPage', '@id' => $canonical],
        'keywords' => ($blog['metaKeyword'] ?? '') ?: ($blog['focusKeyword'] ?? ''),
        'articleSection' => $blog['category']['name'] ?? '',
    ];
    $faqSchema = [];
    foreach ((array) ($blog['faqs'] ?? []) as $faq) {
        if (!empty($faq['question']) && !empty($faq['answer'])) {
            $faqSchema[] = ['@type' => 'Question', 'name' => $faq['question'], 'acceptedAnswer' => ['@type' => 'Answer', 'text' => $faq['answer']]];
        }
    }
    if ($faqSchema) $jsonld[] = ['@context' => 'https://schema.org', '@type' => 'FAQPage', 'mainEntity' => $faqSchema];
}

$robots = null;
if (!$blog) $robots = 'noindex, follow';
elseif (($blog['robotsIndex'] ?? 'index') === 'noindex' || ($blog['robotsFollow'] ?? 'follow') === 'nofollow') {
    $robots = (($blog['robotsIndex'] ?? 'index') === 'noindex' ? 'noindex' : 'index') . ', ' . (($blog['robotsFollow'] ?? 'follow') === 'nofollow' ? 'nofollow' : 'follow');
}
$title = $blog ? (($blog['metaTitle'] ?? '') ?: ($blog['title'] ?? '')) : 'Blog not found';
$mmwHead = mmw_head([
    'title' => $title . ' | ' . MMW_SITE_NAME,
    'description' => $blog ? (($blog['metaDescription'] ?? '') ?: excerpt($blog, 160)) : '',
    'keywords' => ($blog['metaKeyword'] ?? '') ?: ($blog['focusKeyword'] ?? ''),
    'canonical' => $canonical,
    'robots' => $robots,
    'image' => $image ?: null,
    'ogType' => 'article',
    'ogTitle' => $blog ? (($blog['ogTitle'] ?? '') ?: $title) : null,
    'ogDescription' => $blog ? (($blog['ogDescription'] ?? '') ?: null) : null,
    'jsonld' => $jsonld,
]);
mmw_site_header($mmwHead);
?>
<div class="mmw-page-hero mb-post-hero">
  <div class="container">
    <?php if ($blog && !empty($blog['category']['name'])): ?><span class="mb-hero-cat"><?= e($blog['category']['name']) ?></span><?php endif; ?>
    <h1 class="mb-hero-title"><?= e($blog['title'] ?? 'Blog not found') ?></h1>
    <?php if ($blog): ?>
      <div class="mb-hero-meta">
        <span><i class="far fa-calendar-alt"></i><time datetime="<?= e(date('Y-m-d', $published)) ?>"><?= e(date('M d, Y', $published)) ?></time></span>
        <span><i class="far fa-clock"></i><?= (int) read_time($blog) ?> min read</span>
        <span><i class="far fa-user"></i><?= e(($blog['authorName'] ?? '') ?: 'Mohindra Mechanical Works') ?></span>
      </div>
    <?php endif; ?>
    <div class="crumb">
      <a href="/" title="Home">Home</a>
      <i class="fas fa-chevron-right"></i>
      <a href="/blog" title="Blog">Blog</a>
      <?php if ($blog): ?>
        <i class="fas fa-chevron-right"></i>
        <span><?= e(mb_strimwidth($blog['title'] ?? '', 0, 40, '...')) ?></span>
      <?php endif; ?>
    </div>
  </div>
</div>

<section class="container-fluid pg-sec pg-cream mb-post">
  <div class="container">
    <?php if (!$blog): ?>
      <div class="mb-empty">
        <i class="far fa-newspaper"></i>
        <h2>Blog not found</h2>
        <p>Check the URL or return to all blogs.</p>
        <a class="mc-btn" href="/blog" title="View all blogs">View all blogs <i class="fas fa-arrow-right ms-2"></i></a>
      </div>
    <?php else: ?>
      <div class="mb-layout">
        <article class="mb-main">
          <?php if (!empty($blog['featuredImage'])): ?>
            <figure class="mb-figure">
              <img class="mb-featured" src="<?= e($blog['featuredImage']) ?>" alt="<?= e(($blog['featuredImageAlt'] ?? '') ?: ($blog['title'] ?? '')) ?>" title="<?= e($blog['title'] ?? '') ?>" width="1200" height="675" fetchpriority="high">
              <svg class="mc-wave" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 22 C70 4 130 4 200 18 S330 36 400 14 V40 H0Z" fill="#fff" />
                <path d="M0 22 C70 4 130 4 200 18 S330 36 400 14" fill="none" stroke="#D4A017" stroke-width="4" />
              </svg>
            </figure>
          <?php endif; ?>
          <div class="mb-content"><?= $articleHtml ?></div>
          <?php if (!empty($blog['youtubeUrl']) && preg_match('~(?:youtu\.be/|v=|embed/|shorts/)([A-Za-z0-9_-]{6,})~', $blog['youtubeUrl'], $vm)): ?>
            <div class="mb-video"><iframe src="https://www.youtube-nocookie.com/embed/<?= e($vm[1]) ?>" title="<?= e($blog['title'] ?? 'Video') ?>" loading="lazy" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>
          <?php endif; ?>
          <?php if (!empty($blog['faqs'])): ?>
            <section class="mb-faq">
              <h2 class="mb-block-title">Frequently Asked Questions</h2>
              <?php foreach ($blog['faqs'] as $faq): if (empty($faq['question'])) continue; ?>
                <details>
                  <summary><?= e($faq['question']) ?></summary>
                  <p><?= nl2br(e($faq['answer'] ?? '')) ?></p>
                </details>
              <?php endforeach; ?>
            </section>
          <?php endif; ?>
          <?php if (!empty($blog['relatedProducts'])): ?>
            <section>
              <h2 class="mb-block-title">Related Machines</h2>
              <div class="mb-related-list">
                <?php foreach ($blog['relatedProducts'] as $item): ?><a href="/our-machines" title="<?= e($item['name'] ?? 'Machine') ?>"><i class="fas fa-cog"></i><?= e($item['name'] ?? 'Machine') ?></a><?php endforeach; ?>
              </div>
            </section>
          <?php endif; ?>
          <div class="mb-endbar">
            <a class="mc-btn mc-btn-line" href="/blog" title="All Articles"><i class="fas fa-arrow-left me-2"></i>All Articles</a>
            <div class="mb-share">
              <span>Share:</span>
              <a href="https://wa.me/?text=<?= rawurlencode(($blog['title'] ?? '') . ' ' . $canonical) ?>" target="_blank" rel="noopener" aria-label="Share on WhatsApp" title="Share on WhatsApp"><i class="fab fa-whatsapp"></i></a>
              <a href="https://www.facebook.com/sharer/sharer.php?u=<?= rawurlencode($canonical) ?>" target="_blank" rel="noopener" aria-label="Share on Facebook" title="Share on Facebook"><i class="fab fa-facebook-f"></i></a>
              <a href="https://www.linkedin.com/sharing/share-offsite/?url=<?= rawurlencode($canonical) ?>" target="_blank" rel="noopener" aria-label="Share on LinkedIn" title="Share on LinkedIn"><i class="fab fa-linkedin-in"></i></a>
            </div>
          </div>
        </article>

        <aside class="mb-aside">
          <?php if ($toc): ?>
            <div class="mb-side mb-toc">
              <h2 class="mb-side-title"><i class="fas fa-list-ul"></i>Table of Contents</h2>
              <ul class="mb-toc-list" id="mb-toc">
                <?php foreach ($toc as $i => $item): ?>
                  <li><a href="#<?= e($item['id']) ?>" class="<?= $i === 0 ? 'active' : '' ?>" title="<?= e($item['text']) ?>"><?= e($item['text']) ?></a></li>
                <?php endforeach; ?>
              </ul>
            </div>
          <?php endif; ?>

          <div class="mb-quote">
            <div class="mb-quote-ico"><i class="fas fa-headset"></i></div>
            <h3>Need Machine Advice?</h3>
            <p>Get expert guidance, specifications and a quick quote from our team.</p>
            <a href="/contact" title="Enquiry Now" class="mc-btn js-enquiry" data-machine="<?= e($blog['category']['name'] ?? '') ?>">Enquiry Now <i class="fas fa-arrow-right ms-2"></i></a>
            <a href="tel:+919988440777" class="mb-call" title="Call Us"><i class="fas fa-phone-alt me-2"></i>+91 99884 40777</a>
          </div>

          <?php if ($relatedArticles): ?>
            <div class="mb-side">
              <h2 class="mb-side-title"><i class="far fa-newspaper"></i>Related Articles</h2>
              <div class="mb-side-body"><?= article_links($relatedArticles) ?></div>
            </div>
          <?php endif; ?>
        </aside>
      </div>
    <?php endif; ?>
  </div>
</section>
<script>
  // Table of contents: smooth scroll and highlight of the section being read.
  (function () {
    var links = document.querySelectorAll('#mb-toc a');
    if (!links.length) return;
    var targets = [];
    links.forEach(function (a) {
      var el = document.getElementById(a.getAttribute('href').slice(1));
      if (el) targets.push({ link: a, el: el });
      a.addEventListener('click', function (ev) {
        var t = document.getElementById(a.getAttribute('href').slice(1));
        if (t) { ev.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); history.replaceState(null, '', '#' + t.id); }
      });
    });
    function setActive() {
      var current = targets[0];
      targets.forEach(function (t) { if (t.el.getBoundingClientRect().top <= 140) current = t; });
      links.forEach(function (a) { a.classList.remove('active'); });
      if (current) current.link.classList.add('active');
    }
    window.addEventListener('scroll', setActive, { passive: true });
    setActive();
  })();
</script>
<?php mmw_site_footer(); ?>
