import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Toilet Roll Making Machine Manufacturer in India',
  description:
    'Toilet Roll Making Machine by Mohindra Machine. Free Lifetime AMC and Free Lifetime Machine Maintenance. Call +91 9988440777.',
  keywords:
    'Toilet Roll Making Machine,Toilet Paper Making Machine,Toilet Roll Machine Manufacturer,Automatic Toilet Roll Making Machine,Toilet Paper Roll Machine,Toilet Tissue Rewinding Machine,Toilet Roll Making Machine Price,Toilet Paper Manufacturing Machine,Toilet Paper Roll Machine Manufacturer',
  path: '/toilet-paper-making-machine-supplier',
  image: '/images/machines/toilet-paper-making-machine.webp',
  socialDescription:
    'Toilet Roll Making Machine with Free Lifetime AMC and Free Lifetime Machine Maintenance. Contact +91 9988440777.',
});

export default function ToiletPaperMakingMachineSupplierPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'Toilet Roll Making Machine',
          description:
            'Mohindra Machine manufactures Toilet Tissue Roll Making Machines that convert jumbo tissue paper rolls into finished toilet paper rolls, designed and built in-house in New Delhi. Free Lifetime AMC and Free Lifetime Machine Maintenance for customers.',
          image: [
            'https://www.mahindramachine.com/images/machines/toilet-paper-making-machine.webp',
            'https://www.mahindramachine.com/images/banner/toilet-roll-making-machine-banner.webp',
          ],
          url: 'https://www.mahindramachine.com/toilet-paper-making-machine-supplier',
          category: 'Tissue Paper Converting Machinery',
          countryOfOrigin: { '@type': 'Country', name: 'India' },
          brand: { '@type': 'Brand', name: 'Mohindra Machine' },
          manufacturer: { '@id': 'https://www.mahindramachine.com/#organization' },
          additionalProperty: [
            { '@type': 'PropertyValue', name: 'Machine Type', value: 'Toilet Tissue Roll Making Machine' },
            { '@type': 'PropertyValue', name: 'Raw Material', value: 'Jumbo Tissue Paper Roll' },
            { '@type': 'PropertyValue', name: 'Finished Product', value: 'Toilet Paper Roll' },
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
              name: 'What raw material does this machine use?',
              acceptedAnswer: { '@type': 'Answer', text: 'Jumbo tissue paper rolls.' },
            },
            {
              '@type': 'Question',
              name: 'Can it make kitchen rolls also?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, depending on how the machine is set up. Tell us the roll sizes you want to make.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can I make napkins on this machine?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'No. Napkins are folded, so they need a tissue paper making machine.',
              },
            },
            {
              '@type': 'Question',
              name: 'What is the price of a toilet roll making machine?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'It depends on the width, output and embossing. Send us your roll size and daily target for a quotation.',
              },
            },
          ],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'VideoObject',
          name: 'Toilet Roll Making Machine - Mohindra Machine',
          description: 'Rewinds, perforates and cuts toilet rolls ready for packing in high volume.',
          thumbnailUrl: 'https://i.ytimg.com/vi/7zB23thC1GU/hqdefault.jpg',
          embedUrl: 'https://www.youtube.com/embed/7zB23thC1GU',
          contentUrl: 'https://www.youtube.com/watch?v=7zB23thC1GU',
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
              name: 'Toilet Roll Making Machine',
              item: 'https://www.mahindramachine.com/toilet-paper-making-machine-supplier',
            },
          ],
        }}
      />
      <section className="pd-hero">
        <img
          className="pd-hero-img"
          src="/images/banner/md/toilet-roll-making-machine-banner.webp"
          srcSet="/images/banner/md/toilet-roll-making-machine-banner.webp 900w, /images/banner/toilet-roll-making-machine-banner.webp 1536w"
          sizes="100vw"
          alt="Toilet Roll Making Machine"
          width="1536"
          height="1024"
          fetchPriority="high"
          title="Toilet Roll Making Machine"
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
            <span>Toilet Roll Making Machine</span>
          </nav>
          <h1 className="pd-title">
            <span>Toilet Roll Making Machine</span> <b>Manufacturer in India</b>
          </h1>
          <p className="pd-tag">
            Rewinds, perforates and cuts toilet rolls ready for packing in high volume.
          </p>
          <div className="pd-btns pd-hero-btns">
            <a
              href="/contact"
              className="pd-btn pd-btn-gold js-enquiry"
              data-machine="Toilet Roll Making Machine"
              title="Enquiry Now"
            >
              <i className="fas fa-paper-plane"></i>Enquiry Now
            </a>
            <a
              href={
                'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Toilet%20Roll%20Making%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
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
                    style={{ '--pd-bg': 'url("/images/machines/md/toilet-paper-making-machine.webp")' }}
                  >
                    <img
                      src="/images/machines/md/toilet-paper-making-machine.webp"
                      alt="Toilet Roll Making Machine manufactured by Mohindra Machine, New Delhi"
                      width="1536"
                      height="1024"
                      title="Toilet Roll Making Machine manufactured by Mohindra Machine, New Delhi"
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
                        data-src="/images/machines/md/toilet-paper-making-machine.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/machines/sm/toilet-paper-making-machine.webp"
                          alt="Toilet Roll Making Machine by Mohindra Machine"
                          loading="lazy"
                          title="Toilet Roll Making Machine by Mohindra Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/toilet-roll-making-machine-1.webp"
                        aria-label="Toilet Roll Making Machine sample 1"
                        title="Toilet Roll Making Machine sample 1"
                      >
                        <img
                          src="/images/industries/sm/toilet-roll-making-machine-1.webp"
                          alt="Toilet Roll Making Machine sample 1 – made on toilet roll making machines"
                          loading="lazy"
                          title="Toilet Roll Making Machine sample 1 – made on toilet roll making machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb pd-thumb-yt"
                        data-type="yt"
                        data-src="https://i.ytimg.com/vi/7zB23thC1GU/hqdefault.jpg"
                        data-yt="7zB23thC1GU"
                        data-list=""
                        aria-label="Play video: Toilet Roll Making Machine"
                        title="Toilet Roll Making Machine"
                      >
                        <img
                          src="https://i.ytimg.com/vi/7zB23thC1GU/hqdefault.jpg"
                          alt="Toilet Roll Making Machine video"
                          loading="lazy"
                          title="Toilet Roll Making Machine video"
                        />
                        <span className="pd-thumb-play">
                          <i className="fab fa-youtube"></i>
                        </span>
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/banner/md/toilet-roll-making-machine-banner.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/banner/sm/toilet-roll-making-machine-banner.webp"
                          alt="Toilet Roll Making Machine"
                          loading="lazy"
                          title="Toilet Roll Making Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/toilet-roll-making-machine-2.webp"
                        aria-label="Toilet Roll Making Machine sample 2"
                        title="Toilet Roll Making Machine sample 2"
                      >
                        <img
                          src="/images/industries/sm/toilet-roll-making-machine-2.webp"
                          alt="Toilet Roll Making Machine sample 2 – made on toilet roll making machines"
                          loading="lazy"
                          title="Toilet Roll Making Machine sample 2 – made on toilet roll making machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/toilet-roll-making-machine-3.webp"
                        aria-label="Toilet Roll Making Machine sample 3"
                        title="Toilet Roll Making Machine sample 3"
                      >
                        <img
                          src="/images/industries/sm/toilet-roll-making-machine-3.webp"
                          alt="Toilet Roll Making Machine sample 3 – made on toilet roll making machines"
                          loading="lazy"
                          title="Toilet Roll Making Machine sample 3 – made on toilet roll making machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/toilet-roll-making-machine-4.webp"
                        aria-label="Toilet Roll Making Machine sample 4"
                        title="Toilet Roll Making Machine sample 4"
                      >
                        <img
                          src="/images/industries/sm/toilet-roll-making-machine-4.webp"
                          alt="Toilet Roll Making Machine sample 4 – made on toilet roll making machines"
                          loading="lazy"
                          title="Toilet Roll Making Machine sample 4 – made on toilet roll making machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/toilet-roll-making-machine-5.webp"
                        aria-label="Toilet Roll Making Machine sample 5"
                        title="Toilet Roll Making Machine sample 5"
                      >
                        <img
                          src="/images/industries/sm/toilet-roll-making-machine-5.webp"
                          alt="Toilet Roll Making Machine sample 5 – made on toilet roll making machines"
                          loading="lazy"
                          title="Toilet Roll Making Machine sample 5 – made on toilet roll making machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/toilet-roll-making-machine-6.webp"
                        aria-label="Toilet Roll Making Machine sample 6"
                        title="Toilet Roll Making Machine sample 6"
                      >
                        <img
                          src="/images/industries/sm/toilet-roll-making-machine-6.webp"
                          alt="Toilet Roll Making Machine sample 6 – made on toilet roll making machines"
                          loading="lazy"
                          title="Toilet Roll Making Machine sample 6 – made on toilet roll making machines"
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
                  <strong>toilet roll making machine</strong>
                  {' takes a big jumbo tissue roll and turns it into '}
                  <strong>finished toilet rolls</strong>. It winds the paper to the size you want, adds the
                  perforation so each sheet tears easily, and the rolls are then cut and ready to pack.
                </p>
                <p>
                  {'You can sell these rolls to '}
                  <strong>homes, hotels, hospitals and offices</strong>
                  {'. We set the width and output to your requirement, build the machine in our '}
                  <strong>New Delhi</strong>
                  {
                    ' workshop, and train your operator when we install it. Embossing can be added for a softer roll.'
                  }
                </p>
                <p>
                  {'The quality of a toilet roll is easy to judge. It should be '}
                  <strong>evenly wound, tear cleanly at the perforation</strong>
                  {
                    ' and look neat in the pack. These are the points we check when we run the machine before it leaves our workshop.'
                  }
                </p>
                <p>
                  {'Before we give you a price, we will ask about the '}
                  <strong>roll diameter, sheet length and number of rolls</strong>
                  {
                    ' you want to make in a day. If you are new to this line, tell us your space and budget too. We will explain what the machine needs, from raw material to packing, so that you can plan your costs.'
                  }
                </p>
                <p>
                  {'Planning a full tissue unit? You can run it along with our '}
                  <a
                    className="pd-link"
                    href="/tissue-paper-making-machine-supplier"
                    title="tissue paper making machine"
                  >
                    tissue paper making machine
                  </a>
                  {' for napkins. Both use tissue paper as raw material and sell to the same customers.'}
                </p>
                <div className="pd-btns">
                  <a
                    href="/contact"
                    className="pd-btn pd-btn-gold js-enquiry"
                    data-machine="Toilet Roll Making Machine"
                    title="Enquiry Now"
                  >
                    <i className="fas fa-paper-plane me-2"></i>Enquiry Now
                  </a>
                  <a
                    href={
                      'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Toilet%20Roll%20Making%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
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
                        <td>Toilet Tissue Roll Making Machine</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-scroll"></i>
                        </td>
                        <th scope="row">Raw Material</th>
                        <td>Jumbo Tissue Paper Roll</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-box-open"></i>
                        </td>
                        <th scope="row">Finished Product</th>
                        <td>Toilet Paper Roll</td>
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
                      <h3>Rewinding with clean perforation</h3>
                      <p>Rewinds rolls with even perforation.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-bullseye"></i>
                      <h3>Cutting into finished rolls</h3>
                      <p>Logs cut into finished rolls.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-sliders-h"></i>
                      <h3>Embossing options</h3>
                      <p>Embossing for softer, premium rolls.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-fire-alt"></i>
                      <h3>Steady high-volume production</h3>
                      <p>Made for steady high-volume runs.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-tools"></i>
                      <h3>Built to your roll size</h3>
                      <p>Configured for your roll size.</p>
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
                  data-yt="7zB23thC1GU"
                  aria-label="Play video: Toilet Roll Making Machine"
                >
                  <img
                    src="https://i.ytimg.com/vi/7zB23thC1GU/hqdefault.jpg"
                    alt="Toilet Roll Making Machine video"
                    width="480"
                    height="360"
                    loading="lazy"
                    title="Toilet Roll Making Machine video"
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
                      <b>Toilet Roll Making Machine</b>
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
                    href="/images/industries/toilet-roll-making-machine-1.webp"
                    data-lightbox="pd-samples"
                    data-title="Toilet Roll Making Machine sample 1"
                    className="pd-sample"
                    title="Toilet Roll Making Machine sample 1"
                  >
                    <img
                      src="/images/industries/md/toilet-roll-making-machine-1.webp"
                      alt="Toilet Roll Making Machine sample 1 – made on toilet roll making machines"
                      loading="lazy"
                      title="Toilet Roll Making Machine sample 1 – made on toilet roll making machines"
                    />
                  </a>
                  <a
                    href="/images/industries/toilet-roll-making-machine-2.webp"
                    data-lightbox="pd-samples"
                    data-title="Toilet Roll Making Machine sample 2"
                    className="pd-sample"
                    title="Toilet Roll Making Machine sample 2"
                  >
                    <img
                      src="/images/industries/md/toilet-roll-making-machine-2.webp"
                      alt="Toilet Roll Making Machine sample 2 – made on toilet roll making machines"
                      loading="lazy"
                      title="Toilet Roll Making Machine sample 2 – made on toilet roll making machines"
                    />
                  </a>
                  <a
                    href="/images/industries/toilet-roll-making-machine-3.webp"
                    data-lightbox="pd-samples"
                    data-title="Toilet Roll Making Machine sample 3"
                    className="pd-sample"
                    title="Toilet Roll Making Machine sample 3"
                  >
                    <img
                      src="/images/industries/md/toilet-roll-making-machine-3.webp"
                      alt="Toilet Roll Making Machine sample 3 – made on toilet roll making machines"
                      loading="lazy"
                      title="Toilet Roll Making Machine sample 3 – made on toilet roll making machines"
                    />
                  </a>
                  <a
                    href="/images/industries/toilet-roll-making-machine-4.webp"
                    data-lightbox="pd-samples"
                    data-title="Toilet Roll Making Machine sample 4"
                    className="pd-sample"
                    title="Toilet Roll Making Machine sample 4"
                  >
                    <img
                      src="/images/industries/md/toilet-roll-making-machine-4.webp"
                      alt="Toilet Roll Making Machine sample 4 – made on toilet roll making machines"
                      loading="lazy"
                      title="Toilet Roll Making Machine sample 4 – made on toilet roll making machines"
                    />
                  </a>
                  <a
                    href="/images/industries/toilet-roll-making-machine-5.webp"
                    data-lightbox="pd-samples"
                    data-title="Toilet Roll Making Machine sample 5"
                    className="pd-sample"
                    title="Toilet Roll Making Machine sample 5"
                  >
                    <img
                      src="/images/industries/md/toilet-roll-making-machine-5.webp"
                      alt="Toilet Roll Making Machine sample 5 – made on toilet roll making machines"
                      loading="lazy"
                      title="Toilet Roll Making Machine sample 5 – made on toilet roll making machines"
                    />
                  </a>
                  <a
                    href="/images/industries/toilet-roll-making-machine-6.webp"
                    data-lightbox="pd-samples"
                    data-title="Toilet Roll Making Machine sample 6"
                    className="pd-sample"
                    title="Toilet Roll Making Machine sample 6"
                  >
                    <img
                      src="/images/industries/md/toilet-roll-making-machine-6.webp"
                      alt="Toilet Roll Making Machine sample 6 – made on toilet roll making machines"
                      loading="lazy"
                      title="Toilet Roll Making Machine sample 6 – made on toilet roll making machines"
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
                          What raw material does this machine use?
                        </button>
                      </h3>
                      <div
                        id="pf0"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf0h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          <strong>Jumbo tissue paper rolls.</strong>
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
                          Can it make kitchen rolls also?
                        </button>
                      </h3>
                      <div
                        id="pf1"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf1h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'Yes, depending on how the machine is set up. Tell us the '}
                          <strong>roll sizes</strong>
                          {' you want to make.'}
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
                          Can I make napkins on this machine?
                        </button>
                      </h3>
                      <div
                        id="pf2"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf2h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'No. Napkins are folded, so they need a '}
                          <a
                            className="pd-link"
                            href="/tissue-paper-making-machine-supplier"
                            title="tissue paper making machine"
                          >
                            tissue paper making machine
                          </a>
                          .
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
                          What is the price of a toilet roll making machine?
                        </button>
                      </h3>
                      <div
                        id="pf3"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf3h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'It depends on the width, output and embossing. Send us your '}
                          <strong>roll size and daily target</strong>
                          {' for a quotation.'}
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
