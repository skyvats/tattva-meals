/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Utensils, ShieldCheck, Heart, Award, DollarSign, Compass,
  CheckCircle, Droplets, Info, Clock, RefreshCw, Eye, Sparkles, ChevronDown, ChevronUp
} from 'lucide-react';

interface Feature {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

export default function WhyChooseUs() {
  const [showAll, setShowAll] = useState(false);

  const coreFeatures: Feature[] = [
    {
      icon: <Utensils className="w-6 h-6 text-primary" />,
      title: "Freshly Cooked Every Day",
      desc: "Prepared just hours before your delivery slot. Absolute freshness you can feel."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-secondary" />,
      title: "Hygienic Kitchen",
      desc: "ISO certified facilities with strict safety protocols, hairnets, and mandatory gloves."
    },
    {
      icon: <Heart className="w-6 h-6 text-primary" />,
      title: "Home-style Taste",
      desc: "No heavy artificial tastemakers or coloring. Feels exactly like mother's cooking."
    },
    {
      icon: <Award className="w-6 h-6 text-secondary" />,
      title: "Balanced Nutrition",
      desc: "Formulated by expert dietitians to ensure accurate macro ratios and stable energy."
    },
    {
      icon: <DollarSign className="w-6 h-6 text-primary" />,
      title: "Affordable Subscriptions",
      desc: "Premium home food made economical. Starting at just ₹100 per full meal."
    },
    {
      icon: <Compass className="w-6 h-6 text-secondary" />,
      title: "Flexible Plans",
      desc: "Pause, skip, or cancel your subscription at a moment's notice with zero fees."
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-emerald-500" />,
      title: "No Preservatives",
      desc: "100% clean-label ingredients. Absolutely zero MSG, chemicals, or additives."
    },
    {
      icon: <Droplets className="w-6 h-6 text-primary" />,
      title: "Low Oil Usage",
      desc: "Cooked using cold-pressed, heart-healthy oils in strictly metered, low quantities."
    }
  ];

  const secondaryFeatures: Feature[] = [
    {
      icon: <Sparkles className="w-6 h-6 text-amber-500" />,
      title: "Fresh Vegetables",
      desc: "Direct farm-sourced fresh local produce disinfected in RO water washes daily."
    },
    {
      icon: <Award className="w-6 h-6 text-primary" />,
      title: "Premium Ingredients",
      desc: "Pure custom wheat-blend flour, premium basmati rice, and unadulterated spices."
    },
    {
      icon: <Compass className="w-6 h-6 text-secondary" />,
      title: "Moderate Spices",
      desc: "Mild, stomach-friendly heat levels suitable for continuous daily consumption."
    },
    {
      icon: <Info className="w-6 h-6 text-primary" />,
      title: "Food-grade Containers",
      desc: "Microwave safe, premium BPA-free boxes that preserve heat and maintain hygiene."
    },
    {
      icon: <Clock className="w-6 h-6 text-secondary" />,
      title: "On-time Delivery",
      desc: "Precise morning, afternoon, and night drop-offs with absolute timing guarantees."
    },
    {
      icon: <RefreshCw className="w-6 h-6 text-primary" />,
      title: "Rotating Daily Menu",
      desc: "Never get bored! Over 30 different authentic recipes rotated every single month."
    },
    {
      icon: <Eye className="w-6 h-6 text-secondary" />,
      title: "Kitchen Visit Available",
      desc: "Complete transparency. Schedule a live walkthrough to inspect everything."
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-emerald-500" />,
      title: "No Reused Cooking Oil",
      desc: "Strict policy: fresh cold-pressed oil used for every single batch of curry."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-secondary" />,
      title: "No Artificial Colours",
      desc: "The yellow is just organic turmeric; the red is rich Kashmiri deggi mirch."
    }
  ];

  const visibleFeatures = showAll ? [...coreFeatures, ...secondaryFeatures] : coreFeatures;

  return (
    <section id="why-us" className="bg-zinc-50 dark:bg-zinc-900/50 py-20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-primary tracking-widest uppercase bg-primary/10 px-3 py-1 rounded-full">
            THE TATTVA STANDARD
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-sans mt-3 text-zinc-900 dark:text-white">
            Why Thousands of Families Trust Us
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 mt-3 text-base">
            We are redefining the tiffin ecosystem through uncompromised hygiene, clean-label ingredients, and absolute pricing transparency.
          </p>
        </div>

        {/* Features Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleFeatures.map((feat, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-zinc-800 p-6 rounded-2xl border border-zinc-100 dark:border-zinc-700/50 hover:shadow-xl hover:scale-[1.02] hover:border-primary/20 dark:hover:border-primary/30 transition-all duration-300 text-left flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-700 dark:to-zinc-800 flex items-center justify-center shadow-inner">
                  {feat.icon}
                </div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white leading-snug">{feat.title}</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{feat.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Toggle Button for other 9 features */}
        <div className="text-center mt-12">
          <button
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold transition-all duration-200 cursor-pointer shadow-sm hover:shadow"
          >
            {showAll ? (
              <>
                Show Less Features <ChevronUp className="w-5 h-5" />
              </>
            ) : (
              <>
                Show All 17 Core Standards <ChevronDown className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
