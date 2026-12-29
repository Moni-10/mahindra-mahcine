import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Contact Us | Printing & Packaging Machine Manufacturer India',
  description:
    'Contact our team for printing and packaging machine prices, technical specifications, quotations, manufacturing requirements and after-sales support.',
  keywords:
    'printing machine enquiry, packaging machine quotation, industrial machine supplier, machine manufacturer Delhi, printing machine price, packaging machinery contact, industrial machinery sales',
  path: '/contact',
  image: '/images/machines/rotogravure-printing-machines.webp',
});

export default function ContactPage() {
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
              name: 'Contact Us',
              item: 'https://www.mahindramachine.com/contact',
            },
          ],
        }}
      />
      <div className="mmw-page-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Tell us your requirement and get specifications and a quotation.</p>
          <div className="crumb">
            <a href="/" title="Home">
              Home
            </a>
            <i className="fas fa-chevron-right"></i>
            <span>Contact</span>
          </div>
        </div>
      </div>
      <section className="container-fluid pg-sec pg-white" aria-labelledby="cc-title">
        <div className="container">
          <div className="pg-head">
            <div className="eyebrow section-title px-3">Get In Touch</div>
            <h2 className="mb-3" id="cc-title">
              Mohindra Machine
            </h2>
            <p className="mb-0">
              Tell us about your requirement and we will respond with specifications and a quotation.
            </p>
          </div>
          <div className="row g-4">
            <div className="col-sm-6 col-lg-3">
              <a className="cc-card" href="tel:+919988440777" title="Call / WhatsApp +91 99884 40777">
                <span>
                  <i className="fas fa-phone-alt"></i>
                </span>
                <h3>Call / WhatsApp</h3>
                <p>+91 99884 40777</p>
              </a>
            </div>
            <div className="col-sm-6 col-lg-3">
              <a className="cc-card" href="mailto:info@mohindraroto.com" title="Email info@mohindraroto.com">
                <span>
                  <i className="fas fa-envelope"></i>
                </span>
                <h3>Email</h3>
                <p>info@mohindraroto.com</p>
              </a>
            </div>
            <div className="col-sm-6 col-lg-3">
              <a
                className="cc-card"
                href="https://www.google.com/maps/place/MOHINDRA+MECHANICAL+WORKS/@28.660354,77.1020437,17z/data=!3m1!4b1!4m6!3m5!1s0x390d0480c0000001:0x42074c2c8ead93e9!8m2!3d28.660354!4d77.1020437!16s%2Fg%2F1tptn_d4"
                target="_blank"
                rel="noopener"
                title="Location New Delhi, India · Open in Google Maps"
              >
                <span>
                  <i className="fas fa-map-marker-alt"></i>
                </span>
                <h3>Location</h3>
                <p>New Delhi, India · Open in Google Maps</p>
              </a>
            </div>
            <div className="col-sm-6 col-lg-3">
              <div className="cc-card">
                <span>
                  <i className="fas fa-file-invoice"></i>
                </span>
                <h3>GST No.</h3>
                <p>07AFOPB9017R1ZU</p>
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
      <section className="map-full" aria-label="Location map">
        <iframe
          title="Mohindra Machine location"
          src={'https://maps.google.com/maps?q=28.660354,77.1020437&z=16&output=embed'}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        ></iframe>
      </section>
    </>
  );
}
