
import React from 'react';
import { VideoStyle, PricingPlan } from './types';

export const VIDEO_STYLES: { value: VideoStyle; label: string; description: string }[] = [
  { value: 'cinematic', label: 'Cinematic', description: 'Hollywood-style lighting and camera work.' },
  { value: 'luxury', label: 'Luxury', description: 'Elegant, high-contrast, premium aesthetic.' },
  { value: 'minimal', label: 'Minimalist', description: 'Clean backgrounds and focused product shots.' },
  { value: 'dark', label: 'Noire', description: 'Moody, dramatic shadows and neon accents.' },
  { value: 'kids', label: 'Playful', description: 'Vibrant colors and energetic movements.' },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: 'Free Forever',
    price: '$0',
    features: [
      'Unlimited Generations',
      '1080p High Definition',
      'No Watermarks',
      'Commercial Usage Allowed',
      'Priority Support',
      'Early Access to 4K'
    ],
    cta: 'Start Creating',
    popular: true,
  },
];
