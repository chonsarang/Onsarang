export type FontFamilyKey = 'pretendard' | 'noto-serif' | 'noto-sans' | 'gowun-batang';

export type WorshipCategory = 'sunday' | 'weekday';

export interface VisionValue {
  id: string;
  index: string;
  english: string;
  korean: string;
  description: string;
}

export interface WorshipItem {
  id: string;
  name: string;
  time: string;
  category: WorshipCategory;
  location?: string;
  note?: string;
}

export type ChannelIconType = 'youtube' | 'kakao' | 'facebook' | 'instagram' | 'globe';

export interface SocialChannel {
  id: string;
  name: string;
  englishName: string;
  description: string;
  url: string;
  icon: ChannelIconType;
  visible: boolean;
}

export interface ThemePreset {
  id: string;
  name: string;
  description: string;
  bgColor: string;
  surfaceColor: string;
  accentColor: string;
  mutedColor: string;
}

export interface ThemeConfig {
  presetId: string;
  bgColor: string;
  surfaceColor: string;
  accentColor: string;
  mutedColor: string;
  fontFamily: FontFamilyKey;
  headingScale: 'compact' | 'standard' | 'editorial';
  bodySize: 15 | 16 | 17 | 18;
  sectionSpacing: 'compact' | 'comfortable' | 'spacious';
}

export interface SeoConfig {
  title: string;
  description: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
}

export interface HeroConfig {
  eyebrow: string;
  title: string;
  subtitle: string;
  visionLine: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  backgroundImage: string;
}

export interface GreetingConfig {
  sectionTitle: string;
  sectionSubtitle: string;
  headline: string;
  bodyText: string;
  directionsLabel: string;
  directionsUrl: string;
  image: string;
  imageCaption: string;
  visions: VisionValue[];
}

export interface WorshipConfig {
  sectionTitle: string;
  sectionSubtitle: string;
  sectionDescription: string;
  backgroundImage: string;
  specialNotice: string;
  items: WorshipItem[];
}

export interface ChannelsConfig {
  sectionTitle: string;
  sectionSubtitle: string;
  sectionDescription: string;
  featuredTitle: string;
  featuredSubtitle: string;
  featuredDescription: string;
  featuredThumbnail: string;
  featuredUrl: string;
  channels: SocialChannel[];
}

export interface FooterConfig {
  churchName: string;
  englishName: string;
  address: string;
  contactInfo: string;
  email: string;
  officeHours?: string;
  copyright: string;
}

export interface SiteConfig {
  version: number;
  churchName: string;
  hero: HeroConfig;
  greeting: GreetingConfig;
  worship: WorshipConfig;
  channels: ChannelsConfig;
  footer: FooterConfig;
  theme: ThemeConfig;
  seo: SeoConfig;
}
