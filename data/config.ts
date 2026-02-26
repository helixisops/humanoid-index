import { SiteConfig } from './types';

export const siteConfig: SiteConfig = {
  name: 'Humanoid Index',
  domain: 'humanoidindex.org',
  accent: '#2563eb',
  accentGlow: 'rgba(37, 99, 235, 0.08)',
  accentDark: '#3b82f6',
  accentGlowDark: 'rgba(59, 130, 246, 0.15)',
  icon: '\u25C6',
  heroTitle: 'The',
  heroKeyword: 'Humanoid',
  heroSubtitle: 'Tracking every humanoid robot company on the planet.',
  searchPlaceholder: 'Search companies, technologies, investors...',
  stats: [
    { label: 'Companies', value: '84' },
    { label: 'Total Funding', value: '$14.2B' },
    { label: 'Countries', value: '18' },
    { label: 'Last Updated', value: 'Feb 26' },
  ],
  newsletterTitle: 'Get the weekly Humanoid briefing',
  newsletterSubtitle: 'Funding rounds, deployments, market moves. One email, every Sunday.',
  compareSubtitle: 'Side-by-side specs, funding, deployment status, and more.',
};
