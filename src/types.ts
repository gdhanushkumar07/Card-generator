export interface SocialLink {
  id: string;
  platform: 'linkedin' | 'twitter' | 'github' | 'instagram' | 'youtube' | 'website' | 'email' | 'phone' | 'custom';
  label: string;
  url: string;
  iconName: string;
}

export type TemplateId = 'minimalist' | 'tech-dark' | 'corporate-elite' | 'creative-aura' | 'bold-brutalist';

export type FontStyle = 'sans' | 'serif' | 'mono' | 'display';

export interface CardStyle {
  templateId: TemplateId;
  primaryColor: string;
  secondaryColor: string;
  textColor: string;
  backgroundColor: string;
  fontStyle: FontStyle;
  borderRadius: 'none' | 'md' | 'xl' | 'full';
  showQrCode: boolean;
  texturePattern: 'none' | 'grid' | 'dots' | 'glassmorphism' | 'gradient';
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  url?: string;
}

export interface BusinessCardData {
  name: string;
  pronouns?: string;
  title: string;
  company: string;
  bio: string;
  avatarUrl: string;
  email: string;
  phone: string;
  website: string;
  location: string;
  socialLinks: SocialLink[];
  portfolioItems: PortfolioItem[];
  themeSettings: CardStyle;
}

export interface AnalyticsEvent {
  timestamp: string;
  type: 'scan' | 'click' | 'download';
  detail: string;
}

export interface MockAnalytics {
  views: number;
  scans: number;
  clicks: number;
  downloads: number;
  clicksByPlatform: Record<string, number>;
  recentEvents: AnalyticsEvent[];
}
