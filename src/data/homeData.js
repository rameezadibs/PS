export const HERO_DATA = {
  eyebrow: 'PS TECHNICAL SERVICES · DUBAI & UAE',
  headlineLine1: 'Technical & Renovation',
  headlineLine2: 'Experts in Dubai.',
  subheadline:
    'HVAC, electrical, plumbing, waterproofing, and complete interior fit-outs delivered by one reliable UAE team.',
  primaryCta: { label: 'Book a Free Site Visit', href: '/contact' },
  secondaryCta: { label: 'Explore Services', href: '/services' },
  highlights: [
    '12+ Years in Dubai',
    '99% On-Time Handover',
    '24/7 Emergency Support',
  ],
  showcase: [
    {
      id: 'fitout',
      label: 'Interior Fit-Out',
      title: 'Finished Offices & Lobbies',
      caption: 'Custom stone, woodwork, glass partitions & warm lighting.',
      mainImage: '/images/project-commercial',
      mainAlt: 'Modern corporate lobby with marble reception desk and warm linear ceiling lighting',
      insetImage: '/images/project-hospitality',
      insetAlt: 'Custom wooden slat wall and recessed ceiling lighting in a hospitality lounge',
      insetLabel: 'Custom Carpentry & Finishes',
    },
    {
      id: 'hvac',
      label: 'Air Conditioning',
      title: 'Quiet, Efficient Cooling',
      caption: 'Chillers, VRF units & clean air ducts built for UAE summers.',
      mainImage: '/images/project-mep',
      mainAlt: 'Clean mechanical plant room with insulated chilled water pipes and precision valves',
      insetImage: '/images/project-commercial',
      insetAlt: 'Concealed air conditioning inside a modern corporate office lobby',
      insetLabel: 'Hidden Ceiling Integration',
    },
    {
      id: 'electrical',
      label: 'Electrical & Plumbing',
      title: 'Safe Power, Water & Fire Systems',
      caption: 'DEWA-approved wiring, lighting controls, pumps & fire safety.',
      mainImage: '/images/hero-architecture',
      mainAlt: 'Multi-story commercial building atrium with natural daylight and integrated systems',
      insetImage: '/images/project-mep',
      insetAlt: 'Precision pipes, valves, and building services equipment',
      insetLabel: 'Certified Plant & Piping',
    },
    {
      id: 'care',
      label: '24/7 Maintenance',
      title: 'Year-Round Building Care',
      caption: 'Scheduled checkups and under 4-hour emergency call-outs.',
      mainImage: '/images/project-hospitality',
      insetImage: '/images/project-commercial',
      mainAlt: 'Well-maintained luxury hotel lounge with timber walls and soft lighting',
      insetAlt: 'Spotless modern office lobby maintained year-round',
      insetLabel: 'Preventive Care & Support',
    },
  ],
};

export const PHILOSOPHY_DATA = {
  sectionIndex: '01 / WHY CHOOSE US',
  heading: 'Trusted MEP Contractor & Interior Fit-Out Company in Dubai, UAE.',
  lead: 'PS Technical Services brings certified air conditioning (HVAC), DEWA-approved electrical, plumbing, and turnkey interior fit-out together under one accountable team.',
  body: 'Instead of coordinating separate subcontractors for AC ducting, wiring, carpentry, and Civil Defense approvals, our engineers and craftsmen plan and deliver your entire project from one unified schedule—cutting delays, reducing energy costs, and ensuring snag-free handover across Dubai and Abu Dhabi.',
  calibrationSpecs: [
    {
      id: 'thermal',
      label: 'HVAC & AC Installation Dubai',
      metric: '24/7',
      detail: 'Energy-efficient chilled water, VRF, and ducted air conditioning systems engineered for peak UAE summer performance.',
      code: 'AC & COOLING',
    },
    {
      id: 'acoustic',
      label: 'Turnkey Interior Fit-Out',
      metric: '100%',
      detail: 'Complete office, retail, hospitality, and villa fit-outs with custom joinery, acoustic partitions, and clean finishes.',
      code: 'FIT-OUT UAE',
    },
    {
      id: 'power',
      label: 'DEWA-Approved Electrical',
      metric: 'Certified',
      detail: 'Safe LV power distribution, DB dressing, architectural LED lighting, and full authority testing.',
      code: 'ELECTRICAL',
    },
    {
      id: 'handover',
      label: 'Annual Maintenance (AMC)',
      metric: '< 4 hrs',
      detail: '24/7 rapid-response building maintenance across Dubai with preventive AC, plumbing, and electrical care.',
      code: '24/7 SUPPORT',
    },
  ],
  faqs: [
    {
      question: 'Do you handle DEWA and Dubai Civil Defense approvals?',
      answer:
        'Yes. PS Technical Services manages full authority drawings, load schedules, and inspection sign-offs for DEWA, Dubai Municipality, and Civil Defense.',
    },
    {
      question: 'Which areas in the UAE do you serve?',
      answer:
        'We serve commercial offices, hotels, retail spaces, warehouses, and residential villas across Dubai, Abu Dhabi, Sharjah, and the wider UAE.',
    },
    {
      question: 'Do you offer 24/7 emergency AC and electrical maintenance?',
      answer:
        'Yes. Our rapid-response technical team provides 24/7 emergency call-outs under 4 hours as well as scheduled Annual Maintenance Contracts (AMC).',
    },
  ],
};

