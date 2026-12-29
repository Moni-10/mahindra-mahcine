import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Printing & Packaging Machinery Exhibitions and Events',
  description:
    'Explore our participation in printing and packaging exhibitions, industrial trade shows, machinery demonstrations and manufacturing events in India.',
  keywords:
    'printing machinery exhibition, packaging machinery exhibition, industrial machinery events, printing trade show India, packaging exhibition India, machine demonstration, printing and packaging expo',
  path: '/exhibition-events',
  image: '/images/machines/rotogravure-printing-machines.webp',
});

export default function ExhibitionEventsPage() {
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
              name: 'Exhibitions & Events',
              item: 'https://www.mahindramachine.com/exhibition-events',
            },
          ],
        }}
      />
      <div className="mmw-page-hero">
        <div className="container">
          <h1>{'Exhibitions & Events'}</h1>
          <div className="crumb">
            <a href="/" title="Home">
              Home
            </a>
            <i className="fas fa-chevron-right"></i>
            <span>{'Exhibitions & Events'}</span>
          </div>
        </div>
      </div>
      <div className="container-fluid ex-section py-5" id="events">
        <div className="container py-5">
          <div className="mx-auto text-center mb-5" style={{ maxWidth: '900px' }}>
            <div className="eyebrow section-title px-3">{'Exhibitions & Events'}</div>
            <h2 className="mb-4">Our Presence Across Global Exhibitions</h2>
            <p className="mb-0">
              At Mohindra Machine, we actively participate in leading national and international exhibitions
              to present our latest machinery innovations, connect with industry professionals, and explore
              new business opportunities.
            </p>
          </div>
          <ul className="nav ex-tabs justify-content-center mb-5" role="tablist">
            <li className="nav-item" role="presentation">
              <a
                className="nav-link active"
                data-bs-toggle="pill"
                href="#ex-past"
                role="tab"
                title="Past Exhibitions"
              >
                <i className="fas fa-history me-2"></i>Past Exhibitions
              </a>
            </li>
            <li className="nav-item" role="presentation">
              <a
                className="nav-link"
                data-bs-toggle="pill"
                href="#ex-upcoming"
                role="tab"
                title="Upcoming Exhibitions"
              >
                <i className="fas fa-calendar-plus me-2"></i>Upcoming Exhibitions
              </a>
            </li>
            <li className="nav-item" role="presentation">
              <a
                className="nav-link"
                data-bs-toggle="pill"
                href="#ex-ongoing"
                role="tab"
                title="Ongoing Exhibitions"
              >
                <i className="fas fa-broadcast-tower me-2"></i>Ongoing Exhibitions
              </a>
            </li>
          </ul>
          <div className="tab-content">
            <div id="ex-past" className="tab-pane fade show active" role="tabpanel">
              <div className="ex-event row g-0 align-items-stretch">
                <div className="col-lg-6">
                  <div className="ex-event-img">
                    <img
                      src="/images/events/mmw-exhibition.webp"
                      alt="Mohindra Machine at PharmaTech Expo 2026, Chandigarh"
                      width="720"
                      height="960"
                      title="Mohindra Machine at PharmaTech Expo 2026, Chandigarh"
                    />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="ex-event-body">
                    <span className="ex-tag">
                      <i className="fas fa-check-circle me-2"></i>Successfully Completed
                    </span>
                    <h3>PharmaTech Expo 2026, Chandigarh</h3>
                    <p>
                      The exhibition was a great success, where we demonstrated our advanced pharma foil
                      printing machines and engaged with industry professionals for customized solutions.
                    </p>
                    <ul className="ex-meta">
                      <li>
                        <i className="fas fa-store"></i>
                        <div>
                          <small>Stall No</small>F69
                        </div>
                      </li>
                      <li>
                        <i className="fas fa-warehouse"></i>
                        <div>
                          <small>Hall No</small>1
                        </div>
                      </li>
                      <li>
                        <i className="fas fa-map-marker-alt"></i>
                        <div>
                          <small>Location</small>Parade Ground, Sector 17, Chandigarh
                        </div>
                      </li>
                      <li>
                        <i className="fas fa-calendar-alt"></i>
                        <div>
                          <small>Dates</small>9th – 11th April 2026
                        </div>
                      </li>
                    </ul>
                    <div className="d-flex flex-wrap gap-3">
                      <a href="#ex-past" className="hx-btn-gold" data-click=".ex-photo" title="View Photos">
                        <i className="fas fa-images me-2"></i>View Photos
                      </a>{' '}
                      <a href="#ex-video" className="hx-btn-line" title="Watch Video">
                        <i className="fas fa-play-circle me-2"></i>Watch Video
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="ex-subhead">
                <h4>
                  <i className="fas fa-camera me-2"></i>Exhibition Photos
                </h4>
                <div className="ex-nav">
                  <button type="button" className="ex-prev" aria-label="Previous photos">
                    <i className="fas fa-arrow-left"></i>
                  </button>{' '}
                  <button type="button" className="ex-next" aria-label="Next photos">
                    <i className="fas fa-arrow-right"></i>
                  </button>
                </div>
              </div>
              <div className="ex-photos owl-carousel">
                <a
                  href="/images/events/pharmatech-2026-01.webp"
                  data-lightbox="pharmatech-2026"
                  data-title="PharmaTech Expo 2026, Chandigarh"
                  className="ex-photo"
                  title="PharmaTech Expo 2026, Chandigarh"
                >
                  <img
                    src="/images/events/pharmatech-2026-01.webp"
                    loading="lazy"
                    alt="Mohindra Machine stall at PharmaTech Expo 2026"
                    title="Mohindra Machine stall at PharmaTech Expo 2026"
                  />
                  <span>
                    <i className="fas fa-search-plus"></i>
                  </span>
                </a>{' '}
                <a
                  href="/images/events/pharmatech-2026-02.webp"
                  data-lightbox="pharmatech-2026"
                  data-title="PharmaTech Expo 2026, Chandigarh"
                  className="ex-photo"
                  title="PharmaTech Expo 2026, Chandigarh"
                >
                  <img
                    src="/images/events/pharmatech-2026-02.webp"
                    loading="lazy"
                    alt="Mohindra Machine stall at PharmaTech Expo 2026"
                    title="Mohindra Machine stall at PharmaTech Expo 2026"
                  />
                  <span>
                    <i className="fas fa-search-plus"></i>
                  </span>
                </a>{' '}
                <a
                  href="/images/events/pharmatech-2026-03.webp"
                  data-lightbox="pharmatech-2026"
                  data-title="PharmaTech Expo 2026, Chandigarh"
                  className="ex-photo"
                  title="PharmaTech Expo 2026, Chandigarh"
                >
                  <img
                    src="/images/events/pharmatech-2026-03.webp"
                    loading="lazy"
                    alt="Mohindra Machine stall at PharmaTech Expo 2026"
                    title="Mohindra Machine stall at PharmaTech Expo 2026"
                  />
                  <span>
                    <i className="fas fa-search-plus"></i>
                  </span>
                </a>{' '}
                <a
                  href="/images/events/pharmatech-2026-04.webp"
                  data-lightbox="pharmatech-2026"
                  data-title="PharmaTech Expo 2026, Chandigarh"
                  className="ex-photo"
                  title="PharmaTech Expo 2026, Chandigarh"
                >
                  <img
                    src="/images/events/pharmatech-2026-04.webp"
                    loading="lazy"
                    alt="Mohindra Machine stall at PharmaTech Expo 2026"
                    title="Mohindra Machine stall at PharmaTech Expo 2026"
                  />
                  <span>
                    <i className="fas fa-search-plus"></i>
                  </span>
                </a>{' '}
                <a
                  href="/images/events/pharmatech-2026-05.webp"
                  data-lightbox="pharmatech-2026"
                  data-title="PharmaTech Expo 2026, Chandigarh"
                  className="ex-photo"
                  title="PharmaTech Expo 2026, Chandigarh"
                >
                  <img
                    src="/images/events/pharmatech-2026-05.webp"
                    loading="lazy"
                    alt="Mohindra Machine stall at PharmaTech Expo 2026"
                    title="Mohindra Machine stall at PharmaTech Expo 2026"
                  />
                  <span>
                    <i className="fas fa-search-plus"></i>
                  </span>
                </a>{' '}
                <a
                  href="/images/events/pharmatech-2026-06.webp"
                  data-lightbox="pharmatech-2026"
                  data-title="PharmaTech Expo 2026, Chandigarh"
                  className="ex-photo"
                  title="PharmaTech Expo 2026, Chandigarh"
                >
                  <img
                    src="/images/events/pharmatech-2026-06.webp"
                    loading="lazy"
                    alt="Mohindra Machine stall at PharmaTech Expo 2026"
                    title="Mohindra Machine stall at PharmaTech Expo 2026"
                  />
                  <span>
                    <i className="fas fa-search-plus"></i>
                  </span>
                </a>{' '}
                <a
                  href="/images/events/pharmatech-2026-07.webp"
                  data-lightbox="pharmatech-2026"
                  data-title="PharmaTech Expo 2026, Chandigarh"
                  className="ex-photo"
                  title="PharmaTech Expo 2026, Chandigarh"
                >
                  <img
                    src="/images/events/pharmatech-2026-07.webp"
                    loading="lazy"
                    alt="Mohindra Machine stall at PharmaTech Expo 2026"
                    title="Mohindra Machine stall at PharmaTech Expo 2026"
                  />
                  <span>
                    <i className="fas fa-search-plus"></i>
                  </span>
                </a>{' '}
                <a
                  href="/images/events/pharmatech-2026-08.webp"
                  data-lightbox="pharmatech-2026"
                  data-title="PharmaTech Expo 2026, Chandigarh"
                  className="ex-photo"
                  title="PharmaTech Expo 2026, Chandigarh"
                >
                  <img
                    src="/images/events/pharmatech-2026-08.webp"
                    loading="lazy"
                    alt="Mohindra Machine stall at PharmaTech Expo 2026"
                    title="Mohindra Machine stall at PharmaTech Expo 2026"
                  />
                  <span>
                    <i className="fas fa-search-plus"></i>
                  </span>
                </a>{' '}
                <a
                  href="/images/events/pharmatech-2026-09.webp"
                  data-lightbox="pharmatech-2026"
                  data-title="PharmaTech Expo 2026, Chandigarh"
                  className="ex-photo"
                  title="PharmaTech Expo 2026, Chandigarh"
                >
                  <img
                    src="/images/events/pharmatech-2026-09.webp"
                    loading="lazy"
                    alt="Mohindra Machine stall at PharmaTech Expo 2026"
                    title="Mohindra Machine stall at PharmaTech Expo 2026"
                  />
                  <span>
                    <i className="fas fa-search-plus"></i>
                  </span>
                </a>{' '}
                <a
                  href="/images/events/pharmatech-2026-10.webp"
                  data-lightbox="pharmatech-2026"
                  data-title="PharmaTech Expo 2026, Chandigarh"
                  className="ex-photo"
                  title="PharmaTech Expo 2026, Chandigarh"
                >
                  <img
                    src="/images/events/pharmatech-2026-10.webp"
                    loading="lazy"
                    alt="Mohindra Machine stall at PharmaTech Expo 2026"
                    title="Mohindra Machine stall at PharmaTech Expo 2026"
                  />
                  <span>
                    <i className="fas fa-search-plus"></i>
                  </span>
                </a>{' '}
                <a
                  href="/images/events/pharmatech-2026-11.webp"
                  data-lightbox="pharmatech-2026"
                  data-title="PharmaTech Expo 2026, Chandigarh"
                  className="ex-photo"
                  title="PharmaTech Expo 2026, Chandigarh"
                >
                  <img
                    src="/images/events/pharmatech-2026-11.webp"
                    loading="lazy"
                    alt="Mohindra Machine stall at PharmaTech Expo 2026"
                    title="Mohindra Machine stall at PharmaTech Expo 2026"
                  />
                  <span>
                    <i className="fas fa-search-plus"></i>
                  </span>
                </a>{' '}
                <a
                  href="/images/events/pharmatech-2026-12.webp"
                  data-lightbox="pharmatech-2026"
                  data-title="PharmaTech Expo 2026, Chandigarh"
                  className="ex-photo"
                  title="PharmaTech Expo 2026, Chandigarh"
                >
                  <img
                    src="/images/events/pharmatech-2026-12.webp"
                    loading="lazy"
                    alt="Mohindra Machine stall at PharmaTech Expo 2026"
                    title="Mohindra Machine stall at PharmaTech Expo 2026"
                  />
                  <span>
                    <i className="fas fa-search-plus"></i>
                  </span>
                </a>{' '}
                <a
                  href="/images/events/pharmatech-2026-13.webp"
                  data-lightbox="pharmatech-2026"
                  data-title="PharmaTech Expo 2026, Chandigarh"
                  className="ex-photo"
                  title="PharmaTech Expo 2026, Chandigarh"
                >
                  <img
                    src="/images/events/pharmatech-2026-13.webp"
                    loading="lazy"
                    alt="Mohindra Machine stall at PharmaTech Expo 2026"
                    title="Mohindra Machine stall at PharmaTech Expo 2026"
                  />
                  <span>
                    <i className="fas fa-search-plus"></i>
                  </span>
                </a>{' '}
                <a
                  href="/images/events/pharmatech-2026-14.webp"
                  data-lightbox="pharmatech-2026"
                  data-title="PharmaTech Expo 2026, Chandigarh"
                  className="ex-photo"
                  title="PharmaTech Expo 2026, Chandigarh"
                >
                  <img
                    src="/images/events/pharmatech-2026-14.webp"
                    loading="lazy"
                    alt="Mohindra Machine stall at PharmaTech Expo 2026"
                    title="Mohindra Machine stall at PharmaTech Expo 2026"
                  />
                  <span>
                    <i className="fas fa-search-plus"></i>
                  </span>
                </a>{' '}
                <a
                  href="/images/events/pharmatech-2026-15.webp"
                  data-lightbox="pharmatech-2026"
                  data-title="PharmaTech Expo 2026, Chandigarh"
                  className="ex-photo"
                  title="PharmaTech Expo 2026, Chandigarh"
                >
                  <img
                    src="/images/events/pharmatech-2026-15.webp"
                    loading="lazy"
                    alt="Mohindra Machine stall at PharmaTech Expo 2026"
                    title="Mohindra Machine stall at PharmaTech Expo 2026"
                  />
                  <span>
                    <i className="fas fa-search-plus"></i>
                  </span>
                </a>{' '}
                <a
                  href="/images/events/pharmatech-2026-16.webp"
                  data-lightbox="pharmatech-2026"
                  data-title="PharmaTech Expo 2026, Chandigarh"
                  className="ex-photo"
                  title="PharmaTech Expo 2026, Chandigarh"
                >
                  <img
                    src="/images/events/pharmatech-2026-16.webp"
                    loading="lazy"
                    alt="Mohindra Machine stall at PharmaTech Expo 2026"
                    title="Mohindra Machine stall at PharmaTech Expo 2026"
                  />
                  <span>
                    <i className="fas fa-search-plus"></i>
                  </span>
                </a>{' '}
                <a
                  href="/images/events/pharmatech-2026-17.webp"
                  data-lightbox="pharmatech-2026"
                  data-title="PharmaTech Expo 2026, Chandigarh"
                  className="ex-photo"
                  title="PharmaTech Expo 2026, Chandigarh"
                >
                  <img
                    src="/images/events/pharmatech-2026-17.webp"
                    loading="lazy"
                    alt="Mohindra Machine stall at PharmaTech Expo 2026"
                    title="Mohindra Machine stall at PharmaTech Expo 2026"
                  />
                  <span>
                    <i className="fas fa-search-plus"></i>
                  </span>
                </a>{' '}
                <a
                  href="/images/events/pharmatech-2026-18.webp"
                  data-lightbox="pharmatech-2026"
                  data-title="PharmaTech Expo 2026, Chandigarh"
                  className="ex-photo"
                  title="PharmaTech Expo 2026, Chandigarh"
                >
                  <img
                    src="/images/events/pharmatech-2026-18.webp"
                    loading="lazy"
                    alt="Mohindra Machine stall at PharmaTech Expo 2026"
                    title="Mohindra Machine stall at PharmaTech Expo 2026"
                  />
                  <span>
                    <i className="fas fa-search-plus"></i>
                  </span>
                </a>{' '}
                <a
                  href="/images/events/pharmatech-2026-19.webp"
                  data-lightbox="pharmatech-2026"
                  data-title="PharmaTech Expo 2026, Chandigarh"
                  className="ex-photo"
                  title="PharmaTech Expo 2026, Chandigarh"
                >
                  <img
                    src="/images/events/pharmatech-2026-19.webp"
                    loading="lazy"
                    alt="Mohindra Machine stall at PharmaTech Expo 2026"
                    title="Mohindra Machine stall at PharmaTech Expo 2026"
                  />
                  <span>
                    <i className="fas fa-search-plus"></i>
                  </span>
                </a>
              </div>
              <div className="row g-4 mt-4 align-items-stretch" id="ex-video">
                <div className="col-lg-7">
                  <div className="ex-video">
                    <video
                      controls
                      preload="none"
                      playsInline
                      poster="/images/events/pharmatech-2026-01.webp"
                    >
                      <source src="/images/events/pharmatech-2026-video.mp4" type="video/mp4" />
                    </video>
                    <div className="ex-video-cap">
                      <i className="fas fa-video me-2"></i>Live machine demonstration – 10 April 2026
                    </div>
                  </div>
                </div>
                <div className="col-lg-5">
                  <div className="ex-meet">
                    <div className="ex-meet-text">
                      <span className="ex-eyebrow">Meet Us in Person</span>
                      <h3>{'Delivering Engineering Solutions for Pharma & Packaging'}</h3>
                      <p>
                        Experience live machine demonstrations and talk to our experts at our next exhibition.
                      </p>
                      <a href="tel:+919988440777" className="ex-call" title="+91 99884 40777">
                        <i className="fas fa-phone-alt me-2"></i>+91 99884 40777
                      </a>
                    </div>
                    <img
                      src="/images/events/team-expo.webp"
                      alt="Mohindra Machine team"
                      className="ex-meet-img"
                      loading="lazy"
                      title="Mohindra Machine team"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div id="ex-upcoming" className="tab-pane fade" role="tabpanel">
              <div className="ex-empty">
                <div className="ic">
                  <i className="fas fa-calendar-alt"></i>
                </div>
                <h3>No Upcoming Events Right Now</h3>
                <p>
                  Currently, there are no scheduled upcoming exhibitions. We regularly participate in leading
                  trade shows and industry expos across India and international markets.
                </p>
                <p>
                  New event details will be updated here soon. Keep visiting this page or get in touch with us
                  to receive early updates about our next exhibition.
                </p>
                <p className="fw-medium">We look forward to meeting you at our next event.</p>
                <div className="d-flex flex-wrap gap-3 justify-content-center mt-4">
                  <a href="/#quote" className="hx-btn-gold" title="Contact Us">
                    {'Contact Us '}
                    <i className="fas fa-arrow-right ms-2"></i>
                  </a>{' '}
                  <a
                    href="https://wa.me/919988440777?text=Please%20share%20updates%20about%20your%20next%20exhibition"
                    target="_blank"
                    rel="noopener"
                    className="hx-btn-line"
                    title="Get Event Updates"
                  >
                    <i className="fab fa-whatsapp me-2"></i>Get Event Updates
                  </a>
                </div>
              </div>
            </div>
            <div id="ex-ongoing" className="tab-pane fade" role="tabpanel">
              <div className="ex-empty">
                <div className="ic">
                  <i className="fas fa-broadcast-tower"></i>
                </div>
                <h3>No Ongoing Exhibitions at the Moment</h3>
                <p>
                  We are not currently participating in any live exhibitions. However, our team is actively
                  preparing for upcoming industry events to showcase our latest innovations in printing and
                  packaging machinery.
                </p>
                <p>
                  Stay connected with us for updates on our next exhibition where you can experience live
                  machine demonstrations and meet our experts in person.
                </p>
                <p className="fw-medium">
                  Follow us or contact us to stay informed about our next live event.
                </p>
                <div className="d-flex flex-wrap gap-3 justify-content-center mt-4">
                  <a href="/#quote" className="hx-btn-gold" title="Contact Us">
                    {'Contact Us '}
                    <i className="fas fa-arrow-right ms-2"></i>
                  </a>{' '}
                  <a
                    href="https://wa.me/919988440777?text=Please%20share%20updates%20about%20your%20next%20exhibition"
                    target="_blank"
                    rel="noopener"
                    className="hx-btn-line"
                    title="Get Event Updates"
                  >
                    <i className="fab fa-whatsapp me-2"></i>Get Event Updates
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
