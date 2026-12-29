import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Flexographic Printing Machine Manufacturer in India',
  description:
    'Flexographic Printing Machine by Mohindra Machine. Free Lifetime AMC and Free Lifetime Machine Maintenance. Call +91 9988440777.',
  keywords:
    'Flexographic Printing Machine,Flexo Printing Machine,Flexographic Printing Machine Manufacturer,Paper Flexo Printing Machine,Roll to Roll Flexo Printing Machine,Woven Sack Printing Machine,Flexo Printing Machine Manufacturer,Automatic Flexographic Printing Machine,Industrial Flexo Printing Machine,Multi Colour Flexo Printing Machine,Packaging Flexo Printing Machine',
  path: '/flexographic-printing-machines-supplier',
  image: '/images/machines/flexographic-printing-machines.webp',
  socialDescription:
    'Flexographic Printing Machine with Free Lifetime AMC and Free Lifetime Machine Maintenance. Contact +91 9988440777.',
});

export default function FlexographicPrintingMachinesSupplierPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'Flexographic Printing Machine',
          description:
            'Mohindra Machine manufactures Flexographic Printing Machines with anilox roller printing in 2, 4 and 6 colour configurations for paper, film and woven fabric, designed and built in-house in New Delhi. Free Lifetime AMC and Free Lifetime Machine Maintenance for customers.',
          image: [
            'https://www.mahindramachine.com/images/machines/flexographic-printing-machines.webp',
            'https://www.mahindramachine.com/images/banner/flexographic-printing-machines-banner.webp',
          ],
          url: 'https://www.mahindramachine.com/flexographic-printing-machines-supplier',
          category: 'Industrial Printing Machinery',
          countryOfOrigin: { '@type': 'Country', name: 'India' },
          brand: { '@type': 'Brand', name: 'Mohindra Machine' },
          manufacturer: { '@id': 'https://www.mahindramachine.com/#organization' },
          additionalProperty: [
            { '@type': 'PropertyValue', name: 'Printing Technology', value: 'Flexographic Printing' },
            {
              '@type': 'PropertyValue',
              name: 'Printing Colours',
              value: '2 & 4 Colours – Paper Bag Attachment',
            },
            { '@type': 'PropertyValue', name: 'Printing Roller', value: 'Anilox Roller' },
            {
              '@type': 'PropertyValue',
              name: 'Suitable Materials',
              value: 'Paper, Film & Woven Fabric – Application Wise',
            },
            { '@type': 'PropertyValue', name: 'Width & Output', value: 'Built to your requirement' },
            {
              '@type': 'PropertyValue',
              name: 'Manufacturing',
              value: 'In-house design & manufacturing, New Delhi',
            },
            {
              '@type': 'PropertyValue',
              name: 'Installation',
              value: 'On-site installation & operator training',
            },
            {
              '@type': 'PropertyValue',
              name: '6 Colour Flexographic Machine: Printing Colours',
              value: '6 Colours',
            },
            {
              '@type': 'PropertyValue',
              name: '6 Colour Flexographic Machine: Machine Length',
              value: '18.5 Feet',
            },
            {
              '@type': 'PropertyValue',
              name: '6 Colour Flexographic Machine: Machine Width',
              value: '7 Feet',
            },
            {
              '@type': 'PropertyValue',
              name: '6 Colour Flexographic Machine: Machine Height',
              value: '12 Feet',
            },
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
              name: 'What can I print on a flexo machine?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Paper, plastic film and woven fabric. It is commonly used for paper bags, carry bags and woven sacks.',
              },
            },
            {
              '@type': 'Question',
              name: 'How many colours are available?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: '2 and 4 colours as an attachment for paper bag machines, and a 6 colour machine for larger jobs.',
              },
            },
            {
              '@type': 'Question',
              name: 'What is the difference between flexo and rotogravure?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Flexo uses low-cost plates and suits short runs. Rotogravure uses engraved cylinders and suits long runs with fine print.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can it print paper bags?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. The paper roll is printed first and then made into bags on the paper bag making machine.',
              },
            },
            {
              '@type': 'Question',
              name: 'How much space does the 6 colour machine need?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'It is about 18.5 feet long, 7 feet wide and 12 feet high. Final dimensions are confirmed with your order.',
              },
            },
          ],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'VideoObject',
          name: 'Flexographic Printing Machine - Mohindra Machine',
          description:
            'Fast, economical flexo printing for films, paper bags and labels with quick job changeover.',
          thumbnailUrl: 'https://i.ytimg.com/vi/U2Qhx2OzrBc/hqdefault.jpg',
          embedUrl: 'https://www.youtube.com/embed/U2Qhx2OzrBc',
          contentUrl: 'https://www.youtube.com/watch?v=U2Qhx2OzrBc',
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
              name: 'Flexographic Printing Machine',
              item: 'https://www.mahindramachine.com/flexographic-printing-machines-supplier',
            },
          ],
        }}
      />
      <section className="pd-hero">
        <img
          className="pd-hero-img"
          src="/images/banner/md/flexographic-printing-machines-banner.webp"
          srcSet="/images/banner/md/flexographic-printing-machines-banner.webp 900w, /images/banner/flexographic-printing-machines-banner.webp 1536w"
          sizes="100vw"
          alt="Flexographic Printing Machine"
          width="1536"
          height="1024"
          fetchPriority="high"
          title="Flexographic Printing Machine"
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
            <span>Flexographic Printing Machine</span>
          </nav>
          <h1 className="pd-title">
            <span>Flexographic Printing Machine</span> <b>Manufacturer in India</b>
          </h1>
          <p className="pd-tag">
            Fast, economical flexo printing for films, paper bags and labels with quick job changeover.
          </p>
          <div className="pd-btns pd-hero-btns">
            <a
              href="/contact"
              className="pd-btn pd-btn-gold js-enquiry"
              data-machine="Flexographic Printing Machine"
              title="Enquiry Now"
            >
              <i className="fas fa-paper-plane"></i>Enquiry Now
            </a>
            <a
              href={
                'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Flexographic%20Printing%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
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
                <div className="pd-gallery" data-count="9">
                  <div
                    className="pd-main"
                    style={{ '--pd-bg': 'url("/images/machines/md/flexographic-printing-machines.webp")' }}
                  >
                    <img
                      src="/images/machines/md/flexographic-printing-machines.webp"
                      alt="Flexographic Printing Machine manufactured by Mohindra Machine, New Delhi"
                      width="1536"
                      height="1024"
                      title="Flexographic Printing Machine manufactured by Mohindra Machine, New Delhi"
                    />
                    <button type="button" className="pd-arrow pd-prev" aria-label="Previous">
                      <i className="fas fa-chevron-left"></i>
                    </button>
                    <button type="button" className="pd-arrow pd-next" aria-label="Next">
                      <i className="fas fa-chevron-right"></i>
                    </button>
                  </div>
                  <div className="pd-thumbs-wrap">
                    <button type="button" className="pd-t-arrow pd-t-prev" aria-label="Previous photos">
                      <i className="fas fa-chevron-left"></i>
                    </button>
                    <div className="pd-thumbs">
                      <button
                        type="button"
                        className="pd-thumb active"
                        data-type="img"
                        data-src="/images/machines/md/flexographic-printing-machines.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/machines/sm/flexographic-printing-machines.webp"
                          alt="Flexographic Printing Machine by Mohindra Machine"
                          loading="lazy"
                          title="Flexographic Printing Machine by Mohindra Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/flexographic-printing-machine-1.webp"
                        aria-label="Flexographic Printing Machine sample 1"
                        title="Flexographic Printing Machine sample 1"
                      >
                        <img
                          src="/images/industries/sm/flexographic-printing-machine-1.webp"
                          alt="Flexographic Printing Machine sample 1 – made on flexographic printing machines"
                          loading="lazy"
                          title="Flexographic Printing Machine sample 1 – made on flexographic printing machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb pd-thumb-yt"
                        data-type="yt"
                        data-src="https://i.ytimg.com/vi/U2Qhx2OzrBc/hqdefault.jpg"
                        data-yt="U2Qhx2OzrBc"
                        data-list=""
                        aria-label="Play video: Flexographic Printing Machine"
                        title="Flexographic Printing Machine"
                      >
                        <img
                          src="https://i.ytimg.com/vi/U2Qhx2OzrBc/hqdefault.jpg"
                          alt="Flexographic Printing Machine video"
                          loading="lazy"
                          title="Flexographic Printing Machine video"
                        />
                        <span className="pd-thumb-play">
                          <i className="fab fa-youtube"></i>
                        </span>
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/banner/md/flexographic-printing-machines-banner.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/banner/sm/flexographic-printing-machines-banner.webp"
                          alt="Flexographic Printing Machine"
                          loading="lazy"
                          title="Flexographic Printing Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/flexographic-printing-machine-2.webp"
                        aria-label="Flexographic Printing Machine sample 2"
                        title="Flexographic Printing Machine sample 2"
                      >
                        <img
                          src="/images/industries/sm/flexographic-printing-machine-2.webp"
                          alt="Flexographic Printing Machine sample 2 – made on flexographic printing machines"
                          loading="lazy"
                          title="Flexographic Printing Machine sample 2 – made on flexographic printing machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/flexographic-printing-machine-3.webp"
                        aria-label="Flexographic Printing Machine sample 3"
                        title="Flexographic Printing Machine sample 3"
                      >
                        <img
                          src="/images/industries/sm/flexographic-printing-machine-3.webp"
                          alt="Flexographic Printing Machine sample 3 – made on flexographic printing machines"
                          loading="lazy"
                          title="Flexographic Printing Machine sample 3 – made on flexographic printing machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/flexographic-printing-machine-4.webp"
                        aria-label="Flexographic Printing Machine sample 4"
                        title="Flexographic Printing Machine sample 4"
                      >
                        <img
                          src="/images/industries/sm/flexographic-printing-machine-4.webp"
                          alt="Flexographic Printing Machine sample 4 – made on flexographic printing machines"
                          loading="lazy"
                          title="Flexographic Printing Machine sample 4 – made on flexographic printing machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/flexographic-printing-machine-5.webp"
                        aria-label="Flexographic Printing Machine sample 5"
                        title="Flexographic Printing Machine sample 5"
                      >
                        <img
                          src="/images/industries/sm/flexographic-printing-machine-5.webp"
                          alt="Flexographic Printing Machine sample 5 – made on flexographic printing machines"
                          loading="lazy"
                          title="Flexographic Printing Machine sample 5 – made on flexographic printing machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/flexographic-printing-machine-6.webp"
                        aria-label="Flexographic Printing Machine sample 6"
                        title="Flexographic Printing Machine sample 6"
                      >
                        <img
                          src="/images/industries/sm/flexographic-printing-machine-6.webp"
                          alt="Flexographic Printing Machine sample 6 – made on flexographic printing machines"
                          loading="lazy"
                          title="Flexographic Printing Machine sample 6 – made on flexographic printing machines"
                        />
                      </button>
                    </div>
                    <button type="button" className="pd-t-arrow pd-t-next" aria-label="Next photos">
                      <i className="fas fa-chevron-right"></i>
                    </button>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <h2 className="pd-h" id="pd-ov">
                  Product Overview
                </h2>
                <p>
                  {'A '}
                  <strong>flexographic printing machine</strong>
                  {
                    ' prints with flexible plates that are quick to change. That makes it a good choice when your orders are small or your designs change often. It prints on '
                  }
                  <strong>paper, plastic film and woven fabric</strong>.
                </p>
                <p>
                  {'The ink goes on through an '}
                  <strong>anilox roller</strong>
                  {
                    ', which keeps the colour even from start to end. We make 2 and 4 colour flexo units that fit with a '
                  }
                  <a
                    className="pd-link"
                    href="/paper-bag-making-machines-supplier"
                    title="paper bag making machine"
                  >
                    paper bag making machine
                  </a>
                  {', and a '}
                  <strong>6 colour flexo printing machine</strong>
                  {' for bigger work. Width and output are set to your requirement.'}
                </p>
                <p>
                  {'Most of the demand for flexo comes from people who print '}
                  <strong>paper bags, carry bags, labels and woven sacks</strong>. Their orders are for many
                  customers, each with a different name and design. Changing a plate takes far less effort
                  than changing an engraved cylinder, so these small orders stay profitable.
                </p>
                <p>
                  {'To suggest the right machine, we need to know four things: the '}
                  <strong>material, the roll width, the number of colours</strong>
                  {
                    ' and how much you print in a day. If you have a sample of the print you want, send its photo on WhatsApp. We design and build the machine in New Delhi and train your operator when it is installed.'
                  }
                </p>
                <p>
                  {
                    'Not sure whether flexo is right for you? If you print the same design in very large quantities, a '
                  }
                  <a
                    className="pd-link"
                    href="/rotogravure-printing-machines-supplier"
                    title="rotogravure printing machine"
                  >
                    rotogravure printing machine
                  </a>
                  {
                    ' may work out better. Call us with your monthly quantity and we will give you an honest suggestion.'
                  }
                </p>
                <div className="pd-btns">
                  <a
                    href="/contact"
                    className="pd-btn pd-btn-gold js-enquiry"
                    data-machine="Flexographic Printing Machine"
                    title="Enquiry Now"
                  >
                    <i className="fas fa-paper-plane me-2"></i>Enquiry Now
                  </a>
                  <a
                    href={
                      'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Flexographic%20Printing%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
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
                          <i className="fas fa-print"></i>
                        </td>
                        <th scope="row">Printing Technology</th>
                        <td>Flexographic Printing</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-palette"></i>
                        </td>
                        <th scope="row">Printing Colours</th>
                        <td>{'2 & 4 Colours – Paper Bag Attachment'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-circle-notch"></i>
                        </td>
                        <th scope="row">Printing Roller</th>
                        <td>Anilox Roller</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-scroll"></i>
                        </td>
                        <th scope="row">Suitable Materials</th>
                        <td>{'Paper, Film & Woven Fabric – Application Wise'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-ruler-horizontal"></i>
                        </td>
                        <th scope="row">{'Width & Output'}</th>
                        <td>Built to your requirement</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-tools"></i>
                        </td>
                        <th scope="row">Manufacturing</th>
                        <td>{'In-house design & manufacturing, New Delhi'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-user-cog"></i>
                        </td>
                        <th scope="row">Installation</th>
                        <td>{'On-site installation & operator training'}</td>
                      </tr>
                    </tbody>
                  </table>
                  <div className="pd-models">
                    <h3>6 Colour Flexographic Machine</h3>
                    <div className="pd-models-scroll">
                      <table className="pd-specs">
                        <thead>
                          <tr>
                            <th scope="col">Specification</th>
                            <th scope="col">Details</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">Printing Colours</th>
                            <td>6 Colours</td>
                          </tr>
                          <tr>
                            <th scope="row">Machine Length</th>
                            <td>18.5 Feet</td>
                          </tr>
                          <tr>
                            <th scope="row">Machine Width</th>
                            <td>7 Feet</td>
                          </tr>
                          <tr>
                            <th scope="row">Machine Height</th>
                            <td>12 Feet</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <p>Reference dimensions. Final manufacturing dimensions are confirmed with your order.</p>
                  </div>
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
                      <h3>Multi-colour flexo configuration</h3>
                      <p>Colour stations configured for your print job.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-bullseye"></i>
                      <h3>Quick job changeover</h3>
                      <p>Fast plate and job change for short runs.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-sliders-h"></i>
                      <h3>Economical for shorter runs</h3>
                      <p>Low cost per print on shorter orders.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-fire-alt"></i>
                      <h3>Good register for multi-colour prints</h3>
                      <p>Clean multi-colour register.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-tools"></i>
                      <h3>Drying between print stations</h3>
                      <p>Ink dries between stations for sharp prints.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-shield-alt"></i>
                      <h3>Built to your web width</h3>
                      <p>Built for your material width.</p>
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
                  data-yt="U2Qhx2OzrBc"
                  aria-label="Play video: Flexographic Printing Machine"
                >
                  <img
                    src="https://i.ytimg.com/vi/U2Qhx2OzrBc/hqdefault.jpg"
                    alt="Flexographic Printing Machine video"
                    width="480"
                    height="360"
                    loading="lazy"
                    title="Flexographic Printing Machine video"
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
                      <b>Flexographic Printing Machine</b>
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
                    href="/images/industries/flexographic-printing-machine-1.webp"
                    data-lightbox="pd-samples"
                    data-title="Flexographic Printing Machine sample 1"
                    className="pd-sample"
                    title="Flexographic Printing Machine sample 1"
                  >
                    <img
                      src="/images/industries/md/flexographic-printing-machine-1.webp"
                      alt="Flexographic Printing Machine sample 1 – made on flexographic printing machines"
                      loading="lazy"
                      title="Flexographic Printing Machine sample 1 – made on flexographic printing machines"
                    />
                  </a>
                  <a
                    href="/images/industries/flexographic-printing-machine-2.webp"
                    data-lightbox="pd-samples"
                    data-title="Flexographic Printing Machine sample 2"
                    className="pd-sample"
                    title="Flexographic Printing Machine sample 2"
                  >
                    <img
                      src="/images/industries/md/flexographic-printing-machine-2.webp"
                      alt="Flexographic Printing Machine sample 2 – made on flexographic printing machines"
                      loading="lazy"
                      title="Flexographic Printing Machine sample 2 – made on flexographic printing machines"
                    />
                  </a>
                  <a
                    href="/images/industries/flexographic-printing-machine-3.webp"
                    data-lightbox="pd-samples"
                    data-title="Flexographic Printing Machine sample 3"
                    className="pd-sample"
                    title="Flexographic Printing Machine sample 3"
                  >
                    <img
                      src="/images/industries/md/flexographic-printing-machine-3.webp"
                      alt="Flexographic Printing Machine sample 3 – made on flexographic printing machines"
                      loading="lazy"
                      title="Flexographic Printing Machine sample 3 – made on flexographic printing machines"
                    />
                  </a>
                  <a
                    href="/images/industries/flexographic-printing-machine-4.webp"
                    data-lightbox="pd-samples"
                    data-title="Flexographic Printing Machine sample 4"
                    className="pd-sample"
                    title="Flexographic Printing Machine sample 4"
                  >
                    <img
                      src="/images/industries/md/flexographic-printing-machine-4.webp"
                      alt="Flexographic Printing Machine sample 4 – made on flexographic printing machines"
                      loading="lazy"
                      title="Flexographic Printing Machine sample 4 – made on flexographic printing machines"
                    />
                  </a>
                  <a
                    href="/images/industries/flexographic-printing-machine-5.webp"
                    data-lightbox="pd-samples"
                    data-title="Flexographic Printing Machine sample 5"
                    className="pd-sample"
                    title="Flexographic Printing Machine sample 5"
                  >
                    <img
                      src="/images/industries/md/flexographic-printing-machine-5.webp"
                      alt="Flexographic Printing Machine sample 5 – made on flexographic printing machines"
                      loading="lazy"
                      title="Flexographic Printing Machine sample 5 – made on flexographic printing machines"
                    />
                  </a>
                  <a
                    href="/images/industries/flexographic-printing-machine-6.webp"
                    data-lightbox="pd-samples"
                    data-title="Flexographic Printing Machine sample 6"
                    className="pd-sample"
                    title="Flexographic Printing Machine sample 6"
                  >
                    <img
                      src="/images/industries/md/flexographic-printing-machine-6.webp"
                      alt="Flexographic Printing Machine sample 6 – made on flexographic printing machines"
                      loading="lazy"
                      title="Flexographic Printing Machine sample 6 – made on flexographic printing machines"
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
                          What can I print on a flexo machine?
                        </button>
                      </h3>
                      <div
                        id="pf0"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf0h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          <strong>Paper, plastic film and woven fabric.</strong>
                          {' It is commonly used for paper bags, carry bags and woven sacks.'}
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
                          How many colours are available?
                        </button>
                      </h3>
                      <div
                        id="pf1"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf1h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          <strong>2 and 4 colours</strong>
                          {' as an attachment for paper bag machines, and a '}
                          <strong>6 colour</strong>
                          {' machine for larger jobs.'}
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
                          What is the difference between flexo and rotogravure?
                        </button>
                      </h3>
                      <div
                        id="pf2"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf2h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'Flexo uses low-cost plates and suits short runs. '}
                          <a
                            className="pd-link"
                            href="/rotogravure-printing-machines-supplier"
                            title="Rotogravure"
                          >
                            Rotogravure
                          </a>
                          {' uses engraved cylinders and suits long runs with fine print.'}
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
                          Can it print paper bags?
                        </button>
                      </h3>
                      <div
                        id="pf3"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf3h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'Yes. The paper roll is printed first and then made into bags on the '}
                          <a
                            className="pd-link"
                            href="/paper-bag-making-machines-supplier"
                            title="paper bag making machine"
                          >
                            paper bag making machine
                          </a>
                          .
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
                          How much space does the 6 colour machine need?
                        </button>
                      </h3>
                      <div
                        id="pf4"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf4h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'It is about '}
                          <strong>18.5 feet long, 7 feet wide and 12 feet high</strong>. Final dimensions are
                          confirmed with your order.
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
