export const PRIMARY_NAV = [
  { id: 'about', label: 'About Us', href: '/about', isRoute: true, index: '01' },
  { id: 'disciplines', label: 'Services', href: '/#disciplines', hash: '#disciplines', index: '02' },
  { id: 'process', label: 'How We Work', href: '/#process', hash: '#process', index: '03' },
  { id: 'cta', label: 'Contact', href: '/#cta', hash: '#cta', index: '04' },
];

export const FUTURE_ROUTES = [
  { path: '/services', title: 'Services' },
  { path: '/projects', title: 'Projects' },
  { path: '/contact', title: 'Contact' },
];

export const FOOTER_COLUMNS = [
  {
    heading: 'Our Services',
    links: [
      { label: 'Air Conditioning & Cooling', href: '/#disciplines' },
      { label: 'Electrical & Lighting', href: '/#disciplines' },
      { label: 'Interior Fit-Out & Renovation', href: '/#disciplines' },
      { label: 'Plumbing & Fire Safety', href: '/#disciplines' },
    ],
  },
  {
    heading: 'Explore',
    links: [
      { label: 'About PS Technical Services', href: '/about' },
      { label: 'Why Choose Us', href: '/#philosophy' },
      { label: 'How We Work', href: '/#process' },
      { label: 'Book a Site Visit', href: '/#cta' },
    ],
  },
];
