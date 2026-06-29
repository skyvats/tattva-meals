/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle, Sun, Moon, Sparkles, Award, Leaf, Flame } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  openSubscriptionModal: () => void;
  activeSection: string;
}

export default function Navbar({ darkMode, setDarkMode, openSubscriptionModal, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 96; // Adjust for topbar + navbar height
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

  const menuItems = [
    { label: 'Meal Plans', target: 'meal-plans' },
    { label: 'Subscriptions', target: 'subscriptions' },
    { label: 'Daily Menu', target: 'daily-menu' },
    { label: 'Why Us', target: 'why-us' },
    { label: 'Hygiene Tour', target: 'hygiene' },
    { label: 'Delivery', target: 'delivery' },
    { label: 'FAQ', target: 'faq' },
    { label: 'Contact', target: 'contact' }
  ];

  return (
    <>
      {/* Secondary Small Top Bar */}
      <header className="fixed top-0 w-full z-50 h-8 bg-secondary text-on-secondary flex justify-center items-center px-4 shadow-sm text-xs md:text-sm font-semibold tracking-wide transition-colors duration-300">
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 fill-current text-white animate-pulse" />
          <span>KITCHEN VISIT AVAILABLE • FSSAI CERTIFIED 100% CLEAN LABEL</span>
        </div>
      </header>

      {/* Main Glassmorphic Navigation Bar */}
      <nav
        id="navbar"
        className={`fixed top-8 w-full z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 dark:bg-zinc-900/90 shadow-md backdrop-blur-xl h-20 border-b border-outline-variant/10'
            : 'bg-white/40 dark:bg-zinc-950/40 backdrop-blur-md h-24 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex justify-between items-center">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 group cursor-pointer focus:outline-none"
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-amber-500 p-[1.5px] flex items-center justify-center shadow-md transform group-hover:rotate-12 transition-all duration-300">
              <div className="w-full h-full rounded-[10px] bg-white dark:bg-zinc-900 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 to-amber-500/10 pointer-events-none"></div>
                <div className="relative flex items-center justify-center w-full h-full">
                  <Leaf className="w-5.5 h-5.5 text-emerald-600 dark:text-emerald-400" />
                  <Flame className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400 absolute bottom-0.5 right-0.5" />
                </div>
              </div>
            </div>
            <div className="text-left">
              <span className="text-xl md:text-2xl font-bold font-sans tracking-tight bg-gradient-to-r from-amber-600 to-emerald-600 dark:from-amber-500 dark:to-emerald-400 bg-clip-text text-transparent">
                Tattva Meals
              </span>
              <p className="text-[10px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-bold">Heritage &amp; Health</p>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {menuItems.map((item) => (
              <button
                key={item.target}
                onClick={() => scrollToSection(item.target)}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  activeSection === item.target
                    ? 'text-primary bg-primary/5 dark:bg-primary/10'
                    : 'text-zinc-600 dark:text-zinc-300 hover:text-primary dark:hover:text-primary-container hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Action Buttons & Theme Toggler */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5 text-indigo-600" />}
            </button>

            {/* Quick Actions */}
            <a
              href="tel:+917352770747"
              className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors flex items-center justify-center cursor-pointer"
              title="Call Helpline"
            >
              <Phone className="w-5 h-5 text-secondary" />
            </a>

            <button
              onClick={openSubscriptionModal}
              className="bg-primary-container hover:bg-primary-container/90 text-white font-bold px-5 py-2.5 rounded-xl shadow-lg hover:shadow-primary-container/20 transition-all hover:scale-105 duration-200 text-sm flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 animate-bounce" />
              Subscribe Now
            </button>
          </div>

          {/* Hamburger Menu & Theme Toggle (Mobile) */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
            >
              {darkMode ? <Sun className="w-4.5 h-4.5 text-amber-500" /> : <Moon className="w-4.5 h-4.5 text-indigo-600" />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {isOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 shadow-xl transition-all duration-300 overflow-hidden">
            <div className="px-6 py-6 space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.target}
                  onClick={() => scrollToSection(item.target)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold transition-all ${
                    activeSection === item.target
                      ? 'text-primary bg-primary/5 dark:bg-primary/10'
                      : 'text-zinc-700 dark:text-zinc-200 hover:text-primary hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex flex-col gap-3">
                <div className="flex items-center justify-between px-2">
                  <span className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">Quick Support</span>
                  <div className="flex gap-2">
                    <a
                      href="tel:+917352770747"
                      className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                    >
                      <Phone className="w-4.5 h-4.5" />
                    </a>
                    <a
                      href="https://wa.me/917352770747?text=Hello%20Tattva%20Meals!%20I%20am%20interested%20in%20your%20meal%20subscriptions."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                    >
                      <MessageCircle className="w-4.5 h-4.5 text-emerald-600" />
                    </a>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setIsOpen(false);
                    openSubscriptionModal();
                  }}
                  className="w-full bg-primary-container text-white font-bold py-3.5 rounded-xl shadow-md text-center text-sm flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  Subscribe Now
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
