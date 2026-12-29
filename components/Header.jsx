'use client';
import { Fragment } from 'react';
import { usePathname } from 'next/navigation';
import { machines } from '@/data/machines';
// Top bar, menu and search panel. The menu links are plain <a> tags on purpose: every page
// loads fresh, so the sliders and popups in /public/js always start correctly.
export default function Header() {
  const pathname = usePathname();
  const on = (href, cls = 'active') => (pathname === href ? ' ' + cls : '');
  return (
    <>
      <div className="mmw-topbar d-none d-lg-block">
        <div className="container-fluid px-lg-5">
          <div className="mmw-topbar-inner d-flex align-items-center justify-content-between">
            <div className="mmw-info">
              <span className="mmw-exp">
                <i className="fas fa-award"></i>40+ Years Experience
              </span>{' '}
              <span className="mmw-gst">
                <i className="fas fa-file-invoice"></i>GSTIN: 07AFOPB9017R1ZU
              </span>{' '}
              <span>
                <a href="mailto:info@mohindraroto.com" title="info@mohindraroto.com">
                  <i className="fas fa-envelope"></i>info@mohindraroto.com
                </a>
              </span>{' '}
              <span>
                <a href="tel:+919988440777" title="+91 99884 40777">
                  <i className="fas fa-phone-alt"></i>+91 99884 40777
                </a>
              </span>
            </div>
            <div className="d-flex align-items-center">
              <div className="dropdown mmw-lang notranslate" translate="no">
                <button
                  className="mmw-lang-btn"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <i className="fas fa-globe"></i>
                  <span className="mmw-lang-label">English</span>
                  <i className="fas fa-chevron-down small"></i>
                </button>
                <ul className="dropdown-menu dropdown-menu-end">
                  <li>
                    <a className="dropdown-item" href="#" data-lang="en" title="English">
                      English
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#" data-lang="hi" title="हिन्दी (Hindi)">
                      हिन्दी (Hindi)
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#" data-lang="ar" title="العربية (Arabic)">
                      العربية (Arabic)
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#" data-lang="fr" title="Français">
                      Français
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#" data-lang="es" title="Español">
                      Español
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#" data-lang="ru" title="Русский">
                      Русский
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#" data-lang="pt" title="Português">
                      Português
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#" data-lang="de" title="Deutsch">
                      Deutsch
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#" data-lang="bn" title="বাংলা (Bengali)">
                      বাংলা (Bengali)
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#" data-lang="ne" title="नेपाली (Nepali)">
                      नेपाली (Nepali)
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#" data-lang="id" title="Bahasa Indonesia">
                      Bahasa Indonesia
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#" data-lang="vi" title="Tiếng Việt">
                      Tiếng Việt
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#" data-lang="tr" title="Türkçe">
                      Türkçe
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#" data-lang="sw" title="Kiswahili">
                      Kiswahili
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#" data-lang="zh-CN" title="中文 (Chinese)">
                      中文 (Chinese)
                    </a>
                  </li>
                </ul>
              </div>
              <div className="mmw-social">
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
          </div>
        </div>
      </div>
      <header className="mmw-header">
        <div className="container-fluid px-3 px-lg-5">
          <nav className="navbar navbar-expand-lg">
            <a href="/" className="navbar-brand" title="Mohindra Machine - Home">
              <img
                src="/images/logo-header.webp"
                alt="Mohindra Machine"
                width="192"
                height="128"
                title="Mohindra Machine"
              />{' '}
              <span className="brand-text notranslate" translate="no">
                <strong>Mohindra Machine</strong>
                <small>Machines Manufacturer</small>
              </span>
            </a>
            <div className="mmw-head-tools d-flex align-items-center order-lg-last">
              <button
                type="button"
                className="mmw-icon-btn"
                id="mmwSearchOpen"
                aria-label="Search"
                title="Search (Ctrl + K)"
              >
                <i className="fas fa-search"></i>
              </button>{' '}
              <a
                href="/#quote"
                className="mmw-btn-gold d-none d-sm-inline-block js-enquiry"
                title="Enquiry Now"
              >
                <i className="fas fa-paper-plane me-2"></i>Enquiry Now
              </a>
            </div>
            <button
              className="navbar-toggler ms-2"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarCollapse"
              aria-label="Menu"
            >
              <span className="fa fa-bars"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarCollapse">
              <div className="navbar-nav ms-auto py-0">
                <a href="/" className={'nav-item nav-link' + on('/', 'active')} title="Home">
                  Home
                </a>{' '}
                <a href="/about" className={'nav-item nav-link' + on('/about', 'active')} title="About Us">
                  About Us
                </a>
                <div className="nav-item dropdown">
                  <a
                    href="/our-machines"
                    className={'nav-link dropdown-toggle' + on('/our-machines', 'active')}
                    data-bs-toggle="dropdown"
                    title="Our Machines"
                  >
                    Our Machines
                  </a>
                  <div className="dropdown-menu mmw-mega m-0">
                    <div className="mmw-mega-grid">
                      {machines.map((m) => (
                        <Fragment key={m.href}>
                          <a href={m.href} className="dropdown-item mmw-pitem" title={m.title}>
                            <img
                              loading="lazy"
                              width="56"
                              height="42"
                              src={`/images/machines/sm/${m.image}`}
                              alt={m.alt}
                              title={m.alt}
                            />
                            <span>
                              {m.name}
                              {m.comingSoon && (
                                <>
                                  {' '}
                                  <em className="mmw-soon">Coming Soon</em>
                                </>
                              )}
                            </span>
                          </a>{' '}
                        </Fragment>
                      ))}
                    </div>
                  </div>
                </div>
                <a href="/blog" className={'nav-item nav-link' + on('/blog', 'active')} title="Blog">
                  Blog
                </a>
                <a
                  href="/contact"
                  className={'nav-item nav-link' + on('/contact', 'active')}
                  title="Contact Us"
                >
                  Contact Us
                </a>
                <div className="nav-item dropdown">
                  <a
                    href="#"
                    className={'nav-link dropdown-toggle' + (on('/exhibition-events') || on('/gallery'))}
                    data-bs-toggle="dropdown"
                    title="More"
                  >
                    More
                  </a>
                  <div className="dropdown-menu m-0">
                    <a
                      href="/exhibition-events"
                      className={'dropdown-item' + on('/exhibition-events', 'active-page')}
                      title={'Exhibition & Events'}
                    >
                      <i className="fas fa-calendar-alt"></i>
                      {' Exhibition & Events'}
                    </a>{' '}
                    <a
                      href="/gallery"
                      className={'dropdown-item' + on('/gallery', 'active-page')}
                      title="Our Gallery"
                    >
                      <i className="fas fa-images"></i>
                      {' Our Gallery'}
                    </a>
                  </div>
                </div>
              </div>
              <div className="mmw-mobile-lang d-lg-none notranslate" translate="no">
                <label htmlFor="mmwLangMobile">
                  <i className="fas fa-globe me-2"></i>Language
                </label>{' '}
                <select id="mmwLangMobile">
                  <option value="en">English</option>
                  <option value="hi">हिन्दी (Hindi)</option>
                  <option value="ar">العربية (Arabic)</option>
                  <option value="fr">Français</option>
                  <option value="es">Español</option>
                  <option value="ru">Русский</option>
                  <option value="pt">Português</option>
                  <option value="de">Deutsch</option>
                  <option value="bn">বাংলা (Bengali)</option>
                  <option value="ne">नेपाली (Nepali)</option>
                  <option value="id">Bahasa Indonesia</option>
                  <option value="vi">Tiếng Việt</option>
                  <option value="tr">Türkçe</option>
                  <option value="sw">Kiswahili</option>
                  <option value="zh-CN">中文 (Chinese)</option>
                </select>
              </div>
            </div>
          </nav>
        </div>
      </header>
      <div className="mmw-search" id="mmwSearch" aria-hidden="true">
        <div className="mmw-search-panel">
          <div className="mmw-search-bar">
            <i className="fas fa-search"></i>{' '}
            <input
              type="search"
              id="mmwSearchInput"
              placeholder="Search machines, services, exhibitions..."
              autoComplete="off"
            />{' '}
            <button type="button" id="mmwSearchClose" aria-label="Close search">
              <i className="fas fa-times"></i>
            </button>
          </div>
          <div className="mmw-search-hint" id="mmwSearchHint">
            Popular machines
          </div>
          <div className="mmw-search-results" id="mmwSearchResults"></div>
        </div>
      </div>
    </>
  );
}
