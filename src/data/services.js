import { SERVICE_DETAILS } from './serviceDetails.js';

export const SERVICE_CATEGORIES = [
  {
    id: 'all',
    label: 'All Services',
    count: 18,
    href: '#service-directory',
  },
  {
    id: 'renovation-remodeling',
    label: 'Renovation & Remodeling',
    count: 7,
    sectionNumber: '01 / PROPERTY TRANSFORMATION',
    title: 'Renovation & Remodeling Services',
    subtitle: 'Reimagine the spaces where life happens.',
    description:
      'Whether you are upgrading a single room or planning a complete property transformation, our renovation and remodeling services help improve the functionality, comfort and appearance of residential and commercial environments.',
    href: '#renovation-remodeling',
  },
  {
    id: 'interior-finishing',
    label: 'Interior Finishing',
    count: 3,
    sectionNumber: '02 / ARCHITECTURAL FINISHES',
    title: 'Interior Finishing & Improvement Services',
    subtitle: 'The details that define a space.',
    description:
      'Thoughtful finishes play an essential role in how a property looks and feels. Our interior finishing services help create refined, practical and visually cohesive environments.',
    href: '#interior-finishing',
  },
  {
    id: 'technical-maintenance',
    label: 'Technical & Maintenance',
    count: 6,
    sectionNumber: '03 / TECHNICAL EXPERTISE',
    title: 'Technical & Maintenance Services',
    subtitle: 'Reliable solutions beyond the surface.',
    description:
      'A well-maintained property depends on systems that operate effectively. Our technical and maintenance services support the ongoing functionality, comfort and condition of residential and commercial environments.',
    href: '#technical-maintenance',
  },
  {
    id: 'roofing-waterproofing',
    label: 'Roofing & Waterproofing',
    count: 2,
    sectionNumber: '04 / PROPERTY PROTECTION',
    title: 'Roofing & Waterproofing Services',
    subtitle: 'Protection that goes beyond appearances.',
    description:
      "Protecting a property from moisture penetration and environmental exposure is an important part of maintaining its condition. Our roofing and waterproofing services address roof and floor protection requirements according to the property's specific needs.",
    href: '#roofing-waterproofing',
  },
];

export const SERVICES_HERO_DATA = {
  eyebrow: 'PROFESSIONAL RENOVATION & TECHNICAL SERVICES IN UAE',
  headline: 'Complete Solutions for Every Space.',
  supportingStatement: 'From transformation to maintenance.',
  description:
    'From complete home and villa renovations to specialized electrical, plumbing, air conditioning and property maintenance services, PS Technical Services provides comprehensive solutions for residential and commercial properties across the UAE. With over nine years of experience, we focus on quality workmanship, practical solutions and attention to detail.',
  primaryCta: { label: 'Explore Our Services', href: '#service-directory' },
  secondaryCta: { label: 'Discuss Your Requirements', to: '/contact' },
  mainImage: {
    imageBase: '/images/project-hospitality',
    alt: 'Contemporary architectural interior showcasing timber wall details, flooring and recessed ceiling lighting',
  },
  insetPanels: [
    {
      id: 'renovation',
      label: '01 · RENOVATION',
      imageBase: '/images/about-doorway',
      alt: 'Renovated open living space with stone and timber finishes',
    },
    {
      id: 'finishing',
      label: '02 · FINISHING',
      imageBase: '/images/service-ceiling',
      alt: 'Contemporary gypsum ceiling with integrated architectural lighting',
    },
    {
      id: 'technical',
      label: '03 · TECHNICAL',
      imageBase: '/images/service-electrical',
      alt: 'Technical electrical and building services workmanship',
    },
  ],
};

