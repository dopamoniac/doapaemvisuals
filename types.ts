
export type VideoStyle = 'cinematic' | 'dark' | 'kids' | 'luxury' | 'minimal';
export type VideoResolution = '720p' | '1080p';
export type AspectRatio = '16:9' | '9:16';

export interface User {
  id: string;
  email: string;
  plan: 'free' | 'pro' | 'business';
  credits: number;
}

export interface GenerationJob {
  id: string;
  prompt: string;
  style: VideoStyle;
  resolution: VideoResolution;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  videoUrl?: string;
  timestamp: number;
  thumbnail?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  features: string[];
  cta: string;
  popular?: boolean;
}
