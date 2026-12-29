// Footer, back-to-top button and the "Enquire Now" side dock.
export default function Footer() {
  return (
    <>
      <footer className="mmw-footer2">
        <div className="container">
          <div className="f2-cta">
            <div>
              <h2>Need a machine built for your production?</h2>
              <p>Talk to our engineers about your material, width and output.</p>
            </div>
            <div className="f2-cta-btns">
              <a href="tel:+919988440777" className="f2-btn f2-btn-gold" title="+91 99884 40777">
                <i className="fas fa-phone-alt me-2"></i>+91 99884 40777
              </a>{' '}
              <a
                href="https://wa.me/919988440777"
                target="_blank"
                rel="noopener"
                className="f2-btn f2-btn-line"
                title="WhatsApp"
              >
                <i className="fab fa-whatsapp me-2"></i>WhatsApp
              </a>
            </div>
          </div>
          <div className="row g-5 f2-main">
            <div className="col-lg-4 col-md-6">
              <a href="/" className="f2-logo" title="Mohindra Machine logo">
                <img
                  loading="lazy"
                  src="/images/logo-sm.webp"
                  alt="Mohindra Machine logo"
                  width="480"
                  height="321"
                  title="Mohindra Machine logo"
                />
              </a>
              <p className="f2-about">
                With 40+ years of experience, Mohindra Machine, Delhi, manufactures rotogravure printing,
                lamination, slitting and rewinding, coating and paper converting machines for the packaging
                industry.
              </p>
              <p className="f2-gst">
                <i className="fas fa-file-invoice me-2"></i>GSTIN: 07AFOPB9017R1ZU
              </p>
              <div className="f2-social">
                <a
                  href="https://www.facebook.com/mohindramechanicalworksdelhi/"
                  target="_blank"
                  rel="noopener"
                  title="Facebook"
                >
                  <i className="fab fa-facebook-f"></i>
                </a>{' '}
                <a
                  href="https://www.instagram.com/mohindramechanical/"
                  target="_blank"
                  rel="noopener"
                  title="Instagram"
                >
                  <i className="fab fa-instagram"></i>
                </a>{' '}
                <a
                  href="https://www.youtube.com/@mohindramechanicalworks"
                  target="_blank"
                  rel="noopener"
                  title="YouTube"
                >
                  <i className="fab fa-youtube"></i>
                </a>{' '}
                <a
                  href="https://www.linkedin.com/in/mohindraengineeringcompany"
                  target="_blank"
                  rel="noopener"
                  title="LinkedIn"
                >
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
            </div>
            <div className="col-lg-2 col-md-6 col-6">
              <h3>Quick Links</h3>
              <ul className="f2-links">
                <li>
                  <a href="/" title="Home">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/about" title="About Us">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="/our-machines" title="Our Machines">
                    Our Machines
                  </a>
                </li>
                <li>
                  <a href="/exhibition-events" title={'Exhibition & Events'}>
                    {'Exhibition & Events'}
                  </a>
                </li>
                <li>
                  <a href="/gallery" title="Our Gallery">
                    Our Gallery
                  </a>
                </li>
                <li>
                  <a href="/blog" title="Blog">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="/contact" title="Contact Us">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-lg-3 col-md-6 col-6">
              <h3>Our Machines</h3>
              <ul className="f2-links f2-products">
                <li>
                  <a href="#quote" title="Rotogravure Printing Machines">
                    Rotogravure Printing Machines
                  </a>
                </li>
                <li>
                  <a href="#quote" title="Lamination Machines">
                    Lamination Machines
                  </a>
                </li>
                <li>
                  <a href="#quote" title="Coating Machines">
                    Coating Machines
                  </a>
                </li>
                <li>
                  <a href="#quote" title="Slitting And Rewinding Machines">
                    Slitting And Rewinding Machines
                  </a>
                </li>
                <li>
                  <a href="#quote" title="Flexographic Printing Machines">
                    Flexographic Printing Machines
                  </a>
                </li>
                <li>
                  <a href="#quote" title="Paper Bag Making Machines">
                    Paper Bag Making Machines
                  </a>
                </li>
                <li>
                  <a href="#quote" title="Tissue Paper Making Machines">
                    Tissue Paper Making Machines
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-lg-3 col-md-6">
              <h3>Get In Touch</h3>
              <ul className="f2-contact">
                <li>
                  <i className="fas fa-phone-alt"></i>
                  <div>
                    <small>Call Us</small>
                    <a href="tel:+919988440777" title="+91 99884 40777">
                      +91 99884 40777
                    </a>
                  </div>
                </li>
                <li>
                  <i className="fab fa-whatsapp"></i>
                  <div>
                    <small>WhatsApp</small>
                    <a
                      href="https://wa.me/919988440777"
                      target="_blank"
                      rel="noopener"
                      title="+91 99884 40777"
                    >
                      +91 99884 40777
                    </a>
                  </div>
                </li>
                <li>
                  <i className="fas fa-envelope"></i>
                  <div>
                    <small>Email</small>
                    <a href="mailto:info@mohindraroto.com" title="info@mohindraroto.com">
                      info@mohindraroto.com
                    </a>
                  </div>
                </li>
                <li>
                  <i className="fas fa-map-marker-alt"></i>
                  <div>
                    <small>Location</small>
                    <span>Delhi, India</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="f2-bottom">
          <div className="container d-flex flex-wrap justify-content-between gap-2">
            <span>
              {'© 2026 '}
              <a href="/" title="Mohindra Machine">
                Mohindra Machine
              </a>
              . All rights reserved.
            </span>
            <nav className="f2-legal" aria-label="Legal">
              <a href="/disclaimer" title="Disclaimer">
                Disclaimer
              </a>
              <a href="/terms-and-conditions" title={'Terms & Conditions'}>
                {'Terms & Conditions'}
              </a>
              <a href="/privacy-policy" title="Privacy Policy">
                Privacy Policy
              </a>
              <a href="/sitemap" title="Sitemap">
                Sitemap
              </a>
            </nav>
            <span>
              {'Designed & Developed by '}
              <a href="/" title="Mohindra Machine">
                Mohindra Machine
              </a>
            </span>
          </div>
        </div>
      </footer>
      <a
        href="#"
        className="btn btn-primary btn-primary-outline-0 btn-md-square back-to-top"
        aria-label="Back to top"
        title="Back to top"
      >
        <i className="fa fa-arrow-up"></i>
      </a>
      <aside className="msd" id="mmwDock" aria-label="Enquire with us">
        <div className="msd-wrap">
          <div className="msd-panel" id="mmwDockPanel">
            <div className="msd-head">
              <span className="msd-ico">
                <i className="fas fa-headset"></i>
              </span>
              <b>Connect</b>
            </div>
            <ul className="msd-list">
              <li style={{ '--i': '0' }}>
                <a href="tel:+919988440777" style={{ '--c': '#D4A017' }} aria-label="Call Us" title="Call Us">
                  <i className="fas fa-phone-alt"></i>
                  <span>Call Us</span>
                </a>
              </li>
              <li style={{ '--i': '1' }}>
                <a
                  href="https://wa.me/919988440777?text=Hello%20Mohindra%20Mechanical%20Works%2C%0A%0AI%20am%20interested%20in%20your%20machines.%20Please%20share%20the%20price%2C%20specifications%20and%20delivery%20details.%0A%0AMachine%20required%3A%20%0AMy%20city%3A%20%0A%0AThank%20you."
                  target="_blank"
                  rel="noopener"
                  style={{ '--c': '#25D366' }}
                  aria-label="WhatsApp"
                  title="WhatsApp"
                >
                  <i className="fab fa-whatsapp"></i>
                  <span>WhatsApp</span>
                </a>
              </li>
              <li style={{ '--i': '2' }}>
                <a
                  href="mailto:info@mohindraroto.com?subject=Machine%20Enquiry"
                  style={{ '--c': '#EA4335' }}
                  aria-label="Email Us"
                  title="Email Us"
                >
                  <i className="fas fa-envelope"></i>
                  <span>Email Us</span>
                </a>
              </li>
              <li style={{ '--i': '3' }}>
                <a
                  href="https://t.me/MohindraMechanicalWorks"
                  target="_blank"
                  rel="noopener"
                  style={{ '--c': '#229ED9' }}
                  aria-label="Telegram"
                  title="Telegram"
                >
                  <i className="fab fa-telegram-plane"></i>
                  <span>Telegram</span>
                </a>
              </li>
              <li style={{ '--i': '4' }}>
                <a
                  href="viber://chat?number=%2B919988440777"
                  style={{ '--c': '#7360F2' }}
                  aria-label="Viber"
                  title="Viber"
                >
                  <i className="fab fa-viber"></i>
                  <span>Viber</span>
                </a>
              </li>
              <li style={{ '--i': '5' }}>
                <a
                  href="https://line.me/ti/p/X_uQYNJLXf"
                  target="_blank"
                  rel="noopener"
                  style={{ '--c': '#06C755' }}
                  aria-label="LINE"
                  title="LINE"
                >
                  <i className="fab fa-line"></i>
                  <span>LINE</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <button
          type="button"
          className="msd-tab"
          aria-expanded="false"
          aria-controls="mmwDockPanel"
          title="Enquire with us"
        >
          <span className="msd-dot"></span>
          <span className="msd-tab-txt">Enquire Now</span>
          <i className="fas fa-chevron-right msd-chev"></i>
        </button>
      </aside>
      <div id="google_translate_element" style={{ display: 'none' }}></div>
    </>
  );
}
