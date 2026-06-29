/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { subscriptionPlans } from '../data';
import { Check, Sparkles, Sliders, Calendar, ArrowRight, X, Heart, ShieldCheck, ShoppingBag } from 'lucide-react';

interface SubscriptionPlansProps {
  onSubscribeClick: (planName: string, price: number) => void;
}

export default function SubscriptionPlans({ onSubscribeClick }: SubscriptionPlansProps) {
  // Custom Subscription Builder state
  const [customDays, setCustomDays] = useState<number>(15);
  const [meals, setMeals] = useState({
    breakfast: false,
    lunch: true,
    dinner: false,
  });
  const [spiceLevel, setSpiceLevel] = useState<string>('Medium');
  const [onionGarlic, setOnionGarlic] = useState<string>('With Onion/Garlic');
  const [customSubmitted, setCustomSubmitted] = useState<boolean>(false);

  // Modal checkout trigger
  const [selectedPlanDetails, setSelectedPlanDetails] = useState<{ name: string; price: number } | null>(null);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [orderSuccess, setOrderSuccess] = useState(false);

  // Calculations for custom builder
  const customMealRate = 110;
  const activeMealsCount = Object.values(meals).filter(Boolean).length;
  const totalMeals = customDays * activeMealsCount;
  const totalCustomCost = totalMeals * customMealRate;
  const customSavings = totalMeals * 20; // assumed retail cost 130, so 20 savings per meal

  const toggleMeal = (mealKey: 'breakfast' | 'lunch' | 'dinner') => {
    setMeals((prev) => ({
      ...prev,
      [mealKey]: !prev[mealKey],
    }));
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !email) {
      alert('Please fill out all fields to proceed with checkout.');
      return;
    }
    // Simulate API integration points
    console.log('Sending subscription details to backend/webhook...', {
      planName: selectedPlanDetails?.name,
      totalBilling: selectedPlanDetails?.price,
      customer: { name, phone, email },
      preferences: selectedPlanDetails?.name.includes('Custom') ? { customDays, meals, spiceLevel, onionGarlic } : null,
    });
    setOrderSuccess(true);
    setTimeout(() => {
      setOrderSuccess(false);
      setSelectedPlanDetails(null);
      setName('');
      setPhone('');
      setEmail('');
    }, 4000);
  };

  return (
    <section id="subscriptions" className="py-20 bg-white dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-primary tracking-widest uppercase bg-primary/10 px-3 py-1 rounded-full">
            SUBSCRIPTION PLANS
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-sans mt-3 text-zinc-900 dark:text-white">
            Simple, Transparent Subscriptions
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 mt-3 text-sm sm:text-base">
            No long contracts, no hidden packaging costs, and zero delivery charges. Pause, resume, or shift meals any day easily.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch mb-20">
          {subscriptionPlans.map((plan) => {
            const isCustom = plan.id === 'custom';
            return (
              <div
                key={plan.id}
                className={`rounded-3xl p-6 relative flex flex-col justify-between border transition-all duration-300 ${
                  plan.isPopular
                    ? 'border-2 border-primary shadow-xl ring-4 ring-primary/5 dark:ring-primary/10 bg-white dark:bg-zinc-900 scale-102 hover:scale-[1.04]'
                    : 'border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/20 hover:scale-[1.02] hover:shadow-lg'
                }`}
              >
                {/* Popular Badge */}
                {plan.isPopular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-white font-extrabold text-[11px] tracking-widest px-4 py-1.5 rounded-full shadow-md uppercase">
                    ★ BEST VALUE ★
                  </span>
                )}

                <div>
                  <div className="mb-6 text-left">
                    <p className="text-[11px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
                      {plan.id === 'onetime' && 'Trial run'}
                      {plan.id === 'weekly' && 'Short term'}
                      {plan.id === 'monthly' && 'Maximum health'}
                      {plan.id === 'custom' && 'Fully bespoke'}
                    </p>
                    <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mt-1 leading-snug">{plan.name}</h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 min-h-[32px] leading-relaxed">
                      {plan.description}
                    </p>
                  </div>

                  {/* Pricing Display */}
                  <div className="mb-6 text-left border-b border-zinc-100 dark:border-zinc-800 pb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-extrabold text-zinc-900 dark:text-white">₹{plan.price}</span>
                      <span className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">/{plan.subtitle}</span>
                    </div>
                    {plan.id === 'monthly' && (
                      <p className="text-xs font-bold text-secondary dark:text-emerald-400 mt-1">
                        Saves ₹900 per month compared to daily orders
                      </p>
                    )}
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3.5 text-left mb-8">
                    {plan.features.map((feat, index) => (
                      <li key={index} className="flex items-start gap-2.5 text-sm text-zinc-600 dark:text-zinc-300">
                        <Check className="w-4.5 h-4.5 text-secondary dark:text-emerald-500 shrink-0 mt-0.5" />
                        <span className="leading-tight font-medium">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Button */}
                <button
                  onClick={() => {
                    if (isCustom) {
                      const element = document.getElementById('custom-plan-builder');
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }
                    } else {
                      setSelectedPlanDetails({ name: plan.name, price: plan.price });
                    }
                  }}
                  className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer ${
                    plan.isPopular
                      ? 'bg-primary hover:bg-primary/95 text-white shadow-lg shadow-primary/10'
                      : 'border-[1.5px] border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:border-zinc-300'
                  }`}
                >
                  {plan.ctaText}
                </button>
              </div>
            );
          })}
        </div>

        {/* Free Trial Mini Banner */}
        <div className="bg-gradient-to-r from-secondary/10 to-secondary-container/5 rounded-3xl p-6 sm:p-10 border border-secondary/10 flex flex-col lg:flex-row justify-between items-center gap-6 text-left mb-20">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block text-[10px] font-extrabold text-secondary dark:text-emerald-400 bg-secondary/10 px-2.5 py-1 rounded uppercase tracking-wider">
              EXCLUSIVE FOR FIRST-TIME USERS ONLY
            </span>
            <h3 className="text-2xl font-bold text-zinc-950 dark:text-white">Start With Up To 4 Complimentary Meals!</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              No hidden delivery fees, no pre-commitments, and no credit card records required. Taste our wholesome, home-style hygiene standards before you purchase.
            </p>
          </div>
          <button
            onClick={() => setSelectedPlanDetails({ name: 'Complimentary Free Trial (4 Meals)', price: 0 })}
            className="w-full lg:w-auto shrink-0 bg-secondary hover:bg-secondary/95 text-white font-extrabold px-8 py-4 rounded-xl shadow-lg shadow-secondary/10 hover:scale-105 transition-all duration-200 cursor-pointer"
          >
            Claim Free Trial
          </button>
        </div>

        {/* Custom Plan Builder Panel */}
        <div
          id="custom-plan-builder"
          className="bg-zinc-50 dark:bg-zinc-900/30 rounded-[2.5rem] p-6 sm:p-10 border border-zinc-200/50 dark:border-zinc-800 shadow-xl text-left"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Custom Builder Controls (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2 text-primary">
                <Sliders className="w-6 h-6 animate-pulse" />
                <h3 className="text-2xl font-bold text-zinc-900 dark:text-white font-sans">
                  Interactive Custom Subscription Builder
                </h3>
              </div>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Design a custom, flexible schedule entirely around your routine, dietary restrictions, and spice preferences. Change days dynamically.
              </p>

              {/* Control 1: Duration Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-bold text-zinc-700 dark:text-zinc-300">
                    Duration: <span className="text-primary font-extrabold">{customDays} Days</span>
                  </label>
                  <span className="text-xs font-semibold text-zinc-400">Min 7 Days, Max 60 Days</span>
                </div>
                <input
                  type="range"
                  min="7"
                  max="60"
                  value={customDays}
                  onChange={(e) => setCustomDays(Number(e.target.value))}
                  className="w-full accent-primary h-2 bg-zinc-200 dark:bg-zinc-700 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-zinc-400 font-semibold px-1">
                  <span>7 Days</span>
                  <span>15 Days</span>
                  <span>30 Days (Month)</span>
                  <span>60 Days</span>
                </div>
              </div>

              {/* Control 2: Select Meals (Multiple checkboxes) */}
              <div className="space-y-3">
                <span className="text-sm font-bold text-zinc-700 dark:text-zinc-300 block">Select Meals Included:</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    onClick={() => toggleMeal('breakfast')}
                    className={`p-4 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                      meals.breakfast
                        ? 'border-primary bg-primary/5 text-primary ring-2 ring-primary/20'
                        : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    <span className="text-xl">🍳</span>
                    <span className="font-bold text-sm block mt-2">Breakfast</span>
                    <span className="text-[10px] text-zinc-400 font-medium">₹60 per serving value</span>
                  </button>

                  <button
                    onClick={() => toggleMeal('lunch')}
                    className={`p-4 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                      meals.lunch
                        ? 'border-primary bg-primary/5 text-primary ring-2 ring-primary/20'
                        : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    <span className="text-xl">🍲</span>
                    <span className="font-bold text-sm block mt-2">Lunch Thali</span>
                    <span className="text-[10px] text-zinc-400 font-medium">₹130 per serving value</span>
                  </button>

                  <button
                    onClick={() => toggleMeal('dinner')}
                    className={`p-4 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                      meals.dinner
                        ? 'border-primary bg-primary/5 text-primary ring-2 ring-primary/20'
                        : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    <span className="text-xl">🌙</span>
                    <span className="font-bold text-sm block mt-2">Home Dinner</span>
                    <span className="text-[10px] text-zinc-400 font-medium">₹120 per serving value</span>
                  </button>
                </div>
              </div>

              {/* Control 3: Diet & Preferences */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Spice Profile</span>
                  <select
                    value={spiceLevel}
                    onChange={(e) => setSpiceLevel(e.target.value)}
                    className="w-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-4 py-3 font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-primary/45"
                  >
                    <option value="Low">Low Spice (Mild, gut-friendly)</option>
                    <option value="Medium">Medium Spice (Home standard)</option>
                    <option value="High">High Spice (Traditional spicy)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Onion &amp; Garlic</span>
                  <select
                    value={onionGarlic}
                    onChange={(e) => setOnionGarlic(e.target.value)}
                    className="w-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-4 py-3 font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-primary/45"
                  >
                    <option value="With Onion/Garlic">With Onion &amp; Garlic</option>
                    <option value="No Onion/Garlic">No Onion &amp; Garlic (Sattvik-style)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Custom Billing Result (5 cols) */}
            <div className="lg:col-span-5 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-xl relative">
              <div className="absolute top-4 right-4 text-xs font-bold text-secondary dark:text-emerald-400 bg-secondary/10 px-2.5 py-1 rounded">
                Flat ₹110/meal Locked
              </div>

              <h4 className="text-lg font-bold text-zinc-900 dark:text-white border-b border-zinc-100 dark:border-zinc-800 pb-4 mb-4">
                Bespoke Order Estimate
              </h4>

              {activeMealsCount === 0 ? (
                <div className="py-12 text-center text-zinc-400 space-y-2">
                  <Calendar className="w-10 h-10 mx-auto opacity-45" />
                  <p className="text-sm font-bold">No meals selected!</p>
                  <p className="text-xs">Toggle Breakfast, Lunch, or Dinner on the left side to calculate estimate.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Summary Rows */}
                  <div className="space-y-2 text-sm border-b border-zinc-100 dark:border-zinc-800 pb-4">
                    <div className="flex justify-between font-semibold">
                      <span className="text-zinc-500">Selected days:</span>
                      <span className="text-zinc-900 dark:text-white">{customDays} Days</span>
                    </div>
                    <div className="flex justify-between font-semibold">
                      <span className="text-zinc-500">Meals per day:</span>
                      <span className="text-zinc-900 dark:text-white">{activeMealsCount} meal(s)</span>
                    </div>
                    <div className="flex justify-between font-semibold">
                      <span className="text-zinc-500">Total volume:</span>
                      <span className="text-zinc-900 dark:text-white">{totalMeals} meals</span>
                    </div>
                    <div className="flex justify-between font-semibold">
                      <span className="text-zinc-500">Locked Rate:</span>
                      <span className="text-zinc-900 dark:text-white">₹{customMealRate} / meal</span>
                    </div>
                  </div>

                  {/* Preferences Summary */}
                  <div className="space-y-1.5 text-xs text-zinc-400 text-left bg-zinc-50 dark:bg-zinc-800/45 p-3.5 rounded-xl border border-zinc-100 dark:border-zinc-700/50">
                    <p className="font-bold uppercase tracking-wider text-zinc-500">Custom Meal Parameters:</p>
                    <p>• Spice Preference: <span className="font-bold text-zinc-700 dark:text-zinc-300">{spiceLevel}</span></p>
                    <p>• Onion/Garlic: <span className="font-bold text-zinc-700 dark:text-zinc-300">{onionGarlic}</span></p>
                  </div>

                  {/* Estimated Pricing */}
                  <div className="flex justify-between items-end pt-4">
                    <div className="text-left">
                      <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Total Custom Billing</p>
                      <p className="text-3xl font-extrabold text-primary-container mt-1">₹{totalCustomCost}</p>
                      <p className="text-[11px] font-bold text-secondary dark:text-emerald-400 mt-1">
                        ✓ Savings of ₹{customSavings} over retail
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedPlanDetails({ name: `Custom Subscription (${customDays} Days)`, price: totalCustomCost })}
                    className="w-full bg-primary-container hover:bg-primary-container/95 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary-container/15 hover:scale-[1.02] transition-all duration-200 mt-6 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Subscribe Custom Plan <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Embedded Checkout / Subscribe Overlay Modal */}
      {selectedPlanDetails && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 rounded-[2rem] border border-zinc-200 dark:border-zinc-800 max-w-lg w-full p-6 sm:p-8 shadow-2xl relative text-left overflow-hidden">
            <button
              onClick={() => setSelectedPlanDetails(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {orderSuccess ? (
              <div className="py-12 text-center space-y-4 animate-fadeIn">
                <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto text-3xl">
                  ✓
                </div>
                <h3 className="text-2xl font-extrabold text-zinc-900 dark:text-white">Subscription Successful!</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto leading-relaxed">
                  Congratulations, {name}! Your meal subscription for <span className="font-bold text-primary">{selectedPlanDetails.name}</span> has been simulated successfully.
                </p>
                <p className="text-[11px] text-zinc-400 italic">
                  *A real-world backend would trigger the payment gate / WhatsApp webhook here.
                </p>
              </div>
            ) : (
              <form onSubmit={handleCheckoutSubmit} className="space-y-6">
                <div>
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">ORDER CHECKOUT PREVIEW</span>
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white mt-1">Set Up Your Subscription</h3>
                  <div className="mt-3 p-4 bg-zinc-50 dark:bg-zinc-800/60 rounded-2xl border border-zinc-100 dark:border-zinc-800/80 flex justify-between items-center">
                    <div>
                      <p className="font-bold text-zinc-800 dark:text-zinc-200 text-sm sm:text-base">{selectedPlanDetails.name}</p>
                      <p className="text-xs text-zinc-400 mt-0.5">With Tattva hygiene standards</p>
                    </div>
                    <span className="text-xl sm:text-2xl font-extrabold text-primary">₹{selectedPlanDetails.price}</span>
                  </div>
                </div>

                {/* Input Fields */}
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase">Your Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Akash Ranjan"
                      className="w-full bg-zinc-50 dark:bg-zinc-800/45 border border-zinc-200 dark:border-zinc-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/45 focus:bg-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase">Mobile Number</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full bg-zinc-50 dark:bg-zinc-800/45 border border-zinc-200 dark:border-zinc-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/45 focus:bg-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. you@example.com"
                      className="w-full bg-zinc-50 dark:bg-zinc-800/45 border border-zinc-200 dark:border-zinc-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/45 focus:bg-white"
                    />
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <button
                    type="submit"
                    className="w-full bg-secondary hover:bg-secondary/95 text-white font-extrabold py-4 rounded-xl shadow-lg shadow-secondary/15 hover:scale-[1.01] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    Complete Secure Sign Up
                  </button>
                  <p className="text-[11px] text-zinc-400 text-center leading-relaxed">
                    By submitting, you agree to inspect our kitchen and receive daily healthy nutrition. Zero spam guaranteed.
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
