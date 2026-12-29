import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Privacy Policy | Mohindra Machine',
  description:
    'How Mohindra Machine collects, uses, stores and protects your personal and business information when you visit our website or send a machine enquiry.',
  keywords:
    'Mohindra Machine privacy policy,machine enquiry data privacy,customer data protection,website cookies policy,personal information use,data retention policy,industrial machinery manufacturer India',
  path: '/privacy-policy',
  image: '/images/machines/rotogravure-printing-machines.webp',
});

export default function PrivacyPolicyPage() {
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
              name: 'Privacy Policy',
              item: 'https://www.mahindramachine.com/privacy-policy',
            },
          ],
        }}
      />
      <div className="mmw-page-hero">
        <div className="container">
          <h1>Privacy Policy</h1>
          <p>How we collect, use and protect your information.</p>
          <div className="crumb">
            <a href="/" title="Home">
              Home
            </a>
            <i className="fas fa-chevron-right"></i>
            <span>Privacy Policy</span>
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
                    <a href="#s1" title="01 Information We Collect">
                      <span>01</span>Information We Collect
                    </a>
                  </li>
                  <li>
                    <a href="#s2" title="02 How We Use Your Information">
                      <span>02</span>How We Use Your Information
                    </a>
                  </li>
                  <li>
                    <a href="#s3" title="03 Machine Enquiries and Customer Communication">
                      <span>03</span>Machine Enquiries and Customer Communication
                    </a>
                  </li>
                  <li>
                    <a href="#s4" title="04 Cookies and Website Analytics">
                      <span>04</span>Cookies and Website Analytics
                    </a>
                  </li>
                  <li>
                    <a href="#s5" title="05 Sharing of Personal Information">
                      <span>05</span>Sharing of Personal Information
                    </a>
                  </li>
                  <li>
                    <a href="#s6" title="06 Third-Party Services">
                      <span>06</span>Third-Party Services
                    </a>
                  </li>
                  <li>
                    <a href="#s7" title="07 Data Security">
                      <span>07</span>Data Security
                    </a>
                  </li>
                  <li>
                    <a href="#s8" title="08 Data Retention">
                      <span>08</span>Data Retention
                    </a>
                  </li>
                  <li>
                    <a href="#s9" title="09 Your Privacy Rights">
                      <span>09</span>Your Privacy Rights
                    </a>
                  </li>
                  <li>
                    <a href="#s10" title="10 Children's Privacy">
                      <span>10</span>
                      {"Children's Privacy"}
                    </a>
                  </li>
                  <li>
                    <a href="#s11" title="11 Changes to This Privacy Policy">
                      <span>11</span>Changes to This Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a href="#s12" title="12 Contact Us">
                      <span>12</span>Contact Us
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
                    At Mohindra Machine, we respect the privacy of our customers, website visitors and
                    business associates. This Privacy Policy explains how personal information may be
                    collected, used, stored and protected when you visit our website, submit a machine enquiry
                    or communicate with our team.
                  </p>
                </div>
                <section className="lg-sec" id="s1">
                  <h2>
                    <span>01</span>Information We Collect
                  </h2>
                  <p>
                    When you submit an enquiry, request a quotation or contact Mohindra Machine, we may
                    collect the following information:
                  </p>
                  <ul>
                    <li>Full name</li>
                    <li>Company or business name</li>
                    <li>Mobile number</li>
                    <li>WhatsApp number</li>
                    <li>Email address</li>
                    <li>Business address and location</li>
                    <li>Machine requirements</li>
                    <li>Production and technical requirements</li>
                    <li>Additional information voluntarily provided by you</li>
                  </ul>
                  <p>
                    We may also collect certain technical information, such as IP address, browser type,
                    device information and website usage data, depending on the website services enabled.
                  </p>
                </section>
                <section className="lg-sec" id="s2">
                  <h2>
                    <span>02</span>How We Use Your Information
                  </h2>
                  <p>
                    Information collected through our website and business communication may be used for the
                    following purposes:
                  </p>
                  <ul>
                    <li>Responding to machine enquiries</li>
                    <li>Preparing machinery quotations</li>
                    <li>Understanding customer requirements</li>
                    <li>Providing technical specifications</li>
                    <li>Communicating regarding machine orders</li>
                    <li>Arranging installation and commissioning</li>
                    <li>Providing after-sales support</li>
                    <li>Processing business transactions</li>
                    <li>Improving website functionality</li>
                    <li>Meeting applicable legal and regulatory requirements</li>
                  </ul>
                  <p>
                    Promotional communications may be sent where permitted by applicable law. Customers may
                    request to stop receiving such communications.
                  </p>
                </section>
                <section className="lg-sec" id="s3">
                  <h2>
                    <span>03</span>Machine Enquiries and Customer Communication
                  </h2>
                  <p>
                    When you submit a machine enquiry through our website, our team may contact you by phone,
                    email or WhatsApp to understand your requirements, discuss available machine
                    configurations and provide relevant product information.
                  </p>
                  <p>
                    Information provided during these communications may be retained for business follow-ups,
                    order processing and customer support.
                  </p>
                </section>
                <section className="lg-sec" id="s4">
                  <h2>
                    <span>04</span>Cookies and Website Analytics
                  </h2>
                  <p>
                    Our website may use cookies and similar technologies to support website functionality,
                    understand visitor activity and improve the browsing experience.
                  </p>
                  <p>
                    Cookies may help us understand which machinery pages visitors access and how they interact
                    with our website.
                  </p>
                  <p>
                    Visitors can manage or disable cookies through their browser settings. Where required by
                    applicable law, consent will be obtained before using non-essential cookies.
                  </p>
                </section>
                <section className="lg-sec" id="s5">
                  <h2>
                    <span>05</span>Sharing of Personal Information
                  </h2>
                  <p>
                    Personal information may be shared with authorised employees, technical teams, service
                    providers, transportation partners or other parties where necessary for business
                    operations, order fulfilment and customer support.
                  </p>
                  <p>
                    Information may also be disclosed when required by law, government authorities or legal
                    proceedings.
                  </p>
                  <p>
                    Any such disclosure shall be limited to the information reasonably necessary for the
                    relevant purpose.
                  </p>
                </section>
                <section className="lg-sec" id="s6">
                  <h2>
                    <span>06</span>Third-Party Services
                  </h2>
                  <p>
                    Our website may contain links or integrations relating to external services, including
                    social media platforms, video platforms, messaging services and website analytics tools.
                  </p>
                  <p>
                    These third-party services may process information according to their own privacy
                    policies. Mohindra Machine is not responsible for the independent privacy practices of
                    external websites.
                  </p>
                </section>
                <section className="lg-sec" id="s7">
                  <h2>
                    <span>07</span>Data Security
                  </h2>
                  <p>
                    We take reasonable technical and organisational measures to protect personal information
                    against unauthorised access, misuse, alteration or disclosure.
                  </p>
                  <p>
                    However, no method of electronic transmission or online data storage can guarantee
                    complete security.
                  </p>
                  <p>
                    Customers are advised not to share passwords, banking credentials or other unnecessary
                    confidential information through website enquiry forms.
                  </p>
                </section>
                <section className="lg-sec" id="s8">
                  <h2>
                    <span>08</span>Data Retention
                  </h2>
                  <p>
                    Personal information may be retained for as long as reasonably necessary to respond to
                    enquiries, manage business relationships, fulfil machine orders, provide customer support
                    and comply with applicable legal obligations.
                  </p>
                  <p>
                    Information that is no longer required should be securely deleted or anonymised, subject
                    to applicable retention requirements.
                  </p>
                </section>
                <section className="lg-sec" id="s9">
                  <h2>
                    <span>09</span>Your Privacy Rights
                  </h2>
                  <p>Subject to applicable data protection laws, individuals may have the right to:</p>
                  <ul>
                    <li>Request information about their personal data.</li>
                    <li>Request correction of inaccurate personal information.</li>
                    <li>Request deletion of personal information.</li>
                    <li>Withdraw consent where processing is based on consent.</li>
                    <li>Opt out of promotional communications.</li>
                    <li>Raise a concern regarding the handling of personal information.</li>
                  </ul>
                  <p>
                    Requests may be submitted using the contact information provided below. We may request
                    reasonable identity verification before processing certain requests.
                  </p>
                </section>
                <section className="lg-sec" id="s10">
                  <h2>
                    <span>10</span>
                    {"Children's Privacy"}
                  </h2>
                  <p>
                    Our website is intended for industrial customers, business owners, professionals and
                    individuals interested in machinery and manufacturing services.
                  </p>
                  <p>
                    It is not directed towards children. Any personal information relating to children shall
                    be handled in accordance with applicable law.
                  </p>
                </section>
                <section className="lg-sec" id="s11">
                  <h2>
                    <span>11</span>Changes to This Privacy Policy
                  </h2>
                  <p>
                    Mohindra Machine may update this Privacy Policy to reflect changes in website
                    functionality, business practices or applicable data protection requirements.
                  </p>
                  <p>The latest version of the Privacy Policy shall be available on this page.</p>
                </section>
                <section className="lg-sec" id="s12">
                  <h2>
                    <span>12</span>Contact Us
                  </h2>
                  <p>
                    If you have questions regarding this Privacy Policy, personal information, data protection
                    or privacy-related requests, please contact us.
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
