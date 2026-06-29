/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, DayMenu, MealPlanCategory, SubscriptionPlan, Testimonial, FaqItem, KitchenImage } from './types';

export const mealCategories: MealPlanCategory[] = [
  {
    id: 'breakfast',
    name: 'Energy Breakfast',
    time: '7:00 AM - 9:00 AM',
    priceStart: '₹60 onwards',
    items: ['Indori Poha', 'Rava Upma', 'Stuffed Paratha', 'Soft Idli', 'Crispy Dosa', 'Chole Kulche (Sundays)'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGF3vZt1E41P4HhJnoCMdB4W5Q5FMNdchfs__Est3KFTC1nuQ6aoVyG3dEypnRqqjHSsE1oTOLxVI4rjGwMakkYE_6QcQnEcfVnyl3IxLMqURY28g12nwmJB7CRPnFx_ytihdtGR-JC2_8bHTN74jCmi2V_ksbw047cvso4QKmvHh6Qd4EGPkyLd8MSN5PQkUsN5QUhDm4xcjDX20VX_Rq0G90zgK-GuGbLkFVMB2vBITyBH8WR16r',
    description: 'Freshly prepared, light yet highly energetic starters to kickstart your daily productivity. Always hot, low oil, and packed with traditional flavors.'
  },
  {
    id: 'lunch',
    name: 'Balanced Lunch',
    time: '11:30 AM - 1:30 PM',
    priceStart: '₹120 onwards',
    items: ['3 Fresh Whole Wheat Rotis', 'Long Grain Rice', 'Dhaba Style Dal Fry', 'Seasonal Sabzi', 'Cucumber Salad', 'Tangy Pickle'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5TZyezdEWbu-UMb_bQf3WzUB6BZjdc0JxUxn7TC3w9_84PiedrG5UfDqyBY_UKsIHAT1xOqlZQv-LzeGQ5aB5Ko_Jz5n58cEdLYXhEPjEdJKBH5kiSOETqZz8taQ5EswOyHKu42gx8PPMfSgwwNk32eMQOpV6H86tpGPa6B-WL6ix2zZbwTa30qtw9-E668d1G68eoMLObQD7FjqfG3ti3YJRio6Cynqt4odCn70VMhfiZlW3_cOF',
    description: 'A complete, classic North Indian Thali designed to keep you satiated yet energized during your busy afternoon workday. High fiber, rich protein, and optimal fats.'
  },
  {
    id: 'dinner',
    name: 'Light Dinner',
    time: '6:30 PM - 8:30 PM',
    priceStart: '₹110 onwards',
    items: ['Nutritious Dal Khichdi', 'Fresh Paneer Bhurji', 'Missi Roti', 'Lauki Tamatar Sabzi', 'Yellow Moong Dal', 'Roasted Papad'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuXfgN0b_WCqjgp8huZFqf82SCIkB5QHG-gvkGFqmEF-DJV9dHVJmUuTo_an6jvz4RnQyQ2U2uD4j77y1HMA-jTqZ0OqjRoP92k3CFSkHowRnpkHb_CSwb_J3EscUQUjWMIz0lSqdDxP2aDFeCaI5KAZc9PxNAlLtTeX9E6KnKIWmnaEU8UHLIL3dBF0-JtZ7aKMbTDK7ItqdhSXvoWfB5DlyJfUfG4yLHAk3BVg6MpzItkmeFx9NR',
    description: 'Easy-to-digest home-style meals with moderate spices and low oil to promote healthy sleep cycles, optimal digestion, and general wellness.'
  }
];

export const todayMenu: MenuItem[] = [
  {
    id: 'paneer',
    name: 'Paneer Lababdar',
    description: 'Slow-cooked fresh cottage cheese in a luxurious tomato-cashew base with low-oil preparation and aromatic home-ground spices.',
    calories: 320,
    protein: '18g',
    type: 'signature',
    tags: ['Low Oil', 'Rich Protein', 'Organic Spices'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzlXkGvku8JlN1IGv9aRP4-e6w4N1KqCGjQAM6gb-OZ1uQCvmNEZ5HTsOVhXghivqKN379q6ipRlbXocH2pE2xmf-IzKK3TCXdO7i_4YWhxrE0BNBhgZsy-2xf0nuGoEfrucUxh39xyMMfq0vi0-g6DfdlenZU-9U76-6uFoJlGxu4d-th6Bj7tzrbVw9DWRpCtA0w7xRzUrSKDH-mRBiy9eLmP-2qqv4f1juNjCALypmLu1jkIRRy'
  },
  {
    id: 'dal',
    name: 'Dal Tadka (Panchratna)',
    description: 'A blend of five high-protein lentils slow-tempered with fresh cold-pressed ghee, whole cumin seeds, and slow-roasted dry garlic.',
    calories: 240,
    protein: '14g',
    type: 'healthy',
    tags: ['RO Water Prepared', 'No Preservatives', 'Daily Morning Prepared'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6yuCZBuIvqwSM6gUafQhyEuLCj7h3arOLIHpeJHE2S1x-d6JwoZlEdI04TQbgSLp_xVJBfk5Th_IDO4DMgImffXJZaZscgJ5Vbax8H3gpcyRaciWYMHMFqsnUqqSeuBylvvAxY7lQVmR3yRvVwklRknlSd4F9PMqMP3pPe27kFqb2MZLtvHUGRW9WLqkMUO6eIy6GlCNUfvKWUx_KZ6ZurcXJz-RFNQ9D7gRqgO4m_uIxoceCyRII'
  },
  {
    id: 'roti',
    name: 'Multigrain Roti & Basmati Rice',
    description: 'Soft whole wheat and flaxseed blend chapatis rolled out fresh, served alongside fragrant long grain steamed basmati rice.',
    calories: 180,
    protein: '6g',
    type: 'regular',
    tags: ['Fresh Atta', 'Zero Oil', 'High Fiber'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkw2Z_VwKCWTBkOG134PCz8yXc53KX1pAb9AKT54Bns0bxN7YZTwLuvnMDCCavCrF-V6iQolSg6-vCB8sRtRTg06C8bPwD9j5h8b4Y6Sanhk8eTEsOmolMLH21Kj0idB8qqisFJdTRWfl1ItoNLD-p8vFWzdWOjOYqrLPXx9sTOBu103LN2PVtTnYyzfSJmiJLROdL0OGn0vCV-UNqHU9PtVinNYisbwxNyyqPd9KMQxvijsYvXdzV'
  }
];

export const weeklySchedule: DayMenu[] = [
  { day: 'Monday', breakfast: 'Steaming Indori Poha & Sev', lunch: 'Paneer Lababdar, Dal Tadka, 3 Rotis, Rice', dinner: 'Yellow Moong Dal, Lauki Sabzi, 3 Rotis' },
  { day: 'Tuesday', breakfast: 'Homely Rava Upma & Chutney', lunch: 'Kadhai Paneer, Panchratna Dal, Rotis, Pulao', dinner: 'Alu Gobhi Adraki, Moong Dal Khichdi, Raita' },
  { day: 'Wednesday', breakfast: 'Aloo Pyaz Paratha & Fresh Curd', lunch: 'Rajma Rasila, Mix Veg, 3 Rotis, Basmati Rice', dinner: 'Paneer Bhurji, Arhar Dal Tadka, 3 Rotis' },
  { day: 'Thursday', breakfast: 'Soft Idli Sambhar & Coconut Dip', lunch: 'Malai Kofta, Chana Dal Palak, Rotis, Rice', dinner: 'Soya Chaap Masala, Dal Makhani (Light), Rotis' },
  { day: 'Friday', breakfast: 'Gobhi Paratha & Tangy Pickle', lunch: 'Matar Mushroom, Yellow Dal, 3 Rotis, Rice', dinner: 'Aloo Baingan, Moong Dal Tadka, 3 Rotis' },
  { day: 'Saturday', breakfast: 'Crispy Rava Dosa & Sambhar', lunch: 'Special Amritsari Chole, Kulcha, Jeera Rice', dinner: 'Jeera Aloo, Black Urad Dal, 3 Rotis' },
  { day: 'Sunday', breakfast: 'Festive Chole Bhature (Special)', lunch: 'Royal Paneer Thali, Raita, Salad, Sweet', dinner: 'Light Moong Dal Khichdi & Roasted Papad' }
];

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'onetime',
    name: 'One Time Meal',
    price: 130,
    subtitle: 'per meal',
    description: 'Perfect for testing our service or satisfying emergency home-style cravings without any commitments.',
    features: ['1 Complete North Indian Thali', 'Packed in Food-Grade Box', 'Delivered Hot & On-Time', 'Includes Salad & Pickle', 'No Hidden Fees'],
    ctaText: 'Order Now'
  },
  {
    id: 'weekly',
    name: 'Weekly Subscription',
    price: 120,
    subtitle: 'per meal',
    description: 'A structured 6-day plan to cover your busy workweek meals with absolute hygiene and premium tastes.',
    features: ['6 Days Continuous Coverage', 'Rotating Daily Menu', 'Pause/Skip anytime with app', 'BPA-Free Microwave Safe Pack', 'No Delivery Charges'],
    ctaText: 'Subscribe Now'
  },
  {
    id: 'monthly',
    name: 'Monthly Subscription',
    badge: 'BEST VALUE',
    price: 100,
    subtitle: 'per meal',
    description: 'Our most popular comprehensive tier. Ensure pure nutrition, healthy lifestyle, and massive savings.',
    features: ['26 Days Complete Coverage', 'Rotating Premium Menu', 'Unlimited Pause & Rescheduling', 'Includes 1 Complimentary Tour', 'Saves ₹900 per Month'],
    ctaText: 'Subscribe Now',
    isPopular: true
  },
  {
    id: 'custom',
    name: 'Custom Subscription',
    price: 110,
    subtitle: 'per meal',
    description: 'Design a bespoke schedule tailored specifically around your travel, office calendar, and macros.',
    features: ['Select 7 to 60 Days Flexibly', 'Choose Breakfast / Lunch / Dinner', 'Custom low-spice preferences', 'Track status in real-time', 'Exclusive Diet Support'],
    ctaText: 'Build Custom Plan'
  }
];

export const hygienePromises = [
  { icon: 'clean_hands', title: 'Daily Sanitized Kitchen', desc: 'Deep cleaning and sterilization of workspaces, utensils, and floors every 12 hours.' },
  { icon: 'water_full', title: 'RO Purified Drinking Water', desc: 'All food preparations and washing are done strictly with RO filtered drinking water.' },
  { icon: 'eco', title: '100% Fresh Vegetables', desc: 'Locally sourced farm fresh produce washed and disinfected before cooking.' },
  { icon: 'grain', title: 'Freshly Milled Flour', desc: 'No packaged, stale flour. We mill wheat, ragi, and chana fresh every morning.' },
  { icon: 'workspace_premium', title: 'Premium Pure Spices', desc: 'We source whole organic spices and hand-grind them in our own hygienic facility.' },
  { icon: 'schedule', title: 'Prepared Fresh Every Morning', desc: 'Zero overnight stale food storage. Breakfast, lunch, and dinner cooked fresh individually.' },
  { icon: 'face_6', title: 'Staff Hair Caps & Masks', desc: 'Complete staff uniform protocol including protective gloves, caps, and face shields.' },
  { icon: 'health_and_safety', title: 'Mandatory Health Checks', desc: 'Strict morning body temperature checks and symptom monitoring for all kitchen employees.' },
  { icon: 'kitchen', title: 'Stainless Steel Utensils', desc: 'Food prepared exclusively in industrial grade, non-reactive 304 stainless steel utensils.' },
  { icon: 'sanitizer', title: 'Eco-Friendly Cleaning', desc: 'Safe, certified, chemical-free sanitization agents used around food storage spaces.' }
];

export const packagingStandards = [
  { title: 'Food-Grade Containers', desc: 'Packed strictly in food-grade plastics that do not leach microplastics or toxins into hot meals.' },
  { title: 'Leak-Proof Boxes', desc: 'Premium custom heat-sealed locking covers to ensure no messy gravy spills in your bag.' },
  { title: 'BPA-Free Packaging', desc: 'Certified safe containers that can be directly put into standard microwave ovens safely.' },
  { title: 'No Newspaper Wrapping', desc: 'Zero toxic chemical ink prints or unhygienic local paper wraps ever used in our packing.' },
  { title: 'Eco-Friendly wherever possible', desc: 'Recyclable structures and compostable wood spoons provided with each subscription.' }
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Ananya Sharma',
    role: 'Senior Software Engineer, DLF Cyber City',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEq0yAb5jecaiCLwsnHJ1WxKhsWjMo2ciKO0tNBJKRCzicP5T62e9sUJHo-tnWZGot8bouIVC-lDBB0NZvpqbTMIUnKnMMNRYIdpWI_ni7RZU2ASPhdi0KfzS5xUG2Z_Hdf5vSnpV2t5Q9nuMEu15GX_S2_8CySR0lFpVYoI3zoCt2iMNnawWQQekPGUrnUDxZMiExVHhqNOA-D8sWLallR0PL4HNZUrkq9rNxOahxT6IRFDEciZnf',
    stars: 5,
    comment: 'The quality of the rotis is just like home. Usually, subscription meals are too oily, but Tattva Meals feels light and healthy even after a month of daily usage.'
  },
  {
    id: 't2',
    name: 'Vikram Mehta',
    role: 'Certified Fitness Consultant & Diet Specialist',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvJWW5aN_7eFfLth0YBpn1jBm2R6XUF3QYMM1WNLbKvDi1p736XFxzxDla8Kj04fGLRXR5mzH0gJm-7f33u9GOYD5b_Mxi29VYEpmmWrAgDdPJOL58LJIDiTZguIhNoer0PSwQZu0yUAhNdswtsqQ0ADCWfTK0afAwEICbTf8CDGPF6ULq68WvLdatjOIgX8EiKTcDqfQbitQ-UFuEhRwCO0zE1yHEOTlIWI24M1UQnVCaGjSSAUJL',
    stars: 5,
    comment: 'As someone who tracks macros, I love the nutritional transparency. The taste is exceptionally clean, rotis are super soft, and the delivery is incredibly punctual.'
  },
  {
    id: 't3',
    name: 'Meenakshi Iyer',
    role: 'PG Resident & Medical Student',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEq0yAb5jecaiCLwsnHJ1WxKhsWjMo2ciKO0tNBJKRCzicP5T62e9sUJHo-tnWZGot8bouIVC-lDBB0NZvpqbTMIUnKnMMNRYIdpWI_ni7RZU2ASPhdi0KfzS5xUG2Z_Hdf5vSnpV2t5Q9nuMEu15GX_S2_8CySR0lFpVYoI3zoCt2iMNnawWQQekPGUrnUDxZMiExVHhqNOA-D8sWLallR0PL4HNZUrkq9rNxOahxT6IRFDEciZnf',
    stars: 5,
    comment: 'Living away from my home in Delhi, I was really missing healthy homely food. Tattva Meals has been a absolute lifesaver. Not overly spiced, and very clean packaging.'
  },
  {
    id: 't4',
    name: 'Rohan Deshmukh',
    role: 'Product Manager & Bachelor',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvJWW5aN_7eFfLth0YBpn1jBm2R6XUF3QYMM1WNLbKvDi1p736XFxzxDla8Kj04fGLRXR5mzH0gJm-7f33u9GOYD5b_Mxi29VYEpmmWrAgDdPJOL58LJIDiTZguIhNoer0PSwQZu0yUAhNdswtsqQ0ADCWfTK0afAwEICbTf8CDGPF6ULq68WvLdatjOIgX8EiKTcDqfQbitQ-UFuEhRwCO0zE1yHEOTlIWI24M1UQnVCaGjSSAUJL',
    stars: 5,
    comment: 'The subscription flexible settings are awesome. I travel frequently for work and can pause my daily meals directly via their web app with just a click. Love it!'
  }
];

export const faqs: FaqItem[] = [
  { id: 'faq1', question: 'Can I pause my subscription when I travel?', answer: 'Yes! You can pause your subscription via our dashboard or our WhatsApp support anytime before 10:00 PM of the previous evening. Your meal credits will stay completely safe and rollover to the next month.' },
  { id: 'faq2', question: 'How do you ensure nutritional balance and macro counting?', answer: 'Our menus are designed by certified clinical nutritionists to ensure every meal provides a balanced ratio of rich protein, healthy dietary fats, and complex carbohydrates. Full calorie and macro breakdowns are updated daily.' },
  { id: 'faq3', question: 'Can I customize my daily meals or choose specific items?', answer: 'Yes, we provide customizable choices! You can opt for "No Onion / Garlic" versions, select lower spice levels, or swap rice with additional multigrain wheat rotis easily.' },
  { id: 'faq4', question: 'How are the meals packaged for delivery?', answer: 'Our meals are packed in food-grade, certified BPA-free, leak-proof microwaveable containers. We guarantee absolutely no toxic newspaper wraps, cheap local plastics, or chemical seals are used.' },
  { id: 'faq5', question: 'Do you use any chemical preservatives, colors, or re-used oil?', answer: 'Absolutely not. We have a strict zero-preservative, zero-artificial color, and zero-reused oil mandate. All food is freshly prepared every morning using clean, premium ingredients.' },
  { id: 'faq6', question: 'Can I schedule a live visit to inspect the kitchen?', answer: 'Yes, we promote complete transparency! You are welcome to schedule a live kitchen tour. You can inspect the cooking process, raw ingredients storage, packaging area, and employee hygiene standards.' },
  { id: 'faq7', question: 'Which locations do you currently deliver to?', answer: 'We are currently serving premium residential blocks and corporate offices in Gurugram (Phase 1-5, Golf Course Road, Sohna Road) and South Delhi locations. We are actively expanding soon!' },
  { id: 'faq8', question: 'Can I pay online and do you provide corporate GST invoices?', answer: 'Yes, we support all online payment channels (UPI, cards, NetBanking) and automatically provide formal GST invoices for easy corporate reimbursement requests.' }
];

export const kitchenGallery: KitchenImage[] = [
  { id: 'k1', title: 'Hygienic Slicing', description: 'Fresh farm vegetables sanitized in RO water and chopped in highly sterile stainless steel environments.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiedhVeF4Y6TiynAdxHjLEZ1_XOuwthvdgdKhLP0cmB60FKAsIVDI19arcg1lVUBjNSTskqg3pHborUAARMBqrmfVli3SPcdoceE9u1cbVGAZ2QuuispnvCCLgYiTO551BFivxY2C1wvlU4bmgUB3Xsh_PHwCNtZc_4-Tvq5F8xLeeVlP7_VIaQaMn6kC1n1i8VswTrWz4Bro_QXJmXM-4Uzj7T-YofLbODNABtFamPxPr0Vkqbuov' },
  { id: 'k2', title: 'Premium Rotis rolling', description: 'Freshly milled whole wheat dough hand-rolled and cooked on clean, non-greased iron tawas.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnXc0WwgIwn-gFMmn8SiDn7SpHTwvo-fXo0xyDopv94bQMLRK4nOI9rWBaVLrs87yD_6FshREZKe-_1ySc895Q0b-QSpyNt4oV4qsDrwNRoggPQXk-VarNQy7tkRvmVZ6-AQVR-UmCnotIq7J-fY-gD_A1gnJkw2pz6jzNMpb68smU5oMOVJXTL-JWnOX9PjJXw1o7mZ6CtgXh9UH2siUjmoSAZbtUyoYuAN3As9QvM3RsJIlGYxxX' }
];

export const deliveryAreas = [
  { zip: '122001', area: 'DLF Phase 1, 2, 3, 4, 5', city: 'Gurugram' },
  { zip: '122002', area: 'Golf Course Road & Sector 53-56', city: 'Gurugram' },
  { zip: '122018', area: 'Sohna Road & Sector 47-50', city: 'Gurugram' },
  { zip: '110017', area: 'Saket & Malviya Nagar', city: 'South Delhi' },
  { zip: '110016', area: 'Hauz Khas & Green Park', city: 'South Delhi' },
  { zip: '110048', area: 'Greater Kailash 1 & 2', city: 'South Delhi' }
];
