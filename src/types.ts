/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  calories: number;
  protein: string;
  type: 'signature' | 'regular' | 'healthy';
  tags: string[];
  image: string;
}

export interface DayMenu {
  day: string;
  breakfast: string;
  lunch: string;
  dinner: string;
}

export interface MealPlanCategory {
  id: string;
  name: string;
  time: string;
  priceStart: string;
  items: string[];
  image: string;
  description: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  badge?: string;
  price: number;
  subtitle: string;
  description: string;
  features: string[];
  ctaText: string;
  isPopular?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  stars: number;
  comment: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface KitchenImage {
  id: string;
  title: string;
  description: string;
  image: string;
}
