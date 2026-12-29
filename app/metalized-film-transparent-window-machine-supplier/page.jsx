import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Metalized Film Transparent Window Machine Manufacturer',
  description:
    'Metalized Film Transparent Window Machine by Mohindra Machine. Free Lifetime AMC and Free Lifetime Machine Maintenance. Call +91 9988440777.',
  keywords:
    'Metalized Film Transparent Window Machine,Transparent Window Making Machine,Metallized Film Window Machine,Demetallizing Machine,Film Window Making Machine,Flexible Packaging Machine,Transparent Window Machine Manufacturer,Metallized Film Demetallizing Machine,Packaging Film Window Machine,Metalized Film Processing Machine',
  path: '/metalized-film-transparent-window-machine-supplier',
  image: '/images/machines/metalized-film-transparent-window-machine.webp',
  socialDescription:
    'Metalized Film Transparent Window Machine with Free Lifetime AMC and Free Lifetime Machine Maintenance. Contact +91 9988440777.',
});

export default function MetalizedFilmTransparentWindowMachineSupplierPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'Metalized Film Transparent Window Machine',
          description:
            'Mohindra Machine manufactures Metalized Film Transparent Window Machines in standard and registered models, in 42, 52 and 62 inch sizes, with a washing plant for making transparent windows on metalized film. Free Lifetime AMC and Free Lifetime Machine Maintenance for customers.',
          image: [
            'https://www.mahindramachine.com/images/machines/metalized-film-transparent-window-machine.webp',
            'https://www.mahindramachine.com/images/banner/metalized-film-transparent-window-machines-banner.webp',
          ],
          url: 'https://www.mahindramachine.com/metalized-film-transparent-window-machine-supplier',
          category: 'Packaging Film Processing Machinery',
          countryOfOrigin: { '@type': 'Country', name: 'India' },
          brand: { '@type': 'Brand', name: 'Mohindra Machine' },
          manufacturer: { '@id': 'https://www.mahindramachine.com/#organization' },
          additionalProperty: [
            { '@type': 'PropertyValue', name: 'Machine Type', value: 'Metalized Film Window Machine' },
            { '@type': 'PropertyValue', name: 'Machine Models', value: 'Standard & Registered' },
            { '@type': 'PropertyValue', name: 'Available Machine Sizes', value: '42, 52 & 62 Inches' },
            {
              '@type': 'PropertyValue',
              name: 'Processing System',
              value: 'Metalized Film Window & Washing Plant',
            },
            { '@type': 'PropertyValue', name: 'Registration Option', value: 'Registered Window Model' },
            { '@type': 'PropertyValue', name: 'Suitable Material', value: 'Metalized Film' },
            { '@type': 'PropertyValue', name: 'Finished Product', value: 'Transparent Window Film' },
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
              name: 'What does this machine do?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'It makes a clear window on metalized film. The rest of the pack keeps its metallic shine.',
              },
            },
            {
              '@type': 'Question',
              name: 'What is the difference between Standard and Registered models?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Choose Registered if the window must match a printed design. Standard is for windows that do not need to line up with print.',
              },
            },
            {
              '@type': 'Question',
              name: 'Which film can I use?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Metalized film, such as metalized BOPP and metalized PET.',
              },
            },
            {
              '@type': 'Question',
              name: 'What sizes do you make?',
              acceptedAnswer: { '@type': 'Answer', text: '42, 52 and 62 inches.' },
            },
          ],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'VideoObject',
          name: 'Metalized Film Transparent Window Machine - Mohindra Machine',
          description:
            'Creates clear transparent windows on metalized film so the product inside stays visible.',
          thumbnailUrl: 'https://i.ytimg.com/vi/zEHUwlcj4PU/hqdefault.jpg',
          embedUrl: 'https://www.youtube.com/embed/zEHUwlcj4PU',
          contentUrl: 'https://www.youtube.com/watch?v=zEHUwlcj4PU',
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
              name: 'Metalized Film Transparent Window Machine',
              item: 'https://www.mahindramachine.com/metalized-film-transparent-window-machine-supplier',
            },
          ],
        }}
      />
      <section className="pd-hero">
        <img
          className="pd-hero-img"
          src="/images/banner/md/metalized-film-transparent-window-machines-banner.webp"
          srcSet="/images/banner/md/metalized-film-transparent-window-machines-banner.webp 900w, /images/banner/metalized-film-transparent-window-machines-banner.webp 1536w"
          sizes="100vw"
          alt="Metalized Film Transparent Window Machine"
          width="1536"
          height="1024"
          fetchPriority="high"
          title="Metalized Film Transparent Window Machine"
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
            <span>Metalized Film Transparent Window Machine</span>
          </nav>
          <h1 className="pd-title">
            <span>Metalized Film Transparent Window Machine</span> <b>Manufacturer</b>
          </h1>
          <p className="pd-tag">
            Creates clear transparent windows on metalized film so the product inside stays visible.
          </p>
          <div className="pd-btns pd-hero-btns">
            <a
              href="/contact"
              className="pd-btn pd-btn-gold js-enquiry"
              data-machine="Metalized Film Transparent Window Machine"
              title="Enquiry Now"
            >
              <i className="fas fa-paper-plane"></i>Enquiry Now
            </a>
            <a
              href={
                'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Metalized%20Film%20Transparent%20Window%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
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
                    style={{
                      '--pd-bg': 'url("/images/machines/md/metalized-film-transparent-window-machine.webp")',
                    }}
                  >
                    <img
                      src="/images/machines/md/metalized-film-transparent-window-machine.webp"
                      alt="Metalized Film Transparent Window Machine manufactured by Mohindra Machine, New Delhi"
                      width="1536"
                      height="1024"
                      title="Metalized Film Transparent Window Machine manufactured by Mohindra Machine, New Delhi"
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
                        data-src="/images/machines/md/metalized-film-transparent-window-machine.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/machines/sm/metalized-film-transparent-window-machine.webp"
                          alt="Metalized Film Transparent Window Machine by Mohindra Machine"
                          loading="lazy"
                          title="Metalized Film Transparent Window Machine by Mohindra Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/metalized-film-transparent-window-machine-1.webp"
                        aria-label="Metalized Film Transparent Window Machine sample 1"
                        title="Metalized Film Transparent Window Machine sample 1"
                      >
                        <img
                          src="/images/industries/sm/metalized-film-transparent-window-machine-1.webp"
                          alt="Metalized Film Transparent Window Machine sample 1 – made on metalized film transparent window machines"
                          loading="lazy"
                          title="Metalized Film Transparent Window Machine sample 1 – made on metalized film transparent window machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb pd-thumb-yt"
                        data-type="yt"
                        data-src="https://i.ytimg.com/vi/zEHUwlcj4PU/hqdefault.jpg"
                        data-yt="zEHUwlcj4PU"
                        data-list=""
                        aria-label="Play video: Metalized Film Transparent Window Machine"
                        title="Metalized Film Transparent Window Machine"
                      >
                        <img
                          src="https://i.ytimg.com/vi/zEHUwlcj4PU/hqdefault.jpg"
                          alt="Metalized Film Transparent Window Machine video"
                          loading="lazy"
                          title="Metalized Film Transparent Window Machine video"
                        />
                        <span className="pd-thumb-play">
                          <i className="fab fa-youtube"></i>
                        </span>
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/banner/md/metalized-film-transparent-window-machines-banner.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/banner/sm/metalized-film-transparent-window-machines-banner.webp"
                          alt="Metalized Film Transparent Window Machine"
                          loading="lazy"
                          title="Metalized Film Transparent Window Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/metalized-film-transparent-window-machine-2.webp"
                        aria-label="Metalized Film Transparent Window Machine sample 2"
                        title="Metalized Film Transparent Window Machine sample 2"
                      >
                        <img
                          src="/images/industries/sm/metalized-film-transparent-window-machine-2.webp"
                          alt="Metalized Film Transparent Window Machine sample 2 – made on metalized film transparent window machines"
                          loading="lazy"
                          title="Metalized Film Transparent Window Machine sample 2 – made on metalized film transparent window machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/metalized-film-transparent-window-machine-3.webp"
                        aria-label="Metalized Film Transparent Window Machine sample 3"
                        title="Metalized Film Transparent Window Machine sample 3"
                      >
                        <img
                          src="/images/industries/sm/metalized-film-transparent-window-machine-3.webp"
                          alt="Metalized Film Transparent Window Machine sample 3 – made on metalized film transparent window machines"
                          loading="lazy"
                          title="Metalized Film Transparent Window Machine sample 3 – made on metalized film transparent window machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/metalized-film-transparent-window-machine-4.webp"
                        aria-label="Metalized Film Transparent Window Machine sample 4"
                        title="Metalized Film Transparent Window Machine sample 4"
                      >
                        <img
                          src="/images/industries/sm/metalized-film-transparent-window-machine-4.webp"
                          alt="Metalized Film Transparent Window Machine sample 4 – made on metalized film transparent window machines"
                          loading="lazy"
                          title="Metalized Film Transparent Window Machine sample 4 – made on metalized film transparent window machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/metalized-film-transparent-window-machine-5.webp"
                        aria-label="Metalized Film Transparent Window Machine sample 5"
                        title="Metalized Film Transparent Window Machine sample 5"
                      >
                        <img
                          src="/images/industries/sm/metalized-film-transparent-window-machine-5.webp"
                          alt="Metalized Film Transparent Window Machine sample 5 – made on metalized film transparent window machines"
                          loading="lazy"
                          title="Metalized Film Transparent Window Machine sample 5 – made on metalized film transparent window machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/metalized-film-transparent-window-machine-6.webp"
                        aria-label="Metalized Film Transparent Window Machine sample 6"
                        title="Metalized Film Transparent Window Machine sample 6"
                      >
                        <img
                          src="/images/industries/sm/metalized-film-transparent-window-machine-6.webp"
                          alt="Metalized Film Transparent Window Machine sample 6 – made on metalized film transparent window machines"
                          loading="lazy"
                          title="Metalized Film Transparent Window Machine sample 6 – made on metalized film transparent window machines"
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
                    'You must have seen namkeen or dry fruit packets with a shiny body and a clear window in front. That window is made on a '
                  }
                  <strong>metalized film transparent window machine</strong>. It removes the metal layer from
                  a chosen area, so the buyer can see the product inside.
                </p>
                <p>
                  {'We make two models, '}
                  <strong>Standard and Registered</strong>
                  {'. In the Registered model, the window lines up with your printed design. Both come in '}
                  <strong>42, 52 and 62 inch</strong>
                  {' sizes, and the washing plant is part of the system.'}
                </p>
                <p>
                  {'A window helps the product sell itself. People like to see the '}
                  <strong>namkeen, sweets or dry fruits</strong>
                  {
                    ' before they buy, and the shiny part of the pack still gives a premium look. Because the window is made in the film itself, there is no need to cut a hole and paste a clear patch on it.'
                  }
                </p>
                <p>
                  {'Before we suggest a model, we ask for your '}
                  <strong>film width, window shape and pack design</strong>
                  {'. If the window has to sit at an exact place in the artwork, the '}
                  <strong>Registered</strong>
                  {
                    ' model is the right one. If it is a plain strip or shape with no print to match, the Standard model will do the work.'
                  }
                </p>
                <p>
                  {'The film can be printed on a '}
                  <a
                    className="pd-link"
                    href="/rotogravure-printing-machines-supplier"
                    title="rotogravure printing machine"
                  >
                    rotogravure printing machine
                  </a>
                  {' and joined to a sealing layer on a '}
                  <a className="pd-link" href="/lamination-machines-supplier" title="lamination machine">
                    lamination machine
                  </a>
                  {' before it becomes a pouch.'}
                </p>
                <div className="pd-btns">
                  <a
                    href="/contact"
                    className="pd-btn pd-btn-gold js-enquiry"
                    data-machine="Metalized Film Transparent Window Machine"
                    title="Enquiry Now"
                  >
                    <i className="fas fa-paper-plane me-2"></i>Enquiry Now
                  </a>
                  <a
                    href={
                      'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Metalized%20Film%20Transparent%20Window%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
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
                        <td>Metalized Film Window Machine</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-th-large"></i>
                        </td>
                        <th scope="row">Machine Models</th>
                        <td>{'Standard & Registered'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-ruler-combined"></i>
                        </td>
                        <th scope="row">Available Machine Sizes</th>
                        <td>{'42, 52 & 62 Inches'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-cogs"></i>
                        </td>
                        <th scope="row">Processing System</th>
                        <td>{'Metalized Film Window & Washing Plant'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-crosshairs"></i>
                        </td>
                        <th scope="row">Registration Option</th>
                        <td>Registered Window Model</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-scroll"></i>
                        </td>
                        <th scope="row">Suitable Material</th>
                        <td>Metalized Film</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-box-open"></i>
                        </td>
                        <th scope="row">Finished Product</th>
                        <td>Transparent Window Film</td>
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
                      <h3>Clear transparent windows on metalized film</h3>
                      <p>See-through windows on metalized packs.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-bullseye"></i>
                      <h3>Window design matched to your pack</h3>
                      <p>Window shape made for your pack design.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-sliders-h"></i>
                      <h3>Accurate registration with printed design</h3>
                      <p>Windows line up with the printed design.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-fire-alt"></i>
                      <h3>Steady web handling</h3>
                      <p>Smooth film handling without creases.</p>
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
                  data-yt="zEHUwlcj4PU"
                  aria-label="Play video: Metalized Film Transparent Window Machine"
                >
                  <img
                    src="https://i.ytimg.com/vi/zEHUwlcj4PU/hqdefault.jpg"
                    alt="Metalized Film Transparent Window Machine video"
                    width="480"
                    height="360"
                    loading="lazy"
                    title="Metalized Film Transparent Window Machine video"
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
                      <b>Metalized Film Transparent Window Machine</b>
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
                    href="/images/industries/metalized-film-transparent-window-machine-1.webp"
                    data-lightbox="pd-samples"
                    data-title="Metalized Film Transparent Window Machine sample 1"
                    className="pd-sample"
                    title="Metalized Film Transparent Window Machine sample 1"
                  >
                    <img
                      src="/images/industries/md/metalized-film-transparent-window-machine-1.webp"
                      alt="Metalized Film Transparent Window Machine sample 1 – made on metalized film transparent window machines"
                      loading="lazy"
                      title="Metalized Film Transparent Window Machine sample 1 – made on metalized film transparent window machines"
                    />
                  </a>
                  <a
                    href="/images/industries/metalized-film-transparent-window-machine-2.webp"
                    data-lightbox="pd-samples"
                    data-title="Metalized Film Transparent Window Machine sample 2"
                    className="pd-sample"
                    title="Metalized Film Transparent Window Machine sample 2"
                  >
                    <img
                      src="/images/industries/md/metalized-film-transparent-window-machine-2.webp"
                      alt="Metalized Film Transparent Window Machine sample 2 – made on metalized film transparent window machines"
                      loading="lazy"
                      title="Metalized Film Transparent Window Machine sample 2 – made on metalized film transparent window machines"
                    />
                  </a>
                  <a
                    href="/images/industries/metalized-film-transparent-window-machine-3.webp"
                    data-lightbox="pd-samples"
                    data-title="Metalized Film Transparent Window Machine sample 3"
                    className="pd-sample"
                    title="Metalized Film Transparent Window Machine sample 3"
                  >
                    <img
                      src="/images/industries/md/metalized-film-transparent-window-machine-3.webp"
                      alt="Metalized Film Transparent Window Machine sample 3 – made on metalized film transparent window machines"
                      loading="lazy"
                      title="Metalized Film Transparent Window Machine sample 3 – made on metalized film transparent window machines"
                    />
                  </a>
                  <a
                    href="/images/industries/metalized-film-transparent-window-machine-4.webp"
                    data-lightbox="pd-samples"
                    data-title="Metalized Film Transparent Window Machine sample 4"
                    className="pd-sample"
                    title="Metalized Film Transparent Window Machine sample 4"
                  >
                    <img
                      src="/images/industries/md/metalized-film-transparent-window-machine-4.webp"
                      alt="Metalized Film Transparent Window Machine sample 4 – made on metalized film transparent window machines"
                      loading="lazy"
                      title="Metalized Film Transparent Window Machine sample 4 – made on metalized film transparent window machines"
                    />
                  </a>
                  <a
                    href="/images/industries/metalized-film-transparent-window-machine-5.webp"
                    data-lightbox="pd-samples"
                    data-title="Metalized Film Transparent Window Machine sample 5"
                    className="pd-sample"
                    title="Metalized Film Transparent Window Machine sample 5"
                  >
                    <img
                      src="/images/industries/md/metalized-film-transparent-window-machine-5.webp"
                      alt="Metalized Film Transparent Window Machine sample 5 – made on metalized film transparent window machines"
                      loading="lazy"
                      title="Metalized Film Transparent Window Machine sample 5 – made on metalized film transparent window machines"
                    />
                  </a>
                  <a
                    href="/images/industries/metalized-film-transparent-window-machine-6.webp"
                    data-lightbox="pd-samples"
                    data-title="Metalized Film Transparent Window Machine sample 6"
                    className="pd-sample"
                    title="Metalized Film Transparent Window Machine sample 6"
                  >
                    <img
                      src="/images/industries/md/metalized-film-transparent-window-machine-6.webp"
                      alt="Metalized Film Transparent Window Machine sample 6 – made on metalized film transparent window machines"
                      loading="lazy"
                      title="Metalized Film Transparent Window Machine sample 6 – made on metalized film transparent window machines"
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
                          What does this machine do?
                        </button>
                      </h3>
                      <div
                        id="pf0"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf0h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'It makes a '}
                          <strong>clear window on metalized film</strong>. The rest of the pack keeps its
                          metallic shine.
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
                          What is the difference between Standard and Registered models?
                        </button>
                      </h3>
                      <div
                        id="pf1"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf1h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'Choose '}
                          <strong>Registered</strong>
                          {' if the window must match a printed design. '}
                          <strong>Standard</strong>
                          {' is for windows that do not need to line up with print.'}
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
                          Which film can I use?
                        </button>
                      </h3>
                      <div
                        id="pf2"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf2h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          <strong>Metalized film</strong>, such as metalized BOPP and metalized PET.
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
                          What sizes do you make?
                        </button>
                      </h3>
                      <div
                        id="pf3"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf3h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          <strong>42, 52 and 62 inches.</strong>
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
