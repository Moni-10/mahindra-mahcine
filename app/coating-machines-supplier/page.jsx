import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Industrial Coating Machine Manufacturer in India',
  description:
    'Coating Machine by Mohindra Machine. Free Lifetime AMC and Free Lifetime Machine Maintenance. Call +91 9988440777.',
  keywords:
    'Coating Machine Manufacturer,Coating Machine,Industrial Coating Machine,Paper Coating Machine,Film Coating Machine,Adhesive Coating Machine,Roll to Roll Coating Machine,Automatic Coating Machine,Thermal Paper Coating Machine,Surface Protection Film Coating Machine,Roll to Roll Coating Machinery',
  path: '/coating-machines-supplier',
  image: '/images/machines/coating-machines.webp',
  socialDescription:
    'Industrial Coating Machine with Free Lifetime AMC and Free Lifetime Machine Maintenance. Contact +91 9988440777.',
});

export default function CoatingMachinesSupplierPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'Coating Machine',
          description:
            'Mohindra Machine manufactures Coating Machines for reverse gravure, silicone, comma, gum and SPF coating, in 32 to 92 inch sizes with 40 to 150 feet drying chambers and gas, diesel or electric heating. Free Lifetime AMC and Free Lifetime Machine Maintenance for customers.',
          image: [
            'https://www.mahindramachine.com/images/machines/coating-machines.webp',
            'https://www.mahindramachine.com/images/banner/coating-machines-banner.webp',
          ],
          url: 'https://www.mahindramachine.com/coating-machines-supplier',
          category: 'Industrial Coating Machinery',
          countryOfOrigin: { '@type': 'Country', name: 'India' },
          brand: { '@type': 'Brand', name: 'Mohindra Machine' },
          manufacturer: { '@id': 'https://www.mahindramachine.com/#organization' },
          additionalProperty: [
            { '@type': 'PropertyValue', name: 'Machine Type', value: 'Roll to Roll Coating Machine' },
            { '@type': 'PropertyValue', name: 'Machine Size Range', value: '32 – 92 Inches – Model Wise' },
            {
              '@type': 'PropertyValue',
              name: 'Coating Types',
              value: 'Reverse Gravure, Silicone, Comma, Gum & SPF Coating',
            },
            {
              '@type': 'PropertyValue',
              name: 'Coating Side',
              value: 'Single Side / Both Sides – Reverse Gravure Model',
            },
            { '@type': 'PropertyValue', name: 'Drying Chamber Length', value: '40 – 150 Feet – Model Wise' },
            { '@type': 'PropertyValue', name: 'Heating System', value: 'Gas, Diesel & Electric' },
            { '@type': 'PropertyValue', name: 'Drive System', value: '3, 4, 5 & 6 Drive Options' },
            { '@type': 'PropertyValue', name: 'Web Guide System', value: 'Hydraulic / Electronic' },
            { '@type': 'PropertyValue', name: 'Tension Control', value: 'Automatic – Both Sides, Optional' },
            {
              '@type': 'PropertyValue',
              name: 'Unwinding System',
              value: 'Pneumatic Air Shaft / Shaftless Option',
            },
            {
              '@type': 'PropertyValue',
              name: 'Rewinding System',
              value: 'Pneumatic Air Shaft / Shaftless Option',
            },
            { '@type': 'PropertyValue', name: 'Reel Loading', value: 'Hydraulic Loading Attachment' },
            {
              '@type': 'PropertyValue',
              name: 'Chilling System',
              value: 'Chilling Plant / Chilling Roller, Optional',
            },
            {
              '@type': 'PropertyValue',
              name: 'Coating Attachments',
              value: 'Silicone, Lamination & Reverse Printing – Model Wise',
            },
            {
              '@type': 'PropertyValue',
              name: 'Suitable Materials',
              value: 'Paper, Sticker Paper, Film & Protective Film',
            },
            {
              '@type': 'PropertyValue',
              name: 'Reverse Gravure Paper Coating (Machine Size)',
              value: '32 – 72 Inches',
            },
            {
              '@type': 'PropertyValue',
              name: 'Reverse Gravure Paper Coating (Chamber Length)',
              value: 'Extendable',
            },
            {
              '@type': 'PropertyValue',
              name: 'Silicone Paper Coating (Machine Size)',
              value: '32 – 92 Inches',
            },
            {
              '@type': 'PropertyValue',
              name: 'Silicone Paper Coating (Chamber Length)',
              value: '50 – 150 Feet',
            },
            {
              '@type': 'PropertyValue',
              name: 'Sticker Paper Gum Coating (Machine Size)',
              value: '32 – 92 Inches',
            },
            {
              '@type': 'PropertyValue',
              name: 'Sticker Paper Gum Coating (Chamber Length)',
              value: '50 – 120 Feet',
            },
            {
              '@type': 'PropertyValue',
              name: 'Surface Protection Film Coating (Machine Size)',
              value: '42 – 82 Inches',
            },
            {
              '@type': 'PropertyValue',
              name: 'Surface Protection Film Coating (Chamber Length)',
              value: '40 – 100 Feet',
            },
            { '@type': 'PropertyValue', name: 'Paper Tape Coating (Machine Size)', value: '42 – 72 Inches' },
            {
              '@type': 'PropertyValue',
              name: 'Paper Tape Coating (Chamber Length)',
              value: 'Model Dependent',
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
              name: 'What kind of coating can this machine do?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Reverse gravure, silicone, comma, gum and SPF (surface protection film) coating. The coating head is chosen for your material.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can it coat both sides?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. The reverse gravure model can coat one side or both sides.',
              },
            },
            {
              '@type': 'Question',
              name: 'How long is the drying chamber?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'From 40 to 150 feet. A silicone paper machine, for example, has a chamber of 50 to 150 feet.',
              },
            },
            {
              '@type': 'Question',
              name: 'Which heating system can I choose?',
              acceptedAnswer: { '@type': 'Answer', text: 'Gas, diesel or electric.' },
            },
            {
              '@type': 'Question',
              name: 'Is the machine made to order?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Share your material, coating type and roll width, and we will build the machine around them.',
              },
            },
          ],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'VideoObject',
          name: 'Coating Machine - Mohindra Machine',
          description:
            'Uniform coating of adhesives, lacquers and silicone on film, paper and foil with consistent coat weight.',
          thumbnailUrl: 'https://i.ytimg.com/vi/nyiDX6qQaGM/hqdefault.jpg',
          embedUrl: 'https://www.youtube.com/embed/nyiDX6qQaGM',
          contentUrl: 'https://www.youtube.com/watch?v=nyiDX6qQaGM',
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
              name: 'Coating Machine',
              item: 'https://www.mahindramachine.com/coating-machines-supplier',
            },
          ],
        }}
      />
      <section className="pd-hero">
        <img
          className="pd-hero-img"
          src="/images/banner/md/coating-machines-banner.webp"
          srcSet="/images/banner/md/coating-machines-banner.webp 900w, /images/banner/coating-machines-banner.webp 1536w"
          sizes="100vw"
          alt="Coating Machine"
          width="1536"
          height="1024"
          fetchPriority="high"
          title="Coating Machine"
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
            <span>Coating Machine</span>
          </nav>
          <h1 className="pd-title">
            <span>Industrial Coating Machine</span> <b>Manufacturer in India</b>
          </h1>
          <p className="pd-tag">
            Uniform coating of adhesives, lacquers and silicone on film, paper and foil with consistent coat
            weight.
          </p>
          <div className="pd-btns pd-hero-btns">
            <a
              href="/contact"
              className="pd-btn pd-btn-gold js-enquiry"
              data-machine="Coating Machine"
              title="Enquiry Now"
            >
              <i className="fas fa-paper-plane"></i>Enquiry Now
            </a>
            <a
              href={
                'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Coating%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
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
                    style={{ '--pd-bg': 'url("/images/machines/md/coating-machines.webp")' }}
                  >
                    <img
                      src="/images/machines/md/coating-machines.webp"
                      alt="Coating Machine manufactured by Mohindra Machine, New Delhi"
                      width="1536"
                      height="1024"
                      title="Coating Machine manufactured by Mohindra Machine, New Delhi"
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
                        data-src="/images/machines/md/coating-machines.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/machines/sm/coating-machines.webp"
                          alt="Coating Machine by Mohindra Machine"
                          loading="lazy"
                          title="Coating Machine by Mohindra Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/coating-machine-1.webp"
                        aria-label="Coating Machine sample 1"
                        title="Coating Machine sample 1"
                      >
                        <img
                          src="/images/industries/sm/coating-machine-1.webp"
                          alt="Coating Machine sample 1 – made on coating machines"
                          loading="lazy"
                          title="Coating Machine sample 1 – made on coating machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb pd-thumb-yt"
                        data-type="yt"
                        data-src="https://i.ytimg.com/vi/nyiDX6qQaGM/hqdefault.jpg"
                        data-yt="nyiDX6qQaGM"
                        data-list=""
                        aria-label="Play video: Coating Machine"
                        title="Coating Machine"
                      >
                        <img
                          src="https://i.ytimg.com/vi/nyiDX6qQaGM/hqdefault.jpg"
                          alt="Coating Machine video"
                          loading="lazy"
                          title="Coating Machine video"
                        />
                        <span className="pd-thumb-play">
                          <i className="fab fa-youtube"></i>
                        </span>
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/banner/md/coating-machines-banner.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/banner/sm/coating-machines-banner.webp"
                          alt="Coating Machine"
                          loading="lazy"
                          title="Coating Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/coating-machine-2.webp"
                        aria-label="Coating Machine sample 2"
                        title="Coating Machine sample 2"
                      >
                        <img
                          src="/images/industries/sm/coating-machine-2.webp"
                          alt="Coating Machine sample 2 – made on coating machines"
                          loading="lazy"
                          title="Coating Machine sample 2 – made on coating machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/coating-machine-3.webp"
                        aria-label="Coating Machine sample 3"
                        title="Coating Machine sample 3"
                      >
                        <img
                          src="/images/industries/sm/coating-machine-3.webp"
                          alt="Coating Machine sample 3 – made on coating machines"
                          loading="lazy"
                          title="Coating Machine sample 3 – made on coating machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/coating-machine-4.webp"
                        aria-label="Coating Machine sample 4"
                        title="Coating Machine sample 4"
                      >
                        <img
                          src="/images/industries/sm/coating-machine-4.webp"
                          alt="Coating Machine sample 4 – made on coating machines"
                          loading="lazy"
                          title="Coating Machine sample 4 – made on coating machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/coating-machine-5.webp"
                        aria-label="Coating Machine sample 5"
                        title="Coating Machine sample 5"
                      >
                        <img
                          src="/images/industries/sm/coating-machine-5.webp"
                          alt="Coating Machine sample 5 – made on coating machines"
                          loading="lazy"
                          title="Coating Machine sample 5 – made on coating machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/coating-machine-6.webp"
                        aria-label="Coating Machine sample 6"
                        title="Coating Machine sample 6"
                      >
                        <img
                          src="/images/industries/sm/coating-machine-6.webp"
                          alt="Coating Machine sample 6 – made on coating machines"
                          loading="lazy"
                          title="Coating Machine sample 6 – made on coating machines"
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
                  {'Our '}
                  <strong>coating machine</strong>
                  {' puts an even layer of adhesive, silicone, gum or lacquer on '}
                  <strong>paper and film rolls</strong>. It is used to make sticker paper, release paper,
                  adhesive tape and surface protection film.
                </p>
                <p>
                  {'We build five models: '}
                  <strong>reverse gravure, silicone paper, sticker paper gum, surface protection film</strong>
                  {' and paper tape coating. Sizes run from 32 to 92 inches and the '}
                  <strong>drying chamber is 40 to 150 feet long</strong>, depending on the model. You can run
                  the heating on gas, diesel or electricity, whichever is cheaper for you.
                </p>
                <p>
                  {'In coating, the most important thing is that the layer is '}
                  <strong>equal from one edge to the other</strong>
                  {
                    '. If it is thick on one side, the roll will not wind properly and material is wasted. So we choose the coating head according to what you apply, and match the '
                  }
                  <strong>drying chamber</strong>
                  {' to it.'}
                </p>
                <p>
                  {'The machine is available with '}
                  <strong>3, 4, 5 or 6 drives</strong>
                  {' and a hydraulic or electronic web guide. Heavy reels can be lifted with a '}
                  <strong>hydraulic loading attachment</strong>. A chilling roller, shaftless winding and
                  automatic tension control are optional, and some models can also take a lamination or
                  reverse printing attachment.
                </p>
                <p>
                  {'Coated rolls usually go to a '}
                  <a
                    className="pd-link"
                    href="/slitting-and-rewinding-machines-supplier"
                    title="slitting and rewinding machine"
                  >
                    slitting and rewinding machine
                  </a>
                  {' to be cut to width. If you want to join two layers instead of coating one, you need a '}
                  <a className="pd-link" href="/lamination-machines-supplier" title="lamination machine">
                    lamination machine
                  </a>
                  .
                </p>
                <div className="pd-btns">
                  <a
                    href="/contact"
                    className="pd-btn pd-btn-gold js-enquiry"
                    data-machine="Coating Machine"
                    title="Enquiry Now"
                  >
                    <i className="fas fa-paper-plane me-2"></i>Enquiry Now
                  </a>
                  <a
                    href={
                      'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Coating%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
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
                        <td>Roll to Roll Coating Machine</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-ruler-combined"></i>
                        </td>
                        <th scope="row">Machine Size Range</th>
                        <td>32 – 92 Inches – Model Wise</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-fill-drip"></i>
                        </td>
                        <th scope="row">Coating Types</th>
                        <td>{'Reverse Gravure, Silicone, Comma, Gum & SPF Coating'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-clone"></i>
                        </td>
                        <th scope="row">Coating Side</th>
                        <td>Single Side / Both Sides – Reverse Gravure Model</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-ruler-horizontal"></i>
                        </td>
                        <th scope="row">Drying Chamber Length</th>
                        <td>40 – 150 Feet – Model Wise</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-fire"></i>
                        </td>
                        <th scope="row">Heating System</th>
                        <td>{'Gas, Diesel & Electric'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-cogs"></i>
                        </td>
                        <th scope="row">Drive System</th>
                        <td>{'3, 4, 5 & 6 Drive Options'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-exchange-alt"></i>
                        </td>
                        <th scope="row">Web Guide System</th>
                        <td>Hydraulic / Electronic</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-sliders-h"></i>
                        </td>
                        <th scope="row">Tension Control</th>
                        <td>Automatic – Both Sides, Optional</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-undo"></i>
                        </td>
                        <th scope="row">Unwinding System</th>
                        <td>Pneumatic Air Shaft / Shaftless Option</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-sync-alt"></i>
                        </td>
                        <th scope="row">Rewinding System</th>
                        <td>Pneumatic Air Shaft / Shaftless Option</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-dolly"></i>
                        </td>
                        <th scope="row">Reel Loading</th>
                        <td>Hydraulic Loading Attachment</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-snowflake"></i>
                        </td>
                        <th scope="row">Chilling System</th>
                        <td>Chilling Plant / Chilling Roller, Optional</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-plus-circle"></i>
                        </td>
                        <th scope="row">Coating Attachments</th>
                        <td>{'Silicone, Lamination & Reverse Printing – Model Wise'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-scroll"></i>
                        </td>
                        <th scope="row">Suitable Materials</th>
                        <td>{'Paper, Sticker Paper, Film & Protective Film'}</td>
                      </tr>
                    </tbody>
                  </table>
                  <div className="pd-models">
                    <h3>{'Model-Wise Sizes & Chamber Lengths'}</h3>
                    <div className="pd-models-scroll">
                      <table className="pd-specs">
                        <thead>
                          <tr>
                            <th scope="col">Coating Machine Model</th>
                            <th scope="col">Machine Size</th>
                            <th scope="col">Chamber Length</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">Reverse Gravure Paper Coating</th>
                            <td>32 – 72 Inches</td>
                            <td>Extendable</td>
                          </tr>
                          <tr>
                            <th scope="row">Silicone Paper Coating</th>
                            <td>32 – 92 Inches</td>
                            <td>50 – 150 Feet</td>
                          </tr>
                          <tr>
                            <th scope="row">Sticker Paper Gum Coating</th>
                            <td>32 – 92 Inches</td>
                            <td>50 – 120 Feet</td>
                          </tr>
                          <tr>
                            <th scope="row">Surface Protection Film Coating</th>
                            <td>42 – 82 Inches</td>
                            <td>40 – 100 Feet</td>
                          </tr>
                          <tr>
                            <th scope="row">Paper Tape Coating</th>
                            <td>42 – 72 Inches</td>
                            <td>Model Dependent</td>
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
                      <h3>Consistent coat weight across the web</h3>
                      <p>Same coat weight from edge to edge.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-bullseye"></i>
                      <h3>Coating head chosen for your coating material</h3>
                      <p>Coating method selected for your adhesive or lacquer.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-sliders-h"></i>
                      <h3>Drying system matched to the coating</h3>
                      <p>Drying matched to the coating you run.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-fire-alt"></i>
                      <h3>Steady tension and web guiding</h3>
                      <p>Smooth, wrinkle-free web handling.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-tools"></i>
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
                  data-yt="nyiDX6qQaGM"
                  aria-label="Play video: Coating Machine"
                >
                  <img
                    src="https://i.ytimg.com/vi/nyiDX6qQaGM/hqdefault.jpg"
                    alt="Coating Machine video"
                    width="480"
                    height="360"
                    loading="lazy"
                    title="Coating Machine video"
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
                      <b>Coating Machine</b>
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
                    href="/images/industries/coating-machine-1.webp"
                    data-lightbox="pd-samples"
                    data-title="Coating Machine sample 1"
                    className="pd-sample"
                    title="Coating Machine sample 1"
                  >
                    <img
                      src="/images/industries/md/coating-machine-1.webp"
                      alt="Coating Machine sample 1 – made on coating machines"
                      loading="lazy"
                      title="Coating Machine sample 1 – made on coating machines"
                    />
                  </a>
                  <a
                    href="/images/industries/coating-machine-2.webp"
                    data-lightbox="pd-samples"
                    data-title="Coating Machine sample 2"
                    className="pd-sample"
                    title="Coating Machine sample 2"
                  >
                    <img
                      src="/images/industries/md/coating-machine-2.webp"
                      alt="Coating Machine sample 2 – made on coating machines"
                      loading="lazy"
                      title="Coating Machine sample 2 – made on coating machines"
                    />
                  </a>
                  <a
                    href="/images/industries/coating-machine-3.webp"
                    data-lightbox="pd-samples"
                    data-title="Coating Machine sample 3"
                    className="pd-sample"
                    title="Coating Machine sample 3"
                  >
                    <img
                      src="/images/industries/md/coating-machine-3.webp"
                      alt="Coating Machine sample 3 – made on coating machines"
                      loading="lazy"
                      title="Coating Machine sample 3 – made on coating machines"
                    />
                  </a>
                  <a
                    href="/images/industries/coating-machine-4.webp"
                    data-lightbox="pd-samples"
                    data-title="Coating Machine sample 4"
                    className="pd-sample"
                    title="Coating Machine sample 4"
                  >
                    <img
                      src="/images/industries/md/coating-machine-4.webp"
                      alt="Coating Machine sample 4 – made on coating machines"
                      loading="lazy"
                      title="Coating Machine sample 4 – made on coating machines"
                    />
                  </a>
                  <a
                    href="/images/industries/coating-machine-5.webp"
                    data-lightbox="pd-samples"
                    data-title="Coating Machine sample 5"
                    className="pd-sample"
                    title="Coating Machine sample 5"
                  >
                    <img
                      src="/images/industries/md/coating-machine-5.webp"
                      alt="Coating Machine sample 5 – made on coating machines"
                      loading="lazy"
                      title="Coating Machine sample 5 – made on coating machines"
                    />
                  </a>
                  <a
                    href="/images/industries/coating-machine-6.webp"
                    data-lightbox="pd-samples"
                    data-title="Coating Machine sample 6"
                    className="pd-sample"
                    title="Coating Machine sample 6"
                  >
                    <img
                      src="/images/industries/md/coating-machine-6.webp"
                      alt="Coating Machine sample 6 – made on coating machines"
                      loading="lazy"
                      title="Coating Machine sample 6 – made on coating machines"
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
                          What kind of coating can this machine do?
                        </button>
                      </h3>
                      <div
                        id="pf0"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf0h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          <strong>Reverse gravure, silicone, comma, gum and SPF</strong>
                          {
                            ' (surface protection film) coating. The coating head is chosen for your material.'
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
                          Can it coat both sides?
                        </button>
                      </h3>
                      <div
                        id="pf1"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf1h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'Yes. The '}
                          <strong>reverse gravure</strong>
                          {' model can coat one side or both sides.'}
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
                          How long is the drying chamber?
                        </button>
                      </h3>
                      <div
                        id="pf2"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf2h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'From '}
                          <strong>40 to 150 feet</strong>. A silicone paper machine, for example, has a
                          chamber of 50 to 150 feet.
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
                          Which heating system can I choose?
                        </button>
                      </h3>
                      <div
                        id="pf3"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf3h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">Gas, diesel or electric.</div>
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
                          Is the machine made to order?
                        </button>
                      </h3>
                      <div
                        id="pf4"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf4h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'Yes. Share your '}
                          <strong>material, coating type and roll width</strong>, and we will build the
                          machine around them.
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
