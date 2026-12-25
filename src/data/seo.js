const envSiteUrl =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SITE_URL) ||
  (typeof process !== 'undefined' && process.env?.VITE_SITE_URL);
export const SITE_NAME = 'Zytic';
export const SITE_ORIGIN = (envSiteUrl || 'https://zytic.devsohail.tech').replace(/\/+$/, '');
export const SITE_IMAGE = `${SITE_ORIGIN}/social-preview.webp`;
export const SITE_IMAGE_ALT = 'Zytic illustration of connected dashboard, code and design interfaces';

export const SEO_PAGES = {
  '/insights': {
    title: 'Agency Software & Design Insights | Zytic',
    description: 'Practical guides to client portals, agency CRMs, AI workflows and visual identity from the Zytic studio.',
  },
  '/': {
    title: 'Zytic | Custom CRM, AI Automation & Design for Agencies',
    description: 'Zytic builds custom CRM dashboards, AI agents, workflow automation and brand design for marketing agencies.',
  },
  '/services': {
    title: 'CRM, AI Automation & Design Services | Zytic',
    description: 'Explore custom agency CRMs, websites, SaaS platforms, AI agents, workflow automation and graphic design services.',
  },
  '/work': {
    title: 'Agency Software & Design Projects | Zytic',
    description: 'Explore Zytic projects across agency CRM dashboards, SaaS platforms, AI automation and brand design.',
  },
  '/about': {
    title: 'About Zytic | Software & Design Studio',
    description: 'Get to know Zytic, a software and design studio helping marketing agencies improve client workflows.',
  },
  '/contact': {
    title: 'Contact Zytic | Plan Your Software Project',
    description: 'Tell Zytic about your CRM, automation, SaaS or design project and prepare an inquiry for a discovery call.',
  },
  '/book': {
    title: 'Book a Discovery Call | Zytic',
    description: 'Choose a time for a 30-minute discovery call with Zytic to discuss your software, automation or design project.',
  },
};

export const NOT_FOUND_SEO = {
  title: 'Page Not Found | Zytic',
  description: 'Find your way back to Zytic’s software and design services.',
};

export function getPageSeo(pathname) {
  const path = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const page = SEO_PAGES[path];
  return page
    ? { ...page, canonical: SITE_ORIGIN + path, robots: 'index, follow' }
    : { ...NOT_FOUND_SEO, canonical: null, robots: 'noindex, follow' };
}

export const HOME_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_ORIGIN}/#website`,
      name: SITE_NAME,
      url: `${SITE_ORIGIN}/`,
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_ORIGIN}/#organization`,
      name: SITE_NAME,
      url: `${SITE_ORIGIN}/`,
      logo: `${SITE_ORIGIN}/favicon.svg`,
      description: SEO_PAGES['/'].description,
    },
  ],
};

export function getMetaTags({ title, description, canonical, robots }) {
  return [
    ['name', 'description', description],
    ['name', 'robots', robots],
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    ['property', 'og:site_name', SITE_NAME],
    ['property', 'og:type', 'website'],
    ['property', 'og:url', canonical],
    ['property', 'og:image', canonical && SITE_IMAGE],
    ['property', 'og:image:alt', canonical && SITE_IMAGE_ALT],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', title],
    ['name', 'twitter:description', description],
    ['name', 'twitter:image', canonical && SITE_IMAGE],
    ['name', 'twitter:image:alt', canonical && SITE_IMAGE_ALT],
  ];
}
