import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Roll to Roll Rewinding Machine Manufacturer in India',
  description:
    'Rewinding Machine by Mohindra Machine. Free Lifetime AMC and Free Lifetime Machine Maintenance. Call +91 9988440777.',
  keywords:
    'Rewinding Machine Manufacturer,Rewinding Machine,Paper Rewinding Machine,Film Rewinding Machine,Automatic Rewinding Machine,Roll to Roll Rewinding Machine,Industrial Rewinding Machine,Automatic Roll Rewinding Machine,Paper Roll Rewinding Machine,Plastic Film Rewinding Machine,Jumbo Roll Rewinding Machine',
  path: '/rewinding-machines-supplier',
  image: '/images/machines/rewinding-machines.webp',
  socialDescription:
    'Roll to Roll Rewinding Machine with Free Lifetime AMC and Free Lifetime Machine Maintenance. Contact +91 9988440777.',
});

export default function RewindingMachinesSupplierPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'Rewinding Machine',
          description:
            'Mohindra Machine manufactures Roll to Roll Rewinding Machines, including masking tape rewinding models, from 22 to 92 inches with automatic braking and pneumatic air shaft options. Free Lifetime AMC and Free Lifetime Machine Maintenance for customers.',
          image: [
            'https://www.mahindramachine.com/images/machines/rewinding-machines.webp',
            'https://www.mahindramachine.com/images/banner/rewinding-machines-banner.webp',
          ],
          url: 'https://www.mahindramachine.com/rewinding-machines-supplier',
          category: 'Industrial Converting Machinery',
          countryOfOrigin: { '@type': 'Country', name: 'India' },
          brand: { '@type': 'Brand', name: 'Mohindra Machine' },
          manufacturer: { '@id': 'https://www.mahindramachine.com/#organization' },
          additionalProperty: [
            { '@type': 'PropertyValue', name: 'Machine Type', value: 'Roll to Roll Rewinding Machine' },
            { '@type': 'PropertyValue', name: 'Reference Model', value: 'Masking Tape Rewinding Machine' },
            {
              '@type': 'PropertyValue',
              name: 'Available Machine Sizes',
              value: '22, 32, 42, 52, 62, 65, 72, 82 & 92 Inches',
            },
            {
              '@type': 'PropertyValue',
              name: 'Braking System',
              value: 'Automatic Braking – One Side, Optional',
            },
            { '@type': 'PropertyValue', name: 'Shaft Type', value: 'Pneumatic Air Shaft Option' },
            { '@type': 'PropertyValue', name: 'Material Feeding', value: 'Roll Feeding' },
            { '@type': 'PropertyValue', name: 'Finished Product', value: 'Rewound Material Rolls' },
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
              name: 'What is a rewinding machine used for?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'To check a roll and wind it again neatly, before dispatch or before the next process.',
              },
            },
            {
              '@type': 'Question',
              name: 'Is it the same as a slitting machine?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'No. This machine does not cut the roll. For cutting, you need a slitting and rewinding machine.',
              },
            },
            {
              '@type': 'Question',
              name: 'What sizes do you make?',
              acceptedAnswer: { '@type': 'Answer', text: '22, 32, 42, 52, 62, 65, 72, 82 and 92 inches.' },
            },
            {
              '@type': 'Question',
              name: 'Can I use it for masking tape?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. We make a masking tape rewinding machine on this design.',
              },
            },
          ],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'VideoObject',
          name: 'Rewinding Machine - Mohindra Machine',
          description:
            'Rewinds and inspects rolls with controlled tension for clean, even reels ready for dispatch.',
          thumbnailUrl: 'https://i.ytimg.com/vi/cNE7uvW7V8g/hqdefault.jpg',
          embedUrl: 'https://www.youtube.com/embed/cNE7uvW7V8g',
          contentUrl: 'https://www.youtube.com/watch?v=cNE7uvW7V8g',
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
              name: 'Rewinding Machine',
              item: 'https://www.mahindramachine.com/rewinding-machines-supplier',
            },
          ],
        }}
      />
      <section className="pd-hero">
        <img
          className="pd-hero-img"
          src="/images/banner/md/rewinding-machines-banner.webp"
          srcSet="/images/banner/md/rewinding-machines-banner.webp 900w, /images/banner/rewinding-machines-banner.webp 1536w"
          sizes="100vw"
          alt="Rewinding Machine"
          width="1536"
          height="1024"
          fetchPriority="high"
          title="Rewinding Machine"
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
            <span>Rewinding Machine</span>
          </nav>
          <h1 className="pd-title">
            <span>Roll to Roll Rewinding Machine</span> <b>Manufacturer in India</b>
          </h1>
          <p className="pd-tag">
            Rewinds and inspects rolls with controlled tension for clean, even reels ready for dispatch.
          </p>
          <div className="pd-btns pd-hero-btns">
            <a
              href="/contact"
              className="pd-btn pd-btn-gold js-enquiry"
              data-machine="Rewinding Machine"
              title="Enquiry Now"
            >
              <i className="fas fa-paper-plane"></i>Enquiry Now
            </a>
            <a
              href={
                'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Rewinding%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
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
                    style={{ '--pd-bg': 'url("/images/machines/md/rewinding-machines.webp")' }}
                  >
                    <img
                      src="/images/machines/md/rewinding-machines.webp"
                      alt="Rewinding Machine manufactured by Mohindra Machine, New Delhi"
                      width="1536"
                      height="1024"
                      title="Rewinding Machine manufactured by Mohindra Machine, New Delhi"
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
                        data-src="/images/machines/md/rewinding-machines.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/machines/sm/rewinding-machines.webp"
                          alt="Rewinding Machine by Mohindra Machine"
                          loading="lazy"
                          title="Rewinding Machine by Mohindra Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/rewinding-machine-1.webp"
                        aria-label="Rewinding Machine sample 1"
                        title="Rewinding Machine sample 1"
                      >
                        <img
                          src="/images/industries/sm/rewinding-machine-1.webp"
                          alt="Rewinding Machine sample 1 – made on rewinding machines"
                          loading="lazy"
                          title="Rewinding Machine sample 1 – made on rewinding machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb pd-thumb-yt"
                        data-type="yt"
                        data-src="https://i.ytimg.com/vi/cNE7uvW7V8g/hqdefault.jpg"
                        data-yt="cNE7uvW7V8g"
                        data-list=""
                        aria-label="Play video: Rewinding Machine"
                        title="Rewinding Machine"
                      >
                        <img
                          src="https://i.ytimg.com/vi/cNE7uvW7V8g/hqdefault.jpg"
                          alt="Rewinding Machine video"
                          loading="lazy"
                          title="Rewinding Machine video"
                        />
                        <span className="pd-thumb-play">
                          <i className="fab fa-youtube"></i>
                        </span>
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/banner/md/rewinding-machines-banner.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/banner/sm/rewinding-machines-banner.webp"
                          alt="Rewinding Machine"
                          loading="lazy"
                          title="Rewinding Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/rewinding-machine-2.webp"
                        aria-label="Rewinding Machine sample 2"
                        title="Rewinding Machine sample 2"
                      >
                        <img
                          src="/images/industries/sm/rewinding-machine-2.webp"
                          alt="Rewinding Machine sample 2 – made on rewinding machines"
                          loading="lazy"
                          title="Rewinding Machine sample 2 – made on rewinding machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/rewinding-machine-3.webp"
                        aria-label="Rewinding Machine sample 3"
                        title="Rewinding Machine sample 3"
                      >
                        <img
                          src="/images/industries/sm/rewinding-machine-3.webp"
                          alt="Rewinding Machine sample 3 – made on rewinding machines"
                          loading="lazy"
                          title="Rewinding Machine sample 3 – made on rewinding machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/rewinding-machine-4.webp"
                        aria-label="Rewinding Machine sample 4"
                        title="Rewinding Machine sample 4"
                      >
                        <img
                          src="/images/industries/sm/rewinding-machine-4.webp"
                          alt="Rewinding Machine sample 4 – made on rewinding machines"
                          loading="lazy"
                          title="Rewinding Machine sample 4 – made on rewinding machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/rewinding-machine-5.webp"
                        aria-label="Rewinding Machine sample 5"
                        title="Rewinding Machine sample 5"
                      >
                        <img
                          src="/images/industries/sm/rewinding-machine-5.webp"
                          alt="Rewinding Machine sample 5 – made on rewinding machines"
                          loading="lazy"
                          title="Rewinding Machine sample 5 – made on rewinding machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/rewinding-machine-6.webp"
                        aria-label="Rewinding Machine sample 6"
                        title="Rewinding Machine sample 6"
                      >
                        <img
                          src="/images/industries/sm/rewinding-machine-6.webp"
                          alt="Rewinding Machine sample 6 – made on rewinding machines"
                          loading="lazy"
                          title="Rewinding Machine sample 6 – made on rewinding machines"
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
                    'Rolls do not always come off a machine neatly. They can be loose, uneven or have a fault somewhere inside. A '
                  }
                  <strong>rewinding machine</strong>
                  {' opens the roll, lets your operator check it, and winds it again into a '}
                  <strong>tight, even roll</strong>.
                </p>
                <p>
                  {'It comes in nine sizes from '}
                  <strong>22 to 92 inches</strong>
                  {'. Automatic braking and a '}
                  <strong>pneumatic air shaft</strong>
                  {' are optional. The same design is also used as a '}
                  <strong>masking tape rewinding machine</strong>.
                </p>
                <p>
                  {'It is a simple machine, but it can save you from a '}
                  <strong>rejected order</strong>. If a printed roll has a bad patch and you find it in your
                  own unit, you can remove it. If your customer finds it on the packing line, the whole roll
                  may come back.
                </p>
                <p>
                  {'You can use it for '}
                  <strong>printed film, laminated film, paper and foil</strong>
                  {
                    '. It is also handy when a roll has become loose in handling or has to be shifted to another core. Tell us your '
                  }
                  <strong>roll width, roll weight and material</strong>, and we will suggest the size and
                  whether you need the automatic brake.
                </p>
                <p>
                  {'It works well next to a '}
                  <a
                    className="pd-link"
                    href="/rotogravure-printing-machines-supplier"
                    title="rotogravure printing machine"
                  >
                    rotogravure printing machine
                  </a>
                  {
                    ', where printed rolls have to be checked before dispatch. If the roll must also be cut into smaller widths, go for a '
                  }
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
                    data-machine="Rewinding Machine"
                    title="Enquiry Now"
                  >
                    <i className="fas fa-paper-plane me-2"></i>Enquiry Now
                  </a>
                  <a
                    href={
                      'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Rewinding%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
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
                        <td>Roll to Roll Rewinding Machine</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-tape"></i>
                        </td>
                        <th scope="row">Reference Model</th>
                        <td>Masking Tape Rewinding Machine</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-ruler-combined"></i>
                        </td>
                        <th scope="row">Available Machine Sizes</th>
                        <td>{'22, 32, 42, 52, 62, 65, 72, 82 & 92 Inches'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-sliders-h"></i>
                        </td>
                        <th scope="row">Braking System</th>
                        <td>Automatic Braking – One Side, Optional</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-sync-alt"></i>
                        </td>
                        <th scope="row">Shaft Type</th>
                        <td>Pneumatic Air Shaft Option</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-scroll"></i>
                        </td>
                        <th scope="row">Material Feeding</th>
                        <td>Roll Feeding</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-box-open"></i>
                        </td>
                        <th scope="row">Finished Product</th>
                        <td>Rewound Material Rolls</td>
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
                  <div className="pd-feats" style={{ '--n': '5' }}>
                    <div className="pd-feat">
                      <i className="fas fa-cogs"></i>
                      <h3>Controlled rewinding tension</h3>
                      <p>Tension control for tight, even reels.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-bullseye"></i>
                      <h3>Web inspection while rewinding</h3>
                      <p>Check print quality while the roll runs.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-sliders-h"></i>
                      <h3>Clean, even reels</h3>
                      <p>Neat reels ready for dispatch.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-fire-alt"></i>
                      <h3>Operator-friendly controls</h3>
                      <p>Simple controls for the operator.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-tools"></i>
                      <h3>Built to your roll size</h3>
                      <p>Made for your roll width and diameter.</p>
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
                  data-yt="cNE7uvW7V8g"
                  aria-label="Play video: Rewinding Machine"
                >
                  <img
                    src="https://i.ytimg.com/vi/cNE7uvW7V8g/hqdefault.jpg"
                    alt="Rewinding Machine video"
                    width="480"
                    height="360"
                    loading="lazy"
                    title="Rewinding Machine video"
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
                      <b>Rewinding Machine</b>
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
                    href="/images/industries/rewinding-machine-1.webp"
                    data-lightbox="pd-samples"
                    data-title="Rewinding Machine sample 1"
                    className="pd-sample"
                    title="Rewinding Machine sample 1"
                  >
                    <img
                      src="/images/industries/md/rewinding-machine-1.webp"
                      alt="Rewinding Machine sample 1 – made on rewinding machines"
                      loading="lazy"
                      title="Rewinding Machine sample 1 – made on rewinding machines"
                    />
                  </a>
                  <a
                    href="/images/industries/rewinding-machine-2.webp"
                    data-lightbox="pd-samples"
                    data-title="Rewinding Machine sample 2"
                    className="pd-sample"
                    title="Rewinding Machine sample 2"
                  >
                    <img
                      src="/images/industries/md/rewinding-machine-2.webp"
                      alt="Rewinding Machine sample 2 – made on rewinding machines"
                      loading="lazy"
                      title="Rewinding Machine sample 2 – made on rewinding machines"
                    />
                  </a>
                  <a
                    href="/images/industries/rewinding-machine-3.webp"
                    data-lightbox="pd-samples"
                    data-title="Rewinding Machine sample 3"
                    className="pd-sample"
                    title="Rewinding Machine sample 3"
                  >
                    <img
                      src="/images/industries/md/rewinding-machine-3.webp"
                      alt="Rewinding Machine sample 3 – made on rewinding machines"
                      loading="lazy"
                      title="Rewinding Machine sample 3 – made on rewinding machines"
                    />
                  </a>
                  <a
                    href="/images/industries/rewinding-machine-4.webp"
                    data-lightbox="pd-samples"
                    data-title="Rewinding Machine sample 4"
                    className="pd-sample"
                    title="Rewinding Machine sample 4"
                  >
                    <img
                      src="/images/industries/md/rewinding-machine-4.webp"
                      alt="Rewinding Machine sample 4 – made on rewinding machines"
                      loading="lazy"
                      title="Rewinding Machine sample 4 – made on rewinding machines"
                    />
                  </a>
                  <a
                    href="/images/industries/rewinding-machine-5.webp"
                    data-lightbox="pd-samples"
                    data-title="Rewinding Machine sample 5"
                    className="pd-sample"
                    title="Rewinding Machine sample 5"
                  >
                    <img
                      src="/images/industries/md/rewinding-machine-5.webp"
                      alt="Rewinding Machine sample 5 – made on rewinding machines"
                      loading="lazy"
                      title="Rewinding Machine sample 5 – made on rewinding machines"
                    />
                  </a>
                  <a
                    href="/images/industries/rewinding-machine-6.webp"
                    data-lightbox="pd-samples"
                    data-title="Rewinding Machine sample 6"
                    className="pd-sample"
                    title="Rewinding Machine sample 6"
                  >
                    <img
                      src="/images/industries/md/rewinding-machine-6.webp"
                      alt="Rewinding Machine sample 6 – made on rewinding machines"
                      loading="lazy"
                      title="Rewinding Machine sample 6 – made on rewinding machines"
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
                          What is a rewinding machine used for?
                        </button>
                      </h3>
                      <div
                        id="pf0"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf0h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'To '}
                          <strong>check a roll and wind it again</strong>
                          {' neatly, before dispatch or before the next process.'}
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
                          Is it the same as a slitting machine?
                        </button>
                      </h3>
                      <div
                        id="pf1"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf1h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'No. This machine does not cut the roll. For cutting, you need a '}
                          <a
                            className="pd-link"
                            href="/slitting-and-rewinding-machines-supplier"
                            title="slitting and rewinding machine"
                          >
                            slitting and rewinding machine
                          </a>
                          .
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
                          What sizes do you make?
                        </button>
                      </h3>
                      <div
                        id="pf2"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf2h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          <strong>22, 32, 42, 52, 62, 65, 72, 82 and 92 inches.</strong>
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
                          Can I use it for masking tape?
                        </button>
                      </h3>
                      <div
                        id="pf3"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf3h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'Yes. We make a '}
                          <strong>masking tape rewinding machine</strong>
                          {' on this design.'}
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
