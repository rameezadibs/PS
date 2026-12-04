import { SITE_CONFIG } from './siteConfig';
import { PHILOSOPHY_DATA } from './homeData';

export const HOME_SEO = {
  title: 'PS Technical Services | MEP Contracting, AC, Electrical & Interior Fit-Out',
  description:
    'PS Technical Services delivers reliable air conditioning, electrical, plumbing, interior fit-out, and 24/7 building maintenance for offices, hotels, villas, and commercial spaces in Dubai.',
  canonicalPath: '/',
  ogImage: '/images/project-commercial.webp',
  keywords: [
    'PS Technical Services',
    'technical services Dubai',
    'MEP contracting',
    'AC installation and maintenance',
    'interior fit-out Dubai',
    'electrical and plumbing services',
  ],
};

export const ABOUT_SEO = {
  title: 'About PS Technical Services | Renovation Experts in UAE',
  description:
    'Discover PS Technical Services, a professional renovation and maintenance company in the UAE with over nine years of experience in residential and commercial property improvements.',
  canonicalPath: '/about',
  ogImage: '/images/about-materials.webp',
  keywords: [
    'Renovation company in UAE',
    'Professional technical services UAE',
    'Residential renovation experts',
    'Commercial renovation services',
    'Property maintenance UAE',
    'Villa renovation company',
  ],
};

export function getOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': `${SITE_CONFIG.domain}/#organization`,
        name: SITE_CONFIG.brandName,
        url: SITE_CONFIG.domain,
        description: HOME_SEO.description,
        email: SITE_CONFIG.email,
        telephone: SITE_CONFIG.phone,
        address: {
          '@type': 'PostalAddress',
          streetAddress: SITE_CONFIG.location.addressLine,
          addressLocality: SITE_CONFIG.location.city,
          addressCountry: 'AE',
        },
        areaServed: ['Dubai', 'Abu Dhabi', 'United Arab Emirates'],
        knowsAbout: [
          'Air Conditioning & HVAC',
          'Electrical & Lighting',
          'Interior Fit-Out & Renovation',
          'Plumbing & Drainage',
          'Building Maintenance',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_CONFIG.domain}/#website`,
        url: SITE_CONFIG.domain,
        name: SITE_CONFIG.brandName,
        publisher: {
          '@id': `${SITE_CONFIG.domain}/#organization`,
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE_CONFIG.domain}/#webpage`,
        url: `${SITE_CONFIG.domain}/`,
        name: HOME_SEO.title,
        description: HOME_SEO.description,
        isPartOf: {
          '@id': `${SITE_CONFIG.domain}/#website`,
        },
        about: {
          '@id': `${SITE_CONFIG.domain}/#organization`,
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_CONFIG.domain}/#faq`,
        mainEntity: PHILOSOPHY_DATA.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

export function getAboutPageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': `${SITE_CONFIG.domain}/about#webpage`,
        url: `${SITE_CONFIG.domain}/about`,
        name: ABOUT_SEO.title,
        description: ABOUT_SEO.description,
        isPartOf: {
          '@id': `${SITE_CONFIG.domain}/#website`,
        },
        mainEntity: {
          '@id': `${SITE_CONFIG.domain}/#organization`,
        },
      },
      {
        '@type': 'Organization',
        '@id': `${SITE_CONFIG.domain}/#organization`,
        name: SITE_CONFIG.brandName,
        url: SITE_CONFIG.domain,
        description: ABOUT_SEO.description,
        areaServed: 'United Arab Emirates',
      },
    ],
  };
}
