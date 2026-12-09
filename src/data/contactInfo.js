export const VERIFIED_CONTACT = {
  brandName: 'PS Technical Services',
  shortMark: 'PS',
  domain: 'https://pstechnicalservices.com',
  phoneDisplay: '+971 52 755 9194',
  phoneHref: 'tel:+971527559194',
  whatsappNumber: '971527559194',
  whatsappBaseUrl: 'https://wa.me/971527559194',
  email: 'hello@pstechnicalservices.com',
  emailHref: 'mailto:hello@pstechnicalservices.com',
  defaultWhatsappMessage:
    'Hello PS Technical Services, I would like to enquire about your renovation and maintenance services.',
  areaServed: 'United Arab Emirates',
};

/**
 * Builds a properly URL-encoded WhatsApp URL with an optional prefilled message.
 * @param {string} message
 * @returns {string}
 */
export function buildWhatsAppUrl(message = VERIFIED_CONTACT.defaultWhatsappMessage) {
  return `${VERIFIED_CONTACT.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
