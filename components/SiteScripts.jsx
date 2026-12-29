'use client';

import { useEffect } from 'react';
import { ASSET_VERSION } from '@/data/site';

// Order matters: each file needs the ones before it.
const SCRIPTS = [
  'https://ajax.googleapis.com/ajax/libs/jquery/3.6.4/jquery.min.js',
  'https://cdn.jsdelivr.net/npm/bootstrap@5.0.0/dist/js/bootstrap.bundle.min.js',
  '/lib/easing/easing.min.js',
  '/lib/waypoints/waypoints.min.js',
  '/lib/owlcarousel/owl.carousel.min.js',
  '/lib/lightbox/js/lightbox.min.js?v=alt1',
  `/js/site.js?v=${ASSET_VERSION}`,
  `/js/main.js?v=${ASSET_VERSION}`,
  `/js/festival.js?v=${ASSET_VERSION}`,
];

function addScript(src) {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = script.onerror = resolve;
    document.body.appendChild(script);
  });
}

/** Loads sliders, popups, forms and translation after the page has finished loading. */
export default function SiteScripts() {
  useEffect(() => {
    if (window.mmwScriptsStarted) return;
    window.mmwScriptsStarted = true;

    async function start() {
      for (const src of SCRIPTS) await addScript(src);

      // Google Translate, only when the visitor picked another language.
      if (/googtrans=\/[^/]+\/(?!en)/.test(document.cookie)) {
        window.googleTranslateElementInit = () => {
          new window.google.translate.TranslateElement(
            { pageLanguage: 'en', autoDisplay: false },
            'google_translate_element',
          );
        };
        addScript('https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit');
      }
    }

    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
  }, []);

  return null;
}
