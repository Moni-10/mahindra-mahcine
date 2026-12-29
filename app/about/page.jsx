import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'About Us | Printing & Packaging Machinery Manufacturer',
  description:
    'Learn about our 40+ years of experience in manufacturing printing, packaging and converting machinery, supported by an experienced engineering team.',
  keywords:
    'about machine manufacturer, industrial machinery company, printing machinery manufacturer India, packaging machinery exporter, machinery manufacturing company, converting machinery manufacturer',
  path: '/about',
  image: '/images/machines/rotogravure-printing-machines.webp',
});

export default function AboutPage() {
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
              name: 'About Us',
              item: 'https://www.mahindramachine.com/about',
            },
          ],
        }}
      />
      <div className="mmw-page-hero">
        <div className="container">
          <h1>About Us</h1>
          <p>Engineering machines that power packaging, built in New Delhi.</p>
          <div className="crumb">
            <a href="/" title="Home">
              Home
            </a>
            <i className="fas fa-chevron-right"></i>
            <span>About Us</span>
          </div>
        </div>
      </div>
      <section className="container-fluid pg-sec pg-white" aria-labelledby="ab2-title">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <div className="ab2-frame">
                <div className="mmw-exp-badge">
                  <b>
                    40<sup>+</sup>
                  </b>
                  <span>
                    Years of
                    <br />
                    Experience
                  </span>
                </div>
                <div className="ab2-photo">
                  <img
                    src="/images/about-mmw.webp"
                    alt="Mohindra Machine – printing and packaging machine manufacturer, New Delhi"
                    width="720"
                    height="960"
                    loading="lazy"
                    title="Mohindra Machine – printing and packaging machine manufacturer, New Delhi"
                  />
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="eyebrow pg-eyebrow">About Us</div>
              <h2 className="pg-title" id="ab2-title">
                {'Engineering Machines That '}
                <span>Power Packaging</span>
              </h2>
              <p>
                {'Mohindra Machine is a New Delhi based engineering company with '}
                <strong>40+ years of experience</strong>
                {
                  ' that designs, manufactures and exports machinery for the printing and flexible packaging industry. Our range covers coating machines, lamination machines, rotogravure printing machines, flexographic printing machines and metalized film transparent window machines.'
                }
              </p>
              <p>
                We believe a machine is a long-term partner on a converter’s shop floor. That is why we put
                our effort into strong mechanical construction, precision components and practical,
                operator-friendly controls, and why we stay with our customers after the machine is installed.
              </p>
              <p>
                From small converters starting their first line to established packaging plants expanding
                capacity, we work closely with each customer to build the right machine for their material,
                product and budget.
              </p>
              <ul className="ab2-checks">
                <li>
                  <i className="fas fa-check-circle"></i>40+ years of manufacturing experience
                </li>
                <li>
                  <i className="fas fa-check-circle"></i>
                  {'In-house design & manufacturing'}
                </li>
                <li>
                  <i className="fas fa-check-circle"></i>Customised to your requirement
                </li>
                <li>
                  <i className="fas fa-check-circle"></i>
                  {'Installation & operator training'}
                </li>
                <li>
                  <i className="fas fa-check-circle"></i>Reliable after-sales support
                </li>
                <li>
                  <i className="fas fa-check-circle"></i>
                  {'Domestic & export supply'}
                </li>
                <li>
                  <i className="fas fa-check-circle"></i>Genuine spare parts
                </li>
              </ul>
              <div className="pg-btns">
                <a href="/contact" className="pg-btn pg-btn-dark" title="Contact Us">
                  {'Contact Us '}
                  <i className="fas fa-arrow-right ms-2"></i>
                </a>{' '}
                <a href="tel:+919988440777" className="pg-btn pg-btn-line" title="+91 99884 40777">
                  <i className="fas fa-phone-alt me-2"></i>+91 99884 40777
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="container-fluid cn-section py-5" aria-label="Company achievements">
        <div className="container">
          <div className="row g-4 justify-content-center">
            <div className="col-md-6 col-lg-4">
              <div className="cn-item">
                <i className="fas fa-award"></i>
                <div>
                  <span className="cn-num" data-count="40">
                    0
                  </span>
                  <span className="cn-plus">+</span>
                  <p>Years Experience</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="cn-item">
                <i className="fas fa-cogs"></i>
                <div>
                  <span className="cn-num" data-count="25">
                    0
                  </span>
                  <span className="cn-plus">K+</span>
                  <p>Machines Installed</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="cn-item">
                <i className="fas fa-globe-asia"></i>
                <div>
                  <span className="cn-num" data-count="9500">
                    0
                  </span>
                  <span className="cn-plus">+</span>
                  <p>Country Covered</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="container-fluid pg-sec pg-white" aria-labelledby="mvv-title">
        <div className="container">
          <div className="pg-head">
            <div className="eyebrow section-title px-3">Our Purpose</div>
            <h2 className="mb-0" id="mvv-title">
              {'Mission, Vision & Values'}
            </h2>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="mvv-card">
                <span className="mvv-ico">
                  <i className="fas fa-bullseye"></i>
                </span>
                <h3>Our Mission</h3>
                <p>
                  To deliver reliable, efficient and value-for-money printing and converting machines that
                  help our customers grow their packaging business.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="mvv-card">
                <span className="mvv-ico">
                  <i className="fas fa-eye"></i>
                </span>
                <h3>Our Vision</h3>
                <p>
                  To be a trusted name for packaging machinery from India, recognised by converters across the
                  world for quality and service.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="mvv-card">
                <span className="mvv-ico">
                  <i className="fas fa-handshake"></i>
                </span>
                <h3>Our Values</h3>
                <p>
                  Honest commitments, quality workmanship, on-time delivery and long-term relationships with
                  every customer.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="container-fluid pg-sec pg-cream" aria-labelledby="hb-title">
        <div className="container">
          <div className="pg-head">
            <div className="eyebrow section-title px-3">{'Infrastructure & Quality'}</div>
            <h2 className="mb-0" id="hb-title">
              How We Build
            </h2>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="hb-card">
                <img
                  src="/images/machines/md/rotogravure-printing-machines.webp"
                  alt="Manufacturing facility"
                  loading="lazy"
                  title="Manufacturing facility"
                />
                <div>
                  <h3>
                    <i className="fas fa-industry me-2"></i>Manufacturing Facility
                  </h3>
                  <p>
                    Fabrication, machining and assembly carried out in-house, giving us full control over
                    quality and delivery time.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="hb-card">
                <img
                  src="/images/machines/md/slitting-and-rewinding-machines.webp"
                  alt="Quality checks"
                  loading="lazy"
                  title="Quality checks"
                />
                <div>
                  <h3>
                    <i className="fas fa-clipboard-check me-2"></i>Quality Checks
                  </h3>
                  <p>
                    Rollers, frames and assemblies are checked at every stage, and each machine is trial-run
                    before dispatch.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="hb-card">
                <img
                  src="/images/machines/md/flexographic-printing-machines.webp"
                  alt="Skilled team"
                  loading="lazy"
                  title="Skilled team"
                />
                <div>
                  <h3>
                    <i className="fas fa-users-cog me-2"></i>Skilled Team
                  </h3>
                  <p>
                    Experienced engineers, fitters and electricians who understand printing and converting
                    processes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="container-fluid pg-sec pg-brown" aria-labelledby="st-title">
        <div className="container">
          <div className="pg-head">
            <div className="eyebrow section-title px-3">Our Strengths</div>
            <h2 className="mb-0" id="st-title">
              What Sets Us Apart
            </h2>
          </div>
          <div className="row g-4">
            <div className="col-sm-6 col-lg-3">
              <div className="st-card">
                <i className="fas fa-drafting-compass"></i>
                <h3>Custom Engineering</h3>
                <p>Machines built around your specification.</p>
              </div>
            </div>
            <div className="col-sm-6 col-lg-3">
              <div className="st-card">
                <i className="fas fa-rupee-sign"></i>
                <h3>Competitive Pricing</h3>
                <p>Strong value for your investment.</p>
              </div>
            </div>
            <div className="col-sm-6 col-lg-3">
              <div className="st-card">
                <i className="fas fa-shipping-fast"></i>
                <h3>Timely Delivery</h3>
                <p>Clear timelines, kept.</p>
              </div>
            </div>
            <div className="col-sm-6 col-lg-3">
              <div className="st-card">
                <i className="fas fa-headset"></i>
                <h3>Lifetime Support</h3>
                <p>Service and spares when you need them.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="container-fluid pg-sec pg-white" aria-labelledby="ip-title">
        <div className="container">
          <div className="pg-head">
            <div className="eyebrow section-title px-3">Machine Installation</div>
            <h2 className="mb-3" id="ip-title">
              Our Installation Process
            </h2>
            <p className="mb-0">
              From site survey to operator training, our engineers install every machine at your plant and
              hand it over production-ready.
            </p>
          </div>
          <ol className="ip-steps">
            <li className="ip-step">
              <span className="ip-ico">
                <i className="fas fa-clipboard-list"></i>
              </span>
              <h3>Site Survey</h3>
              <p>Floor space, power and utility check before delivery.</p>
            </li>
            <li className="ip-step">
              <span className="ip-ico">
                <i className="fas fa-truck-moving"></i>
              </span>
              <h3>Safe Delivery</h3>
              <p>Machine packed, loaded and shipped to your plant.</p>
            </li>
            <li className="ip-step">
              <span className="ip-ico">
                <i className="fas fa-tools"></i>
              </span>
              <h3>{'Erection & Alignment'}</h3>
              <p>Mounting, levelling and roller alignment by our fitters.</p>
            </li>
            <li className="ip-step">
              <span className="ip-ico">
                <i className="fas fa-cogs"></i>
              </span>
              <h3>Commissioning</h3>
              <p>Electrical connection and trial run with your material.</p>
            </li>
            <li className="ip-step">
              <span className="ip-ico">
                <i className="fas fa-user-graduate"></i>
              </span>
              <h3>{'Training & Handover'}</h3>
              <p>Operator training, documents and after-sales support.</p>
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
