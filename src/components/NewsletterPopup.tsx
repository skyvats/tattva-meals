/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Mail, X, Gift, Sparkles, Check } from 'lucide-react';

export default function NewsletterPopup() {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    // Check local storage to ensure we do not show if dismissed
    const alreadyActioned = localStorage.getItem('tattva_newsletter_dismissed');
    if (alreadyActioned) return;

    // Delay showing the popup by 4 seconds for maximum professional tact
    const timer = setTimeout(() => {
      setVisible(true);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    setVisible(false);
    localStorage.setItem('tattva_newsletter_dismissed', 'true');
  };

  const handleSubscribeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    // Simulate marketing database ingestion
    console.log('Subscribing user to newsletter list...', { email });

    setSubscribed(true);
    localStorage.setItem('tattva_newsletter_dismissed', 'true');

    // Automatically hide after 5 seconds of celebrating
    setTimeout(() => {
      setVisible(false);
    }, 6000);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200/80 dark:border-zinc-800 shadow-2xl p-6 text-left animate-slideUp overflow-hidden">
      {/* Decorative gradient corner */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-full pointer-events-none"></div>

      <button
        onClick={handleDismiss}
        className="absolute top-3.5 right-3.5 p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-700 transition-colors cursor-pointer"
        aria-label="Dismiss newsletter promo"
      >
        <X className="w-4 h-4" />
      </button>

      {subscribed ? (
        <div className="space-y-3.5 py-4 text-center animate-fadeIn">
          <div className="w-12 h-12 bg-emerald-500/15 text-emerald-500 rounded-full flex items-center justify-center mx-auto text-xl">
            ✓
          </div>
          <h4 className="text-lg font-bold text-zinc-900 dark:text-white">Welcome to the Family!</h4>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Your coupon has been generated. Use code <span className="font-extrabold text-primary select-all bg-primary/5 px-2 py-1 rounded">HOMEFRESH15</span> at checkout for a flat 15% discount.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubscribeSubmit} className="space-y-4">
          <div className="flex gap-2.5 items-center text-primary">
            <Gift className="w-5 h-5 animate-bounce" />
            <span className="text-[10px] font-bold uppercase tracking-widest bg-primary/10 px-2.5 py-0.5 rounded">
              EXCLUSIVE DISCOUNT
            </span>
          </div>

          <div className="space-y-1">
            <h4 className="text-base font-bold text-zinc-950 dark:text-white leading-tight">
              Get 15% Off Your First Week
            </h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Subscribe to our weekly nutrition newsletter and receive wellness tips, ingredient updates, and a discount code instantly.
            </p>
          </div>

          {/* Email Form */}
          <div className="space-y-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. you@example.com"
              className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-primary/45 focus:bg-white"
            />
            <button
              type="submit"
              className="w-full bg-primary hover:bg-primary/95 text-white font-bold py-3 rounded-xl text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-md"
            >
              <Sparkles className="w-4 h-4" />
              Unlock 15% Off Code
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
