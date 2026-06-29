/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { testimonials as initialTestimonials } from '../data';
import { Testimonial } from '../types';
import { Star, ChevronLeft, ChevronRight, MessageSquare, Heart, ShieldCheck, Award } from 'lucide-react';

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(initialTestimonials);
  const [activeIndex, setActiveIndex] = useState(0);

  // Live feedback submission
  const [newComment, setNewComment] = useState('');
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newStars, setNewStars] = useState(5);
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment || !newName || !newRole) {
      alert('Please fill out all fields to submit your review.');
      return;
    }

    const item: Testimonial = {
      id: `live-${Date.now()}`,
      name: newName,
      role: newRole,
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEq0yAb5jecaiCLwsnHJ1WxKhsWjMo2ciKO0tNBJKRCzicP5T62e9sUJHo-tnWZGot8bouIVC-lDBB0NZvpqbTMIUnKnMMNRYIdpWI_ni7RZU2ASPhdi0KfzS5xUG2Z_Hdf5vSnpV2t5Q9nuMEu15GX_S2_8CySR0lFpVYoI3zoCt2iMNnawWQQekPGUrnUDxZMiExVHhqNOA-D8sWLallR0PL4HNZUrkq9rNxOahxT6IRFDEciZnf', // default avatar
      stars: newStars,
      comment: newComment
    };

    setTestimonials((prev) => [item, ...prev]);
    setActiveIndex(0);
    setFeedbackSuccess(true);
    setNewComment('');
    setNewName('');
    setNewRole('');

    setTimeout(() => {
      setFeedbackSuccess(false);
    }, 4000);
  };

  return (
    <section id="testimonials" className="py-20 bg-zinc-50 dark:bg-zinc-900/40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-secondary tracking-widest uppercase bg-secondary/10 px-3 py-1 rounded-full">
            REAL OPINIONS
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-sans mt-3 text-zinc-900 dark:text-white">
            Loved By Hardworking Professionals
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 mt-3 text-sm sm:text-base">
            Read authentic reviews from doctors, software engineers, fitness trainers, and families who rely on Tattva Meals for their daily nutrition.
          </p>
        </div>

        {/* Carousel & Live Feedback side-by-side (12 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Active Testimonial Card (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest text-left">CUSTOMER SPOTLIGHT</h4>

            <div className="bg-white dark:bg-zinc-800 rounded-3xl p-6 sm:p-10 border border-zinc-100 dark:border-zinc-700/50 shadow-xl relative min-h-[300px] flex flex-col justify-between text-left">
              <span className="absolute top-6 right-6 text-7xl font-serif text-primary/10 select-none">“</span>

              <div className="space-y-4">
                {/* Stars */}
                <div className="flex gap-1">
                  {Array.from({ length: testimonials[activeIndex].stars }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-500 fill-amber-500" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-base sm:text-lg text-zinc-700 dark:text-zinc-200 font-medium italic leading-relaxed">
                  "{testimonials[activeIndex].comment}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-zinc-100 dark:border-zinc-700/60">
                <img
                  src={testimonials[activeIndex].avatar}
                  alt={testimonials[activeIndex].name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-white dark:border-zinc-900 shadow-md"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left">
                  <h5 className="font-bold text-base text-zinc-900 dark:text-white">{testimonials[activeIndex].name}</h5>
                  <p className="text-xs text-zinc-400 font-semibold">{testimonials[activeIndex].role}</p>
                </div>
              </div>
            </div>

            {/* Slider triggers */}
            <div className="flex justify-between items-center px-2">
              <p className="text-xs text-zinc-400 font-bold uppercase tracking-wider">
                Showing Review {activeIndex + 1} of {testimonials.length}
              </p>
              <div className="flex gap-2">
                <button
                  onClick={handlePrev}
                  className="p-3 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
                  aria-label="Previous Review"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-3 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
                  aria-label="Next Review"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Submit Live Review Form (5 cols) */}
          <div className="lg:col-span-5 bg-white dark:bg-zinc-800 rounded-3xl p-6 sm:p-8 border border-zinc-100 dark:border-zinc-700 shadow-xl text-left">
            <h4 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
              <MessageSquare className="w-5 h-5 text-primary" />
              Write A Quick Review
            </h4>
            <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
              Happy with our taste and hygiene standards? Write your feedback, and see your review instantly appear on our wall.
            </p>

            {feedbackSuccess ? (
              <div className="py-12 text-center space-y-3 animate-fadeIn">
                <div className="w-12 h-12 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto text-xl">
                  ✓
                </div>
                <h5 className="font-bold text-lg text-zinc-900 dark:text-white">Review Added Instantly!</h5>
                <p className="text-xs text-zinc-400 leading-relaxed max-w-xs mx-auto">
                  Your feedback has been appended locally to the top of our spotlit reviews. Thank you for your support!
                </p>
              </div>
            ) : (
              <form onSubmit={handleFeedbackSubmit} className="space-y-4 mt-5">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase">Rating Star Count</label>
                  <select
                    value={newStars}
                    onChange={(e) => setNewStars(Number(e.target.value))}
                    className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none"
                  >
                    <option value="5">⭐⭐⭐⭐⭐ (5 Stars)</option>
                    <option value="4">⭐⭐⭐⭐ (4 Stars)</option>
                    <option value="3">⭐⭐⭐ (3 Stars)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase">Review Feedback Comment</label>
                  <textarea
                    required
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="e.g. The paneer felt incredibly soft and rotis are definitely made fresh! Recommended."
                    rows={3}
                    className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-primary/45 focus:bg-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase">Your Name</label>
                    <input
                      type="text"
                      required
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="e.g. Rahul Gupta"
                      className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-primary/45 focus:bg-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase">Role / Profession</label>
                    <input
                      type="text"
                      required
                      value={newRole}
                      onChange={(e) => setNewRole(e.target.value)}
                      placeholder="e.g. IT Analyst, Sect-21"
                      className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-primary/45 focus:bg-white"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/95 text-white font-bold py-3.5 rounded-xl text-xs shadow-md transition-all cursor-pointer mt-2"
                >
                  Publish My Review
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
