import { VERIFIED_CONTACT } from './contactInfo';

export const SITE_CONFIG = {
  brandName: VERIFIED_CONTACT.brandName,
  shortMark: VERIFIED_CONTACT.shortMark,
  tagline: 'Complete Building Systems, Maintenance & Interior Fit-Out',
  domain: VERIFIED_CONTACT.domain,
  email: VERIFIED_CONTACT.email,
  phone: VERIFIED_CONTACT.phoneDisplay,
  whatsappUrl: VERIFIED_CONTACT.whatsappBaseUrl,
  location: {
    city: 'Dubai',
    country: VERIFIED_CONTACT.areaServed,
    addressLine: 'Al Quoz Industrial Area 3, Building 14, Suite 202',
    coordinates: 'Dubai, UAE',
  },
  hours: 'Mon – Sat · 08:00 – 19:00 (24/7 Emergency Call-Out)',
  certifications: [
    'ISO 9001 Quality',
    'ISO 14001 Environment',
    'ISO 45001 Safety',
    'DEWA Approved',
    'Civil Defense Compliant',
    '24/7 Support Team',
  ],
};
