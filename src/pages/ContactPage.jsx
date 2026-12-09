import { Helmet } from 'react-helmet-async';
import { CONTACT_SEO, getContactPageJsonLd } from '../data/seoData';
import { VERIFIED_CONTACT } from '../data/contactInfo';
import { buildCanonicalUrl } from '../utils/seo';
import { MainLayout } from '../layouts/MainLayout';
import { ContactHeroSection } from '../components/contact/ContactHeroSection';
import { ContactChannelsSection } from '../components/contact/ContactChannelsSection';
import { ProjectEnquirySection } from '../components/contact/ProjectEnquirySection';
import { UaeCoverageSection } from '../components/contact/UaeCoverageSection';
import { ContactFaqSection } from '../components/contact/ContactFaqSection';
import { ContactClosingCtaSection } from '../components/contact/ContactClosingCtaSection';

export function ContactPage() {
  const canonicalUrl = buildCanonicalUrl(VERIFIED_CONTACT.domain, CONTACT_SEO.canonicalPath);
  const ogImageUrl = buildCanonicalUrl(VERIFIED_CONTACT.domain, CONTACT_SEO.ogImage);
  const jsonLd = getContactPageJsonLd();

  return (
    <MainLayout>
      <Helmet htmlAttributes={{ lang: 'en' }}>
        <title>{CONTACT_SEO.title}</title>
        <meta name="description" content={CONTACT_SEO.description} />
        <meta name="keywords" content={CONTACT_SEO.keywords.join(', ')} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />

        {/* Open Graph Metadata */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={VERIFIED_CONTACT.brandName} />
        <meta property="og:title" content={CONTACT_SEO.title} />
        <meta property="og:description" content={CONTACT_SEO.description} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={ogImageUrl} />
        <meta
          property="og:image:alt"
          content="PS Technical Services architectural consultation and renovation enquiry"
        />

        {/* Twitter / X Metadata */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={CONTACT_SEO.title} />
        <meta name="twitter:description" content={CONTACT_SEO.description} />
        <meta name="twitter:image" content={ogImageUrl} />

        {/* Structured Data */}
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <ContactHeroSection />
      <ContactChannelsSection />
      <ProjectEnquirySection />
      <UaeCoverageSection />
      <ContactFaqSection />
      <ContactClosingCtaSection />
    </MainLayout>
  );
}
