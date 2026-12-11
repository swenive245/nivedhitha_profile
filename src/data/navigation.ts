export interface NavItem {
  label: string;
  to: string;
}

export const primaryNavItems: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Process', to: '/process' },
  // { label: 'Blog', to: '/blog' }, // Hidden until published articles are ready
  { label: 'Contact', to: '/contact' },
];

export const legalNavItems: NavItem[] = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms' },
];
