import { BusinessCardData, SocialLink } from './types';

export const COLOR_PALETTES = [
  { id: 'slate', name: 'Slate Blue', primary: '#3b82f6', secondary: '#1e3a8a', bg: '#f8fafc', text: '#0f172a' },
  { id: 'emerald', name: 'Emerald Mint', primary: '#10b981', secondary: '#064e3b', bg: '#f0fdf4', text: '#022c22' },
  { id: 'amber', name: 'Amber Glow', primary: '#f59e0b', secondary: '#78350f', bg: '#fffbeb', text: '#451a03' },
  { id: 'rose', name: 'Rose Petal', primary: '#ec4899', secondary: '#831843', bg: '#fff1f2', text: '#4c0519' },
  { id: 'indigo', name: 'Electric Indigo', primary: '#6366f1', secondary: '#312e81', bg: '#f5f3ff', text: '#1e1b4b' },
  { id: 'gold', name: 'Prestige Gold', primary: '#d4af37', secondary: '#1a1a1a', bg: '#fafafa', text: '#111111' },
  { id: 'carbon', name: 'Carbon Tech', primary: '#10b981', secondary: '#111827', bg: '#0b0f19', text: '#f3f4f6' },
];

export const FONTS = [
  { id: 'sans', name: 'Inter (Sans)', class: 'font-sans' },
  { id: 'serif', name: 'Playfair (Serif)', class: 'font-serif' },
  { id: 'mono', name: 'JetBrains (Mono)', class: 'font-mono' },
  { id: 'display', name: 'Outfit (Display)', class: 'font-display tracking-tight' },
];

export const AVATAR_PRESETS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256&h=256',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=256&h=256',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=256&h=256',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=256&h=256',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=256&h=256',
];

export const INITIAL_SOCIAL_LINKS: SocialLink[] = [
  { id: '1', platform: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/in/username', iconName: 'Linkedin' },
  { id: '2', platform: 'github', label: 'GitHub', url: 'https://github.com/username', iconName: 'Github' },
  { id: '3', platform: 'twitter', label: 'Twitter', url: 'https://twitter.com/username', iconName: 'Twitter' },
];

export const INITIAL_CARD_DATA: BusinessCardData = {
  name: 'Alex Rivera',
  pronouns: 'they/them',
  title: 'Lead Software Architect',
  company: 'Quantum Systems Inc.',
  bio: 'Building developer ecosystems & visual frameworks. Passionate about performant user interfaces, distributed architecture, and open source development.',
  avatarUrl: AVATAR_PRESETS[0],
  email: 'alex.rivera@quantumsystems.io',
  phone: '+1 (555) 019-2834',
  website: 'https://quantumsystems.io',
  location: 'San Francisco, CA',
  socialLinks: INITIAL_SOCIAL_LINKS,
  portfolioItems: [
    { id: 'p1', title: 'VisiGrid Framework', description: 'A lightweight canvas rendering engine built with React and WebGL, yielding 60fps data visualizations.' },
    { id: 'p2', title: 'Distributed Web Server', description: 'Highly concurrent Rust HTTP server with load balancing and auto-scaling telemetry.' }
  ],
  themeSettings: {
    templateId: 'minimalist',
    primaryColor: '#3b82f6',
    secondaryColor: '#1e3a8a',
    textColor: '#0f172a',
    backgroundColor: '#ffffff',
    fontStyle: 'sans',
    borderRadius: 'xl',
    showQrCode: true,
    texturePattern: 'grid',
  },
};
