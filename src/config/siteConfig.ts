/**
 * Cricket Master Line AI - Central Site Configuration
 * 
 * Edit this file to update brand details, download URLs, contact information,
 * and deployment parameters.
 */

export interface DownloadLinkConfig {
  androidPlayStoreUrl: string;
  iosAppStoreUrl: string;
  isAndroidLive: boolean;
  isIosLive: boolean;
  statusNote: string;
}

export interface SiteConfig {
  appName: string;
  brandText: string;
  aiBadgeText: string;
  tagline: string;
  subTagline: string;
  appIconUrl: string;
  metaDescription: string;
  canonicalUrl: string;
  colors: {
    primary: string;
    secondary: string;
    bgDeep: string;
    bgSurface: string;
    bgSurfaceElevated: string;
    textPrimary: string;
    textSecondary: string;
    borderSubtle: string;
  };
  downloads: DownloadLinkConfig;
  contact: {
    email: string;
    supportNote: string;
  };
  social: {
    id: 'instagram' | 'facebook' | 'whatsapp' | 'youtube' | 'x';
    label: string;
    url: string;
  }[];
  legal: {
    entityName: string;
    lastUpdated: string;
    jurisdictionNote: string;
  };
}

export const siteConfig: SiteConfig = {
  appName: "Cricket Master Line AI",
  brandText: "Cricket Master Line",
  aiBadgeText: "AI",
  tagline: "Cricket, Understood Beyond the Score.",
  subTagline: "Your Cricket Companion, Powered by AI.",
  appIconUrl: "/assets/app_icon.png",
  metaDescription: "Discover Cricket Master Line AI, a cricket-focused mobile application combining cricket score information with AI-powered analysis. Explore the app and its features.",
  canonicalUrl: "https://cricketmasterline.ai",
  colors: {
    primary: "#3C1392",
    secondary: "#841770",
    bgDeep: "#10091F",
    bgSurface: "#1B1230",
    bgSurfaceElevated: "#241840",
    textPrimary: "#FFFFFF",
    textSecondary: "#BDB4C9",
    borderSubtle: "rgba(255, 255, 255, 0.08)",
  },
  // Official store listings. Set the iOS URL and isIosLive when the App Store release ships.
  downloads: {
    androidPlayStoreUrl: "https://play.google.com/store/apps/details?id=com.coreline.cricketmasterlineapp",
    iosAppStoreUrl: "",      // e.g. "https://apps.apple.com/app/cricket-master-line-ai/id000000000"
    isAndroidLive: true,
    isIosLive: false,
    statusNote: "Download only from the official store listings. The iPhone version is on its way.",
  },
  contact: {
    email: "contact@cricketmasterline.ai", // Draft contact placeholder
    supportNote: "For general inquiries and product questions regarding Cricket Master Line AI.",
  },
  // Official social media accounts. WhatsApp uses the number with India's country code (91).
  social: [
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/cricketmasterlineai/' },
    { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61595706391858' },
    { id: 'whatsapp', label: 'WhatsApp', url: 'https://wa.me/918624851123' },
    { id: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@CricketLineMasterAI' },
    { id: 'x', label: 'X (Twitter)', url: 'https://x.com/CorelineCMLAI' },
  ],
  legal: {
    entityName: "Cricket Master Line AI Development Team",
    lastUpdated: "October 2026",
    jurisdictionNote: "Draft placeholders for legal policies. Review and finalize legal counsel terms prior to commercial launch.",
  },
};