export const SERVICES_LIST = [
  // Category 01 — Renovation & Remodeling (7)
  {
    id: 'full-home-renovation',
    anchorId: 'full-home-renovation',
    number: '01',
    name: 'Full Home Renovation',
    category: 'renovation-remodeling',
    categoryLabel: 'Renovation & Remodeling',
    description:
      'Transform your home into a more functional, comfortable and visually refined living environment through full home renovation UAE solutions tailored to your requirements.',
    scope: [
      'Complete residential refurbishment',
      'Living and bedroom improvements',
      'Interior finishing',
      'Layout-related renovation works',
      'Kitchen and bathroom upgrades',
      'Property modernization',
    ],
    enquiryLabel: 'Enquire About Home Renovation',
    imageBase: '/images/about-doorway',
    alt: 'Contemporary renovated residential home interior featuring open living spaces and timber wall finishes',
    keywords: ['full home renovation', 'house refurbishment', 'residential renovation', 'home remodeling', 'apartment renovation'],
  },
  {
    id: 'kitchen-remodeling',
    anchorId: 'kitchen-remodeling',
    number: '02',
    name: 'Kitchen Remodeling',
    category: 'renovation-remodeling',
    categoryLabel: 'Renovation & Remodeling',
    description:
      'Create a kitchen that combines everyday functionality with thoughtful design. Our kitchen remodeling UAE solutions focus on improving layouts, finishes, storage and the overall usability of your kitchen.',
    scope: [
      'Kitchen refurbishment',
      'Cabinetry improvements',
      'Countertop upgrades',
      'Wall and floor finishes',
      'Kitchen lighting improvements',
      'Plumbing and electrical coordination',
    ],
    enquiryLabel: 'Enquire About Kitchen Remodeling',
    imageBase: '/images/service-kitchen',
    alt: 'Contemporary remodeled kitchen featuring stone countertops and modern cabinetry',
    keywords: ['kitchen remodeling', 'kitchen renovation', 'cabinets', 'countertop', 'cooking space'],
  },
  {
    id: 'bathroom-renovation',
    anchorId: 'bathroom-renovation',
    number: '03',
    name: 'Bathroom Renovation',
    category: 'renovation-remodeling',
    categoryLabel: 'Renovation & Remodeling',
    description:
      'Upgrade your bathroom with practical layouts, contemporary finishes and carefully executed bathroom renovation UAE works that improve comfort and everyday functionality.',
    scope: [
      'Bathroom refurbishment',
      'Wall and floor tiling',
      'Sanitary fixture installation',
      'Vanity improvements',
      'Plumbing works',
      'Waterproofing coordination',
    ],
    enquiryLabel: 'Enquire About Bathroom Renovation',
    imageBase: '/images/service-bathroom',
    alt: 'Modern renovated bathroom with stone wall tiling, vanity and contemporary fixtures',
    keywords: ['bathroom renovation', 'washroom', 'toilet', 'sanitary', 'vanity', 'shower'],
  },
  {
    id: 'office-renovation',
    anchorId: 'office-renovation',
    number: '04',
    name: 'Office Renovation',
    category: 'renovation-remodeling',
    categoryLabel: 'Renovation & Remodeling',
    description:
      'Create a professional workplace that supports productivity, functionality and your business identity through carefully considered office renovation UAE solutions.',
    scope: [
      'Office refurbishment',
      'Workspace improvements',
      'Partition works',
      'Ceiling and flooring upgrades',
      'Painting and finishing',
      'Technical services coordination',
    ],
    enquiryLabel: 'Enquire About Office Renovation',
    imageBase: '/images/project-commercial',
    alt: 'Contemporary commercial office interior with architectural reception and linear ceiling lighting',
    keywords: ['office renovation', 'workspace', 'commercial fit out', 'partitions', 'corporate'],
  },
  {
    id: 'villa-renovation',
    anchorId: 'villa-renovation',
    number: '05',
    name: 'Villa Renovation',
    category: 'renovation-remodeling',
    categoryLabel: 'Renovation & Remodeling',
    description:
      'Enhance your villa through comprehensive villa renovation UAE solutions that consider architectural character, functionality, comfort and the requirements of modern living.',
    scope: [
      'Complete villa refurbishment',
      'Interior and exterior improvements',
      'Kitchen and bathroom upgrades',
      'Flooring and ceiling works',
      'Painting and decorative finishes',
      'Technical and maintenance improvements',
    ],
    enquiryLabel: 'Enquire About Villa Renovation',
    imageBase: '/images/about-materials',
    alt: 'Contemporary renovated residential villa showcasing timber cladding, glass and outdoor living areas',
    keywords: ['villa renovation', 'townhouse', 'mansion', 'residential refurbishment'],
  },
  {
    id: 'shop-renovation',
    anchorId: 'shop-renovation',
    number: '06',
    name: 'Shop Renovation',
    category: 'renovation-remodeling',
    categoryLabel: 'Renovation & Remodeling',
    description:
      'Improve your retail environment with shop renovation UAE solutions designed to support customer experience, practical operations and the visual identity of your business.',
    scope: [
      'Retail shop refurbishment',
      'Interior finishing',
      'Display area improvements',
      'Flooring and ceiling works',
      'Lighting coordination',
      'Painting and decorative finishes',
    ],
    enquiryLabel: 'Enquire About Shop Renovation',
    imageBase: '/images/service-shop',
    alt: 'Professionally renovated contemporary retail shop interior with clean display areas',
    keywords: ['shop renovation', 'retail', 'store', 'showroom', 'boutique', 'commercial'],
  },
  {
    id: 'interior-exterior-renovation',
    anchorId: 'interior-exterior-renovation',
    number: '07',
    name: 'Interior & Exterior Renovation',
    category: 'renovation-remodeling',
    categoryLabel: 'Renovation & Remodeling',
    description:
      'Refresh the appearance and functionality of your property through coordinated interior and exterior renovation UAE works tailored to its condition and requirements.',
    scope: [
      'Interior refurbishment',
      'Exterior property improvements',
      'Surface restoration',
      'Wall and ceiling improvements',
      'Painting and finishing',
      'General renovation works',
    ],
    enquiryLabel: 'Enquire About Interior & Exterior Renovation',
    imageBase: '/images/hero-architecture',
    alt: 'Renovated contemporary property featuring coordinated architectural interior and exterior details',
    keywords: ['interior and exterior renovation', 'facade', 'property restoration', 'outdoor upgrade'],
  },

  // Category 02 — Interior Finishing & Improvement (3)
  {
    id: 'painting-work',
    anchorId: 'painting-work',
    number: '08',
    name: 'Painting Work',
    category: 'interior-finishing',
    categoryLabel: 'Interior Finishing',
    description:
      'Refresh and protect interior and exterior surfaces through professional painting services UAE solutions that improve the overall appearance of residential and commercial properties.',
    scope: [
      'Interior wall painting',
      'Exterior painting',
      'Ceiling painting',
      'Surface preparation',
      'Repainting and touch-ups',
      'Decorative paint finishes',
    ],
    enquiryLabel: 'Enquire About Painting Work',
    imageBase: '/images/service-painting',
    alt: 'Professional painter applying a clean interior wall finish with a roller',
    keywords: ['painting work', 'wall paint', 'painter', 'interior painting', 'exterior painting', 'repainting'],
  },
  {
    id: 'gypsum-false-ceiling',
    anchorId: 'gypsum-false-ceiling',
    number: '09',
    name: 'Gypsum & False Ceiling',
    category: 'interior-finishing',
    categoryLabel: 'Interior Finishing',
    description:
      'Enhance interior spaces through gypsum ceiling installation UAE and false ceiling services UAE that complement architectural design, lighting arrangements and functional requirements.',
    scope: [
      'Gypsum ceiling installation',
      'False ceiling works',
      'Gypsum partitions',
      'Decorative ceiling details',
      'Ceiling repairs',
      'Lighting integration coordination',
    ],
    enquiryLabel: 'Enquire About Gypsum & False Ceiling',
    imageBase: '/images/service-ceiling',
    alt: 'Contemporary gypsum false ceiling featuring clean lines and recessed architectural lighting',
    keywords: ['gypsum', 'false ceiling', 'ceiling', 'drywall', 'gypsum partition', 'recessed lighting'],
  },
  {
    id: 'flooring-works',
    anchorId: 'flooring-works',
    number: '10',
    name: 'Flooring Works',
    category: 'interior-finishing',
    categoryLabel: 'Interior Finishing',
    description:
      'Improve the appearance, comfort and practicality of your property through flooring services UAE solutions selected to suit the space and its intended use.',
    scope: [
      'Tile flooring',
      'Floor replacement',
      'Flooring refurbishment',
      'Surface preparation',
      'Floor finishing',
      'Flooring repair works',
    ],
    enquiryLabel: 'Enquire About Flooring Works',
    imageBase: '/images/service-flooring',
    alt: 'Architectural close-up of professionally installed contemporary marble tile flooring',
    keywords: ['flooring', 'tiles', 'marble floor', 'parquet', 'floor replacement', 'tiling'],
  },

  // Category 03 — Technical & Maintenance Services (6)
  {
    id: 'electrical-services',
    anchorId: 'electrical-services',
    number: '11',
    name: 'Electrical Services',
    category: 'technical-maintenance',
    categoryLabel: 'Technical & Maintenance',
    description:
      'Professional electrical services UAE supporting the installation, maintenance and repair requirements of residential and commercial properties.',
    scope: [
      'Electrical installation works',
      'Lighting installation',
      'Electrical fault identification',
      'Switch and socket replacement',
      'Wiring-related improvements',
      'Electrical maintenance',
    ],
    enquiryLabel: 'Enquire About Electrical Services',
    imageBase: '/images/service-electrical',
    alt: 'Qualified electrical technician working carefully on an interior distribution panel',
    keywords: ['electrical', 'electrician', 'wiring', 'lighting', 'sockets', 'switches', 'power fault', 'circuit'],
  },
  {
    id: 'plumbing-services',
    anchorId: 'plumbing-services',
    number: '12',
    name: 'Plumbing Services',
    category: 'technical-maintenance',
    categoryLabel: 'Technical & Maintenance',
    description:
      'Practical plumbing services UAE solutions addressing installation, repair and maintenance requirements to help maintain reliable water supply and drainage systems.',
    scope: [
      'Plumbing installation',
      'Water leakage repairs',
      'Pipe replacement',
      'Fixture installation',
      'Drainage-related maintenance',
      'General plumbing repairs',
    ],
    enquiryLabel: 'Enquire About Plumbing Services',
    imageBase: '/images/project-mep',
    alt: 'Precision building plumbing pipes, valves and pressure connections',
    keywords: ['plumbing', 'water leakage', 'leak', 'pipes', 'drainage', 'plumber', 'taps', 'fixtures'],
  },
  {
    id: 'ac-installation-maintenance',
    anchorId: 'ac-installation-maintenance',
    number: '13',
    name: 'AC Installation & Maintenance',
    category: 'technical-maintenance',
    categoryLabel: 'Technical & Maintenance',
    description:
      'Professional AC installation UAE and AC maintenance UAE services supporting comfortable indoor environments throughout the year.',
    scope: [
      'AC installation',
      'Air conditioning maintenance',
      'Cooling system inspections',
      'AC servicing',
      'Fault identification',
      'General AC repair works',
    ],
    enquiryLabel: 'Enquire About AC Services',
    imageBase: '/images/service-ac',
    alt: 'Outdoor air conditioning unit mounted cleanly for residential or commercial cooling',
    keywords: ['ac', 'air conditioning', 'hvac', 'cooling', 'chiller', 'split ac', 'ac repair', 'thermostat'],
  },
  {
    id: 'swimming-pool-maintenance',
    anchorId: 'swimming-pool-maintenance',
    number: '14',
    name: 'Swimming Pool Maintenance',
    category: 'technical-maintenance',
    categoryLabel: 'Technical & Maintenance',
    description:
      'Swimming pool maintenance UAE solutions designed to support cleanliness, functionality and the ongoing condition of residential and commercial swimming pools.',
    scope: [
      'Swimming pool cleaning',
      'Pool equipment inspections',
      'Filtration system maintenance',
      'Routine pool maintenance',
      'Pool system servicing',
      'General maintenance requirements',
    ],
    enquiryLabel: 'Enquire About Swimming Pool Maintenance',
    imageBase: '/images/service-pool',
    alt: 'Clean outdoor villa swimming pool surrounded by contemporary patio finishes',
    keywords: ['swimming pool', 'pool cleaning', 'pool maintenance', 'filtration', 'villa pool'],
  },
  {
    id: 'water-heater-repair-installation',
    anchorId: 'water-heater-repair-installation',
    number: '15',
    name: 'Water Heater Repair & Installation',
    category: 'technical-maintenance',
    categoryLabel: 'Technical & Maintenance',
    description:
      'Water heater repair UAE, installation and maintenance solutions that address hot water system requirements for residential and commercial properties.',
    scope: [
      'Water heater installation',
      'Water heater replacement',
      'Fault identification',
      'Water heater repair',
      'Connection inspections',
      'General servicing',
    ],
    enquiryLabel: 'Enquire About Water Heater Services',
    imageBase: '/images/service-water-heater',
    alt: 'Hot water boiler and pipework assembly inspected in a residential utility room',
    keywords: ['water heater', 'hot water', 'boiler', 'geyser', 'heater repair', 'tank'],
  },
  {
    id: 'ac-dust-cleaning',
    anchorId: 'ac-dust-cleaning',
    number: '16',
    name: 'AC Dust Cleaning',
    category: 'technical-maintenance',
    categoryLabel: 'Technical & Maintenance',
    description:
      'Professional AC dust cleaning UAE services focused on removing accumulated dust and debris from accessible air conditioning components and air distribution areas, depending on the system and agreed service scope.',
    scope: [
      'AC filter cleaning',
      'Air conditioning component cleaning',
      'Dust removal',
      'Vent and grille cleaning',
      'Accessible duct cleaning where applicable',
      'General AC cleanliness inspections',
    ],
    enquiryLabel: 'Enquire About AC Dust Cleaning',
    imageBase: '/images/service-ac-cleaning',
    alt: 'Clean air conditioning ventilation ducts and air distribution components',
    keywords: ['ac', 'air conditioning', 'ac dust cleaning', 'duct cleaning', 'vent cleaning', 'filter cleaning'],
  },

  // Category 04 — Roofing & Waterproofing (2)
  {
    id: 'waterproof-work',
    anchorId: 'waterproof-work',
    number: '17',
    name: 'Waterproof Work (Roof & Floor)',
    category: 'roofing-waterproofing',
    categoryLabel: 'Roofing & Waterproofing',
    description:
      'Roof waterproofing UAE and floor waterproofing UAE services designed to help address moisture penetration and protect building surfaces from water-related damage.',
    scope: [
      'Roof waterproofing',
      'Floor waterproofing',
      'Surface preparation',
      'Waterproofing membrane application',
      'Water seepage-related improvements',
      'Waterproofing repair works',
    ],
    enquiryLabel: 'Enquire About Waterproofing',
    imageBase: '/images/about-plans',
    alt: 'Roof and floor protection assessment and architectural waterproofing preparation',
    keywords: ['waterproof', 'waterproofing', 'water leakage', 'roof leak', 'seepage', 'roof', 'moisture'],
  },
  {
    id: 'gi-sheet-roofing',
    anchorId: 'gi-sheet-roofing',
    number: '18',
    name: 'GI Sheet Roofing Work',
    category: 'roofing-waterproofing',
    categoryLabel: 'Roofing & Waterproofing',
    description:
      'Galvanized iron GI sheet roofing UAE solutions for suitable residential, commercial and other property applications, based on structural requirements and project conditions.',
    scope: [
      'GI sheet roofing installation',
      'Roofing sheet replacement',
      'Existing roofing improvements',
      'Sheet fixing and finishing',
      'Roof maintenance',
      'Roofing-related repair works',
    ],
    enquiryLabel: 'Enquire About GI Sheet Roofing',
    imageBase: '/images/service-roofing',
    alt: 'Galvanized metal sheet roofing installation with clean structural fastening',
    keywords: ['roof', 'roofing', 'gi sheet', 'galvanized iron', 'metal roof', 'shed roof'],
  },
];

