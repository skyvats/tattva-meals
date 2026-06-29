/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MessageCircle, Clock, MapPin, Send, ShieldCheck, Heart } from 'lucide-react';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !mobile || !email || !message) {
      alert('Please fill out all fields of the contact form.');
      return;
    }

    // Simulate API integration
    console.log('Sending Enquiry Form details to backend API...', {
      name,
      mobile,
      email,
      message
    });

    setSubmitted(true);
    setName('');
    setMobile('');
    setEmail('');
    setMessage('');

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <section id="contact" className="py-20 bg-zinc-50 dark:bg-zinc-900/40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-secondary tracking-widest uppercase bg-secondary/10 px-3 py-1 rounded-full">
            GET IN TOUCH
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-sans mt-3 text-zinc-900 dark:text-white">
            Connect With Our Kitchen
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 mt-3 text-sm sm:text-base">
            Have custom corporate catering requests or need nutritional consultations? Leave us a message or chat with us instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left: Contact Info & Meta details (5 cols) */}
          <div className="lg:col-span-5 text-left space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">Tattva Meals HQ</h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
                Our kitchen doors and management corridors are open for visits. Contact our support channels for rapid resolutions.
              </p>

              {/* Direct Details list */}
              <div className="space-y-4">
                <div className="flex gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-primary/5 dark:bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="text-left space-y-0.5">
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Helpline Number</p>
                    <a href="tel:+917352770747" className="text-sm font-bold text-zinc-800 dark:text-white hover:underline">
                      +91 73527 70747
                    </a>
                  </div>
                </div>

                <div className="flex gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-secondary/5 dark:bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div className="text-left space-y-0.5">
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Instant WhatsApp Chat</p>
                    <a
                      href="https://wa.me/917352770747?text=Hello%20Tattva%20Meals!%20I%20have%20an%20enquiry%20about%20bulk%20meal%20subscriptions."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-zinc-800 dark:text-white hover:underline"
                    >
                      +91 73527 70747 (Tap to Chat)
                    </a>
                  </div>
                </div>

                <div className="flex gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-primary/5 dark:bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="text-left space-y-0.5">
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Email Correspondence</p>
                    <a href="mailto:support@tatvameals.com" className="text-sm font-bold text-zinc-800 dark:text-white hover:underline">
                      support@tatvameals.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-secondary/5 dark:bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="text-left space-y-0.5">
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Kitchen &amp; Support Hours</p>
                    <p className="text-sm font-bold text-zinc-800 dark:text-white">
                      Monday - Sunday | 6:00 AM - 9:30 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick response guarantee */}
            <div className="p-5 bg-white dark:bg-zinc-800 rounded-2xl border border-zinc-100 dark:border-zinc-700/50 flex gap-3.5 items-center">
              <ShieldCheck className="w-8 h-8 text-secondary shrink-0" />
              <div className="text-left space-y-0.5">
                <p className="text-xs font-bold text-zinc-800 dark:text-white">Average Response Time Guarantee</p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-normal">
                  Inquiries received during support hours are guaranteed to get a customized telephone call back within <span className="font-bold text-primary">15 minutes</span>.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Modern Contact Form Card (7 cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-zinc-800 rounded-[2.5rem] p-6 sm:p-10 border border-zinc-100 dark:border-zinc-700 shadow-xl text-left flex flex-col justify-between">
            {submitted ? (
              <div className="py-16 text-center space-y-4 animate-fadeIn">
                <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto text-3xl">
                  ✓
                </div>
                <h3 className="text-2xl font-extrabold text-zinc-900 dark:text-white">Inquiry Form Lodged!</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto leading-relaxed">
                  Thank you! Your details have been transmitted successfully. A Tattva Nutrition Specialist will telephone you shortly.
                </p>
                <p className="text-[11px] text-zinc-400 italic">
                  *Reference ID: {Math.floor(Math.random() * 90000) + 10000} • Checked &amp; Verified.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h4 className="text-lg font-bold text-zinc-900 dark:text-white">Send Direct Enquiry</h4>
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                    Have diet preferences, office delivery specifications, or corporate orders? File your inquiry directly.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase">Your Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Akash Sharma"
                      className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/45 focus:bg-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase">Contact Mobile</label>
                    <input
                      type="tel"
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="e.g. +91 98123 45678"
                      className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/45 focus:bg-white"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. you@company.com"
                    className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/45 focus:bg-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase">Message details</label>
                  <textarea
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="e.g. I want to schedule a monthly subscription of No Onion No Garlic lunch thalis to Sector 48, starting from next Monday. Please contact me."
                    rows={4}
                    className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/45 focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/95 text-white font-extrabold py-4 rounded-xl shadow-lg shadow-primary/15 hover:scale-[1.01] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer mt-2"
                >
                  <Send className="w-4 h-4" />
                  Submit Direct Enquiry Form
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
