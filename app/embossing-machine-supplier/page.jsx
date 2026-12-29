import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Industrial Embossing Machine Manufacturer in India',
  description:
    'Embossing Machine by Mohindra Machine. Free Lifetime AMC and Free Lifetime Machine Maintenance. Call +91 9988440777.',
  keywords:
    'Embossing Machine Manufacturer,Embossing Machine,Paper Embossing Machine,Roll to Roll Embossing Machine,Industrial Embossing Machine,Automatic Embossing Machine,Embossing Machinery Manufacturer',
  path: '/embossing-machine-supplier',
  image: '/images/machines/embossing-machine.webp',
  socialDescription:
    'Industrial Embossing Machine with Free Lifetime AMC and Free Lifetime Machine Maintenance. Contact +91 9988440777.',
});

export default function EmbossingMachineSupplierPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'Embossing Machine',
          description:
            'Mohindra Machine manufactures Embossing and Graining Machines for surface texture and pattern embossing on paper, aluminium foil, leather, rexine and nonwoven cloth, built for each material. Free Lifetime AMC and Free Lifetime Machine Maintenance for customers.',
          image: [
            'https://www.mahindramachine.com/images/machines/embossing-machine.webp',
            'https://www.mahindramachine.com/images/banner/embossing-machines-banner.webp',
          ],
          url: 'https://www.mahindramachine.com/embossing-machine-supplier',
          category: 'Industrial Converting Machinery',
          countryOfOrigin: { '@type': 'Country', name: 'India' },
          brand: { '@type': 'Brand', name: 'Mohindra Machine' },
          manufacturer: { '@id': 'https://www.mahindramachine.com/#organization' },
          additionalProperty: [
            { '@type': 'PropertyValue', name: 'Machine Type', value: 'Embossing & Graining Machine' },
            {
              '@type': 'PropertyValue',
              name: 'Embossing Applications',
              value: 'Surface Texture & Pattern Embossing',
            },
            {
              '@type': 'PropertyValue',
              name: 'Suitable Materials',
              value: 'Paper, Aluminium Foil, Leather, Rexine & Nonwoven Cloth',
            },
            { '@type': 'PropertyValue', name: 'Machine Models', value: 'Material Wise' },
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
              name: 'Which materials can be embossed?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Paper, aluminium foil, leather, rexine and nonwoven cloth. The model depends on the material.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you make a roller with my design?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Send us the pattern and the material, and we will plan the embossing roller for it.',
              },
            },
            {
              '@type': 'Question',
              name: 'I make paper napkins. Do I need this machine?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Usually not. Our tissue paper making machine is available with embossing built in.',
              },
            },
            {
              '@type': 'Question',
              name: 'What is the price of an embossing machine?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'It depends on the material, working width and pattern. Send us these three details for a quotation.',
              },
            },
          ],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'VideoObject',
          name: 'Embossing Machine - Mohindra Machine',
          description: 'Adds embossed patterns to foil, paper, film and tissue for a premium look and feel.',
          thumbnailUrl: 'https://i.ytimg.com/vi/EgDLFHZVqwI/hqdefault.jpg',
          embedUrl: 'https://www.youtube.com/embed/EgDLFHZVqwI',
          contentUrl: 'https://www.youtube.com/watch?v=EgDLFHZVqwI',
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
              name: 'Embossing Machine',
              item: 'https://www.mahindramachine.com/embossing-machine-supplier',
            },
          ],
        }}
      />
      <section className="pd-hero">
        <img
          className="pd-hero-img"
          src="/images/banner/md/embossing-machines-banner.webp"
          srcSet="/images/banner/md/embossing-machines-banner.webp 900w, /images/banner/embossing-machines-banner.webp 1536w"
          sizes="100vw"
          alt="Embossing Machine"
          width="1536"
          height="1024"
          fetchPriority="high"
          title="Embossing Machine"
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
            <span>Embossing Machine</span>
          </nav>
          <h1 className="pd-title">
            <span>Industrial Embossing Machine</span> <b>Manufacturer in India</b>
          </h1>
          <p className="pd-tag">
            Adds embossed patterns to foil, paper, film and tissue for a premium look and feel.
          </p>
          <div className="pd-btns pd-hero-btns">
            <a
              href="/contact"
              className="pd-btn pd-btn-gold js-enquiry"
              data-machine="Embossing Machine"
              title="Enquiry Now"
            >
              <i className="fas fa-paper-plane"></i>Enquiry Now
            </a>
            <a
              href={
                'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Embossing%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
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
                    style={{ '--pd-bg': 'url("/images/machines/md/embossing-machine.webp")' }}
                  >
                    <img
                      src="/images/machines/md/embossing-machine.webp"
                      alt="Embossing Machine manufactured by Mohindra Machine, New Delhi"
                      width="1536"
                      height="1024"
                      title="Embossing Machine manufactured by Mohindra Machine, New Delhi"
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
                        data-src="/images/machines/md/embossing-machine.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/machines/sm/embossing-machine.webp"
                          alt="Embossing Machine by Mohindra Machine"
                          loading="lazy"
                          title="Embossing Machine by Mohindra Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/embossing-machine-1.webp"
                        aria-label="Embossing Machine sample 1"
                        title="Embossing Machine sample 1"
                      >
                        <img
                          src="/images/industries/sm/embossing-machine-1.webp"
                          alt="Embossing Machine sample 1 – made on embossing machines"
                          loading="lazy"
                          title="Embossing Machine sample 1 – made on embossing machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb pd-thumb-yt"
                        data-type="yt"
                        data-src="https://i.ytimg.com/vi/EgDLFHZVqwI/hqdefault.jpg"
                        data-yt="EgDLFHZVqwI"
                        data-list=""
                        aria-label="Play video: Embossing Machine"
                        title="Embossing Machine"
                      >
                        <img
                          src="https://i.ytimg.com/vi/EgDLFHZVqwI/hqdefault.jpg"
                          alt="Embossing Machine video"
                          loading="lazy"
                          title="Embossing Machine video"
                        />
                        <span className="pd-thumb-play">
                          <i className="fab fa-youtube"></i>
                        </span>
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/banner/md/embossing-machines-banner.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/banner/sm/embossing-machines-banner.webp"
                          alt="Embossing Machine"
                          loading="lazy"
                          title="Embossing Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/embossing-machine-2.webp"
                        aria-label="Embossing Machine sample 2"
                        title="Embossing Machine sample 2"
                      >
                        <img
                          src="/images/industries/sm/embossing-machine-2.webp"
                          alt="Embossing Machine sample 2 – made on embossing machines"
                          loading="lazy"
                          title="Embossing Machine sample 2 – made on embossing machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/embossing-machine-3.webp"
                        aria-label="Embossing Machine sample 3"
                        title="Embossing Machine sample 3"
                      >
                        <img
                          src="/images/industries/sm/embossing-machine-3.webp"
                          alt="Embossing Machine sample 3 – made on embossing machines"
                          loading="lazy"
                          title="Embossing Machine sample 3 – made on embossing machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/embossing-machine-4.webp"
                        aria-label="Embossing Machine sample 4"
                        title="Embossing Machine sample 4"
                      >
                        <img
                          src="/images/industries/sm/embossing-machine-4.webp"
                          alt="Embossing Machine sample 4 – made on embossing machines"
                          loading="lazy"
                          title="Embossing Machine sample 4 – made on embossing machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/embossing-machine-5.webp"
                        aria-label="Embossing Machine sample 5"
                        title="Embossing Machine sample 5"
                      >
                        <img
                          src="/images/industries/sm/embossing-machine-5.webp"
                          alt="Embossing Machine sample 5 – made on embossing machines"
                          loading="lazy"
                          title="Embossing Machine sample 5 – made on embossing machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/embossing-machine-6.webp"
                        aria-label="Embossing Machine sample 6"
                        title="Embossing Machine sample 6"
                      >
                        <img
                          src="/images/industries/sm/embossing-machine-6.webp"
                          alt="Embossing Machine sample 6 – made on embossing machines"
                          loading="lazy"
                          title="Embossing Machine sample 6 – made on embossing machines"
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
                  {'An '}
                  <strong>embossing machine</strong>
                  {
                    ' presses a raised pattern into the material, so it looks better and feels better in the hand. We build machines for '
                  }
                  <strong>paper, aluminium foil, leather, rexine and nonwoven cloth</strong>, for both
                  embossing and graining work.
                </p>
                <p>
                  {'The pattern comes from the '}
                  <strong>embossing roller</strong>, so you can share your own design with us. Leather and
                  paper do not behave the same way, so we set up each machine for the material it will run.
                </p>
                <p>
                  {'You see embossing on '}
                  <strong>
                    gift paper, decorative paper, foil, book covers, bags and furniture material
                  </strong>
                  . A plain sheet and an embossed sheet may cost nearly the same to make, but the embossed one
                  looks richer. Graining works in the same way and gives rexine or leather its natural-looking
                  texture.
                </p>
                <p>
                  {'When you send an enquiry, tell us the '}
                  <strong>material, its thickness and the roll width</strong>, and share a photo of the
                  pattern you want. A fine pattern on foil and a deep grain on rexine need different settings.
                  We make the machine to order in our New Delhi workshop and show your operator how to run it.
                </p>
                <p>
                  {'For napkins, you may not need a separate machine, because our '}
                  <a
                    className="pd-link"
                    href="/tissue-paper-making-machine-supplier"
                    title="tissue paper making machine"
                  >
                    tissue paper making machine
                  </a>
                  {' can come with single or double embossing. To cut embossed rolls into sheets, use a '}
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
                    data-machine="Embossing Machine"
                    title="Enquiry Now"
                  >
                    <i className="fas fa-paper-plane me-2"></i>Enquiry Now
                  </a>
                  <a
                    href={
                      'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Embossing%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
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
                        <td>{'Embossing & Graining Machine'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-stamp"></i>
                        </td>
                        <th scope="row">Embossing Applications</th>
                        <td>{'Surface Texture & Pattern Embossing'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-scroll"></i>
                        </td>
                        <th scope="row">Suitable Materials</th>
                        <td>{'Paper, Aluminium Foil, Leather, Rexine & Nonwoven Cloth'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-th-large"></i>
                        </td>
                        <th scope="row">Machine Models</th>
                        <td>Material Wise</td>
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
                      <h3>Even embossing across the web</h3>
                      <p>Uniform emboss depth across the web.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-bullseye"></i>
                      <h3>Pattern rollers for your design</h3>
                      <p>Rollers engraved with your pattern.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-sliders-h"></i>
                      <h3>Sturdy roller construction</h3>
                      <p>Strong rollers for long running.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-fire-alt"></i>
                      <h3>Steady web handling</h3>
                      <p>Even tension for a clean finish.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-tools"></i>
                      <h3>Built to order</h3>
                      <p>Made to your material and width.</p>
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
                  data-yt="EgDLFHZVqwI"
                  aria-label="Play video: Embossing Machine"
                >
                  <img
                    src="https://i.ytimg.com/vi/EgDLFHZVqwI/hqdefault.jpg"
                    alt="Embossing Machine video"
                    width="480"
                    height="360"
                    loading="lazy"
                    title="Embossing Machine video"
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
                      <b>Embossing Machine</b>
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
                    href="/images/industries/embossing-machine-1.webp"
                    data-lightbox="pd-samples"
                    data-title="Embossing Machine sample 1"
                    className="pd-sample"
                    title="Embossing Machine sample 1"
                  >
                    <img
                      src="/images/industries/md/embossing-machine-1.webp"
                      alt="Embossing Machine sample 1 – made on embossing machines"
                      loading="lazy"
                      title="Embossing Machine sample 1 – made on embossing machines"
                    />
                  </a>
                  <a
                    href="/images/industries/embossing-machine-2.webp"
                    data-lightbox="pd-samples"
                    data-title="Embossing Machine sample 2"
                    className="pd-sample"
                    title="Embossing Machine sample 2"
                  >
                    <img
                      src="/images/industries/md/embossing-machine-2.webp"
                      alt="Embossing Machine sample 2 – made on embossing machines"
                      loading="lazy"
                      title="Embossing Machine sample 2 – made on embossing machines"
                    />
                  </a>
                  <a
                    href="/images/industries/embossing-machine-3.webp"
                    data-lightbox="pd-samples"
                    data-title="Embossing Machine sample 3"
                    className="pd-sample"
                    title="Embossing Machine sample 3"
                  >
                    <img
                      src="/images/industries/md/embossing-machine-3.webp"
                      alt="Embossing Machine sample 3 – made on embossing machines"
                      loading="lazy"
                      title="Embossing Machine sample 3 – made on embossing machines"
                    />
                  </a>
                  <a
                    href="/images/industries/embossing-machine-4.webp"
                    data-lightbox="pd-samples"
                    data-title="Embossing Machine sample 4"
                    className="pd-sample"
                    title="Embossing Machine sample 4"
                  >
                    <img
                      src="/images/industries/md/embossing-machine-4.webp"
                      alt="Embossing Machine sample 4 – made on embossing machines"
                      loading="lazy"
                      title="Embossing Machine sample 4 – made on embossing machines"
                    />
                  </a>
                  <a
                    href="/images/industries/embossing-machine-5.webp"
                    data-lightbox="pd-samples"
                    data-title="Embossing Machine sample 5"
                    className="pd-sample"
                    title="Embossing Machine sample 5"
                  >
                    <img
                      src="/images/industries/md/embossing-machine-5.webp"
                      alt="Embossing Machine sample 5 – made on embossing machines"
                      loading="lazy"
                      title="Embossing Machine sample 5 – made on embossing machines"
                    />
                  </a>
                  <a
                    href="/images/industries/embossing-machine-6.webp"
                    data-lightbox="pd-samples"
                    data-title="Embossing Machine sample 6"
                    className="pd-sample"
                    title="Embossing Machine sample 6"
                  >
                    <img
                      src="/images/industries/md/embossing-machine-6.webp"
                      alt="Embossing Machine sample 6 – made on embossing machines"
                      loading="lazy"
                      title="Embossing Machine sample 6 – made on embossing machines"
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
                          Which materials can be embossed?
                        </button>
                      </h3>
                      <div
                        id="pf0"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf0h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          <strong>Paper, aluminium foil, leather, rexine and nonwoven cloth.</strong>
                          {' The model depends on the material.'}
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
                          Can you make a roller with my design?
                        </button>
                      </h3>
                      <div
                        id="pf1"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf1h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'Yes. Send us the pattern and the material, and we will plan the '}
                          <strong>embossing roller</strong>
                          {' for it.'}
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
                          I make paper napkins. Do I need this machine?
                        </button>
                      </h3>
                      <div
                        id="pf2"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf2h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'Usually not. Our '}
                          <a
                            className="pd-link"
                            href="/tissue-paper-making-machine-supplier"
                            title="tissue paper making machine"
                          >
                            tissue paper making machine
                          </a>
                          {' is available with embossing built in.'}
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
                          What is the price of an embossing machine?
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
                            'It depends on the material, working width and pattern. Send us these three details for a '
                          }
                          <strong>quotation</strong>.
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
