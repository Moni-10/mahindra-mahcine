export const metadata = {
  title: { absolute: 'Page Not Found | Mohindra Machine' },
  description:
    'Mohindra Machine, Delhi: 40+ years manufacturer and exporter of rotogravure, lamination, coating, slitting, flexo, paper bag and tissue machines.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <div className="mmw-page-hero">
        <div className="container">
          <h1>Page Not Found</h1>
          <p>The page you are looking for has moved or does not exist.</p>
          <div className="crumb">
            <a href="/" title="Home">
              Home
            </a>
            <i className="fas fa-chevron-right"></i>
            <a href="/our-machines" title="Our Machines">
              Our Machines
            </a>
            <i className="fas fa-chevron-right"></i>
            <a href="/contact" title="Contact Us">
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
