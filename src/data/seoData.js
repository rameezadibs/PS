import { SITE_CONFIG } from './siteConfig';
import { VERIFIED_CONTACT } from './contactInfo';
import { PHILOSOPHY_DATA } from './homeData';
import { SERVICES_FAQ_DATA, SERVICES_LIST } from './services';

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

export const CONTACT_SEO = {
  title: 'Contact PS Technical Services | Renovation & Maintenance UAE',
  description:
    'Contact PS Technical Services for professional villa, home, kitchen, bathroom and office renovation and property maintenance services across the UAE. Discuss your next project with our team.',
  canonicalPath: '/contact',
  ogImage: '/images/about-doorway.webp',
  keywords: [
    'Contact renovation company UAE',
    'Renovation services enquiry UAE',
    'Villa renovation consultation',
    'Home renovation services UAE',
    'Property maintenance company UAE',
    'Professional technical services UAE',
  ],
};

export const SERVICES_SEO = {
  title: 'Renovation & Technical Services in UAE | PS Technical Services',
  description:
    'Explore 18 renovation and maintenance services in the UAE, including home, villa, kitchen, bathroom, electrical, plumbing, AC, roofing and waterproofing works.',
  canonicalPath: '/services',
  ogImage: '/images/project-hospitality.webp',
  keywords: [
    'Renovation services in UAE',
    'Technical services in UAE',
    'Property maintenance services UAE',
    'Home renovation company UAE',
    'Residential renovation services',
    'Commercial renovation services',
    'Building maintenance services UAE',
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

export function getContactPageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        '@id': `${VERIFIED_CONTACT.domain}/contact#webpage`,
        url: `${VERIFIED_CONTACT.domain}/contact`,
        name: CONTACT_SEO.title,
        description: CONTACT_SEO.description,
        isPartOf: {
          '@id': `${VERIFIED_CONTACT.domain}/#website`,
        },
        mainEntity: {
          '@id': `${VERIFIED_CONTACT.domain}/#organization`,
        },
      },
      {
        '@type': 'Organization',
        '@id': `${VERIFIED_CONTACT.domain}/#organization`,
        name: VERIFIED_CONTACT.brandName,
        url: VERIFIED_CONTACT.domain,
        telephone: VERIFIED_CONTACT.phoneDisplay,
        email: VERIFIED_CONTACT.email,
        areaServed: VERIFIED_CONTACT.areaServed,
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: VERIFIED_CONTACT.phoneDisplay,
          email: VERIFIED_CONTACT.email,
          contactType: 'customer service',
          areaServed: 'AE',
        },
      },
    ],
  };
}

export function getServicesPageJsonLd() {
  const organizationRef = { '@id': `${VERIFIED_CONTACT.domain}/#organization` };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${VERIFIED_CONTACT.domain}/services#webpage`,
        url: `${VERIFIED_CONTACT.domain}/services`,
        name: SERVICES_SEO.title,
        description: SERVICES_SEO.description,
        isPartOf: {
          '@id': `${VERIFIED_CONTACT.domain}/#website`,
        },
        about: organizationRef,
        mainEntity: {
          '@id': `${VERIFIED_CONTACT.domain}/services#catalog`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${VERIFIED_CONTACT.domain}/services#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${VERIFIED_CONTACT.domain}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Services',
            item: `${VERIFIED_CONTACT.domain}/services`,
          },
        ],
      },
      {
        '@type': 'Organization',
        '@id': `${VERIFIED_CONTACT.domain}/#organization`,
        name: VERIFIED_CONTACT.brandName,
        url: VERIFIED_CONTACT.domain,
        telephone: VERIFIED_CONTACT.phoneDisplay,
        email: VERIFIED_CONTACT.email,
        areaServed: VERIFIED_CONTACT.areaServed,
      },
      {
        '@type': 'OfferCatalog',
        '@id': `${VERIFIED_CONTACT.domain}/services#catalog`,
        name: 'PS Technical Services — Renovation & Technical Services Catalogue',
        itemListElement: SERVICES_LIST.map((service, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Service',
            '@id': `${VERIFIED_CONTACT.domain}/services#${service.anchorId}`,
            name: service.name,
            serviceType: service.categoryLabel,
            description: service.description,
            url: `${VERIFIED_CONTACT.domain}/services#${service.anchorId}`,
            areaServed: VERIFIED_CONTACT.areaServed,
            provider: organizationRef,
          },
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${VERIFIED_CONTACT.domain}/services#faq`,
        mainEntity: SERVICES_FAQ_DATA.items.map((faq) => ({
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

export function getServiceDetailJsonLd(service) {
  const serviceUrl = `${VERIFIED_CONTACT.domain}/services/${service.slug}`;
  const orgRef = { '@id': `${VERIFIED_CONTACT.domain}/#organization` };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${serviceUrl}#webpage`,
        url: serviceUrl,
        name: service.seoTitle,
        description: service.metaDescription,
        isPartOf: {
          '@id': `${VERIFIED_CONTACT.domain}/#website`,
        },
        about: {
          '@id': `${serviceUrl}#service`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${serviceUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${VERIFIED_CONTACT.domain}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Services',
            item: `${VERIFIED_CONTACT.domain}/services`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: service.name,
            item: serviceUrl,
          },
        ],
      },
      {
        '@type': 'Organization',
        '@id': `${VERIFIED_CONTACT.domain}/#organization`,
        name: VERIFIED_CONTACT.brandName,
        url: VERIFIED_CONTACT.domain,
        telephone: VERIFIED_CONTACT.phoneDisplay,
        email: VERIFIED_CONTACT.email,
        areaServed: VERIFIED_CONTACT.areaServed,
      },
      {
        '@type': 'Service',
        '@id': `${serviceUrl}#service`,
        name: service.name,
        serviceType: service.categoryLabel,
        description: service.metaDescription,
        url: serviceUrl,
        areaServed: VERIFIED_CONTACT.areaServed,
        provider: orgRef,
      },
      {
        '@type': 'FAQPage',
        '@id': `${serviceUrl}#faq`,
        mainEntity: service.faqs.map((faq) => ({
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
