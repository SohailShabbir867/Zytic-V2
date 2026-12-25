import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getMetaTags, getPageSeo, HOME_SCHEMA, SITE_ORIGIN } from './data/seo';

export default function PageMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = getPageSeo(pathname);
    document.title = page.title;

    for (const [attribute, key, value] of getMetaTags(page)) {
      let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);
      if (!value) {
        tag?.remove();
        continue;
      }
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attribute, key);
        document.head.appendChild(tag);
      }
      tag.content = value;
    }

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (page.canonical) {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = page.canonical;
    } else {
      canonical?.remove();
    }

    let schema = document.getElementById('site-schema');
    if (page.canonical === `${SITE_ORIGIN}/`) {
      if (!schema) {
        schema = document.createElement('script');
        schema.id = 'site-schema';
        schema.type = 'application/ld+json';
        document.head.appendChild(schema);
      }
      schema.textContent = JSON.stringify(HOME_SCHEMA);
    } else {
      schema?.remove();
    }
  }, [pathname]);

  return null;
}
