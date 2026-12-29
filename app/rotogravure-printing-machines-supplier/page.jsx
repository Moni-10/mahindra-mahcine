import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Rotogravure Printing Machine Manufacturer in India',
  description:
    'Rotogravure Printing Machine by Mohindra Machine. Free Lifetime AMC and Free Lifetime Machine Maintenance. Call +91 9988440777.',
  keywords:
    'Rotogravure Printing Machine,Rotogravure Printing Machine Manufacturer,Gravure Printing Machine,Automatic Rotogravure Printing Machine,Roll to Roll Printing Machine,Flexible Packaging Printing Machine,Rotogravure Printing Machine Manufacturer in India,High Speed Rotogravure Printing Machine,Automatic Gravure Printing Machine,Industrial Printing Machine,Flexible Packaging Printing Machinery',
  path: '/rotogravure-printing-machines-supplier',
  image: '/images/machines/rotogravure-printing-machines.webp',
  socialDescription:
    'Heavy-duty Rotogravure Printing Machine with Free Lifetime AMC and Free Lifetime Machine Maintenance. Contact +91 9988440777.',
});

export default function RotogravurePrintingMachinesSupplierPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'Rotogravure Printing Machine',
          description:
            'Mohindra Machine manufactures Rotogravure Printing Machines with a 55–60 mm heavy-duty body structure, solid cast iron base, automatic tension control, pneumatic pressure rollers and an in-house developed drying system designed for 250 MPM. Free Lifetime AMC and Free Lifetime Machine Maintenance for customers.',
          image: [
            'https://www.mahindramachine.com/images/machines/rotogravure-printing-machines.webp',
            'https://www.mahindramachine.com/images/banner/rotogravure-printing-machines-banner.webp',
          ],
          url: 'https://www.mahindramachine.com/rotogravure-printing-machines-supplier',
          category: 'Industrial Printing Machinery',
          countryOfOrigin: { '@type': 'Country', name: 'India' },
          brand: { '@type': 'Brand', name: 'Mohindra Machine' },
          manufacturer: { '@id': 'https://www.mahindramachine.com/#organization' },
          additionalProperty: [
            {
              '@type': 'PropertyValue',
              name: 'Machine Type',
              value: 'Roll to Roll Rotogravure Printing Machine',
            },
            { '@type': 'PropertyValue', name: 'Machine Size', value: '22, 32, 42, 52, 62, 72 & 82 Inches' },
            {
              '@type': 'PropertyValue',
              name: 'Shaftless Model Size',
              value: '22, 32, 42, 52, 62 & 72 Inches',
            },
            { '@type': 'PropertyValue', name: 'Printing Colours', value: '1 to 9 Colours' },
            { '@type': 'PropertyValue', name: 'Printing Speed', value: 'Up to 250 MPM' },
            { '@type': 'PropertyValue', name: 'Machine Width', value: '6 to 11 Feet' },
            { '@type': 'PropertyValue', name: 'Machine Height', value: '9 Feet' },
            { '@type': 'PropertyValue', name: 'Machine Length', value: '6 Feet' },
            { '@type': 'PropertyValue', name: 'Machine Base', value: 'Solid Cast Iron (CI)' },
            { '@type': 'PropertyValue', name: 'Drive System Options', value: '3, 4, 5 & 6 Drive' },
            { '@type': 'PropertyValue', name: 'Web Guiding System', value: 'Hydraulic / Electronic' },
            {
              '@type': 'PropertyValue',
              name: 'Registration Control',
              value: 'Motorised Up-Down & Left-Right',
            },
            { '@type': 'PropertyValue', name: 'Tension Control', value: 'Automatic – Both Sides, Optional' },
            { '@type': 'PropertyValue', name: 'Heating System', value: 'Gas, Electric & Diesel' },
            { '@type': 'PropertyValue', name: 'Impression Roller', value: 'SMC Pneumatic Option' },
            { '@type': 'PropertyValue', name: 'Machine Configuration', value: 'Shafted / Shaftless' },
            { '@type': 'PropertyValue', name: 'Body Structure', value: '55–60 mm' },
            { '@type': 'PropertyValue', name: 'Base Frame', value: 'Solid Cast Iron (CI)' },
            { '@type': 'PropertyValue', name: 'Bearing Make', value: 'SKF, NTN and Japanese Bearings' },
            { '@type': 'PropertyValue', name: 'Doctor Blade System', value: 'Six Adjustment Options' },
            { '@type': 'PropertyValue', name: 'Pressure Roller System', value: 'Pneumatic' },
            { '@type': 'PropertyValue', name: 'Tension Control System', value: 'Automatic' },
            { '@type': 'PropertyValue', name: 'Drying System', value: 'Designed for 250 MPM' },
            {
              '@type': 'PropertyValue',
              name: 'Suitable Printing Materials',
              value:
                'BOPP Film, PET Film, CPP Film, LDPE Film, HDPE Film, PVC Film, Aluminium Foil, Paper Rolls',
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
              name: 'Which materials can I print on this machine?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'BOPP, PET, PE, CPP, paper and aluminium foil. Tell us the material and its thickness when you send your enquiry.',
              },
            },
            {
              '@type': 'Question',
              name: 'How many colours can it print?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'You can order it with 1 to 9 colours. Send us your design and we will tell you how many colour stations you need.',
              },
            },
            {
              '@type': 'Question',
              name: 'What is the printing speed?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Up to 250 metres per minute. The actual speed depends on your design, ink and material.',
              },
            },
            {
              '@type': 'Question',
              name: 'Should I buy a rotogravure or a flexo machine?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Gravure suits long runs where print quality matters most. For shorter runs, a flexographic printing machine costs less per job because plates are cheaper than engraved cylinders.',
              },
            },
            {
              '@type': 'Question',
              name: 'What is the price of a rotogravure printing machine?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'It depends on the size, number of colours, drive and heating system. Send us these details and we will give you a quotation.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do you install the machine at our plant?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Our team installs the machine, runs it with you and trains your operators. We also give lifetime maintenance support.',
              },
            },
          ],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'VideoObject',
          name: 'Rotogravure Printing Machine - Mohindra Machine',
          description:
            'Multi-colour gravure printing on BOPP, PET, PE, paper and foil with sharp print, accurate register and fast drying.',
          thumbnailUrl: 'https://i.ytimg.com/vi/9_WcqoTunB0/hqdefault.jpg',
          embedUrl: 'https://www.youtube.com/embed/9_WcqoTunB0',
          contentUrl: 'https://www.youtube.com/watch?v=9_WcqoTunB0',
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
              name: 'Rotogravure Printing Machine',
              item: 'https://www.mahindramachine.com/rotogravure-printing-machines-supplier',
            },
          ],
        }}
      />
      <section className="pd-hero">
        <img
          className="pd-hero-img"
          src="/images/banner/md/rotogravure-printing-machines-banner.webp"
          srcSet="/images/banner/md/rotogravure-printing-machines-banner.webp 900w, /images/banner/rotogravure-printing-machines-banner.webp 1536w"
          sizes="100vw"
          alt="Rotogravure Printing Machine"
          width="1536"
          height="1024"
          fetchPriority="high"
          title="Rotogravure Printing Machine"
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
            <span>Rotogravure Printing Machine</span>
          </nav>
          <h1 className="pd-title">
            <span>Rotogravure Printing Machine</span> <b>Manufacturer in India</b>
          </h1>
          <p className="pd-tag">
            High-performance roll-to-roll printing for flexible packaging, films, paper and aluminium foil.
          </p>
          <div className="pd-btns pd-hero-btns">
            <a
              href="/contact"
              className="pd-btn pd-btn-gold js-enquiry"
              data-machine="Rotogravure Printing Machine"
              title="Enquiry Now"
            >
              <i className="fas fa-paper-plane"></i>Enquiry Now
            </a>
            <a
              href={
                'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Rotogravure%20Printing%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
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
                    style={{ '--pd-bg': 'url("/images/machines/md/rotogravure-printing-machines.webp")' }}
                  >
                    <img
                      src="/images/machines/md/rotogravure-printing-machines.webp"
                      alt="Rotogravure Printing Machine manufactured by Mohindra Machine, New Delhi"
                      width="1536"
                      height="1024"
                      title="Rotogravure Printing Machine manufactured by Mohindra Machine, New Delhi"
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
                        data-src="/images/machines/md/rotogravure-printing-machines.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/machines/sm/rotogravure-printing-machines.webp"
                          alt="Rotogravure Printing Machine by Mohindra Machine"
                          loading="lazy"
                          title="Rotogravure Printing Machine by Mohindra Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/rotogravure-printing-machine-1.webp"
                        aria-label="Rotogravure Printing Machine sample 1"
                        title="Rotogravure Printing Machine sample 1"
                      >
                        <img
                          src="/images/industries/sm/rotogravure-printing-machine-1.webp"
                          alt="Rotogravure Printing Machine sample 1 – made on rotogravure printing machines"
                          loading="lazy"
                          title="Rotogravure Printing Machine sample 1 – made on rotogravure printing machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb pd-thumb-yt"
                        data-type="yt"
                        data-src="https://i.ytimg.com/vi/9_WcqoTunB0/hqdefault.jpg"
                        data-yt="9_WcqoTunB0"
                        data-list=""
                        aria-label="Play video: Rotogravure Printing Machine"
                        title="Rotogravure Printing Machine"
                      >
                        <img
                          src="https://i.ytimg.com/vi/9_WcqoTunB0/hqdefault.jpg"
                          alt="Rotogravure Printing Machine video"
                          loading="lazy"
                          title="Rotogravure Printing Machine video"
                        />
                        <span className="pd-thumb-play">
                          <i className="fab fa-youtube"></i>
                        </span>
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/banner/md/rotogravure-printing-machines-banner.webp"
                        aria-label="Machine photo"
                        title="Machine photo"
                      >
                        <img
                          src="/images/banner/sm/rotogravure-printing-machines-banner.webp"
                          alt="Rotogravure Printing Machine"
                          loading="lazy"
                          title="Rotogravure Printing Machine"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/rotogravure-printing-machine-2.webp"
                        aria-label="Rotogravure Printing Machine sample 2"
                        title="Rotogravure Printing Machine sample 2"
                      >
                        <img
                          src="/images/industries/sm/rotogravure-printing-machine-2.webp"
                          alt="Rotogravure Printing Machine sample 2 – made on rotogravure printing machines"
                          loading="lazy"
                          title="Rotogravure Printing Machine sample 2 – made on rotogravure printing machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/rotogravure-printing-machine-3.webp"
                        aria-label="Rotogravure Printing Machine sample 3"
                        title="Rotogravure Printing Machine sample 3"
                      >
                        <img
                          src="/images/industries/sm/rotogravure-printing-machine-3.webp"
                          alt="Rotogravure Printing Machine sample 3 – made on rotogravure printing machines"
                          loading="lazy"
                          title="Rotogravure Printing Machine sample 3 – made on rotogravure printing machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/rotogravure-printing-machine-4.webp"
                        aria-label="Rotogravure Printing Machine sample 4"
                        title="Rotogravure Printing Machine sample 4"
                      >
                        <img
                          src="/images/industries/sm/rotogravure-printing-machine-4.webp"
                          alt="Rotogravure Printing Machine sample 4 – made on rotogravure printing machines"
                          loading="lazy"
                          title="Rotogravure Printing Machine sample 4 – made on rotogravure printing machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/rotogravure-printing-machine-5.webp"
                        aria-label="Rotogravure Printing Machine sample 5"
                        title="Rotogravure Printing Machine sample 5"
                      >
                        <img
                          src="/images/industries/sm/rotogravure-printing-machine-5.webp"
                          alt="Rotogravure Printing Machine sample 5 – made on rotogravure printing machines"
                          loading="lazy"
                          title="Rotogravure Printing Machine sample 5 – made on rotogravure printing machines"
                        />
                      </button>
                      <button
                        type="button"
                        className="pd-thumb"
                        data-type="img"
                        data-src="/images/industries/md/rotogravure-printing-machine-6.webp"
                        aria-label="Rotogravure Printing Machine sample 6"
                        title="Rotogravure Printing Machine sample 6"
                      >
                        <img
                          src="/images/industries/sm/rotogravure-printing-machine-6.webp"
                          alt="Rotogravure Printing Machine sample 6 – made on rotogravure printing machines"
                          loading="lazy"
                          title="Rotogravure Printing Machine sample 6 – made on rotogravure printing machines"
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
                  {'If you print packaging in long runs, this is the machine for the job. Our '}
                  <strong>rotogravure printing machine</strong>
                  {' prints 1 to 9 colours on '}
                  <strong>BOPP, PET, LDPE, CPP, paper and aluminium foil</strong>
                  {', at speeds of up to '}
                  <strong>250 MPM</strong>. We have been building machines in New Delhi for more than 40
                  years.
                </p>
                <p>
                  {'The body is 55 to 60 mm thick and sits on a solid '}
                  <strong>cast iron base</strong>
                  {
                    ', so the machine stays steady when it runs fast. We make the gears, rollers and castings in our own workshop. You can choose a '
                  }
                  <strong>shafted or shaftless</strong>
                  {' model, in sizes from 22 to 82 inches.'}
                </p>
                <p>
                  {'You will find gravure printing on '}
                  <strong>
                    biscuit and snack wrappers, medicine packs, shrink sleeves, labels and gift paper
                  </strong>
                  . It is chosen for these jobs because the colours stay the same from the first metre to the
                  last, even when the order runs for days.
                </p>
                <p>
                  {'Small settings make a big difference in printing. The '}
                  <strong>doctor blade</strong>
                  {
                    ' has six adjustments, so your operator can get a clean wipe without stopping again and again. Colour registration is '
                  }
                  <strong>motorised</strong>
                  {' (up-down and left-right), and the dryer can run on '}
                  <strong>gas, electricity or diesel</strong>. Automatic tension control on both sides is
                  optional.
                </p>
                <p>
                  {'Printing is usually the first step. After it, most packaging units send the roll to a '}
                  <a className="pd-link" href="/lamination-machines-supplier" title="lamination machine">
                    lamination machine
                  </a>
                  {' and then to a '}
                  <a
                    className="pd-link"
                    href="/slitting-and-rewinding-machines-supplier"
                    title="slitting and rewinding machine"
                  >
                    slitting and rewinding machine
                  </a>
                  {'. For short runs with frequent design changes, look at our '}
                  <a
                    className="pd-link"
                    href="/flexographic-printing-machines-supplier"
                    title="flexographic printing machine"
                  >
                    flexographic printing machine
                  </a>
                  {' as well.'}
                </p>
                <div className="pd-btns">
                  <a
                    href="/contact"
                    className="pd-btn pd-btn-gold js-enquiry"
                    data-machine="Rotogravure Printing Machine"
                    title="Enquiry Now"
                  >
                    <i className="fas fa-paper-plane me-2"></i>Enquiry Now
                  </a>
                  <a
                    href={
                      'https://api.whatsapp.com/send/?phone=919988440777&text=Hello%20Mohindra%20Machine%2C%20I%20am%20interested%20in%20purchasing%20the%20Rotogravure%20Printing%20Machine%20from%20your%20website.%20Please%20share%20the%20available%20machine%20details%2C%20price%20and%20quotation.%20Thank%20you.'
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
                        <td>Roll to Roll Rotogravure Printing Machine</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-ruler-combined"></i>
                        </td>
                        <th scope="row">Machine Size</th>
                        <td>{'22, 32, 42, 52, 62, 72 & 82 Inches'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-ruler"></i>
                        </td>
                        <th scope="row">Shaftless Model Size</th>
                        <td>{'22, 32, 42, 52, 62 & 72 Inches'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-palette"></i>
                        </td>
                        <th scope="row">Printing Colours</th>
                        <td>1 to 9 Colours</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-tachometer-alt"></i>
                        </td>
                        <th scope="row">Printing Speed</th>
                        <td>Up to 250 MPM</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-arrows-alt-h"></i>
                        </td>
                        <th scope="row">Machine Width</th>
                        <td>6 to 11 Feet</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-arrows-alt-v"></i>
                        </td>
                        <th scope="row">Machine Height</th>
                        <td>9 Feet</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-ruler-horizontal"></i>
                        </td>
                        <th scope="row">Machine Length</th>
                        <td>6 Feet</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-layer-group"></i>
                        </td>
                        <th scope="row">Body Structure</th>
                        <td>55 – 60 mm Heavy Duty</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-cube"></i>
                        </td>
                        <th scope="row">Machine Base</th>
                        <td>Solid Cast Iron (CI)</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-cogs"></i>
                        </td>
                        <th scope="row">Drive System Options</th>
                        <td>{'3, 4, 5 & 6 Drive'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-exchange-alt"></i>
                        </td>
                        <th scope="row">Web Guiding System</th>
                        <td>Hydraulic / Electronic</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-crosshairs"></i>
                        </td>
                        <th scope="row">Registration Control</th>
                        <td>{'Motorised Up-Down & Left-Right'}</td>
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
                          <i className="fas fa-fire"></i>
                        </td>
                        <th scope="row">Heating System</th>
                        <td>{'Gas, Electric & Diesel'}</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-wind"></i>
                        </td>
                        <th scope="row">Drying System</th>
                        <td>High-efficiency, low air consumption</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-pen-nib"></i>
                        </td>
                        <th scope="row">Doctor Blade System</th>
                        <td>Six adjustments (up-down, left-right, degree), Pneumatic Option</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-compress-alt"></i>
                        </td>
                        <th scope="row">Impression Roller</th>
                        <td>SMC Pneumatic Option</td>
                      </tr>
                      <tr>
                        <td className="pd-si">
                          <i className="fas fa-wrench"></i>
                        </td>
                        <th scope="row">Machine Configuration</th>
                        <td>Shafted / Shaftless</td>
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
                      <i className="fas fa-layer-group"></i>
                      <h3>Heavy-Duty Construction</h3>
                      <p>Cast iron base and thick body for vibration-free running.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-bullseye"></i>
                      <h3>High-Quality Printing</h3>
                      <p>Accurate registration and consistent colour output.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-sliders-h"></i>
                      <h3>Six-Adjustment Doctor Blade</h3>
                      <p>Precise blade control for clean wiping.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-fire-alt"></i>
                      <h3>Efficient Drying System</h3>
                      <p>Designed for 250 MPM with low air consumption.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-cogs"></i>
                      <h3>In-House Manufacturing</h3>
                      <p>Rollers, gears, rolls and castings made by us.</p>
                    </div>
                    <div className="pd-feat">
                      <i className="fas fa-shield-alt"></i>
                      <h3>Long Service Life</h3>
                      <p>Robust build with lifetime maintenance support.</p>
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
                  data-yt="9_WcqoTunB0"
                  aria-label="Play video: Rotogravure Printing Machine"
                >
                  <img
                    src="https://i.ytimg.com/vi/9_WcqoTunB0/hqdefault.jpg"
                    alt="Rotogravure Printing Machine video"
                    width="480"
                    height="360"
                    loading="lazy"
                    title="Rotogravure Printing Machine video"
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
                      <b>Rotogravure Printing Machine</b>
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
                    href="/images/industries/rotogravure-printing-machine-1.webp"
                    data-lightbox="pd-samples"
                    data-title="Rotogravure Printing Machine sample 1"
                    className="pd-sample"
                    title="Rotogravure Printing Machine sample 1"
                  >
                    <img
                      src="/images/industries/md/rotogravure-printing-machine-1.webp"
                      alt="Rotogravure Printing Machine sample 1 – made on rotogravure printing machines"
                      loading="lazy"
                      title="Rotogravure Printing Machine sample 1 – made on rotogravure printing machines"
                    />
                  </a>
                  <a
                    href="/images/industries/rotogravure-printing-machine-2.webp"
                    data-lightbox="pd-samples"
                    data-title="Rotogravure Printing Machine sample 2"
                    className="pd-sample"
                    title="Rotogravure Printing Machine sample 2"
                  >
                    <img
                      src="/images/industries/md/rotogravure-printing-machine-2.webp"
                      alt="Rotogravure Printing Machine sample 2 – made on rotogravure printing machines"
                      loading="lazy"
                      title="Rotogravure Printing Machine sample 2 – made on rotogravure printing machines"
                    />
                  </a>
                  <a
                    href="/images/industries/rotogravure-printing-machine-3.webp"
                    data-lightbox="pd-samples"
                    data-title="Rotogravure Printing Machine sample 3"
                    className="pd-sample"
                    title="Rotogravure Printing Machine sample 3"
                  >
                    <img
                      src="/images/industries/md/rotogravure-printing-machine-3.webp"
                      alt="Rotogravure Printing Machine sample 3 – made on rotogravure printing machines"
                      loading="lazy"
                      title="Rotogravure Printing Machine sample 3 – made on rotogravure printing machines"
                    />
                  </a>
                  <a
                    href="/images/industries/rotogravure-printing-machine-4.webp"
                    data-lightbox="pd-samples"
                    data-title="Rotogravure Printing Machine sample 4"
                    className="pd-sample"
                    title="Rotogravure Printing Machine sample 4"
                  >
                    <img
                      src="/images/industries/md/rotogravure-printing-machine-4.webp"
                      alt="Rotogravure Printing Machine sample 4 – made on rotogravure printing machines"
                      loading="lazy"
                      title="Rotogravure Printing Machine sample 4 – made on rotogravure printing machines"
                    />
                  </a>
                  <a
                    href="/images/industries/rotogravure-printing-machine-5.webp"
                    data-lightbox="pd-samples"
                    data-title="Rotogravure Printing Machine sample 5"
                    className="pd-sample"
                    title="Rotogravure Printing Machine sample 5"
                  >
                    <img
                      src="/images/industries/md/rotogravure-printing-machine-5.webp"
                      alt="Rotogravure Printing Machine sample 5 – made on rotogravure printing machines"
                      loading="lazy"
                      title="Rotogravure Printing Machine sample 5 – made on rotogravure printing machines"
                    />
                  </a>
                  <a
                    href="/images/industries/rotogravure-printing-machine-6.webp"
                    data-lightbox="pd-samples"
                    data-title="Rotogravure Printing Machine sample 6"
                    className="pd-sample"
                    title="Rotogravure Printing Machine sample 6"
                  >
                    <img
                      src="/images/industries/md/rotogravure-printing-machine-6.webp"
                      alt="Rotogravure Printing Machine sample 6 – made on rotogravure printing machines"
                      loading="lazy"
                      title="Rotogravure Printing Machine sample 6 – made on rotogravure printing machines"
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
                          Which materials can I print on this machine?
                        </button>
                      </h3>
                      <div
                        id="pf0"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf0h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          <strong>BOPP, PET, PE, CPP, paper and aluminium foil.</strong>
                          {' Tell us the material and its thickness when you send your enquiry.'}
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
                          How many colours can it print?
                        </button>
                      </h3>
                      <div
                        id="pf1"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf1h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'You can order it with '}
                          <strong>1 to 9 colours</strong>. Send us your design and we will tell you how many
                          colour stations you need.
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
                          What is the printing speed?
                        </button>
                      </h3>
                      <div
                        id="pf2"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf2h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'Up to '}
                          <strong>250 metres per minute</strong>. The actual speed depends on your design, ink
                          and material.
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
                          Should I buy a rotogravure or a flexo machine?
                        </button>
                      </h3>
                      <div
                        id="pf3"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf3h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {'Gravure suits long runs where print quality matters most. For shorter runs, a '}
                          <a
                            className="pd-link"
                            href="/flexographic-printing-machines-supplier"
                            title="flexographic printing machine"
                          >
                            flexographic printing machine
                          </a>
                          {' costs less per job because plates are cheaper than engraved cylinders.'}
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
                          What is the price of a rotogravure printing machine?
                        </button>
                      </h3>
                      <div
                        id="pf4"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf4h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {
                            'It depends on the size, number of colours, drive and heating system. Send us these details and we will give you a '
                          }
                          <strong>quotation</strong>.
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <h3 className="accordion-header" id="pf5h">
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#pf5"
                          aria-expanded="false"
                          aria-controls="pf5"
                        >
                          Do you install the machine at our plant?
                        </button>
                      </h3>
                      <div
                        id="pf5"
                        className="accordion-collapse collapse"
                        aria-labelledby="pf5h"
                        data-bs-parent="#pdFaq"
                      >
                        <div className="accordion-body">
                          {
                            'Yes. Our team installs the machine, runs it with you and trains your operators. We also give '
                          }
                          <strong>lifetime maintenance support</strong>.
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
