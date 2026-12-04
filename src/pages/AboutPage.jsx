import { Helmet } from 'react-helmet-async';
import { ABOUT_SEO, getAboutPageJsonLd } from '../data/seoData';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildCanonicalUrl } from '../utils/seo';
import { MainLayout } from '../layouts/MainLayout';
import { AboutHeroSection } from '../components/about/AboutHeroSection';
import { WhoWeAreSection } from '../components/about/WhoWeAreSection';
import { PhilosophyManifestoSection } from '../components/about/PhilosophyManifestoSection';
import { MissionVisionSection } from '../components/about/MissionVisionSection';
import { CraftsmanshipStorySection } from '../components/about/CraftsmanshipStorySection';
import { ValuesEditorialSection } from '../components/about/ValuesEditorialSection';
import { UaeCommitmentSection } from '../components/about/UaeCommitmentSection';
import { AboutClosingCtaSection } from '../components/about/AboutClosingCtaSection';

export function AboutPage() {
  const canonicalUrl = buildCanonicalUrl(SITE_CONFIG.domain, ABOUT_SEO.canonicalPath);
  const ogImageUrl = buildCanonicalUrl(SITE_CONFIG.domain, ABOUT_SEO.ogImage);
  const jsonLd = getAboutPageJsonLd();

  return (
    <MainLayout>
      <Helmet htmlAttributes={{ lang: 'en' }}>
        <title>{ABOUT_SEO.title}</title>
        <meta name="description" content={ABOUT_SEO.description} />
        <meta name="keywords" content={ABOUT_SEO.keywords.join(', ')} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />

        {/* Open Graph Metadata */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE_CONFIG.brandName} />
        <meta property="og:title" content={ABOUT_SEO.title} />
        <meta property="og:description" content={ABOUT_SEO.description} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={ogImageUrl} />
        <meta
          property="og:image:alt"
          content="PS Technical Services architectural renovation and craftsmanship"
        />

        {/* Twitter / X Metadata */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={ABOUT_SEO.title} />
        <meta name="twitter:description" content={ABOUT_SEO.description} />
        <meta name="twitter:image" content={ogImageUrl} />

        {/* Structured Data */}
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <AboutHeroSection />
      <WhoWeAreSection />
      <PhilosophyManifestoSection />
      <MissionVisionSection />
      <CraftsmanshipStorySection />
      <ValuesEditorialSection />
      <UaeCommitmentSection />
      <AboutClosingCtaSection />
    </MainLayout>
  );
}
