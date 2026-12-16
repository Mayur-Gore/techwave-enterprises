import { useEffect } from 'react';
import { COMPANY } from '../data/siteConfig';

/**
 * Updates document title, meta description, and optional canonical URL per route.
 */
export function usePageMeta({ title, description, path = '/' }) {
  useEffect(() => {
    document.title = title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && description) {
      metaDesc.setAttribute('content', description);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', title);
    }

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && description) {
      ogDesc.setAttribute('content', description);
    }

    if (COMPANY.siteUrl) {
      const normalizedBase = COMPANY.siteUrl.replace(/\/+$/, '');
      const fullUrl = `${normalizedBase}${path}`;
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', fullUrl);
    }
  }, [title, description, path]);
}
