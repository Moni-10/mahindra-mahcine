import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Pharmaceutical Foil Printing Machine Manufacturer in India',
  description:
    'Pharmaceutical Foil Printing Machine for blister, strip and Alu Alu foil, 1 to 8 colours. Free Lifetime AMC and Maintenance. Call +91 9988440777.',
  keywords:
    'Pharmaceutical Foil Printing Machine,Blister Foil Printing Machine,Pharma Foil Printing Machine,Alu Alu Foil Printing Machine,Strip Foil Printing Machine,Aluminium Foil Printing Machine for Pharma,Pharmaceutical Foil Printing Machine Manufacturer,Blister Foil Printing Machine Price,Pharma Foil Rotogravure Printing Machine,Medicine Foil Printing Machine,Pharmaceutical Foil Printing Machine in India',
  path: '/pharmaceutical-foil-printing-machine-supplier',
  image: '/images/machines/pharmaceutical-foil-printing-machine.webp',
  socialDescription:
    'Pharmaceutical Foil Printing Machine for blister and strip foil, 1 to 8 colours, 500 to 1000 mm web. Contact +91 9988440777.',
});

export default function PharmaceuticalFoilPrintingMachineSupplierPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'Pharmaceutical Foil Printing Machine',
          description:
            'Mohindra Machine manufactures rotogravure Pharmaceutical Foil Printing Machines for blister, strip and Alu Alu foil, in 1 to 8 colours and web widths of 500, 600, 800 and 1000 mm, with an AC frequency drive. Free Lifetime AMC and Free Lifetime Machine Maintenance for customers.',
          image: [
            'https://www.mahindramachine.com/images/machines/pharmaceutical-foil-printing-machine.webp',
            'https://www.mahindramachine.com/images/banner/pharmaceutical-foil-printing-machine-banner.webp',
          ],
          url: 'https://www.mahindramachine.com/pharmaceutical-foil-printing-machine-supplier',
          category: 'Pharmaceutical Packaging Machinery',
          countryOfOrigin: { '@type': 'Country', name: 'India' },
          brand: { '@type': 'Brand', name: 'Mohindra Machine' },
          manufacturer: { '@id': 'https://www.mahindramachine.com/#organization' },
          additionalProperty: [
            {
              '@type': 'PropertyValue',
              name: 'Machine Type',
              value: 'Roll-to-roll pharma foil rotogravure press',
            },
            {
              '@type': 'PropertyValue',
              name: 'Production Capacity',
              value: 'Depends on foil width, thickness and speed. Indicative reel load of 400–500 kg',
            },
            {
              '@type': 'PropertyValue',
              name: 'Operating Speed',
              value: '100–150 MPM across the pharma foil range',
            },
            { '@type': 'PropertyValue', name: 'Working Width / Size', value: '500 mm commonly selected' },
            { '@type': 'PropertyValue', name: 'Power Supply', value: 'Three-phase commonly selected' },
            {
              '@type': 'PropertyValue',
              name: 'Total Power Consumption',
              value: 'Varies by station count and heating configuration',
            },
            {
              '@type': 'PropertyValue',
              name: 'Machine Dimensions',
              value: 'Approx. 12–13 ft long for 2 colours and 18 ft for 3 colours',
            },
            {
              '@type': 'PropertyValue',
              name: 'Machine Weight',
              value: 'Approx. 2 tonnes for 2 colours and 3 tonnes for 3 colours',
            },
            {
              '@type': 'PropertyValue',
              name: 'Automation Grade',
              value: 'Manual / Semi-Automatic / Fully Automatic',
            },
            { '@type': 'PropertyValue', name: 'Country of Origin', value: 'India' },
            { '@type': 'PropertyValue', name: 'Annual Maintenance Contract', value: 'Free Lifetime AMC' },
            {
              '@type': 'PropertyValue',
              name: 'Machine Maintenance',
              value: 'Free Lifetime Machine Maintenance for Customers',
            },
          ],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What does a pharmaceutical foil printing machine print?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Brand artwork, batch numbers, expiry and manufacturing dates, MRP, logos and barcodes on the foil used for tablet and capsule packs.',
              },
            },
            {
              '@type': 'Question',
              name: 'Which materials can it print?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Pharmaceutical aluminium foil, blister foil, strip foil and laminated foil. For PVC, PVDC, PET, BOPP or LDPE film, ask us about our other printing machines.',
              },
            },
            {
              '@type': 'Question',
              name: 'How many colours and what widths are available?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: '1 to 8 colours, in web widths of 500, 600, 800 or 1000 mm.',
              },
            },
            {
              '@type': 'Question',
              name: 'What should I share for a quotation?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'A foil sample, the web width and roll size, the number of colours, your expected daily output and the artwork. Call or WhatsApp +91 99884 40777.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do you install the machine and train operators?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. We install the machine at your site, train your operators and support you after installation with process settings, maintenance advice and spare parts.',
              },
            },
          ],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'VideoObject',
          name: 'Pharmaceutical Foil Printing Machine - Mohindra Machine',
          description:
            'Prints batch numbers, expiry dates and branding on blister, strip and Alu Alu pharma foil, in 1 to 8 colours.',
          thumbnailUrl: 'https://i.ytimg.com/vi/KPLtrUglCbk/hqdefault.jpg',
          embedUrl: 'https://www.youtube.com/embed/KPLtrUglCbk',
          contentUrl: 'https://www.youtube.com/watch?v=KPLtrUglCbk',
          uploadDate: '2026-01-01',
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.mahindramachine.com' },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Our Machines',
              item: 'https://www.mahindramachine.com/our-machines',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Pharmaceutical Foil Printing Machine',
              item: 'https://www.mahindramachine.com/pharmaceutical-foil-printing-machine-supplier',
            },
          ],
        }}
      />
      <section className="pd-hero">
        <img
          className="pd-hero-img"
          src="/images/banner/md/pharmaceutical-foil-printing-machine-banner.webp"
          srcSet="/images/banner/md/pharmaceutical-foil-printing-machine-banner.webp 900w, /images/banner/pharmaceutical-foil-printing-machine-banner.webp 1536w"
          sizes="100vw"
          alt="Pharmaceutical Foil Printing Machine"
          width="1536"
          height="1024"
          fetchPriority="high"
          title="Pharmaceutical Foil Printing Machine"
        />
        <div className="container pd-hero-in">
          <nav className="pd-crumb" aria-label="Breadcrumb">
            <a href="/" title="Home">
              Home
            </a>
            <i className="fas fa-chevron-right"></i>
            <a href="/our-machines" title="Products">
              Products
            </a>
            <i className="fas fa-chevron-right"></i>
            <span>Pharmaceutical Foil Printing Machine</span>
          </nav>
          <h1 className="pd-title">
            <span>Pharmaceutical Foil Printing Machine</span> <b>Manufacturer in India</b>
          </h1>
          <p className="pd-tag">
            Rotogravure printing for blister, strip and Alu Alu pharmaceutical foil, in 1 to 8 colours.
          </p>
          <div className="pd-btns pd-hero-btns">
            <a
              href="/contact"
              className="pd-btn pd-btn-gold js-enquiry"
              data-machine="Pharmaceutical Foil Printing Machine"
              title="Enquiry Now"
            >
              <i className="fas fa-paper-plane"></i>Enquiry Now
            </a>
            <a
              href={
                'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Pharmaceutical%20Foil%20Printing%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
              }
              target="_blank"
              rel="noopener"
              className="pd-btn pd-btn-wa"
              title="WhatsApp Enquiry"
            >
              <i className="fab fa-whatsapp"></i>WhatsApp Enquiry
            </a>
            <a href="/our-machines" className="pd-btn pd-btn-line" title="View All Machines">
              <i className="fas fa-th-large"></i>View All Machines
            </a>
          </div>
        </div>
      </section>
      <div className="pd-page">
        <div className="container">
          <section className="pd-card pd-ov" aria-labelledby="pd-ov">
            <div className="row g-4 align-items-start">
              <div className="col-lg-6">
                <div className="pd-gallery" data-count="4">
                  <div
                    className="pd-main"
                    style={{
                      '--pd-bg': 'url("/images/machines/md/pharmaceutical-foil-printing-machine.webp")',
                    }}
                  >
                    <img
                      src="/images/machines/md/pharmaceutical-foil-printing-machine.webp"
                      alt="Pharmaceutical Foil Printing Machine manufactured by Mohindra Machine, New Delhi"
                      width="1536"
                      height="1024"
                      title="Pharmaceutical Foil Printing Machine manufactured by Mohindra Machine, New Delhi"
                    />
                    <button type="button" className="pd-arrow pd-prev" aria-label="Previous">
                      <i className="fas fa-chevron-left"></i>
                    </button>
                    <button type="button" className="pd-arrow pd-next" aria-label="Next">
                      <i className="fas fa-chevron-right"></i>
                    </button>
                  </div>
                  <div className="pd-thumbs-wrap">
                    <div className="pd-thumbs">
                      <button
                        type="button"
                        className="pd-thumb active"
                        data-type="img"
                        data-src="/images/machines/md/pharmaceutical-foil-printing-machine.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/machines/sm/pharmaceutical-foil-printing-machine.webp"
                          alt="Pharmaceutical Foil Printing Machine by Mohindra Machine"
                          loading="lazy"
                          title="Pharmaceutical Foil Printing Machine by Mohindra Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/Printed-Pharmaceutical-Foil-Packaging-Samples.webp"
                        aria-label="Printed pharma foil"
                        title="Printed pharma foil"
                      >
                        <img
                          src="/images/industries/sm/Printed-Pharmaceutical-Foil-Packaging-Samples.webp"
                          alt="Printed Pharmaceutical Foil Packaging Samples - printed packaging made on Mohindra machines"
                          loading="lazy"
                          title="Printed Pharmaceutical Foil Packaging Samples - printed packaging made on Mohindra machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb pd-thumb-yt"
                        data-type="yt"
                        data-src="https://i.ytimg.com/vi/KPLtrUglCbk/hqdefault.jpg"
                        data-yt="KPLtrUglCbk"
                        data-list=""
                        aria-label="Play video: Pharmaceutical Foil Printing Machine"
                        title="Pharmaceutical Foil Printing Machine"
                      >
                        <img
                          src="https://i.ytimg.com/vi/KPLtrUglCbk/hqdefault.jpg"
                          alt="Pharmaceutical Foil Printing Machine video"
                          loading="lazy"
                          title="Pharmaceutical Foil Printing Machine video"
                        />
                        <span className="pd-thumb-play">
                          <i className="fab fa-youtube"></i>
                        </span>
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/banner/md/pharmaceutical-foil-printing-machine-banner.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/banner/sm/pharmaceutical-foil-printing-machine-banner.webp"
                          alt="Pharmaceutical Foil Printing Machine"
                          loading="lazy"
                          title="Pharmaceutical Foil Printing Machine"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <h2 className="pd-h" id="pd-ov">
                  Product Overview
                </h2>
                <p>
                  {'Every strip of tablets carries the brand, the '}
                  <strong>batch number, the expiry date and the MRP</strong>
                  {', and all of it has to be right. Our '}
                  <strong>pharmaceutical foil printing machine</strong>
                  {' prints that foil before it goes to the blister or strip packing line, in '}
                  <strong>1 to 8 colours</strong>
                  {' and web widths from '}
                  <strong>500 to 1000 mm</strong>.
                </p>
                <p>
                  {'It works on the '}
                  <strong>rotogravure</strong>
                  {
                    ' principle. An engraved cylinder lays down the same film of ink from the first metre of the roll to the last, so the print on the thousandth strip matches the first one. Registration is accurate, which matters when the text is small and has to sit inside a printed box.'
                  }
                </p>
                <p>
                  {'The machine runs on '}
                  <strong>pharmaceutical aluminium foil, blister foil, strip foil and laminated foil</strong>
                  {'. You will see its work on '}
                  <strong>
                    blister packs of tablets and capsules, strip packs and Alu Alu (cold form) packs
                  </strong>
                  , and on nutraceutical and healthcare products. Before we finalise a machine we check your
                  foil thickness, coating and ink.
                </p>
                <p>
                  {'You choose the build. Shafts can be '}
                  <strong>mechanical or air shafts</strong>
                  {', the unwind brake and rewinder can be manual, powder or '}
                  <strong>AC frequency drive</strong>
                  {', rubber rollers can be manual or pneumatic, and heating can be '}
                  <strong>electrical, hot air or thermic fluid</strong>. An edge guide is available to keep
                  the web straight. Every machine is made and tested in our New Delhi workshop.
                </p>
                <p>
                  {'For general packaging films and paper, look at our '}
                  <a
                    className="pd-link"
                    href="/rotogravure-printing-machines-supplier"
                    title="rotogravure printing machine"
                  >
                    rotogravure printing machine
                  </a>
                  {'. To cut printed foil rolls into narrow reels for the packing line, use a '}
                  <a
                    className="pd-link"
                    href="/slitting-and-rewinding-machines-supplier"
                    title="slitting and rewinding machine"
                  >
                    slitting and rewinding machine
                  </a>
                  .
                </p>
                <div className="pd-btns">
                  <a
                    href="/contact"
                    className="pd-btn pd-btn-gold js-enquiry"
                    data-machine="Pharmaceutical Foil Printing Machine"
                    title="Enquiry Now"
                  >
                    <i className="fas fa-paper-plane me-2"></i>Enquiry Now
                  </a>
                  <a
                    href={
                      'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Pharmaceutical%20Foil%20Printing%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
                    }
                    target="_blank"
                    rel="noopener"
                    className="pd-btn pd-btn-wa"
                    title="WhatsApp Enquiry"
                  >
                    <i className="fab fa-whatsapp me-2"></i>WhatsApp Enquiry
                  </a>
                  <a href="/our-machines" className="pd-btn pd-btn-line" title="View All Machines">
                    <i className="fas fa-th-large me-2"></i>View All Machines
                  </a>
                </div>
              </div>
            </div>
          </section>
          <div className="row g-4 pd-row">
            <div className="col-12">
              <section className="pd-card" aria-labelledby="pd-specs">
                <div className="pd-card-body">
                  <h2 className="pd-h" id="pd-specs">
                    Technical Specifications
                  </h2>
                  <table className="pd-specs">
                    <tbody>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-industry"></i>
                        </td>
                        <th scope="row">Machine Type</th>
                        <td>Roll-to-roll pharma foil rotogravure press</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-chart-line"></i>
                        </td>
                        <th scope="row">Production Capacity</th>
                        <td>
                          Depends on foil width, thickness and speed. Indicative reel load of 400–500 kg
                        </td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-tachometer-alt"></i>
                        </td>
                        <th scope="row">Operating Speed</th>
                        <td>100–150 MPM across the pharma foil range</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-ruler-horizontal"></i>
                        </td>
                        <th scope="row">Working Width / Size</th>
                        <td>500 mm commonly selected</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-plug"></i>
                        </td>
                        <th scope="row">Power Supply</th>
                        <td>Three-phase commonly selected</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-bolt"></i>
                        </td>
                        <th scope="row">Total Power Consumption</th>
                        <td>Varies by station count and heating configuration</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-ruler-combined"></i>
                        </td>
                        <th scope="row">Machine Dimensions</th>
                        <td>Approx. 12–13 ft long for 2 colours and 18 ft for 3 colours</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-cube"></i>
                        </td>
                        <th scope="row">Machine Weight</th>
                        <td>Approx. 2 tonnes for 2 colours and 3 tonnes for 3 colours</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-cogs"></i>
                        </td>
                        <th scope="row">Automation Grade</th>
                        <td>Manual / Semi-Automatic / Fully Automatic</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-globe-asia"></i>
                        </td>
                        <th scope="row">Country of Origin</th>
                        <td>India</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
            <div className="col-12">
              <section className="pd-card" aria-labelledby="pd-feat">
                <div className="pd-card-body">
                  <h2 className="pd-h" id="pd-feat">
                    {'Key Features & Benefits'}
                  </h2>
                  <div className="pd-feats" style={{ '--n': '6' }}>
                    <div className="pd-feat">
                      <i className="fas fa-cogs"></i>
                      <h3>1 to 8 colour configuration</h3>
                      <p>Colour units chosen for your foil artwork.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-bullseye"></i>
                      <h3>Web widths from 500 to 1000 mm</h3>
                      <p>Built for 500, 600, 800 or 1000 mm web.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-sliders-h"></i>
                      <h3>AC frequency drive</h3>
                      <p>Smooth speed control through an AC frequency drive.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-fire-alt"></i>
                      <h3>Accurate print registration</h3>
                      <p>Batch numbers and branding print exactly in place.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-tools"></i>
                      <h3>Electrical, hot air or thermic fluid heating</h3>
                      <p>Pick the heating that suits your ink and factory.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-shield-alt"></i>
                      <h3>Heavy-duty frame for low vibration</h3>
                      <p>A rigid frame keeps the print steady at speed.</p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
          <div className="pd-row pd-duo pd-duo-2">
            <section className="pd-card pd-card-pad" aria-labelledby="pd-vid">
              <h2 className="pd-h" id="pd-vid">
                Machine Video
              </h2>
              <div className="yv-frame">
                <button
                  type="button"
                  className="yv-play yt-face"
                  data-yt="KPLtrUglCbk"
                  aria-label="Play video: Pharmaceutical Foil Printing Machine"
                >
                  <img
                    src="https://i.ytimg.com/vi/KPLtrUglCbk/hqdefault.jpg"
                    alt="Pharmaceutical Foil Printing Machine video"
                    width="480"
                    height="360"
                    loading="lazy"
                    title="Pharmaceutical Foil Printing Machine video"
                  />
                  <span className="yt-top">
                    <img
                      className="yt-avatar"
                      src="/images/favicon-96.png"
                      alt="Mohindra Machine logo"
                      width="36"
                      height="36"
                      loading="lazy"
                      title="Mohindra Machine logo"
                    />
                    <span className="yt-meta">
                      <b>Pharmaceutical Foil Printing Machine</b>
                      <small>Mohindra Machine</small>
                    </span>
                  </span>
                  <span className="yt-btn" aria-hidden="true">
                    <svg viewBox="0 0 68 48" width="68" height="48">
                      <path
                        className="yt-btn-bg"
                        d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z"
                      />
                      <path d="M45 24 27 14v20" fill="#fff" />
                    </svg>
                  </span>
                  <span className="yt-watch">
                    <i className="fab fa-youtube"></i>
                    {' Watch on YouTube'}
                  </span>
                </button>
              </div>
            </section>
            <section className="pd-card pd-card-pad" aria-labelledby="pd-smp">
              <h2 className="pd-h" id="pd-smp">
                Sample Images
              </h2>
              <div className="pd-samples-box">
                <div className="pd-samples owl-carousel">
                  <a
                    href="/images/industries/Printed-Pharmaceutical-Foil-Packaging-Samples.webp"
                    data-lightbox="pd-samples"
                    data-title="Printed pharma foil"
                    className="pd-sample"
                    title="Printed pharma foil"
                  >
                    <img
                      src="/images/industries/md/Printed-Pharmaceutical-Foil-Packaging-Samples.webp"
                      alt="Printed pharma foil – made on pharmaceutical foil printing machines"
                      loading="lazy"
                      title="Printed pharma foil – made on pharmaceutical foil printing machines"
                    />
                  </a>
                </div>
                <button type="button" className="pd-arrow pd-s-prev" aria-label="Previous samples">
                  <i className="fas fa-chevron-left"></i>
                </button>
                <button type="button" className="pd-arrow pd-s-next" aria-label="Next samples">
                  <i className="fas fa-chevron-right"></i>
                </button>
              </div>
            </section>
          </div>
          <div className="row g-4 pd-row">
            <div className="col-lg-6">
              <section className="pd-card pd-faq-card" aria-labelledby="pd-faq">
                <div className="pd-card-body">
                  <h2 className="pd-h" id="pd-faq">
                    Frequently Asked Questions
                  </h2>
                  <div className="accordion pd-faq" id="pdFaq">
                    <div className="accordion-item">
                      <h3 className="accordion-header" id="pf0h">
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#pf0"
                          aria-expanded="false"
                          aria-controls="pf0"
                        >
                          What does a pharmaceutical foil printing machine print?
                        </button>
                      </h3>
                      <div
                        id="pf0"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf0h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'Brand artwork, '}
                          <strong>
                            batch numbers, expiry and manufacturing dates, MRP, logos and barcodes
                          </strong>
                          {' on the foil used for tablet and capsule packs.'}
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <h3 className="accordion-header" id="pf1h">
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#pf1"
                          aria-expanded="false"
                          aria-controls="pf1"
                        >
                          Which materials can it print?
                        </button>
                      </h3>
                      <div
                        id="pf1"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf1h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          <strong>
                            Pharmaceutical aluminium foil, blister foil, strip foil and laminated foil.
                          </strong>
                          {
                            ' For PVC, PVDC, PET, BOPP or LDPE film, ask us about our other printing machines.'
                          }
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <h3 className="accordion-header" id="pf2h">
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#pf2"
                          aria-expanded="false"
                          aria-controls="pf2"
                        >
                          How many colours and what widths are available?
                        </button>
                      </h3>
                      <div
                        id="pf2"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf2h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          <strong>1 to 8 colours</strong>
                          {', in web widths of '}
                          <strong>500, 600, 800 or 1000 mm</strong>.
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <h3 className="accordion-header" id="pf3h">
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#pf3"
                          aria-expanded="false"
                          aria-controls="pf3"
                        >
                          What should I share for a quotation?
                        </button>
                      </h3>
                      <div
                        id="pf3"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf3h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {
                            'A foil sample, the web width and roll size, the number of colours, your expected daily output and the artwork. Call or WhatsApp '
                          }
                          <strong>+91 99884 40777</strong>.
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <h3 className="accordion-header" id="pf4h">
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#pf4"
                          aria-expanded="false"
                          aria-controls="pf4"
                        >
                          Do you install the machine and train operators?
                        </button>
                      </h3>
                      <div
                        id="pf4"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf4h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          Yes. We install the machine at your site, train your operators and support you after
                          installation with process settings, maintenance advice and spare parts.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
            <div className="col-lg-6">
              <section className="pd-card pd-card-pad" aria-labelledby="pd-why">
                <h2 className="pd-h" id="pd-why">
                  Why Choose Us?
                </h2>
                <ul className="pd-why">
                  <li>
                    <i className="fas fa-check-circle"></i>40+ Years Manufacturing Experience
                  </li>
                  <li>
                    <i className="fas fa-check-circle"></i>
                    {'In-House Design & Component Manufacturing'}
                  </li>
                  <li>
                    <i className="fas fa-check-circle"></i>Customized Machine Solutions
                  </li>
                  <li>
                    <i className="fas fa-check-circle"></i>
                    {'Reliable Performance & Long Service Life'}
                  </li>
                  <li>
                    <i className="fas fa-check-circle"></i>Lifetime Maintenance Support
                  </li>
                </ul>
                <a href="tel:+919988440777" className="pd-call" title="+91 99884 40777">
                  <i className="fas fa-phone-alt"></i>+91 99884 40777
                </a>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
