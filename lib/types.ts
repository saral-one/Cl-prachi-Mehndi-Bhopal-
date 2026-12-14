export interface HeroSlide {
  id: string;
  image: string;
  altText: string;
  title?: string;
  subtitle?: string;
  enabled: boolean;
  order: number;
  createdAt: string;
}

export interface CelebrationCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  coverage: string;
  estimatedTime: string;
  idealFor: string;
  features: string[];
  images: string[]; // Multiple images supported per card
  category: string;
  enabled: boolean;
  order: number;
}

export interface DesignCategory {
  id: string;
  name: string;
  enabled: boolean;
  order: number;
}

export interface DesignCard {
  id: string;
  title: string;
  category: string; // Foreign key matching DesignCategory.id
  description: string;
  image: string;
  enabled: boolean;
  order: number;
}

export interface SiteContent {
  heroSlides: HeroSlide[];
  celebrationCards: CelebrationCard[];
  designCategories: DesignCategory[];
  designCards: DesignCard[];
  updatedAt: string;
}

