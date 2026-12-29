import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Paper Bag Making Machine Manufacturer in India',
  description:
    'Paper Bag Making Machine by Mohindra Machine. Free Lifetime AMC and Free Lifetime Machine Maintenance. Call +91 9988440777.',
  keywords:
    'Paper Bag Making Machine,Automatic Paper Bag Making Machine,Paper Bag Machine Manufacturer,Kraft Paper Bag Making Machine,V Bottom Paper Bag Making Machine,Paper Carry Bag Machine,Paper Bag Making Machine Price,Paper Bag Machine Manufacturer in India,Shopping Bag Making Machine,Commercial Paper Bag Making Machine',
  path: '/paper-bag-making-machines-supplier',
  image: '/images/machines/paper-bag-making-machines.webp',
  socialDescription:
    'Automatic Paper Bag Making Machine with Free Lifetime AMC and Free Lifetime Machine Maintenance. Contact +91 9988440777.',
});

export default function PaperBagMakingMachinesSupplierPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'Paper Bag Making Machine',
          description:
            'Mohindra Machine manufactures Paper Bag Making Machines in 14, 24 and 36 inch models for 35–150 GSM paper, making side and bottom gusset bags at up to 500 bags per minute, with a 3 servo gearless option. Free Lifetime AMC and Free Lifetime Machine Maintenance for customers.',
          image: [
            'https://www.mahindramachine.com/images/machines/paper-bag-making-machines.webp',
            'https://www.mahindramachine.com/images/banner/paper-bag-making-machines-banner.webp',
          ],
          url: 'https://www.mahindramachine.com/paper-bag-making-machines-supplier',
          category: 'Paper Bag Making Machinery',
          countryOfOrigin: { '@type': 'Country', name: 'India' },
          brand: { '@type': 'Brand', name: 'Mohindra Machine' },
          manufacturer: { '@id': 'https://www.mahindramachine.com/#organization' },
          additionalProperty: [
            { '@type': 'PropertyValue', name: 'Machine Size (Baby Model)', value: '14 Inches' },
            { '@type': 'PropertyValue', name: 'Machine Size (Medium Model)', value: '24 Inches' },
            { '@type': 'PropertyValue', name: 'Machine Size (Standard Model)', value: '36 Inches' },
            { '@type': 'PropertyValue', name: 'Bag Width (Baby Model)', value: '5 – 18 cm' },
            { '@type': 'PropertyValue', name: 'Bag Width (Medium Model)', value: '10 – 30 cm' },
            { '@type': 'PropertyValue', name: 'Bag Width (Standard Model)', value: '10 – 45 cm' },
            { '@type': 'PropertyValue', name: 'Bag Length (Baby Model)', value: '10 – 28 cm' },
            { '@type': 'PropertyValue', name: 'Bag Length (Medium Model)', value: '18 – 45 cm' },
            { '@type': 'PropertyValue', name: 'Bag Length (Standard Model)', value: '18 – 60 cm' },
            { '@type': 'PropertyValue', name: 'Bag Width (Inches) (Baby Model)', value: '2 – 7' },
            { '@type': 'PropertyValue', name: 'Bag Width (Inches) (Medium Model)', value: '4 – 12' },
            { '@type': 'PropertyValue', name: 'Bag Width (Inches) (Standard Model)', value: '4 – 18' },
            { '@type': 'PropertyValue', name: 'Bag Length (Inches) (Baby Model)', value: '4 – 11' },
            { '@type': 'PropertyValue', name: 'Bag Length (Inches) (Medium Model)', value: '7 – 18' },
            { '@type': 'PropertyValue', name: 'Bag Length (Inches) (Standard Model)', value: '7 – 24' },
            { '@type': 'PropertyValue', name: 'Paper GSM (Baby Model)', value: '35 – 100 GSM' },
            { '@type': 'PropertyValue', name: 'Paper GSM (Medium Model)', value: '35 – 150 GSM' },
            { '@type': 'PropertyValue', name: 'Paper GSM (Standard Model)', value: '35 – 150 GSM' },
            { '@type': 'PropertyValue', name: 'Maximum Paper Roll Width (Baby Model)', value: '35 cm' },
            { '@type': 'PropertyValue', name: 'Maximum Paper Roll Width (Medium Model)', value: '60 cm' },
            { '@type': 'PropertyValue', name: 'Maximum Paper Roll Width (Standard Model)', value: '94 cm' },
            { '@type': 'PropertyValue', name: 'Production Speed (Baby Model)', value: '200 – 500 Bags/Min' },
            {
              '@type': 'PropertyValue',
              name: 'Production Speed (Medium Model)',
              value: '200 – 350 Bags/Min',
            },
            {
              '@type': 'PropertyValue',
              name: 'Production Speed (Standard Model)',
              value: '100 – 200 Bags/Min',
            },
            { '@type': 'PropertyValue', name: 'Gusset Type (Baby Model)', value: 'Side / Bottom' },
            { '@type': 'PropertyValue', name: 'Gusset Type (Medium Model)', value: 'Side / Bottom' },
            { '@type': 'PropertyValue', name: 'Gusset Type (Standard Model)', value: 'Side / Bottom' },
            { '@type': 'PropertyValue', name: 'Drive Motor (Without Printing) (Baby Model)', value: '2 HP' },
            {
              '@type': 'PropertyValue',
              name: 'Drive Motor (Without Printing) (Medium Model)',
              value: '3 HP',
            },
            {
              '@type': 'PropertyValue',
              name: 'Drive Motor (Without Printing) (Standard Model)',
              value: '3 HP',
            },
            {
              '@type': 'PropertyValue',
              name: 'Floor Area (Without Printing) (Baby Model)',
              value: '6 × 10 Feet',
            },
            {
              '@type': 'PropertyValue',
              name: 'Floor Area (Without Printing) (Medium Model)',
              value: '6 × 12 Feet',
            },
            {
              '@type': 'PropertyValue',
              name: 'Floor Area (Without Printing) (Standard Model)',
              value: '9 × 17 Feet',
            },
            { '@type': 'PropertyValue', name: 'Gearless System (Baby Model)', value: '3 Servo Option' },
            { '@type': 'PropertyValue', name: 'Gearless System (Medium Model)', value: '3 Servo Option' },
            { '@type': 'PropertyValue', name: 'Gearless System (Standard Model)', value: '3 Servo Option' },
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
              name: 'How many bags can it make in one minute?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Baby: 200 to 500. Medium: 200 to 350. Standard: 100 to 200. The actual output depends on paper quality, GSM, BF and bag size.',
              },
            },
            {
              '@type': 'Question',
              name: 'Which model is right for my business?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'For medicine and small bakery bags, the Baby model is enough. For grocery and shopping bags, look at the Medium or Standard model. Send us your bag size if you are not sure.',
              },
            },
            {
              '@type': 'Question',
              name: 'How much space do I need?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Without printing, the Baby model needs 6 × 10 feet, Medium needs 6 × 12 feet and Standard needs 9 × 17 feet.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can I print on the bags?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, with a 2 or 4 colour flexo printing attachment.',
              },
            },
            {
              '@type': 'Question',
              name: 'What is the price of a paper bag making machine?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'The price depends on the model and whether you want printing. Send us your bag size and daily quantity for a quotation.',
              },
            },
          ],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'VideoObject',
          name: 'Paper Bag Making Machine - Mohindra Machine',
          description: 'Automatic paper bag making with flat or V bottom for retail, food and shopping bags.',
          thumbnailUrl: 'https://i.ytimg.com/vi/9IXPpyCNEjs/hqdefault.jpg',
          embedUrl: 'https://www.youtube.com/embed/9IXPpyCNEjs',
          contentUrl: 'https://www.youtube.com/watch?v=9IXPpyCNEjs',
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
              name: 'Paper Bag Making Machine',
              item: 'https://www.mahindramachine.com/paper-bag-making-machines-supplier',
            },
          ],
        }}
      />
      <section className="pd-hero">
        <img
          className="pd-hero-img"
          src="/images/banner/md/paper-bag-making-machines-banner.webp"
          srcSet="/images/banner/md/paper-bag-making-machines-banner.webp 900w, /images/banner/paper-bag-making-machines-banner.webp 1536w"
          sizes="100vw"
          alt="Paper Bag Making Machine"
          width="1536"
          height="1024"
          fetchPriority="high"
          title="Paper Bag Making Machine"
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
            <span>Paper Bag Making Machine</span>
          </nav>
          <h1 className="pd-title">
            <span>Paper Bag Making Machine</span> <b>Manufacturer in India</b>
          </h1>
          <p className="pd-tag">
            Automatic paper bag making with flat or V bottom for retail, food and shopping bags.
          </p>
          <div className="pd-btns pd-hero-btns">
            <a
              href="/contact"
              className="pd-btn pd-btn-gold js-enquiry"
              data-machine="Paper Bag Making Machine"
              title="Enquiry Now"
            >
              <i className="fas fa-paper-plane"></i>Enquiry Now
            </a>
            <a
              href={
                'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Paper%20Bag%20Making%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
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
                    style={{ '--pd-bg': 'url("/images/machines/md/paper-bag-making-machines.webp")' }}
                  >
                    <img
                      src="/images/machines/md/paper-bag-making-machines.webp"
                      alt="Paper Bag Making Machine manufactured by Mohindra Machine, New Delhi"
                      width="1536"
                      height="1024"
                      title="Paper Bag Making Machine manufactured by Mohindra Machine, New Delhi"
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
                        data-src="/images/machines/md/paper-bag-making-machines.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/machines/sm/paper-bag-making-machines.webp"
                          alt="Paper Bag Making Machine by Mohindra Machine"
                          loading="lazy"
                          title="Paper Bag Making Machine by Mohindra Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/paper-bag-making-machine-1.webp"
                        aria-label="Paper Bag Making Machine sample 1"
                        title="Paper Bag Making Machine sample 1"
                      >
                        <img
                          src="/images/industries/sm/paper-bag-making-machine-1.webp"
                          alt="Paper Bag Making Machine sample 1 – made on paper bag making machines"
                          loading="lazy"
                          title="Paper Bag Making Machine sample 1 – made on paper bag making machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb pd-thumb-yt"
                        data-type="yt"
                        data-src="https://i.ytimg.com/vi/9IXPpyCNEjs/hqdefault.jpg"
                        data-yt="9IXPpyCNEjs"
                        data-list=""
                        aria-label="Play video: Paper Bag Making Machine"
                        title="Paper Bag Making Machine"
                      >
                        <img
                          src="https://i.ytimg.com/vi/9IXPpyCNEjs/hqdefault.jpg"
                          alt="Paper Bag Making Machine video"
                          loading="lazy"
                          title="Paper Bag Making Machine video"
                        />
                        <span className="pd-thumb-play">
                          <i className="fab fa-youtube"></i>
                        </span>
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/banner/md/paper-bag-making-machines-banner.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/banner/sm/paper-bag-making-machines-banner.webp"
                          alt="Paper Bag Making Machine"
                          loading="lazy"
                          title="Paper Bag Making Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/paper-bag-making-machine-2.webp"
                        aria-label="Paper Bag Making Machine sample 2"
                        title="Paper Bag Making Machine sample 2"
                      >
                        <img
                          src="/images/industries/sm/paper-bag-making-machine-2.webp"
                          alt="Paper Bag Making Machine sample 2 – made on paper bag making machines"
                          loading="lazy"
                          title="Paper Bag Making Machine sample 2 – made on paper bag making machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/paper-bag-making-machine-3.webp"
                        aria-label="Paper Bag Making Machine sample 3"
                        title="Paper Bag Making Machine sample 3"
                      >
                        <img
                          src="/images/industries/sm/paper-bag-making-machine-3.webp"
                          alt="Paper Bag Making Machine sample 3 – made on paper bag making machines"
                          loading="lazy"
                          title="Paper Bag Making Machine sample 3 – made on paper bag making machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/paper-bag-making-machine-4.webp"
                        aria-label="Paper Bag Making Machine sample 4"
                        title="Paper Bag Making Machine sample 4"
                      >
                        <img
                          src="/images/industries/sm/paper-bag-making-machine-4.webp"
                          alt="Paper Bag Making Machine sample 4 – made on paper bag making machines"
                          loading="lazy"
                          title="Paper Bag Making Machine sample 4 – made on paper bag making machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/paper-bag-making-machine-5.webp"
                        aria-label="Paper Bag Making Machine sample 5"
                        title="Paper Bag Making Machine sample 5"
                      >
                        <img
                          src="/images/industries/sm/paper-bag-making-machine-5.webp"
                          alt="Paper Bag Making Machine sample 5 – made on paper bag making machines"
                          loading="lazy"
                          title="Paper Bag Making Machine sample 5 – made on paper bag making machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/paper-bag-making-machine-6.webp"
                        aria-label="Paper Bag Making Machine sample 6"
                        title="Paper Bag Making Machine sample 6"
                      >
                        <img
                          src="/images/industries/sm/paper-bag-making-machine-6.webp"
                          alt="Paper Bag Making Machine sample 6 – made on paper bag making machines"
                          loading="lazy"
                          title="Paper Bag Making Machine sample 6 – made on paper bag making machines"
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
                    'Shops, bakeries and food outlets are moving from plastic to paper, and they need bags in bulk. Our '
                  }
                  <strong>paper bag making machine</strong>
                  {' takes a paper roll, forms the tube, pastes the bottom and cuts the bag '}
                  <strong>automatically</strong>.
                </p>
                <p>
                  {'There are three models. The '}
                  <strong>Baby</strong>
                  {
                    ' model makes small bags from 5 to 18 cm wide and runs at 200 to 500 bags per minute. The '
                  }
                  <strong>Medium</strong>
                  {' model makes bags up to 30 cm wide, and the '}
                  <strong>Standard</strong>
                  {' model goes up to 45 cm. They run on '}
                  <strong>35 to 150 GSM paper</strong>
                  {' (up to 100 GSM on the Baby model).'}
                </p>
                <p>
                  {'The same machine can serve many kinds of buyers, such as '}
                  <strong>grocery stores, sweet shops, bakeries, medical stores and takeaway counters</strong>
                  {'. You can make bags with a '}
                  <strong>side or bottom gusset</strong>, using kraft paper, white paper or a printed paper
                  roll.
                </p>
                <p>
                  {'Running cost matters in this business. Without printing, the Baby model needs only a '}
                  <strong>2 HP motor</strong>
                  {', and the Medium and Standard models need '}
                  <strong>3 HP</strong>
                  {'. A '}
                  <strong>gearless system with 3 servo motors</strong>
                  {
                    ' is available as an option on all three. Before you order, check the space in your unit, because the Standard model needs 9 × 17 feet.'
                  }
                </p>
                <p>
                  {'Want your customer’s name on the bag? Add a 2 or 4 colour '}
                  <a
                    className="pd-link"
                    href="/flexographic-printing-machines-supplier"
                    title="flexographic printing"
                  >
                    flexographic printing
                  </a>
                  {' unit. If you also plan to make napkins for the same shops and restaurants, see our '}
                  <a
                    className="pd-link"
                    href="/tissue-paper-making-machine-supplier"
                    title="tissue paper making machine"
                  >
                    tissue paper making machine
                  </a>
                  .
                </p>
                <div className="pd-btns">
                  <a
                    href="/contact"
                    className="pd-btn pd-btn-gold js-enquiry"
                    data-machine="Paper Bag Making Machine"
                    title="Enquiry Now"
                  >
                    <i className="fas fa-paper-plane me-2"></i>Enquiry Now
                  </a>
                  <a
                    href={
                      'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Paper%20Bag%20Making%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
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
                  <div className="pd-models">
                    <div className="pd-models-scroll">
                      <table className="pd-specs">
                        <thead>
                          <tr>
                            <th scope="col">Specification</th>
                            <th scope="col">Baby Model</th>
                            <th scope="col">Medium Model</th>
                            <th scope="col">Standard Model</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row">Machine Size</th>
                            <td>14 Inches</td>
                            <td>24 Inches</td>
                            <td>36 Inches</td>
                          </tr>
                          <tr>
                            <th scope="row">Bag Width</th>
                            <td>5 – 18 cm</td>
                            <td>10 – 30 cm</td>
                            <td>10 – 45 cm</td>
                          </tr>
                          <tr>
                            <th scope="row">Bag Length</th>
                            <td>10 – 28 cm</td>
                            <td>18 – 45 cm</td>
                            <td>18 – 60 cm</td>
                          </tr>
                          <tr>
                            <th scope="row">Bag Width (Inches)</th>
                            <td>2 – 7</td>
                            <td>4 – 12</td>
                            <td>4 – 18</td>
                          </tr>
                          <tr>
                            <th scope="row">Bag Length (Inches)</th>
                            <td>4 – 11</td>
                            <td>7 – 18</td>
                            <td>7 – 24</td>
                          </tr>
                          <tr>
                            <th scope="row">Paper GSM</th>
                            <td>35 – 100 GSM</td>
                            <td>35 – 150 GSM</td>
                            <td>35 – 150 GSM</td>
                          </tr>
                          <tr>
                            <th scope="row">Maximum Paper Roll Width</th>
                            <td>35 cm</td>
                            <td>60 cm</td>
                            <td>94 cm</td>
                          </tr>
                          <tr>
                            <th scope="row">Production Speed</th>
                            <td>200 – 500 Bags/Min</td>
                            <td>200 – 350 Bags/Min</td>
                            <td>100 – 200 Bags/Min</td>
                          </tr>
                          <tr>
                            <th scope="row">Gusset Type</th>
                            <td>Side / Bottom</td>
                            <td>Side / Bottom</td>
                            <td>Side / Bottom</td>
                          </tr>
                          <tr>
                            <th scope="row">Drive Motor (Without Printing)</th>
                            <td>2 HP</td>
                            <td>3 HP</td>
                            <td>3 HP</td>
                          </tr>
                          <tr>
                            <th scope="row">Floor Area (Without Printing)</th>
                            <td>6 × 10 Feet</td>
                            <td>6 × 12 Feet</td>
                            <td>9 × 17 Feet</td>
                          </tr>
                          <tr>
                            <th scope="row">Gearless System</th>
                            <td>3 Servo Option</td>
                            <td>3 Servo Option</td>
                            <td>3 Servo Option</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <p>Production capacity depends on paper quality, GSM, BF and bag size.</p>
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
                      <h3>Automatic tube forming and bottom pasting</h3>
                      <p>Forms, pastes and cuts bags automatically.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-bullseye"></i>
                      <h3>Flat, V or square bottom options</h3>
                      <p>Choose flat, V or square bottom bags.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-sliders-h"></i>
                      <h3>Steady paper feeding from the roll</h3>
                      <p>Smooth paper feeding straight from the roll.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-fire-alt"></i>
                      <h3>Clean, accurate cutting</h3>
                      <p>Accurate bag length and clean cut.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-tools"></i>
                      <h3>Can be paired with our flexo printer for printed bags</h3>
                      <p>Add inline printing for branded bags.</p>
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
                  data-yt="9IXPpyCNEjs"
                  aria-label="Play video: Paper Bag Making Machine"
                >
                  <img
                    src="https://i.ytimg.com/vi/9IXPpyCNEjs/hqdefault.jpg"
                    alt="Paper Bag Making Machine video"
                    width="480"
                    height="360"
                    loading="lazy"
                    title="Paper Bag Making Machine video"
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
                      <b>Paper Bag Making Machine</b>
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
                    href="/images/industries/paper-bag-making-machine-1.webp"
                    data-lightbox="pd-samples"
                    data-title="Paper Bag Making Machine sample 1"
                    className="pd-sample"
                    title="Paper Bag Making Machine sample 1"
                  >
                    <img
                      src="/images/industries/md/paper-bag-making-machine-1.webp"
                      alt="Paper Bag Making Machine sample 1 – made on paper bag making machines"
                      loading="lazy"
                      title="Paper Bag Making Machine sample 1 – made on paper bag making machines"
                    />
                  </a>
                  <a
                    href="/images/industries/paper-bag-making-machine-2.webp"
                    data-lightbox="pd-samples"
                    data-title="Paper Bag Making Machine sample 2"
                    className="pd-sample"
                    title="Paper Bag Making Machine sample 2"
                  >
                    <img
                      src="/images/industries/md/paper-bag-making-machine-2.webp"
                      alt="Paper Bag Making Machine sample 2 – made on paper bag making machines"
                      loading="lazy"
                      title="Paper Bag Making Machine sample 2 – made on paper bag making machines"
                    />
                  </a>
                  <a
                    href="/images/industries/paper-bag-making-machine-3.webp"
                    data-lightbox="pd-samples"
                    data-title="Paper Bag Making Machine sample 3"
                    className="pd-sample"
                    title="Paper Bag Making Machine sample 3"
                  >
                    <img
                      src="/images/industries/md/paper-bag-making-machine-3.webp"
                      alt="Paper Bag Making Machine sample 3 – made on paper bag making machines"
                      loading="lazy"
                      title="Paper Bag Making Machine sample 3 – made on paper bag making machines"
                    />
                  </a>
                  <a
                    href="/images/industries/paper-bag-making-machine-4.webp"
                    data-lightbox="pd-samples"
                    data-title="Paper Bag Making Machine sample 4"
                    className="pd-sample"
                    title="Paper Bag Making Machine sample 4"
                  >
                    <img
                      src="/images/industries/md/paper-bag-making-machine-4.webp"
                      alt="Paper Bag Making Machine sample 4 – made on paper bag making machines"
                      loading="lazy"
                      title="Paper Bag Making Machine sample 4 – made on paper bag making machines"
                    />
                  </a>
                  <a
                    href="/images/industries/paper-bag-making-machine-5.webp"
                    data-lightbox="pd-samples"
                    data-title="Paper Bag Making Machine sample 5"
                    className="pd-sample"
                    title="Paper Bag Making Machine sample 5"
                  >
                    <img
                      src="/images/industries/md/paper-bag-making-machine-5.webp"
                      alt="Paper Bag Making Machine sample 5 – made on paper bag making machines"
                      loading="lazy"
                      title="Paper Bag Making Machine sample 5 – made on paper bag making machines"
                    />
                  </a>
                  <a
                    href="/images/industries/paper-bag-making-machine-6.webp"
                    data-lightbox="pd-samples"
                    data-title="Paper Bag Making Machine sample 6"
                    className="pd-sample"
                    title="Paper Bag Making Machine sample 6"
                  >
                    <img
                      src="/images/industries/md/paper-bag-making-machine-6.webp"
                      alt="Paper Bag Making Machine sample 6 – made on paper bag making machines"
                      loading="lazy"
                      title="Paper Bag Making Machine sample 6 – made on paper bag making machines"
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
                          How many bags can it make in one minute?
                        </button>
                      </h3>
                      <div
                        id="pf0"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf0h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          <strong>Baby: 200 to 500. Medium: 200 to 350. Standard: 100 to 200.</strong>
                          {' The actual output depends on paper quality, GSM, BF and bag size.'}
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
                          Which model is right for my business?
                        </button>
                      </h3>
                      <div
                        id="pf1"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf1h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'For medicine and small bakery bags, the '}
                          <strong>Baby</strong>
                          {' model is enough. For grocery and shopping bags, look at the '}
                          <strong>Medium</strong>
                          {' or '}
                          <strong>Standard</strong>
                          {' model. Send us your bag size if you are not sure.'}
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
                          How much space do I need?
                        </button>
                      </h3>
                      <div
                        id="pf2"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf2h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'Without printing, the Baby model needs '}
                          <strong>6 × 10 feet</strong>, Medium needs 6 × 12 feet and Standard needs 9 × 17
                          feet.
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
                          Can I print on the bags?
                        </button>
                      </h3>
                      <div
                        id="pf3"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf3h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'Yes, with a 2 or 4 colour '}
                          <a
                            className="pd-link"
                            href="/flexographic-printing-machines-supplier"
                            title="flexo printing"
                          >
                            flexo printing
                          </a>
                          {' attachment.'}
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
                          What is the price of a paper bag making machine?
                        </button>
                      </h3>
                      <div
                        id="pf4"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf4h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'The price depends on the model and whether you want printing. Send us your '}
                          <strong>bag size and daily quantity</strong>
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
