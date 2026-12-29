import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Sitemap | Mohindra Machine',
  description:
    'Sitemap of the Mohindra Machine website: find every page and every printing, packaging and converting machine we manufacture in one place.',
  keywords:
    'Mohindra Machine sitemap,printing machines list,packaging machines list,converting machines,printing and packaging machine manufacturer India',
  path: '/sitemap',
  image: '/images/machines/rotogravure-printing-machines.webp',
});

export default function SitemapPage() {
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
              name: 'Sitemap',
              item: 'https://www.mahindramachine.com/sitemap',
            },
          ],
        }}
      />
      <div className="mmw-page-hero">
        <div className="container">
          <h1>Sitemap</h1>
          <p>All pages and machines on our website in one place.</p>
          <div className="crumb">
            <a href="/" title="Home">
              Home
            </a>
            <i className="fas fa-chevron-right"></i>
            <span>Sitemap</span>
          </div>
        </div>
      </div>
      <section className="container-fluid pg-sec lg-wrap st-sec">
        <div className="container">
          <div className="pg-head">
            <div className="eyebrow section-title px-3">Sitemap</div>
            <h2 className="mb-3">Every Page on Our Website</h2>
            <p className="mb-0">Find any page or machine quickly.</p>
          </div>
          <nav className="st-tree" aria-label="Sitemap">
            <a href="/" className="st-root" title="Home">
              <img
                src="/images/logo-header.webp"
                alt="Mohindra Machine"
                width="192"
                height="128"
                loading="lazy"
                title="Mohindra Machine"
              />
              <span>
                <b>Home</b>
                <small>mahindramachine.com</small>
              </span>
            </a>
            <ul className="st-branches">
              <li className="st-branch">
                <a href="/" className="st-node" title="Main Pages">
                  <span className="st-ico">
                    <i className="fas fa-home"></i>
                  </span>
                  <b>Main Pages</b>
                  <em>5</em>
                </a>
                <ul className="st-leaves">
                  <li>
                    <a href="/about" title="About Us">
                      <span>About Us</span>
                    </a>
                  </li>
                  <li>
                    <a href="/#services" title="Our Services">
                      <span>Our Services</span>
                    </a>
                  </li>
                  <li>
                    <a href="/blog" title="Blog">
                      <span>Blog</span>
                    </a>
                  </li>
                  <li>
                    <a href="/contact" title="Contact Us">
                      <span>Contact Us</span>
                    </a>
                  </li>
                  <li>
                    <a href="/#quote" title="Request a Quote">
                      <span>Request a Quote</span>
                    </a>
                  </li>
                </ul>
              </li>
              <li className="st-branch st-branch-machines">
                <a href="/our-machines" className="st-node" title="Our Machines">
                  <span className="st-ico">
                    <i className="fas fa-cogs"></i>
                  </span>
                  <b>Our Machines</b>
                  <em>14</em>
                </a>
                <ul className="st-leaves">
                  <li>
                    <a href="/rotogravure-printing-machines-supplier" title="Rotogravure Printing Machine">
                      <img
                        src="/images/machines/sm/rotogravure-printing-machines.webp"
                        alt="Rotogravure Printing Machine by Mohindra Machine"
                        width="54"
                        height="40"
                        loading="lazy"
                        title="Rotogravure Printing Machine by Mohindra Machine"
                      />
                      <span>Rotogravure Printing Machine</span>
                    </a>
                  </li>
                  <li>
                    <a href="/lamination-machines-supplier" title="Lamination Machine">
                      <img
                        src="/images/machines/sm/lamination-machines.webp"
                        alt="Lamination Machine by Mohindra Machine"
                        width="54"
                        height="40"
                        loading="lazy"
                        title="Lamination Machine by Mohindra Machine"
                      />
                      <span>Lamination Machine</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="/slitting-and-rewinding-machines-supplier"
                      title="Slitting and Rewinding Machine"
                    >
                      <img
                        src="/images/machines/sm/slitting-and-rewinding-machines.webp"
                        alt="Slitting and Rewinding Machine by Mohindra Machine"
                        width="54"
                        height="40"
                        loading="lazy"
                        title="Slitting and Rewinding Machine by Mohindra Machine"
                      />
                      <span>Slitting and Rewinding Machine</span>
                    </a>
                  </li>
                  <li>
                    <a href="/coating-machines-supplier" title="Coating Machine">
                      <img
                        src="/images/machines/sm/coating-machines.webp"
                        alt="Coating Machine by Mohindra Machine"
                        width="54"
                        height="40"
                        loading="lazy"
                        title="Coating Machine by Mohindra Machine"
                      />
                      <span>Coating Machine</span>
                    </a>
                  </li>
                  <li>
                    <a href="/flexographic-printing-machines-supplier" title="Flexographic Printing Machine">
                      <img
                        src="/images/machines/sm/flexographic-printing-machines.webp"
                        alt="Flexographic Printing Machine by Mohindra Machine"
                        width="54"
                        height="40"
                        loading="lazy"
                        title="Flexographic Printing Machine by Mohindra Machine"
                      />
                      <span>Flexographic Printing Machine</span>
                    </a>
                  </li>
                  <li>
                    <a href="/paper-bag-making-machines-supplier" title="Paper Bag Making Machine">
                      <img
                        src="/images/machines/sm/paper-bag-making-machines.webp"
                        alt="Paper Bag Making Machine by Mohindra Machine"
                        width="54"
                        height="40"
                        loading="lazy"
                        title="Paper Bag Making Machine by Mohindra Machine"
                      />
                      <span>Paper Bag Making Machine</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="/metalized-film-transparent-window-machine-supplier"
                      title="Metalized Film Transparent Window Machine"
                    >
                      <img
                        src="/images/machines/sm/metalized-film-transparent-window-machine.webp"
                        alt="Metalized Film Transparent Window Machine by Mohindra Machine"
                        width="54"
                        height="40"
                        loading="lazy"
                        title="Metalized Film Transparent Window Machine by Mohindra Machine"
                      />
                      <span>Metalized Film Transparent Window Machine</span>
                    </a>
                  </li>
                  <li>
                    <a href="/roll-to-sheet-cutting-machines-supplier" title="Roll to Sheet Cutting Machine">
                      <img
                        src="/images/machines/sm/roll-to-sheet-cutting-machines.webp"
                        alt="Roll to Sheet Cutting Machine by Mohindra Machine"
                        width="54"
                        height="40"
                        loading="lazy"
                        title="Roll to Sheet Cutting Machine by Mohindra Machine"
                      />
                      <span>Roll to Sheet Cutting Machine</span>
                    </a>
                  </li>
                  <li>
                    <a href="/embossing-machine-supplier" title="Embossing Machine">
                      <img
                        src="/images/machines/sm/embossing-machine.webp"
                        alt="Embossing Machine by Mohindra Machine"
                        width="54"
                        height="40"
                        loading="lazy"
                        title="Embossing Machine by Mohindra Machine"
                      />
                      <span>Embossing Machine</span>
                    </a>
                  </li>
                  <li>
                    <a href="/rewinding-machines-supplier" title="Rewinding Machine">
                      <img
                        src="/images/machines/sm/rewinding-machines.webp"
                        alt="Rewinding Machine by Mohindra Machine"
                        width="54"
                        height="40"
                        loading="lazy"
                        title="Rewinding Machine by Mohindra Machine"
                      />
                      <span>Rewinding Machine</span>
                    </a>
                  </li>
                  <li>
                    <a href="/tissue-paper-making-machine-supplier" title="Tissue Paper Making Machine">
                      <img
                        src="/images/machines/sm/tissue-paper-making-machine.webp"
                        alt="Tissue Paper Making Machine by Mohindra Machine"
                        width="54"
                        height="40"
                        loading="lazy"
                        title="Tissue Paper Making Machine by Mohindra Machine"
                      />
                      <span>Tissue Paper Making Machine</span>
                    </a>
                  </li>
                  <li>
                    <a href="/toilet-paper-making-machine-supplier" title="Toilet Roll Making Machine">
                      <img
                        src="/images/machines/sm/toilet-paper-making-machine.webp"
                        alt="Toilet Roll Making Machine by Mohindra Machine"
                        width="54"
                        height="40"
                        loading="lazy"
                        title="Toilet Roll Making Machine by Mohindra Machine"
                      />
                      <span>Toilet Roll Making Machine</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="/pharmaceutical-foil-printing-machine-supplier"
                      title="Pharmaceutical Foil Printing Machine"
                    >
                      <img
                        src="/images/machines/sm/pharmaceutical-foil-printing-machine.webp"
                        alt="Pharmaceutical Foil Printing Machine by Mohindra Machine"
                        width="54"
                        height="40"
                        loading="lazy"
                        title="Pharmaceutical Foil Printing Machine by Mohindra Machine"
                      />
                      <span>Pharmaceutical Foil Printing Machine</span>
                    </a>
                  </li>
                  <li>
                    <a href="/pouch-making-machine-supplier" title="Pouch Making Machine">
                      <img
                        src="/images/machines/sm/pouch-making-machine.webp"
                        alt="Pouch Making Machine by Mohindra Machine"
                        width="54"
                        height="40"
                        loading="lazy"
                        title="Pouch Making Machine by Mohindra Machine"
                      />
                      <span>
                        Pouch Making Machine<em className="mmw-soon">Coming Soon</em>
                      </span>
                    </a>
                  </li>
                </ul>
              </li>
              <li className="st-branch">
                <a href="/exhibition-events" className="st-node" title={'Media & Events'}>
                  <span className="st-ico">
                    <i className="fas fa-images"></i>
                  </span>
                  <b>{'Media & Events'}</b>
                  <em>3</em>
                </a>
                <ul className="st-leaves">
                  <li>
                    <a href="/exhibition-events" title={'Exhibition & Events'}>
                      <span>{'Exhibition & Events'}</span>
                    </a>
                  </li>
                  <li>
                    <a href="/gallery" title="Photo Gallery">
                      <span>Photo Gallery</span>
                    </a>
                  </li>
                  <li>
                    <a href="/gallery#videos" title="Machine Videos">
                      <span>Machine Videos</span>
                    </a>
                  </li>
                </ul>
              </li>
              <li className="st-branch">
                <a href="/privacy-policy" className="st-node" title="Legal">
                  <span className="st-ico">
                    <i className="fas fa-file-contract"></i>
                  </span>
                  <b>Legal</b>
                  <em>4</em>
                </a>
                <ul className="st-leaves">
                  <li>
                    <a href="/disclaimer" title="Disclaimer">
                      <span>Disclaimer</span>
                    </a>
                  </li>
                  <li>
                    <a href="/terms-and-conditions" title={'Terms & Conditions'}>
                      <span>{'Terms & Conditions'}</span>
                    </a>
                  </li>
                  <li>
                    <a href="/privacy-policy" title="Privacy Policy">
                      <span>Privacy Policy</span>
                    </a>
                  </li>
                  <li>
                    <a href="/sitemap" title="Sitemap">
                      <span>Sitemap</span>
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          </nav>
        </div>
      </section>
    </>
  );
}
