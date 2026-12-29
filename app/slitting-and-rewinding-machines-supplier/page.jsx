import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Slitting and Rewinding Machine Manufacturer in India',
  description:
    'Slitting and Rewinding Machine by Mohindra Machine. Free Lifetime AMC and Free Lifetime Machine Maintenance. Call +91 9988440777.',
  keywords:
    'Slitting and Rewinding Machine,Slitter Rewinder Machine,Slitting Machine Manufacturer,Cantilever Slitting Machine,Drum Type Slitting Machine,Automatic Slitting Machine,Slitter Rewinder Machine Manufacturer,Jumbo Roll Slitting Machine,Film Slitting Machine,Paper Slitting and Rewinding Machine',
  path: '/slitting-and-rewinding-machines-supplier',
  image: '/images/machines/slitting-and-rewinding-machines.webp',
  socialDescription:
    'High-speed Slitting and Rewinding Machine with Free Lifetime AMC and Free Lifetime Machine Maintenance. Contact +91 9988440777.',
});

export default function SlittingAndRewindingMachinesSupplierPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'Slitting and Rewinding Machine',
          description:
            'Mohindra Machine manufactures Slitting and Rewinding Machines in drum type, cantilever and BOPP tape models from 22 to 92 inches, with cantilever speeds of 350, 450 and 600 MPM, automatic braking tension control and hydraulic, electronic or photocell web guiding. Free Lifetime AMC and Free Lifetime Machine Maintenance for customers.',
          image: [
            'https://www.mahindramachine.com/images/machines/slitting-and-rewinding-machines.webp',
            'https://www.mahindramachine.com/images/banner/slitting-and-rewinding-machines-banner.webp',
          ],
          url: 'https://www.mahindramachine.com/slitting-and-rewinding-machines-supplier',
          category: 'Industrial Converting Machinery',
          countryOfOrigin: { '@type': 'Country', name: 'India' },
          brand: { '@type': 'Brand', name: 'Mohindra Machine' },
          manufacturer: { '@id': 'https://www.mahindramachine.com/#organization' },
          additionalProperty: [
            { '@type': 'PropertyValue', name: 'Machine Type', value: 'Roll to Roll Slitting & Rewinding' },
            { '@type': 'PropertyValue', name: 'Machine Models', value: 'Drum Type, Cantilever & BOPP Tape' },
            {
              '@type': 'PropertyValue',
              name: 'Machine Configuration',
              value: 'Manual, Semi Automatic & Fully Automatic',
            },
            {
              '@type': 'PropertyValue',
              name: 'Machine Size',
              value: '22, 32, 42, 52, 62, 65, 72, 82 & 92 Inches',
            },
            {
              '@type': 'PropertyValue',
              name: 'Cantilever Speed Options',
              value: '350, 450 & 600 MPM – Model Wise',
            },
            { '@type': 'PropertyValue', name: 'Machine Length', value: '15 Feet – Roll to Roll Model' },
            { '@type': 'PropertyValue', name: 'Machine Width', value: '5 – 13 Feet – Roll to Roll Model' },
            { '@type': 'PropertyValue', name: 'Machine Height', value: '5 Feet – Roll to Roll Model' },
            {
              '@type': 'PropertyValue',
              name: 'Web Guide System',
              value: 'Hydraulic, Electronic & Photocell',
            },
            { '@type': 'PropertyValue', name: 'Tension Control', value: 'Automatic Braking System' },
            { '@type': 'PropertyValue', name: 'Drive System', value: 'Fully Automatic 4 Drive Option' },
            {
              '@type': 'PropertyValue',
              name: 'Rewinding Shaft',
              value: 'Air Shaft / Differential Shaft – Model Wise',
            },
            { '@type': 'PropertyValue', name: 'Unwinding System', value: 'Shafted / Shaftless – Model Wise' },
            {
              '@type': 'PropertyValue',
              name: 'Reel Loading',
              value: 'Floor-Level Loading – Cantilever Model',
            },
            {
              '@type': 'PropertyValue',
              name: 'Cutting System',
              value: 'Circular Blade Attachment Available',
            },
            {
              '@type': 'PropertyValue',
              name: 'Suitable Materials',
              value: 'Paper, BOPP, PET, CPP, LDPE, Aluminium Foil & Laminated Film',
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
              name: 'Which slitting machine should I buy, drum type or cantilever?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'It depends on your material, roll weight and speed. The cantilever model runs at up to 600 MPM and loads reels from floor level. Tell us what you slit and we will suggest the right one.',
              },
            },
            {
              '@type': 'Question',
              name: 'What sizes are available?',
              acceptedAnswer: { '@type': 'Answer', text: '22, 32, 42, 52, 62, 65, 72, 82 and 92 inches.' },
            },
            {
              '@type': 'Question',
              name: 'Can it slit printed and laminated film?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. It slits printed film, laminated film, paper and aluminium foil.',
              },
            },
            {
              '@type': 'Question',
              name: 'How does it keep the edges straight?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'A web guide (hydraulic, electronic or photocell) keeps the material in line, and the automatic braking system holds the tension.',
              },
            },
            {
              '@type': 'Question',
              name: 'What is the difference between slitting and rewinding?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Slitting cuts the roll into narrower rolls. A rewinding machine only winds the roll again, without cutting it.',
              },
            },
          ],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'VideoObject',
          name: 'Slitting and Rewinding Machine - Mohindra Machine',
          description:
            'High-speed slitting of printed and laminated jumbo rolls into precise, tightly wound reels.',
          thumbnailUrl: 'https://i.ytimg.com/vi/dOAXgWiZI-0/hqdefault.jpg',
          embedUrl: 'https://www.youtube.com/embed/dOAXgWiZI-0',
          contentUrl: 'https://www.youtube.com/watch?v=dOAXgWiZI-0',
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
              name: 'Slitting and Rewinding Machine',
              item: 'https://www.mahindramachine.com/slitting-and-rewinding-machines-supplier',
            },
          ],
        }}
      />
      <section className="pd-hero">
        <img
          className="pd-hero-img"
          src="/images/banner/md/slitting-and-rewinding-machines-banner.webp"
          srcSet="/images/banner/md/slitting-and-rewinding-machines-banner.webp 900w, /images/banner/slitting-and-rewinding-machines-banner.webp 1536w"
          sizes="100vw"
          alt="Slitting and Rewinding Machine"
          width="1536"
          height="1024"
          fetchPriority="high"
          title="Slitting and Rewinding Machine"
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
            <span>Slitting and Rewinding Machine</span>
          </nav>
          <h1 className="pd-title">
            <span>Slitting and Rewinding Machine</span> <b>Manufacturer in India</b>
          </h1>
          <p className="pd-tag">
            High-speed slitting of printed and laminated jumbo rolls into precise, tightly wound reels.
          </p>
          <div className="pd-btns pd-hero-btns">
            <a
              href="/contact"
              className="pd-btn pd-btn-gold js-enquiry"
              data-machine="Slitting and Rewinding Machine"
              title="Enquiry Now"
            >
              <i className="fas fa-paper-plane"></i>Enquiry Now
            </a>
            <a
              href={
                'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Slitting%20and%20Rewinding%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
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
                    style={{ '--pd-bg': 'url("/images/machines/md/slitting-and-rewinding-machines.webp")' }}
                  >
                    <img
                      src="/images/machines/md/slitting-and-rewinding-machines.webp"
                      alt="Slitting and Rewinding Machine manufactured by Mohindra Machine, New Delhi"
                      width="1536"
                      height="1024"
                      title="Slitting and Rewinding Machine manufactured by Mohindra Machine, New Delhi"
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
                        data-src="/images/machines/md/slitting-and-rewinding-machines.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/machines/sm/slitting-and-rewinding-machines.webp"
                          alt="Slitting and Rewinding Machine by Mohindra Machine"
                          loading="lazy"
                          title="Slitting and Rewinding Machine by Mohindra Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/slitting-and-rewinding-machine-1.webp"
                        aria-label="Slitting and Rewinding Machine sample 1"
                        title="Slitting and Rewinding Machine sample 1"
                      >
                        <img
                          src="/images/industries/sm/slitting-and-rewinding-machine-1.webp"
                          alt="Slitting and Rewinding Machine sample 1 – made on slitting and rewinding machines"
                          loading="lazy"
                          title="Slitting and Rewinding Machine sample 1 – made on slitting and rewinding machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb pd-thumb-yt"
                        data-type="yt"
                        data-src="https://i.ytimg.com/vi/dOAXgWiZI-0/hqdefault.jpg"
                        data-yt="dOAXgWiZI-0"
                        data-list=""
                        aria-label="Play video: Slitting and Rewinding Machine"
                        title="Slitting and Rewinding Machine"
                      >
                        <img
                          src="https://i.ytimg.com/vi/dOAXgWiZI-0/hqdefault.jpg"
                          alt="Slitting and Rewinding Machine video"
                          loading="lazy"
                          title="Slitting and Rewinding Machine video"
                        />
                        <span className="pd-thumb-play">
                          <i className="fab fa-youtube"></i>
                        </span>
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/banner/md/slitting-and-rewinding-machines-banner.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/banner/sm/slitting-and-rewinding-machines-banner.webp"
                          alt="Slitting and Rewinding Machine"
                          loading="lazy"
                          title="Slitting and Rewinding Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/slitting-and-rewinding-machine-2.webp"
                        aria-label="Slitting and Rewinding Machine sample 2"
                        title="Slitting and Rewinding Machine sample 2"
                      >
                        <img
                          src="/images/industries/sm/slitting-and-rewinding-machine-2.webp"
                          alt="Slitting and Rewinding Machine sample 2 – made on slitting and rewinding machines"
                          loading="lazy"
                          title="Slitting and Rewinding Machine sample 2 – made on slitting and rewinding machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/slitting-and-rewinding-machine-3.webp"
                        aria-label="Slitting and Rewinding Machine sample 3"
                        title="Slitting and Rewinding Machine sample 3"
                      >
                        <img
                          src="/images/industries/sm/slitting-and-rewinding-machine-3.webp"
                          alt="Slitting and Rewinding Machine sample 3 – made on slitting and rewinding machines"
                          loading="lazy"
                          title="Slitting and Rewinding Machine sample 3 – made on slitting and rewinding machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/slitting-and-rewinding-machine-4.webp"
                        aria-label="Slitting and Rewinding Machine sample 4"
                        title="Slitting and Rewinding Machine sample 4"
                      >
                        <img
                          src="/images/industries/sm/slitting-and-rewinding-machine-4.webp"
                          alt="Slitting and Rewinding Machine sample 4 – made on slitting and rewinding machines"
                          loading="lazy"
                          title="Slitting and Rewinding Machine sample 4 – made on slitting and rewinding machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/slitting-and-rewinding-machine-5.webp"
                        aria-label="Slitting and Rewinding Machine sample 5"
                        title="Slitting and Rewinding Machine sample 5"
                      >
                        <img
                          src="/images/industries/sm/slitting-and-rewinding-machine-5.webp"
                          alt="Slitting and Rewinding Machine sample 5 – made on slitting and rewinding machines"
                          loading="lazy"
                          title="Slitting and Rewinding Machine sample 5 – made on slitting and rewinding machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/slitting-and-rewinding-machine-6.webp"
                        aria-label="Slitting and Rewinding Machine sample 6"
                        title="Slitting and Rewinding Machine sample 6"
                      >
                        <img
                          src="/images/industries/sm/slitting-and-rewinding-machine-6.webp"
                          alt="Slitting and Rewinding Machine sample 6 – made on slitting and rewinding machines"
                          loading="lazy"
                          title="Slitting and Rewinding Machine sample 6 – made on slitting and rewinding machines"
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
                  <strong>slitting and rewinding machine</strong>
                  {' cuts one wide jumbo roll into smaller rolls and winds them neatly again. It works on '}
                  <strong>paper, BOPP, PET, CPP, LDPE, aluminium foil and laminated film</strong>. Packaging
                  converters, label printers and tape makers use it every day.
                </p>
                <p>
                  {'We make '}
                  <strong>drum type, cantilever and BOPP tape</strong>
                  {
                    ' models, in manual, semi automatic and fully automatic versions. Sizes go from 22 to 92 inches. The '
                  }
                  <strong>cantilever slitting machine</strong>
                  {
                    ' is available at 350, 450 and 600 MPM, and its floor-level loading makes heavy reels easier to handle.'
                  }
                </p>
                <p>
                  {
                    'Good slitting shows in the finished roll. The edges should be clean and the winding should be tight, or the roll will give trouble on the packing machine. That is why we fit an '
                  }
                  <strong>automatic braking system</strong>
                  {' for tension and offer '}
                  <strong>hydraulic, electronic or photocell web guiding</strong>.
                </p>
                <p>
                  {'You can choose an '}
                  <strong>air shaft or a differential shaft</strong>
                  {
                    ' for rewinding, and a shafted or shaftless unwinder, depending on the model. If you handle different materials through the week, tell us about all of them, including the thinnest and the thickest. It helps us set up the machine properly the first time.'
                  }
                </p>
                <p>
                  {'This is mostly the last step after '}
                  <a className="pd-link" href="/rotogravure-printing-machines-supplier" title="printing">
                    printing
                  </a>
                  {', '}
                  <a className="pd-link" href="/lamination-machines-supplier" title="lamination">
                    lamination
                  </a>
                  {' or '}
                  <a className="pd-link" href="/coating-machines-supplier" title="coating">
                    coating
                  </a>
                  {'. If you only need to check or rewind a roll without cutting it, a '}
                  <a className="pd-link" href="/rewinding-machines-supplier" title="rewinding machine">
                    rewinding machine
                  </a>
                  {' is enough. To cut rolls into flat sheets, see our '}
                  <a
                    className="pd-link"
                    href="/roll-to-sheet-cutting-machines-supplier"
                    title="roll to sheet cutting machine"
                  >
                    roll to sheet cutting machine
                  </a>
                  .
                </p>
                <div className="pd-btns">
                  <a
                    href="/contact"
                    className="pd-btn pd-btn-gold js-enquiry"
                    data-machine="Slitting and Rewinding Machine"
                    title="Enquiry Now"
                  >
                    <i className="fas fa-paper-plane me-2"></i>Enquiry Now
                  </a>
                  <a
                    href={
                      'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Slitting%20and%20Rewinding%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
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
                        <td>{'Roll to Roll Slitting & Rewinding'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-th-large"></i>
                        </td>
                        <th scope="row">Machine Models</th>
                        <td>{'Drum Type, Cantilever & BOPP Tape'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-wrench"></i>
                        </td>
                        <th scope="row">Machine Configuration</th>
                        <td>{'Manual, Semi Automatic & Fully Automatic'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-ruler-combined"></i>
                        </td>
                        <th scope="row">Machine Size</th>
                        <td>{'22, 32, 42, 52, 62, 65, 72, 82 & 92 Inches'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-tachometer-alt"></i>
                        </td>
                        <th scope="row">Cantilever Speed Options</th>
                        <td>{'350, 450 & 600 MPM – Model Wise'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-ruler-horizontal"></i>
                        </td>
                        <th scope="row">Machine Length</th>
                        <td>15 Feet – Roll to Roll Model</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-arrows-alt-h"></i>
                        </td>
                        <th scope="row">Machine Width</th>
                        <td>5 – 13 Feet – Roll to Roll Model</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-arrows-alt-v"></i>
                        </td>
                        <th scope="row">Machine Height</th>
                        <td>5 Feet – Roll to Roll Model</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-exchange-alt"></i>
                        </td>
                        <th scope="row">Web Guide System</th>
                        <td>{'Hydraulic, Electronic & Photocell'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-sliders-h"></i>
                        </td>
                        <th scope="row">Tension Control</th>
                        <td>Automatic Braking System</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-cogs"></i>
                        </td>
                        <th scope="row">Drive System</th>
                        <td>Fully Automatic 4 Drive Option</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-sync-alt"></i>
                        </td>
                        <th scope="row">Rewinding Shaft</th>
                        <td>Air Shaft / Differential Shaft – Model Wise</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-undo"></i>
                        </td>
                        <th scope="row">Unwinding System</th>
                        <td>Shafted / Shaftless – Model Wise</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-dolly"></i>
                        </td>
                        <th scope="row">Reel Loading</th>
                        <td>Floor-Level Loading – Cantilever Model</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-cut"></i>
                        </td>
                        <th scope="row">Cutting System</th>
                        <td>Circular Blade Attachment Available</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-scroll"></i>
                        </td>
                        <th scope="row">Suitable Materials</th>
                        <td>{'Paper, BOPP, PET, CPP, LDPE, Aluminium Foil & Laminated Film'}</td>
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
                      <h3>Precise slitting into multiple reel widths</h3>
                      <p>Cut jumbo rolls into several reel widths in one pass.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-bullseye"></i>
                      <h3>Even, tight rewinding with tension control</h3>
                      <p>Tight, even reels ready for packing lines.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-sliders-h"></i>
                      <h3>Web guiding for straight edges</h3>
                      <p>Keeps edges straight through the whole roll.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-fire-alt"></i>
                      <h3>Clean edge trim removal</h3>
                      <p>Edge trim is taken away cleanly.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-tools"></i>
                      <h3>Quick reel change</h3>
                      <p>Less downtime between rolls.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-shield-alt"></i>
                      <h3>Built to your jumbo roll size</h3>
                      <p>Matched to your jumbo roll width and diameter.</p>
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
                  data-yt="dOAXgWiZI-0"
                  aria-label="Play video: Slitting and Rewinding Machine"
                >
                  <img
                    src="https://i.ytimg.com/vi/dOAXgWiZI-0/hqdefault.jpg"
                    alt="Slitting and Rewinding Machine video"
                    width="480"
                    height="360"
                    loading="lazy"
                    title="Slitting and Rewinding Machine video"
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
                      <b>Slitting and Rewinding Machine</b>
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
                    href="/images/industries/slitting-and-rewinding-machine-1.webp"
                    data-lightbox="pd-samples"
                    data-title="Slitting and Rewinding Machine sample 1"
                    className="pd-sample"
                    title="Slitting and Rewinding Machine sample 1"
                  >
                    <img
                      src="/images/industries/md/slitting-and-rewinding-machine-1.webp"
                      alt="Slitting and Rewinding Machine sample 1 – made on slitting and rewinding machines"
                      loading="lazy"
                      title="Slitting and Rewinding Machine sample 1 – made on slitting and rewinding machines"
                    />
                  </a>
                  <a
                    href="/images/industries/slitting-and-rewinding-machine-2.webp"
                    data-lightbox="pd-samples"
                    data-title="Slitting and Rewinding Machine sample 2"
                    className="pd-sample"
                    title="Slitting and Rewinding Machine sample 2"
                  >
                    <img
                      src="/images/industries/md/slitting-and-rewinding-machine-2.webp"
                      alt="Slitting and Rewinding Machine sample 2 – made on slitting and rewinding machines"
                      loading="lazy"
                      title="Slitting and Rewinding Machine sample 2 – made on slitting and rewinding machines"
                    />
                  </a>
                  <a
                    href="/images/industries/slitting-and-rewinding-machine-3.webp"
                    data-lightbox="pd-samples"
                    data-title="Slitting and Rewinding Machine sample 3"
                    className="pd-sample"
                    title="Slitting and Rewinding Machine sample 3"
                  >
                    <img
                      src="/images/industries/md/slitting-and-rewinding-machine-3.webp"
                      alt="Slitting and Rewinding Machine sample 3 – made on slitting and rewinding machines"
                      loading="lazy"
                      title="Slitting and Rewinding Machine sample 3 – made on slitting and rewinding machines"
                    />
                  </a>
                  <a
                    href="/images/industries/slitting-and-rewinding-machine-4.webp"
                    data-lightbox="pd-samples"
                    data-title="Slitting and Rewinding Machine sample 4"
                    className="pd-sample"
                    title="Slitting and Rewinding Machine sample 4"
                  >
                    <img
                      src="/images/industries/md/slitting-and-rewinding-machine-4.webp"
                      alt="Slitting and Rewinding Machine sample 4 – made on slitting and rewinding machines"
                      loading="lazy"
                      title="Slitting and Rewinding Machine sample 4 – made on slitting and rewinding machines"
                    />
                  </a>
                  <a
                    href="/images/industries/slitting-and-rewinding-machine-5.webp"
                    data-lightbox="pd-samples"
                    data-title="Slitting and Rewinding Machine sample 5"
                    className="pd-sample"
                    title="Slitting and Rewinding Machine sample 5"
                  >
                    <img
                      src="/images/industries/md/slitting-and-rewinding-machine-5.webp"
                      alt="Slitting and Rewinding Machine sample 5 – made on slitting and rewinding machines"
                      loading="lazy"
                      title="Slitting and Rewinding Machine sample 5 – made on slitting and rewinding machines"
                    />
                  </a>
                  <a
                    href="/images/industries/slitting-and-rewinding-machine-6.webp"
                    data-lightbox="pd-samples"
                    data-title="Slitting and Rewinding Machine sample 6"
                    className="pd-sample"
                    title="Slitting and Rewinding Machine sample 6"
                  >
                    <img
                      src="/images/industries/md/slitting-and-rewinding-machine-6.webp"
                      alt="Slitting and Rewinding Machine sample 6 – made on slitting and rewinding machines"
                      loading="lazy"
                      title="Slitting and Rewinding Machine sample 6 – made on slitting and rewinding machines"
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
                          Which slitting machine should I buy, drum type or cantilever?
                        </button>
                      </h3>
                      <div
                        id="pf0"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf0h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'It depends on your material, roll weight and speed. The '}
                          <strong>cantilever</strong>
                          {
                            ' model runs at up to 600 MPM and loads reels from floor level. Tell us what you slit and we will suggest the right one.'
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
                          What sizes are available?
                        </button>
                      </h3>
                      <div
                        id="pf1"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf1h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          <strong>22, 32, 42, 52, 62, 65, 72, 82 and 92 inches.</strong>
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
                          Can it slit printed and laminated film?
                        </button>
                      </h3>
                      <div
                        id="pf2"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf2h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          Yes. It slits printed film, laminated film, paper and aluminium foil.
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
                          How does it keep the edges straight?
                        </button>
                      </h3>
                      <div
                        id="pf3"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf3h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'A '}
                          <strong>web guide</strong>
                          {
                            ' (hydraulic, electronic or photocell) keeps the material in line, and the automatic braking system holds the tension.'
                          }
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
                          What is the difference between slitting and rewinding?
                        </button>
                      </h3>
                      <div
                        id="pf4"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf4h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'Slitting cuts the roll into narrower rolls. A '}
                          <a
                            className="pd-link"
                            href="/rewinding-machines-supplier"
                            title="rewinding machine"
                          >
                            rewinding machine
                          </a>
                          {' only winds the roll again, without cutting it.'}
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
