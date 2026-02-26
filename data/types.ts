export type CompanyStatus = 'commercial' | 'pilot' | 'prototype' | 'rnd';
export type FundingStage = 'public' | 'series-c-plus' | 'series-a-b' | 'seed' | 'self-funded';
export type RobotType = 'bipedal' | 'upper-body' | 'quadruped' | 'wheeled';
export type UseCase = 'warehouse' | 'manufacturing' | 'consumer' | 'healthcare' | 'research' | 'entertainment' | 'retail' | 'multi-use' | 'logistics' | 'agriculture' | 'hospitality' | 'military';
export type Tier = 1 | 2 | 3;

export interface Company {
  slug: string;
  name: string;
  logoLetter: string;
  logoColor: string;
  hq: string;
  country: string;
  countryCode: string;
  founded: number;
  ceo: string;
  employees: string;
  website: string;
  status: CompanyStatus;
  fundingStage: FundingStage;
  totalFunding: string;
  valuation: string;
  lastRound: string;
  keyInvestors: string[];
  robotModels: string[];
  robotType: RobotType;
  useCases: UseCase[];
  description: string;
  tags: string[];
  tier: Tier;
  unitsShipped: string;
  updatedAt: string;
}

export interface SiteConfig {
  name: string;
  domain: string;
  accent: string;
  accentGlow: string;
  accentDark: string;
  accentGlowDark: string;
  icon: string;
  heroTitle: string;
  heroKeyword: string;
  heroSubtitle: string;
  searchPlaceholder: string;
  stats: { label: string; value: string }[];
  newsletterTitle: string;
  newsletterSubtitle: string;
  compareSubtitle: string;
}
