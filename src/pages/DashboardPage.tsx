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
    addXp,
    mcqs
  } = useApp();

  const [dashboardMode, setDashboardMode] = useState<'ai' | 'standard'>('standard');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState<'revision' | 'mcq' | 'lab' | 'reading'>('revision');

  // --- Dynamic Upcoming Exams States ---
  const [customExams, setCustomExams] = useState<Array<{ id: string; title: string; date: string }>>(() => {
    const saved = localStorage.getItem('dmlt_upcoming_exams');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // Fallback to default
      }
    }
    return [
      { id: 'exam_1', title: 'OSSSC Lab Technician Recruitment Exam', date: '2026-07-24' },
      { id: 'exam_2', title: 'SCB Biochemistry Annual Board Exam', date: '2026-08-04' },
      { id: 'exam_3', title: 'Second Year Histology Practical Board', date: '2026-08-12' },
    ];
  });

  const [newExamTitle, setNewExamTitle] = useState('');
  const [newExamDate, setNewExamDate] = useState('');

  useEffect(() => {
    localStorage.setItem('dmlt_upcoming_exams', JSON.stringify(customExams));
  }, [customExams]);

  const handleAddExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExamTitle.trim() || !newExamDate) return;
    const newExam = {
      id: `exam_${Date.now()}`,
      title: newExamTitle.trim(),
      date: newExamDate
    };
    setCustomExams([...customExams, newExam]);
    setNewExamTitle('');
    setNewExamDate('');
    if (triggerNotification) {
      triggerNotification('Exam Date Saved 📅', `Scheduled countdown for ${newExam.title}`);
    }
  };

  const handleDeleteExam = (id: string) => {
    const deleted = customExams.find(ex => ex.id === id);
    setCustomExams(customExams.filter(ex => ex.id !== id));
    if (deleted && triggerNotification) {
      triggerNotification('Exam Removed 🗑️', `Removed countdown for ${deleted.title}`);
    }
  };

  // Helper to find the closest future exam with timestamp
  const getNextExam = () => {
    const now = Date.now();
    const futureExams = customExams
      .map(exam => ({
        ...exam,
        timestamp: new Date(`${exam.date}T10:00:00`).getTime() // assume 10:00 AM
      }))
      .filter(exam => exam.timestamp > now)
      .sort((a, b) => a.timestamp - b.timestamp);
    
    return futureExams[0] || null;
  };

  // --- Real-time Dynamic Exam Countdown Widget States ---
  const [countdownTime, setCountdownTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isOver: false
  });

  const nextExam = getNextExam();
  const examTargetDate = nextExam ? nextExam.timestamp : new Date('2026-07-24T10:00:00').getTime();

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

  // Dynamic leaderboard generator based on user study points
  const getTopScholars = () => {
    const baseScholars = [
      { name: 'Rajesh Mohapatra', college: 'SCB Medical College, Cuttack', points: 210, avatar: '👨‍🔬', isSelf: false },
      { name: 'Subhashree Nayak', college: 'MKCG Medical College, Berhampur', points: 185, avatar: '👩‍🔬', isSelf: false },
      { name: 'Amit Patnaik', college: 'VIMSAR, Burla', points: 95, avatar: '🔬', isSelf: false },
      { name: 'Priyadarshini Das', college: 'FM Medical College, Balasore', points: 80, avatar: '🧬', isSelf: false },
    ];
    
    if (user) {
      baseScholars.push({
        name: user.name || 'Pitendra Kumar',
        college: user.collegeName || 'SCB Medical College, Cuttack',
        points: user.studyPoints || 0,
        isSelf: true,
        avatar: '🩸'
      } as any);
    }
    
    return baseScholars.sort((a, b) => b.points - a.points).slice(0, 5);
  };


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


  // --- Daily 5-MCQ DMLT Quiz States ---
  const [quizQuestions, setQuizQuestions] = useState<any[]>([]);
  const [quizCurrentIdx, setQuizCurrentIdx] = useState<number>(0);
  const [quizSelectedOption, setQuizSelectedOption] = useState<number | null>(null);
  const [quizIsSubmitted, setQuizIsSubmitted] = useState<boolean>(false);
  const [quizIsFinished, setQuizIsFinished] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizStarted, setQuizStarted] = useState<boolean>(false);

  // Initialize quiz questions with 5 high-yield MCQs
  useEffect(() => {
    if (quizQuestions.length === 0) {
      const sourceQuestions = (mcqs && mcqs.length >= 5) ? mcqs : dailyQuizQuestions;
      const shuffled = [...sourceQuestions].sort(() => 0.5 - Math.random());
      setQuizQuestions(shuffled.slice(0, 5));
    }
  }, [mcqs]);

  const handleStartDailyQuiz = () => {
    const sourceQuestions = (mcqs && mcqs.length >= 5) ? mcqs : dailyQuizQuestions;
    const shuffled = [...sourceQuestions].sort(() => 0.5 - Math.random());
    setQuizQuestions(shuffled.slice(0, 5));
    setQuizCurrentIdx(0);
    setQuizSelectedOption(null);
    setQuizIsSubmitted(false);
    setQuizIsFinished(false);
    setQuizScore(0);
    setQuizStarted(true);
    triggerNotification('Daily Quiz Started! ⚡', 'Answer all 5 questions to receive study points & XP rewards.');
  };

  const handleQuizAnswerSelect = (optionIdx: number) => {
    if (quizIsSubmitted) return;
    setQuizSelectedOption(optionIdx);
  };

  const handleQuizSubmit = () => {
    if (quizSelectedOption === null || quizIsSubmitted) return;
    
    const currentQ = quizQuestions[quizCurrentIdx];
    const isCorrect = quizSelectedOption === currentQ.correctAnswerIndex;
    
    setQuizIsSubmitted(true);
    if (isCorrect) {
      setQuizScore(prev => prev + 1);
      triggerNotification('Correct! 🌟', 'Great diagnostic understanding.');
    } else {
      triggerNotification('Incorrect ❌', 'Review the physiological explanation.');
    }
  };

  const handleQuizNext = () => {
    if (quizCurrentIdx < 4) {
      setQuizCurrentIdx(prev => prev + 1);
      setQuizSelectedOption(null);
      setQuizIsSubmitted(false);
    } else {
      setQuizIsFinished(true);
      const pointsReward = quizScore * 10; // 10 Study Points per correct answer
      const xpReward = quizScore * 20; // 20 XP per correct answer
      
      addXp(xpReward);
      if (user) {
        setUser({
          ...user,
          studyPoints: (user.studyPoints || 0) + pointsReward
        });
      }
      triggerNotification('Daily Quiz Completed! 🎉', `You scored ${quizScore}/5! Earned +${pointsReward} Study Points & +${xpReward} XP!`);
    }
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
                {nextExam ? 'Nearest Board Exam' : 'No Active Exam'}
              </span>
              <span className="text-slate-400 text-xs font-semibold">| Personal Study Tracker</span>
            </div>
            <h3 className="font-display text-lg font-extrabold text-slate-800 dark:text-white flex items-center gap-1.5">
              {nextExam ? nextExam.title : 'All Board Exams Completed'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xl">
              {nextExam 
                ? `You have a scheduled assessment on ${new Date(`${nextExam.date}T10:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}. Stay prepared and complete daily targets!` 
                : 'Plan your board goals or internal collegiate term schedules using the interactive Upcoming Exams planner at the bottom of the dashboard.'}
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
            
            <div className="flex justify-between items-start pb-2 border-b border-slate-50 dark:border-slate-800/60">
              <div className="space-y-0.5">
                <span className="text-[9px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest flex items-center gap-1">
                  <BookOpenCheck size={12} />
                  DMLT Board Quiz
                </span>
                <h3 className="font-display text-base font-bold text-slate-800 dark:text-white">Daily Board Quiz</h3>
              </div>
              
              {quizStarted && !quizIsFinished && (
                <span className="text-[10px] font-mono font-bold text-slate-400">
                  Question {quizCurrentIdx + 1} of 5
                </span>
              )}
            </div>

            {!quizStarted ? (
              /* Start Screen */
              <div className="py-6 text-center space-y-4">
                <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950/40 rounded-2xl flex items-center justify-center mx-auto text-blue-500">
                  <GraduationCap size={24} />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-xs text-slate-800 dark:text-white">Ready for today's Board Challenge?</h4>
                  <p className="text-[10px] text-slate-400 max-w-xs mx-auto leading-relaxed">
                    Test your medical laboratory science skills across Hematology, Microbiology, and Biochemistry with 5 high-yield MCQs.
                  </p>
                </div>
                
                <div className="flex justify-center gap-3 text-[9px] font-bold text-slate-400">
                  <span className="px-2 py-1 bg-slate-50 dark:bg-slate-800 rounded-md">⭐ +50 Study Points Potential</span>
                  <span className="px-2 py-1 bg-slate-50 dark:bg-slate-800 rounded-md">📚 Real Board Database</span>
                </div>

                <button
                  onClick={handleStartDailyQuiz}
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-500/10 hover:scale-[1.01] active:scale-[0.99] transition-all"
                >
                  Begin 5-Question Daily Quiz
                </button>
              </div>
            ) : quizIsFinished ? (
              /* Finished Screen */
              <div className="py-6 text-center space-y-4">
                <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl flex items-center justify-center mx-auto text-emerald-500">
                  <Award size={24} />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-xs text-slate-800 dark:text-white">Quiz Completed!</h4>
                  <p className="text-[10px] text-slate-400">
                    You answered <span className="font-extrabold text-emerald-500">{quizScore} out of 5</span> questions correctly today.
                  </p>
                </div>

                {/* Score visualization circle */}
                <div className="relative w-24 h-24 mx-auto flex items-center justify-center rounded-full border-4 border-emerald-500/20">
                  <div className="text-center">
                    <span className="font-display text-2xl font-extrabold text-slate-800 dark:text-white block leading-none">
                      {Math.round((quizScore / 5) * 100)}%
                    </span>
                    <span className="text-[8px] uppercase text-slate-400 font-bold tracking-wider">Accuracy</span>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-950/50 rounded-xl space-y-1 text-[10px] font-semibold text-slate-600 dark:text-slate-400">
                  <div className="flex justify-between">
                    <span>Study Points Earned:</span>
                    <span className="text-amber-500 font-bold">+{quizScore * 10} pts</span>
                  </div>
                  <div className="flex justify-between">
                    <span>XP Gained:</span>
                    <span className="text-blue-500 font-bold">+{quizScore * 20} XP</span>
                  </div>
                </div>

                <button
                  onClick={handleStartDailyQuiz}
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition-all"
                >
                  Take Another Challenge
                </button>
              </div>
            ) : (
              /* Active Question screen */
              <div className="space-y-3 pt-1">
                {quizQuestions[quizCurrentIdx] && (
                  <>
                    <div className="flex justify-between items-center text-[9px] font-mono">
                      <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded font-bold uppercase truncate max-w-[150px]">
                        {quizQuestions[quizCurrentIdx].category === 'academic' ? 'Academic Syllabus' : (quizQuestions[quizCurrentIdx].category || 'General DMLT')}
                      </span>
                      <span className="text-emerald-500 font-bold">+10 Study Points Reward</span>
                    </div>

                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 leading-relaxed min-h-[40px]">
                      {quizQuestions[quizCurrentIdx].question}
                    </p>

                    <div className="space-y-2 pt-1">
                      {quizQuestions[quizCurrentIdx].options.map((opt: string, idx: number) => {
                        let buttonStyle = "bg-slate-50 hover:bg-slate-100 dark:bg-slate-950/40 dark:hover:bg-slate-800 border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300";
                        
                        if (quizSelectedOption === idx) {
                          buttonStyle = "bg-blue-50 dark:bg-blue-950/30 border-blue-400 dark:border-blue-900 text-blue-600 dark:text-blue-400 font-bold";
                        }

                        if (quizIsSubmitted) {
                          if (idx === quizQuestions[quizCurrentIdx].correctAnswerIndex) {
                            buttonStyle = "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-400 dark:border-emerald-900 text-emerald-700 dark:text-emerald-400 font-bold";
                          } else if (quizSelectedOption === idx) {
                            buttonStyle = "bg-red-50 dark:bg-red-950/30 border-red-400 dark:border-red-900 text-red-600 dark:text-rose-400 font-bold";
                          } else {
                            buttonStyle = "opacity-60 bg-slate-50 dark:bg-slate-950/20 border-slate-100 dark:border-slate-800 text-slate-400 dark:text-slate-600";
                          }
                        }

                        return (
                          <button
                            key={idx}
                            onClick={() => handleQuizAnswerSelect(idx)}
                            disabled={quizIsSubmitted}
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

                    <AnimatePresence mode="wait">
                      {!quizIsSubmitted ? (
                        <button
                          onClick={handleQuizSubmit}
                          disabled={quizSelectedOption === null}
                          className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                            quizSelectedOption === null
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
                          className="p-4 bg-slate-50 dark:bg-slate-950/40 rounded-xl space-y-2 border border-slate-100 dark:border-slate-800/85 text-xs"
                        >
                          <div className="flex items-center gap-1.5 font-bold">
                            {quizSelectedOption === quizQuestions[quizCurrentIdx].correctAnswerIndex ? (
                              <>
                                <CheckCircle2 size={14} className="text-emerald-500 fill-emerald-50 dark:fill-slate-900" />
                                <span className="text-emerald-700 dark:text-emerald-400">Correct Response!</span>
                              </>
                            ) : (
                              <>
                                <AlertCircle size={14} className="text-red-500" />
                                <span className="text-red-600 dark:text-red-400">Incorrect Response</span>
                              </>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                            {quizQuestions[quizCurrentIdx].explanation}
                          </p>
                          <button
                            onClick={handleQuizNext}
                            className="w-full mt-2 py-2 bg-slate-900 hover:bg-slate-850 text-white rounded-lg font-bold flex items-center justify-center gap-1 text-[10px]"
                          >
                            {quizCurrentIdx < 4 ? 'Next Question' : 'Complete Quiz & View Score'}
                            <ChevronRight size={12} />
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                )}
              </div>
            )}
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
      {/* 6. COMPETITIVE EDGE & EXAMS MANAGEMENT GRID */}
      {/* ============================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Top Scholars Leaderboard (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-xl pointer-events-none" />
            
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-2">
                <div className="space-y-0.5">
                  <span className="text-[9px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest flex items-center gap-1">
                    <Award size={12} className="text-amber-500" />
                    Statewide Leaderboard
                  </span>
                  <h3 className="font-display text-sm sm:text-base font-extrabold text-slate-800 dark:text-white">DMLT Top Scholars</h3>
                </div>
                <span className="text-[9px] font-bold text-slate-400 bg-slate-50 dark:bg-slate-800/80 px-2.5 py-1 rounded-md">
                  Study Points
                </span>
              </div>
              
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Rankings of top medical laboratory technology students in Odisha. Complete focused study sessions with the <strong>Pomodoro Timer</strong> or answer daily quiz questions to earn points and claim your spot!
              </p>
              
              <div className="space-y-2.5 pt-1">
                {getTopScholars().map((scholar, idx) => {
                  const isUser = scholar.isSelf;
                  return (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl flex items-center justify-between border transition-all ${
                        isUser
                          ? 'bg-blue-50/70 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900 shadow-sm'
                          : 'bg-slate-50/50 dark:bg-slate-950/20 border-slate-100/50 dark:border-slate-800/50'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                          idx === 0 ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300' :
                          idx === 1 ? 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300' :
                          idx === 2 ? 'bg-amber-50 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400' :
                          'bg-slate-100 text-slate-500 dark:bg-slate-800/40 dark:text-slate-400'
                        }`}>
                          {idx + 1}
                        </div>
                        <div className="text-sm font-bold shrink-0">
                          {scholar.avatar}
                        </div>
                        <div className="min-w-0">
                          <h4 className={`text-xs font-bold truncate ${isUser ? 'text-blue-700 dark:text-blue-400' : 'text-slate-800 dark:text-slate-200'}`}>
                            {scholar.name} {isUser && <span className="text-[8px] font-mono font-bold bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-1 py-0.5 rounded ml-1">YOU</span>}
                          </h4>
                          <p className="text-[9px] text-slate-400 truncate">{scholar.college}</p>
                        </div>
                      </div>
                      
                      <div className="text-right shrink-0 pl-2">
                        <span className={`text-xs font-mono font-extrabold ${isUser ? 'text-blue-600 dark:text-blue-400' : 'text-slate-700 dark:text-slate-300'}`}>
                          {scholar.points} pts
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            <div className="pt-4 border-t border-slate-150 dark:border-slate-800/80 text-center">
              <button
                onClick={() => setCurrentPage('study_timer')}
                className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5"
              >
                <Clock size={13} />
                Launch Pomodoro to Earn Points 🍅
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Upcoming Exams Countdown & Planner (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-2">
                <div className="space-y-0.5">
                  <span className="text-[9px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest flex items-center gap-1">
                    <Calendar size={12} />
                    Exam Schedule Manager
                  </span>
                  <h3 className="font-display text-sm sm:text-base font-extrabold text-slate-800 dark:text-white font-display">Upcoming Assessment Planner</h3>
                </div>
              </div>

              {/* Add Custom Exam Form */}
              <form onSubmit={handleAddExam} className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-850 space-y-3">
                <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block uppercase tracking-wider">
                  Schedule New Assessment
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-slate-400 uppercase block">Exam Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., SCB Microbiology Term Test"
                      value={newExamTitle}
                      onChange={(e) => setNewExamTitle(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-slate-400 uppercase block">Exam Date</label>
                    <input
                      type="date"
                      required
                      value={newExamDate}
                      onChange={(e) => setNewExamDate(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Plus size={14} />
                  Add Assessment Countdown
                </button>
              </form>

              {/* Exams list */}
              <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                {customExams.length > 0 ? (
                  customExams.map((exam) => {
                    const isFuture = new Date(`${exam.date}T10:00:00`).getTime() > Date.now();
                    const examDateObj = new Date(`${exam.date}T10:00:00`);
                    return (
                      <div
                        key={exam.id}
                        className={`p-3 rounded-xl border flex items-center justify-between transition-all ${
                          isFuture 
                            ? 'bg-slate-50/70 dark:bg-slate-950/20 border-slate-150 dark:border-slate-800/80' 
                            : 'bg-slate-50/20 dark:bg-slate-950/5 border-slate-100 dark:border-slate-800/45 opacity-60'
                        }`}
                      >
                        <div className="space-y-1 min-w-0">
                          <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                            {exam.title}
                          </h4>
                          <div className="flex items-center gap-2 text-[10px] text-slate-400 font-medium">
                            <span>Date: {examDateObj.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                            <span>•</span>
                            <span className={isFuture ? 'text-emerald-500 font-bold' : 'text-slate-400'}>
                              {isFuture ? 'Upcoming' : 'Concluded'}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0 pl-2">
                          {isFuture && (
                            <span className="px-2 py-1 bg-rose-50 dark:bg-rose-950/20 text-rose-500 text-[9px] font-mono font-bold rounded-lg border border-rose-100 dark:border-rose-900/30">
                              {Math.ceil((new Date(`${exam.date}T10:00:00`).getTime() - Date.now()) / (1000 * 60 * 60 * 24))} Days Left
                            </span>
                          )}
                          <button
                            onClick={() => handleDeleteExam(exam.id)}
                            className="p-1.5 text-slate-400 hover:text-red-500 transition-colors"
                            title="Delete exam countdown"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="p-8 text-center text-xs text-slate-400">
                    No custom assessments configured. Schedule one above!
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
