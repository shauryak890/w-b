import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { pageFor, canonicalUrl, PAGES } from '../seo/pages';

const setMeta = (selector, attr, key, value) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(selector.startsWith('link') ? 'link' : 'meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute(selector.startsWith('link') ? 'href' : 'content', value);
};

/**
 * Keeps the document head in step with src/seo/pages.js on client-side navigation.
 * The same values are written into each page's static HTML by scripts/prerender.js.
 */
export default function usePageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = pageFor(pathname);
    document.title = page.title;
    setMeta('meta[name="description"]', 'name', 'description', page.description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', page.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', page.description);

    const canonical = document.head.querySelector('link[rel="canonical"]');
    if (PAGES[pathname]) {
      setMeta('link[rel="canonical"]', 'rel', 'canonical', canonicalUrl(pathname));
      setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl(pathname));
    } else if (canonical) {
      canonical.remove();
    }
  }, [pathname]);
}
