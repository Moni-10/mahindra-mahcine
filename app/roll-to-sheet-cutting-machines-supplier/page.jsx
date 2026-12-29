import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Roll to Sheet Cutting Machine Manufacturer in India',
  description:
    'Roll to Sheet Cutting Machine by Mohindra Machine. Free Lifetime AMC and Free Lifetime Machine Maintenance. Call +91 9988440777.',
  keywords:
    'Roll to Sheet Cutting Machine,Paper Sheet Cutting Machine,Automatic Sheet Cutting Machine,Reel to Sheet Cutting Machine,Paper Roll Cutting Machine,Industrial Sheeter Machine,Automatic Roll to Sheet Cutting Machine,Paper Sheet Cutting Machine Manufacturer,Industrial Paper Cutting Machine,Roll to Sheet Converter Machine',
  path: '/roll-to-sheet-cutting-machines-supplier',
  image: '/images/machines/roll-to-sheet-cutting-machines.webp',
  socialDescription:
    'Roll to Sheet Cutting Machine with Free Lifetime AMC and Free Lifetime Machine Maintenance. Contact +91 9988440777.',
});

export default function RollToSheetCuttingMachinesSupplierPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'Roll to Sheet Cutting Machine',
          description:
            'Mohindra Machine manufactures Roll to Sheet Cutting Machines from 22 to 102 inches, with PLC panel, gearless drive, extra reel stand, slitting attachment and air shaft options for paper and film. Free Lifetime AMC and Free Lifetime Machine Maintenance for customers.',
          image: [
            'https://www.mahindramachine.com/images/machines/roll-to-sheet-cutting-machines.webp',
            'https://www.mahindramachine.com/images/banner/roll-to-sheet-cutting-machines-banner.webp',
          ],
          url: 'https://www.mahindramachine.com/roll-to-sheet-cutting-machines-supplier',
          category: 'Industrial Converting Machinery',
          countryOfOrigin: { '@type': 'Country', name: 'India' },
          brand: { '@type': 'Brand', name: 'Mohindra Machine' },
          manufacturer: { '@id': 'https://www.mahindramachine.com/#organization' },
          additionalProperty: [
            { '@type': 'PropertyValue', name: 'Machine Type', value: 'Roll to Sheet Cutting Machine' },
            {
              '@type': 'PropertyValue',
              name: 'Machine Sizes',
              value: '22, 32, 42, 52, 65, 72, 82, 92 & 102 Inches',
            },
            { '@type': 'PropertyValue', name: 'Machine Length', value: '15 Feet' },
            { '@type': 'PropertyValue', name: 'Machine Height', value: '4 Feet' },
            { '@type': 'PropertyValue', name: 'Machine Width', value: '5 – 12 Feet' },
            { '@type': 'PropertyValue', name: 'Control System', value: 'PLC Panel Option' },
            { '@type': 'PropertyValue', name: 'Drive System', value: 'Gearless Attachment Available' },
            { '@type': 'PropertyValue', name: 'Reel Stand', value: 'Extra Reel Stand Option' },
            { '@type': 'PropertyValue', name: 'Slitting System', value: 'Slitting Attachment Available' },
            { '@type': 'PropertyValue', name: 'Unwinding Shaft', value: 'Air Shaft Option' },
            {
              '@type': 'PropertyValue',
              name: 'Suitable Materials',
              value: 'Paper, Film & Compatible Roll Materials',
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
              name: 'Which materials can it cut?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Paper, plastic film and other roll materials that suit sheet cutting. Send us a sample if you are not sure.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can I change the sheet size?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, the sheet length can be adjusted. Tell us the smallest and largest sheet you need.',
              },
            },
            {
              '@type': 'Question',
              name: 'What sizes are available?',
              acceptedAnswer: { '@type': 'Answer', text: '22, 32, 42, 52, 65, 72, 82, 92 and 102 inches.' },
            },
            {
              '@type': 'Question',
              name: 'Can it slit and cut together?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, with the optional slitting attachment. For slitting alone, see our slitting machines.',
              },
            },
          ],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'VideoObject',
          name: 'Roll to Sheet Cutting Machine - Mohindra Machine',
          description: 'Cuts paper, board and film rolls into accurate sheets with neat, square stacking.',
          thumbnailUrl: 'https://i.ytimg.com/vi/NPSdDU1fLU4/hqdefault.jpg',
          embedUrl: 'https://www.youtube.com/embed/NPSdDU1fLU4',
          contentUrl: 'https://www.youtube.com/watch?v=NPSdDU1fLU4',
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
              name: 'Roll to Sheet Cutting Machine',
              item: 'https://www.mahindramachine.com/roll-to-sheet-cutting-machines-supplier',
            },
          ],
        }}
      />
      <section className="pd-hero">
        <img
          className="pd-hero-img"
          src="/images/banner/md/roll-to-sheet-cutting-machines-banner.webp"
          srcSet="/images/banner/md/roll-to-sheet-cutting-machines-banner.webp 900w, /images/banner/roll-to-sheet-cutting-machines-banner.webp 1536w"
          sizes="100vw"
          alt="Roll to Sheet Cutting Machine"
          width="1536"
          height="1024"
          fetchPriority="high"
          title="Roll to Sheet Cutting Machine"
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
            <span>Roll to Sheet Cutting Machine</span>
          </nav>
          <h1 className="pd-title">
            <span>Roll to Sheet Cutting Machine</span> <b>Manufacturer in India</b>
          </h1>
          <p className="pd-tag">
            Cuts paper, board and film rolls into accurate sheets with neat, square stacking.
          </p>
          <div className="pd-btns pd-hero-btns">
            <a
              href="/contact"
              className="pd-btn pd-btn-gold js-enquiry"
              data-machine="Roll to Sheet Cutting Machine"
              title="Enquiry Now"
            >
              <i className="fas fa-paper-plane"></i>Enquiry Now
            </a>
            <a
              href={
                'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Roll%20to%20Sheet%20Cutting%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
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
                    style={{ '--pd-bg': 'url("/images/machines/md/roll-to-sheet-cutting-machines.webp")' }}
                  >
                    <img
                      src="/images/machines/md/roll-to-sheet-cutting-machines.webp"
                      alt="Roll to Sheet Cutting Machine manufactured by Mohindra Machine, New Delhi"
                      width="1536"
                      height="1024"
                      title="Roll to Sheet Cutting Machine manufactured by Mohindra Machine, New Delhi"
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
                        data-src="/images/machines/md/roll-to-sheet-cutting-machines.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/machines/sm/roll-to-sheet-cutting-machines.webp"
                          alt="Roll to Sheet Cutting Machine by Mohindra Machine"
                          loading="lazy"
                          title="Roll to Sheet Cutting Machine by Mohindra Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/roll-to-sheet-cutting-machine-1.webp"
                        aria-label="Roll to Sheet Cutting Machine sample 1"
                        title="Roll to Sheet Cutting Machine sample 1"
                      >
                        <img
                          src="/images/industries/sm/roll-to-sheet-cutting-machine-1.webp"
                          alt="Roll to Sheet Cutting Machine sample 1 – made on roll to sheet cutting machines"
                          loading="lazy"
                          title="Roll to Sheet Cutting Machine sample 1 – made on roll to sheet cutting machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb pd-thumb-yt"
                        data-type="yt"
                        data-src="https://i.ytimg.com/vi/NPSdDU1fLU4/hqdefault.jpg"
                        data-yt="NPSdDU1fLU4"
                        data-list=""
                        aria-label="Play video: Roll to Sheet Cutting Machine"
                        title="Roll to Sheet Cutting Machine"
                      >
                        <img
                          src="https://i.ytimg.com/vi/NPSdDU1fLU4/hqdefault.jpg"
                          alt="Roll to Sheet Cutting Machine video"
                          loading="lazy"
                          title="Roll to Sheet Cutting Machine video"
                        />
                        <span className="pd-thumb-play">
                          <i className="fab fa-youtube"></i>
                        </span>
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/banner/md/roll-to-sheet-cutting-machines-banner.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/banner/sm/roll-to-sheet-cutting-machines-banner.webp"
                          alt="Roll to Sheet Cutting Machine"
                          loading="lazy"
                          title="Roll to Sheet Cutting Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/roll-to-sheet-cutting-machine-2.webp"
                        aria-label="Roll to Sheet Cutting Machine sample 2"
                        title="Roll to Sheet Cutting Machine sample 2"
                      >
                        <img
                          src="/images/industries/sm/roll-to-sheet-cutting-machine-2.webp"
                          alt="Roll to Sheet Cutting Machine sample 2 – made on roll to sheet cutting machines"
                          loading="lazy"
                          title="Roll to Sheet Cutting Machine sample 2 – made on roll to sheet cutting machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/roll-to-sheet-cutting-machine-3.webp"
                        aria-label="Roll to Sheet Cutting Machine sample 3"
                        title="Roll to Sheet Cutting Machine sample 3"
                      >
                        <img
                          src="/images/industries/sm/roll-to-sheet-cutting-machine-3.webp"
                          alt="Roll to Sheet Cutting Machine sample 3 – made on roll to sheet cutting machines"
                          loading="lazy"
                          title="Roll to Sheet Cutting Machine sample 3 – made on roll to sheet cutting machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/roll-to-sheet-cutting-machine-4.webp"
                        aria-label="Roll to Sheet Cutting Machine sample 4"
                        title="Roll to Sheet Cutting Machine sample 4"
                      >
                        <img
                          src="/images/industries/sm/roll-to-sheet-cutting-machine-4.webp"
                          alt="Roll to Sheet Cutting Machine sample 4 – made on roll to sheet cutting machines"
                          loading="lazy"
                          title="Roll to Sheet Cutting Machine sample 4 – made on roll to sheet cutting machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/roll-to-sheet-cutting-machine-5.webp"
                        aria-label="Roll to Sheet Cutting Machine sample 5"
                        title="Roll to Sheet Cutting Machine sample 5"
                      >
                        <img
                          src="/images/industries/sm/roll-to-sheet-cutting-machine-5.webp"
                          alt="Roll to Sheet Cutting Machine sample 5 – made on roll to sheet cutting machines"
                          loading="lazy"
                          title="Roll to Sheet Cutting Machine sample 5 – made on roll to sheet cutting machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/roll-to-sheet-cutting-machine-6.webp"
                        aria-label="Roll to Sheet Cutting Machine sample 6"
                        title="Roll to Sheet Cutting Machine sample 6"
                      >
                        <img
                          src="/images/industries/sm/roll-to-sheet-cutting-machine-6.webp"
                          alt="Roll to Sheet Cutting Machine sample 6 – made on roll to sheet cutting machines"
                          loading="lazy"
                          title="Roll to Sheet Cutting Machine sample 6 – made on roll to sheet cutting machines"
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
                    'Many printers and box makers need flat sheets, but paper is cheaper to buy and store in rolls. A '
                  }
                  <strong>roll to sheet cutting machine</strong>
                  {' solves this. It pulls the paper or film from the roll and cuts it into '}
                  <strong>sheets of the size you set</strong>.
                </p>
                <p>
                  {'We make it in nine sizes, from '}
                  <strong>22 to 102 inches</strong>
                  {'. You can add a '}
                  <strong>PLC panel</strong>, a gearless drive, an extra reel stand or a slitting attachment,
                  so you pay only for what you will use.
                </p>
                <p>
                  {'It is a useful machine for '}
                  <strong>offset printers, carton makers, paper traders and packaging units</strong>. When you
                  cut sheets yourself, you can keep a few rolls in stock and cut only the size an order needs,
                  so you do not have to store many sheet sizes.
                </p>
                <p>
                  {'The machine is about '}
                  <strong>15 feet long and 4 feet high</strong>
                  {', and the width is 5 to 12 feet depending on the size you choose. An '}
                  <strong>air shaft</strong>
                  {
                    ' for unwinding is available as an option and makes roll changing easier. Tell us your roll width, the thickness of your material and the sheet sizes you cut most often.'
                  }
                </p>
                <p>
                  {'If you need narrow rolls and not sheets, the '}
                  <a
                    className="pd-link"
                    href="/slitting-and-rewinding-machines-supplier"
                    title="slitting and rewinding machine"
                  >
                    slitting and rewinding machine
                  </a>
                  {' is what you are looking for. To add a texture to the paper, see our '}
                  <a className="pd-link" href="/embossing-machine-supplier" title="embossing machine">
                    embossing machine
                  </a>
                  .
                </p>
                <div className="pd-btns">
                  <a
                    href="/contact"
                    className="pd-btn pd-btn-gold js-enquiry"
                    data-machine="Roll to Sheet Cutting Machine"
                    title="Enquiry Now"
                  >
                    <i className="fas fa-paper-plane me-2"></i>Enquiry Now
                  </a>
                  <a
                    href={
                      'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Roll%20to%20Sheet%20Cutting%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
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
                        <td>Roll to Sheet Cutting Machine</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-ruler-combined"></i>
                        </td>
                        <th scope="row">Machine Sizes</th>
                        <td>{'22, 32, 42, 52, 65, 72, 82, 92 & 102 Inches'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-ruler-horizontal"></i>
                        </td>
                        <th scope="row">Machine Length</th>
                        <td>15 Feet</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-arrows-alt-v"></i>
                        </td>
                        <th scope="row">Machine Height</th>
                        <td>4 Feet</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-arrows-alt-h"></i>
                        </td>
                        <th scope="row">Machine Width</th>
                        <td>5 – 12 Feet</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-microchip"></i>
                        </td>
                        <th scope="row">Control System</th>
                        <td>PLC Panel Option</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-cogs"></i>
                        </td>
                        <th scope="row">Drive System</th>
                        <td>Gearless Attachment Available</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-dolly"></i>
                        </td>
                        <th scope="row">Reel Stand</th>
                        <td>Extra Reel Stand Option</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-cut"></i>
                        </td>
                        <th scope="row">Slitting System</th>
                        <td>Slitting Attachment Available</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-undo"></i>
                        </td>
                        <th scope="row">Unwinding Shaft</th>
                        <td>Air Shaft Option</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-scroll"></i>
                        </td>
                        <th scope="row">Suitable Materials</th>
                        <td>{'Paper, Film & Compatible Roll Materials'}</td>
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
                      <h3>Accurate sheet length</h3>
                      <p>Every sheet cut to the set length.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-bullseye"></i>
                      <h3>Clean, square cutting</h3>
                      <p>Clean, square cut edges.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-sliders-h"></i>
                      <h3>Neat sheet stacking</h3>
                      <p>Sheets stacked neatly for the next process.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-fire-alt"></i>
                      <h3>Steady roll feeding</h3>
                      <p>Smooth feeding from the parent roll.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-tools"></i>
                      <h3>Built to your roll width</h3>
                      <p>Built for your roll width and sheet sizes.</p>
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
                  data-yt="NPSdDU1fLU4"
                  aria-label="Play video: Roll to Sheet Cutting Machine"
                >
                  <img
                    src="https://i.ytimg.com/vi/NPSdDU1fLU4/hqdefault.jpg"
                    alt="Roll to Sheet Cutting Machine video"
                    width="480"
                    height="360"
                    loading="lazy"
                    title="Roll to Sheet Cutting Machine video"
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
                      <b>Roll to Sheet Cutting Machine</b>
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
                    href="/images/industries/roll-to-sheet-cutting-machine-1.webp"
                    data-lightbox="pd-samples"
                    data-title="Roll to Sheet Cutting Machine sample 1"
                    className="pd-sample"
                    title="Roll to Sheet Cutting Machine sample 1"
                  >
                    <img
                      src="/images/industries/md/roll-to-sheet-cutting-machine-1.webp"
                      alt="Roll to Sheet Cutting Machine sample 1 – made on roll to sheet cutting machines"
                      loading="lazy"
                      title="Roll to Sheet Cutting Machine sample 1 – made on roll to sheet cutting machines"
                    />
                  </a>
                  <a
                    href="/images/industries/roll-to-sheet-cutting-machine-2.webp"
                    data-lightbox="pd-samples"
                    data-title="Roll to Sheet Cutting Machine sample 2"
                    className="pd-sample"
                    title="Roll to Sheet Cutting Machine sample 2"
                  >
                    <img
                      src="/images/industries/md/roll-to-sheet-cutting-machine-2.webp"
                      alt="Roll to Sheet Cutting Machine sample 2 – made on roll to sheet cutting machines"
                      loading="lazy"
                      title="Roll to Sheet Cutting Machine sample 2 – made on roll to sheet cutting machines"
                    />
                  </a>
                  <a
                    href="/images/industries/roll-to-sheet-cutting-machine-3.webp"
                    data-lightbox="pd-samples"
                    data-title="Roll to Sheet Cutting Machine sample 3"
                    className="pd-sample"
                    title="Roll to Sheet Cutting Machine sample 3"
                  >
                    <img
                      src="/images/industries/md/roll-to-sheet-cutting-machine-3.webp"
                      alt="Roll to Sheet Cutting Machine sample 3 – made on roll to sheet cutting machines"
                      loading="lazy"
                      title="Roll to Sheet Cutting Machine sample 3 – made on roll to sheet cutting machines"
                    />
                  </a>
                  <a
                    href="/images/industries/roll-to-sheet-cutting-machine-4.webp"
                    data-lightbox="pd-samples"
                    data-title="Roll to Sheet Cutting Machine sample 4"
                    className="pd-sample"
                    title="Roll to Sheet Cutting Machine sample 4"
                  >
                    <img
                      src="/images/industries/md/roll-to-sheet-cutting-machine-4.webp"
                      alt="Roll to Sheet Cutting Machine sample 4 – made on roll to sheet cutting machines"
                      loading="lazy"
                      title="Roll to Sheet Cutting Machine sample 4 – made on roll to sheet cutting machines"
                    />
                  </a>
                  <a
                    href="/images/industries/roll-to-sheet-cutting-machine-5.webp"
                    data-lightbox="pd-samples"
                    data-title="Roll to Sheet Cutting Machine sample 5"
                    className="pd-sample"
                    title="Roll to Sheet Cutting Machine sample 5"
                  >
                    <img
                      src="/images/industries/md/roll-to-sheet-cutting-machine-5.webp"
                      alt="Roll to Sheet Cutting Machine sample 5 – made on roll to sheet cutting machines"
                      loading="lazy"
                      title="Roll to Sheet Cutting Machine sample 5 – made on roll to sheet cutting machines"
                    />
                  </a>
                  <a
                    href="/images/industries/roll-to-sheet-cutting-machine-6.webp"
                    data-lightbox="pd-samples"
                    data-title="Roll to Sheet Cutting Machine sample 6"
                    className="pd-sample"
                    title="Roll to Sheet Cutting Machine sample 6"
                  >
                    <img
                      src="/images/industries/md/roll-to-sheet-cutting-machine-6.webp"
                      alt="Roll to Sheet Cutting Machine sample 6 – made on roll to sheet cutting machines"
                      loading="lazy"
                      title="Roll to Sheet Cutting Machine sample 6 – made on roll to sheet cutting machines"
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
                          Which materials can it cut?
                        </button>
                      </h3>
                      <div
                        id="pf0"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf0h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          <strong>Paper, plastic film</strong>
                          {
                            ' and other roll materials that suit sheet cutting. Send us a sample if you are not sure.'
                          }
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
                          Can I change the sheet size?
                        </button>
                      </h3>
                      <div
                        id="pf1"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf1h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          Yes, the sheet length can be adjusted. Tell us the smallest and largest sheet you
                          need.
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
                          What sizes are available?
                        </button>
                      </h3>
                      <div
                        id="pf2"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf2h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          <strong>22, 32, 42, 52, 65, 72, 82, 92 and 102 inches.</strong>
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
                          Can it slit and cut together?
                        </button>
                      </h3>
                      <div
                        id="pf3"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf3h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'Yes, with the optional '}
                          <strong>slitting attachment</strong>
                          {'. For slitting alone, see our '}
                          <a
                            className="pd-link"
                            href="/slitting-and-rewinding-machines-supplier"
                            title="slitting machines"
                          >
                            slitting machines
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
