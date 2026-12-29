import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Tissue Paper Making Machine Manufacturer in India',
  description:
    'Tissue Paper Making Machine by Mohindra Machine. Free Lifetime AMC and Free Lifetime Machine Maintenance. Call +91 9988440777.',
  keywords:
    'Tissue Paper Making Machine,Tissue Paper Machine Manufacturer,Automatic Tissue Paper Making Machine,Tissue Paper Converting Machine,Tissue Paper Manufacturing Machine,Tissue Paper Machine Price,Tissue Paper Making Machine Price,Tissue Paper Machine Manufacturer in India,Commercial Tissue Paper Machine,Tissue Paper Converting Machinery',
  path: '/tissue-paper-making-machine-supplier',
  image: '/images/machines/tissue-paper-making-machine.webp',
  socialDescription:
    'Tissue Paper Making Machine with Free Lifetime AMC and Free Lifetime Machine Maintenance. Contact +91 9988440777.',
});

export default function TissuePaperMakingMachineSupplierPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'Tissue Paper Making Machine',
          description:
            'Mohindra Machine manufactures Paper Napkin and Tissue Paper Making Machines for 15–27 GSM tissue paper, producing 400–600 napkins per minute with single or double embossing and up to 2 colour printing. Free Lifetime AMC and Free Lifetime Machine Maintenance for customers.',
          image: [
            'https://www.mahindramachine.com/images/machines/tissue-paper-making-machine.webp',
            'https://www.mahindramachine.com/images/banner/tissue-paper-making-machine-banner.webp',
          ],
          url: 'https://www.mahindramachine.com/tissue-paper-making-machine-supplier',
          category: 'Tissue Paper Converting Machinery',
          countryOfOrigin: { '@type': 'Country', name: 'India' },
          brand: { '@type': 'Brand', name: 'Mohindra Machine' },
          manufacturer: { '@id': 'https://www.mahindramachine.com/#organization' },
          additionalProperty: [
            {
              '@type': 'PropertyValue',
              name: 'Machine Type',
              value: 'Paper Napkin & Tissue Paper Making Machine',
            },
            {
              '@type': 'PropertyValue',
              name: 'Napkin Sizes',
              value: '20×20, 22×22, 24×24, 25×25, 27×27, 30×30, 33×33 & 40×40',
            },
            { '@type': 'PropertyValue', name: 'Paper GSM Range', value: '15 – 27 GSM' },
            { '@type': 'PropertyValue', name: 'Production Capacity', value: '400 – 600 Pieces Per Minute' },
            { '@type': 'PropertyValue', name: 'Maximum Paper Roll Width', value: 'As Per Machine Size' },
            { '@type': 'PropertyValue', name: 'Embossing System', value: 'Single & Double Embossing' },
            {
              '@type': 'PropertyValue',
              name: 'Printing Attachment',
              value: 'Without Printing, 1 Colour & 2 Colour',
            },
            { '@type': 'PropertyValue', name: 'Drive Motor', value: '3 HP DC' },
            { '@type': 'PropertyValue', name: 'Floor Area', value: '6 × 10 / 6 × 15 Feet' },
            { '@type': 'PropertyValue', name: 'Raw Material', value: 'Tissue Paper Roll' },
            { '@type': 'PropertyValue', name: 'Finished Product', value: 'Tissue Paper Napkins' },
            { '@type': 'PropertyValue', name: 'Paper Napkin with Embossing (Motor)', value: '3 HP' },
            {
              '@type': 'PropertyValue',
              name: 'Paper Napkin with Embossing (Floor Area)',
              value: '6 × 10 Feet',
            },
            { '@type': 'PropertyValue', name: 'Embossing & 1 Colour Printing (Motor)', value: '3 HP' },
            {
              '@type': 'PropertyValue',
              name: 'Embossing & 1 Colour Printing (Floor Area)',
              value: '6 × 15 Feet',
            },
            { '@type': 'PropertyValue', name: 'Embossing & 2 Colour Printing (Motor)', value: '3 HP' },
            {
              '@type': 'PropertyValue',
              name: 'Embossing & 2 Colour Printing (Floor Area)',
              value: '6 × 15 Feet',
            },
            { '@type': 'PropertyValue', name: 'Double Embossing & 2 Colour Printing (Motor)', value: '3 HP' },
            {
              '@type': 'PropertyValue',
              name: 'Double Embossing & 2 Colour Printing (Floor Area)',
              value: '6 × 15 Feet',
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
              name: 'How many napkins can it make in a minute?',
              acceptedAnswer: { '@type': 'Answer', text: '400 to 600 pieces per minute.' },
            },
            {
              '@type': 'Question',
              name: 'Is it good for a new business?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. It needs little space and one 3 HP motor. We install the machine and train your operator.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can I print a logo on the napkins?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Choose a model with 1 colour or 2 colour printing.',
              },
            },
            {
              '@type': 'Question',
              name: 'What raw material do I need?',
              acceptedAnswer: { '@type': 'Answer', text: 'Tissue paper rolls of 15 to 27 GSM.' },
            },
            {
              '@type': 'Question',
              name: 'Can the same machine make toilet rolls?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'No. For that you need a separate toilet roll making machine.',
              },
            },
          ],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'VideoObject',
          name: 'Tissue Paper Making Machine - Mohindra Machine',
          description:
            'Converts jumbo tissue rolls into napkins, facial tissues and kitchen towels with clean folding.',
          thumbnailUrl: 'https://i.ytimg.com/vi/UTK0pmztWtk/hqdefault.jpg',
          embedUrl: 'https://www.youtube.com/embed/UTK0pmztWtk',
          contentUrl: 'https://www.youtube.com/watch?v=UTK0pmztWtk',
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
              name: 'Tissue Paper Making Machine',
              item: 'https://www.mahindramachine.com/tissue-paper-making-machine-supplier',
            },
          ],
        }}
      />
      <section className="pd-hero">
        <img
          className="pd-hero-img"
          src="/images/banner/md/tissue-paper-making-machine-banner.webp"
          srcSet="/images/banner/md/tissue-paper-making-machine-banner.webp 900w, /images/banner/tissue-paper-making-machine-banner.webp 1536w"
          sizes="100vw"
          alt="Tissue Paper Making Machine"
          width="1536"
          height="1024"
          fetchPriority="high"
          title="Tissue Paper Making Machine"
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
            <span>Tissue Paper Making Machine</span>
          </nav>
          <h1 className="pd-title">
            <span>Tissue Paper Making Machine</span> <b>Manufacturer in India</b>
          </h1>
          <p className="pd-tag">
            Converts jumbo tissue rolls into napkins, facial tissues and kitchen towels with clean folding.
          </p>
          <div className="pd-btns pd-hero-btns">
            <a
              href="/contact"
              className="pd-btn pd-btn-gold js-enquiry"
              data-machine="Tissue Paper Making Machine"
              title="Enquiry Now"
            >
              <i className="fas fa-paper-plane"></i>Enquiry Now
            </a>
            <a
              href={
                'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Tissue%20Paper%20Making%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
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
                    style={{ '--pd-bg': 'url("/images/machines/md/tissue-paper-making-machine.webp")' }}
                  >
                    <img
                      src="/images/machines/md/tissue-paper-making-machine.webp"
                      alt="Tissue Paper Making Machine manufactured by Mohindra Machine, New Delhi"
                      width="1536"
                      height="1024"
                      title="Tissue Paper Making Machine manufactured by Mohindra Machine, New Delhi"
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
                        data-src="/images/machines/md/tissue-paper-making-machine.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/machines/sm/tissue-paper-making-machine.webp"
                          alt="Tissue Paper Making Machine by Mohindra Machine"
                          loading="lazy"
                          title="Tissue Paper Making Machine by Mohindra Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/tissue-paper-making-machine-1.webp"
                        aria-label="Tissue Paper Making Machine sample 1"
                        title="Tissue Paper Making Machine sample 1"
                      >
                        <img
                          src="/images/industries/sm/tissue-paper-making-machine-1.webp"
                          alt="Tissue Paper Making Machine sample 1 – made on tissue paper making machines"
                          loading="lazy"
                          title="Tissue Paper Making Machine sample 1 – made on tissue paper making machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb pd-thumb-yt"
                        data-type="yt"
                        data-src="https://i.ytimg.com/vi/UTK0pmztWtk/hqdefault.jpg"
                        data-yt="UTK0pmztWtk"
                        data-list=""
                        aria-label="Play video: Tissue Paper Making Machine"
                        title="Tissue Paper Making Machine"
                      >
                        <img
                          src="https://i.ytimg.com/vi/UTK0pmztWtk/hqdefault.jpg"
                          alt="Tissue Paper Making Machine video"
                          loading="lazy"
                          title="Tissue Paper Making Machine video"
                        />
                        <span className="pd-thumb-play">
                          <i className="fab fa-youtube"></i>
                        </span>
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/banner/md/tissue-paper-making-machine-banner.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/banner/sm/tissue-paper-making-machine-banner.webp"
                          alt="Tissue Paper Making Machine"
                          loading="lazy"
                          title="Tissue Paper Making Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/tissue-paper-making-machine-2.webp"
                        aria-label="Tissue Paper Making Machine sample 2"
                        title="Tissue Paper Making Machine sample 2"
                      >
                        <img
                          src="/images/industries/sm/tissue-paper-making-machine-2.webp"
                          alt="Tissue Paper Making Machine sample 2 – made on tissue paper making machines"
                          loading="lazy"
                          title="Tissue Paper Making Machine sample 2 – made on tissue paper making machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/tissue-paper-making-machine-3.webp"
                        aria-label="Tissue Paper Making Machine sample 3"
                        title="Tissue Paper Making Machine sample 3"
                      >
                        <img
                          src="/images/industries/sm/tissue-paper-making-machine-3.webp"
                          alt="Tissue Paper Making Machine sample 3 – made on tissue paper making machines"
                          loading="lazy"
                          title="Tissue Paper Making Machine sample 3 – made on tissue paper making machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/tissue-paper-making-machine-4.webp"
                        aria-label="Tissue Paper Making Machine sample 4"
                        title="Tissue Paper Making Machine sample 4"
                      >
                        <img
                          src="/images/industries/sm/tissue-paper-making-machine-4.webp"
                          alt="Tissue Paper Making Machine sample 4 – made on tissue paper making machines"
                          loading="lazy"
                          title="Tissue Paper Making Machine sample 4 – made on tissue paper making machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/tissue-paper-making-machine-5.webp"
                        aria-label="Tissue Paper Making Machine sample 5"
                        title="Tissue Paper Making Machine sample 5"
                      >
                        <img
                          src="/images/industries/sm/tissue-paper-making-machine-5.webp"
                          alt="Tissue Paper Making Machine sample 5 – made on tissue paper making machines"
                          loading="lazy"
                          title="Tissue Paper Making Machine sample 5 – made on tissue paper making machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/tissue-paper-making-machine-6.webp"
                        aria-label="Tissue Paper Making Machine sample 6"
                        title="Tissue Paper Making Machine sample 6"
                      >
                        <img
                          src="/images/industries/sm/tissue-paper-making-machine-6.webp"
                          alt="Tissue Paper Making Machine sample 6 – made on tissue paper making machines"
                          loading="lazy"
                          title="Tissue Paper Making Machine sample 6 – made on tissue paper making machines"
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
                  {
                    'Hotels, restaurants and caterers buy napkins every week, which is why many people start their business with this machine. Our '
                  }
                  <strong>tissue paper making machine</strong>
                  {' turns a tissue roll into folded '}
                  <strong>paper napkins</strong>
                  {', at '}
                  <strong>400 to 600 pieces per minute</strong>.
                </p>
                <p>
                  {
                    'It runs on a 3 HP DC motor and needs a floor area of only 6 × 10 feet, or 6 × 15 feet with printing. It works with '
                  }
                  <strong>15 to 27 GSM</strong>
                  {' tissue paper. You can choose '}
                  <strong>single or double embossing</strong>, and print the napkins in 1 or 2 colours, for
                  example with a restaurant’s logo.
                </p>
                <p>
                  {'There are four models: '}
                  <strong>plain with embossing, 1 colour printing, 2 colour printing</strong>
                  {', and 2 colour printing with '}
                  <strong>double embossing</strong>. All of them use the same 3 HP motor. Many buyers are
                  happy with a simple embossed napkin, while hotels and restaurants often ask for their name
                  on it.
                </p>
                <p>
                  {'Napkin sizes start from '}
                  <strong>20×20 and go up to 40×40</strong>, with 30×30 and 33×33 also available. Decide the
                  size after talking to a few buyers in your area, because the machine is set for the size you
                  order. We will install it at your place and train your operator.
                </p>
                <p>
                  {'Hotels that buy napkins also buy toilet rolls, so you can add a '}
                  <a
                    className="pd-link"
                    href="/toilet-paper-making-machine-supplier"
                    title="toilet roll making machine"
                  >
                    toilet roll making machine
                  </a>
                  {' later and sell to the same buyers. For food outlets, a '}
                  <a
                    className="pd-link"
                    href="/paper-bag-making-machines-supplier"
                    title="paper bag making machine"
                  >
                    paper bag making machine
                  </a>
                  {' is another good option.'}
                </p>
                <div className="pd-btns">
                  <a
                    href="/contact"
                    className="pd-btn pd-btn-gold js-enquiry"
                    data-machine="Tissue Paper Making Machine"
                    title="Enquiry Now"
                  >
                    <i className="fas fa-paper-plane me-2"></i>Enquiry Now
                  </a>
                  <a
                    href={
                      'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Tissue%20Paper%20Making%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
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
                        <td>{'Paper Napkin & Tissue Paper Making Machine'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-ruler-combined"></i>
                        </td>
                        <th scope="row">Napkin Sizes</th>
                        <td>{'20×20, 22×22, 24×24, 25×25, 27×27, 30×30, 33×33 & 40×40'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-layer-group"></i>
                        </td>
                        <th scope="row">Paper GSM Range</th>
                        <td>15 – 27 GSM</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-tachometer-alt"></i>
                        </td>
                        <th scope="row">Production Capacity</th>
                        <td>400 – 600 Pieces Per Minute</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-arrows-alt-h"></i>
                        </td>
                        <th scope="row">Maximum Paper Roll Width</th>
                        <td>As Per Machine Size</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-stamp"></i>
                        </td>
                        <th scope="row">Embossing System</th>
                        <td>{'Single & Double Embossing'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-palette"></i>
                        </td>
                        <th scope="row">Printing Attachment</th>
                        <td>{'Without Printing, 1 Colour & 2 Colour'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-bolt"></i>
                        </td>
                        <th scope="row">Drive Motor</th>
                        <td>3 HP DC</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-vector-square"></i>
                        </td>
                        <th scope="row">Floor Area</th>
                        <td>6 × 10 / 6 × 15 Feet</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-scroll"></i>
                        </td>
                        <th scope="row">Raw Material</th>
                        <td>Tissue Paper Roll</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-box-open"></i>
                        </td>
                        <th scope="row">Finished Product</th>
                        <td>Tissue Paper Napkins</td>
                      </tr>
                    </tbody>
                  </table>
                  <div className="pd-models">
                    <h3>Available Machine Models</h3>
                    <div className="pd-models-scroll">
                      <table className="pd-specs">
                        <thead>
                          <tr>
                            <th scope="col">Model</th>
                            <th scope="col">Motor</th>
                            <th scope="col">Floor Area</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">Paper Napkin with Embossing</th>
                            <td>3 HP</td>
                            <td>6 × 10 Feet</td>
                          </tr>
                          <tr>
                            <th scope="row">{'Embossing & 1 Colour Printing'}</th>
                            <td>3 HP</td>
                            <td>6 × 15 Feet</td>
                          </tr>
                          <tr>
                            <th scope="row">{'Embossing & 2 Colour Printing'}</th>
                            <td>3 HP</td>
                            <td>6 × 15 Feet</td>
                          </tr>
                          <tr>
                            <th scope="row">{'Double Embossing & 2 Colour Printing'}</th>
                            <td>3 HP</td>
                            <td>6 × 15 Feet</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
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
                  <div className="pd-feats" style={{ '--n': '5' }}>
                    <div className="pd-feat">
                      <i className="fas fa-cogs"></i>
                      <h3>Clean folding and cutting</h3>
                      <p>Neat folds and accurate cutting.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-bullseye"></i>
                      <h3>Embossing options</h3>
                      <p>Add an emboss pattern for a premium product.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-sliders-h"></i>
                      <h3>Steady unwinding of parent rolls</h3>
                      <p>Smooth unwinding of tissue parent rolls.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-fire-alt"></i>
                      <h3>Simple operation for new units</h3>
                      <p>Easy to run for new tissue units.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-tools"></i>
                      <h3>Built in-house in New Delhi</h3>
                      <p>Engineered and built by our own team.</p>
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
                  data-yt="UTK0pmztWtk"
                  aria-label="Play video: Tissue Paper Making Machine"
                >
                  <img
                    src="https://i.ytimg.com/vi/UTK0pmztWtk/hqdefault.jpg"
                    alt="Tissue Paper Making Machine video"
                    width="480"
                    height="360"
                    loading="lazy"
                    title="Tissue Paper Making Machine video"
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
                      <b>Tissue Paper Making Machine</b>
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
                    href="/images/industries/tissue-paper-making-machine-1.webp"
                    data-lightbox="pd-samples"
                    data-title="Tissue Paper Making Machine sample 1"
                    className="pd-sample"
                    title="Tissue Paper Making Machine sample 1"
                  >
                    <img
                      src="/images/industries/md/tissue-paper-making-machine-1.webp"
                      alt="Tissue Paper Making Machine sample 1 – made on tissue paper making machines"
                      loading="lazy"
                      title="Tissue Paper Making Machine sample 1 – made on tissue paper making machines"
                    />
                  </a>
                  <a
                    href="/images/industries/tissue-paper-making-machine-2.webp"
                    data-lightbox="pd-samples"
                    data-title="Tissue Paper Making Machine sample 2"
                    className="pd-sample"
                    title="Tissue Paper Making Machine sample 2"
                  >
                    <img
                      src="/images/industries/md/tissue-paper-making-machine-2.webp"
                      alt="Tissue Paper Making Machine sample 2 – made on tissue paper making machines"
                      loading="lazy"
                      title="Tissue Paper Making Machine sample 2 – made on tissue paper making machines"
                    />
                  </a>
                  <a
                    href="/images/industries/tissue-paper-making-machine-3.webp"
                    data-lightbox="pd-samples"
                    data-title="Tissue Paper Making Machine sample 3"
                    className="pd-sample"
                    title="Tissue Paper Making Machine sample 3"
                  >
                    <img
                      src="/images/industries/md/tissue-paper-making-machine-3.webp"
                      alt="Tissue Paper Making Machine sample 3 – made on tissue paper making machines"
                      loading="lazy"
                      title="Tissue Paper Making Machine sample 3 – made on tissue paper making machines"
                    />
                  </a>
                  <a
                    href="/images/industries/tissue-paper-making-machine-4.webp"
                    data-lightbox="pd-samples"
                    data-title="Tissue Paper Making Machine sample 4"
                    className="pd-sample"
                    title="Tissue Paper Making Machine sample 4"
                  >
                    <img
                      src="/images/industries/md/tissue-paper-making-machine-4.webp"
                      alt="Tissue Paper Making Machine sample 4 – made on tissue paper making machines"
                      loading="lazy"
                      title="Tissue Paper Making Machine sample 4 – made on tissue paper making machines"
                    />
                  </a>
                  <a
                    href="/images/industries/tissue-paper-making-machine-5.webp"
                    data-lightbox="pd-samples"
                    data-title="Tissue Paper Making Machine sample 5"
                    className="pd-sample"
                    title="Tissue Paper Making Machine sample 5"
                  >
                    <img
                      src="/images/industries/md/tissue-paper-making-machine-5.webp"
                      alt="Tissue Paper Making Machine sample 5 – made on tissue paper making machines"
                      loading="lazy"
                      title="Tissue Paper Making Machine sample 5 – made on tissue paper making machines"
                    />
                  </a>
                  <a
                    href="/images/industries/tissue-paper-making-machine-6.webp"
                    data-lightbox="pd-samples"
                    data-title="Tissue Paper Making Machine sample 6"
                    className="pd-sample"
                    title="Tissue Paper Making Machine sample 6"
                  >
                    <img
                      src="/images/industries/md/tissue-paper-making-machine-6.webp"
                      alt="Tissue Paper Making Machine sample 6 – made on tissue paper making machines"
                      loading="lazy"
                      title="Tissue Paper Making Machine sample 6 – made on tissue paper making machines"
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
                          How many napkins can it make in a minute?
                        </button>
                      </h3>
                      <div
                        id="pf0"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf0h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          <strong>400 to 600 pieces per minute.</strong>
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
                          Is it good for a new business?
                        </button>
                      </h3>
                      <div
                        id="pf1"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf1h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'Yes. It needs little space and one '}
                          <strong>3 HP motor</strong>. We install the machine and train your operator.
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
                          Can I print a logo on the napkins?
                        </button>
                      </h3>
                      <div
                        id="pf2"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf2h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'Yes. Choose a model with '}
                          <strong>1 colour or 2 colour printing</strong>.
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
                          What raw material do I need?
                        </button>
                      </h3>
                      <div
                        id="pf3"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf3h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'Tissue paper rolls of '}
                          <strong>15 to 27 GSM</strong>.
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
                          Can the same machine make toilet rolls?
                        </button>
                      </h3>
                      <div
                        id="pf4"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf4h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'No. For that you need a separate '}
                          <a
                            className="pd-link"
                            href="/toilet-paper-making-machine-supplier"
                            title="toilet roll making machine"
                          >
                            toilet roll making machine
                          </a>
                          .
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
