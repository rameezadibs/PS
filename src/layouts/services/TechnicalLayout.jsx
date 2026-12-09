import { ServiceDetailHero } from '../../components/services/ServiceDetailHero';
import { ServiceInteractiveFeature } from '../../components/services/ServiceInteractiveFeature';
import {
  RelatedServicesSection,
  ServiceDetailCta,
  ServiceFaqSection,
  ServiceOverviewSection,
  ServiceProcessTimeline,
} from '../../components/services/ServiceDetailSections';

export function TechnicalLayout({ service }) {
  return (
    <div className="bg-contact-charcoal">
      <ServiceDetailHero service={service} variant="technical" />
      <ServiceInteractiveFeature key={service.slug} service={service} dark />
      <ServiceOverviewSection service={service} dark />
      <ServiceProcessTimeline service={service} dark />
      <ServiceFaqSection service={service} />
      <RelatedServicesSection relatedSlugs={service.relatedSlugs} />
      <ServiceDetailCta service={service} />
    </div>
  );
}
