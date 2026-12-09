import { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { SERVICES_SEO, getServicesPageJsonLd } from '../data/seoData';
import { VERIFIED_CONTACT } from '../data/contactInfo';
import { SERVICES_LIST } from '../data/services';
import { useActiveSection } from '../hooks/useActiveSection';
import { buildCanonicalUrl } from '../utils/seo';
import { MainLayout } from '../layouts/MainLayout';
import { ServicesHeroSection } from '../components/services/ServicesHeroSection';
import { ServiceDirectoryBar } from '../components/services/ServiceDirectoryBar';
import { RenovationCategorySection } from '../components/services/RenovationCategorySection';
import { FinishingCategorySection } from '../components/services/FinishingCategorySection';
import { TechnicalCategorySection } from '../components/services/TechnicalCategorySection';
import { RoofingCategorySection } from '../components/services/RoofingCategorySection';
import { SolutionFinderSection } from '../components/services/SolutionFinderSection';
import { WhyServicesSection } from '../components/services/WhyServicesSection';
import { ServicesFaqSection } from '../components/services/ServicesFaqSection';
import { ServicesClosingCtaSection } from '../components/services/ServicesClosingCtaSection';

const CATEGORY_SECTION_IDS = [
  'renovation-remodeling',
  'interior-finishing',
  'technical-maintenance',
  'roofing-waterproofing',
];

export function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const scrolledCategory = useActiveSection(CATEGORY_SECTION_IDS);

  const canonicalUrl = buildCanonicalUrl(VERIFIED_CONTACT.domain, SERVICES_SEO.canonicalPath);
  const ogImageUrl = buildCanonicalUrl(VERIFIED_CONTACT.domain, SERVICES_SEO.ogImage);
  const jsonLd = getServicesPageJsonLd();

  const activeCategory = scrolledCategory || selectedCategory;

  const matchingServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return SERVICES_LIST.filter((service) => {
      const haystack = [
        service.name,
        service.categoryLabel,
        service.description,
        ...service.scope,
        ...service.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [searchQuery]);

  const handleSelectCategory = (cat) => {
    setSelectedCategory(cat.id);
    const target = document.querySelector(cat.href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MainLayout>
      <Helmet htmlAttributes={{ lang: 'en' }}>
        <title>{SERVICES_SEO.title}</title>
        <meta name="description" content={SERVICES_SEO.description} />
        <meta name="keywords" content={SERVICES_SEO.keywords.join(', ')} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />

        {/* Open Graph Metadata */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={VERIFIED_CONTACT.brandName} />
        <meta property="og:title" content={SERVICES_SEO.title} />
        <meta property="og:description" content={SERVICES_SEO.description} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={ogImageUrl} />
        <meta
          property="og:image:alt"
          content="PS Technical Services renovation, interior finishing and technical maintenance in UAE"
        />

        {/* Twitter / X Metadata */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={SERVICES_SEO.title} />
        <meta name="twitter:description" content={SERVICES_SEO.description} />
        <meta name="twitter:image" content={ogImageUrl} />

        {/* Structured Data */}
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <ServicesHeroSection />
      <ServiceDirectoryBar
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        matchingServices={matchingServices}
        onResetSearch={() => setSearchQuery('')}
      />
      <RenovationCategorySection />
      <FinishingCategorySection />
      <TechnicalCategorySection />
      <RoofingCategorySection />
      <SolutionFinderSection />
      <WhyServicesSection />
      <ServicesFaqSection />
      <ServicesClosingCtaSection />
    </MainLayout>
  );
}
