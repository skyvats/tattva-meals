/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { todayMenu, weeklySchedule } from '../data';
import { Sparkles, Calendar, ChevronRight, Info, Flame, ShieldAlert, RotateCw } from 'lucide-react';

export default function DailyMenu() {
  const [viewMode, setViewMode] = useState<'today' | 'weekly'>('today');
  const [selectedDay, setSelectedDay] = useState<string>('Monday');

  const activeWeeklyDay = weeklySchedule.find(d => d.day === selectedDay) || weeklySchedule[0];

  return (
    <section id="daily-menu" className="py-20 bg-zinc-50 dark:bg-zinc-900/40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div className="text-left max-w-xl">
            <span className="text-xs font-bold text-primary tracking-widest uppercase bg-primary/10 px-3 py-1 rounded-full">
              NURTURING MENU
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-sans mt-3 text-zinc-900 dark:text-white">
              Freshly Prepared Daily Meals
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 mt-2 text-sm sm:text-base">
              Explore today's handpicked delicacies or take a look at our complete weekly rotation menu. Our menus automatically rotate every week.
            </p>
          </div>

          {/* Interactive Toggle Pill */}
          <div className="flex p-1 bg-zinc-100 dark:bg-zinc-800 rounded-2xl shrink-0 self-stretch md:self-auto">
            <button
              onClick={() => setViewMode('today')}
              className={`flex-1 md:flex-none px-6 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                viewMode === 'today'
                  ? 'bg-white dark:bg-zinc-900 text-primary shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              Today's Special Menu
            </button>
            <button
              onClick={() => setViewMode('weekly')}
              className={`flex-1 md:flex-none px-6 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                viewMode === 'weekly'
                  ? 'bg-white dark:bg-zinc-900 text-primary shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
            >
              <Calendar className="w-4 h-4" />
              Weekly Schedule
            </button>
          </div>
        </div>

        {/* Dynamic Section Contents */}
        {viewMode === 'today' ? (
          <div>
            {/* Disclaimer */}
            <div className="mb-8 p-4 bg-secondary/5 dark:bg-secondary/10 rounded-2xl border border-secondary/10 flex items-center justify-between flex-wrap gap-4 text-left">
              <div className="flex items-center gap-2.5">
                <RotateCw className="w-5 h-5 text-secondary animate-spin-slow shrink-0" />
                <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 font-medium">
                  We use <span className="font-bold text-secondary">Zero Overnight Storage</span>. Today's menu is prepared fresh starting at 4:30 AM this morning.
                </p>
              </div>
              <span className="text-[10px] font-bold tracking-widest text-secondary dark:text-emerald-400 bg-secondary/10 px-2.5 py-1 rounded uppercase">
                Active Cycle: Week A
              </span>
            </div>

            {/* Grid of Today's items */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {todayMenu.map((item) => (
                <div
                  key={item.id}
                  className="bg-white dark:bg-zinc-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:scale-[1.02] border border-zinc-100 dark:border-zinc-700/50 transition-all duration-300 flex flex-col justify-between group text-left"
                >
                  <div>
                    {/* Item Image */}
                    <div className="h-56 relative overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

                      {/* Pill Badge */}
                      {item.type === 'signature' && (
                        <span className="absolute bottom-3 right-3 bg-primary text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md uppercase tracking-wider">
                          Chef's Signature
                        </span>
                      )}
                      {item.type === 'healthy' && (
                        <span className="absolute bottom-3 right-3 bg-secondary text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md uppercase tracking-wider">
                          High Protein
                        </span>
                      )}
                      {item.type === 'regular' && (
                        <span className="absolute bottom-3 right-3 bg-zinc-900/80 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md uppercase tracking-wider">
                          Classic Favorite
                        </span>
                      )}
                    </div>

                    {/* Card details */}
                    <div className="p-6 space-y-3">
                      <h3 className="text-xl font-bold text-zinc-900 dark:text-white leading-tight">{item.name}</h3>
                      <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed line-clamp-3">{item.description}</p>
                    </div>
                  </div>

                  {/* Nutritional Footer */}
                  <div className="p-6 pt-0 border-t border-zinc-100 dark:border-zinc-700/50 mt-4">
                    <div className="flex justify-between items-center pt-4">
                      {/* Calories */}
                      <div className="flex items-center gap-1.5">
                        <Flame className="w-5 h-5 text-amber-500 fill-amber-500" />
                        <div className="text-left">
                          <p className="text-xs text-zinc-400 font-medium leading-none uppercase">Energy</p>
                          <p className="text-sm font-extrabold text-zinc-900 dark:text-white mt-0.5">{item.calories} kcal</p>
                        </div>
                      </div>

                      {/* Protein */}
                      <div className="text-right">
                        <p className="text-xs text-zinc-400 font-medium leading-none uppercase">Protein</p>
                        <p className="text-sm font-extrabold text-secondary dark:text-emerald-400 mt-0.5">{item.protein}</p>
                      </div>
                    </div>

                    {/* Tag highlights */}
                    <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-dashed border-zinc-100 dark:border-zinc-700/50">
                      {item.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded">
                          ✓ {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Weekly Rotation view */
          <div className="bg-white dark:bg-zinc-800 rounded-3xl p-6 sm:p-10 border border-zinc-100 dark:border-zinc-700 shadow-xl text-left">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Day Select Rail */}
              <div className="lg:col-span-4 space-y-1.5">
                <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest pl-3 mb-3">SELECT SCHEDULE DAY:</h3>
                {weeklySchedule.map((d) => (
                  <button
                    key={d.day}
                    onClick={() => setSelectedDay(d.day)}
                    className={`w-full text-left px-5 py-3.5 rounded-2xl font-bold text-sm transition-all flex items-center justify-between cursor-pointer ${
                      selectedDay === d.day
                        ? 'bg-primary/5 dark:bg-primary/10 text-primary border-l-4 border-primary'
                        : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700/50'
                    }`}
                  >
                    <span>{d.day}</span>
                    <ChevronRight className={`w-4 h-4 transition-transform ${selectedDay === d.day ? 'translate-x-1' : ''}`} />
                  </button>
                ))}
              </div>

              {/* Day menu Details card */}
              <div className="lg:col-span-8 bg-zinc-50 dark:bg-zinc-900/60 p-6 sm:p-8 rounded-3xl border border-zinc-100 dark:border-zinc-700/80 space-y-6">
                <div className="flex justify-between items-center border-b border-zinc-200/60 dark:border-zinc-700/50 pb-4">
                  <div>
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">VIEWING DETAILS FOR</span>
                    <h4 className="text-2xl font-bold text-zinc-900 dark:text-white mt-1">{activeWeeklyDay.day}'s Curated Meal</h4>
                  </div>
                  <span className="text-xs font-bold text-secondary dark:text-emerald-400 bg-secondary/10 px-3 py-1 rounded-full">
                    No Onion/Garlic Available
                  </span>
                </div>

                {/* Meals Breakdowns */}
                <div className="space-y-6">
                  {/* Breakfast */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0 font-bold text-lg">🍳</div>
                    <div className="space-y-1 text-left">
                      <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Breakfast Options (7:00 AM - 9:00 AM)</p>
                      <p className="text-base font-bold text-zinc-800 dark:text-white">{activeWeeklyDay.breakfast}</p>
                    </div>
                  </div>

                  {/* Lunch */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-secondary/10 text-secondary flex items-center justify-center shrink-0 font-bold text-lg">🍲</div>
                    <div className="space-y-1 text-left">
                      <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Complete North Indian Lunch (11:30 AM - 1:30 PM)</p>
                      <p className="text-base font-bold text-zinc-800 dark:text-white">{activeWeeklyDay.lunch}</p>
                    </div>
                  </div>

                  {/* Dinner */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-indigo-500/10 text-indigo-500 flex items-center justify-center shrink-0 font-bold text-lg">🌙</div>
                    <div className="space-y-1 text-left">
                      <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Stomach-Friendly Dinner (6:30 PM - 8:30 PM)</p>
                      <p className="text-base font-bold text-zinc-800 dark:text-white">{activeWeeklyDay.dinner}</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-zinc-200/50 dark:bg-zinc-800/80 rounded-2xl border border-zinc-300/30 text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-2">
                  <Info className="w-4 h-4 text-primary shrink-0" />
                  <span>Sunday dinner is kept intentionally light (e.g. delicious moong dal khichdi &amp; roasted papad) to ease bowel preparation for the heavy corporate week ahead.</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
