import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Industrial Lamination Machine Manufacturer in India',
  description:
    'Lamination Machine by Mohindra Machine. Free Lifetime AMC and Free Lifetime Machine Maintenance. Call +91 9988440777.',
  keywords:
    'Lamination Machine Manufacturer,Lamination Machine,Solventless Lamination Machine,Solvent Based Lamination Machine,Industrial Laminating Machine,Roll to Roll Lamination Machine,Industrial Lamination Machine,Automatic Lamination Machine,Flexible Packaging Lamination Machine,Film Lamination Machine,Paper Lamination Machine',
  path: '/lamination-machines-supplier',
  image: '/images/machines/lamination-machines.webp',
  socialDescription:
    'Heavy-duty Lamination Machine with Free Lifetime AMC and Free Lifetime Machine Maintenance. Contact +91 9988440777.',
});

export default function LaminationMachinesSupplierPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'Lamination Machine',
          description:
            'Mohindra Machine manufactures Lamination Machines for solventless, solvent-based, dry, wet and heat press lamination, with a 55–60 mm heavy-duty body structure, solid cast iron base and solventless models running at 350 and 450 MPM. Free Lifetime AMC and Free Lifetime Machine Maintenance for customers.',
          image: [
            'https://www.mahindramachine.com/images/machines/lamination-machines.webp',
            'https://www.mahindramachine.com/images/banner/lamination-machines-banner.webp',
          ],
          url: 'https://www.mahindramachine.com/lamination-machines-supplier',
          category: 'Industrial Lamination Machinery',
          countryOfOrigin: { '@type': 'Country', name: 'India' },
          brand: { '@type': 'Brand', name: 'Mohindra Machine' },
          manufacturer: { '@id': 'https://www.mahindramachine.com/#organization' },
          additionalProperty: [
            { '@type': 'PropertyValue', name: 'Machine Type', value: 'Roll to Roll Lamination Machine' },
            {
              '@type': 'PropertyValue',
              name: 'Lamination Types',
              value: 'Solventless, Solvent Based, Dry, Wet & Heat Press',
            },
            {
              '@type': 'PropertyValue',
              name: 'Solventless Machine Size',
              value: '42, 52, 62, 72 & 82 Inches',
            },
            {
              '@type': 'PropertyValue',
              name: 'Solventless Machine Speed',
              value: '350 & 450 MPM – Model Wise',
            },
            { '@type': 'PropertyValue', name: 'Paper Plate Lamination Size', value: '32 & 42 Inches' },
            { '@type': 'PropertyValue', name: 'Lamination Layers', value: '2 Layer, 3 Layer & 4 Layer' },
            { '@type': 'PropertyValue', name: 'Body Structure', value: '55 – 60 mm Heavy Duty' },
            { '@type': 'PropertyValue', name: 'Machine Base', value: 'Solid Cast Iron' },
            {
              '@type': 'PropertyValue',
              name: 'Suitable Materials',
              value: 'Paper, Film, Aluminium Foil & Fabric – Model Wise',
            },
            { '@type': 'PropertyValue', name: 'Web Guide System', value: 'Optional' },
            { '@type': 'PropertyValue', name: 'Auto Tension Control', value: 'Both Sides, Optional' },
            { '@type': 'PropertyValue', name: 'Slitting Attachment', value: 'Optional' },
            {
              '@type': 'PropertyValue',
              name: 'Rewinding Drive Motor',
              value: '5 HP / 7.5 HP – Paper Plate Model',
            },
            {
              '@type': 'PropertyValue',
              name: 'Paper Plate Machine Dimensions',
              value: '15 × 7 × 9 / 15 × 8 × 9 Feet',
            },
            {
              '@type': 'PropertyValue',
              name: 'Paper Plate Production',
              value: '300 – 350 kg per 30 Minutes',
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
              name: 'What is the difference between solventless and solvent based lamination?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Solvent based adhesive has to be dried in a heated tunnel before the layers are joined. Solventless adhesive needs no drying tunnel, so it uses less power and space. We make both.',
              },
            },
            {
              '@type': 'Question',
              name: 'Which materials can be laminated?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Paper, plastic film, aluminium foil and fabric, depending on the model you choose.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do you make machines for paper plates?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. The paper plate lamination machine comes in 32 and 42 inch sizes with a 5 HP or 7.5 HP rewinding motor.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can I add slitting to the same machine?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, a slitting attachment is optional. For regular slitting work, a separate slitting machine is the better choice.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do you give installation and training?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Our engineers install the machine at your plant and train your operators.',
              },
            },
          ],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'VideoObject',
          name: 'Lamination Machine - Mohindra Machine',
          description:
            'Solvent-based and solventless lamination of film, foil and paper with smooth tension control and strong bonding.',
          thumbnailUrl: 'https://i.ytimg.com/vi/Tsagen4uTi4/hqdefault.jpg',
          embedUrl: 'https://www.youtube.com/embed/Tsagen4uTi4',
          contentUrl: 'https://www.youtube.com/watch?v=Tsagen4uTi4',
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
              name: 'Lamination Machine',
              item: 'https://www.mahindramachine.com/lamination-machines-supplier',
            },
          ],
        }}
      />
      <section className="pd-hero">
        <img
          className="pd-hero-img"
          src="/images/banner/md/lamination-machines-banner.webp"
          srcSet="/images/banner/md/lamination-machines-banner.webp 900w, /images/banner/lamination-machines-banner.webp 1536w"
          sizes="100vw"
          alt="Lamination Machine"
          width="1536"
          height="1024"
          fetchPriority="high"
          title="Lamination Machine"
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
            <span>Lamination Machine</span>
          </nav>
          <h1 className="pd-title">
            <span>Industrial Lamination Machine</span> <b>Manufacturer in India</b>
          </h1>
          <p className="pd-tag">
            Solvent-based and solventless lamination of film, foil and paper with smooth tension control and
            strong bonding.
          </p>
          <div className="pd-btns pd-hero-btns">
            <a
              href="/contact"
              className="pd-btn pd-btn-gold js-enquiry"
              data-machine="Lamination Machine"
              title="Enquiry Now"
            >
              <i className="fas fa-paper-plane"></i>Enquiry Now
            </a>
            <a
              href={
                'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Lamination%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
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
                    style={{ '--pd-bg': 'url("/images/machines/md/lamination-machines.webp")' }}
                  >
                    <img
                      src="/images/machines/md/lamination-machines.webp"
                      alt="Lamination Machine manufactured by Mohindra Machine, New Delhi"
                      width="1536"
                      height="1024"
                      title="Lamination Machine manufactured by Mohindra Machine, New Delhi"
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
                        data-src="/images/machines/md/lamination-machines.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/machines/sm/lamination-machines.webp"
                          alt="Lamination Machine by Mohindra Machine"
                          loading="lazy"
                          title="Lamination Machine by Mohindra Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/lamination-machine-1.webp"
                        aria-label="Lamination Machine sample 1"
                        title="Lamination Machine sample 1"
                      >
                        <img
                          src="/images/industries/sm/lamination-machine-1.webp"
                          alt="Lamination Machine sample 1 – made on lamination machines"
                          loading="lazy"
                          title="Lamination Machine sample 1 – made on lamination machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb pd-thumb-yt"
                        data-type="yt"
                        data-src="https://i.ytimg.com/vi/Tsagen4uTi4/hqdefault.jpg"
                        data-yt="Tsagen4uTi4"
                        data-list=""
                        aria-label="Play video: Lamination Machine"
                        title="Lamination Machine"
                      >
                        <img
                          src="https://i.ytimg.com/vi/Tsagen4uTi4/hqdefault.jpg"
                          alt="Lamination Machine video"
                          loading="lazy"
                          title="Lamination Machine video"
                        />
                        <span className="pd-thumb-play">
                          <i className="fab fa-youtube"></i>
                        </span>
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/banner/md/lamination-machines-banner.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/banner/sm/lamination-machines-banner.webp"
                          alt="Lamination Machine"
                          loading="lazy"
                          title="Lamination Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/lamination-machine-2.webp"
                        aria-label="Lamination Machine sample 2"
                        title="Lamination Machine sample 2"
                      >
                        <img
                          src="/images/industries/sm/lamination-machine-2.webp"
                          alt="Lamination Machine sample 2 – made on lamination machines"
                          loading="lazy"
                          title="Lamination Machine sample 2 – made on lamination machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/lamination-machine-3.webp"
                        aria-label="Lamination Machine sample 3"
                        title="Lamination Machine sample 3"
                      >
                        <img
                          src="/images/industries/sm/lamination-machine-3.webp"
                          alt="Lamination Machine sample 3 – made on lamination machines"
                          loading="lazy"
                          title="Lamination Machine sample 3 – made on lamination machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/lamination-machine-4.webp"
                        aria-label="Lamination Machine sample 4"
                        title="Lamination Machine sample 4"
                      >
                        <img
                          src="/images/industries/sm/lamination-machine-4.webp"
                          alt="Lamination Machine sample 4 – made on lamination machines"
                          loading="lazy"
                          title="Lamination Machine sample 4 – made on lamination machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/lamination-machine-5.webp"
                        aria-label="Lamination Machine sample 5"
                        title="Lamination Machine sample 5"
                      >
                        <img
                          src="/images/industries/sm/lamination-machine-5.webp"
                          alt="Lamination Machine sample 5 – made on lamination machines"
                          loading="lazy"
                          title="Lamination Machine sample 5 – made on lamination machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/lamination-machine-6.webp"
                        aria-label="Lamination Machine sample 6"
                        title="Lamination Machine sample 6"
                      >
                        <img
                          src="/images/industries/sm/lamination-machine-6.webp"
                          alt="Lamination Machine sample 6 – made on lamination machines"
                          loading="lazy"
                          title="Lamination Machine sample 6 – made on lamination machines"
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
                  <strong>lamination machine</strong>
                  {
                    ' joins two or more layers, such as film to film, film to foil or film to paper, into one strong sheet. That is how snack packets, spice pouches and medicine foils get their strength. We build '
                  }
                  <strong>solventless, solvent based, dry, wet and heat press</strong>
                  {' models.'}
                </p>
                <p>
                  {'The '}
                  <strong>solventless lamination machine</strong>
                  {' comes in 42 to 82 inches and runs at '}
                  <strong>350 or 450 MPM</strong>
                  {
                    ', depending on the model. For paper plate makers we have separate 32 and 42 inch machines. Every model has a heavy 55 to 60 mm body on a cast iron base and can make '
                  }
                  <strong>2, 3 or 4 layer</strong>
                  {' laminates.'}
                </p>
                <p>
                  {'Laminates are used for '}
                  <strong>
                    namkeen and snack pouches, tea and coffee packs, detergent packs and medicine strips
                  </strong>
                  . Each product needs a different combination of layers. Tell us what will be packed inside,
                  and we will suggest the right type of lamination for it.
                </p>
                <p>
                  {'The basic machine is complete in itself, and you can add to it as your work grows. A '}
                  <strong>web guide</strong>
                  {', '}
                  <strong>automatic tension control</strong>
                  {' on both sides and a '}
                  <strong>slitting attachment</strong>
                  {
                    ' are all optional. The paper plate model has a 5 HP or 7.5 HP rewinding motor and makes about '
                  }
                  <strong>300 to 350 kg in 30 minutes</strong>.
                </p>
                <p>
                  {'The printed roll normally comes from a '}
                  <a
                    className="pd-link"
                    href="/rotogravure-printing-machines-supplier"
                    title="rotogravure printing machine"
                  >
                    rotogravure printing machine
                  </a>
                  {'. Once it is laminated, it goes to a '}
                  <a
                    className="pd-link"
                    href="/slitting-and-rewinding-machines-supplier"
                    title="slitting and rewinding machine"
                  >
                    slitting and rewinding machine
                  </a>
                  {
                    ' to be cut into the widths you need. If you want to coat a single layer with adhesive or silicone, see our '
                  }
                  <a className="pd-link" href="/coating-machines-supplier" title="coating machine">
                    coating machine
                  </a>
                  .
                </p>
                <div className="pd-btns">
                  <a
                    href="/contact"
                    className="pd-btn pd-btn-gold js-enquiry"
                    data-machine="Lamination Machine"
                    title="Enquiry Now"
                  >
                    <i className="fas fa-paper-plane me-2"></i>Enquiry Now
                  </a>
                  <a
                    href={
                      'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Lamination%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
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
                        <td>Roll to Roll Lamination Machine</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-clone"></i>
                        </td>
                        <th scope="row">Lamination Types</th>
                        <td>{'Solventless, Solvent Based, Dry, Wet & Heat Press'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-ruler-combined"></i>
                        </td>
                        <th scope="row">Solventless Machine Size</th>
                        <td>{'42, 52, 62, 72 & 82 Inches'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-tachometer-alt"></i>
                        </td>
                        <th scope="row">Solventless Machine Speed</th>
                        <td>{'350 & 450 MPM – Model Wise'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-ruler"></i>
                        </td>
                        <th scope="row">Paper Plate Lamination Size</th>
                        <td>{'32 & 42 Inches'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-layer-group"></i>
                        </td>
                        <th scope="row">Lamination Layers</th>
                        <td>{'2 Layer, 3 Layer & 4 Layer'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-shield-alt"></i>
                        </td>
                        <th scope="row">Body Structure</th>
                        <td>55 – 60 mm Heavy Duty</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-cube"></i>
                        </td>
                        <th scope="row">Machine Base</th>
                        <td>Solid Cast Iron</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-scroll"></i>
                        </td>
                        <th scope="row">Suitable Materials</th>
                        <td>{'Paper, Film, Aluminium Foil & Fabric – Model Wise'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-exchange-alt"></i>
                        </td>
                        <th scope="row">Web Guide System</th>
                        <td>Optional</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-sliders-h"></i>
                        </td>
                        <th scope="row">Auto Tension Control</th>
                        <td>Both Sides, Optional</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-cut"></i>
                        </td>
                        <th scope="row">Slitting Attachment</th>
                        <td>Optional</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-bolt"></i>
                        </td>
                        <th scope="row">Rewinding Drive Motor</th>
                        <td>5 HP / 7.5 HP – Paper Plate Model</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-arrows-alt-h"></i>
                        </td>
                        <th scope="row">Paper Plate Machine Dimensions</th>
                        <td>15 × 7 × 9 / 15 × 8 × 9 Feet</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-chart-line"></i>
                        </td>
                        <th scope="row">Paper Plate Production</th>
                        <td>300 – 350 kg per 30 Minutes</td>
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
                      <h3>Dry (solvent-based) or solventless lamination</h3>
                      <p>Build the laminator for solvent-based or solventless adhesive.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-bullseye"></i>
                      <h3>Uniform adhesive coating</h3>
                      <p>Even adhesive layer across the full web width.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-sliders-h"></i>
                      <h3>Smooth tension control on every web</h3>
                      <p>Steady tension on primary and secondary webs.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-fire-alt"></i>
                      <h3>Drying tunnel for solvent-based adhesives</h3>
                      <p>Dries solvent-based adhesive before bonding.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-tools"></i>
                      <h3>Accurate nip and laminating pressure</h3>
                      <p>Flat, bubble-free laminates with strong bonds.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-shield-alt"></i>
                      <h3>Built to your web width and output</h3>
                      <p>Configured for your materials and production.</p>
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
                  data-yt="Tsagen4uTi4"
                  aria-label="Play video: Lamination Machine"
                >
                  <img
                    src="https://i.ytimg.com/vi/Tsagen4uTi4/hqdefault.jpg"
                    alt="Lamination Machine video"
                    width="480"
                    height="360"
                    loading="lazy"
                    title="Lamination Machine video"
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
                      <b>Lamination Machine</b>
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
                    href="/images/industries/lamination-machine-1.webp"
                    data-lightbox="pd-samples"
                    data-title="Lamination Machine sample 1"
                    className="pd-sample"
                    title="Lamination Machine sample 1"
                  >
                    <img
                      src="/images/industries/md/lamination-machine-1.webp"
                      alt="Lamination Machine sample 1 – made on lamination machines"
                      loading="lazy"
                      title="Lamination Machine sample 1 – made on lamination machines"
                    />
                  </a>
                  <a
                    href="/images/industries/lamination-machine-2.webp"
                    data-lightbox="pd-samples"
                    data-title="Lamination Machine sample 2"
                    className="pd-sample"
                    title="Lamination Machine sample 2"
                  >
                    <img
                      src="/images/industries/md/lamination-machine-2.webp"
                      alt="Lamination Machine sample 2 – made on lamination machines"
                      loading="lazy"
                      title="Lamination Machine sample 2 – made on lamination machines"
                    />
                  </a>
                  <a
                    href="/images/industries/lamination-machine-3.webp"
                    data-lightbox="pd-samples"
                    data-title="Lamination Machine sample 3"
                    className="pd-sample"
                    title="Lamination Machine sample 3"
                  >
                    <img
                      src="/images/industries/md/lamination-machine-3.webp"
                      alt="Lamination Machine sample 3 – made on lamination machines"
                      loading="lazy"
                      title="Lamination Machine sample 3 – made on lamination machines"
                    />
                  </a>
                  <a
                    href="/images/industries/lamination-machine-4.webp"
                    data-lightbox="pd-samples"
                    data-title="Lamination Machine sample 4"
                    className="pd-sample"
                    title="Lamination Machine sample 4"
                  >
                    <img
                      src="/images/industries/md/lamination-machine-4.webp"
                      alt="Lamination Machine sample 4 – made on lamination machines"
                      loading="lazy"
                      title="Lamination Machine sample 4 – made on lamination machines"
                    />
                  </a>
                  <a
                    href="/images/industries/lamination-machine-5.webp"
                    data-lightbox="pd-samples"
                    data-title="Lamination Machine sample 5"
                    className="pd-sample"
                    title="Lamination Machine sample 5"
                  >
                    <img
                      src="/images/industries/md/lamination-machine-5.webp"
                      alt="Lamination Machine sample 5 – made on lamination machines"
                      loading="lazy"
                      title="Lamination Machine sample 5 – made on lamination machines"
                    />
                  </a>
                  <a
                    href="/images/industries/lamination-machine-6.webp"
                    data-lightbox="pd-samples"
                    data-title="Lamination Machine sample 6"
                    className="pd-sample"
                    title="Lamination Machine sample 6"
                  >
                    <img
                      src="/images/industries/md/lamination-machine-6.webp"
                      alt="Lamination Machine sample 6 – made on lamination machines"
                      loading="lazy"
                      title="Lamination Machine sample 6 – made on lamination machines"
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
                          What is the difference between solventless and solvent based lamination?
                        </button>
                      </h3>
                      <div
                        id="pf0"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf0h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          <strong>Solvent based</strong>
                          {' adhesive has to be dried in a heated tunnel before the layers are joined. '}
                          <strong>Solventless</strong>
                          {' adhesive needs no drying tunnel, so it uses less power and space. We make both.'}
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
                          Which materials can be laminated?
                        </button>
                      </h3>
                      <div
                        id="pf1"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf1h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          <strong>Paper, plastic film, aluminium foil and fabric</strong>, depending on the
                          model you choose.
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
                          Do you make machines for paper plates?
                        </button>
                      </h3>
                      <div
                        id="pf2"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf2h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'Yes. The '}
                          <strong>paper plate lamination machine</strong>
                          {' comes in 32 and 42 inch sizes with a 5 HP or 7.5 HP rewinding motor.'}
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
                          Can I add slitting to the same machine?
                        </button>
                      </h3>
                      <div
                        id="pf3"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf3h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'Yes, a slitting attachment is optional. For regular slitting work, a separate '}
                          <a
                            className="pd-link"
                            href="/slitting-and-rewinding-machines-supplier"
                            title="slitting machine"
                          >
                            slitting machine
                          </a>
                          {' is the better choice.'}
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
                          Do you give installation and training?
                        </button>
                      </h3>
                      <div
                        id="pf4"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf4h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          Yes. Our engineers install the machine at your plant and train your operators.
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
