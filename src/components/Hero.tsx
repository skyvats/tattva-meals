/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles, Calendar, Play, Heart, ArrowRight } from 'lucide-react';

interface HeroProps {
  onStartTrial: () => void;
  onViewPlans: () => void;
}

export default function Hero({ onStartTrial, onViewPlans }: HeroProps) {
  return (
    <section className="relative overflow-hidden pt-12 md:pt-16 pb-20 dark:bg-zinc-950">
      {/* Background blur decorative blobs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Hero Copy (5 cols or 6 cols) */}
        <div className="lg:col-span-6 space-y-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary-container/10 dark:bg-secondary-container/20 text-secondary dark:text-emerald-400 font-bold text-xs uppercase tracking-wider border border-secondary/10">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
            </span>
            <span className="flex items-center gap-1">
              <Heart className="w-3.5 h-3.5 fill-current" />
              100% CLEAN LABEL • NATURAL INGREDIENTS
            </span>
          </div>

          <h1 className="font-sans font-bold text-4xl sm:text-5xl lg:text-6xl text-zinc-900 dark:text-white leading-tight tracking-tight">
            Healthy <span className="text-primary-container relative">Home-Style</span> <br className="hidden sm:inline" />
            North Indian Meals <br />
            <span className="bg-gradient-to-r from-primary to-primary-container bg-clip-text text-transparent">
              Delivered Daily
            </span>
          </h1>

          <p className="font-sans text-base sm:text-lg text-zinc-600 dark:text-zinc-300 max-w-xl leading-relaxed">
            Freshly prepared every day using high-quality ingredients with complete hygiene, zero preservatives, and carefully balanced nutrition. Savor pure homelike health.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button
              onClick={onStartTrial}
              className="px-8 py-4 rounded-xl bg-primary-container hover:bg-primary-container/95 text-white font-bold text-base shadow-xl shadow-primary-container/20 hover:scale-105 hover:shadow-primary-container/35 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer group"
            >
              Start Free Trial
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onViewPlans}
              className="px-8 py-4 rounded-xl border-[1.5px] border-secondary text-secondary dark:text-emerald-400 dark:border-emerald-500 hover:bg-secondary/5 dark:hover:bg-emerald-500/10 font-bold text-base transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer"
            >
              View Meal Plans
            </button>
          </div>

          {/* Quick trust metrics */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-zinc-100 dark:border-zinc-800">
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">2.5k+</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium uppercase tracking-wide">Daily Subscribers</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">100%</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium uppercase tracking-wide">Preservative Free</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">4.9 ★</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium uppercase tracking-wide">Google Ratings</p>
            </div>
          </div>
        </div>

        {/* Hero Visual Image (6 cols) */}
        <div className="lg:col-span-6 relative flex items-center justify-center">
          <div className="relative w-full max-w-lg aspect-square">
            {/* Soft decorative golden circle behind image */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/10 to-secondary/10 transform rotate-45 scale-95 -z-10 animate-spin-slow"></div>

            {/* Main Image Wrapper */}
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white dark:border-zinc-800 transform rotate-1 hover:rotate-0 transition-all duration-500 group">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWlRxEGkbbNW9Vjy2KGBUcUHGpgsal2S-rSwkAjn3OTXiTwWgy4fm2VtMP1IzftYFGcoUWCrFdDaVNqBqiXXIUrvlLdlPtyOIu9iw5xXDEP2T4aMobNBYX93GKoZC5zfdNtvICuv_7yrEh5veliH_yX1LBKBcx6Vs0s3WtCzmqXPOaKmZK1ozQmrpPyR9KMn937kWSA8eQxsqdO2pS8K-uK-m2H7qa9qewDsVNmSVvtEYigKt28173"
                alt="Healthy Premium North Indian Thali"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              {/* Image shadow overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60"></div>
            </div>

            {/* Float Overlay: Today's Special Card */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md p-4 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/80 shadow-xl flex justify-between items-center transform translate-y-3 hover:translate-y-0 transition-transform duration-300">
              <div className="space-y-1">
                <span className="inline-block text-[10px] font-bold text-primary tracking-widest uppercase bg-primary/10 px-2 py-0.5 rounded">
                  TODAY'S SPECIAL
                </span>
                <h3 className="text-base font-bold text-zinc-900 dark:text-white">Royal Paneer Thali</h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">Palak Paneer + Yellow Dal + Soft Rotis + Basmati</p>
              </div>
              <div className="text-right border-l border-zinc-100 dark:border-zinc-800 pl-4 space-y-1">
                <div className="text-sm font-bold text-secondary">640 kcal</div>
                <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">24g Protein</div>
              </div>
            </div>

            {/* Little aesthetic badge */}
            <div className="absolute -top-4 -right-4 bg-amber-500 text-white p-3.5 rounded-full shadow-lg transform rotate-12 flex flex-col items-center justify-center text-center w-16 h-16 border-2 border-white dark:border-zinc-900">
              <span className="text-[10px] font-bold uppercase leading-none">First</span>
              <span className="text-base font-extrabold leading-none">FREE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