export const DISCIPLINES_DATA = {
  sectionIndex: '02 / OUR SERVICES',
  heading: 'Everything your building needs, handled by one team.',
  subtitle: 'Select a service below to see what is included and how we deliver it.',
  items: [
    {
      id: 'hvac',
      index: '01',
      name: 'Air Conditioning & Cooling (HVAC)',
      shortTag: 'CHILLERS · VRF · DUCTING',
      summary:
        'Complete AC design, installation, and servicing—from central chilled-water systems and VRF units to clean, quiet air ducts and smart thermostats.',
      standards: ['DEWA & Estidama Ready', 'Energy-Saving Design', 'Clean Air Filtration'],
      deliverables: [
        'New AC system installation & ducting',
        'Chiller & VRF maintenance and repairs',
        'Airflow balancing for even room cooling',
        'Annual AC servicing & filter cleaning',
      ],
      metricLabel: 'Cooling Installed',
      metricValue: '42,000+ TR',
      imageBase: '/images/project-mep',
      alt: 'Clean chilled water pipes and valves inside a modern mechanical room',
    },
    {
      id: 'electrical',
      index: '02',
      name: 'Electrical & Lighting Works',
      shortTag: 'WIRING · PANELS · LIGHTING',
      summary:
        'Safe, certified electrical installations for offices, retail spaces, and buildings—including distribution boards, backup power, and modern LED lighting.',
      standards: ['DEWA Approved', 'Full Load Testing', 'Safety Certified'],
      deliverables: [
        'Main electrical panels & power distribution',
        'Indoor, cove & architectural LED lighting',
        'Smart dimming & automated lighting controls',
        'Backup power, UPS & earthing systems',
      ],
      metricLabel: 'Power Capacity Installed',
      metricValue: '85+ MW',
      imageBase: '/images/project-infrastructure',
      alt: 'Organized industrial piping and electrical infrastructure installation',
    },
    {
      id: 'fitout',
      index: '03',
      name: 'Interior Fit-Out & Renovation',
      shortTag: 'OFFICES · RETAIL · CARPENTRY',
      summary:
        'Turnkey interior construction including gypsum ceilings, glass partitions, custom wood carpentry, marble and tile finishes, and painting.',
      standards: ['Clean Craftsmanship', 'Fire-Rated Materials', 'On-Schedule Delivery'],
      deliverables: [
        'Complete office, retail & villa fit-outs',
        'Custom carpentry, wall paneling & joinery',
        'Acoustic ceilings & glass partitions',
        'Stone, tile, flooring & decorative finishes',
      ],
      metricLabel: 'Spaces Completed',
      metricValue: '1.8M sq.ft',
      imageBase: '/images/project-commercial',
      alt: 'Finished modern corporate lobby with stone reception and warm ceiling lighting',
    },
    {
      id: 'plumbing',
      index: '04',
      name: 'Plumbing & Fire Safety',
      shortTag: 'PIPING · PUMPS · SPRINKLERS',
      summary:
        'Reliable water supply, drainage systems, booster pumps, and Civil Defense-compliant fire sprinklers and suppression for complete peace of mind.',
      standards: ['Civil Defense Ready', 'Leak-Tested Piping', 'Water-Saving Fixtures'],
      deliverables: [
        'Water supply, drainage & booster pump sets',
        'Fire sprinklers, alarms & suppression systems',
        'Water heater & filtration installations',
        'Pressure testing & authority approvals',
      ],
      metricLabel: 'Approval Rate',
      metricValue: '100% Pass',
      imageBase: '/images/hero-architecture',
      alt: 'Multi-story commercial atrium with integrated fire safety and building systems',
    },
    {
      id: 'bms',
      index: '05',
      name: 'Smart Controls & Ongoing Maintenance',
      shortTag: 'AUTOMATION · AMC · 24/7 CARE',
      summary:
        'Easy-to-use building automation that cuts electricity bills, backed by Annual Maintenance Contracts (AMC) and 24/7 emergency technician call-outs.',
      standards: ['24/7 Rapid Response', 'Preventive Checkups', 'Lower Energy Bills'],
      deliverables: [
        'Smart climate & lighting control dashboards',
        'Scheduled monthly & quarterly inspections',
        'Fast emergency repair team across the UAE',
        'Clear maintenance reports & asset tracking',
      ],
      metricLabel: 'Average Energy Saved',
      metricValue: '28%',
      imageBase: '/images/project-hospitality',
      alt: 'Modern hospitality lounge with automated lighting and climate comfort',
    },
  ],
};

