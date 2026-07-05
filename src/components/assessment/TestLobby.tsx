/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  GraduationCap, HelpCircle, FileText, Award, PlayCircle, Sparkles, Sliders, Clock,
  Calendar, CheckCircle2, AlertTriangle, ChevronRight, User, ArrowRight, BookOpen, Database, TrendingUp, RefreshCw
} from 'lucide-react';
import { Question, TestAttempt } from '../../types';

interface TestLobbyProps {
  questions: Question[];
  attempts: TestAttempt[];
  revisionReminders: any[];
  user: any;
  onStartTest: (config: { type: string; name: string; size: number; filters?: any }) => void;
  onOpenAdmin: () => void;
  onViewHistory: () => void;
}

export const TestLobby: React.FC<TestLobbyProps> = ({
  questions,
  attempts,
  revisionReminders,
  user,
  onStartTest,
  onOpenAdmin,
  onViewHistory
}) => {
  const [customSubject, setCustomSubject] = useState<string>('All');
  const [customSize, setCustomSize] = useState<number>(20);
  const [customDifficulty, setCustomDifficulty] = useState<string>('All');
  const [customType, setCustomType] = useState<string>('All');

  // Gather unique fields for selectors
  const subjects = ['All', ...Array.from(new Set(questions.map(q => q.subject).filter(Boolean)))];
  const difficulties = ['All', 'Easy', 'Medium', 'Hard', 'Govt Exam', 'Clinical', 'Practical'];
  const types = ['All', 'single_mcq', 'multi_mcq', 'true_false', 'match_following', 'fill_blanks', 'assertion_reason', 'case_study', 'subjective_short', 'subjective_long'];

  // Test menu cards
  const testPresets = [
    {
      id: 'daily',
      type: 'daily',
      name: 'Daily Diagnostic Flash Quiz',
      desc: '10 micro-focused rapid-fire questions covering today\'s high-yield DMLT concepts.',
      size: 10,
      xp: '+100 XP',
      tag: 'Daily Track',
      color: 'from-blue-500/10 to-indigo-500/10 border-blue-200'
    },
    {
      id: 'topic',
      type: 'topic',
      name: 'Topic Practice Lab Count',
      desc: '15 questions targeted directly on your active learning syllabus node.',
      size: 15,
      xp: '+150 XP',
      tag: 'Syllabus',
      color: 'from-emerald-500/10 to-teal-500/10 border-emerald-200'
    },
    {
      id: 'chapter',
      type: 'chapter',
      name: 'Chapter Cell Diagnostics',
      desc: '20 questions structured to simulate SCB Cuttack standard end-of-chapter tests.',
      size: 20,
      xp: '+250 XP',
      tag: 'Evaluation',
      color: 'from-amber-500/10 to-orange-500/10 border-amber-200'
    },
    {
      id: 'govt',
      type: 'govt',
      name: 'Odisha Government Recruite Exam',
      desc: '50 highly competitive questions extracted from OSSSC previous papers and syllabus manuals.',
      size: 50,
      xp: '+500 XP',
      tag: 'OSSSC DMLT',
      color: 'from-purple-500/10 to-pink-500/10 border-purple-200'
    },
    {
      id: 'semester',
      type: 'semester',
      name: 'Semester Board Simulation',
      desc: '100 questions covering full multi-disciplinary first or second year board papers.',
      size: 100,
      xp: '+1000 XP',
      tag: 'Board Standard',
      color: 'from-sky-500/10 to-blue-500/10 border-sky-200'
    },
    {
      id: 'grand',
      type: 'grand',
      name: 'Grand Academic Mock Trial',
      desc: '150 mixed clinical and practical questions with rigorous board negative marking.',
      size: 150,
      xp: '+1500 XP',
      tag: 'Comprehensive',
      color: 'from-red-500/10 to-rose-500/10 border-red-200'
    },
    {
      id: 'adaptive',
      type: 'adaptive',
      name: 'Adaptive Weakness Patch',
      desc: 'Automatically targets your weak subjects based on historical accuracy metrics.',
      size: 25,
      xp: '+300 XP',
      tag: 'AI Tailored',
      color: 'from-indigo-500/10 to-violet-500/10 border-indigo-200'
    },
    {
      id: 'practical',
      type: 'practical',
      name: 'Practical Viva & Lab Scenario',
      desc: 'Focuses entirely on instrument identification, report interpretation, and lab procedures.',
      size: 15,
      xp: '+200 XP',
      tag: 'Practical Board',
      color: 'from-emerald-500/10 to-teal-500/10 border-emerald-200'
    }
  ];

  // Stats calculation
  const totalAttempts = attempts.length;
  const avgScore = totalAttempts ? Math.round(attempts.reduce((acc, a) => acc + (a.score / a.maxScore) * 100, 0) / totalAttempts) : 0;
  const avgAccuracy = totalAttempts ? Math.round(attempts.reduce((acc, a) => acc + a.accuracy, 0) / totalAttempts) : 0;
  const totalXpEarned = attempts.reduce((acc, a) => acc + a.score * 10, 0);

  const handleLaunchCustom = (e: React.FormEvent) => {
    e.preventDefault();
    onStartTest({
      type: 'custom',
      name: `Custom Practice: ${customSubject} (${customDifficulty})`,
      size: customSize,
      filters: {
        subject: customSubject,
        difficulty: customDifficulty,
        type: customType
      }
    });
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* 1. HERO PROFILE BANNER */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 dark:from-slate-900 dark:to-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl relative overflow-hidden text-white">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl -mr-20 -mt-20" />
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-blue-400 font-semibold text-xs uppercase tracking-wider">
              <Sparkles size={14} />
              DMLT Assessment Engine v3.2
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-black tracking-tight leading-tight">
              Aesthetic Evaluation Suite
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm max-w-xl leading-relaxed">
              Synthesize clinical parameters, practice board models, and receive rich diagnostics mapped to your SCB Medical curriculum.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 items-center bg-slate-800/50 backdrop-blur-md p-4 rounded-2xl border border-slate-700/50">
            <div className="text-center px-4 border-r border-slate-700">
              <p className="text-[10px] uppercase font-black tracking-widest text-slate-400">Attempts</p>
              <p className="text-xl font-bold text-white">{totalAttempts}</p>
            </div>
            <div className="text-center px-4 border-r border-slate-700">
              <p className="text-[10px] uppercase font-black tracking-widest text-slate-400">Avg Score</p>
              <p className="text-xl font-bold text-emerald-400">{avgScore}%</p>
            </div>
            <div className="text-center px-4">
              <p className="text-[10px] uppercase font-black tracking-widest text-slate-400">Avg Accuracy</p>
              <p className="text-xl font-bold text-blue-400">{avgAccuracy}%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT COLUMN: THE PRACTICE PRESETS */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-black text-slate-800 dark:text-white leading-none">Diagnostic Exam Presets</h3>
              <p className="text-[11px] text-slate-400 mt-1">Select structured modules compiled by Board psychometricians.</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={onOpenAdmin}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer"
              >
                <Database size={12} />
                Edit DB ({questions.length})
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {testPresets.map((preset) => (
              <div
                key={preset.id}
                className={`p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-md transition flex flex-col justify-between space-y-4`}
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-black uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-2.5 py-1 rounded-full">
                      {preset.tag}
                    </span>
                    <span className="text-[10px] font-bold text-emerald-500 dark:text-emerald-400">{preset.xp}</span>
                  </div>
                  <h4 className="font-display text-sm font-black text-slate-800 dark:text-white leading-snug">
                    {preset.name}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal line-clamp-2">
                    {preset.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100/50 dark:border-slate-800/50 flex justify-between items-center">
                  <span className="text-[10px] font-mono font-bold text-slate-400">
                    {preset.size} Exam Questions
                  </span>
                  <button
                    onClick={() => onStartTest({ type: preset.type, name: preset.name, size: preset.size })}
                    className="text-xs font-black text-blue-500 hover:text-blue-600 flex items-center gap-1 cursor-pointer"
                  >
                    Launch <PlayCircle size={14} className="text-blue-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: REVISION REMINDERS & CUSTOM BUILDER */}
        <div className="space-y-6">
          {/* CUSTOM PRACTICE BUILDER */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 space-y-5 shadow-sm">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-blue-500">
                <Sliders size={16} />
                <h3 className="text-sm font-black uppercase tracking-wider">Custom Assessment Lab</h3>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                Assemble tailor-made exams targeting specific subjects, item styles, and grading thresholds.
              </p>
            </div>

            <form onSubmit={handleLaunchCustom} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Target Subject</label>
                <select
                  value={customSubject}
                  onChange={(e) => setCustomSubject(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-700 dark:text-slate-300 focus:outline-none focus:border-blue-500"
                >
                  {subjects.map((sub, i) => (
                    <option key={i} value={sub ?? ''}>{sub}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Difficulty</label>
                  <select
                    value={customDifficulty}
                    onChange={(e) => setCustomDifficulty(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-700 dark:text-slate-300 focus:outline-none focus:border-blue-500"
                  >
                    {difficulties.map((diff, i) => (
                      <option key={i} value={diff}>{diff}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Volume (Qs)</label>
                  <input
                    type="number"
                    min="5"
                    max="100"
                    value={customSize}
                    onChange={(e) => setCustomSize(parseInt(e.target.value, 10))}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-700 dark:text-slate-300 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Layout Format</label>
                <select
                  value={customType}
                  onChange={(e) => setCustomType(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-700 dark:text-slate-300 focus:outline-none focus:border-blue-500"
                >
                  {types.map((t, i) => (
                    <option key={i} value={t}>{t.replace('_', ' ').toUpperCase()}</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-sm mt-2"
              >
                Compile and Launch Test
                <ArrowRight size={13} />
              </button>
            </form>
          </div>

          {/* ACTIVE RECALL SCHEDULES (SPACED REPETITION) */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 space-y-4">
            <div className="flex justify-between items-center">
              <div className="space-y-0.5">
                <h4 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1 text-indigo-500">
                  <Clock size={13} />
                  Memory Recall Calendar
                </h4>
                <p className="text-[10px] text-slate-400">Optimal review schedule matching decay curves.</p>
              </div>
              <span className="text-[10px] font-black bg-indigo-50 dark:bg-indigo-950/30 text-indigo-500 px-2 py-0.5 rounded">
                {revisionReminders.length} Active
              </span>
            </div>

            {revisionReminders.length === 0 ? (
              <div className="text-center py-6 text-slate-400 bg-slate-50 dark:bg-slate-950/40 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
                <p className="text-[11px] leading-relaxed px-4">No active reminders yet. Submit chapter tests or topic quizzes to auto-schedule intervals.</p>
              </div>
            ) : (
              <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                {revisionReminders.slice(0, 5).map((r) => {
                  const daysLeft = Math.ceil((new Date(r.scheduledDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
                  const isOverdue = daysLeft <= 0;

                  return (
                    <div
                      key={r.id}
                      className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-xl flex items-center justify-between"
                    >
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate max-w-[130px]">
                          {r.topicName}
                        </p>
                        <p className="text-[9px] text-slate-400 font-medium">
                          Last score: {r.lastScore}/{r.maxScore}
                        </p>
                      </div>

                      <button
                        onClick={() => onStartTest({
                          type: 'topic',
                          name: `Spaced Revision: ${r.topicName}`,
                          size: 10,
                          filters: { topic: r.topicName }
                        })}
                        className={`px-2.5 py-1.5 rounded-lg text-[10px] font-black flex items-center gap-0.5 cursor-pointer border ${
                          isOverdue
                            ? 'bg-red-500 hover:bg-red-600 text-white border-transparent animate-pulse'
                            : 'bg-white hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800'
                        }`}
                      >
                        {isOverdue ? 'Overdue!' : `In ${daysLeft}d`}
                        <ChevronRight size={10} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
