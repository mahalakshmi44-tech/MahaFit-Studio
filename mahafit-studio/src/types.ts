export interface Program {
  id: string;
  title: string;
  category: 'Strength' | 'Endurance' | 'Flexibility';
  description: string;
  image: string;
  duration: string;
  intensity: 'Beginner' | 'Intermediate' | 'Elite';
  schedule: string;
  benefits: string[];
}

export interface MembershipTier {
  id: string;
  name: string;
  priceMonthly: number;
  priceYearly: number;
  features: string[];
  notIncluded?: string[];
  popular?: boolean;
}

export interface UserLead {
  name: string;
  email: string;
  phone: string;
  tierId?: string;
  programId?: string;
}
