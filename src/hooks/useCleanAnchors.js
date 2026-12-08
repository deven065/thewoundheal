import { useEffect } from 'react';

const TOP_IDS = new Set(['', 'home', 'top']);

function scrollToId(id, behavior) {
  if (TOP_IDS.has(id)) {
    window.scrollTo({ top: 0, behavior });
    return true;
  }
  const el = document.getElementById(id);
  if (!el) return false;
  // scroll-margin / scroll-padding in CSS keeps the section clear of the sticky header.
  el.scrollIntoView({ behavior, block: 'start' });
  return true;
}

function cleanUrl() {
  if (window.location.hash) {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }
}

/*
 * In-page links (href="#services", "#book", ...) scroll smoothly to their section
 * WITHOUT putting "#services" in the address bar, so the URL stays clean,
 * e.g. www.thewoundheal.in instead of www.thewoundheal.in/#book.
 * Old shared links that contain a #hash still work: we scroll there, then tidy the URL.
 */
export default function useCleanAnchors() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = reduced ? 'auto' : 'smooth';

    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute('href').slice(1);
      if (scrollToId(id, behavior)) {
        e.preventDefault();
        cleanUrl();
      }
    };

    // A #hash in the URL (old link, bookmark, or typed): jump to it, then remove it from the URL.
    const handleHash = () => {
      if (!window.location.hash) return;
      const id = decodeURIComponent(window.location.hash.slice(1));
      requestAnimationFrame(() => {
        scrollToId(id, 'auto');
        cleanUrl();
      });
    };

    document.addEventListener('click', onClick);
    window.addEventListener('hashchange', handleHash);
    handleHash();

    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('hashchange', handleHash);
    };
  }, []);
}
