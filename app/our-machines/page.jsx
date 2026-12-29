import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Printing, Packaging & Converting Machines Manufacturer',
  description:
    'Explore our range of rotogravure, lamination, slitting, coating, flexographic printing, paper bag making and other industrial packaging machines.',
  keywords:
    'industrial machinery, printing machines, packaging machines, rotogravure printing machine, lamination machine, slitting rewinding machine, coating machine, flexographic printing machine, paper bag making machine, converting machines',
  path: '/our-machines',
  image: '/images/machines/rotogravure-printing-machines.webp',
});

export default function OurMachinesPage() {
  return (
    <>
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
          ],
        }}
      />
      <div className="mmw-page-hero">
        <div className="container">
          <h1>Our Machines</h1>
          <p>Printing, packaging and converting machines built in New Delhi.</p>
          <div className="crumb">
            <a href="/" title="Home">
              Home
            </a>
            <i className="fas fa-chevron-right"></i>
            <span>Our Machines</span>
          </div>
        </div>
      </div>
      <section className="container-fluid pg-sec" aria-labelledby="mc-title">
        <div className="container">
          <div className="pg-head">
            <div className="eyebrow section-title px-3">Our Machines</div>
            <h2 className="mb-3" id="mc-title">
              {'Printing & Packaging Machines We Manufacture'}
            </h2>
            <p className="mb-0">
              14 machine lines for printing, laminating, coating, slitting, cutting and converting — each
              built to order in New Delhi with 40+ years of experience.
            </p>
          </div>
          <div className="row g-4 justify-content-center">
            <div className="col-md-6 col-lg-4">
              <article className="mc-card" id="rotogravure-printing-machines">
                <div className="mc-top">
                  <img
                    src="/images/machines/md/rotogravure-printing-machines.webp"
                    alt="Rotogravure Printing Machine manufacturer in Delhi – Mohindra Machine"
                    width="600"
                    height="400"
                    loading="lazy"
                    title="Rotogravure Printing Machine manufacturer in Delhi – Mohindra Machine"
                  />{' '}
                  <span className="mc-no">01</span>{' '}
                  <svg className="mc-wave" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 22 C70 4 130 4 200 18 S330 36 400 14 V40 H0Z" fill="#fff" />
                    <path
                      d="M0 22 C70 4 130 4 200 18 S330 36 400 14"
                      fill="none"
                      stroke="#D4A017"
                      strokeWidth="4"
                    />
                    <path
                      d="M0 30 C70 12 130 12 200 26 S330 44 400 22"
                      fill="none"
                      stroke="#c9bfb4"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
                <div className="mc-body">
                  <div className="mc-head">
                    <span className="mc-thumb">
                      <img
                        src="/images/industries/sm/rotogravure-printing-machine-6.webp"
                        className="mc-sample"
                        alt="Rotogravure Printing Machine sample 6 – made on rotogravure printing machines"
                        loading="lazy"
                        title="Rotogravure Printing Machine sample 6 – made on rotogravure printing machines"
                      />
                    </span>
                    <h3>
                      <a
                        href="/rotogravure-printing-machines-supplier"
                        className="card-link"
                        title="Rotogravure Printing Machine"
                      >
                        Rotogravure Printing Machine
                      </a>
                    </h3>
                  </div>
                  <p>
                    Multi-colour gravure presses for sharp, vibrant packaging prints on film, foil and paper.
                  </p>
                  <div className="mc-btns">
                    <a
                      href="/rotogravure-printing-machines-supplier"
                      className="mc-btn mc-btn-line"
                      aria-label="Read more about Rotogravure Printing Machine"
                      title="Read more about Rotogravure Printing Machine"
                    >
                      Read More
                      <span className="visually-hidden">{' about Rotogravure Printing Machine'}</span>
                    </a>{' '}
                    <a
                      href="/contact?machine=1#quote"
                      className="mc-btn js-enquiry"
                      data-machine="Rotogravure Printing Machine"
                      aria-label="Send enquiry for Rotogravure Printing Machine"
                      title="Send enquiry for Rotogravure Printing Machine"
                    >
                      {'Enquiry Now '}
                      <i className="fas fa-arrow-right ms-2"></i>
                    </a>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-md-6 col-lg-4">
              <article className="mc-card" id="lamination-machines">
                <div className="mc-top">
                  <img
                    src="/images/machines/md/lamination-machines.webp"
                    alt="Lamination Machine manufacturer in Delhi – Mohindra Machine"
                    width="600"
                    height="400"
                    loading="lazy"
                    title="Lamination Machine manufacturer in Delhi – Mohindra Machine"
                  />{' '}
                  <span className="mc-no">02</span>{' '}
                  <svg className="mc-wave" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 22 C70 4 130 4 200 18 S330 36 400 14 V40 H0Z" fill="#fff" />
                    <path
                      d="M0 22 C70 4 130 4 200 18 S330 36 400 14"
                      fill="none"
                      stroke="#D4A017"
                      strokeWidth="4"
                    />
                    <path
                      d="M0 30 C70 12 130 12 200 26 S330 44 400 22"
                      fill="none"
                      stroke="#c9bfb4"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
                <div className="mc-body">
                  <div className="mc-head">
                    <span className="mc-thumb">
                      <img
                        src="/images/industries/sm/lamination-machine-4.webp"
                        className="mc-sample"
                        alt="Lamination Machine sample 4 – made on lamination machines"
                        loading="lazy"
                        title="Lamination Machine sample 4 – made on lamination machines"
                      />
                    </span>
                    <h3>
                      <a
                        href="/lamination-machines-supplier"
                        className="card-link"
                        title="Lamination Machine"
                      >
                        Lamination Machine
                      </a>
                    </h3>
                  </div>
                  <p>Dry and solventless lamination for strong, multi-layer flexible packaging laminates.</p>
                  <div className="mc-btns">
                    <a
                      href="/lamination-machines-supplier"
                      className="mc-btn mc-btn-line"
                      aria-label="Read more about Lamination Machine"
                      title="Read more about Lamination Machine"
                    >
                      Read More<span className="visually-hidden">{' about Lamination Machine'}</span>
                    </a>{' '}
                    <a
                      href="/contact?machine=2#quote"
                      className="mc-btn js-enquiry"
                      data-machine="Lamination Machine"
                      aria-label="Send enquiry for Lamination Machine"
                      title="Send enquiry for Lamination Machine"
                    >
                      {'Enquiry Now '}
                      <i className="fas fa-arrow-right ms-2"></i>
                    </a>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-md-6 col-lg-4">
              <article className="mc-card" id="slitting-and-rewinding-machines">
                <div className="mc-top">
                  <img
                    src="/images/machines/md/slitting-and-rewinding-machines.webp"
                    alt="Slitting and Rewinding Machine manufacturer in Delhi – Mohindra Machine"
                    width="600"
                    height="400"
                    loading="lazy"
                    title="Slitting and Rewinding Machine manufacturer in Delhi – Mohindra Machine"
                  />{' '}
                  <span className="mc-no">03</span>{' '}
                  <svg className="mc-wave" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 22 C70 4 130 4 200 18 S330 36 400 14 V40 H0Z" fill="#fff" />
                    <path
                      d="M0 22 C70 4 130 4 200 18 S330 36 400 14"
                      fill="none"
                      stroke="#D4A017"
                      strokeWidth="4"
                    />
                    <path
                      d="M0 30 C70 12 130 12 200 26 S330 44 400 22"
                      fill="none"
                      stroke="#c9bfb4"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
                <div className="mc-body">
                  <div className="mc-head">
                    <span className="mc-thumb">
                      <img
                        src="/images/industries/sm/slitting-and-rewinding-machine-5.webp"
                        className="mc-sample"
                        alt="Slitting and Rewinding Machine sample 5 – made on slitting and rewinding machines"
                        loading="lazy"
                        title="Slitting and Rewinding Machine sample 5 – made on slitting and rewinding machines"
                      />
                    </span>
                    <h3>
                      <a
                        href="/slitting-and-rewinding-machines-supplier"
                        className="card-link"
                        title={'Slitting & Rewinding Machine'}
                      >
                        {'Slitting & Rewinding Machine'}
                      </a>
                    </h3>
                  </div>
                  <p>Precise slitting of jumbo rolls into clean, evenly wound reels of any width.</p>
                  <div className="mc-btns">
                    <a
                      href="/slitting-and-rewinding-machines-supplier"
                      className="mc-btn mc-btn-line"
                      aria-label="Read more about Slitting and Rewinding Machine"
                      title="Read more about Slitting and Rewinding Machine"
                    >
                      Read More
                      <span className="visually-hidden">{' about Slitting and Rewinding Machine'}</span>
                    </a>{' '}
                    <a
                      href="/contact?machine=3#quote"
                      className="mc-btn js-enquiry"
                      data-machine="Slitting and Rewinding Machine"
                      aria-label="Send enquiry for Slitting and Rewinding Machine"
                      title="Send enquiry for Slitting and Rewinding Machine"
                    >
                      {'Enquiry Now '}
                      <i className="fas fa-arrow-right ms-2"></i>
                    </a>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-md-6 col-lg-4">
              <article className="mc-card" id="coating-machines">
                <div className="mc-top">
                  <img
                    src="/images/machines/md/coating-machines.webp"
                    alt="Coating Machine manufacturer in Delhi – Mohindra Machine"
                    width="600"
                    height="400"
                    loading="lazy"
                    title="Coating Machine manufacturer in Delhi – Mohindra Machine"
                  />{' '}
                  <span className="mc-no">04</span>{' '}
                  <svg className="mc-wave" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 22 C70 4 130 4 200 18 S330 36 400 14 V40 H0Z" fill="#fff" />
                    <path
                      d="M0 22 C70 4 130 4 200 18 S330 36 400 14"
                      fill="none"
                      stroke="#D4A017"
                      strokeWidth="4"
                    />
                    <path
                      d="M0 30 C70 12 130 12 200 26 S330 44 400 22"
                      fill="none"
                      stroke="#c9bfb4"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
                <div className="mc-body">
                  <div className="mc-head">
                    <span className="mc-thumb">
                      <img
                        src="/images/industries/sm/coating-machine-1.webp"
                        className="mc-sample"
                        alt="Coating Machine sample 1 – made on coating machines"
                        loading="lazy"
                        title="Coating Machine sample 1 – made on coating machines"
                      />
                    </span>
                    <h3>
                      <a href="/coating-machines-supplier" className="card-link" title="Coating Machine">
                        Coating Machine
                      </a>
                    </h3>
                  </div>
                  <p>Uniform coating of films, paper and foil for barrier, heat-seal and release layers.</p>
                  <div className="mc-btns">
                    <a
                      href="/coating-machines-supplier"
                      className="mc-btn mc-btn-line"
                      aria-label="Read more about Coating Machine"
                      title="Read more about Coating Machine"
                    >
                      Read More<span className="visually-hidden">{' about Coating Machine'}</span>
                    </a>{' '}
                    <a
                      href="/contact?machine=4#quote"
                      className="mc-btn js-enquiry"
                      data-machine="Coating Machine"
                      aria-label="Send enquiry for Coating Machine"
                      title="Send enquiry for Coating Machine"
                    >
                      {'Enquiry Now '}
                      <i className="fas fa-arrow-right ms-2"></i>
                    </a>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-md-6 col-lg-4">
              <article className="mc-card" id="flexographic-printing-machines">
                <div className="mc-top">
                  <img
                    src="/images/machines/md/flexographic-printing-machines.webp"
                    alt="Flexographic Printing Machine manufacturer in Delhi – Mohindra Machine"
                    width="600"
                    height="400"
                    loading="lazy"
                    title="Flexographic Printing Machine manufacturer in Delhi – Mohindra Machine"
                  />{' '}
                  <span className="mc-no">05</span>{' '}
                  <svg className="mc-wave" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 22 C70 4 130 4 200 18 S330 36 400 14 V40 H0Z" fill="#fff" />
                    <path
                      d="M0 22 C70 4 130 4 200 18 S330 36 400 14"
                      fill="none"
                      stroke="#D4A017"
                      strokeWidth="4"
                    />
                    <path
                      d="M0 30 C70 12 130 12 200 26 S330 44 400 22"
                      fill="none"
                      stroke="#c9bfb4"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
                <div className="mc-body">
                  <div className="mc-head">
                    <span className="mc-thumb">
                      <img
                        src="/images/industries/sm/flexographic-printing-machine-1.webp"
                        className="mc-sample"
                        alt="Flexographic Printing Machine sample 1 – made on flexographic printing machines"
                        loading="lazy"
                        title="Flexographic Printing Machine sample 1 – made on flexographic printing machines"
                      />
                    </span>
                    <h3>
                      <a
                        href="/flexographic-printing-machines-supplier"
                        className="card-link"
                        title="Flexographic Printing Machine"
                      >
                        Flexographic Printing Machine
                      </a>
                    </h3>
                  </div>
                  <p>Fast flexo printing for films, paper bags, labels and corrugated packaging.</p>
                  <div className="mc-btns">
                    <a
                      href="/flexographic-printing-machines-supplier"
                      className="mc-btn mc-btn-line"
                      aria-label="Read more about Flexographic Printing Machine"
                      title="Read more about Flexographic Printing Machine"
                    >
                      Read More
                      <span className="visually-hidden">{' about Flexographic Printing Machine'}</span>
                    </a>{' '}
                    <a
                      href="/contact?machine=5#quote"
                      className="mc-btn js-enquiry"
                      data-machine="Flexographic Printing Machine"
                      aria-label="Send enquiry for Flexographic Printing Machine"
                      title="Send enquiry for Flexographic Printing Machine"
                    >
                      {'Enquiry Now '}
                      <i className="fas fa-arrow-right ms-2"></i>
                    </a>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-md-6 col-lg-4">
              <article className="mc-card" id="paper-bag-making-machines">
                <div className="mc-top">
                  <img
                    src="/images/machines/md/paper-bag-making-machines.webp"
                    alt="Paper Bag Making Machine manufacturer in Delhi – Mohindra Machine"
                    width="600"
                    height="400"
                    loading="lazy"
                    title="Paper Bag Making Machine manufacturer in Delhi – Mohindra Machine"
                  />{' '}
                  <span className="mc-no">06</span>{' '}
                  <svg className="mc-wave" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 22 C70 4 130 4 200 18 S330 36 400 14 V40 H0Z" fill="#fff" />
                    <path
                      d="M0 22 C70 4 130 4 200 18 S330 36 400 14"
                      fill="none"
                      stroke="#D4A017"
                      strokeWidth="4"
                    />
                    <path
                      d="M0 30 C70 12 130 12 200 26 S330 44 400 22"
                      fill="none"
                      stroke="#c9bfb4"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
                <div className="mc-body">
                  <div className="mc-head">
                    <span className="mc-thumb">
                      <img
                        src="/images/industries/sm/paper-bag-making-machine-6.webp"
                        className="mc-sample"
                        alt="Paper Bag Making Machine sample 6 – made on paper bag making machines"
                        loading="lazy"
                        title="Paper Bag Making Machine sample 6 – made on paper bag making machines"
                      />
                    </span>
                    <h3>
                      <a
                        href="/paper-bag-making-machines-supplier"
                        className="card-link"
                        title="Paper Bag Making Machine"
                      >
                        Paper Bag Making Machine
                      </a>
                    </h3>
                  </div>
                  <p>Automatic machines for flat and square-bottom paper bags for retail and food.</p>
                  <div className="mc-btns">
                    <a
                      href="/paper-bag-making-machines-supplier"
                      className="mc-btn mc-btn-line"
                      aria-label="Read more about Paper Bag Making Machine"
                      title="Read more about Paper Bag Making Machine"
                    >
                      Read More<span className="visually-hidden">{' about Paper Bag Making Machine'}</span>
                    </a>{' '}
                    <a
                      href="/contact?machine=6#quote"
                      className="mc-btn js-enquiry"
                      data-machine="Paper Bag Making Machine"
                      aria-label="Send enquiry for Paper Bag Making Machine"
                      title="Send enquiry for Paper Bag Making Machine"
                    >
                      {'Enquiry Now '}
                      <i className="fas fa-arrow-right ms-2"></i>
                    </a>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-md-6 col-lg-4">
              <article className="mc-card" id="metalized-film-transparent-window-machine">
                <div className="mc-top">
                  <img
                    src="/images/machines/md/metalized-film-transparent-window-machine.webp"
                    alt="Metalized Film Transparent Window Machine manufacturer in Delhi – Mohindra Machine"
                    width="600"
                    height="400"
                    loading="lazy"
                    title="Metalized Film Transparent Window Machine manufacturer in Delhi – Mohindra Machine"
                  />{' '}
                  <span className="mc-no">07</span>{' '}
                  <svg className="mc-wave" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 22 C70 4 130 4 200 18 S330 36 400 14 V40 H0Z" fill="#fff" />
                    <path
                      d="M0 22 C70 4 130 4 200 18 S330 36 400 14"
                      fill="none"
                      stroke="#D4A017"
                      strokeWidth="4"
                    />
                    <path
                      d="M0 30 C70 12 130 12 200 26 S330 44 400 22"
                      fill="none"
                      stroke="#c9bfb4"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
                <div className="mc-body">
                  <div className="mc-head">
                    <span className="mc-thumb">
                      <img
                        src="/images/industries/sm/metalized-film-transparent-window-machine-4.webp"
                        className="mc-sample"
                        alt="Metalized Film Transparent Window Machine sample 4 – made on metalized film transparent window machines"
                        loading="lazy"
                        title="Metalized Film Transparent Window Machine sample 4 – made on metalized film transparent window machines"
                      />
                    </span>
                    <h3>
                      <a
                        href="/metalized-film-transparent-window-machine-supplier"
                        className="card-link"
                        title="Metalized Film Transparent Window Machine"
                      >
                        Metalized Film Transparent Window Machine
                      </a>
                    </h3>
                  </div>
                  <p>Creates clear see-through windows on metalized film for premium packs.</p>
                  <div className="mc-btns">
                    <a
                      href="/metalized-film-transparent-window-machine-supplier"
                      className="mc-btn mc-btn-line"
                      aria-label="Read more about Metalized Film Transparent Window Machine"
                      title="Read more about Metalized Film Transparent Window Machine"
                    >
                      Read More
                      <span className="visually-hidden">
                        {' about Metalized Film Transparent Window Machine'}
                      </span>
                    </a>{' '}
                    <a
                      href="/contact?machine=7#quote"
                      className="mc-btn js-enquiry"
                      data-machine="Metalized Film Transparent Window Machine"
                      aria-label="Send enquiry for Metalized Film Transparent Window Machine"
                      title="Send enquiry for Metalized Film Transparent Window Machine"
                    >
                      {'Enquiry Now '}
                      <i className="fas fa-arrow-right ms-2"></i>
                    </a>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-md-6 col-lg-4">
              <article className="mc-card" id="roll-to-sheet-cutting-machines">
                <div className="mc-top">
                  <img
                    src="/images/machines/md/roll-to-sheet-cutting-machines.webp"
                    alt="Roll to Sheet Cutting Machine manufacturer in Delhi – Mohindra Machine"
                    width="600"
                    height="400"
                    loading="lazy"
                    title="Roll to Sheet Cutting Machine manufacturer in Delhi – Mohindra Machine"
                  />{' '}
                  <span className="mc-no">08</span>{' '}
                  <svg className="mc-wave" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 22 C70 4 130 4 200 18 S330 36 400 14 V40 H0Z" fill="#fff" />
                    <path
                      d="M0 22 C70 4 130 4 200 18 S330 36 400 14"
                      fill="none"
                      stroke="#D4A017"
                      strokeWidth="4"
                    />
                    <path
                      d="M0 30 C70 12 130 12 200 26 S330 44 400 22"
                      fill="none"
                      stroke="#c9bfb4"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
                <div className="mc-body">
                  <div className="mc-head">
                    <span className="mc-thumb">
                      <img
                        src="/images/industries/sm/roll-to-sheet-cutting-machine-5.webp"
                        className="mc-sample"
                        alt="Roll to Sheet Cutting Machine sample 5 – made on roll to sheet cutting machines"
                        loading="lazy"
                        title="Roll to Sheet Cutting Machine sample 5 – made on roll to sheet cutting machines"
                      />
                    </span>
                    <h3>
                      <a
                        href="/roll-to-sheet-cutting-machines-supplier"
                        className="card-link"
                        title="Roll to Sheet Cutting Machine"
                      >
                        Roll to Sheet Cutting Machine
                      </a>
                    </h3>
                  </div>
                  <p>Converts paper, board and film rolls into accurately sized, neatly stacked sheets.</p>
                  <div className="mc-btns">
                    <a
                      href="/roll-to-sheet-cutting-machines-supplier"
                      className="mc-btn mc-btn-line"
                      aria-label="Read more about Roll to Sheet Cutting Machine"
                      title="Read more about Roll to Sheet Cutting Machine"
                    >
                      Read More
                      <span className="visually-hidden">{' about Roll to Sheet Cutting Machine'}</span>
                    </a>{' '}
                    <a
                      href="/contact?machine=8#quote"
                      className="mc-btn js-enquiry"
                      data-machine="Roll to Sheet Cutting Machine"
                      aria-label="Send enquiry for Roll to Sheet Cutting Machine"
                      title="Send enquiry for Roll to Sheet Cutting Machine"
                    >
                      {'Enquiry Now '}
                      <i className="fas fa-arrow-right ms-2"></i>
                    </a>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-md-6 col-lg-4">
              <article className="mc-card" id="embossing-machine">
                <div className="mc-top">
                  <img
                    src="/images/machines/md/embossing-machine.webp"
                    alt="Embossing Machine manufacturer in Delhi – Mohindra Machine"
                    width="600"
                    height="400"
                    loading="lazy"
                    title="Embossing Machine manufacturer in Delhi – Mohindra Machine"
                  />{' '}
                  <span className="mc-no">09</span>{' '}
                  <svg className="mc-wave" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 22 C70 4 130 4 200 18 S330 36 400 14 V40 H0Z" fill="#fff" />
                    <path
                      d="M0 22 C70 4 130 4 200 18 S330 36 400 14"
                      fill="none"
                      stroke="#D4A017"
                      strokeWidth="4"
                    />
                    <path
                      d="M0 30 C70 12 130 12 200 26 S330 44 400 22"
                      fill="none"
                      stroke="#c9bfb4"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
                <div className="mc-body">
                  <div className="mc-head">
                    <span className="mc-thumb">
                      <img
                        src="/images/industries/sm/embossing-machine-2.webp"
                        className="mc-sample"
                        alt="Embossing Machine sample 2 – made on embossing machines"
                        loading="lazy"
                        title="Embossing Machine sample 2 – made on embossing machines"
                      />
                    </span>
                    <h3>
                      <a href="/embossing-machine-supplier" className="card-link" title="Embossing Machine">
                        Embossing Machine
                      </a>
                    </h3>
                  </div>
                  <p>Adds raised patterns and textures to paper, foil and film for a premium finish.</p>
                  <div className="mc-btns">
                    <a
                      href="/embossing-machine-supplier"
                      className="mc-btn mc-btn-line"
                      aria-label="Read more about Embossing Machine"
                      title="Read more about Embossing Machine"
                    >
                      Read More<span className="visually-hidden">{' about Embossing Machine'}</span>
                    </a>{' '}
                    <a
                      href="/contact?machine=9#quote"
                      className="mc-btn js-enquiry"
                      data-machine="Embossing Machine"
                      aria-label="Send enquiry for Embossing Machine"
                      title="Send enquiry for Embossing Machine"
                    >
                      {'Enquiry Now '}
                      <i className="fas fa-arrow-right ms-2"></i>
                    </a>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-md-6 col-lg-4">
              <article className="mc-card" id="rewinding-machines">
                <div className="mc-top">
                  <img
                    src="/images/machines/md/rewinding-machines.webp"
                    alt="Rewinding Machine manufacturer in Delhi – Mohindra Machine"
                    width="600"
                    height="400"
                    loading="lazy"
                    title="Rewinding Machine manufacturer in Delhi – Mohindra Machine"
                  />{' '}
                  <span className="mc-no">10</span>{' '}
                  <svg className="mc-wave" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 22 C70 4 130 4 200 18 S330 36 400 14 V40 H0Z" fill="#fff" />
                    <path
                      d="M0 22 C70 4 130 4 200 18 S330 36 400 14"
                      fill="none"
                      stroke="#D4A017"
                      strokeWidth="4"
                    />
                    <path
                      d="M0 30 C70 12 130 12 200 26 S330 44 400 22"
                      fill="none"
                      stroke="#c9bfb4"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
                <div className="mc-body">
                  <div className="mc-head">
                    <span className="mc-thumb">
                      <img
                        src="/images/industries/sm/rewinding-machine-1.webp"
                        className="mc-sample"
                        alt="Rewinding Machine sample 1 – made on rewinding machines"
                        loading="lazy"
                        title="Rewinding Machine sample 1 – made on rewinding machines"
                      />
                    </span>
                    <h3>
                      <a href="/rewinding-machines-supplier" className="card-link" title="Rewinding Machine">
                        Rewinding Machine
                      </a>
                    </h3>
                  </div>
                  <p>Inspection and rewinding of printed or laminated rolls with tension control.</p>
                  <div className="mc-btns">
                    <a
                      href="/rewinding-machines-supplier"
                      className="mc-btn mc-btn-line"
                      aria-label="Read more about Rewinding Machine"
                      title="Read more about Rewinding Machine"
                    >
                      Read More<span className="visually-hidden">{' about Rewinding Machine'}</span>
                    </a>{' '}
                    <a
                      href="/contact?machine=10#quote"
                      className="mc-btn js-enquiry"
                      data-machine="Rewinding Machine"
                      aria-label="Send enquiry for Rewinding Machine"
                      title="Send enquiry for Rewinding Machine"
                    >
                      {'Enquiry Now '}
                      <i className="fas fa-arrow-right ms-2"></i>
                    </a>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-md-6 col-lg-4">
              <article className="mc-card" id="tissue-paper-making-machine">
                <div className="mc-top">
                  <img
                    src="/images/machines/md/tissue-paper-making-machine.webp"
                    alt="Tissue Paper Making Machine manufacturer in Delhi – Mohindra Machine"
                    width="600"
                    height="400"
                    loading="lazy"
                    title="Tissue Paper Making Machine manufacturer in Delhi – Mohindra Machine"
                  />{' '}
                  <span className="mc-no">11</span>{' '}
                  <svg className="mc-wave" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 22 C70 4 130 4 200 18 S330 36 400 14 V40 H0Z" fill="#fff" />
                    <path
                      d="M0 22 C70 4 130 4 200 18 S330 36 400 14"
                      fill="none"
                      stroke="#D4A017"
                      strokeWidth="4"
                    />
                    <path
                      d="M0 30 C70 12 130 12 200 26 S330 44 400 22"
                      fill="none"
                      stroke="#c9bfb4"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
                <div className="mc-body">
                  <div className="mc-head">
                    <span className="mc-thumb">
                      <img
                        src="/images/industries/sm/tissue-paper-making-machine-5.webp"
                        className="mc-sample"
                        alt="Tissue Paper Making Machine sample 5 – made on tissue paper making machines"
                        loading="lazy"
                        title="Tissue Paper Making Machine sample 5 – made on tissue paper making machines"
                      />
                    </span>
                    <h3>
                      <a
                        href="/tissue-paper-making-machine-supplier"
                        className="card-link"
                        title="Tissue Paper Making Machine"
                      >
                        Tissue Paper Making Machine
                      </a>
                    </h3>
                  </div>
                  <p>Produces soft napkins and facial tissue from parent rolls with folding and cutting.</p>
                  <div className="mc-btns">
                    <a
                      href="/tissue-paper-making-machine-supplier"
                      className="mc-btn mc-btn-line"
                      aria-label="Read more about Tissue Paper Making Machine"
                      title="Read more about Tissue Paper Making Machine"
                    >
                      Read More<span className="visually-hidden">{' about Tissue Paper Making Machine'}</span>
                    </a>{' '}
                    <a
                      href="/contact?machine=11#quote"
                      className="mc-btn js-enquiry"
                      data-machine="Tissue Paper Making Machine"
                      aria-label="Send enquiry for Tissue Paper Making Machine"
                      title="Send enquiry for Tissue Paper Making Machine"
                    >
                      {'Enquiry Now '}
                      <i className="fas fa-arrow-right ms-2"></i>
                    </a>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-md-6 col-lg-4">
              <article className="mc-card" id="toilet-paper-making-machine">
                <div className="mc-top">
                  <img
                    src="/images/machines/md/toilet-paper-making-machine.webp"
                    alt="Toilet Roll Making Machine manufacturer in Delhi – Mohindra Machine"
                    width="600"
                    height="400"
                    loading="lazy"
                    title="Toilet Roll Making Machine manufacturer in Delhi – Mohindra Machine"
                  />{' '}
                  <span className="mc-no">12</span>{' '}
                  <svg className="mc-wave" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 22 C70 4 130 4 200 18 S330 36 400 14 V40 H0Z" fill="#fff" />
                    <path
                      d="M0 22 C70 4 130 4 200 18 S330 36 400 14"
                      fill="none"
                      stroke="#D4A017"
                      strokeWidth="4"
                    />
                    <path
                      d="M0 30 C70 12 130 12 200 26 S330 44 400 22"
                      fill="none"
                      stroke="#c9bfb4"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
                <div className="mc-body">
                  <div className="mc-head">
                    <span className="mc-thumb">
                      <img
                        src="/images/industries/sm/toilet-roll-making-machine-2.webp"
                        className="mc-sample"
                        alt="Toilet Roll Making Machine sample 2 – made on toilet roll making machines"
                        loading="lazy"
                        title="Toilet Roll Making Machine sample 2 – made on toilet roll making machines"
                      />
                    </span>
                    <h3>
                      <a
                        href="/toilet-paper-making-machine-supplier"
                        className="card-link"
                        title="Toilet Roll Making Machine"
                      >
                        Toilet Roll Making Machine
                      </a>
                    </h3>
                  </div>
                  <p>Rewinds, perforates and cuts toilet rolls ready for packing in high volume.</p>
                  <div className="mc-btns">
                    <a
                      href="/toilet-paper-making-machine-supplier"
                      className="mc-btn mc-btn-line"
                      aria-label="Read more about Toilet Roll Making Machine"
                      title="Read more about Toilet Roll Making Machine"
                    >
                      Read More<span className="visually-hidden">{' about Toilet Roll Making Machine'}</span>
                    </a>{' '}
                    <a
                      href="/contact?machine=12#quote"
                      className="mc-btn js-enquiry"
                      data-machine="Toilet Roll Making Machine"
                      aria-label="Send enquiry for Toilet Roll Making Machine"
                      title="Send enquiry for Toilet Roll Making Machine"
                    >
                      {'Enquiry Now '}
                      <i className="fas fa-arrow-right ms-2"></i>
                    </a>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-md-6 col-lg-4">
              <article className="mc-card" id="pharmaceutical-foil-printing-machine">
                <div className="mc-top">
                  <img
                    src="/images/machines/md/pharmaceutical-foil-printing-machine.webp"
                    alt="Pharmaceutical Foil Printing Machine manufacturer in Delhi – Mohindra Machine"
                    width="600"
                    height="400"
                    loading="lazy"
                    title="Pharmaceutical Foil Printing Machine manufacturer in Delhi – Mohindra Machine"
                  />{' '}
                  <span className="mc-no">13</span>{' '}
                  <svg className="mc-wave" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 22 C70 4 130 4 200 18 S330 36 400 14 V40 H0Z" fill="#fff" />
                    <path
                      d="M0 22 C70 4 130 4 200 18 S330 36 400 14"
                      fill="none"
                      stroke="#D4A017"
                      strokeWidth="4"
                    />
                    <path
                      d="M0 30 C70 12 130 12 200 26 S330 44 400 22"
                      fill="none"
                      stroke="#c9bfb4"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
                <div className="mc-body">
                  <div className="mc-head">
                    <span className="mc-thumb">
                      <img
                        src="/images/industries/sm/Printed-Pharmaceutical-Foil-Packaging-Samples.webp"
                        className="mc-sample"
                        alt="Printed Pharmaceutical Foil Packaging Samples - printed packaging made on Mohindra machines"
                        loading="lazy"
                        title="Printed Pharmaceutical Foil Packaging Samples - printed packaging made on Mohindra machines"
                      />
                    </span>
                    <h3>
                      <a
                        href="/pharmaceutical-foil-printing-machine-supplier"
                        className="card-link"
                        title="Pharmaceutical Foil Printing Machine"
                      >
                        Pharmaceutical Foil Printing Machine
                      </a>
                    </h3>
                  </div>
                  <p>
                    Prints blister, strip and Alu Alu foil for tablet and capsule packs in 1 to 8 colours.
                  </p>
                  <div className="mc-btns">
                    <a
                      href="/pharmaceutical-foil-printing-machine-supplier"
                      className="mc-btn mc-btn-line"
                      aria-label="Read more about Pharmaceutical Foil Printing Machine"
                      title="Read more about Pharmaceutical Foil Printing Machine"
                    >
                      Read More
                      <span className="visually-hidden">{' about Pharmaceutical Foil Printing Machine'}</span>
                    </a>{' '}
                    <a
                      href="/contact?machine=13#quote"
                      className="mc-btn js-enquiry"
                      data-machine="Pharmaceutical Foil Printing Machine"
                      aria-label="Send enquiry for Pharmaceutical Foil Printing Machine"
                      title="Send enquiry for Pharmaceutical Foil Printing Machine"
                    >
                      {'Enquiry Now '}
                      <i className="fas fa-arrow-right ms-2"></i>
                    </a>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-md-6 col-lg-4">
              <article className="mc-card" id="pouch-making-machine">
                <div className="mc-top">
                  <img
                    src="/images/machines/md/pouch-making-machine.webp"
                    alt="Pouch Making Machine manufacturer in Delhi – Mohindra Machine"
                    width="600"
                    height="400"
                    loading="lazy"
                    title="Pouch Making Machine manufacturer in Delhi – Mohindra Machine"
                  />{' '}
                  <span className="mc-no">14</span>{' '}
                  <svg className="mc-wave" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 22 C70 4 130 4 200 18 S330 36 400 14 V40 H0Z" fill="#fff" />
                    <path
                      d="M0 22 C70 4 130 4 200 18 S330 36 400 14"
                      fill="none"
                      stroke="#D4A017"
                      strokeWidth="4"
                    />
                    <path
                      d="M0 30 C70 12 130 12 200 26 S330 44 400 22"
                      fill="none"
                      stroke="#c9bfb4"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
                <div className="mc-body">
                  <div className="mc-head">
                    <span className="mc-thumb">
                      <img
                        src="/images/industries/sm/pouch-making-machine-coming-soon-products-2.webp"
                        className="mc-sample"
                        alt="Pouch Making Machine sample 2 – made on pouch making machines"
                        loading="lazy"
                        title="Pouch Making Machine sample 2 – made on pouch making machines"
                      />
                    </span>
                    <h3>
                      <a
                        href="/pouch-making-machine-supplier"
                        className="card-link"
                        title="Pouch Making Machine"
                      >
                        Pouch Making Machine
                      </a>
                    </h3>
                  </div>
                  <p>Three-side seal, centre seal and stand-up pouches for food and FMCG packing.</p>
                  <div className="mc-btns">
                    <a
                      href="/pouch-making-machine-supplier"
                      className="mc-btn mc-btn-line"
                      aria-label="Read more about Pouch Making Machine"
                      title="Read more about Pouch Making Machine"
                    >
                      Read More<span className="visually-hidden">{' about Pouch Making Machine'}</span>
                    </a>{' '}
                    <a
                      href="/contact?machine=14#quote"
                      className="mc-btn js-enquiry"
                      data-machine="Pouch Making Machine"
                      aria-label="Send enquiry for Pouch Making Machine"
                      title="Send enquiry for Pouch Making Machine"
                    >
                      {'Enquiry Now '}
                      <i className="fas fa-arrow-right ms-2"></i>
                    </a>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
