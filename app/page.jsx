import JsonLd from '@/components/JsonLd';
import { homePageLd } from '@/data/site';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Industrial Printing & Packaging Machine Manufacturer in India',
  description:
    'Leading manufacturer of rotogravure printing, lamination, slitting, coating and packaging machines in India with over 40 years of industry experience.',
  keywords:
    'industrial machine manufacturer, printing machine manufacturer, packaging machine manufacturer, rotogravure printing machine, lamination machine, slitting machine, converting machinery manufacturer India',
  path: '/',
  image: '/images/machines/rotogravure-printing-machines.webp',
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={homePageLd} />
      <div className="container-fluid position-relative p-0">
        <div className="mmw-hero2">
          <div
            id="carouselId"
            className="carousel slide carousel-fade"
            data-bs-ride="carousel"
            data-bs-interval="6000"
            data-bs-pause="false"
          >
            <div className="carousel-inner">
              <div className="carousel-item active">
                <div className="hx-bg">
                  <img
                    src="/images/banner/sm/rotogravure-printing-machines-banner.webp"
                    width="240"
                    height="160"
                    aria-hidden="true"
                    alt="Rotogravure Printing Machine"
                    title="Rotogravure Printing Machine"
                  />
                </div>
                <div className="hx-overlay"></div>
                <div className="container hx-content">
                  <div className="row g-4 g-lg-5 align-items-center">
                    <div className="col-lg-5 hx-text">
                      <div className="hx-count anim">
                        <b>01</b>
                        <span>/ 06</span>
                      </div>
                      <div className="hx-eyebrow anim">Mohindra Machine</div>
                      <h1 className="hx-title anim anim-2">
                        Rotogravure<span>Printing Machine</span>
                      </h1>
                      <p className="hx-desc anim anim-3">
                        Multi-colour gravure printing on BOPP, PET, PE, paper and foil with sharp print,
                        accurate register and fast drying.
                      </p>
                      <div className="hx-btns anim anim-4">
                        <a href="#quote" className="hx-btn-gold" title="View Machine">
                          {'View Machine '}
                          <i className="fas fa-arrow-right ms-2"></i>
                        </a>{' '}
                        <a
                          href="#quote"
                          className="hx-btn-line js-enquiry"
                          data-machine="Rotogravure Printing Machine"
                          title="Enquiry Now"
                        >
                          <i className="fas fa-paper-plane me-2"></i>Enquiry Now
                        </a>
                      </div>
                    </div>
                    <div className="col-lg-7">
                      <div className="hx-frame anim anim-2">
                        <img
                          src="/images/banner/md/rotogravure-printing-machines-banner.webp"
                          srcSet="/images/banner/md/rotogravure-printing-machines-banner.webp 900w, /images/banner/rotogravure-printing-machines-banner.webp 1536w"
                          sizes="(max-width: 991px) 90vw, 660px"
                          width="1536"
                          height="1024"
                          alt="Rotogravure Printing Machine"
                          fetchPriority="high"
                          title="Rotogravure Printing Machine"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="carousel-item">
                <div className="hx-bg">
                  <img
                    loading="lazy"
                    src="/images/banner/sm/lamination-machines-banner.webp"
                    width="240"
                    height="160"
                    aria-hidden="true"
                    alt="Lamination Machine"
                    title="Lamination Machine"
                  />
                </div>
                <div className="hx-overlay"></div>
                <div className="container hx-content">
                  <div className="row g-4 g-lg-5 align-items-center">
                    <div className="col-lg-5 hx-text">
                      <div className="hx-count anim">
                        <b>02</b>
                        <span>/ 06</span>
                      </div>
                      <div className="hx-eyebrow anim">Mohindra Machine</div>
                      <div className="hx-title anim anim-2">
                        Lamination<span>Machine</span>
                      </div>
                      <p className="hx-desc anim anim-3">
                        Strong, wrinkle-free bonding of film, paper and foil with precise adhesive application
                        and smooth tension control.
                      </p>
                      <div className="hx-btns anim anim-4">
                        <a href="#quote" className="hx-btn-gold" title="View Machine">
                          {'View Machine '}
                          <i className="fas fa-arrow-right ms-2"></i>
                        </a>{' '}
                        <a
                          href="#quote"
                          className="hx-btn-line js-enquiry"
                          data-machine="Lamination Machine"
                          title="Enquiry Now"
                        >
                          <i className="fas fa-paper-plane me-2"></i>Enquiry Now
                        </a>
                      </div>
                    </div>
                    <div className="col-lg-7">
                      <div className="hx-frame anim anim-2">
                        <img
                          src="/images/banner/md/lamination-machines-banner.webp"
                          srcSet="/images/banner/md/lamination-machines-banner.webp 900w, /images/banner/lamination-machines-banner.webp 1536w"
                          sizes="(max-width: 991px) 90vw, 660px"
                          width="1536"
                          height="1024"
                          loading="lazy"
                          alt="Lamination Machine"
                          title="Lamination Machine"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="carousel-item">
                <div className="hx-bg">
                  <img
                    loading="lazy"
                    src="/images/banner/sm/coating-machines-banner.webp"
                    width="240"
                    height="160"
                    aria-hidden="true"
                    alt="Coating Machine"
                    title="Coating Machine"
                  />
                </div>
                <div className="hx-overlay"></div>
                <div className="container hx-content">
                  <div className="row g-4 g-lg-5 align-items-center">
                    <div className="col-lg-5 hx-text">
                      <div className="hx-count anim">
                        <b>03</b>
                        <span>/ 06</span>
                      </div>
                      <div className="hx-eyebrow anim">Mohindra Machine</div>
                      <div className="hx-title anim anim-2">
                        Coating<span>Machine</span>
                      </div>
                      <p className="hx-desc anim anim-3">
                        Uniform adhesive, lacquer and silicone coating on film, paper and foil, with
                        consistent coat weight and a smooth finish.
                      </p>
                      <div className="hx-btns anim anim-4">
                        <a href="#quote" className="hx-btn-gold" title="View Machine">
                          {'View Machine '}
                          <i className="fas fa-arrow-right ms-2"></i>
                        </a>{' '}
                        <a
                          href="#quote"
                          className="hx-btn-line js-enquiry"
                          data-machine="Coating Machine"
                          title="Enquiry Now"
                        >
                          <i className="fas fa-paper-plane me-2"></i>Enquiry Now
                        </a>
                      </div>
                    </div>
                    <div className="col-lg-7">
                      <div className="hx-frame anim anim-2">
                        <img
                          src="/images/banner/md/coating-machines-banner.webp"
                          srcSet="/images/banner/md/coating-machines-banner.webp 900w, /images/banner/coating-machines-banner.webp 1536w"
                          sizes="(max-width: 991px) 90vw, 660px"
                          width="1536"
                          height="1024"
                          loading="lazy"
                          alt="Coating Machine"
                          title="Coating Machine"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="carousel-item">
                <div className="hx-bg">
                  <img
                    loading="lazy"
                    src="/images/banner/sm/tissue-paper-making-machine-banner.webp"
                    width="240"
                    height="160"
                    aria-hidden="true"
                    alt="Tissue Paper Making Machine"
                    title="Tissue Paper Making Machine"
                  />
                </div>
                <div className="hx-overlay"></div>
                <div className="container hx-content">
                  <div className="row g-4 g-lg-5 align-items-center">
                    <div className="col-lg-5 hx-text">
                      <div className="hx-count anim">
                        <b>04</b>
                        <span>/ 06</span>
                      </div>
                      <div className="hx-eyebrow anim">Mohindra Machine</div>
                      <div className="hx-title anim anim-2">
                        Tissue Paper<span>Making Machine</span>
                      </div>
                      <p className="hx-desc anim anim-3">
                        Converts jumbo tissue rolls into napkins, facial tissues and kitchen towels with clean
                        folding, embossing and accurate counting.
                      </p>
                      <div className="hx-btns anim anim-4">
                        <a href="#quote" className="hx-btn-gold" title="View Machine">
                          {'View Machine '}
                          <i className="fas fa-arrow-right ms-2"></i>
                        </a>{' '}
                        <a
                          href="#quote"
                          className="hx-btn-line js-enquiry"
                          data-machine="Flexographic Printing Machine"
                          title="Enquiry Now"
                        >
                          <i className="fas fa-paper-plane me-2"></i>Enquiry Now
                        </a>
                      </div>
                    </div>
                    <div className="col-lg-7">
                      <div className="hx-frame anim anim-2">
                        <img
                          src="/images/banner/md/tissue-paper-making-machine-banner.webp"
                          srcSet="/images/banner/md/tissue-paper-making-machine-banner.webp 900w, /images/banner/tissue-paper-making-machine-banner.webp 1536w"
                          sizes="(max-width: 991px) 90vw, 660px"
                          width="1536"
                          height="1024"
                          loading="lazy"
                          alt="Tissue Paper Making Machine"
                          title="Tissue Paper Making Machine"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="carousel-item">
                <div className="hx-bg">
                  <img
                    loading="lazy"
                    src="/images/banner/sm/pouch-making-machine-banner.webp"
                    width="240"
                    height="160"
                    aria-hidden="true"
                    alt="Pouch Making Machine"
                    title="Pouch Making Machine"
                  />
                </div>
                <div className="hx-overlay"></div>
                <div className="container hx-content">
                  <div className="row g-4 g-lg-5 align-items-center">
                    <div className="col-lg-5 hx-text">
                      <div className="hx-count anim">
                        <b>05</b>
                        <span>/ 06</span>
                      </div>
                      <div className="hx-eyebrow anim">Mohindra Machine</div>
                      <div className="hx-title anim anim-2">
                        Pouch<span>Making Machine</span>
                      </div>
                      <p className="hx-desc anim anim-3">
                        Three-side seal, centre seal and stand-up pouches from laminated film, with strong
                        seals and precise cutting.
                      </p>
                      <div className="hx-btns anim anim-4">
                        <a href="#quote" className="hx-btn-gold" title="View Machine">
                          {'View Machine '}
                          <i className="fas fa-arrow-right ms-2"></i>
                        </a>{' '}
                        <a
                          href="#quote"
                          className="hx-btn-line js-enquiry"
                          data-machine="Pouch Making Machine"
                          title="Enquiry Now"
                        >
                          <i className="fas fa-paper-plane me-2"></i>Enquiry Now
                        </a>
                      </div>
                    </div>
                    <div className="col-lg-7">
                      <div className="hx-frame anim anim-2">
                        <img
                          src="/images/banner/md/pouch-making-machine-banner.webp"
                          srcSet="/images/banner/md/pouch-making-machine-banner.webp 900w, /images/banner/pouch-making-machine-banner.webp 1536w"
                          sizes="(max-width: 991px) 90vw, 660px"
                          width="1536"
                          height="1024"
                          loading="lazy"
                          alt="Pouch Making Machine"
                          title="Pouch Making Machine"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="carousel-item">
                <div className="hx-bg">
                  <img
                    loading="lazy"
                    src="/images/banner/sm/pharmaceutical-foil-printing-machine-banner.webp"
                    width="240"
                    height="160"
                    aria-hidden="true"
                    alt="Pharmaceutical Foil Printing Machine"
                    title="Pharmaceutical Foil Printing Machine"
                  />
                </div>
                <div className="hx-overlay"></div>
                <div className="container hx-content">
                  <div className="row g-4 g-lg-5 align-items-center">
                    <div className="col-lg-5 hx-text">
                      <div className="hx-count anim">
                        <b>06</b>
                        <span>/ 06</span>
                      </div>
                      <div className="hx-eyebrow anim">Mohindra Machine</div>
                      <div className="hx-title anim anim-2">
                        Pharmaceutical<span>Foil Printing Machine</span>
                      </div>
                      <p className="hx-desc anim anim-3">
                        Prints batch numbers, expiry dates and branding on blister, strip and Alu Alu foil, in
                        1 to 8 colours and widths from 500 to 1000 mm.
                      </p>
                      <div className="hx-btns anim anim-4">
                        <a
                          href="/pharmaceutical-foil-printing-machine-supplier"
                          className="hx-btn-gold"
                          title="View Machine"
                        >
                          {'View Machine '}
                          <i className="fas fa-arrow-right ms-2"></i>
                        </a>{' '}
                        <a
                          href="#quote"
                          className="hx-btn-line js-enquiry"
                          data-machine="Pharmaceutical Foil Printing Machine"
                          title="Enquiry Now"
                        >
                          <i className="fas fa-paper-plane me-2"></i>Enquiry Now
                        </a>
                      </div>
                    </div>
                    <div className="col-lg-7">
                      <div className="hx-frame anim anim-2">
                        <img
                          src="/images/banner/md/pharmaceutical-foil-printing-machine-banner.webp"
                          srcSet="/images/banner/md/pharmaceutical-foil-printing-machine-banner.webp 900w, /images/banner/pharmaceutical-foil-printing-machine-banner.webp 1536w"
                          sizes="(max-width: 991px) 90vw, 660px"
                          width="1536"
                          height="1024"
                          loading="lazy"
                          alt="Pharmaceutical Foil Printing Machine"
                          title="Pharmaceutical Foil Printing Machine"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="container hx-nav">
            <button
              className="hx-arrow"
              type="button"
              data-bs-target="#carouselId"
              data-bs-slide="prev"
              aria-label="Previous"
            >
              <i className="fas fa-arrow-left"></i>
            </button>
            <div className="hx-thumbs">
              <button
                type="button"
                className="hx-thumb active"
                data-bs-target="#carouselId"
                data-bs-slide-to="0"
                aria-label="Rotogravure Printing Machine"
              >
                <img
                  src="/images/banner/sm/rotogravure-printing-machines-banner.webp"
                  alt="Rotogravure Printing Machine"
                  width="62"
                  height="44"
                  title="Rotogravure Printing Machine"
                />
                <span>Rotogravure Printing Machine</span>
                <i className="hx-progress"></i>
              </button>{' '}
              <button
                type="button"
                className="hx-thumb"
                data-bs-target="#carouselId"
                data-bs-slide-to="1"
                aria-label="Lamination Machine"
              >
                <img
                  loading="lazy"
                  src="/images/banner/sm/lamination-machines-banner.webp"
                  alt="Lamination Machine"
                  width="62"
                  height="44"
                  title="Lamination Machine"
                />
                <span>Lamination Machine</span>
                <i className="hx-progress"></i>
              </button>{' '}
              <button
                type="button"
                className="hx-thumb"
                data-bs-target="#carouselId"
                data-bs-slide-to="2"
                aria-label="Coating Machine"
              >
                <img
                  loading="lazy"
                  src="/images/banner/sm/coating-machines-banner.webp"
                  alt="Coating Machine"
                  width="62"
                  height="44"
                  title="Coating Machine"
                />
                <span>Coating Machine</span>
                <i className="hx-progress"></i>
              </button>{' '}
              <button
                type="button"
                className="hx-thumb"
                data-bs-target="#carouselId"
                data-bs-slide-to="3"
                aria-label="Tissue Paper Making Machine"
              >
                <img
                  loading="lazy"
                  src="/images/banner/sm/tissue-paper-making-machine-banner.webp"
                  alt="Tissue Paper Making Machine"
                  width="62"
                  height="44"
                  title="Tissue Paper Making Machine"
                />
                <span>Tissue Paper Making Machine</span>
                <i className="hx-progress"></i>
              </button>{' '}
              <button
                type="button"
                className="hx-thumb"
                data-bs-target="#carouselId"
                data-bs-slide-to="4"
                aria-label="Pouch Making Machine"
              >
                <img
                  loading="lazy"
                  src="/images/banner/sm/pouch-making-machine-banner.webp"
                  alt="Pouch Making Machine"
                  width="62"
                  height="44"
                  title="Pouch Making Machine"
                />
                <span>Pouch Making Machine</span>
                <i className="hx-progress"></i>
              </button>{' '}
              <button
                type="button"
                className="hx-thumb"
                data-bs-target="#carouselId"
                data-bs-slide-to="5"
                aria-label="Pharmaceutical Foil Printing Machine"
              >
                <img
                  loading="lazy"
                  src="/images/banner/sm/pharmaceutical-foil-printing-machine-banner.webp"
                  alt="Pharmaceutical Foil Printing Machine"
                  width="62"
                  height="44"
                  title="Pharmaceutical Foil Printing Machine"
                />
                <span>Pharmaceutical Foil Printing Machine</span>
                <i className="hx-progress"></i>
              </button>
            </div>
            <button
              className="hx-arrow"
              type="button"
              data-bs-target="#carouselId"
              data-bs-slide="next"
              aria-label="Next"
            >
              <i className="fas fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
      <div className="container-fluid about py-5">
        <div className="container py-5">
          <div className="row g-5 align-items-center">
            <div className="col-lg-5">
              <div className="ab-photo">
                <div className="ab-ring"></div>
                <div className="mmw-exp-badge">
                  <b>
                    40<sup>+</sup>
                  </b>
                  <span>
                    Years of
                    <br />
                    Experience
                  </span>
                </div>
                <img
                  loading="lazy"
                  src="/images/about-person-md.webp"
                  width="800"
                  height="1067"
                  alt="Mohindra Machine"
                  title="Mohindra Machine"
                />
              </div>
            </div>
            <div
              className="col-lg-7"
              style={{
                background:
                  'linear-gradient(rgba(255, 255, 255, .92), rgba(255, 255, 255, .92)), url(/images/logo-sm.webp) center/60% no-repeat',
              }}
            >
              <div className="eyebrow section-about-title pe-3">About Us</div>
              <h2 className="mb-4">
                {'Welcome to '}
                <span className="text-primary">Mohindra Machine</span>
              </h2>
              <p className="mb-4">
                {'With '}
                <strong>40+ years of experience</strong>, Mohindra Machine is a Delhi-based manufacturer of
                printing, packaging and paper converting machinery. We design and build rotogravure printing
                machines, lamination and coating machines, slitting and rewinding machines, and a complete
                range of converting equipment for the flexible packaging and paper industries.
              </p>
              <p className="mb-4">
                Every machine is engineered in-house, fabricated on a rigid heavy-duty frame and tested before
                dispatch. We work closely with each customer to match web width, speed, number of colours and
                automation level to their production needs, and we stay with them after installation with
                service and spare parts.
              </p>
              <div className="row gy-2 gx-4 mb-4">
                <div className="col-sm-6">
                  <p className="mb-0">
                    <i className="fa fa-arrow-right text-primary me-2"></i>
                    {'In-House Design & Engineering'}
                  </p>
                </div>
                <div className="col-sm-6">
                  <p className="mb-0">
                    <i className="fa fa-arrow-right text-primary me-2"></i>Heavy-Duty Fabrication
                  </p>
                </div>
                <div className="col-sm-6">
                  <p className="mb-0">
                    <i className="fa fa-arrow-right text-primary me-2"></i>
                    {'PLC & Servo Automation'}
                  </p>
                </div>
                <div className="col-sm-6">
                  <p className="mb-0">
                    <i className="fa fa-arrow-right text-primary me-2"></i>
                    {'Installation & Operator Training'}
                  </p>
                </div>
                <div className="col-sm-6">
                  <p className="mb-0">
                    <i className="fa fa-arrow-right text-primary me-2"></i>Genuine Spare Parts
                  </p>
                </div>
                <div className="col-sm-6">
                  <p className="mb-0">
                    <i className="fa fa-arrow-right text-primary me-2"></i>After-Sales Service
                  </p>
                </div>
              </div>
              <a
                className="btn btn-primary rounded-pill py-3 px-5 mt-2"
                href="/about"
                title="Read More About Us"
              >
                Read More About Us
              </a>
            </div>
          </div>
        </div>
      </div>
      <section className="container-fluid cn-section py-5" aria-label="Company achievements">
        <div className="container">
          <div className="row g-4 justify-content-center">
            <div className="col-md-6 col-lg-4">
              <div className="cn-item">
                <i className="fas fa-award"></i>
                <div>
                  <span className="cn-num" data-count="40">
                    0
                  </span>
                  <span className="cn-plus">+</span>
                  <p>Years Experience</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="cn-item">
                <i className="fas fa-cogs"></i>
                <div>
                  <span className="cn-num" data-count="25">
                    0
                  </span>
                  <span className="cn-plus">K+</span>
                  <p>Machines Installed</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="cn-item">
                <i className="fas fa-globe-asia"></i>
                <div>
                  <span className="cn-num" data-count="9500">
                    0
                  </span>
                  <span className="cn-plus">+</span>
                  <p>Country Covered</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="container-fluid bg-light service py-5" id="services">
        <div className="container py-5">
          <div className="mx-auto text-center mb-5" style={{ maxWidth: '900px' }}>
            <div className="eyebrow section-title px-3">Our Machines</div>
            <h2 className="mb-0">Machines We Manufacture</h2>
          </div>
          <div className="row g-4">
            <div className="col-lg-6">
              <div className="row g-4">
                <div className="col-12">
                  <div className="service-content-inner d-flex align-items-center bg-white border border-primary rounded p-4 pe-0">
                    <div className="service-content text-end">
                      <h3 className="mb-4">
                        <a
                          href="/rotogravure-printing-machines-supplier"
                          className="card-link"
                          title="Rotogravure Printing Machines"
                        >
                          Rotogravure Printing Machines
                        </a>
                      </h3>
                      <p className="mb-0">
                        Multi-colour gravure printing on BOPP, PET, PE, paper and foil with sharp print,
                        accurate register and fast drying.
                      </p>
                    </div>
                    <div className="service-icon p-4">
                      <img
                        loading="lazy"
                        src="/images/machines/md/rotogravure-printing-machines.webp"
                        width="900"
                        height="600"
                        className="service-img"
                        alt="Rotogravure Printing Machines by Mohindra Machine"
                        title="Rotogravure Printing Machines by Mohindra Machine"
                      />
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <div className="service-content-inner d-flex align-items-center bg-white border border-primary rounded p-4 pe-0">
                    <div className="service-content text-end">
                      <h3 className="mb-4">
                        <a
                          href="/pharmaceutical-foil-printing-machine-supplier"
                          className="card-link"
                          title="Pharmaceutical Foil Printing Machine"
                        >
                          Pharmaceutical Foil Printing Machine
                        </a>
                      </h3>
                      <p className="mb-0">
                        Prints batch numbers, expiry dates and branding on blister, strip and Alu Alu pharma
                        foil in 1 to 8 colours.
                      </p>
                    </div>
                    <div className="service-icon p-4">
                      <img
                        loading="lazy"
                        src="/images/machines/md/pharmaceutical-foil-printing-machine.webp"
                        width="900"
                        height="600"
                        className="service-img"
                        alt="Pharmaceutical Foil Printing Machine by Mohindra Machine"
                        title="Pharmaceutical Foil Printing Machine by Mohindra Machine"
                      />
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <div className="service-content-inner d-flex align-items-center bg-white border border-primary rounded p-4 pe-0">
                    <div className="service-content text-end">
                      <h3 className="mb-4">
                        <a href="/coating-machines-supplier" className="card-link" title="Coating Machines">
                          Coating Machines
                        </a>
                      </h3>
                      <p className="mb-0">
                        Uniform coating of adhesives, lacquers and silicone on film, paper and foil with
                        consistent coat weight.
                      </p>
                    </div>
                    <div className="service-icon p-4">
                      <img
                        loading="lazy"
                        src="/images/machines/md/coating-machines.webp"
                        width="900"
                        height="600"
                        className="service-img"
                        alt="Coating Machines by Mohindra Machine"
                        title="Coating Machines by Mohindra Machine"
                      />
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <div className="service-content-inner d-flex align-items-center bg-white border border-primary rounded p-4 pe-0">
                    <div className="service-content text-end">
                      <h3 className="mb-4">
                        <a
                          href="/flexographic-printing-machines-supplier"
                          className="card-link"
                          title="Flexographic Printing Machines"
                        >
                          Flexographic Printing Machines
                        </a>
                      </h3>
                      <p className="mb-0">
                        Fast, economical flexo printing for films, paper bags and labels with quick job
                        changeover.
                      </p>
                    </div>
                    <div className="service-icon p-4">
                      <img
                        loading="lazy"
                        src="/images/machines/md/flexographic-printing-machines.webp"
                        width="900"
                        height="600"
                        className="service-img"
                        alt="Flexographic Printing Machines by Mohindra Machine"
                        title="Flexographic Printing Machines by Mohindra Machine"
                      />
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <div className="service-content-inner d-flex align-items-center bg-white border border-primary rounded p-4 pe-0">
                    <div className="service-content text-end">
                      <h3 className="mb-4">
                        <a
                          href="/paper-bag-making-machines-supplier"
                          className="card-link"
                          title="Paper Bag Making Machines"
                        >
                          Paper Bag Making Machines
                        </a>
                      </h3>
                      <p className="mb-0">
                        Automatic paper bag making with flat or V bottom for retail, food and shopping bags.
                      </p>
                    </div>
                    <div className="service-icon p-4">
                      <img
                        loading="lazy"
                        src="/images/machines/md/paper-bag-making-machines.webp"
                        width="900"
                        height="600"
                        className="service-img"
                        alt="Paper Bag Making Machines by Mohindra Machine"
                        title="Paper Bag Making Machines by Mohindra Machine"
                      />
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <div className="service-content-inner d-flex align-items-center bg-white border border-primary rounded p-4 pe-0">
                    <div className="service-content text-end">
                      <h3 className="mb-4">
                        <a
                          href="/rewinding-machines-supplier"
                          className="card-link"
                          title="Rewinding Machines"
                        >
                          Rewinding Machines
                        </a>
                      </h3>
                      <p className="mb-0">
                        Rewinds and inspects rolls with controlled tension for clean, even reels ready for
                        dispatch.
                      </p>
                    </div>
                    <div className="service-icon p-4">
                      <img
                        loading="lazy"
                        src="/images/machines/md/rewinding-machines.webp"
                        width="900"
                        height="600"
                        className="service-img"
                        alt="Rewinding Machines by Mohindra Machine"
                        title="Rewinding Machines by Mohindra Machine"
                      />
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <div className="service-content-inner d-flex align-items-center bg-white border border-primary rounded p-4 pe-0">
                    <div className="service-content text-end">
                      <h3 className="mb-4">
                        <a
                          href="/tissue-paper-making-machine-supplier"
                          className="card-link"
                          title="Tissue Paper Making Machine"
                        >
                          Tissue Paper Making Machine
                        </a>
                      </h3>
                      <p className="mb-0">
                        Converts jumbo tissue rolls into napkins, facial tissues and kitchen towels with clean
                        folding.
                      </p>
                    </div>
                    <div className="service-icon p-4">
                      <img
                        loading="lazy"
                        src="/images/machines/md/tissue-paper-making-machine.webp"
                        width="900"
                        height="600"
                        className="service-img"
                        alt="Tissue Paper Making Machine by Mohindra Machine"
                        title="Tissue Paper Making Machine by Mohindra Machine"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="row g-4">
                <div className="col-12">
                  <div className="service-content-inner d-flex align-items-center bg-white border border-primary rounded p-4 ps-0">
                    <div className="service-icon p-4">
                      <img
                        loading="lazy"
                        src="/images/machines/md/lamination-machines.webp"
                        width="900"
                        height="600"
                        className="service-img"
                        alt="Lamination Machines by Mohindra Machine"
                        title="Lamination Machines by Mohindra Machine"
                      />
                    </div>
                    <div className="service-content">
                      <h3 className="mb-4">
                        <a
                          href="/lamination-machines-supplier"
                          className="card-link"
                          title="Lamination Machines"
                        >
                          Lamination Machines
                        </a>
                      </h3>
                      <p className="mb-0">
                        Solvent-based and solventless lamination of film, foil and paper with smooth tension
                        control and strong bonding.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <div className="service-content-inner d-flex align-items-center bg-white border border-primary rounded p-4 ps-0">
                    <div className="service-icon p-4">
                      <img
                        loading="lazy"
                        src="/images/machines/md/slitting-and-rewinding-machines.webp"
                        width="900"
                        height="600"
                        className="service-img"
                        alt="Slitting And Rewinding Machines by Mohindra Machine"
                        title="Slitting And Rewinding Machines by Mohindra Machine"
                      />
                    </div>
                    <div className="service-content">
                      <h3 className="mb-4">
                        <a
                          href="/slitting-and-rewinding-machines-supplier"
                          className="card-link"
                          title="Slitting And Rewinding Machines"
                        >
                          Slitting And Rewinding Machines
                        </a>
                      </h3>
                      <p className="mb-0">
                        High-speed slitting of printed and laminated jumbo rolls into precise, tightly wound
                        reels.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <div className="service-content-inner d-flex align-items-center bg-white border border-primary rounded p-4 ps-0">
                    <div className="service-icon p-4">
                      <img
                        loading="lazy"
                        src="/images/machines/md/roll-to-sheet-cutting-machines.webp"
                        width="900"
                        height="600"
                        className="service-img"
                        alt="Roll To Sheet Cutting Machines by Mohindra Machine"
                        title="Roll To Sheet Cutting Machines by Mohindra Machine"
                      />
                    </div>
                    <div className="service-content">
                      <h3 className="mb-4">
                        <a
                          href="/roll-to-sheet-cutting-machines-supplier"
                          className="card-link"
                          title="Roll To Sheet Cutting Machines"
                        >
                          Roll To Sheet Cutting Machines
                        </a>
                      </h3>
                      <p className="mb-0">
                        Cuts paper, board and film rolls into accurate sheets with neat, square stacking.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <div className="service-content-inner d-flex align-items-center bg-white border border-primary rounded p-4 ps-0">
                    <div className="service-icon p-4">
                      <img
                        loading="lazy"
                        src="/images/machines/md/embossing-machine.webp"
                        width="900"
                        height="600"
                        className="service-img"
                        alt="Embossing Machine by Mohindra Machine"
                        title="Embossing Machine by Mohindra Machine"
                      />
                    </div>
                    <div className="service-content">
                      <h3 className="mb-4">
                        <a href="/embossing-machine-supplier" className="card-link" title="Embossing Machine">
                          Embossing Machine
                        </a>
                      </h3>
                      <p className="mb-0">
                        Adds embossed patterns to foil, paper, film and tissue for a premium look and feel.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <div className="service-content-inner d-flex align-items-center bg-white border border-primary rounded p-4 ps-0">
                    <div className="service-icon p-4">
                      <img
                        loading="lazy"
                        src="/images/machines/md/metalized-film-transparent-window-machine.webp"
                        width="900"
                        height="600"
                        className="service-img"
                        alt="Metalized Film Transparent Window Machine by Mohindra Machine"
                        title="Metalized Film Transparent Window Machine by Mohindra Machine"
                      />
                    </div>
                    <div className="service-content">
                      <h3 className="mb-4">
                        <a
                          href="/metalized-film-transparent-window-machine-supplier"
                          className="card-link"
                          title="Metalized Film Transparent Window Machine"
                        >
                          Metalized Film Transparent Window Machine
                        </a>
                      </h3>
                      <p className="mb-0">
                        Creates clear transparent windows on metalized film so the product inside stays
                        visible.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <div className="service-content-inner d-flex align-items-center bg-white border border-primary rounded p-4 ps-0">
                    <div className="service-icon p-4">
                      <img
                        loading="lazy"
                        src="/images/machines/md/pouch-making-machine.webp"
                        width="900"
                        height="600"
                        className="service-img"
                        alt="Pouch Making Machine by Mohindra Machine"
                        title="Pouch Making Machine by Mohindra Machine"
                      />
                    </div>
                    <div className="service-content">
                      <h3 className="mb-4">
                        <a
                          href="/pouch-making-machine-supplier"
                          className="card-link"
                          title="Pouch Making Machine"
                        >
                          Pouch Making Machine
                        </a>
                      </h3>
                      <p className="mb-0">
                        Three-side seal, centre seal and stand-up pouches from laminated film with strong
                        seals.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-12">
              <div className="text-center">
                <a
                  className="btn btn-primary rounded-pill py-3 px-5 mt-2 js-enquiry"
                  href="#quote"
                  title="Enquiry Now"
                >
                  <i className="fas fa-paper-plane me-2"></i>Enquiry Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <section className="container-fluid in-section py-5" id="industries" aria-labelledby="in-title">
        <div className="container py-5">
          <div className="mx-auto text-center mb-5" style={{ maxWidth: '820px' }}>
            <div className="eyebrow section-title px-3">Industries</div>
            <h2 className="mb-3" id="in-title">
              Industries We Serve
            </h2>
            <p className="mb-0">
              Our printing, lamination, slitting and converting machines run in packaging and paper plants
              across India and abroad.
            </p>
          </div>
          <div className="mmw-slider">
            <div className="owl-carousel in-carousel">
              <div className="in-slide">
                <img
                  loading="lazy"
                  src="/images/industries/md/Basmati-Rice-Packaging-Factory-Showcase.webp"
                  alt="Basmati Rice Packaging Factory Showcase - printed packaging made on Mohindra machines"
                  width="480"
                  height="320"
                  title="Basmati Rice Packaging Factory Showcase - printed packaging made on Mohindra machines"
                />
              </div>
              <div className="in-slide">
                <img
                  loading="lazy"
                  src="/images/industries/md/Creamy-Delight-Ice-Cream-Packaging-Showcase.webp"
                  alt="Creamy Delight Ice Cream Packaging Showcase - printed packaging made on Mohindra machines"
                  width="480"
                  height="320"
                  title="Creamy Delight Ice Cream Packaging Showcase - printed packaging made on Mohindra machines"
                />
              </div>
              <div className="in-slide">
                <img
                  loading="lazy"
                  src="/images/industries/md/Decorative-Wall-Coverings-Showcase.webp"
                  alt="Decorative Wall Coverings Showcase - printed packaging made on Mohindra machines"
                  width="480"
                  height="320"
                  title="Decorative Wall Coverings Showcase - printed packaging made on Mohindra machines"
                />
              </div>
              <div className="in-slide">
                <img
                  loading="lazy"
                  src="/images/industries/md/Festive-Red-and-Blue-Gift-Wrap-Production.webp"
                  alt="Festive Red and Blue Gift Wrap Production - printed packaging made on Mohindra machines"
                  width="480"
                  height="320"
                  title="Festive Red and Blue Gift Wrap Production - printed packaging made on Mohindra machines"
                />
              </div>
              <div className="in-slide">
                <img
                  loading="lazy"
                  src="/images/industries/md/Milk-Packaging-Rolls-and-Pouches.webp"
                  alt="Milk Packaging Rolls and Pouches - printed packaging made on Mohindra machines"
                  width="480"
                  height="320"
                  title="Milk Packaging Rolls and Pouches - printed packaging made on Mohindra machines"
                />
              </div>
              <div className="in-slide">
                <img
                  loading="lazy"
                  src="/images/industries/md/Printed-Pharmaceutical-Foil-Packaging-Samples.webp"
                  alt="Printed Pharmaceutical Foil Packaging Samples - printed packaging made on Mohindra machines"
                  width="480"
                  height="320"
                  title="Printed Pharmaceutical Foil Packaging Samples - printed packaging made on Mohindra machines"
                />
              </div>
              <div className="in-slide">
                <img
                  loading="lazy"
                  src="/images/industries/md/Suhana-Turmeric-Powder-Showcase.webp"
                  alt="Suhana Turmeric Powder Showcase - printed packaging made on Mohindra machines"
                  width="480"
                  height="320"
                  title="Suhana Turmeric Powder Showcase - printed packaging made on Mohindra machines"
                />
              </div>
              <div className="in-slide">
                <img
                  loading="lazy"
                  src="/images/industries/md/Swad-Masala-Mix-Packaging-Display.webp"
                  alt="Swad Masala Mix Packaging Display - printed packaging made on Mohindra machines"
                  width="480"
                  height="320"
                  title="Swad Masala Mix Packaging Display - printed packaging made on Mohindra machines"
                />
              </div>
            </div>
            <div className="sl-nav">
              <button type="button" className="sl-btn in-prev" aria-label="Previous">
                <i className="fas fa-arrow-left"></i>
              </button>{' '}
              <button type="button" className="sl-btn in-next" aria-label="Next">
                <i className="fas fa-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="container-fluid pr-section py-5" id="process" aria-labelledby="pr-title">
        <div className="container py-5">
          <div className="mx-auto text-center mb-5" style={{ maxWidth: '820px' }}>
            <div className="eyebrow section-title px-3">How We Work</div>
            <h2 className="mb-3" id="pr-title">
              From Enquiry to Installation
            </h2>
            <p className="mb-0">A simple four-step process to get the right machine running in your plant.</p>
          </div>
          <div className="row g-4 pr-row">
            <div className="col-sm-6 col-lg-3">
              <div className="pr-step">
                <span className="pr-no">01</span>
                <i className="fas fa-comments"></i>
                <h3>Share Your Requirement</h3>
                <p>
                  Tell us your material, web width, speed and output by call, WhatsApp or the enquiry form.
                </p>
              </div>
            </div>
            <div className="col-sm-6 col-lg-3">
              <div className="pr-step">
                <span className="pr-no">02</span>
                <i className="fas fa-drafting-compass"></i>
                <h3>{'Design & Quotation'}</h3>
                <p>Our engineers suggest the right configuration and send a detailed technical quotation.</p>
              </div>
            </div>
            <div className="col-sm-6 col-lg-3">
              <div className="pr-step">
                <span className="pr-no">03</span>
                <i className="fas fa-industry"></i>
                <h3>{'Manufacturing & Testing'}</h3>
                <p>The machine is built in our Delhi workshop and trial-run before dispatch.</p>
              </div>
            </div>
            <div className="col-sm-6 col-lg-3">
              <div className="pr-step">
                <span className="pr-no">04</span>
                <i className="fas fa-tools"></i>
                <h3>{'Installation & Support'}</h3>
                <p>
                  We install, commission and train your operators, and support you with spares and service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="container-fluid ct-section py-5" id="quote" aria-labelledby="ct-title">
        <div className="container py-5">
          <div className="ct-card row g-0">
            <div className="col-lg-5 ct-side">
              <div className="eyebrow ct-eyebrow">Contact Us</div>
              <h2 className="ct-title" id="ct-title">
                {'Let’s Build Your '}
                <span>Next Machine</span>
              </h2>
              <p className="ct-lead">
                Share your material, web width and output. Our engineers will suggest the right machine and
                send a detailed quotation.
              </p>
              <ul className="ct-list">
                <li>
                  <a href="tel:+919988440777" title="+91 99884 40777">
                    <i className="fas fa-phone-alt"></i>
                    <span>
                      <small>Call Us</small>+91 99884 40777
                    </span>
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/919988440777" target="_blank" rel="noopener" title="+91 99884 40777">
                    <i className="fab fa-whatsapp"></i>
                    <span>
                      <small>WhatsApp</small>+91 99884 40777
                    </span>
                  </a>
                </li>
                <li>
                  <a href="mailto:info@mohindraroto.com" title="info@mohindraroto.com">
                    <i className="fas fa-envelope"></i>
                    <span>
                      <small>Email</small>info@mohindraroto.com
                    </span>
                  </a>
                </li>
                <li>
                  <div>
                    <i className="fas fa-map-marker-alt"></i>
                    <span>
                      <small>Factory</small>Delhi, India
                    </span>
                  </div>
                </li>
              </ul>
              <img
                className="ct-3d"
                src="/images/contact-illustration-md.webp"
                width="700"
                height="665"
                alt="Contact Mohindra Machine for a machine quotation"
                loading="lazy"
                title="Contact Mohindra Machine for a machine quotation"
              />
            </div>
            <div className="col-lg-7 ct-main">
              <h3>Request a Quote</h3>
              <p className="ct-sub">Fields marked with * are required. We reply within one working day.</p>
              <form id="quoteForm" className="mmw-form ct-form" noValidate>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="ct-label" htmlFor="qName">
                      Full Name*
                    </label>
                    <div className="mmw-field">
                      <i className="fas fa-user"></i>
                      <input id="qName" type="text" placeholder="Your name" required name="name" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <label className="ct-label" htmlFor="qEmail">
                      Email ID*
                    </label>
                    <div className="mmw-field">
                      <i className="fas fa-envelope"></i>
                      <input id="qEmail" type="email" placeholder="you@company.com" required name="email" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <label className="ct-label" htmlFor="qCompany">
                      Company Name
                    </label>
                    <div className="mmw-field">
                      <i className="fas fa-building"></i>
                      <input id="qCompany" type="text" placeholder="Company name" name="company" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <label className="ct-label" htmlFor="qMobile">
                      Mobile Number*
                    </label>
                    <div className="mmw-field mmw-phone">
                      <div className="mmw-cc">
                        <img
                          id="ccFlag"
                          loading="lazy"
                          src="https://flagcdn.com/w40/in.png"
                          alt="Country flag"
                          width="24"
                          height="16"
                          title="Country flag"
                        />{' '}
                        <select name="cc" id="ccSelect" aria-label="Country code" defaultValue={'+91'}>
                          <option value="+91" data-f="in">
                            +91
                          </option>
                          <option value="+971" data-f="ae">
                            +971
                          </option>
                          <option value="+966" data-f="sa">
                            +966
                          </option>
                          <option value="+977" data-f="np">
                            +977
                          </option>
                          <option value="+880" data-f="bd">
                            +880
                          </option>
                          <option value="+94" data-f="lk">
                            +94
                          </option>
                          <option value="+254" data-f="ke">
                            +254
                          </option>
                          <option value="+234" data-f="ng">
                            +234
                          </option>
                          <option value="+27" data-f="za">
                            +27
                          </option>
                          <option value="+20" data-f="eg">
                            +20
                          </option>
                          <option value="+62" data-f="id">
                            +62
                          </option>
                          <option value="+84" data-f="vn">
                            +84
                          </option>
                          <option value="+1" data-f="us">
                            +1
                          </option>
                          <option value="+44" data-f="gb">
                            +44
                          </option>
                        </select>
                      </div>
                      <input
                        id="qMobile"
                        type="tel"
                        placeholder="Mobile number"
                        pattern="[0-9 ]{6,15}"
                        required
                        name="mobile"
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <label className="ct-label" htmlFor="qMachine">
                      Machine
                    </label>
                    <div className="mmw-field">
                      <i className="fas fa-cogs"></i>
                      <select id="qMachine" name="machine" defaultValue={''}>
                        <option value="" disabled>
                          Select Product / Machine
                        </option>
                        <option>Rotogravure Machine</option>
                        <option>Lamination Machine</option>
                        <option>Slitting and Rewinding Machine</option>
                        <option>Coating Machine</option>
                        <option>Flexographic Printing Machine</option>
                        <option>Paper Bag Making Machine</option>
                        <option>Metalized Film Transparent Window Machine</option>
                        <option>Roll to Sheet Cutting Machine</option>
                        <option>Embossing Machine</option>
                        <option>Rewinding Machine</option>
                        <option>Tissue Paper Making Machine</option>
                        <option>Toilet Roll Making Machine</option>
                        <option>Pharmaceutical Foil Printing Machine</option>
                        <option>Pouch Making Machine</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <label className="ct-label" htmlFor="qLoc">
                      Location
                    </label>
                    <div className="mmw-field">
                      <i className="fas fa-map-marker-alt"></i>
                      <input id="qLoc" type="text" placeholder="City, Country" name="location" />
                    </div>
                  </div>
                  <div className="col-12">
                    <label className="ct-label" htmlFor="qMsg">
                      Message
                    </label>
                    <div className="mmw-field mmw-textarea">
                      <i className="far fa-comment"></i>
                      <textarea
                        id="qMsg"
                        name="message"
                        rows="4"
                        placeholder="Material, web width, speed, number of colours..."
                      ></textarea>
                    </div>
                  </div>
                  <div className="col-12">
                    <button className="ct-submit" type="submit">
                      <i className="fas fa-paper-plane me-2"></i>Send Enquiry
                    </button>
                    <p className="mmw-form-note mb-0 mt-2" id="formNote"></p>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
      <section className="container-fluid yv-section py-5" id="videos" aria-labelledby="yv-title">
        <div className="container py-5">
          <div className="mx-auto text-center mb-5" style={{ maxWidth: '820px' }}>
            <div className="eyebrow section-title px-3">Videos</div>
            <h2 className="mb-3" id="yv-title">
              Our Machines in Action
            </h2>
            <p className="mb-0">
              Watch our printing, lamination, slitting, coating and converting machines running in our
              workshop.
            </p>
          </div>
          <div className="mmw-slider">
            <div className="owl-carousel yv-carousel">
              <div className="yv-card">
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
                <h3>Rotogravure Printing Machine</h3>
              </div>
              <div className="yv-card">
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
                <h3>Lamination Machine</h3>
              </div>
              <div className="yv-card">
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
                <h3>Slitting and Rewinding Machine</h3>
              </div>
              <div className="yv-card">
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
                <h3>Coating Machine</h3>
              </div>
              <div className="yv-card">
                <div className="yv-frame">
                  <button
                    type="button"
                    className="yv-play yt-face"
                    data-yt="U2Qhx2OzrBc"
                    aria-label="Play video: Flexographic Printing Machine"
                  >
                    <img
                      src="https://i.ytimg.com/vi/U2Qhx2OzrBc/hqdefault.jpg"
                      alt="Flexographic Printing Machine video"
                      width="480"
                      height="360"
                      loading="lazy"
                      title="Flexographic Printing Machine video"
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
                        <b>Flexographic Printing Machine</b>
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
                <h3>Flexographic Printing Machine</h3>
              </div>
              <div className="yv-card">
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
                <h3>Paper Bag Making Machine</h3>
              </div>
              <div className="yv-card">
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
                <h3>Metalized Film Transparent Window Machine</h3>
              </div>
              <div className="yv-card">
                <div className="yv-frame">
                  <button
                    type="button"
                    className="yv-play yt-face"
                    data-yt="NPSdDU1fLU4"
                    aria-label="Play video: Roll to Sheet Cutting Machine"
                  >
                    <img
                      src="https://i.ytimg.com/vi/NPSdDU1fLU4/hqdefault.jpg"
                      alt="Roll to Sheet Cutting Machine video"
                      width="480"
                      height="360"
                      loading="lazy"
                      title="Roll to Sheet Cutting Machine video"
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
                        <b>Roll to Sheet Cutting Machine</b>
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
                <h3>Roll to Sheet Cutting Machine</h3>
              </div>
              <div className="yv-card">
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
                <h3>Embossing Machine</h3>
              </div>
              <div className="yv-card">
                <div className="yv-frame">
                  <button
                    type="button"
                    className="yv-play yt-face"
                    data-yt="cNE7uvW7V8g"
                    aria-label="Play video: Rewinding Machine"
                  >
                    <img
                      src="https://i.ytimg.com/vi/cNE7uvW7V8g/hqdefault.jpg"
                      alt="Rewinding Machine video"
                      width="480"
                      height="360"
                      loading="lazy"
                      title="Rewinding Machine video"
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
                        <b>Rewinding Machine</b>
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
                <h3>Rewinding Machine</h3>
              </div>
              <div className="yv-card">
                <div className="yv-frame">
                  <button
                    type="button"
                    className="yv-play yt-face"
                    data-yt="UTK0pmztWtk"
                    aria-label="Play video: Tissue Paper Making Machine"
                  >
                    <img
                      src="https://i.ytimg.com/vi/UTK0pmztWtk/hqdefault.jpg"
                      alt="Tissue Paper Making Machine video"
                      width="480"
                      height="360"
                      loading="lazy"
                      title="Tissue Paper Making Machine video"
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
                        <b>Tissue Paper Making Machine</b>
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
                <h3>Tissue Paper Making Machine</h3>
              </div>
              <div className="yv-card">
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
                <h3>Toilet Roll Making Machine</h3>
              </div>
              <div className="yv-card">
                <div className="yv-frame">
                  <button
                    type="button"
                    className="yv-play yt-face"
                    data-yt="KPLtrUglCbk"
                    aria-label="Play video: Pharmaceutical Foil Printing Machine"
                  >
                    <img
                      src="https://i.ytimg.com/vi/KPLtrUglCbk/hqdefault.jpg"
                      alt="Pharmaceutical Foil Printing Machine video"
                      width="480"
                      height="360"
                      loading="lazy"
                      title="Pharmaceutical Foil Printing Machine video"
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
                        <b>Pharmaceutical Foil Printing Machine</b>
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
                <h3>Pharmaceutical Foil Printing Machine</h3>
              </div>
            </div>
            <div className="sl-nav">
              <button type="button" className="sl-btn yv-prev" aria-label="Previous video">
                <i className="fas fa-arrow-left"></i>
              </button>{' '}
              <button type="button" className="sl-btn yv-next" aria-label="Next video">
                <i className="fas fa-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="container-fluid fv-section py-5" id="faq" aria-labelledby="faq-title">
        <div className="container py-5">
          <div className="row g-5">
            <div className="col-lg-6">
              <div className="eyebrow fv-eyebrow">FAQ</div>
              <h2 className="fv-title" id="faq-title">
                {'Frequently Asked '}
                <span>Questions</span>
              </h2>
              <p className="fv-lead">Quick answers about our printing, packaging and converting machines.</p>
              <div className="accordion" id="faqAcc">
                <div className="accordion-item">
                  <h3 className="accordion-header" id="fq0h">
                    <button
                      className="accordion-button"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#fq0"
                      aria-expanded="true"
                      aria-controls="fq0"
                    >
                      What machines does Mohindra Machine manufacture?
                    </button>
                  </h3>
                  <div
                    id="fq0"
                    className="accordion-collapse collapse show"
                    aria-labelledby="fq0h"
                    data-bs-parent="#faqAcc"
                  >
                    <div className="accordion-body">
                      We manufacture rotogravure printing, lamination, coating, slitting and rewinding,
                      flexographic printing, paper bag making, metalized film window, roll to sheet cutting,
                      embossing, rewinding, tissue paper, toilet roll and pouch making machines.
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h3 className="accordion-header" id="fq1h">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#fq1"
                      aria-expanded="false"
                      aria-controls="fq1"
                    >
                      Can the machine be customised for my web width and speed?
                    </button>
                  </h3>
                  <div
                    id="fq1"
                    className="accordion-collapse collapse"
                    aria-labelledby="fq1h"
                    data-bs-parent="#faqAcc"
                  >
                    <div className="accordion-body">
                      Yes. Every machine is built to order. We match web width, number of colours, speed,
                      drying system and automation level to your material and output.
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h3 className="accordion-header" id="fq2h">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#fq2"
                      aria-expanded="false"
                      aria-controls="fq2"
                    >
                      Do you provide installation and training?
                    </button>
                  </h3>
                  <div
                    id="fq2"
                    className="accordion-collapse collapse"
                    aria-labelledby="fq2h"
                    data-bs-parent="#faqAcc"
                  >
                    <div className="accordion-body">
                      Yes. Our technicians install and commission the machine at your plant, run trial
                      production and train your operators before handover.
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h3 className="accordion-header" id="fq3h">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#fq3"
                      aria-expanded="false"
                      aria-controls="fq3"
                    >
                      Do you export machines outside India?
                    </button>
                  </h3>
                  <div
                    id="fq3"
                    className="accordion-collapse collapse"
                    aria-labelledby="fq3h"
                    data-bs-parent="#faqAcc"
                  >
                    <div className="accordion-body">
                      Yes. We supply machines to customers outside India and provide export packing,
                      documentation and remote support.
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h3 className="accordion-header" id="fq4h">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#fq4"
                      aria-expanded="false"
                      aria-controls="fq4"
                    >
                      Can I see the machine running before I order?
                    </button>
                  </h3>
                  <div
                    id="fq4"
                    className="accordion-collapse collapse"
                    aria-labelledby="fq4h"
                    data-bs-parent="#faqAcc"
                  >
                    <div className="accordion-body">
                      Yes. You can watch our machine videos on YouTube, or visit our Delhi workshop to see a
                      machine running on your material.
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h3 className="accordion-header" id="fq5h">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#fq5"
                      aria-expanded="false"
                      aria-controls="fq5"
                    >
                      How do I get a price quotation?
                    </button>
                  </h3>
                  <div
                    id="fq5"
                    className="accordion-collapse collapse"
                    aria-labelledby="fq5h"
                    data-bs-parent="#faqAcc"
                  >
                    <div className="accordion-body">
                      Fill in the enquiry form or call or WhatsApp +91 99884 40777 with your material, web
                      width and required output. We reply within one working day.
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 fq-art">
              <img
                src="/images/faq-character.svg"
                alt="Engineer with questions about printing and packaging machines"
                loading="lazy"
                width="480"
                height="560"
                title="Engineer with questions about printing and packaging machines"
              />
            </div>
          </div>
        </div>
      </section>
      <div className="container-fluid testimonial py-5">
        <div className="container py-5">
          <div className="mx-auto text-center mb-5" style={{ maxWidth: '900px' }}>
            <div className="eyebrow section-title px-3">Testimonial</div>
            <h2 className="mb-0">What Our Customers Say</h2>
          </div>
          <div className="testimonial-carousel owl-carousel">
            <div className="testimonial-item text-center rounded pb-4">
              <div className="testimonial-comment bg-light rounded p-4">
                <p className="text-center mb-5">
                  Customer review goes here. Ask your customer for 2–3 lines about the machine they bought,
                  print quality, and the support they received from your team.
                </p>
              </div>
              <div className="testimonial-img p-1">
                <img
                  loading="lazy"
                  src="/images/favicon-160.webp"
                  width="160"
                  height="160"
                  className="img-fluid rounded-circle"
                  alt="Customer"
                  title="Customer"
                />
              </div>
              <div style={{ marginTop: '-35px' }}>
                <h3 className="mb-0">Customer Name</h3>
                <p className="mb-0">Company, City</p>
                <div className="d-flex justify-content-center">
                  <i className="fas fa-star text-primary"></i> <i className="fas fa-star text-primary"></i>{' '}
                  <i className="fas fa-star text-primary"></i> <i className="fas fa-star text-primary"></i>{' '}
                  <i className="fas fa-star text-primary"></i>
                </div>
              </div>
            </div>
            <div className="testimonial-item text-center rounded pb-4">
              <div className="testimonial-comment bg-light rounded p-4">
                <p className="text-center mb-5">
                  Customer review goes here. Ask your customer for 2–3 lines about the machine they bought,
                  print quality, and the support they received from your team.
                </p>
              </div>
              <div className="testimonial-img p-1">
                <img
                  loading="lazy"
                  src="/images/favicon-160.webp"
                  width="160"
                  height="160"
                  className="img-fluid rounded-circle"
                  alt="Customer"
                  title="Customer"
                />
              </div>
              <div style={{ marginTop: '-35px' }}>
                <h3 className="mb-0">Customer Name</h3>
                <p className="mb-0">Company, City</p>
                <div className="d-flex justify-content-center">
                  <i className="fas fa-star text-primary"></i> <i className="fas fa-star text-primary"></i>{' '}
                  <i className="fas fa-star text-primary"></i> <i className="fas fa-star text-primary"></i>{' '}
                  <i className="fas fa-star text-primary"></i>
                </div>
              </div>
            </div>
            <div className="testimonial-item text-center rounded pb-4">
              <div className="testimonial-comment bg-light rounded p-4">
                <p className="text-center mb-5">
                  Customer review goes here. Ask your customer for 2–3 lines about the machine they bought,
                  print quality, and the support they received from your team.
                </p>
              </div>
              <div className="testimonial-img p-1">
                <img
                  loading="lazy"
                  src="/images/favicon-160.webp"
                  width="160"
                  height="160"
                  className="img-fluid rounded-circle"
                  alt="Customer"
                  title="Customer"
                />
              </div>
              <div style={{ marginTop: '-35px' }}>
                <h3 className="mb-0">Customer Name</h3>
                <p className="mb-0">Company, City</p>
                <div className="d-flex justify-content-center">
                  <i className="fas fa-star text-primary"></i> <i className="fas fa-star text-primary"></i>{' '}
                  <i className="fas fa-star text-primary"></i> <i className="fas fa-star text-primary"></i>{' '}
                  <i className="fas fa-star text-primary"></i>
                </div>
              </div>
            </div>
            <div className="testimonial-item text-center rounded pb-4">
              <div className="testimonial-comment bg-light rounded p-4">
                <p className="text-center mb-5">
                  Customer review goes here. Ask your customer for 2–3 lines about the machine they bought,
                  print quality, and the support they received from your team.
                </p>
              </div>
              <div className="testimonial-img p-1">
                <img
                  loading="lazy"
                  src="/images/favicon-160.webp"
                  width="160"
                  height="160"
                  className="img-fluid rounded-circle"
                  alt="Customer"
                  title="Customer"
                />
              </div>
              <div style={{ marginTop: '-35px' }}>
                <h3 className="mb-0">Customer Name</h3>
                <p className="mb-0">Company, City</p>
                <div className="d-flex justify-content-center">
                  <i className="fas fa-star text-primary"></i> <i className="fas fa-star text-primary"></i>{' '}
                  <i className="fas fa-star text-primary"></i> <i className="fas fa-star text-primary"></i>{' '}
                  <i className="fas fa-star text-primary"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
