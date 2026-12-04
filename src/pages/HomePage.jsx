import { Helmet } from 'react-helmet-async';
import { HOME_SEO, getOrganizationJsonLd } from '../data/seoData';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildCanonicalUrl } from '../utils/seo';
import { MainLayout } from '../layouts/MainLayout';
import { HeroSection } from '../components/home/HeroSection';
import { PhilosophySection } from '../components/home/PhilosophySection';
import { DisciplinesSection } from '../components/home/DisciplinesSection';
import { ProcessSection } from '../components/home/ProcessSection';
import { StandardsStripSection } from '../components/home/StandardsStripSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { HomeCtaSection } from '../components/home/HomeCtaSection';

export function HomePage() {
  const canonicalUrl = buildCanonicalUrl(SITE_CONFIG.domain, HOME_SEO.canonicalPath);
  const ogImageUrl = buildCanonicalUrl(SITE_CONFIG.domain, HOME_SEO.ogImage);
  const jsonLd = getOrganizationJsonLd();

  return (
    <MainLayout>
      <Helmet htmlAttributes={{ lang: 'en' }}>
        <title>{HOME_SEO.title}</title>
        <meta name="description" content={HOME_SEO.description} />
        <meta name="keywords" content={HOME_SEO.keywords.join(', ')} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />

        {/* Open Graph Metadata */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE_CONFIG.brandName} />
        <meta property="og:title" content={HOME_SEO.title} />
        <meta property="og:description" content={HOME_SEO.description} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={ogImageUrl} />
        <meta property="og:image:alt" content="PS Technical Services architectural MEP atrium" />

        {/* Twitter / X Metadata */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={HOME_SEO.title} />
        <meta name="twitter:description" content={HOME_SEO.description} />
        <meta name="twitter:image" content={ogImageUrl} />

        {/* Structured Data */}
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <HeroSection />
      <PhilosophySection />
      <DisciplinesSection />
      <ProcessSection />
      <StandardsStripSection />
      <TestimonialsSection />
      <HomeCtaSection />
    </MainLayout>
  );
}
