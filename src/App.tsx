/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyChooseUs from './components/WhyChooseUs';
import MealCategories from './components/MealCategories';
import DailyMenu from './components/DailyMenu';
import HygieneKitchen from './components/HygieneKitchen';
import DeliveryMap from './components/DeliveryMap';
import Testimonials from './components/Testimonials';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import LegalModals from './components/LegalModals';
import NewsletterPopup from './components/NewsletterPopup';
import SubscriptionPlans from './components/SubscriptionPlans';
import { ArrowUp, MessageCircle, PhoneCall, Sparkles, Award } from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    // Check local storage or default to false
    const saved = localStorage.getItem('tattva_theme');
    return saved === 'dark';
  });

  const [activeLegalModal, setActiveLegalModal] = useState<'privacy' | 'refund' | 'cancellation' | 'terms' | null>(null);
  const [activeSection, setActiveSection] = useState<string>('');
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);
  const [quickSubscribeOpen, setQuickSubscribeOpen] = useState<boolean>(false);

  // Sync dark mode class on root HTML node
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('tattva_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('tattva_theme', 'light');
    }
  }, [darkMode]);

  // Track scroll position for sticky state, active section, back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      // Toggle back-to-top visibility
      setShowScrollTop(window.scrollY > 400);

      // Track active section for highlight states
      const sections = ['meal-plans', 'subscriptions', 'daily-menu', 'why-us', 'hygiene', 'delivery', 'faq', 'contact'];
      const scrollPosition = window.scrollY + 160; // offset

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenSubscribe = () => {
    // Scroll directly to the subscriptions list and flash visual highlight
    const element = document.getElementById('subscriptions');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-800 dark:text-zinc-100 transition-colors duration-300 antialiased font-sans">
      {/* Navbar with sticky scroll highlight and CTA selectors */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        openSubscriptionModal={handleOpenSubscribe}
        activeSection={activeSection}
      />

      {/* Main Page Layout Wrapper */}
      <main className="pt-24">
        {/* Hero Section */}
        <Hero
          onStartTrial={handleOpenSubscribe}
          onViewPlans={() => {
            const el = document.getElementById('meal-plans');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
        />

        {/* Why Choose Us / Bento Standards */}
        <WhyChooseUs />

        {/* Meal Categories: Breakfast, Lunch, Dinner */}
        <MealCategories
          onSelectCategory={(id) => {
            const el = document.getElementById('subscriptions');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
        />

        {/* Subscription Plans Card Grid & Interactive Custom Planner */}
        <SubscriptionPlans
          onSubscribeClick={(name, price) => {
            console.log('Subscribing plan clicked:', { name, price });
          }}
        />

        {/* Daily Rotating Menu Showcase */}
        <DailyMenu />

        {/* Hygiene Standards list & walkthrough scheduler */}
        <HygieneKitchen />

        {/* Express Logistics Pin Checker Map */}
        <DeliveryMap />

        {/* Customer Reviews & dynamic testimonial feedback adding */}
        <Testimonials />

        {/* Expandable and searchable FAQ list */}
        <FaqSection />

        {/* Direct Contact Form & Helpline information */}
        <ContactSection />
      </main>

      {/* Structured Footer with legal links & license numbers */}
      <Footer
        onOpenLegalModal={(modal) => setActiveLegalModal(modal)}
        openSubscriptionModal={handleOpenSubscribe}
      />

      {/* Legal Popups Controller */}
      <LegalModals
        activeModal={activeLegalModal}
        onClose={() => setActiveLegalModal(null)}
      />

      {/* Delayed Promotions & Discount Popup */}
      <NewsletterPopup />

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 left-6 z-40 flex flex-col gap-3">
        {/* Floating Call Button */}
        <a
          href="tel:+917352770747"
          className="w-12 h-12 rounded-full bg-secondary hover:bg-secondary/95 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-200 group relative"
          title="Call Helpline"
        >
          <PhoneCall className="w-5.5 h-5.5 animate-pulse" />
          <span className="absolute left-14 bg-zinc-900 text-white text-xs font-bold px-2.5 py-1 rounded shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Call support: +91 73527 70747
          </span>
        </a>

        {/* Floating WhatsApp Chat Button */}
        <a
          href="https://wa.me/917352770747?text=Hello%20Tattva%20Meals!%20I%20want%20to%20subscribe%20to%20your%20meal%20services."
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-200 group relative"
          title="Chat on WhatsApp"
        >
          <MessageCircle className="w-6 h-6 fill-current text-white" />
          <span className="absolute left-14 bg-zinc-900 text-white text-xs font-bold px-2.5 py-1 rounded shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            WhatsApp Support Chat
          </span>
        </a>
      </div>

      {/* Floating Back to Top Trigger */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-xl bg-zinc-900/90 dark:bg-zinc-800/95 text-white hover:bg-zinc-950 dark:hover:bg-zinc-700 flex items-center justify-center shadow-xl hover:scale-105 transition-all duration-200 cursor-pointer animate-fadeIn border border-zinc-800"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
