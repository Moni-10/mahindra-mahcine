import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Thank You | Mohindra Machine',
  description: 'Thank you for your enquiry. The Mohindra Machine team will contact you shortly.',
  path: '/thank-you',
  image: '/images/machines/rotogravure-printing-machines.webp',
  noindex: true,
});

export default function ThankYouPage() {
  return (
    <>
      <style>
        {
          '.mmw-topbar,.mmw-header,.mmw-footer2,.back-to-top,.msd{display:none!important}body{background:var(--mmw-cream)}.ty-sec{min-height:100vh;display:flex;align-items:center}.ty-sec>.container{width:100%}'
        }
      </style>
      <section className="ty-sec">
        <div className="container">
          <div className="ty-card">
            <span className="ty-ico">
              <i className="fas fa-check"></i>
            </span>
            <h2>Your enquiry has been received</h2>
            <p>
              Thank you for contacting Mohindra Machine. Our team will get back to you shortly, usually within
              one working day.
            </p>
            <div className="ty-btns">
              <a href="/" className="pd-btn pd-btn-gold" title="Back to Home">
                <i className="fas fa-home"></i>
                {' Back to Home'}
              </a>
              <a href="/our-machines" className="pd-btn pd-btn-line" title="View All Machines">
                <i className="fas fa-th-large"></i>
                {' View All Machines'}
              </a>
            </div>
            <div className="ty-help">
              <h3>Need immediate assistance?</h3>
              <a href="tel:+919988440777" title="+91 99884 40777">
                <i className="fas fa-phone-alt"></i> +91 99884 40777
              </a>
              <a href="https://wa.me/919988440777" target="_blank" rel="noopener" title="WhatsApp">
                <i className="fab fa-whatsapp"></i>
                {' WhatsApp'}
              </a>
              <a href="mailto:info@mohindraroto.com" title="info@mohindraroto.com">
                <i className="fas fa-envelope"></i> info@mohindraroto.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
