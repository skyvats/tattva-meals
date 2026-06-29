/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { mealCategories } from '../data';
import { Clock, CheckCircle2, ArrowRight, Star } from 'lucide-react';

interface MealCategoriesProps {
  onSelectCategory: (id: string) => void;
}

export default function MealCategories({ onSelectCategory }: MealCategoriesProps) {
  const [activeCategory, setActiveCategory] = useState<string>('lunch');

  return (
    <section id="meal-plans" className="py-20 bg-white dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-secondary tracking-widest uppercase bg-secondary/10 px-3 py-1 rounded-full">
            EXPLORE OUR MENU
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-sans mt-3 text-zinc-900 dark:text-white">
            Carefully Tailored Meal Categories
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 mt-3">
            Whether you need a heavy productive lunch, a light easy-to-digest dinner, or morning energy fuel, we have got you covered.
          </p>
        </div>

        {/* Tab triggers */}
        <div className="flex justify-center p-1 bg-zinc-100 dark:bg-zinc-800 rounded-2xl max-w-lg mx-auto mb-12">
          {mealCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex-1 text-center py-3 rounded-xl font-bold text-sm transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-white dark:bg-zinc-900 text-primary shadow-md'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
            >
              {cat.id === 'breakfast' && '🍳 '}
              {cat.id === 'lunch' && '🍲 '}
              {cat.id === 'dinner' && '🌙 '}
              {cat.name.split(' ')[1]}
            </button>
          ))}
        </div>

        {/* Active Category Display */}
        {mealCategories.map((cat) => {
          if (cat.id !== activeCategory) return null;
          return (
            <div
              key={cat.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-zinc-50 dark:bg-zinc-900/40 p-6 sm:p-10 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 animate-fadeIn"
            >
              {/* Left Column: Image with dynamic highlights */}
              <div className="lg:col-span-6 relative">
                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border border-zinc-200/40 dark:border-zinc-800">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {/* Float highlights */}
                <div className="absolute top-4 left-4 bg-white/90 dark:bg-zinc-900/90 backdrop-blur px-4 py-2 rounded-xl shadow-md border border-zinc-100 dark:border-zinc-800 text-left">
                  <p className="text-[10px] font-bold text-primary tracking-wider uppercase">STARTING FROM</p>
                  <p className="text-base font-extrabold text-zinc-900 dark:text-white">{cat.priceStart}</p>
                </div>

                <div className="absolute -bottom-4 right-4 bg-secondary text-white px-4 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 font-bold text-xs">
                  <Clock className="w-4 h-4" />
                  <span>On-Time Window: {cat.time}</span>
                </div>
              </div>

              {/* Right Column: Descriptions & bullet elements */}
              <div className="lg:col-span-6 text-left space-y-6">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                    {cat.name}
                    <span className="text-xs bg-secondary-container/10 text-secondary dark:text-emerald-400 font-bold px-2 py-1 rounded">
                      FSSAI Certified
                    </span>
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-300 mt-3 text-base leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                {/* Grid of items contained inside */}
                <div>
                  <h4 className="text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mb-3">
                    Typical Rotating Items Included:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {cat.items.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2.5 text-zinc-700 dark:text-zinc-200 font-semibold text-sm"
                      >
                        <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Highlight banner */}
                <div className="p-4 bg-primary/5 dark:bg-primary/10 rounded-2xl border border-primary/10 flex items-center gap-3">
                  <Star className="w-5 h-5 text-amber-500 fill-amber-500 shrink-0" />
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 font-medium">
                    Designed for <span className="font-bold text-primary">daily continuous eating</span>. Low trans-fat oils, high digestibility, and optimal energy retention.
                  </p>
                </div>

                {/* Call to action */}
                <button
                  onClick={() => onSelectCategory(cat.id)}
                  className="w-full sm:w-auto bg-primary text-white hover:bg-primary/95 font-bold px-8 py-4 rounded-xl shadow-lg shadow-primary/10 hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
                >
                  Configure &amp; Subscribe to {cat.name.split(' ')[1]}
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
