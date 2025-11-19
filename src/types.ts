// User and Authentication Types
export interface User {
  id: string;
  email: string;
  name: string;
  age?: number;
  isPremium: boolean;
  createdAt: Date;
  profile: UserProfile;
  progress: UserProgress;
}

export interface UserProfile {
  avatar?: string;
  bio?: string;
  occupation?: string;
  financialGoals: string[];
  monthlyIncome?: number;
  currency: string;
}

export interface UserProgress {
  level: number;
  xp: number;
  xpToNextLevel: number;
  completedLessons: string[];
  badges: Badge[];
  streak: number;
  lastActivityDate: Date;
}

// Gamification Types
export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt: Date;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  xpReward: number;
  badge?: Badge;
  condition: (user: User) => boolean;
}

// Learning Content Types
export interface LearningPath {
  id: string;
  title: string;
  description: string;
  category: 'finance' | 'investing' | 'entrepreneurship';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: number; // in minutes
  modules: Module[];
  isPremium: boolean;
  prerequisites?: string[];
}

export interface Module {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
  quiz?: Quiz;
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  videoUrl?: string;
  duration: number; // in minutes
  xpReward: number;
  interactiveElements?: InteractiveElement[];
  isPremium: boolean;
}

export interface InteractiveElement {
  type: 'calculator' | 'scenario' | 'quiz' | 'exercise';
  data: any;
}

export interface Quiz {
  id: string;
  questions: Question[];
  passingScore: number;
  xpReward: number;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

// Budgeting Types
export interface Budget {
  id: string;
  userId: string;
  name: string;
  monthlyIncome: number;
  categories: BudgetCategory[];
  savingsGoal: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface BudgetCategory {
  id: string;
  name: string;
  allocated: number;
  spent: number;
  icon: string;
  color: string;
}

export interface Transaction {
  id: string;
  budgetId: string;
  categoryId: string;
  amount: number;
  description: string;
  date: Date;
  type: 'income' | 'expense';
}

export interface SavingsGoal {
  id: string;
  userId: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: Date;
  category: string;
  icon: string;
}

// Expert Advice Types
export interface Expert {
  id: string;
  name: string;
  title: string;
  specialization: string[];
  avatar: string;
  bio: string;
  rating: number;
  reviewCount: number;
  isPremium: boolean;
  hourlyRate?: number;
}

export interface CoachingSession {
  id: string;
  expertId: string;
  userId: string;
  scheduledAt: Date;
  duration: number; // in minutes
  status: 'scheduled' | 'completed' | 'cancelled';
  notes?: string;
  price: number;
}

export interface Question {
  id: string;
  userId: string;
  content: string;
  category: string;
  createdAt: Date;
  answers: Answer[];
  isPremium: boolean;
}

export interface Answer {
  id: string;
  expertId: string;
  content: string;
  createdAt: Date;
  upvotes: number;
  isExpertAnswer: boolean;
}

// Workshop Types
export interface Workshop {
  id: string;
  title: string;
  description: string;
  expertId: string;
  scheduledAt: Date;
  duration: number; // in minutes
  price: number;
  maxParticipants: number;
  currentParticipants: number;
  category: string;
  isPremium: boolean;
  topics: string[];
  recordings?: string; // URL to recording for premium users
}

// Subscription Types
export interface Subscription {
  id: string;
  userId: string;
  plan: 'free' | 'premium';
  startDate: Date;
  endDate?: Date;
  status: 'active' | 'cancelled' | 'expired';
  features: string[];
}

export interface PremiumFeature {
  id: string;
  name: string;
  description: string;
  icon: string;
}

// Sponsorship Types
export interface Sponsor {
  id: string;
  name: string;
  logo: string;
  description: string;
  website: string;
  category: 'bank' | 'investment' | 'insurance' | 'fintech';
}

export interface SponsoredContent {
  id: string;
  sponsorId: string;
  title: string;
  description: string;
  ctaText: string;
  ctaUrl: string;
  displayLocations: ('home' | 'lessons' | 'tools')[];
}
