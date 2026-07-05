/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Calendar, Bell, Clock, Award, Sparkles, AlertCircle, ArrowUpRight,
  TrendingDown, TrendingUp, CheckCircle, Flame, Plus, Play, Info, Check, RefreshCw
} from 'lucide-react';
import { mockGovtExams } from '../data/govtExamsData';

interface DashboardProps {
  onNavigateToExam: (id: string) => void;
  onNavigateToSection: (sectionId: string) => void;
}

export const GovtExamDashboard: React.FC<DashboardProps> = ({
  onNavigateToExam,
  onNavigateToSection
}) => {
  // Local state for interactive target checklists
  const [targets, setTargets] = useState([
    { id: 1, text: 'Revise ZN staining process', completed: false, subject: 'Microbiology' },
    { id: 2, text: 'Practice 20 blood banking MCQs', completed: true, subject: 'Blood Banking' },
    { id: 3, text: 'Read current medical news on Hb guidelines', completed: false, subject: 'Current Affairs' }
  ]);
  const [newTargetText, setNewTargetText] = useState('');
  const [targetSubject, setTargetSubject] = useState('Microbiology');

  // Interactive Motivation Quote
  const [activeQuoteIndex, setActiveQuoteIndex] = useState(0);
  const quotes = [
    { text: "Success doesn't just find you. You have to go out and get it.", author: "SCB HOD Pathology" },
    { text: "Accuracy is the heart of clinical science. Stay focused, stay precise.", author: "Odisha Health Board" },
    { text: "Every slide you study today brings you closer to a permanent government commission.", author: "Senior Laboratory Director" }
  ];

  const handleToggleTarget = (id: number) => {
    setTargets(targets.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const handleAddTarget = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTargetText.trim()) return;
    setTargets([
      ...targets,
      { id: Date.now(), text: newTargetText, completed: false, subject: targetSubject }
    ]);
    setNewTargetText('');
  };

  // Remaining days calculation target: Nov 22, 2026
  const targetDate = new Date('2026-11-22T00:00:00');
  const now = new Date();
  const diffTime = Math.max(0, targetDate.getTime() - now.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return (
    <div className="space-y-6">
      {/* 1. TOP STREAK & STATS TICKER */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center gap-3">
          <div className="p-2.5 bg-rose-50 dark:bg-rose-950/40 text-rose-500 rounded-xl">
            <Flame size={18} className="animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Continuous Streak</span>
            <span className="font-display text-base font-extrabold text-slate-800 dark:text-white">12 Days</span>
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center gap-3">
          <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500 rounded-xl">
            <Clock size={18} />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Today\'s Study</span>
            <span className="font-display text-base font-extrabold text-slate-800 dark:text-white">3.2 Hours</span>
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center gap-3">
          <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 rounded-xl">
            <Award size={18} />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Odisha Rank</span>
            <span className="font-display text-base font-extrabold text-slate-800 dark:text-white">#24</span>
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center gap-3">
          <div className="p-2.5 bg-blue-50 dark:bg-blue-950/40 text-blue-500 rounded-xl">
            <Sparkles size={18} />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Percentile</span>
            <span className="font-display text-base font-extrabold text-slate-800 dark:text-white">98.4th</span>
          </div>
        </div>
      </div>

      {/* 2. MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN: UPCOMING EXAMS & CALENDAR */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Upcoming exam highlights */}
          <div className="p-6 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 rounded-3xl border border-slate-800 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl" />
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="space-y-2">
                <span className="inline-block px-2.5 py-0.5 bg-blue-500/25 border border-blue-500/40 text-blue-300 font-bold text-[9px] rounded-full uppercase tracking-widest">
                  Primary Focus Target
                </span>
                <h3 className="font-display text-xl font-bold">OSSSC Lab Technician Recruitment</h3>
                <p className="text-xs text-slate-300 max-w-sm">
                   Odisha Sub-Ordinate Staff Selection Commission. Level-7 Grade Pay posting.
                </p>
                <div className="flex gap-4 pt-1 text-xs font-mono text-slate-300">
                  <div>
                    <span className="text-slate-400 text-[10px] block">VACANCIES</span>
                    <span className="font-bold text-white">854 Positions</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">DATE OF WRITTEN EXAM</span>
                    <span className="font-bold text-amber-400">Nov 22, 2026</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-center min-w-[120px]">
                <span className="text-[10px] block text-slate-400 uppercase tracking-widest font-bold">Countdown</span>
                <span className="text-3xl font-black text-amber-400 font-mono block mt-1">{diffDays}</span>
                <span className="text-[10px] text-slate-400 block font-bold">Days Left</span>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center text-xs">
              <span className="text-slate-400">Syllabus Coverage: <span className="text-white font-bold">64% Completed</span></span>
              <button 
                onClick={() => onNavigateToExam('osssc_dmlt')}
                className="px-3 py-1 bg-white text-slate-950 rounded-lg font-bold hover:bg-slate-100 transition flex items-center gap-1"
              >
                Go to Exam Guide <ArrowUpRight size={12} />
              </button>
            </div>
          </div>

          {/* Searchable/Interactive exam grid */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="font-display text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider">
                Exams Directory Shortcut
              </h4>
              <button onClick={() => onNavigateToSection('exam_directory')} className="text-xs text-blue-500 hover:underline">
                View All Recruitment Guidelines
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockGovtExams.map((exam) => (
                <div
                  key={exam.id}
                  onClick={() => onNavigateToExam(exam.id)}
                  className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-blue-500/50 cursor-pointer transition flex flex-col justify-between"
                >
                  <div className="space-y-1">
                    <span className="inline-block px-1.5 py-0.5 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-bold text-[9px] rounded">
                      {exam.category}
                    </span>
                    <h5 className="font-display font-bold text-xs text-slate-800 dark:text-white leading-snug mt-1">
                      {exam.title}
                    </h5>
                    <p className="text-[10px] text-slate-400 line-clamp-2 mt-0.5">
                      {exam.overview}
                    </p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-slate-50 dark:border-slate-800/60 flex justify-between items-center text-[10px]">
                    <span className="text-slate-400 font-bold">{exam.vacancies}</span>
                    <span className="text-blue-500 flex items-center gap-0.5">Explore <ArrowUpRight size={10} /></span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Latest Notifications Feed */}
          <div className="p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 space-y-4">
            <h4 className="font-display text-sm font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <Bell className="text-blue-500" size={16} />
              Latest Recruitment Bulletins
            </h4>

            <div className="space-y-3">
              <div className="p-3 bg-red-50/50 dark:bg-red-950/20 rounded-xl border border-red-100/40 dark:border-red-900/40 flex items-start gap-2.5">
                <span className="mt-0.5 px-1.5 py-0.5 bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400 font-bold text-[8px] rounded uppercase tracking-wider">NEW</span>
                <div>
                  <h6 className="font-bold text-xs text-slate-800 dark:text-white">Odisha Health Board Clearance approved for 854 Lab positions</h6>
                  <p className="text-[10px] text-slate-400 mt-0.5">Formal notification will go live in August 2026. Keep registration numbers ready with OMLTC.</p>
                </div>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100/80 dark:border-slate-800/80 flex items-start gap-2.5">
                <span className="mt-0.5 px-1.5 py-0.5 bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-bold text-[8px] rounded uppercase tracking-wider">ARCHIVE</span>
                <div>
                  <h6 className="font-bold text-xs text-slate-800 dark:text-white">ESIC CBT online syllabus release guidelines</h6>
                  <p className="text-[10px] text-slate-400 mt-0.5">Marking schema detailed: 2 marks for core tech subjects, 1 mark for general. 0.25 marks negative.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: PREPARATION TRACKS & CHEKLISTS */}
        <div className="space-y-6">
          
          {/* DAILY MOTIVATION CAROUSEL */}
          <div className="p-5 bg-gradient-to-br from-amber-50 to-orange-100/50 dark:from-slate-900 dark:to-orange-950/20 rounded-3xl border border-amber-200/50 dark:border-slate-800 relative">
            <span className="absolute top-4 right-4 text-amber-500">
              <Sparkles size={16} className="animate-spin" style={{ animationDuration: '6s' }} />
            </span>
            <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest block">Daily Mentor Whisper</span>
            <p className="text-xs text-slate-700 dark:text-slate-300 font-medium italic mt-2 leading-relaxed">
              "{quotes[activeQuoteIndex].text}"
            </p>
            <div className="flex justify-between items-center mt-3 pt-3 border-t border-amber-200/40 dark:border-slate-800">
              <span className="text-[10px] text-slate-400">— {quotes[activeQuoteIndex].author}</span>
              <button
                onClick={() => setActiveQuoteIndex((activeQuoteIndex + 1) % quotes.length)}
                className="p-1 bg-amber-100 dark:bg-slate-800 text-amber-700 dark:text-amber-400 hover:bg-amber-200 rounded-md transition text-[10px] font-bold"
              >
                Next Quote
              </button>
            </div>
          </div>

          {/* TODAY'S TARGET checklist */}
          <div className="p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 space-y-4">
            <h4 className="font-display text-sm font-bold text-slate-800 dark:text-white flex items-center justify-between">
              <span>Today\'s Focus Checklist</span>
              <span className="text-[10px] text-slate-400 font-bold">
                {targets.filter(t => t.completed).length}/{targets.length} Done
              </span>
            </h4>

            {/* Checklist elements */}
            <div className="space-y-2.5">
              {targets.map((t) => (
                <div
                  key={t.id}
                  onClick={() => handleToggleTarget(t.id)}
                  className="p-2.5 bg-slate-50 dark:bg-slate-950/40 rounded-xl border border-slate-100/60 dark:border-slate-800/60 hover:bg-slate-100/40 cursor-pointer flex items-start gap-2.5 transition"
                >
                  <button className={`p-0.5 rounded-md border mt-0.5 transition ${
                    t.completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 dark:border-slate-700'
                  }`}>
                    <Check size={12} />
                  </button>
                  <div className="flex-grow">
                    <p className={`text-xs ${t.completed ? 'line-through text-slate-400 font-medium' : 'text-slate-800 dark:text-slate-200 font-semibold'}`}>
                      {t.text}
                    </p>
                    <span className="text-[9px] text-slate-400 uppercase tracking-widest">{t.subject}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Form to add custom checklist */}
            <form onSubmit={handleAddTarget} className="pt-3 border-t border-slate-50 dark:border-slate-800/60 space-y-2">
              <input
                type="text"
                placeholder="Type another goal..."
                value={newTargetText}
                onChange={(e) => setNewTargetText(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <div className="flex justify-between items-center">
                <select
                  value={targetSubject}
                  onChange={(e) => setTargetSubject(e.target.value)}
                  className="text-[10px] bg-slate-50 dark:bg-slate-950 text-slate-500 border border-slate-200 dark:border-slate-800 rounded-md px-1 py-1"
                >
                  <option value="Microbiology">Microbiology</option>
                  <option value="Biochemistry">Biochemistry</option>
                  <option value="Hematology">Hematology</option>
                  <option value="Blood Banking">Blood Banking</option>
                  <option value="General Aptitude">General Aptitude</option>
                </select>
                <button type="submit" className="px-2 py-1 bg-blue-600 text-white text-[10px] font-bold rounded-lg hover:bg-blue-700 flex items-center gap-0.5 transition">
                  <Plus size={10} /> Add Target
                </button>
              </div>
            </form>
          </div>

          {/* AI PERSONALIZED ANALYSIS: STRENGTH & WEAKNESS RADAR */}
          <div className="p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 space-y-4">
            <h4 className="font-display text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
              <Sparkles className="text-purple-500 animate-pulse" size={16} />
              AI Weakness & Topic Tracker
            </h4>

            <div className="space-y-3">
              {/* Strong subjects */}
              <div>
                <span className="text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400 block tracking-wider mb-1.5">Strong Domains (&gt;80% Proficiency)</span>
                <div className="space-y-1.5">
                  <div>
                    <div className="flex justify-between items-center text-[10px] text-slate-500 dark:text-slate-400">
                      <span>Clinical Hematology</span>
                      <span className="font-bold text-emerald-600">88% Accuracy</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
                      <div className="bg-emerald-500 h-full rounded-full" style={{ width: '88%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center text-[10px] text-slate-500 dark:text-slate-400">
                      <span>Clinical Biochemistry</span>
                      <span className="font-bold text-emerald-600">82% Accuracy</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
                      <div className="bg-emerald-500 h-full rounded-full" style={{ width: '82%' }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Weak subjects */}
              <div className="pt-2">
                <span className="text-[10px] uppercase font-bold text-rose-500 block tracking-wider mb-1.5">Weak Domains (&lt;60% - Action Needed)</span>
                <div className="space-y-1.5">
                  <div>
                    <div className="flex justify-between items-center text-[10px] text-slate-500 dark:text-slate-400">
                      <span>Systemic Bacteriology & Serology</span>
                      <span className="font-bold text-rose-500">51% Accuracy</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
                      <div className="bg-rose-500 h-full rounded-full" style={{ width: '51%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center text-[10px] text-slate-500 dark:text-slate-400">
                      <span>General Quantitative Aptitude</span>
                      <span className="font-bold text-amber-500">59% Accuracy</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
                      <div className="bg-amber-500 h-full rounded-full" style={{ width: '59%' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-3 bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100/40 dark:border-indigo-900/40 rounded-2xl">
              <span className="text-[9px] uppercase font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                <Info size={12} /> AI Recommendation Capsule
              </span>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                "Based on past mock test errors, prioritize practicing culture media preparation. Dedicate 45 minutes to **Lowenstein-Jensen Medium** and Mycobacterium tuberculosis characteristics tonight."
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