export const SOLUTION_FINDER_GOALS = [
  {
    id: 'renovate-property',
    label: 'I want to renovate my property',
    summary: 'Comprehensive multi-room or whole-property transformations for residences and villas.',
    serviceIds: ['full-home-renovation', 'villa-renovation', 'interior-exterior-renovation'],
  },
  {
    id: 'upgrade-room',
    label: 'I want to upgrade a specific room',
    summary: 'Focused remodeling and architectural finishing for kitchens, bathrooms, walls, ceilings and floors.',
    serviceIds: [
      'kitchen-remodeling',
      'bathroom-renovation',
      'flooring-works',
      'painting-work',
      'gypsum-false-ceiling',
    ],
  },
  {
    id: 'improve-business',
    label: 'I want to improve my business premises',
    summary: 'Practical workspace, retail showroom and commercial refurbishment tailored to operations.',
    serviceIds: ['office-renovation', 'shop-renovation', 'interior-exterior-renovation'],
  },
  {
    id: 'repairs-maintenance',
    label: 'I need repairs or technical maintenance',
    summary: 'Reliable electrical, plumbing, air conditioning, hot water and pool maintenance solutions.',
    serviceIds: [
      'electrical-services',
      'plumbing-services',
      'ac-installation-maintenance',
      'ac-dust-cleaning',
      'water-heater-repair-installation',
      'swimming-pool-maintenance',
    ],
  },
  {
    id: 'roof-protection',
    label: 'I need roof or water protection solutions',
    summary: 'Surface waterproofing and galvanized metal roofing protection tailored to property conditions.',
    serviceIds: ['waterproof-work', 'gi-sheet-roofing'],
  },
];

