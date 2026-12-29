import Footer from '@/components/Footer';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import SiteScripts from '@/components/SiteScripts';
import { ASSET_VERSION, COMPANY_NAME, SITE_NAME, SITE_URL, organizationLd, websiteLd } from '@/data/site';

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#402515' };

export const metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  authors: [{ name: COMPANY_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: COMPANY_NAME,
  manifest: '/site.webmanifest',
  formatDetection: { telephone: false },
  verification: { google: 'gRcIbTNH7BRlr2NO24UngJ4piSxJEp8IpUpQhMpCCpA' },
  icons: {
    shortcut: '/favicon.ico',
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/images/favicon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/images/favicon-96.png', sizes: '96x96', type: 'image/png' },
      { url: '/images/favicon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: { url: '/images/apple-touch-icon.png', sizes: '180x180' },
  },
  other: {
    'geo.region': 'IN-DL',
    'geo.placename': 'Delhi',
    'geo.position': '28.660354;77.1020437',
    ICBM: '28.660354, 77.1020437',
  },
};

// The CSS lives in /public because the PHP blog pages use the same files. Order matters.
const STYLES = [
  `/css/fonts.css?v=${ASSET_VERSION}`,
  '/lib/owlcarousel/assets/owl.carousel.min.css',
  '/lib/lightbox/css/lightbox.min.css',
  `/css/bootstrap.min.css?v=${ASSET_VERSION}`,
  `/css/style.css?v=${ASSET_VERSION}`,
  `/css/mmw.css?v=${ASSET_VERSION}`,
  `/css/product.css?v=${ASSET_VERSION}`,
  `/css/headings.css?v=${ASSET_VERSION}`,
];

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {STYLES.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        <JsonLd data={organizationLd} />
        <JsonLd data={websiteLd} />
      </head>
      <body>
        <main className="mmw-main">
          <Header />
          {children}
        </main>
        <Footer />
        <SiteScripts />
      </body>
    </html>
  );
}
