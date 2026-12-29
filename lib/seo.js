import { SITE_NAME, SITE_URL } from '@/data/site';

/** All SEO tags of one page. `path` is its address on the site: never change it for an indexed page. */
export function pageMetadata({
  title,
  description,
  socialDescription = description, // shown when the page is shared on WhatsApp, Facebook ...
  keywords,
  path,
  image,
  noindex = false,
}) {
  const url = path === '/' ? SITE_URL : SITE_URL + path;
  const imageUrl = SITE_URL + image;
  const directives = {
    index: true,
    follow: true,
    'max-video-preview': -1,
    'max-image-preview': 'large',
    'max-snippet': -1,
  };
  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : { ...directives, googleBot: directives },
    openGraph: {
      title,
      description: socialDescription,
      url,
      siteName: SITE_NAME,
      locale: 'en_IN',
      type: 'website',
      images: [{ url: imageUrl, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description: socialDescription, images: [imageUrl] },
  };
}
