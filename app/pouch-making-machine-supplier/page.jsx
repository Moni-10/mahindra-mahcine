import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Pouch Making Machine for Flexible Packaging | Coming Soon',
  description:
    'Pouch making machinery for flexible packaging applications is coming soon. Contact our team for upcoming machine models, specifications and availability.',
  keywords:
    'Pouch Making Machine,Automatic Pouch Making Machine,Flexible Packaging Pouch Making Machine,Plastic Pouch Making Machine,Industrial Pouch Making Machine,Pouch Manufacturing Machine,Pouch Making Machine Manufacturer,Pouch Manufacturing Machinery',
  path: '/pouch-making-machine-supplier',
  image: '/images/machines/pouch-making-machine.webp',
  socialDescription:
    'Pouch Making Machine by Mohindra Machine is coming soon. Register your interest: +91 9988440777.',
});

export default function PouchMakingMachineSupplierPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'Pouch Making Machine',
          description:
            'Mohindra Machine is developing a Pouch Making Machine for three side seal, centre seal and stand-up pouches from laminated film. Models and specifications will be announced soon.',
          image: [
            'https://www.mahindramachine.com/images/machines/pouch-making-machine.webp',
            'https://www.mahindramachine.com/images/banner/pouch-making-machine-banner.webp',
          ],
          url: 'https://www.mahindramachine.com/pouch-making-machine-supplier',
          category: 'Packaging Machinery',
          countryOfOrigin: { '@type': 'Country', name: 'India' },
          brand: { '@type': 'Brand', name: 'Mohindra Machine' },
          manufacturer: { '@id': 'https://www.mahindramachine.com/#organization' },
          additionalProperty: [
            { '@type': 'PropertyValue', name: 'Machine Name', value: 'Pouch Making Machine' },
            { '@type': 'PropertyValue', name: 'Product Status', value: 'Coming Soon' },
            { '@type': 'PropertyValue', name: 'Technical Specifications', value: 'To Be Announced' },
            { '@type': 'PropertyValue', name: 'Machine Models', value: 'To Be Announced' },
            { '@type': 'PropertyValue', name: 'Production Capacity', value: 'To Be Announced' },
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
              name: 'When will this machine be available?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'We have not announced a date yet. Send us an enquiry and we will inform you when it is ready.',
              },
            },
            {
              '@type': 'Question',
              name: 'Which pouches will it make?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Three side seal, centre seal and stand-up pouches from laminated film.',
              },
            },
            {
              '@type': 'Question',
              name: 'Which other machines do I need for a pouch unit?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Usually a printing machine, a lamination machine and a slitting machine.',
              },
            },
          ],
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
              name: 'Pouch Making Machine',
              item: 'https://www.mahindramachine.com/pouch-making-machine-supplier',
            },
          ],
        }}
      />
      <section className="pd-hero">
        <img
          className="pd-hero-img"
          src="/images/banner/md/pouch-making-machine-banner.webp"
          srcSet="/images/banner/md/pouch-making-machine-banner.webp 900w, /images/banner/pouch-making-machine-banner.webp 1536w"
          sizes="100vw"
          alt="Pouch Making Machine"
          width="1536"
          height="1024"
          fetchPriority="high"
          title="Pouch Making Machine"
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
            <span>Pouch Making Machine</span>
          </nav>
          <h1 className="pd-title">
            <span>Pouch Making Machine</span> <b>Coming Soon</b>
          </h1>
          <p className="pd-tag">
            Three-side seal, centre seal and stand-up pouches from laminated film with strong seals.
          </p>
          <div className="pd-btns pd-hero-btns">
            <a
              href="/contact"
              className="pd-btn pd-btn-gold js-enquiry"
              data-machine="Pouch Making Machine"
              title="Register Interest"
            >
              <i className="fas fa-paper-plane"></i>Register Interest
            </a>
            <a
              href={
                'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Pouch%20Making%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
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
                <div className="pd-gallery" data-count="8">
                  <div
                    className="pd-main"
                    style={{ '--pd-bg': 'url("/images/machines/md/pouch-making-machine.webp")' }}
                  >
                    <img
                      src="/images/machines/md/pouch-making-machine.webp"
                      alt="Pouch Making Machine manufactured by Mohindra Machine, New Delhi"
                      width="1536"
                      height="1024"
                      title="Pouch Making Machine manufactured by Mohindra Machine, New Delhi"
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
                        data-src="/images/machines/md/pouch-making-machine.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/machines/sm/pouch-making-machine.webp"
                          alt="Pouch Making Machine by Mohindra Machine"
                          loading="lazy"
                          title="Pouch Making Machine by Mohindra Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/pouch-making-machine-coming-soon-products-1.webp"
                        aria-label="Pouch Making Machine sample 1"
                        title="Pouch Making Machine sample 1"
                      >
                        <img
                          src="/images/industries/sm/pouch-making-machine-coming-soon-products-1.webp"
                          alt="Pouch Making Machine sample 1 – made on pouch making machines"
                          loading="lazy"
                          title="Pouch Making Machine sample 1 – made on pouch making machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/banner/md/pouch-making-machine-banner.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/banner/sm/pouch-making-machine-banner.webp"
                          alt="Pouch Making Machine"
                          loading="lazy"
                          title="Pouch Making Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/pouch-making-machine-coming-soon-products-2.webp"
                        aria-label="Pouch Making Machine sample 2"
                        title="Pouch Making Machine sample 2"
                      >
                        <img
                          src="/images/industries/sm/pouch-making-machine-coming-soon-products-2.webp"
                          alt="Pouch Making Machine sample 2 – made on pouch making machines"
                          loading="lazy"
                          title="Pouch Making Machine sample 2 – made on pouch making machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/pouch-making-machine-coming-soon-products-3.webp"
                        aria-label="Pouch Making Machine sample 3"
                        title="Pouch Making Machine sample 3"
                      >
                        <img
                          src="/images/industries/sm/pouch-making-machine-coming-soon-products-3.webp"
                          alt="Pouch Making Machine sample 3 – made on pouch making machines"
                          loading="lazy"
                          title="Pouch Making Machine sample 3 – made on pouch making machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/pouch-making-machine-coming-soon-products-4.webp"
                        aria-label="Pouch Making Machine sample 4"
                        title="Pouch Making Machine sample 4"
                      >
                        <img
                          src="/images/industries/sm/pouch-making-machine-coming-soon-products-4.webp"
                          alt="Pouch Making Machine sample 4 – made on pouch making machines"
                          loading="lazy"
                          title="Pouch Making Machine sample 4 – made on pouch making machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/pouch-making-machine-coming-soon-products-5.webp"
                        aria-label="Pouch Making Machine sample 5"
                        title="Pouch Making Machine sample 5"
                      >
                        <img
                          src="/images/industries/sm/pouch-making-machine-coming-soon-products-5.webp"
                          alt="Pouch Making Machine sample 5 – made on pouch making machines"
                          loading="lazy"
                          title="Pouch Making Machine sample 5 – made on pouch making machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/pouch-making-machine-coming-soon-products-6.webp"
                        aria-label="Pouch Making Machine sample 6"
                        title="Pouch Making Machine sample 6"
                      >
                        <img
                          src="/images/industries/sm/pouch-making-machine-coming-soon-products-6.webp"
                          alt="Pouch Making Machine sample 6 – made on pouch making machines"
                          loading="lazy"
                          title="Pouch Making Machine sample 6 – made on pouch making machines"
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
                  {'We are working on a new '}
                  <strong>pouch making machine</strong>
                  {', and it is '}
                  <strong>coming soon</strong>
                  {'. It is planned for '}
                  <strong>three side seal, centre seal and stand-up pouches</strong>
                  {' made from laminated film, the kind used for snacks, spices and tea.'}
                </p>
                <p>
                  {
                    'The models and technical details will be shared here once they are final. If you are interested, '
                  }
                  <strong>register your enquiry</strong>
                  {' now with your pouch type and size. Our team will contact you when the machine is ready.'}
                </p>
                <p>
                  {'Each pouch type has its own use. A '}
                  <strong>three side seal</strong>
                  {' pouch is flat and suits small packs of masala or samples. A '}
                  <strong>centre seal</strong>
                  {' pouch looks like a pillow and is common for chips and namkeen. A '}
                  <strong>stand-up pouch</strong>
                  {' stands on the shelf and is often used for dry fruits, tea and coffee.'}
                </p>
                <p>
                  {'Your enquiry also helps us. When you tell us the '}
                  <strong>pouch size, film and daily quantity</strong>
                  {
                    ' you need, our team understands what buyers are looking for. You can ask us about our other machines at the same time.'
                  }
                </p>
                <p>
                  {
                    'Setting up a pouch unit takes more than one machine. You can start planning the earlier steps today with our '
                  }
                  <a
                    className="pd-link"
                    href="/rotogravure-printing-machines-supplier"
                    title="rotogravure printing machine"
                  >
                    rotogravure printing machine
                  </a>
                  {', '}
                  <a className="pd-link" href="/lamination-machines-supplier" title="lamination machine">
                    lamination machine
                  </a>
                  {' and '}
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
                    data-machine="Pouch Making Machine"
                    title="Register Interest"
                  >
                    <i className="fas fa-paper-plane me-2"></i>Register Interest
                  </a>
                  <a
                    href={
                      'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Pouch%20Making%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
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
                        <th scope="row">Machine Name</th>
                        <td>Pouch Making Machine</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-clock"></i>
                        </td>
                        <th scope="row">Product Status</th>
                        <td>Coming Soon</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-file-alt"></i>
                        </td>
                        <th scope="row">Technical Specifications</th>
                        <td>To Be Announced</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-th-large"></i>
                        </td>
                        <th scope="row">Machine Models</th>
                        <td>To Be Announced</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-tachometer-alt"></i>
                        </td>
                        <th scope="row">Production Capacity</th>
                        <td>To Be Announced</td>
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
                  <div className="pd-feats" style={{ '--n': '4' }}>
                    <div className="pd-feat">
                      <i className="fas fa-cogs"></i>
                      <h3>Three-side seal pouches</h3>
                      <p>Flat pouches sealed on three sides.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-bullseye"></i>
                      <h3>Centre seal pouches</h3>
                      <p>Pillow-style pouches with a back seal.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-sliders-h"></i>
                      <h3>Stand-up pouches</h3>
                      <p>Pouches that stand on the shelf.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-fire-alt"></i>
                      <h3>Strong, clean seals</h3>
                      <p>Leak-free seals for food and FMCG packing.</p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
          <div className="pd-row pd-duo">
            <section className="pd-card pd-card-pad" aria-labelledby="pd-smp">
              <h2 className="pd-h" id="pd-smp">
                Sample Images
              </h2>
              <div className="pd-samples-box">
                <div className="pd-samples owl-carousel">
                  <a
                    href="/images/industries/pouch-making-machine-coming-soon-products-1.webp"
                    data-lightbox="pd-samples"
                    data-title="Pouch Making Machine sample 1"
                    className="pd-sample"
                    title="Pouch Making Machine sample 1"
                  >
                    <img
                      src="/images/industries/md/pouch-making-machine-coming-soon-products-1.webp"
                      alt="Pouch Making Machine sample 1 – made on pouch making machines"
                      loading="lazy"
                      title="Pouch Making Machine sample 1 – made on pouch making machines"
                    />
                  </a>
                  <a
                    href="/images/industries/pouch-making-machine-coming-soon-products-2.webp"
                    data-lightbox="pd-samples"
                    data-title="Pouch Making Machine sample 2"
                    className="pd-sample"
                    title="Pouch Making Machine sample 2"
                  >
                    <img
                      src="/images/industries/md/pouch-making-machine-coming-soon-products-2.webp"
                      alt="Pouch Making Machine sample 2 – made on pouch making machines"
                      loading="lazy"
                      title="Pouch Making Machine sample 2 – made on pouch making machines"
                    />
                  </a>
                  <a
                    href="/images/industries/pouch-making-machine-coming-soon-products-3.webp"
                    data-lightbox="pd-samples"
                    data-title="Pouch Making Machine sample 3"
                    className="pd-sample"
                    title="Pouch Making Machine sample 3"
                  >
                    <img
                      src="/images/industries/md/pouch-making-machine-coming-soon-products-3.webp"
                      alt="Pouch Making Machine sample 3 – made on pouch making machines"
                      loading="lazy"
                      title="Pouch Making Machine sample 3 – made on pouch making machines"
                    />
                  </a>
                  <a
                    href="/images/industries/pouch-making-machine-coming-soon-products-4.webp"
                    data-lightbox="pd-samples"
                    data-title="Pouch Making Machine sample 4"
                    className="pd-sample"
                    title="Pouch Making Machine sample 4"
                  >
                    <img
                      src="/images/industries/md/pouch-making-machine-coming-soon-products-4.webp"
                      alt="Pouch Making Machine sample 4 – made on pouch making machines"
                      loading="lazy"
                      title="Pouch Making Machine sample 4 – made on pouch making machines"
                    />
                  </a>
                  <a
                    href="/images/industries/pouch-making-machine-coming-soon-products-5.webp"
                    data-lightbox="pd-samples"
                    data-title="Pouch Making Machine sample 5"
                    className="pd-sample"
                    title="Pouch Making Machine sample 5"
                  >
                    <img
                      src="/images/industries/md/pouch-making-machine-coming-soon-products-5.webp"
                      alt="Pouch Making Machine sample 5 – made on pouch making machines"
                      loading="lazy"
                      title="Pouch Making Machine sample 5 – made on pouch making machines"
                    />
                  </a>
                  <a
                    href="/images/industries/pouch-making-machine-coming-soon-products-6.webp"
                    data-lightbox="pd-samples"
                    data-title="Pouch Making Machine sample 6"
                    className="pd-sample"
                    title="Pouch Making Machine sample 6"
                  >
                    <img
                      src="/images/industries/md/pouch-making-machine-coming-soon-products-6.webp"
                      alt="Pouch Making Machine sample 6 – made on pouch making machines"
                      loading="lazy"
                      title="Pouch Making Machine sample 6 – made on pouch making machines"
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
                          When will this machine be available?
                        </button>
                      </h3>
                      <div
                        id="pf0"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf0h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'We have not announced a date yet. '}
                          <strong>Send us an enquiry</strong>
                          {' and we will inform you when it is ready.'}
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
                          Which pouches will it make?
                        </button>
                      </h3>
                      <div
                        id="pf1"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf1h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          <strong>Three side seal, centre seal and stand-up pouches</strong>
                          {' from laminated film.'}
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
                          Which other machines do I need for a pouch unit?
                        </button>
                      </h3>
                      <div
                        id="pf2"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf2h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'Usually a '}
                          <a
                            className="pd-link"
                            href="/rotogravure-printing-machines-supplier"
                            title="printing machine"
                          >
                            printing machine
                          </a>
                          {', a '}
                          <a
                            className="pd-link"
                            href="/lamination-machines-supplier"
                            title="lamination machine"
                          >
                            lamination machine
                          </a>
                          {' and a '}
                          <a
                            className="pd-link"
                            href="/slitting-and-rewinding-machines-supplier"
                            title="slitting machine"
                          >
                            slitting machine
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
