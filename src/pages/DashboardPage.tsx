/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import {
  Flame, Award, BookOpen, Clock, AlertCircle, CheckCircle2, ChevronRight,
  TrendingUp, Sparkles, Plus, Trash2, ArrowUpRight, HelpCircle, GraduationCap,
  Calendar, Zap, RefreshCw, BarChart2, Check, X, BookOpenCheck
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import { mockSubjects } from '../data/mockData';
import { AiPersonalLearningHub } from '../components/AiPersonalLearningHub';

// High-Yield DMLT clinical board questions bank for the Daily Quiz feature
const dailyQuizQuestions = [
  {
    id: "q_1",
    question: "Which ratio is used for sodium citrate diluent to whole blood for manual Westergren ESR estimation?",
    options: [
      "1:3 ratio (1 part diluent, 3 parts blood)",
      "1:4 ratio (1 part diluent, 4 parts blood)",
      "1:9 ratio (1 part diluent, 9 parts blood)",
      "1:5 ratio (1 part diluent, 5 parts blood)"
    ],
    correctAnswerIndex: 1,
    category: "Hematology & Blood Banking",
    explanation: "For manual Westergren ESR (Erythrocyte Sedimentation Rate) estimation, 3.8% trisodium citrate is mixed with blood in a 1:4 ratio (1 part citrate to 4 parts blood, or 0.4ml diluent + 1.6ml blood). This differs from coagulation profiles which utilize a 1:9 ratio."
  },
  {
    id: "q_2",
    question: "What is the principal chemical reaction in Benedict's qualitative reagent for detecting reducing sugars?",
    options: [
      "Reduction of cupric ions to cuprous oxide in alkaline medium",
      "Oxidation of cuprous ions to cupric oxide in acidic medium",
      "Precipitation of calcium carbonate by urinary proteins",
      "Dehydration of glucose into furfural complexes"
    ],
    correctAnswerIndex: 0,
    explanation: "On boiling Benedict's reagent with reducing sugars (such as urinary glucose), the alkaline medium promotes the reduction of blue cupric sulfate (Cu2+) to red insoluble cuprous oxide (Cu+), yielding a color gradient from green to brick-red based on sugar concentration."
  },
  {
    id: "q_3",
    question: "Which of the following serves as the essential chemical fixative in Romanowsky-based Leishman Stain?",
    options: [
      "Formaldehyde",
      "Glacial Acetic Acid",
      "Absolute Methanol (Acetone-Free)",
      "Isopropyl Alcohol"
    ],
    correctAnswerIndex: 2,
    explanation: "Absolute acetone-free methanol is the key solvent and fixative present in Leishman stain. It quickly precipitates blood cell proteins to stabilize and anchor the thin blood smear to the glass slide before the staining reaction occurs."
  },
  {
    id: "q_4",
    question: "Which crystal is commonly found in alkaline urine and exhibits a characteristic 'coffin lid' or prism appearance?",
    options: [
      "Calcium Oxalate envelope crystals",
      "Triple Phosphate (Ammonium Magnesium Phosphate) crystals",
      "Uric Acid diamond plates",
      "Amorphous Urates granules"
    ],
    correctAnswerIndex: 1,
    explanation: "Triple phosphate crystals (ammonium magnesium phosphate) occur almost exclusively in alkaline urine. Under light microscopy, they appear as colorless, highly refractive, rectangular 3D prisms resembling 'coffin lids'."
  },
  {
    id: "q_5",
    question: "What is the primary chemical ingredient used to preserve glucose levels in grey-top blood collection tubes?",
    options: [
      "Sodium Citrate",
      "Sodium Fluoride with Potassium Oxalate",
      "Lithium Heparin",
      "Acid Citrate Dextrose"
    ],
    correctAnswerIndex: 1,
    explanation: "Sodium fluoride acts as an antiglycolytic agent by inhibiting the enzyme enolase, preventing blood cells from metabolizing glucose. Potassium oxalate acts as the anticoagulant by chelating calcium."
  }
];

export const DashboardPage: React.FC = () => {
  const {
    user,
    setUser,
    currentPage,
    setCurrentPage,
    setSelectedSubjectId,
    chapters,
    dailyTasks,
    toggleTaskComplete,
    deleteTask,
    addDailyTask,
    achievements,
    triggerNotification,
    addXp
  } = useApp();

  const [dashboardMode, setDashboardMode] = useState<'ai' | 'standard'>('ai');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState<'revision' | 'mcq' | 'lab' | 'reading'>('revision');

  // --- Real-time Exam Countdown Widget States ---
  const [countdownTime, setCountdownTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isOver: false
  });

  // Target exam date: July 24, 2026 at 10:00:00 AM (OSSSC Lab Tech Exam)
  const examTargetDate = new Date('2026-07-24T10:00:00').getTime();

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = examTargetDate - now;

      if (distance <= 0) {
        setCountdownTime({ days: 0, hours: 0, minutes: 0, seconds: 0, isOver: true });
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setCountdownTime({ days, hours, minutes, seconds, isOver: false });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [examTargetDate]);


  // --- Learning Streak Counter States ---
  const [hasClaimedStreak, setHasClaimedStreak] = useState<boolean>(() => {
    if (!user) return false;
    const claimedDate = localStorage.getItem(`dmlt_streak_claimed_v2_${user.id}`);
    return claimedDate === new Date().toDateString();
  });

  const handleClaimStreak = () => {
    if (!user) return;
    
    const todayStr = new Date().toDateString();
    localStorage.setItem(`dmlt_streak_claimed_v2_${user.id}`, todayStr);
    setHasClaimedStreak(true);
    
    // Increment streak days and add XP
    addXp(50);
    setUser({
      ...user,
      streakDays: user.streakDays + 1
    });
    
    triggerNotification('Streak Logged! 🔥', `Attendance marked. Active Streak: ${user.streakDays + 1} Days. +50 XP`);
  };


  // --- Visual Progress Tracker States ---
  const [progressChartMode, setProgressChartMode] = useState<'syllabus' | 'strengths'>('syllabus');

  // Compute dynamic completion rate per subject based on mockSubjects list
  const subjectProgressData = mockSubjects.map(sub => {
    const percent = Math.round((sub.completedChapters / sub.totalChapters) * 100) || 0;
    return {
      name: sub.code,
      fullName: sub.name,
      percentage: percent,
      completed: sub.completedChapters,
      total: sub.totalChapters,
      color: sub.colorTheme === 'rose' ? '#f43f5e' :
             sub.colorTheme === 'red' ? '#ef4444' :
             sub.colorTheme === 'blue' ? '#3b82f6' :
             sub.colorTheme === 'emerald' ? '#10b981' :
             sub.colorTheme === 'purple' ? '#a855f7' :
             sub.colorTheme === 'amber' ? '#f59e0b' :
             sub.colorTheme === 'cyan' ? '#06b6d4' : '#6366f1'
    };
  });

  // Strength profiles dataset for Radar visual chart
  const strengthProfileData = [
    { subject: 'Hematology', accuracy: 88, fullMark: 100 },
    { subject: 'Clin Pathology', accuracy: 82, fullMark: 100 },
    { subject: 'Microbiology', accuracy: 65, fullMark: 100 },
    { subject: 'Serology', accuracy: 78, fullMark: 100 },
    { subject: 'Histopath', accuracy: 70, fullMark: 100 },
    { subject: 'Biochemistry', accuracy: 55, fullMark: 100 },
  ];


  // --- Daily Quiz States ---
  const [currentQuizIndex, setCurrentQuizIndex] = useState<number>(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [isQuizSubmitted, setIsQuizSubmitted] = useState<boolean>(false);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean | null>(null);

  const activeQuestion = dailyQuizQuestions[currentQuizIndex];

  const handleQuizAnswerSelect = (optionIdx: number) => {
    if (isQuizSubmitted) return;
    setSelectedOptionIndex(optionIdx);
  };

  const handleQuizSubmit = () => {
    if (selectedOptionIndex === null || isQuizSubmitted) return;
    
    const correct = selectedOptionIndex === activeQuestion.correctAnswerIndex;
    setIsQuizSubmitted(true);
    setIsAnswerCorrect(correct);
    
    if (correct) {
      addXp(60);
      triggerNotification('Correct Answer! 🌟', 'Excellent clinical logic applied. +60 XP');
    } else {
      triggerNotification('Incorrect Answer', 'Review the physiological rationale below.');
    }
  };

  const handleDrawNewQuizQuestion = () => {
    // Pick a different question randomly
    let nextIdx = currentQuizIndex;
    if (dailyQuizQuestions.length > 1) {
      while (nextIdx === currentQuizIndex) {
        nextIdx = Math.floor(Math.random() * dailyQuizQuestions.length);
      }
    }
    setCurrentQuizIndex(nextIdx);
    setSelectedOptionIndex(null);
    setIsQuizSubmitted(false);
    setIsAnswerCorrect(null);
    triggerNotification('New Board Quiz ⚡', 'Clinical teaser drawn. Study the parameters!');
  };


  // --- Quote Deck States ---
  const motivationalQuotes = [
    { text: "The blood cells you analyze today hold the diagnostic keys of tomorrow's healing.", author: "SCB Hematology Lab" },
    { text: "Accuracy in clinical pathology is not an option—it is the lifeline of a waiting patient.", author: "OMLTC Board" },
    { text: "Every culture plate inoculated with precision brings us closer to defeating pathogens.", author: "AIIMS Microbiology Dept" }
  ];

  const [quoteIdx, setQuoteIdx] = useState(0);

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    addDailyTask(newTaskTitle, newTaskCategory);
    setNewTaskTitle('');
  };

  const handleNextQuote = () => {
    setQuoteIdx((prev) => (prev + 1) % motivationalQuotes.length);
  };

  if (!user || currentPage !== 'dashboard') return null;

  // Calculate stats based on real chapters state
  const completedChaptersCount = chapters.filter((c) => c.isCompleted).length;
  const totalChaptersCount = chapters.length;
  const progressPercentage = Math.round((completedChaptersCount / totalChaptersCount) * 100) || 0;

  // Study goal math
  const studyGoalProgress = Math.min(100, Math.round((user.studyTimeMinutes / user.studyGoalMinutes) * 100));

  if (dashboardMode === 'ai') {
    return (
      <div className="space-y-8 pb-24">
        {/* 📊 / ✨ Dashboard Mode Switcher */}
        <div className="flex justify-end items-center mb-2">
          <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => {
                setDashboardMode('ai');
                triggerNotification('AI Personalized Mode ✨', 'Loaded India\'s best GenAI board preparation platform.');
              }}
              className="px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all bg-blue-600 text-white shadow-sm font-bold"
            >
              <Sparkles size={13} />
              <span>AI Learning Coach Hub</span>
            </button>
            <button
              onClick={() => {
                setDashboardMode('standard');
                triggerNotification('Standard Analytics 📊', 'Loaded board countdown timers & custom checklist.');
              }}
              className="px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white font-bold"
            >
              <BarChart2 size={13} />
              <span>Standard Analytics & Tasks</span>
            </button>
          </div>
        </div>

        <AiPersonalLearningHub />
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-24">
      {/* 📊 / ✨ Dashboard Mode Switcher */}
      <div className="flex justify-end items-center mb-2">
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => {
              setDashboardMode('ai');
              triggerNotification('AI Personalized Mode ✨', 'Loaded India\'s best GenAI board preparation platform.');
            }}
            className="px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white font-bold"
          >
            <Sparkles size={13} />
            <span>AI Learning Coach Hub</span>
          </button>
          <button
            onClick={() => {
              setDashboardMode('standard');
              triggerNotification('Standard Analytics 📊', 'Loaded board countdown timers & custom checklist.');
            }}
            className="px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all bg-blue-600 text-white shadow-sm font-bold"
          >
            <BarChart2 size={13} />
            <span>Standard Analytics & Tasks</span>
          </button>
        </div>
      </div>
      
      {/* ============================================== */}
      {/* 1. GREETING HERO CARD */}
      {/* ============================================== */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-sky-600 to-emerald-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-blue-500/10 border border-blue-400/20">
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 bg-white/20 rounded-lg text-xs font-bold uppercase tracking-wider">
              {user.currentYear === 'first_year' ? '1st Year Student' : '2nd Year Student'}
            </span>
            <span className="text-xs font-medium text-emerald-100 flex items-center gap-1">
              <CheckCircle2 size={12} className="fill-emerald-400 text-emerald-100" />
              Progress Synced (Offline Cache Active)
            </span>
          </div>

          <div className="space-y-1">
            <h2 className="font-display text-2xl sm:text-3.5xl font-extrabold tracking-tight">
              Namaskar, {user.name}! 🩸
            </h2>
            <p className="text-sm text-blue-50">
              Enrolled at <span className="font-semibold">{user.collegeName}</span>. Ready to master Clinical Hematology smears today?
            </p>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => {
                setCurrentPage('subjects');
                triggerNotification('Opening Syllabus 📚', 'Loading first & second year subject files.');
              }}
              className="px-4 py-2.5 bg-white text-blue-600 font-bold rounded-xl text-xs hover:bg-blue-50 transition shadow-md shadow-black/5"
            >
              Resume Study Track
            </button>
            <button
              onClick={() => setCurrentPage('mcq_practice')}
              className="px-4 py-2.5 bg-blue-700/50 text-white font-bold rounded-xl text-xs border border-blue-400/30 hover:bg-blue-700 transition"
            >
              Start Practice Quiz
            </button>
          </div>
        </div>
      </div>

      {/* ============================================== */}
      {/* 2. REAL-TIME EXAM COUNTDOWN WIDGET (NEW) */}
      {/* ============================================== */}
      <div id="exam-countdown" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm overflow-hidden relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-2xl pointer-events-none" />
        <div className="flex flex-col lg:flex-row gap-6 justify-between items-start lg:items-center">
          
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-100 dark:border-rose-900/40 rounded text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 animate-pulse">
                <Calendar size={11} />
                Nearest Board Exam
              </span>
              <span className="text-slate-400 text-xs font-semibold">| OSSSC Recruitment Drive</span>
            </div>
            <h3 className="font-display text-lg font-extrabold text-slate-800 dark:text-white flex items-center gap-1.5">
              OSSSC Lab Technician Recruitment Exam 2026
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xl">
              High-priority state competitive exam. Syllabus focus indexes count 30% for Clinical Hematology/Blood Banking & 20% for Pathology.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center w-full lg:w-auto">
            {/* Live Timer digits */}
            <div className="bg-slate-50 dark:bg-slate-950 rounded-2xl px-5 py-3 border border-slate-150 dark:border-slate-800/80 flex justify-center items-center gap-4 text-center">
              <div>
                <span className="block text-2xl font-extrabold font-mono text-slate-800 dark:text-white leading-none">
                  {String(countdownTime.days).padStart(2, '0')}
                </span>
                <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Days</span>
              </div>
              <span className="text-slate-300 font-bold">:</span>
              <div>
                <span className="block text-2xl font-extrabold font-mono text-slate-800 dark:text-white leading-none">
                  {String(countdownTime.hours).padStart(2, '0')}
                </span>
                <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Hrs</span>
              </div>
              <span className="text-slate-300 font-bold">:</span>
              <div>
                <span className="block text-2xl font-extrabold font-mono text-slate-800 dark:text-white leading-none">
                  {String(countdownTime.minutes).padStart(2, '0')}
                </span>
                <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Mins</span>
              </div>
              <span className="text-slate-300 font-bold">:</span>
              <div>
                <span className="block text-2xl font-extrabold font-mono text-rose-500 leading-none">
                  {String(countdownTime.seconds).padStart(2, '0')}
                </span>
                <span className="text-[9px] uppercase font-bold text-rose-400 tracking-wider">Secs</span>
              </div>
            </div>

            <button
              onClick={() => {
                setCurrentPage('govt_exam_prep');
                triggerNotification('Opening OSSSC Center 🎯', 'Loading government recruitment preparation portal.');
              }}
              className="px-4 py-3 bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-sm"
            >
              Start Prep Mode
              <ArrowUpRight size={13} />
            </button>
          </div>

        </div>
      </div>

      {/* ============================================== */}
      {/* 3. CORE STATS OVERVIEW GRID */}
      {/* ============================================== */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Study Goal progress */}
        <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Study Time</span>
            <div className="p-2 bg-blue-50 dark:bg-blue-950/40 text-blue-500 rounded-xl">
              <Clock size={16} />
            </div>
          </div>
          <div className="mt-4 space-y-1">
            <span className="text-2xl font-extrabold text-slate-800 dark:text-white">
              {user.studyTimeMinutes} <span className="text-xs font-medium text-slate-400">/ {user.studyGoalMinutes}m</span>
            </span>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div style={{ width: `${studyGoalProgress}%` }} className="bg-blue-500 h-full rounded-full transition-all duration-500" />
            </div>
            <span className="text-[10px] text-slate-400 block">{studyGoalProgress}% of Daily Goal completed</span>
          </div>
        </div>

        {/* Chapters Completed */}
        <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Chapters Mastery</span>
            <div className="p-2 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 rounded-xl">
              <BookOpen size={16} />
            </div>
          </div>
          <div className="mt-4 space-y-1">
            <span className="text-2xl font-extrabold text-slate-800 dark:text-white">
              {completedChaptersCount} <span className="text-xs font-medium text-slate-400">/ {totalChaptersCount} units</span>
            </span>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div style={{ width: `${progressPercentage}%` }} className="bg-emerald-500 h-full rounded-full transition-all duration-500" />
            </div>
            <span className="text-[10px] text-slate-400 block">{progressPercentage}% Course syllabus completed</span>
          </div>
        </div>

        {/* Streak Days */}
        <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-amber-500/5 rounded-full blur-xl group-hover:scale-150 transition-all pointer-events-none" />
          <div className="flex justify-between items-start">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Daily Streak</span>
            <div className="p-2 bg-amber-50 dark:bg-amber-950/40 text-amber-500 rounded-xl">
              <Flame size={16} />
            </div>
          </div>
          <div className="mt-4 space-y-1">
            <span className="text-2xl font-extrabold text-slate-800 dark:text-white flex items-baseline gap-1">
              {user.streakDays} <span className="text-xs font-medium text-slate-400">Days</span>
            </span>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping" />
              <span className="text-[10px] text-amber-600 dark:text-amber-400 font-bold">
                {hasClaimedStreak ? 'Attendance secured today' : 'Log activity to preserve!'}
              </span>
            </div>
          </div>
        </div>

        {/* Score XP */}
        <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Total Score XP</span>
            <div className="p-2 bg-purple-50 dark:bg-purple-950/40 text-purple-500 rounded-xl">
              <Award size={16} />
            </div>
          </div>
          <div className="mt-4 space-y-1">
            <span className="text-2xl font-extrabold text-slate-800 dark:text-white">
              {user.totalXp} <span className="text-xs font-medium text-slate-400">XP</span>
            </span>
            <span className="text-[10px] text-slate-400 block">Rank #3 in SCB Medical College</span>
          </div>
        </div>
      </div>

      {/* ============================================== */}
      {/* 4. INTERACTIVE STREAK CONSISTENCY HUB & VISUAL CHOP (NEW SECTIONS) */}
      {/* ============================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Learning Streak Consistency Hub Panel */}
        <div id="streak-hub" className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-5 shadow-sm">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[9px] font-mono tracking-widest uppercase text-amber-500 font-bold flex items-center gap-1">
                <Flame size={12} className="animate-bounce" />
                Consistency Hub
              </span>
              <h3 className="font-display text-base font-extrabold text-slate-800 dark:text-white">
                Daily Study Persistence Center
              </h3>
            </div>
            <div className="bg-amber-55 bg-amber-50 dark:bg-amber-950/40 px-3 py-1 rounded-xl text-amber-600 dark:text-amber-400 text-xs font-bold flex items-center gap-1 border border-amber-100 dark:border-amber-900/30">
              <Zap size={13} />
              <span>{user.streakDays} Days</span>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Consistently analyzing hematological parameters and clinical indices builds vital clinical instincts. Mark today's attendance below!
          </p>

          {/* Interactive Weekly Attendance Calendar Tracker */}
          <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800/80 space-y-4">
            <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 dark:border-slate-800/60 pb-2">
              <span>Weekly Attendance Log</span>
              <span className="text-amber-500 text-[9px] font-mono font-bold lowercase">consecutive study cycle</span>
            </div>
            
            <div className="grid grid-cols-7 gap-2">
              {[
                { day: 'Mon', active: true },
                { day: 'Tue', active: true },
                { day: 'Wed', active: true },
                { day: 'Thu', active: true },
                { day: 'Fri', active: true },
                { day: 'Sat', active: hasClaimedStreak },
                { day: 'Sun', active: false }
              ].map((d, idx) => (
                <div key={idx} className="flex flex-col items-center gap-1.5">
                  <span className="text-[10px] font-bold text-slate-400">{d.day}</span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    d.active 
                      ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20' 
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600'
                  }`}>
                    {d.active ? <Flame size={14} className="fill-amber-100" /> : <Check size={14} className="opacity-40" />}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Claim Action Row */}
          <div className="pt-2 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="text-xs">
              <span className="text-slate-500 dark:text-slate-400 block font-medium">Next Milestone Reward:</span>
              <span className="font-extrabold text-slate-700 dark:text-slate-300">Unstoppable Scholar (15 Days)</span>
            </div>

            <button
              onClick={handleClaimStreak}
              disabled={hasClaimedStreak}
              className={`w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm ${
                hasClaimedStreak
                  ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/40 cursor-not-allowed'
                  : 'bg-amber-500 hover:bg-amber-600 text-white hover:scale-[1.02] active:scale-[0.98]'
              }`}
            >
              {hasClaimedStreak ? (
                <>
                  <CheckCircle2 size={13} className="fill-emerald-500 text-white dark:text-emerald-950" />
                  Attendance Logged Today
                </>
              ) : (
                <>
                  <Flame size={13} />
                  Claim Daily Streak Bonus 🔥
                </>
              )}
            </button>
          </div>
        </div>

        {/* Visual Progress Tracker Recharts Panel */}
        <div id="progress-chart" className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-center">
            <div className="space-y-0.5">
              <span className="text-[9px] font-mono tracking-widest uppercase text-blue-500 font-bold flex items-center gap-1">
                <BarChart2 size={12} />
                Syllabus Analytics
              </span>
              <h3 className="font-display text-base font-extrabold text-slate-800 dark:text-white">
                Academic Progress Tracker
              </h3>
            </div>

            {/* Chart Mode Toggle Button */}
            <div className="flex bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-800 p-0.5 rounded-lg text-[10px] font-bold">
              <button
                onClick={() => setProgressChartMode('syllabus')}
                className={`px-2.5 py-1 rounded transition-all ${
                  progressChartMode === 'syllabus'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Syllabus
              </button>
              <button
                onClick={() => setProgressChartMode('strengths')}
                className={`px-2.5 py-1 rounded transition-all ${
                  progressChartMode === 'strengths'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Accuracy
              </button>
            </div>
          </div>

          {/* Visualizing Module Completion via Recharts */}
          <div className="h-48 w-full mt-2 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              {progressChartMode === 'syllabus' ? (
                <BarChart
                  data={subjectProgressData}
                  margin={{ top: 5, right: 5, left: -25, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#94a3b8', fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                    domain={[0, 100]}
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-slate-900 text-white p-3 rounded-xl shadow-xl text-xs border border-slate-800 space-y-1 max-w-[200px]">
                            <p className="font-bold border-b border-white/10 pb-1 mb-1">{data.fullName}</p>
                            <p className="text-[11px] text-slate-300">Completion: <span className="font-bold text-blue-400">{data.percentage}%</span></p>
                            <p className="text-[10px] text-slate-400">Chapters: {data.completed} / {data.total}</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="percentage" radius={[4, 4, 0, 0]} barSize={22}>
                    {subjectProgressData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              ) : (
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={strengthProfileData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 9, fontWeight: 'bold' }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 8 }} />
                  <Radar
                    name="Accuracy %"
                    dataKey="accuracy"
                    stroke="#2563eb"
                    fill="#3b82f6"
                    fillOpacity={0.25}
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-slate-900 text-white px-3 py-2 rounded-lg text-[11px] font-bold">
                            Diagnostic MCQ Accuracy: <span className="text-blue-400">{payload[0].value}%</span>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                </RadarChart>
              )}
            </ResponsiveContainer>
          </div>

          <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold border-t border-slate-100 dark:border-slate-800/80 pt-2">
            <span>Overall Completed Units: {completedChaptersCount} Units</span>
            <span className="text-emerald-500">Goal: 100% Core Mastery</span>
          </div>
        </div>

      </div>

      {/* ============================================== */}
      {/* 5. TODAY'S STUDY TARGETS & HIGH-YIELD DAILY QUIZ (MIDDLE DETAILED GRID) */}
      {/* ============================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Today's Tasks & Motivations */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Today's Goal Checklist */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4 shadow-sm">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-display text-base font-bold text-slate-800 dark:text-white">Today's Study Targets</h3>
                <p className="text-[10px] text-slate-400">Complete daily tasks to unlock additional +30 XP rewards.</p>
              </div>
              <span className="text-xs font-bold text-blue-500">
                {dailyTasks.filter(t => t.isCompleted).length} / {dailyTasks.length} Done
              </span>
            </div>

            {/* Quick Task Add Form */}
            <form onSubmit={handleAddTask} className="flex gap-2">
              <input
                type="text"
                required
                placeholder="Add focus task e.g. Revise Widal Test..."
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                className="flex-1 px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <select
                value={newTaskCategory}
                onChange={(e) => setNewTaskCategory(e.target.value as any)}
                className="px-2 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-600 dark:text-slate-300 focus:outline-none"
              >
                <option value="revision">Revision</option>
                <option value="mcq">MCQ</option>
                <option value="lab">Lab</option>
                <option value="reading">Read</option>
              </select>
              <button
                type="submit"
                className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition flex items-center justify-center"
              >
                <Plus size={16} />
              </button>
            </form>

            {/* Tasks Ledger */}
            <div className="space-y-2 max-h-[200px] overflow-y-auto pr-1">
              {dailyTasks.length > 0 ? (
                dailyTasks.map((task) => (
                  <div
                    key={task.id}
                    className="p-3 bg-slate-50 dark:bg-slate-950/30 rounded-xl flex items-center justify-between border border-slate-100/50 dark:border-slate-800/40 text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => toggleTaskComplete(task.id)}
                        className={`w-4 h-4 rounded-md border flex items-center justify-center transition-all ${
                          task.isCompleted
                            ? 'bg-blue-500 border-blue-500 text-white'
                            : 'border-slate-300 dark:border-slate-600 hover:border-blue-500'
                        }`}
                      >
                        {task.isCompleted && <span className="text-[8px]">✔</span>}
                      </button>
                      <span className={`font-medium ${task.isCompleted ? 'line-through text-slate-400' : 'text-slate-700 dark:text-slate-300'}`}>
                        {task.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-400">
                        {task.category}
                      </span>
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="p-1 text-slate-400 hover:text-red-500 transition"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center text-xs text-slate-400">
                  No targets scheduled for today. Add one above!
                </div>
              )}
            </div>
          </div>

          {/* Motivational Interactive Deck */}
          <div className="bg-slate-900 text-white p-6 rounded-2xl relative overflow-hidden border border-slate-800 shadow-lg">
            <div className="absolute top-3 right-3 text-emerald-500 opacity-20">
              <Sparkles size={48} />
            </div>
            <div className="space-y-3 relative z-10">
              <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest block">
                Daily Clinical Motivation
              </span>
              <p className="text-xs sm:text-sm font-medium italic leading-relaxed text-slate-200">
                "{motivationalQuotes[quoteIdx].text}"
              </p>
              <div className="flex justify-between items-center pt-2">
                <span className="text-[10px] font-bold text-slate-400">
                  — {motivationalQuotes[quoteIdx].author}
                </span>
                <button
                  onClick={handleNextQuote}
                  className="text-[10px] font-bold text-blue-400 hover:underline flex items-center gap-1"
                >
                  Next Quote <ChevronRight size={12} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: HIGH-YIELD DAILY BOARD QUIZ FEATURE (NEW) */}
        <div className="lg:col-span-5 space-y-6">
          <div id="daily-quiz" className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-xl pointer-events-none" />
            
            <div className="flex justify-between items-start">
              <div className="space-y-0.5">
                <span className="text-[9px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest flex items-center gap-1">
                  <BookOpenCheck size={12} />
                  DMLT Board Quiz
                </span>
                <h3 className="font-display text-base font-bold text-slate-800 dark:text-white">Daily Board Quiz</h3>
              </div>
              <button
                onClick={handleDrawNewQuizQuestion}
                className="p-1.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 rounded-lg transition"
                title="Draw a new board level teaser question"
              >
                <RefreshCw size={13} className="animate-spin-slow" />
              </button>
            </div>

            <div className="space-y-3 pt-1">
              {/* Question card header */}
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-mono px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded font-bold uppercase">
                  {activeQuestion.category}
                </span>
                <span className="text-[9px] font-mono font-bold text-emerald-500">+60 XP Reward</span>
              </div>

              {/* Question text */}
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
                {activeQuestion.question}
              </p>

              {/* Multiple choice options */}
              <div className="space-y-2 pt-2">
                {activeQuestion.options.map((opt, idx) => {
                  let buttonStyle = "bg-slate-50 hover:bg-slate-100 dark:bg-slate-950/40 dark:hover:bg-slate-800 border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300";
                  
                  if (selectedOptionIndex === idx) {
                    buttonStyle = "bg-blue-50 dark:bg-blue-950/30 border-blue-400 dark:border-blue-900 text-blue-600 dark:text-blue-400 font-bold";
                  }

                  if (isQuizSubmitted) {
                    if (idx === activeQuestion.correctAnswerIndex) {
                      buttonStyle = "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-400 dark:border-emerald-900 text-emerald-700 dark:text-emerald-400 font-bold";
                    } else if (selectedOptionIndex === idx) {
                      buttonStyle = "bg-red-50 dark:bg-red-950/30 border-red-400 dark:border-red-900 text-red-600 dark:text-rose-400 font-bold";
                    } else {
                      buttonStyle = "opacity-60 bg-slate-50 dark:bg-slate-950/20 border-slate-100 dark:border-slate-800 text-slate-400 dark:text-slate-600";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleQuizAnswerSelect(idx)}
                      disabled={isQuizSubmitted}
                      className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-start gap-2.5 ${buttonStyle}`}
                    >
                      <span className="w-5 h-5 rounded-full bg-slate-200/50 dark:bg-slate-800/80 flex items-center justify-center text-[10px] font-bold text-slate-500 shrink-0">
                        {['A', 'B', 'C', 'D'][idx]}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {/* Quiz Submit Actions & Feedback */}
              <AnimatePresence mode="wait">
                {!isQuizSubmitted ? (
                  <button
                    onClick={handleQuizSubmit}
                    disabled={selectedOptionIndex === null}
                    className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                      selectedOptionIndex === null
                        ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                        : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/10 hover:scale-[1.01] active:scale-[0.99]'
                    }`}
                  >
                    Submit Answer
                  </button>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl space-y-2 border text-xs"
                    style={{
                      backgroundColor: isAnswerCorrect ? 'rgba(16, 185, 129, 0.05)' : 'rgba(239, 68, 68, 0.05)',
                      borderColor: isAnswerCorrect ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                    }}
                  >
                    <div className="flex items-center gap-1.5 font-bold">
                      {isAnswerCorrect ? (
                        <>
                          <CheckCircle2 size={14} className="text-emerald-500 fill-emerald-50 dark:fill-slate-900" />
                          <span className="text-emerald-700 dark:text-emerald-400">Correct Response! (+60 XP)</span>
                        </>
                      ) : (
                        <>
                          <AlertCircle size={14} className="text-red-500" />
                          <span className="text-red-600 dark:text-red-400">Incorrect Response</span>
                        </>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                      {activeQuestion.explanation}
                    </p>
                    <button
                      onClick={handleDrawNewQuizQuestion}
                      className="mt-2 text-[10px] font-bold text-blue-500 hover:underline flex items-center gap-0.5"
                    >
                      Try Another Question <ChevronRight size={10} />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Subject diagnostic triage and earned badges widgets */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4 shadow-sm">
            <div>
              <h3 className="font-display text-base font-bold text-slate-800 dark:text-white">Subject Diagnostic Triage</h3>
              <p className="text-[10px] text-slate-400">Analysis of your academic strengths and recommended study focuses.</p>
            </div>

            {/* Strong subjects ledger */}
            <div className="space-y-2">
              <span className="text-[9px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block">
                Strong Pillars (&gt;80% MCQ accuracy)
              </span>
              <div className="flex flex-wrap gap-1.5">
                {user.strongSubjects.map((sub, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 text-xs rounded-xl font-semibold border border-emerald-100 dark:border-emerald-900/30"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            </div>

            {/* Weak subjects ledger */}
            <div className="space-y-2 pt-2">
              <span className="text-[9px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest block">
                Requires Diagnostic Revision
              </span>
              <div className="space-y-1.5">
                {user.weakSubjects.map((sub, i) => (
                  <div
                    key={i}
                    className="p-2.5 bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100/50 dark:border-amber-900/20 rounded-xl flex justify-between items-center text-xs"
                  >
                    <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-400 font-medium">
                      <AlertCircle size={12} />
                      <span>{sub}</span>
                    </div>
                    <button
                      onClick={() => {
                        setCurrentPage('subjects');
                        triggerNotification('Opening revision files 🔖', `Opening syllabus files matching: ${sub}`);
                      }}
                      className="text-[10px] font-bold text-blue-500 hover:underline flex items-center gap-1"
                    >
                      Study <TrendingUp size={10} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* ============================================== */}
      {/* 6. UPCOMING TIMELINES SECTION */}
      {/* ============================================== */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 space-y-4 shadow-sm">
        <div>
          <h3 className="font-display text-base font-bold text-slate-800 dark:text-white">Odisha DMLT Academic Board Timeline</h3>
          <p className="text-[10px] text-slate-400">Stay aligned with upcoming clinical boards and state technician competitive announcements.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              title: 'OSSSC Lab Technician Recruitment Exam',
              date: 'July 24, 2026',
              type: 'State Competitive',
              desc: 'Syllabus covering Clinical Bacteriology culture media & Hematological cell counts.',
              badge: '800+ Vacancies',
              badgeColor: 'bg-red-50 text-red-600 border border-red-100 dark:bg-red-950/20 dark:border-red-900/40'
            },
            {
              title: 'First Year Semester Theory Mock',
              date: 'August 04, 2026',
              type: 'Internal Mock',
              desc: 'Grand curriculum review including blood cell morphology calculations & staining.',
              badge: '100 MCQs',
              badgeColor: 'bg-blue-50 text-blue-600 border border-blue-100 dark:bg-blue-950/20 dark:border-blue-900/40'
            },
            {
              title: 'Second Year Histology Block Sectioning Practical',
              date: 'August 12, 2026',
              type: 'Practical Board',
              desc: 'Live evaluation of microtomy section slicing & paraffin wax block mount setups.',
              badge: 'SCB Campus',
              badgeColor: 'bg-emerald-50 text-emerald-600 border border-emerald-100 dark:bg-emerald-950/20 dark:border-emerald-900/40'
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-4 bg-slate-50 dark:bg-slate-950/30 rounded-xl border border-slate-100 dark:border-slate-800 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-1.5">
                <div className="flex justify-between items-start gap-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{item.type}</span>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase ${item.badgeColor}`}>{item.badge}</span>
                </div>
                <h4 className="font-display text-xs font-bold text-slate-800 dark:text-white line-clamp-2">{item.title}</h4>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">{item.desc}</p>
              </div>
              <div className="flex justify-between items-center text-[10px] font-bold text-slate-700 dark:text-slate-300">
                <span>Date: {item.date}</span>
                <button
                  onClick={() => setCurrentPage('govt_exam_prep')}
                  className="text-blue-500 hover:underline flex items-center gap-0.5"
                >
                  Details <ArrowUpRight size={10} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
