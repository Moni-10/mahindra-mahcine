import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Terms & Conditions | Mohindra Machine',
  description:
    'Terms of Mohindra Machine for machine enquiries, quotations, orders, payment, delivery, installation, warranty, after-sales service and cancellation.',
  keywords:
    'Mohindra Machine terms and conditions,machine order terms,machine quotation terms,machinery payment terms,machine delivery and installation,machine warranty and after-sales service,machine order cancellation policy',
  path: '/terms-and-conditions',
  image: '/images/machines/rotogravure-printing-machines.webp',
});

export default function TermsAndConditionsPage() {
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
              name: 'Terms & Conditions',
              item: 'https://www.mahindramachine.com/terms-and-conditions',
            },
          ],
        }}
      />
      <div className="mmw-page-hero">
        <div className="container">
          <h1>{'Terms & Conditions'}</h1>
          <p>The rules for using our website and sending enquiries.</p>
          <div className="crumb">
            <a href="/" title="Home">
              Home
            </a>
            <i className="fas fa-chevron-right"></i>
            <span>{'Terms & Conditions'}</span>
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
                    <a href="#s1" title="01 Website Usage">
                      <span>01</span>Website Usage
                    </a>
                  </li>
                  <li>
                    <a href="#s2" title="02 Product Information">
                      <span>02</span>Product Information
                    </a>
                  </li>
                  <li>
                    <a href="#s3" title="03 Product Enquiries and Quotations">
                      <span>03</span>Product Enquiries and Quotations
                    </a>
                  </li>
                  <li>
                    <a href="#s4" title="04 Order Confirmation">
                      <span>04</span>Order Confirmation
                    </a>
                  </li>
                  <li>
                    <a href="#s5" title="05 Pricing and Payment Terms">
                      <span>05</span>Pricing and Payment Terms
                    </a>
                  </li>
                  <li>
                    <a href="#s6" title="06 Manufacturing and Delivery">
                      <span>06</span>Manufacturing and Delivery
                    </a>
                  </li>
                  <li>
                    <a href="#s7" title="07 Machine Installation and Commissioning">
                      <span>07</span>Machine Installation and Commissioning
                    </a>
                  </li>
                  <li>
                    <a href="#s8" title="08 Warranty and After-Sales Service">
                      <span>08</span>Warranty and After-Sales Service
                    </a>
                  </li>
                  <li>
                    <a href="#s9" title="09 Order Cancellation and Refunds">
                      <span>09</span>Order Cancellation and Refunds
                    </a>
                  </li>
                  <li>
                    <a href="#s10" title="10 Intellectual Property Rights">
                      <span>10</span>Intellectual Property Rights
                    </a>
                  </li>
                  <li>
                    <a href="#s11" title="11 Limitation of Liability">
                      <span>11</span>Limitation of Liability
                    </a>
                  </li>
                  <li>
                    <a href="#s12" title="12 Events Beyond Reasonable Control">
                      <span>12</span>Events Beyond Reasonable Control
                    </a>
                  </li>
                  <li>
                    <a href="#s13" title="13 Governing Law">
                      <span>13</span>Governing Law
                    </a>
                  </li>
                  <li>
                    <a href="#s14" title="14 Changes to Terms and Conditions">
                      <span>14</span>Changes to Terms and Conditions
                    </a>
                  </li>
                  <li>
                    <a href="#s15" title="15 Contact Information">
                      <span>15</span>Contact Information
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
                    Welcome to Mohindra Machine. These Terms and Conditions govern the use of our website,
                    product enquiries and communication regarding our industrial machinery and manufacturing
                    services.
                  </p>
                  <p>
                    By accessing or using our website, you agree to the applicable terms outlined on this
                    page.
                  </p>
                </div>
                <section className="lg-sec" id="s1">
                  <h2>
                    <span>01</span>Website Usage
                  </h2>
                  <p>
                    Our website provides information about industrial printing, lamination, slitting,
                    rewinding, coating and other machinery manufactured or offered by Mohindra Machine.
                  </p>
                  <p>
                    Visitors may use the website to explore products, review machine specifications, submit
                    enquiries and contact our team for further information.
                  </p>
                  <p>
                    Users must not misuse the website, submit misleading information, attempt unauthorised
                    access or engage in activities that interfere with its normal operation.
                  </p>
                </section>
                <section className="lg-sec" id="s2">
                  <h2>
                    <span>02</span>Product Information
                  </h2>
                  <p>
                    We aim to provide accurate information about our machines, including their features,
                    applications, technical specifications and available configurations.
                  </p>
                  <p>
                    However, machine specifications and designs may change due to product improvements,
                    manufacturing requirements or customer-specific modifications.
                  </p>
                  <p>
                    Final machine specifications shall be confirmed through an approved quotation or written
                    purchase agreement.
                  </p>
                </section>
                <section className="lg-sec" id="s3">
                  <h2>
                    <span>03</span>Product Enquiries and Quotations
                  </h2>
                  <p>
                    Submitting an enquiry through our website does not constitute a confirmed machine order.
                  </p>
                  <p>
                    Machine quotations are prepared according to customer requirements, machine dimensions,
                    production capacity, automation level and additional features.
                  </p>
                  <p>
                    Quotation validity, applicable taxes, transportation charges and other commercial
                    conditions shall be mentioned in the official quotation.
                  </p>
                </section>
                <section className="lg-sec" id="s4">
                  <h2>
                    <span>04</span>Order Confirmation
                  </h2>
                  <p>
                    Machine orders shall be processed after mutual agreement on technical specifications,
                    commercial terms and applicable payment conditions.
                  </p>
                  <p>
                    Customers are responsible for reviewing and approving the machine configuration before
                    manufacturing begins.
                  </p>
                  <p>
                    Any changes requested after order confirmation may affect the final price and
                    manufacturing schedule, subject to mutual agreement.
                  </p>
                </section>
                <section className="lg-sec" id="s5">
                  <h2>
                    <span>05</span>Pricing and Payment Terms
                  </h2>
                  <p>
                    Machine prices depend on the selected model, size, configuration and additional
                    requirements.
                  </p>
                  <p>
                    Payment schedules, advance payments, applicable GST and other charges shall be governed by
                    the approved quotation or purchase agreement.
                  </p>
                  <p>
                    Customers should verify official payment details directly with Mohindra Machine before
                    transferring any funds.
                  </p>
                </section>
                <section className="lg-sec" id="s6">
                  <h2>
                    <span>06</span>Manufacturing and Delivery
                  </h2>
                  <p>
                    Manufacturing and delivery schedules depend on machine configuration, material
                    availability, production schedules and customer-specific requirements.
                  </p>
                  <p>
                    Estimated delivery dates shall be communicated during order confirmation. Any changes to
                    the agreed delivery schedule shall be communicated to the customer.
                  </p>
                  <p>
                    Transportation, packaging, unloading and insurance responsibilities shall be determined
                    according to the agreed commercial terms.
                  </p>
                </section>
                <section className="lg-sec" id="s7">
                  <h2>
                    <span>07</span>Machine Installation and Commissioning
                  </h2>
                  <p>
                    Installation and commissioning services shall be provided according to the agreed order
                    terms.
                  </p>
                  <p>
                    Customers may be required to arrange suitable factory space, electrical connections,
                    utilities, foundations, raw materials and other facilities necessary for machine
                    installation and testing.
                  </p>
                  <p>Specific installation requirements shall be communicated before commissioning.</p>
                </section>
                <section className="lg-sec" id="s8">
                  <h2>
                    <span>08</span>Warranty and After-Sales Service
                  </h2>
                  <p>
                    Warranty coverage, warranty duration, spare parts availability and maintenance services
                    shall be governed by the written terms provided with the machine order.
                  </p>
                  <p>
                    Damage resulting from improper operation, unauthorised modifications or failure to follow
                    maintenance instructions shall be handled according to the applicable warranty conditions.
                  </p>
                  <p>
                    Customers may contact our team for technical assistance, spare parts and machine
                    maintenance requirements.
                  </p>
                </section>
                <section className="lg-sec" id="s9">
                  <h2>
                    <span>09</span>Order Cancellation and Refunds
                  </h2>
                  <p>
                    Cancellation, advance payment adjustments and refund conditions shall be governed by the
                    approved quotation or purchase agreement.
                  </p>
                  <p>
                    For customised machinery, any cancellation request may be subject to manufacturing
                    progress, material procurement and expenses already incurred, as agreed between the
                    parties and permitted by applicable law.
                  </p>
                </section>
                <section className="lg-sec" id="s10">
                  <h2>
                    <span>10</span>Intellectual Property Rights
                  </h2>
                  <p>
                    Website content, including original machine photographs, product descriptions, graphics,
                    videos, designs and branding owned by Mohindra Machine, is protected under applicable
                    intellectual property laws.
                  </p>
                  <p>
                    Unauthorised commercial reproduction, distribution or modification of such content is
                    prohibited without prior written permission.
                  </p>
                </section>
                <section className="lg-sec" id="s11">
                  <h2>
                    <span>11</span>Limitation of Liability
                  </h2>
                  <p>
                    Website information is provided for general reference. Customers should confirm machine
                    suitability and technical requirements before purchasing.
                  </p>
                  <p>
                    Liability relating to machinery supply, performance, installation and commercial
                    transactions shall be governed by the applicable purchase agreement and Indian law.
                  </p>
                  <p>
                    Nothing in these terms excludes any statutory rights or liabilities that cannot lawfully
                    be excluded.
                  </p>
                </section>
                <section className="lg-sec" id="s12">
                  <h2>
                    <span>12</span>Events Beyond Reasonable Control
                  </h2>
                  <p>
                    Manufacturing, delivery or service schedules may be affected by circumstances beyond
                    reasonable control, including natural disasters, transportation disruptions, government
                    restrictions and supply chain interruptions.
                  </p>
                  <p>
                    Such circumstances shall be addressed according to the agreed contractual terms and
                    applicable law.
                  </p>
                </section>
                <section className="lg-sec" id="s13">
                  <h2>
                    <span>13</span>Governing Law
                  </h2>
                  <p>
                    These Terms and Conditions shall be governed by the applicable laws of India. Any dispute
                    shall be handled according to the agreed contractual terms and applicable jurisdiction.
                  </p>
                </section>
                <section className="lg-sec" id="s14">
                  <h2>
                    <span>14</span>Changes to Terms and Conditions
                  </h2>
                  <p>
                    Mohindra Machine reserves the right to update these website Terms and Conditions when
                    necessary. Updated terms shall be published on this page.
                  </p>
                  <p>
                    Changes to website terms shall not automatically modify an existing signed purchase
                    agreement.
                  </p>
                </section>
                <section className="lg-sec" id="s15">
                  <h2>
                    <span>15</span>Contact Information
                  </h2>
                  <p>
                    For enquiries regarding machine orders, quotations, payment terms or these Terms and
                    Conditions, please contact our team.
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
