import { ServiceDetailHero } from '../../components/services/ServiceDetailHero';
import { ServiceInteractiveFeature } from '../../components/services/ServiceInteractiveFeature';
import {
  RelatedServicesSection,
  ServiceDetailCta,
  ServiceFaqSection,
  ServiceOverviewSection,
  ServiceProcessTimeline,
} from '../../components/services/ServiceDetailSections';

export function FinishingLayout({ service }) {
  return (
    <div className="bg-surface">
      <ServiceDetailHero service={service} variant="finishing" />
      <ServiceInteractiveFeature key={service.slug} service={service} />
      <ServiceOverviewSection service={service} />
      <ServiceProcessTimeline service={service} dark />
      <ServiceFaqSection service={service} />
      <RelatedServicesSection relatedSlugs={service.relatedSlugs} />
      <ServiceDetailCta service={service} />
    </div>
  );
}
