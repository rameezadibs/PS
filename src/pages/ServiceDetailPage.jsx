import { Helmet } from 'react-helmet-async';
import { useParams } from 'react-router-dom';
import { getServiceBySlug } from '../data/services';
import { getServiceDetailJsonLd } from '../data/seoData';
import { VERIFIED_CONTACT } from '../data/contactInfo';
import { buildCanonicalUrl } from '../utils/seo';
import { MainLayout } from '../layouts/MainLayout';
import { RenovationLayout } from '../layouts/services/RenovationLayout';
import { FinishingLayout } from '../layouts/services/FinishingLayout';
import { TechnicalLayout } from '../layouts/services/TechnicalLayout';
import { ProtectionLayout } from '../layouts/services/ProtectionLayout';
import { NotFoundPage } from './NotFoundPage';

const LAYOUT_COMPONENTS = {
  renovation: RenovationLayout,
  finishing: FinishingLayout,
  technical: TechnicalLayout,
  roofing: ProtectionLayout,
};

export function ServiceDetailPage() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) {
    return <NotFoundPage />;
  }

  const canonicalUrl = buildCanonicalUrl(VERIFIED_CONTACT.domain, `/services/${service.slug}`);
  const ogImageUrl = buildCanonicalUrl(VERIFIED_CONTACT.domain, `${service.imageBase}.webp`);
  const jsonLd = getServiceDetailJsonLd(service);
  const CategoryLayout = LAYOUT_COMPONENTS[service.layoutType] || RenovationLayout;

  return (
    <MainLayout>
      <Helmet htmlAttributes={{ lang: 'en' }}>
        <title>{service.seoTitle}</title>
        <meta name="description" content={service.metaDescription} />
        <meta name="keywords" content={service.keywords.join(', ')} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />

        {/* Open Graph Metadata */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={VERIFIED_CONTACT.brandName} />
        <meta property="og:title" content={service.seoTitle} />
        <meta property="og:description" content={service.metaDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={ogImageUrl} />
        <meta property="og:image:alt" content={service.alt} />

        {/* Twitter / X Metadata */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={service.seoTitle} />
        <meta name="twitter:description" content={service.metaDescription} />
        <meta name="twitter:image" content={ogImageUrl} />

        {/* Structured Data (WebPage, BreadcrumbList, Service, FAQPage) */}
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <CategoryLayout service={service} />
    </MainLayout>
  );
}
