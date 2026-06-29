/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Heart, Facebook, Instagram, Linkedin, Youtube, ExternalLink, Award, Leaf, Flame } from 'lucide-react';

interface FooterProps {
  onOpenLegalModal: (modal: 'privacy' | 'refund' | 'cancellation' | 'terms') => void;
  openSubscriptionModal: () => void;
}

export default function Footer({ onOpenLegalModal, openSubscriptionModal }: FooterProps) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 96;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-zinc-950 text-zinc-400 py-16 border-t border-zinc-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 items-start">
        {/* Brand Column (4 cols) */}
        <div className="lg:col-span-4 space-y-4 text-left">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 cursor-pointer focus:outline-none group"
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-amber-500 p-[1.5px] flex items-center justify-center shadow-md">
              <div className="w-full h-full rounded-[10px] bg-zinc-900 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 to-amber-500/10 pointer-events-none"></div>
                <div className="relative flex items-center justify-center w-full h-full">
                  <Leaf className="w-5.5 h-5.5 text-emerald-400" />
                  <Flame className="w-3.5 h-3.5 text-amber-400 absolute bottom-0.5 right-0.5" />
                </div>
              </div>
            </div>
            <div className="text-left">
              <span className="text-xl font-bold font-sans tracking-tight text-white group-hover:text-amber-400 transition-colors">
                Tattva Meals
              </span>
              <p className="text-[9px] uppercase tracking-widest text-zinc-500 font-bold">Heritage &amp; Health</p>
            </div>
          </button>

          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-sm">
            We are dedicated to scaling authentic, pure, and preservative-free North Indian meals for office dwellers and busy bachelors living away from home. Homely food. Clean standards.
          </p>

          <div className="flex gap-3 pt-2">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors" aria-label="Facebook">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors" aria-label="Instagram">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors" aria-label="LinkedIn">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors" aria-label="YouTube">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Company column (2 cols) */}
        <div className="lg:col-span-2 space-y-4 text-left">
          <h4 className="text-white font-bold text-xs uppercase tracking-wider">Company</h4>
          <ul className="space-y-2 text-xs sm:text-sm">
            <li>
              <button onClick={() => scrollToSection('why-us')} className="hover:text-white transition-colors cursor-pointer">
                About Us
              </button>
            </li>
            <li>
              <a href="#careers" onClick={(e) => { e.preventDefault(); alert('We are actively hiring culinary chefs, food scientists, and operations managers in Gurugram! Send your resume to careers@tatvameals.com'); }} className="hover:text-white transition-colors">
                Careers <span className="text-[10px] bg-primary/20 text-primary px-1.5 py-0.5 rounded ml-1 font-bold">HIRING</span>
              </a>
            </li>
            <li>
              <a href="#blog" onClick={(e) => { e.preventDefault(); alert('Tattva Blog launching soon! Stay tuned for health recipes, digestive tips, and clean-eating interviews.'); }} className="hover:text-white transition-colors flex items-center gap-1">
                Food Blog <ExternalLink className="w-3 h-3" />
              </a>
            </li>
          </ul>
        </div>

        {/* Customer Support (2 cols) */}
        <div className="lg:col-span-2 space-y-4 text-left">
          <h4 className="text-white font-bold text-xs uppercase tracking-wider">Customer</h4>
          <ul className="space-y-2 text-xs sm:text-sm">
            <li>
              <button onClick={() => scrollToSection('meal-plans')} className="hover:text-white transition-colors cursor-pointer">
                Meal Categories
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('subscriptions')} className="hover:text-white transition-colors cursor-pointer">
                Subscriptions
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('daily-menu')} className="hover:text-white transition-colors cursor-pointer">
                Daily Rotating Menu
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('faq')} className="hover:text-white transition-colors cursor-pointer">
                FAQ &amp; Help
              </button>
            </li>
          </ul>
        </div>

        {/* Support & Contact (2 cols) */}
        <div className="lg:col-span-2 space-y-4 text-left">
          <h4 className="text-white font-bold text-xs uppercase tracking-wider">Legal Policies</h4>
          <ul className="space-y-2 text-xs sm:text-sm">
            <li>
              <button onClick={() => onOpenLegalModal('privacy')} className="hover:text-white transition-colors cursor-pointer">
                Privacy Policy
              </button>
            </li>
            <li>
              <button onClick={() => onOpenLegalModal('refund')} className="hover:text-white transition-colors cursor-pointer">
                Refund Guarantee
              </button>
            </li>
            <li>
              <button onClick={() => onOpenLegalModal('cancellation')} className="hover:text-white transition-colors cursor-pointer">
                Cancellation &amp; Pause
              </button>
            </li>
            <li>
              <button onClick={() => onOpenLegalModal('terms')} className="hover:text-white transition-colors cursor-pointer">
                Terms of Use
              </button>
            </li>
          </ul>
        </div>

        {/* Support Direct Email Info (2 cols) */}
        <div className="lg:col-span-2 space-y-4 text-left">
          <h4 className="text-white font-bold text-xs uppercase tracking-wider">Direct Channels</h4>
          <ul className="space-y-2 text-xs sm:text-sm text-zinc-500">
            <li>
              <a href="mailto:support@tatvameals.com" className="hover:text-white transition-colors text-zinc-400">
                support@tatvameals.com
              </a>
            </li>
            <li>
              <a href="tel:+919876543210" className="hover:text-white transition-colors text-zinc-400">
                +91 98765 43210
              </a>
            </li>
            <li className="pt-2">
              <button
                onClick={openSubscriptionModal}
                className="bg-zinc-800 text-white hover:bg-zinc-700 transition-all font-bold px-4 py-2.5 rounded-xl text-xs w-full cursor-pointer text-center"
              >
                Start Subscription
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Underbar Copyright */}
      <div className="max-w-7xl mx-auto px-6 border-t border-zinc-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
        <div className="flex items-center gap-1.5">
          <Award className="w-4 h-4 text-secondary shrink-0" />
          <span>© 2026 Tatva Meals. All rights reserved. Made with ❤️ in India.</span>
        </div>
        <div className="flex gap-4 text-zinc-500">
          <span>FSSAI License #10821012000451</span>
          <span>•</span>
          <span>GST Registered</span>
        </div>
      </div>
    </footer>
  );
}
