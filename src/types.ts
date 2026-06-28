export interface Package {
  id: string;
  name: string;
  badge: string;
  price: string;
  description: string;
  features: string[];
  recommended: boolean;
  color: string;
}

export interface BriefInput {
  businessName: string;
  category: string;
  targetAudience: string;
  goals: string;
  brandTone: string;
}

export interface BriefResult {
  slogan: string;
  brandIdentityTip: string;
  contentPlan: {
    day: string;
    topic: string;
    format: 'Video' | 'Static' | 'Reel' | 'Stories';
    description: string;
    hook: string;
  }[];
  packageRecommendation: string;
  whyThisPackage: string;
}

export interface Campaign {
  id: string;
  clientName: string;
  category: string;
  stats: { label: string; value: string }[];
  description: string;
  imageUrl: string;
  aspect: string;
}
