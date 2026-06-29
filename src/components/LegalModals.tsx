/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Lock, Scale, HelpCircle, ShieldCheck } from 'lucide-react';

interface LegalModalsProps {
  activeModal: 'privacy' | 'refund' | 'cancellation' | 'terms' | null;
  onClose: () => void;
}

export default function LegalModals({ activeModal, onClose }: LegalModalsProps) {
  if (!activeModal) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white dark:bg-zinc-900 rounded-[2rem] border border-zinc-200 dark:border-zinc-800 max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative text-left overflow-hidden flex flex-col max-h-[85vh]">
        {/* Modal Header */}
        <div className="flex justify-between items-center border-b border-zinc-100 dark:border-zinc-800 pb-4 mb-4 shrink-0">
          <div className="flex items-center gap-2.5">
            {activeModal === 'privacy' && <Lock className="w-5 h-5 text-primary" />}
            {activeModal === 'refund' && <HelpCircle className="w-5 h-5 text-secondary" />}
            {activeModal === 'cancellation' && <ShieldCheck className="w-5 h-5 text-primary" />}
            {activeModal === 'terms' && <Scale className="w-5 h-5 text-secondary" />}
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white capitalize">
              {activeModal === 'privacy' && 'Privacy Policy'}
              {activeModal === 'refund' && 'Refund Policy'}
              {activeModal === 'cancellation' && 'Cancellation Policy'}
              {activeModal === 'terms' && 'Terms & Conditions'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-700 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Contents */}
        <div className="overflow-y-auto pr-2 space-y-4 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed font-medium">
          {activeModal === 'privacy' && (
            <div className="space-y-4">
              <p className="font-bold text-zinc-900 dark:text-white text-base">Tattva Meals Privacy Commitment</p>
              <p>We respect your privacy. All user registration records, contact details (phone, email), and delivery coordinates are strictly stored inside secure, encrypted environments.</p>
              <h4 className="font-bold text-zinc-800 dark:text-zinc-200">1. Data Collection</h4>
              <p>We collect essential subscription data including: full name, mobile number for WhatsApp courier coordination, billing address, and optional dietary preference logs.</p>
              <h4 className="font-bold text-zinc-800 dark:text-zinc-200">2. Data Safety Protocols</h4>
              <p>We will never sell or share your database contact points with third-party advertising companies. Data is used exclusively for food logistics and secure transactional checkout updates.</p>
              <h4 className="font-bold text-zinc-800 dark:text-zinc-200">3. Cookies &amp; Local Storage</h4>
              <p>We use lightweight local browser storage keys to track custom meal preferences and avoid annoying you with duplicate newsletter popups.</p>
            </div>
          )}

          {activeModal === 'refund' && (
            <div className="space-y-4">
              <p className="font-bold text-zinc-900 dark:text-white text-base">Pure Satisfaction &amp; Refund Guidelines</p>
              <p>At Tattva Meals, we strive to maintain complete hygiene and homely tastes. If you ever find any component unsatisfactory, we offer immediate redressal paths.</p>
              <h4 className="font-bold text-zinc-800 dark:text-zinc-200">1. Compromised Hygiene Refunds</h4>
              <p>If you encounter any foreign element or find the packaging damaged, you can claim a complete 100% refund for that specific meal by sharing a picture on our support hotline.</p>
              <h4 className="font-bold text-zinc-800 dark:text-zinc-200">2. Late Delivery Refunds</h4>
              <p>We guarantee hot, on-time delivery. If your food arrives later than our guaranteed slot (barring natural disasters or massive police blockages), that meal is entirely free.</p>
              <h4 className="font-bold text-zinc-800 dark:text-zinc-200">3. Subscription Cancellation Cash-backs</h4>
              <p>For mid-term subscription terminations, we refund the remainder of your unused meal credits directly back to your original source channel (e.g. UPI, NetBanking) with zero questions asked.</p>
            </div>
          )}

          {activeModal === 'cancellation' && (
            <div className="space-y-4">
              <p className="font-bold text-zinc-900 dark:text-white text-base">Flexible Cancellation Policies</p>
              <p>We believe in absolute flexibility. You are never locked into mandatory long-term commitments.</p>
              <h4 className="font-bold text-zinc-800 dark:text-zinc-200">1. Pausing Meals (Daily Cycle)</h4>
              <p>You can pause tomorrow's breakfast, lunch, or dinner slot anytime before 10:00 PM of the previous evening. No charge is deducted, and your balance automatically rolls over.</p>
              <h4 className="font-bold text-zinc-800 dark:text-zinc-200">2. Continuous Mid-Term Termination</h4>
              <p>If you are relocating, traveling, or wish to cancel your plan midway, you can trigger termination. Your final payout is calculated based on the discount brackets used during active days.</p>
              <h4 className="font-bold text-zinc-800 dark:text-zinc-200">3. No Processing Fees</h4>
              <p>We do not penalize our users. All cancellations and manual pauses are handled with zero processing fee deductions.</p>
            </div>
          )}

          {activeModal === 'terms' && (
            <div className="space-y-4">
              <p className="font-bold text-zinc-900 dark:text-white text-base">Standard Terms of Service</p>
              <p>Welcome to Tattva Meals. By subscribing to our kitchen service, you agree to these transparent terms.</p>
              <h4 className="font-bold text-zinc-800 dark:text-zinc-200">1. Service Quality Standards</h4>
              <p>We source authentic organic materials and ensure FSSAI clean-label kitchen guidelines. Food is prepared in non-reactive 304 stainless steel utensils daily.</p>
              <h4 className="font-bold text-zinc-800 dark:text-zinc-200">2. Delivery Protocols &amp; Safe Drop-offs</h4>
              <p>Subscribers must ensure that either they are present during delivery windows or specify a safe box, corporate guard desk, or reception locker for dropping food securely.</p>
              <h4 className="font-bold text-zinc-800 dark:text-zinc-200">3. Dietary Responsibilities</h4>
              <p>While our food contains low-oil and moderate stomach-safe spices, individuals with extreme clinical food allergies must review rotating menu ingredients before starting subscriptions.</p>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="bg-primary text-white font-bold px-6 py-2.5 rounded-xl hover:scale-102 transition-all cursor-pointer text-sm"
          >
            I Understand &amp; Agree
          </button>
        </div>
      </div>
    </div>
  );
}
