import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Industrial Printing & Packaging Machinery Photo Gallery',
  description:
    'View our industrial printing, lamination, slitting and packaging machine images, manufacturing facilities, machine installations and exhibition photographs.',
  keywords:
    'industrial machinery gallery, printing machine images, packaging machine photos, rotogravure machine images, lamination machine photos, machine manufacturing facility, industrial machine installation',
  path: '/gallery',
  image: '/images/machines/rotogravure-printing-machines.webp',
});

export default function GalleryPage() {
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
              name: 'Our Gallery',
              item: 'https://www.mahindramachine.com/gallery',
            },
          ],
        }}
      />
      <div className="mmw-page-hero">
        <div className="container">
          <h1>Our Gallery</h1>
          <p>Machine photos and running videos from our works in New Delhi.</p>
          <div className="crumb">
            <a href="/" title="Home">
              Home
            </a>
            <i className="fas fa-chevron-right"></i>
            <span>Our Gallery</span>
          </div>
        </div>
      </div>
      <section className="container-fluid pg-sec pg-white" aria-labelledby="gl-title">
        <div className="container">
          <div className="pg-head">
            <div className="eyebrow section-title px-3">Photo Gallery</div>
            <h2 className="mb-3" id="gl-title">
              Our Machines in Pictures
            </h2>
            <p className="mb-0">
              Printing, lamination, coating, slitting and converting machines built at Mohindra Machine. Click
              any photo to view it larger.
            </p>
          </div>
          <div className="gl-grid">
            <a
              className="gl-item"
              href="/images/machines/rotogravure-printing-machines.webp"
              data-lightbox="machines"
              data-title="Rotogravure Printing Machine – Mohindra Machine"
              title="Rotogravure Printing Machine – Mohindra Machine"
            >
              <img
                src="/images/machines/md/rotogravure-printing-machines.webp"
                alt="Rotogravure Printing Machine manufactured by Mohindra Machine, Delhi"
                width="600"
                height="400"
                loading="lazy"
                title="Rotogravure Printing Machine manufactured by Mohindra Machine, Delhi"
              />{' '}
              <span className="gl-cap">
                <i className="fas fa-search-plus"></i>Rotogravure Printing Machine
              </span>
            </a>{' '}
            <a
              className="gl-item"
              href="/images/machines/lamination-machines.webp"
              data-lightbox="machines"
              data-title="Lamination Machine – Mohindra Machine"
              title="Lamination Machine – Mohindra Machine"
            >
              <img
                src="/images/machines/md/lamination-machines.webp"
                alt="Lamination Machine manufactured by Mohindra Machine, Delhi"
                width="600"
                height="400"
                loading="lazy"
                title="Lamination Machine manufactured by Mohindra Machine, Delhi"
              />{' '}
              <span className="gl-cap">
                <i className="fas fa-search-plus"></i>Lamination Machine
              </span>
            </a>{' '}
            <a
              className="gl-item"
              href="/images/machines/slitting-and-rewinding-machines.webp"
              data-lightbox="machines"
              data-title="Slitting and Rewinding Machine – Mohindra Machine"
              title="Slitting and Rewinding Machine – Mohindra Machine"
            >
              <img
                src="/images/machines/md/slitting-and-rewinding-machines.webp"
                alt="Slitting and Rewinding Machine manufactured by Mohindra Machine, Delhi"
                width="600"
                height="400"
                loading="lazy"
                title="Slitting and Rewinding Machine manufactured by Mohindra Machine, Delhi"
              />{' '}
              <span className="gl-cap">
                <i className="fas fa-search-plus"></i>Slitting and Rewinding Machine
              </span>
            </a>{' '}
            <a
              className="gl-item"
              href="/images/machines/coating-machines.webp"
              data-lightbox="machines"
              data-title="Coating Machine – Mohindra Machine"
              title="Coating Machine – Mohindra Machine"
            >
              <img
                src="/images/machines/md/coating-machines.webp"
                alt="Coating Machine manufactured by Mohindra Machine, Delhi"
                width="600"
                height="400"
                loading="lazy"
                title="Coating Machine manufactured by Mohindra Machine, Delhi"
              />{' '}
              <span className="gl-cap">
                <i className="fas fa-search-plus"></i>Coating Machine
              </span>
            </a>{' '}
            <a
              className="gl-item"
              href="/images/machines/flexographic-printing-machines.webp"
              data-lightbox="machines"
              data-title="Flexographic Printing Machine – Mohindra Machine"
              title="Flexographic Printing Machine – Mohindra Machine"
            >
              <img
                src="/images/machines/md/flexographic-printing-machines.webp"
                alt="Flexographic Printing Machine manufactured by Mohindra Machine, Delhi"
                width="600"
                height="400"
                loading="lazy"
                title="Flexographic Printing Machine manufactured by Mohindra Machine, Delhi"
              />{' '}
              <span className="gl-cap">
                <i className="fas fa-search-plus"></i>Flexographic Printing Machine
              </span>
            </a>{' '}
            <a
              className="gl-item"
              href="/images/machines/paper-bag-making-machines.webp"
              data-lightbox="machines"
              data-title="Paper Bag Making Machine – Mohindra Machine"
              title="Paper Bag Making Machine – Mohindra Machine"
            >
              <img
                src="/images/machines/md/paper-bag-making-machines.webp"
                alt="Paper Bag Making Machine manufactured by Mohindra Machine, Delhi"
                width="600"
                height="400"
                loading="lazy"
                title="Paper Bag Making Machine manufactured by Mohindra Machine, Delhi"
              />{' '}
              <span className="gl-cap">
                <i className="fas fa-search-plus"></i>Paper Bag Making Machine
              </span>
            </a>{' '}
            <a
              className="gl-item"
              href="/images/machines/metalized-film-transparent-window-machine.webp"
              data-lightbox="machines"
              data-title="Metalized Film Transparent Window Machine – Mohindra Machine"
              title="Metalized Film Transparent Window Machine – Mohindra Machine"
            >
              <img
                src="/images/machines/md/metalized-film-transparent-window-machine.webp"
                alt="Metalized Film Transparent Window Machine manufactured by Mohindra Machine, Delhi"
                width="600"
                height="400"
                loading="lazy"
                title="Metalized Film Transparent Window Machine manufactured by Mohindra Machine, Delhi"
              />{' '}
              <span className="gl-cap">
                <i className="fas fa-search-plus"></i>Metalized Film Transparent Window Machine
              </span>
            </a>{' '}
            <a
              className="gl-item"
              href="/images/machines/roll-to-sheet-cutting-machines.webp"
              data-lightbox="machines"
              data-title="Roll to Sheet Cutting Machine – Mohindra Machine"
              title="Roll to Sheet Cutting Machine – Mohindra Machine"
            >
              <img
                src="/images/machines/md/roll-to-sheet-cutting-machines.webp"
                alt="Roll to Sheet Cutting Machine manufactured by Mohindra Machine, Delhi"
                width="600"
                height="400"
                loading="lazy"
                title="Roll to Sheet Cutting Machine manufactured by Mohindra Machine, Delhi"
              />{' '}
              <span className="gl-cap">
                <i className="fas fa-search-plus"></i>Roll to Sheet Cutting Machine
              </span>
            </a>{' '}
            <a
              className="gl-item"
              href="/images/machines/embossing-machine.webp"
              data-lightbox="machines"
              data-title="Embossing Machine – Mohindra Machine"
              title="Embossing Machine – Mohindra Machine"
            >
              <img
                src="/images/machines/md/embossing-machine.webp"
                alt="Embossing Machine manufactured by Mohindra Machine, Delhi"
                width="600"
                height="400"
                loading="lazy"
                title="Embossing Machine manufactured by Mohindra Machine, Delhi"
              />{' '}
              <span className="gl-cap">
                <i className="fas fa-search-plus"></i>Embossing Machine
              </span>
            </a>{' '}
            <a
              className="gl-item"
              href="/images/machines/rewinding-machines.webp"
              data-lightbox="machines"
              data-title="Rewinding Machine – Mohindra Machine"
              title="Rewinding Machine – Mohindra Machine"
            >
              <img
                src="/images/machines/md/rewinding-machines.webp"
                alt="Rewinding Machine manufactured by Mohindra Machine, Delhi"
                width="600"
                height="400"
                loading="lazy"
                title="Rewinding Machine manufactured by Mohindra Machine, Delhi"
              />{' '}
              <span className="gl-cap">
                <i className="fas fa-search-plus"></i>Rewinding Machine
              </span>
            </a>{' '}
            <a
              className="gl-item"
              href="/images/machines/tissue-paper-making-machine.webp"
              data-lightbox="machines"
              data-title="Tissue Paper Making Machine – Mohindra Machine"
              title="Tissue Paper Making Machine – Mohindra Machine"
            >
              <img
                src="/images/machines/md/tissue-paper-making-machine.webp"
                alt="Tissue Paper Making Machine manufactured by Mohindra Machine, Delhi"
                width="600"
                height="400"
                loading="lazy"
                title="Tissue Paper Making Machine manufactured by Mohindra Machine, Delhi"
              />{' '}
              <span className="gl-cap">
                <i className="fas fa-search-plus"></i>Tissue Paper Making Machine
              </span>
            </a>{' '}
            <a
              className="gl-item"
              href="/images/machines/toilet-paper-making-machine.webp"
              data-lightbox="machines"
              data-title="Toilet Roll Making Machine – Mohindra Machine"
              title="Toilet Roll Making Machine – Mohindra Machine"
            >
              <img
                src="/images/machines/md/toilet-paper-making-machine.webp"
                alt="Toilet Roll Making Machine manufactured by Mohindra Machine, Delhi"
                width="600"
                height="400"
                loading="lazy"
                title="Toilet Roll Making Machine manufactured by Mohindra Machine, Delhi"
              />{' '}
              <span className="gl-cap">
                <i className="fas fa-search-plus"></i>Toilet Roll Making Machine
              </span>
            </a>{' '}
            <a
              className="gl-item"
              href="/images/machines/pharmaceutical-foil-printing-machine.webp"
              data-lightbox="machines"
              data-title="Pharmaceutical Foil Printing Machine – Mohindra Machine"
              title="Pharmaceutical Foil Printing Machine – Mohindra Machine"
            >
              <img
                src="/images/machines/md/pharmaceutical-foil-printing-machine.webp"
                alt="Pharmaceutical Foil Printing Machine manufactured by Mohindra Machine, Delhi"
                width="600"
                height="400"
                loading="lazy"
                title="Pharmaceutical Foil Printing Machine manufactured by Mohindra Machine, Delhi"
              />{' '}
              <span className="gl-cap">
                <i className="fas fa-search-plus"></i>Pharmaceutical Foil Printing Machine
              </span>
            </a>{' '}
            <a
              className="gl-item"
              href="/images/machines/pouch-making-machine.webp"
              data-lightbox="machines"
              data-title="Pouch Making Machine – Mohindra Machine"
              title="Pouch Making Machine – Mohindra Machine"
            >
              <img
                src="/images/machines/md/pouch-making-machine.webp"
                alt="Pouch Making Machine manufactured by Mohindra Machine, Delhi"
                width="600"
                height="400"
                loading="lazy"
                title="Pouch Making Machine manufactured by Mohindra Machine, Delhi"
              />{' '}
              <span className="gl-cap">
                <i className="fas fa-search-plus"></i>Pouch Making Machine
              </span>
            </a>
          </div>
        </div>
      </section>
      <section className="container-fluid pg-sec pg-cream" id="videos" aria-labelledby="gv-title">
        <div className="container">
          <div className="pg-head">
            <div className="eyebrow section-title px-3">Video Gallery</div>
            <h2 className="mb-3" id="gv-title">
              Watch Our Machines Running
            </h2>
            <p className="mb-0">
              Real trial and production videos from our YouTube playlists. Tap a video to play the full
              playlist here.
            </p>
          </div>
          <div className="row g-4 justify-content-center">
            <div className="col-md-6 col-lg-4">
              <article className="gv-card">
                <button
                  type="button"
                  className="gv-frame yt-face"
                  data-list="PLabO32EYxZGz_T3QAt9pPXmlUm-49C6Wt"
                  aria-label="Play Shaftless Rotogravure Printing Machine videos"
                >
                  <img
                    src="https://i.ytimg.com/vi/CKr8AhEHQGg/hqdefault.jpg"
                    alt="Shaftless Rotogravure Printing Machine video"
                    width="480"
                    height="360"
                    loading="lazy"
                    title="Shaftless Rotogravure Printing Machine video"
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
                      <b>Shaftless Rotogravure Printing Machine</b>
                      <small>Mohindra Machine · 29 videos</small>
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
                <div className="gv-body">
                  <h3>Shaftless Rotogravure Printing Machine</h3>
                  <a
                    href="https://www.youtube.com/playlist?list=PLabO32EYxZGz_T3QAt9pPXmlUm-49C6Wt"
                    target="_blank"
                    rel="noopener"
                    title="View Playlist"
                  >
                    {'View Playlist '}
                    <i className="fas fa-external-link-alt ms-1"></i>
                  </a>
                </div>
              </article>
            </div>
            <div className="col-md-6 col-lg-4">
              <article className="gv-card">
                <button
                  type="button"
                  className="gv-frame yt-face"
                  data-list="PLabO32EYxZGwSgW5tlVhQkFObNtRL6B2p"
                  aria-label="Play Automatic Rotogravure Printing Machine videos"
                >
                  <img
                    src="https://i.ytimg.com/vi/ym9RMqnw3t8/hqdefault.jpg"
                    alt="Automatic Rotogravure Printing Machine video"
                    width="480"
                    height="360"
                    loading="lazy"
                    title="Automatic Rotogravure Printing Machine video"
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
                      <b>Automatic Rotogravure Printing Machine</b>
                      <small>Mohindra Machine · 28 videos</small>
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
                <div className="gv-body">
                  <h3>Automatic Rotogravure Printing Machine</h3>
                  <a
                    href="https://www.youtube.com/playlist?list=PLabO32EYxZGwSgW5tlVhQkFObNtRL6B2p"
                    target="_blank"
                    rel="noopener"
                    title="View Playlist"
                  >
                    {'View Playlist '}
                    <i className="fas fa-external-link-alt ms-1"></i>
                  </a>
                </div>
              </article>
            </div>
            <div className="col-md-6 col-lg-4">
              <article className="gv-card">
                <button
                  type="button"
                  className="gv-frame yt-face"
                  data-list="PLabO32EYxZGz5djBo5wTrQ43PvQvdPfsM"
                  aria-label="Play Solventless Lamination Machine videos"
                >
                  <img
                    src="https://i.ytimg.com/vi/RAlxMtkGUUs/hqdefault.jpg"
                    alt="Solventless Lamination Machine video"
                    width="480"
                    height="360"
                    loading="lazy"
                    title="Solventless Lamination Machine video"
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
                      <b>Solventless Lamination Machine</b>
                      <small>Mohindra Machine · 35 videos</small>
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
                <div className="gv-body">
                  <h3>Solventless Lamination Machine</h3>
                  <a
                    href="https://www.youtube.com/playlist?list=PLabO32EYxZGz5djBo5wTrQ43PvQvdPfsM"
                    target="_blank"
                    rel="noopener"
                    title="View Playlist"
                  >
                    {'View Playlist '}
                    <i className="fas fa-external-link-alt ms-1"></i>
                  </a>
                </div>
              </article>
            </div>
            <div className="col-md-6 col-lg-4">
              <article className="gv-card">
                <button
                  type="button"
                  className="gv-frame yt-face"
                  data-list="PLabO32EYxZGwIfRFA24Oj4BcdGEKYZeUz"
                  aria-label="Play Automatic Drum Slitting Machine videos"
                >
                  <img
                    src="https://i.ytimg.com/vi/lWM1FrhhQIw/hqdefault.jpg"
                    alt="Automatic Drum Slitting Machine video"
                    width="480"
                    height="360"
                    loading="lazy"
                    title="Automatic Drum Slitting Machine video"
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
                      <b>Automatic Drum Slitting Machine</b>
                      <small>Mohindra Machine · 18 videos</small>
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
                <div className="gv-body">
                  <h3>Automatic Drum Slitting Machine</h3>
                  <a
                    href="https://www.youtube.com/playlist?list=PLabO32EYxZGwIfRFA24Oj4BcdGEKYZeUz"
                    target="_blank"
                    rel="noopener"
                    title="View Playlist"
                  >
                    {'View Playlist '}
                    <i className="fas fa-external-link-alt ms-1"></i>
                  </a>
                </div>
              </article>
            </div>
            <div className="col-md-6 col-lg-4">
              <article className="gv-card">
                <button
                  type="button"
                  className="gv-frame yt-face"
                  data-list="PLabO32EYxZGwNyjwijHrds1b3R0AoHOOU"
                  aria-label="Play Fabric Lamination Machine videos"
                >
                  <img
                    src="https://i.ytimg.com/vi/oN2dMGXIrDk/hqdefault.jpg"
                    alt="Fabric Lamination Machine video"
                    width="480"
                    height="360"
                    loading="lazy"
                    title="Fabric Lamination Machine video"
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
                      <b>Fabric Lamination Machine</b>
                      <small>Mohindra Machine · 8 videos</small>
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
                <div className="gv-body">
                  <h3>Fabric Lamination Machine</h3>
                  <a
                    href="https://www.youtube.com/playlist?list=PLabO32EYxZGwNyjwijHrds1b3R0AoHOOU"
                    target="_blank"
                    rel="noopener"
                    title="View Playlist"
                  >
                    {'View Playlist '}
                    <i className="fas fa-external-link-alt ms-1"></i>
                  </a>
                </div>
              </article>
            </div>
            <div className="col-md-6 col-lg-4">
              <article className="gv-card">
                <button
                  type="button"
                  className="gv-frame yt-face"
                  data-list="PLabO32EYxZGwuqj8FMNSUyYani49x1t6c"
                  aria-label="Play Doctoring Rewinding Machine videos"
                >
                  <img
                    src="https://i.ytimg.com/vi/AdAiu_Hby2o/hqdefault.jpg"
                    alt="Doctoring Rewinding Machine video"
                    width="480"
                    height="360"
                    loading="lazy"
                    title="Doctoring Rewinding Machine video"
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
                      <b>Doctoring Rewinding Machine</b>
                      <small>Mohindra Machine · 4 videos</small>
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
                <div className="gv-body">
                  <h3>Doctoring Rewinding Machine</h3>
                  <a
                    href="https://www.youtube.com/playlist?list=PLabO32EYxZGwuqj8FMNSUyYani49x1t6c"
                    target="_blank"
                    rel="noopener"
                    title="View Playlist"
                  >
                    {'View Playlist '}
                    <i className="fas fa-external-link-alt ms-1"></i>
                  </a>
                </div>
              </article>
            </div>
            <div className="col-md-6 col-lg-4">
              <article className="gv-card">
                <button
                  type="button"
                  className="gv-frame yt-face"
                  data-list="PLabO32EYxZGzO7QmDvADzyUcJCPEQ3DUy"
                  aria-label="Play Air Knife Coating Machine videos"
                >
                  <img
                    src="https://i.ytimg.com/vi/ISrDuZxTqIY/hqdefault.jpg"
                    alt="Air Knife Coating Machine video"
                    width="480"
                    height="360"
                    loading="lazy"
                    title="Air Knife Coating Machine video"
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
                      <b>Air Knife Coating Machine</b>
                      <small>Mohindra Machine · 3 videos</small>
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
                <div className="gv-body">
                  <h3>Air Knife Coating Machine</h3>
                  <a
                    href="https://www.youtube.com/playlist?list=PLabO32EYxZGzO7QmDvADzyUcJCPEQ3DUy"
                    target="_blank"
                    rel="noopener"
                    title="View Playlist"
                  >
                    {'View Playlist '}
                    <i className="fas fa-external-link-alt ms-1"></i>
                  </a>
                </div>
              </article>
            </div>
            <div className="col-md-6 col-lg-4">
              <article className="gv-card">
                <button
                  type="button"
                  className="gv-frame yt-face"
                  data-list="PLabO32EYxZGy_Ei8NRA6Fpx7V5MxkPGNr"
                  aria-label="Play Paper Design Printing Machine videos"
                >
                  <img
                    src="https://i.ytimg.com/vi/MUMqWmF7Pr4/hqdefault.jpg"
                    alt="Paper Design Printing Machine video"
                    width="480"
                    height="360"
                    loading="lazy"
                    title="Paper Design Printing Machine video"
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
                      <b>Paper Design Printing Machine</b>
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
                <div className="gv-body">
                  <h3>Paper Design Printing Machine</h3>
                  <a
                    href="https://www.youtube.com/playlist?list=PLabO32EYxZGy_Ei8NRA6Fpx7V5MxkPGNr"
                    target="_blank"
                    rel="noopener"
                    title="View Playlist"
                  >
                    {'View Playlist '}
                    <i className="fas fa-external-link-alt ms-1"></i>
                  </a>
                </div>
              </article>
            </div>
            <div className="col-md-6 col-lg-4">
              <article className="gv-card">
                <button
                  type="button"
                  className="gv-frame yt-face"
                  data-list="PLabO32EYxZGwFzFlEiEPiB4WDw_JYTfYz"
                  aria-label="Play Paper Plate Lamination Machine videos"
                >
                  <img
                    src="https://i.ytimg.com/vi/3hvyHCD5B34/hqdefault.jpg"
                    alt="Paper Plate Lamination Machine video"
                    width="480"
                    height="360"
                    loading="lazy"
                    title="Paper Plate Lamination Machine video"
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
                      <b>Paper Plate Lamination Machine</b>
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
                <div className="gv-body">
                  <h3>Paper Plate Lamination Machine</h3>
                  <a
                    href="https://www.youtube.com/playlist?list=PLabO32EYxZGwFzFlEiEPiB4WDw_JYTfYz"
                    target="_blank"
                    rel="noopener"
                    title="View Playlist"
                  >
                    {'View Playlist '}
                    <i className="fas fa-external-link-alt ms-1"></i>
                  </a>
                </div>
              </article>
            </div>
            <div className="col-md-6 col-lg-4">
              <article className="gv-card">
                <button
                  type="button"
                  className="gv-frame yt-face"
                  data-list="PLabO32EYxZGz16Y04PqHXmsduMsF2RYQL"
                  aria-label="Play Baby Paper Bag Machine with Printing videos"
                >
                  <img
                    src="https://i.ytimg.com/vi/w0ezk5YTCIA/hqdefault.jpg"
                    alt="Baby Paper Bag Machine with Printing video"
                    width="480"
                    height="360"
                    loading="lazy"
                    title="Baby Paper Bag Machine with Printing video"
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
                      <b>Baby Paper Bag Machine with Printing</b>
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
                <div className="gv-body">
                  <h3>Baby Paper Bag Machine with Printing</h3>
                  <a
                    href="https://www.youtube.com/playlist?list=PLabO32EYxZGz16Y04PqHXmsduMsF2RYQL"
                    target="_blank"
                    rel="noopener"
                    title="View Playlist"
                  >
                    {'View Playlist '}
                    <i className="fas fa-external-link-alt ms-1"></i>
                  </a>
                </div>
              </article>
            </div>
          </div>
          <div className="text-center mt-5">
            <a
              href="https://www.youtube.com/@mohindramechanicalworks/playlists"
              target="_blank"
              rel="noopener"
              className="pg-btn pg-btn-dark"
              title="Visit Our YouTube Channel"
            >
              <i className="fab fa-youtube me-2"></i>Visit Our YouTube Channel
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
