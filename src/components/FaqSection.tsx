/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { faqs } from '../data';
import { Search, ChevronDown, ChevronUp, HelpCircle, PhoneCall } from 'lucide-react';

export default function FaqSection() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq1');

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-20 bg-white dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12 space-y-3">
          <span className="text-xs font-bold text-primary tracking-widest uppercase bg-primary/10 px-3 py-1 rounded-full">
            COMMON ANSWERS
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-sans text-zinc-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm sm:text-base">
            Can't find your specific query below? Feel free to contact our round-the-clock helpline immediately.
          </p>
        </div>

        {/* Live FAQ search bar */}
        <div className="relative max-w-lg mx-auto mb-10">
          <Search className="w-5 h-5 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search questions (e.g., 'Pause', 'Sattvik', 'Gurugram')..."
            className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-2xl pl-12 pr-4 py-3.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary/45 focus:bg-white focus:border-primary"
          />
        </div>

        {/* FAQ list */}
        <div className="space-y-4 text-left">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12 text-zinc-400 space-y-2">
              <HelpCircle className="w-10 h-10 mx-auto opacity-35" />
              <p className="font-bold">No questions match your search!</p>
              <p className="text-xs">Try searching a different keyword, or click the Call button below.</p>
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = faq.id === openFaqId;
              return (
                <div
                  key={faq.id}
                  className="bg-zinc-50 dark:bg-zinc-900/40 rounded-2xl border border-zinc-100 dark:border-zinc-800 overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full px-6 py-5 flex justify-between items-center text-left font-bold text-sm sm:text-base text-zinc-800 dark:text-zinc-100 focus:outline-none cursor-pointer"
                  >
                    <span className="flex gap-2 items-start">
                      <span className="text-primary shrink-0 mt-0.5">Q.</span>
                      <span className="leading-tight">{faq.question}</span>
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-zinc-400 shrink-0 ml-4" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-zinc-400 shrink-0 ml-4" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-0 border-t border-dashed border-zinc-200/50 dark:border-zinc-800/80 animate-slideDown">
                      <div className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed pt-4 flex gap-2">
                        <span className="text-secondary font-bold shrink-0">A.</span>
                        <span>{faq.answer}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Live CTA for Support */}
        <div className="mt-12 bg-zinc-50 dark:bg-zinc-900/60 p-6 rounded-2xl border border-zinc-200/50 dark:border-zinc-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-left">
          <div className="space-y-1">
            <h4 className="font-bold text-base text-zinc-800 dark:text-white">Still have questions?</h4>
            <p className="text-xs text-zinc-400">Speak directly to our nutritionists or kitchen support staff.</p>
          </div>
          <div className="flex gap-3 w-full sm:w-auto shrink-0">
            <a
              href="tel:+919876543210"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary-container hover:bg-primary-container/95 text-white font-extrabold text-xs shadow-md"
            >
              <PhoneCall className="w-4 h-4" />
              Call Now
            </a>
            <a
              href="https://wa.me/919876543210?text=Hello%20Tattva%20Meals!%20I%20have%20some%20queries%20about%20your%20meal%20customization."
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold text-xs"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
