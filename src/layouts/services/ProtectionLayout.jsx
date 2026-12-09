import { ServiceDetailHero } from '../../components/services/ServiceDetailHero';
import { ServiceInteractiveFeature } from '../../components/services/ServiceInteractiveFeature';
import {
  RelatedServicesSection,
  ServiceDetailCta,
  ServiceFaqSection,
  ServiceOverviewSection,
  ServiceProcessTimeline,
} from '../../components/services/ServiceDetailSections';

export function ProtectionLayout({ service }) {
  return (
    <div className="bg-contact-plum">
      <ServiceDetailHero service={service} variant="protection" />
      <ServiceInteractiveFeature key={service.slug} service={service} dark />
      <ServiceOverviewSection service={service} />
      <ServiceProcessTimeline service={service} dark />
      <ServiceFaqSection service={service} />
      <RelatedServicesSection relatedSlugs={service.relatedSlugs} />
      <ServiceDetailCta service={service} />
    </div>
  );
}