export const PROJECTS_DATA = {
  sectionIndex: '03 / RECENT PROJECTS',
  heading: 'Selected work across offices, hotels, and technical facilities.',
  subtitle: 'Click any project to see the scope of work, challenges solved, and final results.',
  categories: ['All', 'Commercial', 'Hospitality', 'Technical'],
  projects: [
    {
      id: 'difc-pavilion',
      code: 'DIFC · 2025',
      title: 'Gate Avenue North Atrium & Offices',
      category: 'Commercial',
      location: 'DIFC, Dubai',
      year: '2025',
      area: '64,000 sq.ft',
      duration: '16 Weeks',
      scope: 'Full MEP & Turnkey Interior Fit-Out',
      summary:
        'A two-story limestone and glass commercial lobby with hidden air conditioning, recessed linear lighting, and quiet executive meeting rooms.',
      challenge:
        'Tight ceiling space left very little room for AC ducts, sprinklers, and lighting—without showing bulky grilles on the finished ceiling.',
      solution:
        'We coordinated all pipes, ducts, and lights in 3D before work started and installed slim slot diffusers flush into the ceiling.',
      specs: [
        { label: 'Cooling System', value: '420 TR Chilled Water' },
        { label: 'Noise Level', value: 'Whisper Quiet' },
        { label: 'Energy Saved', value: '31% Lower Use' },
        { label: 'Handover', value: 'Zero Snags' },
      ],
      imageBase: '/images/hero-architecture',
      alt: 'Modern commercial building atrium with natural daylight and clean railings',
    },
    {
      id: 'alserkal-hq',
      code: 'DOWNTOWN · 2025',
      title: 'Sovereign Advisory Corporate HQ',
      category: 'Commercial',
      location: 'Downtown Dubai',
      year: '2025',
      area: '38,500 sq.ft',
      duration: '14 Weeks',
      scope: 'Interior Fit-Out · Carpentry · Smart Lighting',
      summary:
        'An executive headquarters featuring marble reception counters, decorative bronze screens, soundproof boardrooms, and automated daylight-sensing lighting.',
      challenge:
        'Delivering strong soundproofing for private boardrooms while keeping a fast 14-week fit-out schedule.',
      solution:
        'We built custom wall panels and pre-wired lighting modules off-site so installation was clean, fast, and finished 4 days early.',
      specs: [
        { label: 'Soundproofing', value: 'Boardroom Grade' },
        { label: 'Lighting', value: 'Smart Dimming' },
        { label: 'Off-Site Build', value: '62% Pre-Made' },
        { label: 'Timeline', value: '4 Days Early' },
      ],
      imageBase: '/images/project-commercial',
      alt: 'Luxury corporate office lobby with marble desk and warm linear ceiling lights',
    },
    {
      id: 'saadiyat-pavilion',
      code: 'ABU DHABI · 2024',
      title: 'Saadiyat Coastal Hotel Lounge',
      category: 'Hospitality',
      location: 'Saadiyat Island, Abu Dhabi',
      year: '2024',
      area: '52,000 sq.ft',
      duration: '22 Weeks',
      scope: 'Coastal AC Systems · Custom Woodwork · Fire Safety',
      summary:
        'A beachfront hotel lounge built with rust-resistant stainless AC ducting, humidity control to protect natural wood ceilings, and warm ambient lighting.',
      challenge:
        'High coastal humidity and salty air can quickly corrode metal ducts and warp decorative wood finishes.',
      solution:
        'We used marine-grade stainless steel ductwork and dedicated humidity sensors to keep indoor air dry and comfortable year-round.',
      specs: [
        { label: 'Humidity Control', value: '50% Steady RH' },
        { label: 'Duct Material', value: '316L Stainless' },
        { label: 'Water Saved', value: '4,200 L / Day' },
        { label: 'Certification', value: 'Estidama 3-Pearl' },
      ],
      imageBase: '/images/project-hospitality',
      alt: 'Luxury hotel lounge with wooden slat wall and recessed linear ceiling lights',
    },
    {
      id: 'jafza-edge-hub',
      code: 'JAFZA · 2024',
      title: 'JAFZA Data & Central Cooling Plant',
      category: 'Technical',
      location: 'JAFZA, Dubai',
      year: '2024',
      area: '29,000 sq.ft',
      duration: '18 Weeks',
      scope: 'Chiller Plant · Backup Power · Fire Suppression',
      summary:
        'A high-reliability cooling plant and technical facility with backup power switching, clean-agent fire protection, and 24/7 monitoring.',
      challenge:
        'Connecting new cooling and power equipment into a live facility without interrupting daily operations.',
      solution:
        'We staged the changeover in phases using temporary backup power, completing the switch with zero downtime.',
      specs: [
        { label: 'Power Capacity', value: '4.8 MW Backup' },
        { label: 'Efficiency', value: 'High-Efficiency Plant' },
        { label: 'Fire System', value: 'Clean-Agent Gas' },
        { label: 'Uptime', value: '99.98% Reliable' },
      ],
      imageBase: '/images/project-mep',
      alt: 'Clean mechanical plant room with insulated pipes and pressure gauges',
    },
  ],
};

