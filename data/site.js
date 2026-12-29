export const SITE_URL = 'https://www.mahindramachine.com';
export const SITE_NAME = 'Mohindra Machine';
export const COMPANY_NAME = 'Mohindra Mechanical Works';
// Change this when a file in /public/css or /public/js changes, so browsers load the new one.
export const ASSET_VERSION = 'nx3';
// The blog has its own copy of organizationLd and websiteLd in server/includes/site-header.php.
export const organizationLd = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'LocalBusiness'],
  '@id': 'https://www.mahindramachine.com/#organization',
  name: 'Mahindra Machine',
  alternateName: ['Mohindra Machine', 'Mohindra Mechanical Works'],
  url: 'https://www.mahindramachine.com',
  logo: 'https://www.mahindramachine.com/images/logo.png',
  image: 'https://www.mahindramachine.com/images/machines/rotogravure-printing-machines.webp',
  telephone: '+91-99884-40777',
  email: 'info@mohindraroto.com',
  taxID: '07AFOPB9017R1ZU',
  description:
    'Delhi based manufacturer, supplier and exporter of rotogravure printing, lamination, coating, slitting rewinding, flexographic, paper bag, tissue, toilet roll and pouch making machines with 40+ years of experience.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'New Delhi',
    addressRegion: 'Delhi',
    postalCode: '110018',
    addressCountry: 'IN',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 28.660354, longitude: 77.1020437 },
  areaServed: ['IN', 'Worldwide'],
  sameAs: [
    'https://www.facebook.com/mohindramechanicalworksdelhi/',
    'https://www.instagram.com/mohindramechanical/',
    'https://www.youtube.com/@mohindramechanicalworks',
    'https://www.linkedin.com/in/mohindraengineeringcompany',
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+91-99884-40777',
      email: 'info@mohindraroto.com',
      contactType: 'sales',
      availableLanguage: ['en', 'hi'],
      hoursAvailable: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'https://schema.org/Monday',
          'https://schema.org/Tuesday',
          'https://schema.org/Wednesday',
          'https://schema.org/Thursday',
          'https://schema.org/Friday',
          'https://schema.org/Saturday',
        ],
        opens: '09:00',
        closes: '18:00',
      },
    },
  ],
};
export const websiteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://www.mahindramachine.com/#website',
  url: 'https://www.mahindramachine.com',
  name: 'Mahindra Machine',
  alternateName: ['Mohindra Machine', 'Mohindra Mechanical Works'],
  publisher: { '@id': 'https://www.mahindramachine.com/#organization' },
  inLanguage: 'en-IN',
};
// Home page only.
export const homePageLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': 'https://www.mahindramachine.com/#webpage',
  url: 'https://www.mahindramachine.com',
  name: 'Mahindra Machine - Industrial Machinery Manufacturer',
  description: 'Explore industrial machinery manufactured and supplied by Mahindra Machine in India.',
  isPartOf: { '@id': 'https://www.mahindramachine.com/#website' },
  about: { '@id': 'https://www.mahindramachine.com/#organization' },
  inLanguage: 'en-IN',
};
