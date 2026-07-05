/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'motion/react';
import { BookOpen, Shield, HelpCircle, ArrowRight, Phone, Mail, MapPin, CheckCircle, GraduationCap, Award, Compass } from 'lucide-react';

export const GeneralPage: React.FC = () => {
  const { currentPage, setCurrentPage, setIsAuthModalOpen, user } = useApp();
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setContactName('');
    setContactEmail('');
    setContactMsg('');
    setTimeout(() => setSubmitted(false), 5000);
  };

  if (currentPage !== 'home' && currentPage !== 'about_dmlt' && currentPage !== 'contact' && currentPage !== 'privacy_policy' && currentPage !== 'terms') {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="space-y-12 pb-24"
    >
      {/* ================================================= */}
      {/* 1. HOME / LANDING VIEW */}
      {/* ================================================= */}
      {currentPage === 'home' && (
        <div className="space-y-16">
          {/* High-Fidelity Hero Section */}
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white p-8 sm:p-12 border border-slate-800">
            {/* Visual Glass overlays */}
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl" />

            <div className="max-w-3xl space-y-6 relative z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500/20 text-blue-400 text-xs font-bold rounded-full border border-blue-500/30 uppercase tracking-wider">
                <Sparkles size={12} className="animate-pulse" />
                Odisha's Premium DMLT Platform
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                Master Medical Laboratory Science with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">DMLT Master Odisha</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                The absolute standard in education for Diploma in Medical Laboratory Technology. Perfect for board academics, clinical diagnostics practical training, and competitive Odisha recruitment tests like OSSSC.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                {user ? (
                  <button
                    onClick={() => setCurrentPage('dashboard')}
                    className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/25 transition-all flex items-center gap-2"
                  >
                    Go to Study Dashboard
                    <ArrowRight size={16} />
                  </button>
                ) : (
                  <button
                    onClick={() => setIsAuthModalOpen(true)}
                    className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/25 transition-all flex items-center gap-2"
                  >
                    Start Studying Now
                    <ArrowRight size={16} />
                  </button>
                )}
                <button
                  onClick={() => setCurrentPage('about_dmlt')}
                  className="px-6 py-3.5 bg-slate-800/80 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold rounded-xl transition"
                >
                  Explore Course Curriculum
                </button>
              </div>
            </div>
          </div>

          {/* Value Highlights Feature Grid */}
          <div className="space-y-6">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Everything required for DMLT Excellence
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                A single focused system, designed without advertisement widgets, to secure maximum focus during intense clinical reviews.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Comprehensive Syllabus Prep',
                  desc: 'Structured chapters covering Anatomy, Hematology, Biochemistry, and Microbiology mapped specifically to state boards.',
                  icon: GraduationCap,
                  color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/40'
                },
                {
                  title: 'Competitive OSSSC Module',
                  desc: 'Previous year question ledger and live simulated grand tests structured exactly around government technical exam patterns.',
                  icon: Award,
                  color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                },
                {
                  title: 'Visual Laboratory Diagrams',
                  desc: 'High-definition digital micro-anatomy and hematology smear slide overlays with dynamic touch-label callouts.',
                  icon: Compass,
                  color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/40'
                }
              ].map((f, i) => (
                <div
                  key={i}
                  className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4"
                >
                  <div className={`p-3 w-12 h-12 rounded-xl ${f.color} flex items-center justify-center`}>
                    <f.icon size={22} />
                  </div>
                  <h4 className="font-display text-base font-bold text-slate-800 dark:text-white">
                    {f.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Year Navigation Callouts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 bg-gradient-to-br from-blue-500/10 via-sky-500/5 to-transparent rounded-3xl border border-blue-500/10 flex flex-col justify-between items-start space-y-6">
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-blue-600 dark:text-sky-400 uppercase tracking-widest block">Syllabus Year 1</span>
                <h4 className="font-display text-xl font-bold text-slate-800 dark:text-white">Anatomy, Hematology, Pathology & Biochemistry I</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Focus on basic human structures, hemoglobin estimates, physical/chemical urinalysis parameters, and manual lab tools.
                </p>
              </div>
              <button
                onClick={() => setCurrentPage('first_year')}
                className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 transition"
              >
                Access First Year Modules <ArrowRight size={14} />
              </button>
            </div>

            <div className="p-8 bg-gradient-to-br from-purple-500/10 via-indigo-500/5 to-transparent rounded-3xl border border-purple-500/10 flex flex-col justify-between items-start space-y-6">
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-purple-600 dark:text-indigo-400 uppercase tracking-widest block">Syllabus Year 2</span>
                <h4 className="font-display text-xl font-bold text-slate-800 dark:text-white">Microbiology, Serology, Histology & Cytology</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Focus on bacteriology culture preparations, tissue block sectioning, exfoliative cytology smear reviews, and immunological antibody tests.
                </p>
              </div>
              <button
                onClick={() => setCurrentPage('second_year')}
                className="px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 transition"
              >
                Access Second Year Modules <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================= */}
      {/* 2. ABOUT DMLT COURSE DETAILS */}
      {/* ================================================= */}
      {currentPage === 'about_dmlt' && (
        <div className="space-y-8 max-w-4xl mx-auto">
          <div className="space-y-3 text-center md:text-left">
            <h2 className="font-display text-2xl sm:text-3.5xl font-extrabold text-slate-900 dark:text-white">
              About the DMLT Curriculum
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Diploma in Medical Laboratory Technology is a 2-year professional medical training program governed by state clinical boards. Here is what is required of students:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4">
              <h4 className="font-display text-base font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <CheckCircle className="text-emerald-500" size={18} />
                Year I Focus Area
              </h4>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 list-disc pl-4 leading-relaxed">
                <li>Study of bone structures, muscle tissues, circulatory systems, and nerve layouts.</li>
                <li>Manual hematology pipetting techniques, counting chamber grids, and staining smears.</li>
                <li>Urinalysis physical attributes (specific gravity) and chemical tests (reducing sugars).</li>
                <li>Handling spectrophotometers, colorimeters, centrifuges, and biochemical calibrations.</li>
              </ul>
            </div>

            <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4">
              <h4 className="font-display text-base font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <CheckCircle className="text-emerald-500" size={18} />
                Year II Focus Area
              </h4>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 list-disc pl-4 leading-relaxed">
                <li>Preparation of culture media, bacterial isolation streaks, and Gram staining controls.</li>
                <li>Precipitation and agglutination serology tests (Widal test, VDRL, latex checks).</li>
                <li>Tissue block embedding processing, microtomy cutting, and paraffin mounting.</li>
                <li>Cancer diagnostics screening utilizing exfoliative cytological slide examinations.</li>
              </ul>
            </div>
          </div>

          {/* Career and Government Job Pathways */}
          <div className="p-8 bg-slate-50 dark:bg-slate-950/40 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <h4 className="font-display text-base font-bold text-slate-800 dark:text-white">
              DMLT Career Opportunities in Odisha
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Upon qualifying, students get registered with the Odisha Medical Laboratory Technologist Council (OMLTC). Major recruitment happens under OSSSC (Odisha Sub-ordinate Staff Selection Commission), providing permanent technician posts in District Headquarters Hospitals (DHH), Sub-Divisional Hospitals (SDH), and Community Health Centers (CHC).
            </p>
          </div>
        </div>
      )}

      {/* ================================================= */}
      {/* 3. CONTACT SUPPORT VIEW */}
      {/* ================================================= */}
      {currentPage === 'contact' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-4xl mx-auto items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Contact Academic Desk
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Have questions regarding the Odisha DMLT curriculum, or need registration assistance? Drop us a prompt.
              </p>
            </div>

            <div className="space-y-4 text-xs text-slate-600 dark:text-slate-400 font-medium">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-50 dark:bg-blue-950/40 text-blue-500 rounded-xl">
                  <Phone size={14} />
                </div>
                <span>+91 9439000000 (Toll Free Academic Desk)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-50 dark:bg-blue-950/40 text-blue-500 rounded-xl">
                  <Mail size={14} />
                </div>
                <span>support@dmltmasterodisha.com</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-50 dark:bg-blue-950/40 text-blue-500 rounded-xl">
                  <MapPin size={14} />
                </div>
                <span>Cuttack - Bhubaneswar Medical Campus, Odisha</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 space-y-3"
              >
                <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle size={24} />
                </div>
                <h4 className="font-display font-bold text-slate-800 dark:text-white">Message Dispatched!</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Our coordinator will reach out to you within 24 diagnostic cycles.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                    Academic Email
                  </label>
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="e.g. name@gmail.com"
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                    Your Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={contactMsg}
                    onChange={(e) => setContactMsg(e.target.value)}
                    placeholder="Briefly describe your enquiry..."
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-lg shadow-blue-500/15 transition-all"
                >
                  Submit Query Sheet
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ================================================= */}
      {/* 4. PRIVACY POLICY */}
      {/* ================================================= */}
      {currentPage === 'privacy_policy' && (
        <div className="space-y-6 max-w-3xl mx-auto bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 leading-relaxed text-xs text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-2 text-blue-500 mb-2">
            <Shield size={20} />
            <h2 className="font-display text-xl font-bold text-slate-800 dark:text-white">Privacy Protocol</h2>
          </div>
          <p className="font-semibold text-slate-800 dark:text-slate-300">Last Modified: July 2026</p>
          <p>
            At DMLT Master Odisha, accessible from dmltmasterodisha.com, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by DMLT Master Odisha and how we use it.
          </p>
          <h4 className="font-bold text-slate-800 dark:text-slate-200 mt-4 text-sm">1. Data Collection & Student Logs</h4>
          <p>
            To enable progressive academic tracking, we store student name, registered clinical email, and progress checkpoints (MCQ high-scores, study duration logs, and module bookmarks). We do not distribute or share individual academic metrics with commercial marketing channels.
          </p>
          <h4 className="font-bold text-slate-800 dark:text-slate-200 mt-4 text-sm">2. Local Storage Cache</h4>
          <p>
            This application uses stateful local storage capabilities to keep diagnostic progress active even when students go completely offline. It prevents data loss during transient network disconnects across regional Odisha servers.
          </p>
        </div>
      )}

      {/* ================================================= */}
      {/* 5. TERMS OF USE */}
      {/* ================================================= */}
      {currentPage === 'terms' && (
        <div className="space-y-6 max-w-3xl mx-auto bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 leading-relaxed text-xs text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-2 text-blue-500 mb-2">
            <BookOpen size={20} />
            <h2 className="font-display text-xl font-bold text-slate-800 dark:text-white">Terms of Educational Use</h2>
          </div>
          <p className="font-semibold text-slate-800 dark:text-slate-300">Active Since: June 2026</p>
          <p>
            By accessing this premium study platform, we assume you accept these terms of use in full. Do not continue to use DMLT Master Odisha if you do not agree to take all of the terms stated on this page.
          </p>
          <h4 className="font-bold text-slate-800 dark:text-slate-200 mt-4 text-sm">1. Content License</h4>
          <p>
            Unless otherwise stated, DMLT Master Odisha and/or its licensors own the academic intellectual property rights for all educational question banks, diagnostic explanations, and practical simulations on this platform. All rights are reserved for personal clinical student revisions.
          </p>
          <h4 className="font-bold text-slate-800 dark:text-slate-200 mt-4 text-sm">2. Academic Disclaimer</h4>
          <p>
            The educational question sets and laboratory explanations provided are meant purely as review assistance. Clinical procedures should always be validated directly under authorized clinical trainers inside official government laboratories.
          </p>
        </div>
      )}
    </motion.div>
  );
};

// Simple placeholder inline component to handle missing imports
const Sparkles: React.FC<{ size?: number; className?: string }> = ({ size = 14, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="m5 3 1 2.5L8.5 6 6 7 5 9.5 4 7 1.5 6 4 5.5z" />
    <path d="M19 17l1 2.5 2.5.5-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z" />
  </svg>
);