export const PROCESS_DATA = {
  sectionIndex: '03 / HOW WE WORK',
  heading: 'A clear, 4-step process from first site visit to final handover.',
  subtitle: 'No guesswork or hidden surprises—just organized planning, quality materials, and reliable delivery.',
  stages: [
    {
      step: '01',
      code: 'SITE VISIT & PLAN',
      title: 'Site Survey & Clear Planning',
      duration: 'Weeks 01–02',
      description:
        'We inspect your space, take accurate measurements, and map out every pipe, duct, cable, and wall finish so all teams work from one clear plan.',
      artifact: 'Detailed drawings, timeline & transparent cost breakdown',
    },
    {
      step: '02',
      code: 'PREPARATION',
      title: 'Material Approvals & Off-Site Prep',
      duration: 'Weeks 03–06',
      description:
        'We source approved materials and prepare ductwork, electrical panels, and custom woodwork in our workshop before bringing them to your site.',
      artifact: 'Material samples & quality-checked components',
    },
    {
      step: '03',
      code: 'INSTALLATION',
      title: 'Clean, Supervised Site Work',
      duration: 'Weeks 07–12',
      description:
        'Our on-site engineers and technicians install all mechanical, electrical, plumbing, and interior finishes neatly, safely, and on schedule.',
      artifact: 'Weekly progress updates & safety inspections',
    },
    {
      step: '04',
      code: 'HANDOVER & CARE',
      title: 'Full Testing, Handover & 24/7 Support',
      duration: 'Weeks 13–14+',
      description:
        'We test every AC unit, light, switch, and valve with you before handover, and stay available 24/7 for ongoing maintenance whenever you need us.',
      artifact: 'Tested systems, warranties & maintenance support',
    },
  ],
};

export const TESTIMONIALS_DATA = {
  sectionIndex: '04 / CLIENT FEEDBACK',
  heading: 'What our clients and project partners say.',
  items: [
    {
      id: 't1',
      quote:
        'PS Technical Services spotted ceiling clashes across four floors before installation even began. Their AC balancing was whisper-quiet and passed inspection on the first try.',
      author: 'Tariq Al-Mansoori',
      role: 'Director of Capital Projects',
      company: 'Meridian Commercial Holdings, DIFC',
      projectRef: 'DIFC Office · 64,000 sq.ft',
    },
    {
      id: 't2',
      quote:
        'It is rare to find a contractor who cares equally about engineering and interior design. Every AC vent and access panel blended seamlessly into our marble and wood finishes.',
      author: 'Elena Vance, RIBA',
      role: 'Lead Architect',
      company: 'Atelier Nord & Partners',
      projectRef: 'Downtown Dubai · Corporate HQ',
    },
    {
      id: 't3',
      quote:
        'Their electrical and chiller plant installation was spotless and finished four days ahead of our launch deadline, with zero disruption to our live operations.',
      author: 'Karim Haddad',
      role: 'VP of Facilities & Operations',
      company: 'GulfEdge Logistics',
      projectRef: 'JAFZA · Technical Facility',
    },
  ],
};

export const CONTACT_DATA = {
  sectionIndex: '05 / GET A QUOTE',
  heading: 'Tell us about your project.',
  subtitle:
    'Select the services you need and share a few details below. Our team will review your request and get back to you within one business day to schedule a site visit.',
  disciplines: [
    'Air Conditioning (HVAC)',
    'Electrical & Lighting',
    'Interior Fit-Out',
    'Plumbing & Fire Safety',
    'Annual Maintenance (AMC)',
  ],
  facilityTypes: ['Office / Commercial', 'Hotel / Retail / Restaurant', 'Warehouse / Technical', 'Villa / Residential'],
  areaRanges: ['Under 5,000 sq.ft', '5,000 – 20,000 sq.ft', '20,000 – 50,000 sq.ft', '50,000+ sq.ft'],
};
