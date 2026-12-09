export const PRIMARY_NAV = [
  { id: 'about', label: 'About Us', href: '/about', isRoute: true, index: '01' },
  { id: 'services', label: 'Services', href: '/services', isRoute: true, index: '02' },
  { id: 'blogs', label: 'Blogs', href: '/blogs', isRoute: true, index: '03' },
  { id: 'contact', label: 'Contact', href: '/contact', isRoute: true, index: '04' },
];

export const FUTURE_ROUTES = [
  { path: '/projects', title: 'Projects' },
];

export const FOOTER_COLUMNS = [
  {
    heading: 'Featured Services',
    links: [
      { label: 'Full Home Renovation', href: '/services/full-home-renovation' },
      { label: 'Kitchen & Bathroom Remodeling', href: '/services/kitchen-remodeling' },
      { label: 'Villa & Office Renovation', href: '/services/villa-renovation' },
      { label: 'AC & Technical Maintenance', href: '/services/ac-installation-maintenance' },
      { label: 'Waterproofing & GI Roofing', href: '/services/waterproof-work' },
    ],
  },
  {
    heading: 'Explore',
    links: [
      { label: 'About PS Technical Services', href: '/about' },
      { label: 'All 18 Services', href: '/services' },
      { label: 'Blogs & Insights', href: '/blogs' },
      { label: 'How We Work', href: '/#process' },
      { label: 'Contact & Project Enquiry', href: '/contact' },
    ],
  },
];