export const SERVICES_COMMITMENTS_DATA = {
  heading: 'One trusted partner. Multiple solutions.',
  description:
    'From renovation and finishing works to specialized technical maintenance, PS Technical Services brings a comprehensive range of property improvement solutions together, helping clients address different requirements through one professional point of contact.',
  commitments: [
    'Over 9 Years of Experience',
    '18 Specialized Services',
    'Residential & Commercial Solutions',
    'Quality Workmanship',
    'Attention to Detail',
    'Customer-Focused Service',
  ],
};

export const SERVICES_FAQ_DATA = {
  heading: 'Frequently Asked Questions',
  items: [
    {
      question: 'What services does PS Technical Services provide?',
      answer:
        'PS Technical Services provides 18 renovation, remodeling, interior finishing, technical maintenance, roofing and waterproofing services across the UAE, supporting residential and commercial property requirements.',
    },
    {
      question: 'Do you provide complete home and villa renovation services?',
      answer:
        'Yes. Our services include full home renovation, villa renovation and interior and exterior property improvements, alongside specialized kitchen, bathroom, painting, ceiling and flooring works.',
    },
    {
      question: 'Can I request multiple services for the same property?',
      answer:
        'You can discuss multiple renovation and maintenance requirements with our team so that the appropriate service scope can be considered together.',
    },
    {
      question: 'What is the difference between AC maintenance and AC dust cleaning?',
      answer:
        'AC maintenance focuses on the servicing and operational condition of the air conditioning system, while AC dust cleaning focuses on removing accumulated dust and debris from relevant accessible components and air distribution areas.',
    },
    {
      question: 'Do you provide waterproofing for roofs and floors?',
      answer:
        'Yes. Our service range includes roof and floor waterproofing. The appropriate waterproofing approach depends on the existing surface, property condition and project requirements.',
    },
    {
      question: 'Do you provide renovation services for offices and retail shops?',
      answer:
        'Yes. PS Technical Services offers office and shop renovation services for commercial environments.',
    },
    {
      question: 'How much does renovation or maintenance work cost?',
      answer:
        'Costs depend on the service required, project scope, property condition, material selection and other project-specific requirements. Contact our team to discuss your requirements and request a quotation.',
    },
    {
      question: 'How can I request a service quotation?',
      answer:
        'Select the relevant service and use its enquiry button, or contact PS Technical Services directly through the Contact page or WhatsApp.',
    },
  ],
};

export const SERVICES_CLOSING_CTA = {
  headingLine1: 'Whatever your space needs.',
  headingLine2: 'We have a solution worth exploring.',
  description:
    'Whether you are planning a complete renovation, improving a commercial property or addressing ongoing maintenance requirements, speak with PS Technical Services about your next project.',
  primaryCta: { label: 'Request a Quotation', to: '/contact' },
  secondaryCta: { label: 'Connect on WhatsApp' },
  image: {
    imageBase: '/images/about-materials',
    alt: 'Contemporary finished residential property representing PS Technical Services quality',
  },
};

export { SERVICE_DETAILS };

/**
 * Returns full detail record for a valid service slug, combining catalogue metadata
 * and service-specific content, or null if invalid.
 * @param {string} slug
 */
export function getServiceBySlug(slug) {
  if (!slug || typeof slug !== 'string') return null;
  const normalized = slug.trim().toLowerCase();
  const base = SERVICES_LIST.find((item) => item.id === normalized);
  const detail = SERVICE_DETAILS[normalized];
  if (!base || !detail) return null;
  return { ...base, ...detail };
}

