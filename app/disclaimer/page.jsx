import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Website Disclaimer | Mohindra Machine',
  description:
    'Read the Mohindra Machine disclaimer on machine images, technical specifications, performance figures, indicative prices and external website links.',
  keywords:
    'Mohindra Machine disclaimer,machinery website disclaimer,machine specifications disclaimer,printing machine information,packaging machine specifications,indicative machine prices,printing and packaging machine manufacturer India',
  path: '/disclaimer',
  image: '/images/machines/rotogravure-printing-machines.webp',
});

export default function DisclaimerPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.mahindramachine.com' },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Disclaimer',
              item: 'https://www.mahindramachine.com/disclaimer',
            },
          ],
        }}
      />
      <div className="mmw-page-hero">
        <div className="container">
          <h1>Disclaimer</h1>
          <p>Please read this disclaimer before relying on information on our website.</p>
          <div className="crumb">
            <a href="/" title="Home">
              Home
            </a>
            <i className="fas fa-chevron-right"></i>
            <span>Disclaimer</span>
          </div>
        </div>
      </div>
      <section className="container-fluid pg-sec lg-wrap">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-4 col-xl-3">
              <nav className="lg-toc" aria-label="On this page">
                <h2>
                  <i className="fas fa-list-ul me-2"></i>On this page
                </h2>
                <ol>
                  <li>
                    <a href="#s1" title="01 Accuracy of Website Information">
                      <span>01</span>Accuracy of Website Information
                    </a>
                  </li>
                  <li>
                    <a href="#s2" title="02 Product Specifications and Images">
                      <span>02</span>Product Specifications and Images
                    </a>
                  </li>
                  <li>
                    <a href="#s3" title="03 Machine Performance and Applications">
                      <span>03</span>Machine Performance and Applications
                    </a>
                  </li>
                  <li>
                    <a href="#s4" title="04 Pricing and Quotations">
                      <span>04</span>Pricing and Quotations
                    </a>
                  </li>
                  <li>
                    <a href="#s5" title="05 External Website Links">
                      <span>05</span>External Website Links
                    </a>
                  </li>
                  <li>
                    <a href="#s6" title="06 Limitation of Liability">
                      <span>06</span>Limitation of Liability
                    </a>
                  </li>
                  <li>
                    <a href="#s7" title="07 Changes to This Disclaimer">
                      <span>07</span>Changes to This Disclaimer
                    </a>
                  </li>
                  <li>
                    <a href="#s8" title="08 Contact Us">
                      <span>08</span>Contact Us
                    </a>
                  </li>
                </ol>
                <div className="lg-links">
                  <a href="/disclaimer" title="Disclaimer">
                    Disclaimer
                  </a>{' '}
                  <a href="/terms-and-conditions" title={'Terms & Conditions'}>
                    {'Terms & Conditions'}
                  </a>{' '}
                  <a href="/privacy-policy" title="Privacy Policy">
                    Privacy Policy
                  </a>{' '}
                  <a href="/sitemap" title="Sitemap">
                    Sitemap
                  </a>
                </div>
              </nav>
            </div>
            <div className="col-lg-8 col-xl-9">
              <article className="lg-card">
                <p className="lg-updated">
                  <i className="far fa-calendar-alt me-2"></i>
                  {'Last updated: '}22 December 2026
                </p>
                <div className="lg-intro">
                  <p>
                    The information provided on the Mohindra Machine website is intended for general
                    information about our industrial machinery, manufacturing services, product range and
                    applications. We make reasonable efforts to keep the information accurate, relevant and up
                    to date.
                  </p>
                </div>
                <section className="lg-sec" id="s1">
                  <h2>
                    <span>01</span>Accuracy of Website Information
                  </h2>
                  <p>
                    Although we regularly review our website content, Mohindra Machine does not guarantee that
                    all information, technical specifications, product descriptions and other details are
                    complete or free from errors. Information may be updated or corrected without prior
                    notice.
                  </p>
                </section>
                <section className="lg-sec" id="s2">
                  <h2>
                    <span>02</span>Product Specifications and Images
                  </h2>
                  <p>
                    Machine images, technical specifications, videos, dimensions and product descriptions
                    displayed on our website are provided for reference purposes. The actual machine design,
                    colour, dimensions, production capacity and configuration may vary depending on the model
                    and customer requirements.
                  </p>
                  <p>
                    Customers are advised to confirm all technical details with our team before placing an
                    order.
                  </p>
                </section>
                <section className="lg-sec" id="s3">
                  <h2>
                    <span>03</span>Machine Performance and Applications
                  </h2>
                  <p>
                    Machine performance depends on several factors, including raw material quality, machine
                    configuration, operating conditions, operator experience and production requirements.
                  </p>
                  <p>
                    Production speed, output capacity and other performance figures mentioned on the website
                    may vary under actual working conditions.
                  </p>
                </section>
                <section className="lg-sec" id="s4">
                  <h2>
                    <span>04</span>Pricing and Quotations
                  </h2>
                  <p>
                    Any prices mentioned on our website are indicative unless otherwise stated. Final machine
                    prices may depend on machine size, technical configuration, additional features, taxes,
                    transportation and installation requirements.
                  </p>
                  <p>
                    Customers should obtain an official quotation from Mohindra Machine before making a
                    purchase decision.
                  </p>
                </section>
                <section className="lg-sec" id="s5">
                  <h2>
                    <span>05</span>External Website Links
                  </h2>
                  <p>
                    Our website may contain links to external websites, social media platforms or third-party
                    services. Mohindra Machine is not responsible for the accuracy, availability, privacy
                    practices or content of these external websites.
                  </p>
                </section>
                <section className="lg-sec" id="s6">
                  <h2>
                    <span>06</span>Limitation of Liability
                  </h2>
                  <p>
                    To the extent permitted by applicable law, Mohindra Machine shall not be responsible for
                    losses arising solely from reliance on general website information. Customers should refer
                    to the approved quotation, technical specifications and purchase agreement for confirmed
                    product and commercial details.
                  </p>
                  <p>
                    Nothing in this disclaimer limits any rights or obligations that cannot lawfully be
                    excluded.
                  </p>
                </section>
                <section className="lg-sec" id="s7">
                  <h2>
                    <span>07</span>Changes to This Disclaimer
                  </h2>
                  <p>
                    Mohindra Machine may revise this disclaimer whenever necessary to reflect changes in our
                    products, services, website or applicable legal requirements.
                  </p>
                </section>
                <section className="lg-sec" id="s8">
                  <h2>
                    <span>08</span>Contact Us
                  </h2>
                  <p>
                    For questions regarding this disclaimer, product information or machine specifications,
                    please contact us.
                  </p>
                  <div className="lg-contact">
                    <p>
                      <i className="fas fa-industry"></i>
                      <span>
                        <b>Company Name:</b>
                        {' Mohindra Machine'}
                      </span>
                    </p>
                    <p>
                      <i className="fas fa-file-invoice"></i>
                      <span>
                        <b>GSTIN:</b>
                        {' 07AFOPB9017R1ZU'}
                      </span>
                    </p>
                    <p>
                      <i className="fas fa-envelope"></i>
                      <span>
                        <b>Email:</b>{' '}
                        <a href="mailto:info@mohindraroto.com" title="info@mohindraroto.com">
                          info@mohindraroto.com
                        </a>
                      </span>
                    </p>
                    <p>
                      <i className="fas fa-phone-alt"></i>
                      <span>
                        <b>Phone:</b>{' '}
                        <a href="tel:+919988440777" title="+91 99884 40777">
                          +91 99884 40777
                        </a>
                      </span>
                    </p>
                  </div>
                </section>
              </article>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
