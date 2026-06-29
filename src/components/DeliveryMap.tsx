/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { deliveryAreas } from '../data';
import { MapPin, Search, CheckCircle2, ShieldAlert, ArrowRight, Truck, Clock } from 'lucide-react';

export default function DeliveryMap() {
  const [zipInput, setZipInput] = useState('');
  const [serviceStatus, setServiceStatus] = useState<{
    searched: boolean;
    available: boolean;
    message: string;
    areaName?: string;
  } | null>(null);

  const handleCheckService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!zipInput.trim()) return;

    const matched = deliveryAreas.find(
      (item) => item.zip === zipInput.trim() || item.area.toLowerCase().includes(zipInput.trim().toLowerCase())
    );

    if (matched) {
      setServiceStatus({
        searched: true,
        available: true,
        message: `Excellent news! We deliver piping hot meals to your location in ${matched.area} (${matched.city}).`,
        areaName: matched.area
      });
    } else {
      setServiceStatus({
        searched: true,
        available: false,
        message: `Sorry, we do not deliver to this location yet. Leave your details below, and we'll notify you as soon as we launch!`
      });
    }
  };

  return (
    <section id="delivery" className="py-20 bg-white dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-primary tracking-widest uppercase bg-primary/10 px-3 py-1 rounded-full">
            EXPRESS LOGISTICS
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-sans mt-3 text-zinc-900 dark:text-white">
            On-Time Gurugram &amp; Delhi Deliveries
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 mt-3 text-sm sm:text-base">
            All subscriptions include insulated packing delivery on all active days. Freshly cooked, carefully handled, and strictly delivered hot.
          </p>
        </div>

        {/* Deliveries Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mb-16">
          {/* Left: Zip checker & Service list (5 cols) */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="bg-zinc-50 dark:bg-zinc-900/60 p-6 sm:p-8 rounded-3xl border border-zinc-100 dark:border-zinc-800 text-left space-y-5">
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                <Truck className="w-5 h-5 text-primary" />
                Service Area Checker
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Enter your residential or corporate Pincode / Pincode Area Name to check instantaneous delivery feasibility.
              </p>

              {/* Form Input */}
              <form onSubmit={handleCheckService} className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={zipInput}
                    onChange={(e) => setZipInput(e.target.value)}
                    placeholder="e.g. 122002 or DLF Phase 1"
                    className="w-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl pl-10 pr-4 py-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-primary hover:bg-primary/95 text-white font-bold px-5 py-3 rounded-xl transition-all text-sm shrink-0 cursor-pointer"
                >
                  Verify
                </button>
              </form>

              {/* Status Display */}
              {serviceStatus && (
                <div
                  className={`p-4 rounded-xl text-xs border animate-fadeIn ${
                    serviceStatus.available
                      ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-800 dark:text-emerald-400'
                      : 'bg-rose-500/5 border-rose-500/20 text-rose-700 dark:text-rose-400'
                  }`}
                >
                  <div className="flex gap-2 items-start">
                    {serviceStatus.available ? (
                      <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <ShieldAlert className="w-4.5 h-4.5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-1">
                      <p className="font-semibold leading-relaxed">{serviceStatus.message}</p>
                      {serviceStatus.available ? (
                        <span className="inline-block text-[10px] bg-emerald-500/10 text-emerald-600 px-2 py-0.5 rounded font-bold uppercase mt-1">
                          Express Delivery Enabled
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => alert('Thank you! We have logged your interest and will ping you when we launch there.')}
                          className="text-[10px] font-bold underline hover:text-rose-800 dark:hover:text-rose-300 mt-1 cursor-pointer block"
                        >
                          Notify Me On Launch
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* List of serviceable areas */}
            <div className="bg-zinc-50 dark:bg-zinc-900/60 p-6 sm:p-8 rounded-3xl border border-zinc-100 dark:border-zinc-800 text-left space-y-4">
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">SERVICED DISTRICTS &amp; CODES</h4>
              <div className="grid grid-cols-2 gap-3 text-xs text-zinc-600 dark:text-zinc-300">
                {deliveryAreas.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 bg-white dark:bg-zinc-800 p-2.5 rounded-xl border border-zinc-100 dark:border-zinc-700">
                    <MapPin className="w-3.5 h-3.5 text-secondary shrink-0" />
                    <span className="font-bold">{item.zip}</span>
                    <span className="text-zinc-400">|</span>
                    <span className="truncate">{item.city}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Immersive Map Visual & Punctuality promise (7 cols) */}
          <div className="lg:col-span-7 bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200/60 dark:border-zinc-800 rounded-[2.5rem] p-6 sm:p-8 flex flex-col justify-between text-left relative overflow-hidden">
            {/* Visual styled maps mockup from asset urls */}
            <div className="h-64 sm:h-72 rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-700 relative shadow-inner">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwVVd0S3MG-Z1O2Nak-TApcz9VWqao6DRutsuYeXyfGxHktzmtMni_fNuV-03h0MbRcWpRB3Ydic0jMUaKPDbzwfK7TYZVWUNZUgSutEJg4ZUH6FOyLHF7Ubyfxr0uZNm_j1uuGhzdSZTTEx62zIJdYkjP6GUTcc80p2i7OywMZ8ZB2ip6UEoRVwtYIsw26c5BM6FJPU93dvpC2Y10pWl5mqQMNkgCSZXX6XXWKcB4S6fHr6gsGajj"
                alt="Delivery Service Areas Map"
                className="w-full h-full object-cover grayscale opacity-90 contrast-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/50 via-transparent to-transparent"></div>

              {/* Animated pulsating pin */}
              <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <span className="flex h-5 w-5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-5 w-5 bg-primary border-2 border-white shadow-md"></span>
                </span>
                <span className="text-[10px] font-extrabold bg-zinc-950/80 text-white px-2 py-0.5 rounded shadow-sm mt-1 uppercase tracking-wide">
                  Main Kitchen
                </span>
              </div>

              <div className="absolute top-1/3 left-2/3 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <span className="flex h-4.5 w-4.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4.5 w-4.5 bg-secondary border-2 border-white shadow-md"></span>
                </span>
                <span className="text-[10px] font-extrabold bg-zinc-950/80 text-white px-2 py-0.5 rounded shadow-sm mt-1 uppercase tracking-wide">
                  DLF CyberCity
                </span>
              </div>
            </div>

            {/* Punctuality Promise Content */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-zinc-800 dark:text-zinc-100 font-bold text-sm">
                  <Clock className="w-4 h-4 text-secondary" />
                  <span>Breakfast slot</span>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  7:00 AM – 9:00 AM. Guaranteed drop before your morning cab.
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-zinc-800 dark:text-zinc-100 font-bold text-sm">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>Lunch slot</span>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  11:30 AM – 1:30 PM. Hot delivery right at your corporate desk.
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-zinc-800 dark:text-zinc-100 font-bold text-sm">
                  <Clock className="w-4 h-4 text-secondary" />
                  <span>Dinner slot</span>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  6:30 PM – 8:30 PM. Arrives early so you digest before sleeping.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
