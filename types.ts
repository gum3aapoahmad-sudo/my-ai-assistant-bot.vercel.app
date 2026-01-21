
export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  icon: string;
  badge?: string;
}

export interface AdSuggestion {
  headline: string;
  body: string;
  cta: string;
  platform: string;
}

export interface PortfolioItem {
  id: number;
  category: string;
  title: string;
  image: string;
  moreImages?: string[];
}

export interface VideoItem {
  id: number;
  category: string;
  title: string;
  thumbnail: string;
  videoUrl: string;
  duration?: string;
  views?: string;
  likes?: string;
}

export type AdPlatform = 'Story' | 'Post' | 'TikTok';
export type AdTone = 'Luxurious' | 'Youthful' | 'Professional';
