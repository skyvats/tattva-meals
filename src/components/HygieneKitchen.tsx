/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { hygienePromises, packagingStandards, kitchenGallery } from '../data';
import { ShieldCheck, Sparkles, Calendar, Clock, MapPin, X, Check, Users, Coffee, Droplets } from 'lucide-react';

export default function HygieneKitchen() {
  const [schedulerOpen, setSchedulerOpen] = useState(false);
  const [visitorName, setVisitorName] = useState('');
  const [visitorPhone, setVisitorPhone] = useState('');
  const [visitorDate, setVisitorDate] = useState('');
  const [visitorSlot, setVisitorSlot] = useState('9:00 AM - 10:30 AM (Cooking Phase)');
  const [schedulerSuccess, setSchedulerSuccess] = useState(false);

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitorName || !visitorPhone || !visitorDate) {
      alert('Please fill in all details to schedule your kitchen walkthrough.');
      return;
    }
    // Simulate API webhook integration
    console.log('Registering live Kitchen Visit on backend webhook...', {
      visitorName,
      visitorPhone,
      visitorDate,
      visitorSlot
    });
    setSchedulerSuccess(true);
    setTimeout(() => {
      setSchedulerSuccess(false);
      setSchedulerOpen(false);
      setVisitorName('');
      setVisitorPhone('');
      setVisitorDate('');
    }, 4000);
  };

  return (
    <section id="hygiene" className="py-20 bg-zinc-50 dark:bg-zinc-900/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-secondary tracking-widest uppercase bg-secondary/10 px-3 py-1 rounded-full">
            HYGIENE PROMISE
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-sans mt-3 text-zinc-900 dark:text-white">
            Uncompromised Kitchen Cleanliness
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 mt-3 text-sm sm:text-base">
            We are not a hidden dark kitchen. We hold our infrastructure, packaging, and raw materials to the absolute highest clinical sanitation standards.
          </p>
        </div>

        {/* Core Promises List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {hygienePromises.slice(0, 6).map((item, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-zinc-800 p-6 rounded-2xl border border-zinc-100 dark:border-zinc-700/50 flex gap-4 text-left shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 rounded-full bg-secondary/10 text-secondary flex items-center justify-center shrink-0 font-bold">
                ✓
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-base text-zinc-900 dark:text-white leading-tight">{item.title}</h3>
                <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Live Walkthrough Callout & Packaging Standards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          {/* Left: Custom Packaging standards (7 cols) */}
          <div className="lg:col-span-7 text-left space-y-6">
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">
              Food-Grade, Eco-Safe Smart Packaging
            </h3>
            <p className="text-zinc-600 dark:text-zinc-300 text-sm sm:text-base leading-relaxed">
              Our packaging protocol ensures that the heat and health of your meals are locked safely without harmful chemical leaks, plastic residues, or toxic condensation.
            </p>

            <div className="space-y-4">
              {packagingStandards.map((std, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-600 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-zinc-800 dark:text-zinc-100">{std.title}</h4>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{std.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Immersive Interactive Visit Box (5 cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-primary-container to-primary text-white rounded-[2.5rem] p-8 text-left shadow-xl space-y-6 relative overflow-hidden">
            {/* Soft backdrop overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_60%)]"></div>

            <div className="space-y-2 relative">
              <span className="inline-block text-[10px] font-bold tracking-widest text-white/90 bg-white/10 px-3 py-1 rounded-full uppercase">
                COMPLETE TRANSPARENCY
              </span>
              <h3 className="text-2xl font-bold leading-tight">Schedule A Live Kitchen Walkthrough</h3>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                We promote open doors. Come inspect our vegetable sanitized washes, live tawa-roti rolling, stainless containers, and storage lockers.
              </p>
            </div>

            <div className="space-y-3 relative text-xs text-white/90">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-white/80 shrink-0" />
                <span>Sector 54, DLF Horizon-IV Corridor, Gurugram</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-white/80 shrink-0" />
                <span>Daily Slots: 9:00 AM - 10:30 AM &amp; 3:30 PM - 5:00 PM</span>
              </div>
            </div>

            <button
              onClick={() => setSchedulerOpen(true)}
              className="w-full bg-white hover:bg-zinc-100 text-primary-container font-extrabold py-4 rounded-xl shadow-lg hover:scale-102 transition-all cursor-pointer relative"
            >
              Book Kitchen Visit
            </button>
          </div>
        </div>

        {/* Kitchen/Food Images Gallery */}
        <div className="space-y-6 text-left">
          <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">REAL KITCHEN SNAPSHOTS</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {kitchenGallery.map((snap) => (
              <div
                key={snap.id}
                className="bg-white dark:bg-zinc-800 rounded-3xl overflow-hidden shadow-sm border border-zinc-100 dark:border-zinc-700/60 group"
              >
                <div className="h-64 relative overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                  <img
                    src={snap.image}
                    alt={snap.title}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white text-left">
                    <h5 className="font-bold text-lg">{snap.title}</h5>
                    <p className="text-xs text-white/80 mt-0.5">{snap.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Walkthrough Scheduler Modal */}
      {schedulerOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 rounded-[2rem] border border-zinc-200 dark:border-zinc-800 max-w-lg w-full p-6 sm:p-8 shadow-2xl relative text-left overflow-hidden">
            <button
              onClick={() => setSchedulerOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {schedulerSuccess ? (
              <div className="py-12 text-center space-y-4 animate-fadeIn">
                <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto text-3xl">
                  ✓
                </div>
                <h3 className="text-2xl font-extrabold text-zinc-900 dark:text-white">Visit Confirmed!</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto leading-relaxed">
                  Thank you, {visitorName}! Your walkthrough of the Tattva Meals Kitchen is reserved for <span className="font-bold text-primary">{visitorDate}</span> during the slot <span className="font-bold text-secondary">{visitorSlot.split(' ')[0]}</span>.
                </p>
                <p className="text-[11px] text-zinc-400 italic">
                  *Our team will contact you shortly to share entry pass codes and location map pins.
                </p>
              </div>
            ) : (
              <form onSubmit={handleScheduleSubmit} className="space-y-6">
                <div>
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">SECURE KITCHEN VISIT</span>
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white mt-1">Book Live Walkthrough</h3>
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                    Come inspect raw ingredients, check employee registers, and experience sanitization standards live.
                  </p>
                </div>

                {/* Input Fields */}
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase">Your Full Name</label>
                    <input
                      type="text"
                      required
                      value={visitorName}
                      onChange={(e) => setVisitorName(e.target.value)}
                      placeholder="e.g. Priyanjali Sen"
                      className="w-full bg-zinc-50 dark:bg-zinc-800/45 border border-zinc-200 dark:border-zinc-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/45 focus:bg-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase">Contact Mobile Number</label>
                    <input
                      type="tel"
                      required
                      value={visitorPhone}
                      onChange={(e) => setVisitorPhone(e.target.value)}
                      placeholder="e.g. +91 99999 88888"
                      className="w-full bg-zinc-50 dark:bg-zinc-800/45 border border-zinc-200 dark:border-zinc-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/45 focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase">Preferred Date</label>
                      <input
                        type="date"
                        required
                        value={visitorDate}
                        onChange={(e) => setVisitorDate(e.target.value)}
                        className="w-full bg-zinc-50 dark:bg-zinc-800/45 border border-zinc-200 dark:border-zinc-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/45 focus:bg-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase">Time Window Slot</label>
                      <select
                        value={visitorSlot}
                        onChange={(e) => setVisitorSlot(e.target.value)}
                        className="w-full bg-zinc-50 dark:bg-zinc-800/45 border border-zinc-200 dark:border-zinc-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/45"
                      >
                        <option value="9:00 AM - 10:30 AM (Cooking Phase)">9:00 AM - 10:30 AM (Cooking)</option>
                        <option value="3:30 PM - 5:00 PM (Sanitization Phase)">3:30 PM - 5:00 PM (Sanitizing)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <button
                    type="submit"
                    className="w-full bg-primary-container text-white font-extrabold py-4 rounded-xl shadow-lg shadow-primary-container/15 hover:scale-[1.01] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-5 h-5" />
                    Reserve Guided Visit Pass
                  </button>
                  <p className="text-[11px] text-zinc-400 text-center leading-relaxed">
                    *Walkthrough visits are completely free. Sanitized hair caps and protective booties will be provided at the entrance.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
