import { SERVICES_LIST } from './services';

export const CONTACT_HERO_DATA = {
  eyebrow: 'THE FIRST STEP TOWARDS SOMETHING BETTER',
  headingLine1: 'Great spaces begin',
  headingLine2: 'with a conversation.',
  description:
    "Planning a renovation, upgrading your property or looking for reliable technical services? Tell us what you have in mind, and let's explore how we can bring your vision to life.",
  ctaLabel: "Let's Talk About Your Project",
  ctaTarget: '#project-enquiry',
  annotation: 'CONSULTATION · ARCHITECTURAL RENOVATION & MEP',
  doorwayImage: {
    imageBase: '/images/about-doorway',
    alt: 'Contemporary renovated interior viewed through a sunlit open architectural doorway',
  },
};

export const CONTACT_CHANNELS_DATA = {
  heading: "We're ready when you are.",
  channels: [
    {
      index: '01',
      title: 'Give Us a Call',
      description:
        'Prefer a direct conversation? Speak with us about your renovation or maintenance requirements.',
      actionLabel: 'Call Our Team',
      type: 'tel',
    },
    {
      index: '02',
      title: 'Connect on WhatsApp',
      description:
        'Share your requirements, inspiration, property photographs or project ideas directly with our team.',
      actionLabel: 'Start a Conversation',
      type: 'whatsapp',
    },
    {
      index: '03',
      title: 'Send Us an Email',
      description:
        'Have detailed project requirements or documents to share? Get in touch with us by email.',
      actionLabel: 'Send an Email',
      type: 'email',
    },
  ],
};

export const PROJECT_ENQUIRY_DATA = {
  label: "LET'S BUILD SOMETHING BETTER",
  headingLine1: 'Tell us about',
  headingLine2: 'your next transformation.',
  steps: [
    {
      number: '01',
      title: 'What Are You Planning?',
      subtitle: 'Select one or more services that match your project.',
      imageBase: '/images/about-materials',
      alt: 'Contemporary renovated residential property with glass and timber cladding',
    },
    {
      number: '02',
      title: 'Tell Us About Your Space',
      subtitle: 'Share your property details and timeline.',
      imageBase: '/images/project-commercial',
      alt: 'Refined interior fit-out with fluted stone surfaces and linear lighting',
    },
    {
      number: '03',
      title: "Let's Connect",
      subtitle: 'Confirm your contact details to send your enquiry via WhatsApp.',
      imageBase: '/images/project-hospitality',
      alt: 'Renovated hospitality lounge with custom oak joinery and stone flooring',
    },
  ],
  serviceOptions: SERVICES_LIST.map((service) => service.name),
  propertyTypes: ['Villa', 'Apartment', 'Office', 'Commercial Property', 'Other'],
  timelineOptions: [
    'As Soon As Possible',
    'Within One Month',
    'Within Three Months',
    'Currently Exploring Options',
  ],
  contactMethods: ['WhatsApp', 'Phone Call', 'Email'],
  supportingStatement: {
    line1: 'Every detail matters.',
    line2: 'Every project begins somewhere.',
    line3: 'Let this be yours.',
  },
  privacyNote:
    'Your details are compiled directly into your WhatsApp message to our team and are not stored on external third-party servers.',
};

export const UAE_COVERAGE_DATA = {
  heading: 'Wherever your vision takes shape.',
  description:
    'PS Technical Services provides professional renovation, property improvement and maintenance solutions across the UAE, supporting residential and commercial requirements with care and technical expertise.',
  prominentLabel: 'Serving clients across the UAE.',
};

export const CONTACT_FAQ_DATA = {
  heading: 'A few things you might want to know.',
  items: [
    {
      question: 'What renovation services do you provide?',
      answer:
        'We provide professional villa, home, kitchen, bathroom and office renovation services, alongside technical and property maintenance solutions.',
    },
    {
      question: 'Can I enquire about a small renovation project?',
      answer:
        'Yes. Share your requirements with our team so we can understand the scope of your project and discuss suitable solutions.',
    },
    {
      question: 'How do I request a quotation?',
      answer:
        'Contact us by phone, WhatsApp or through the project enquiry experience. Provide details about your property and the improvements you are considering.',
    },
    {
      question: 'Do you provide residential and commercial renovation services?',
      answer:
        'Yes. Our services support both residential and commercial property requirements.',
    },
    {
      question: 'Can I share photographs of my existing property?',
      answer:
        'Yes. You can share property photographs and relevant project references directly through WhatsApp to help communicate your requirements.',
    },
    {
      question: 'How long will my renovation take?',
      answer:
        'Project timelines depend on the scope, existing property conditions, material requirements and complexity of the work. Contact our team to discuss your specific requirements.',
    },
  ],
};

export const CONTACT_CLOSING_CTA = {
  headingLine1: "Don't just imagine",
  headingLine2: 'what your space could be.',
  description: 'Take the first step towards a better space with PS Technical Services.',
  primaryCtaLabel: 'Start a Conversation on WhatsApp',
  secondaryCtaLabel: 'Call Our Team',
};
