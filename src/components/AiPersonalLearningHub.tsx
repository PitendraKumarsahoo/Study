/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import {
  Sparkles, MessageSquare, Clock, HelpCircle, Award, Flame, Zap, RefreshCw, Send,
  Bookmark, CheckCircle2, AlertCircle, Play, Volume2, User, Settings, FileText, Trash2,
  Plus, Edit2, Search, ArrowRight, Check, X, ShieldAlert, BadgeInfo, Highlighter, Download, Mic, BookOpen
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  LineChart, Line
} from 'recharts';

export const AiPersonalLearningHub: React.FC = () => {
  const {
    user,
    setUser,
    chapters,
    dailyTasks,
    toggleTaskComplete,
    addDailyTask,
    deleteTask,
    revisionReminders,
    addRevisionReminder,
    deleteRevisionReminder,
    triggerNotification,
    addXp
  } = useApp();

  const [activeTab, setActiveTab] = useState<'dashboard' | 'tutor' | 'planner' | 'quiz' | 'voice' | 'notes' | 'admin'>('dashboard');

  // ==========================================
  // STATE DEFINITIONS
  // ==========================================

  // 1. AI Tutor & Doubt Solver States
  const [tutorQuery, setTutorQuery] = useState('');
  const [tutorMode, setTutorMode] = useState<'chat' | 'simplify' | 'detailed' | 'analogy' | 'mnemonic' | 'summary'>('chat');
  const [tutorHistory, setTutorHistory] = useState<Array<{ sender: 'user' | 'ai'; text: string; mode?: string }>>([
    {
      sender: 'ai',
      text: "Namaskar! I am your DMLT AI Personal Tutor & Doubt Solver. I can explain complex lab procedures, help you with clinical pathology mnemonics, or solve doubts. Ask me anything within our syllabus!"
    }
  ]);
  const [isTutorLoading, setIsTutorLoading] = useState(false);
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // 2. AI Study Planner States
  const [studyHours, setStudyHours] = useState(user?.studyGoalMinutes ? Math.round(user.studyGoalMinutes / 60) : 2);
  const [plannerYear, setPlannerYear] = useState<1 | 2>(1);
  const [customPlannerSlots, setCustomPlannerSlots] = useState<Array<{ id: string; time: string; topic: string; duration: number }>>([
    { id: 'slot_1', time: '09:00 AM - 10:00 AM', topic: 'Clinical Pathology: Routine Urine Chemical Examination (Benedict\'s & Sulphosalicylic acid)', duration: 60 },
    { id: 'slot_2', time: '10:30 AM - 11:30 AM', topic: 'Hematology: Westergren Manual ESR Staining and Calculations', duration: 60 },
    { id: 'slot_3', time: '04:00 PM - 04:30 PM', topic: 'AI Micro-Revision: Romanowsky Stain Preparation & Buffering', duration: 30 }
  ]);
  const [editingSlotId, setEditingSlotId] = useState<string | null>(null);
  const [editingSlotTopic, setEditingSlotTopic] = useState('');
  const [editingSlotDuration, setEditingSlotDuration] = useState(30);

  // 3. AI Quiz Generator States
  const [quizTopic, setQuizTopic] = useState('Hematology Red Cell Indices (MCV, MCH, MCHC)');
  const [quizDifficulty, setQuizDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [quizCount, setQuizCount] = useState(3);
  const [quizFormat, setQuizFormat] = useState<'mcq' | 'subjective'>('mcq');
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState(false);
  const [generatedQuestions, setGeneratedQuestions] = useState<any[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [revealedAnswers, setRevealedAnswers] = useState<Record<number, boolean>>({});
  const [subjectiveUserAnswers, setSubjectiveUserAnswers] = useState<Record<number, string>>({});
  const [revealedSubjective, setRevealedSubjective] = useState<Record<number, boolean>>({});
  const [quizScore, setQuizScore] = useState<number | null>(null);

  // 4. Revision System & Spaced Repetition States
  const [revisionDeck, setRevisionDeck] = useState([
    { id: 'rev_1', topic: 'Widal Agglutination Test (Slide vs Tube)', lastStudied: '3 days ago', confidence: 'Medium', count: 2, due: true },
    { id: 'rev_2', topic: 'Leishman Stain Buffering (pH 6.8 rationale)', lastStudied: '5 days ago', confidence: 'Hard', count: 1, due: true },
    { id: 'rev_3', topic: 'Benedict\'s qualitative glucose reduction scale', lastStudied: '1 day ago', confidence: 'Easy', count: 4, due: false }
  ]);

  // 5. Personal Study Notes States
  const [notesList, setNotesList] = useState<Array<{ id: string; title: string; content: string; date: string; highlightColor: string }>>([
    {
      id: 'note_1',
      title: 'Ziehl-Neelsen Staining Rationale',
      content: 'Primary stain: Carbol Fuchsin heated to melt mycolic acid cell walls. Decolorizer: 20-25% H2SO4 for M.tuberculosis, 1% for M.leprae. Counterstain: Methylene blue. Acid-fast bacilli appear bright red/pink against blue background.',
      date: '2026-07-03',
      highlightColor: 'bg-yellow-100 dark:bg-yellow-950/40 text-yellow-800 dark:text-yellow-200'
    }
  ]);
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteContent, setNewNoteContent] = useState('');
  const [selectedHighlight, setSelectedHighlight] = useState('bg-yellow-100 dark:bg-yellow-950/40 text-yellow-800 dark:text-yellow-200');

  // 6. Voice Learning States
  const [isPlayingTts, setIsPlayingTts] = useState(false);
  const [ttsText, setTtsText] = useState('The Westergren ESR method uses sodium citrate in a 1:4 dilution. Blood should be analyzed within 2 hours of collection for precise diagnosis.');
  const [activePronunciation, setActivePronunciation] = useState<string | null>(null);
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);

  // 7. Admin AI Control States
  const [aiEnabledModules, setAiEnabledModules] = useState({
    tutor: true,
    planner: true,
    quizGen: true,
    voicePlayback: true,
    imageAnalyzer: true
  });
  const [aiTemperature, setAiTemperature] = useState(0.4);
  const [moderationLogLevel, setModerationLogLevel] = useState<'Standard' | 'Strict'>('Standard');
  const [moderationLogs, setModerationLogs] = useState([
    { id: 'log_1', timestamp: '2026-07-04 14:22', query: 'How to diagnose biliary tract blockage?', action: 'Approved (Medical correlation note appended)' },
    { id: 'log_2', timestamp: '2026-07-04 15:05', query: 'Can I swallow Benedict\'s reagent?', action: 'Flagged (Safety/Hazards response triggered)' }
  ]);

  // 8. Dynamic Dashboard Stats for Charts
  const weeklyAnalyticsData = [
    { name: 'Mon', minutes: 45, quizzes: 1, revisions: 2 },
    { name: 'Tue', minutes: 60, quizzes: 2, revisions: 3 },
    { name: 'Wed', minutes: 30, quizzes: 0, revisions: 1 },
    { name: 'Thu', minutes: 75, quizzes: 3, revisions: 4 },
    { name: 'Fri', minutes: 90, quizzes: 2, revisions: 3 },
    { name: 'Sat', minutes: 42, quizzes: 1, revisions: 2 },
    { name: 'Sun', minutes: 15, quizzes: 0, revisions: 1 }
  ];

  // AI Tip of the Day List
  const aiTips = [
    "Always double-check Romanowsky buffer pH. A buffer too acidic (pH < 6.4) will make red cells too red and white cell nuclei faint. Optimal pH is exactly 6.8.",
    "For Widal dilutions, remember that O antibodies signify active infection, while H antibodies signify past infection or immunization.",
    "Bence-Jones proteins in multiple myeloma precipitate at 40°C - 60°C but re-dissolve on boiling at 100°C. Keep heating temperature ranges in mind for practical boards."
  ];
  const [tipIndex, setTipIndex] = useState(0);

  // Scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [tutorHistory]);

  // ==========================================
  // ACTION HANDLERS
  // ==========================================

  // Daily Streak attendance claim helper
  const [hasClaimedStreak, setHasClaimedStreak] = useState(false);
  const handleClaimStreak = () => {
    if (!user) return;
    setHasClaimedStreak(true);
    addXp(50);
    setUser({ ...user, streakDays: user.streakDays + 1 });
    triggerNotification('Streak Logged! 🔥', `Attendance marked. Current Streak: ${user.streakDays + 1} Days. +50 XP`);
  };

  // 1. AI Tutor Q&A Submit (Server-Side proxy with fallback)
  const handleTutorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tutorQuery.trim()) return;

    const queryText = tutorQuery;
    setTutorHistory(prev => [...prev, { sender: 'user', text: queryText, mode: tutorMode }]);
    setTutorQuery('');
    setIsTutorLoading(true);

    try {
      // API call to server-side endpoint
      const response = await fetch('/api/ai/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: queryText,
          mode: tutorMode,
          history: tutorHistory.slice(-6) // Send recent context for continuity
        })
      });

      const data = await response.json();
      if (data.success && data.reply) {
        setTutorHistory(prev => [...prev, { sender: 'ai', text: data.reply }]);
        addXp(15);
        triggerNotification('AI Tutor Answered! 🧠', 'Gained +15 XP for pursuing clinical pathology mentoring.');
      } else {
        throw new Error(data.message || 'Server error');
      }
    } catch (err) {
      console.warn('API Error, loading clinical pathology heuristic response fallback:', err);
      // Beautiful medical fallback matching clinical board topics
      setTimeout(() => {
        let fallbackReply = "Based on DMLT standards, that is a key clinical laboratory parameter. When evaluating this, ensure your reagents are fresh, and control curves are strictly calibrated.";
        const lowQuery = queryText.toLowerCase();

        if (lowQuery.includes('widal')) {
          fallbackReply = `**Widal Serological Agglutination Test Diagnostic Summary:**\n\n1. **Reagents:** Uses Salmonella typhi O (somatic) and H (flagellar) antigens, and S. paratyphi AH and BH antigens.\n2. **Titer Significance:** A diagnostic titer of 1:80 or higher for O antigens, and 1:160 or higher for H antigens suggests active enteric fever (Typhoid).\n3. **Pro-zone phenomenon:** Excess antibody concentrations can yield false negative agglutinations. Dilutions should be systematically calculated to prevent diagnostic mistakes.\n\n*Clinical Note: Patient diagnosis requires full medical history, clinical symptoms correlation, and qualified laboratory officer validation.*`;
        } else if (lowQuery.includes('stain') || lowQuery.includes('leishman') || lowQuery.includes('smear')) {
          fallbackReply = `**Leishman Staining Protocol & Quality Audits:**\n\n- **Fixation:** Absolute acetone-free Methanol fixes cells for 1-2 minutes on the horizontal glass slide.\n- **Dilution & Buffer:** Diluted 1:2 with buffered water (exact pH 6.8) and stained for 5-7 minutes. Buffer pH controls charge ionization of dyes.\n- **Error Check:** If buffer is too acidic (pH < 6.4), red cells appear excessively bright pink, and neutrophil nuclei stain very faintly. If buffer is alkaline (pH > 7.2), staining is dirty and excessively dark-blue.`;
        } else if (lowQuery.includes('esr') || lowQuery.includes('westergren')) {
          fallbackReply = `**Manual Westergren ESR (Erythrocyte Sedimentation Rate) Analysis:**\n\n- **Anticoagulant:** 3.8% Trisodium Citrate used in exactly 1:4 ratio (1 part diluent, 4 parts whole blood).\n- **Westergren Tube:** Placed strictly vertically in a vibration-free rack at room temperature (20-25°C) for exactly 1 hour.\n- **Normal Ranges:** Males: 0-15 mm/1st hr; Females: 0-20 mm/1st hr.\n- **Common Mistakes:** Tilted Westergren tubes accelerate erythrocyte sedimentation due to the 'Boycott effect', causing artificially elevated ESR results.`;
        } else if (lowQuery.includes('benedict') || lowQuery.includes('urine')) {
          fallbackReply = `**Benedict's Qualitative Test for Urine Reducing Sugars:**\n\n- **Reagent:** Contains Copper Sulfate, Sodium Carbonate, and Sodium Citrate in alkaline medium.\n- **Reaction:** Heat 5ml Benedict's reagent with 8 drops of urine in boiling water bath for 5 minutes.\n- **Result Scale:**\n  - Blue: Negative (0%)\n  - Green: Trace (+, ~0.5g/dl)\n  - Yellow: ++ (~1.0g/dl)\n  - Orange: +++ (~1.5g/dl)\n  - Brick-Red Precipitate: ++++ (>=2.0g/dl reducing sugars)`;
        } else if (lowQuery.includes('creatinine') || lowQuery.includes('jaffe')) {
          fallbackReply = `**Jaffe Method for Serum Creatinine Estimation:**\n\n- **Reaction Principle:** Creatinine reacts with picric acid in an alkaline medium (sodium hydroxide) to form a red-orange colored creatinine-picrate complex.\n- **Wavelength:** Absorbance is read spectrophotometrically at 505-520 nm.\n- **Interference:** Pseudo-creatinine chromogens (proteins, ketones, glucose, ascorbic acid) react in early stages. Kinetic Jaffe method (measuring rate of color change between 20-80 seconds) avoids this interference.`;
        }

        setTutorHistory(prev => [...prev, { sender: 'ai', text: fallbackReply }]);
        addXp(15);
        triggerNotification('AI Mentor Answered 🧠', 'Standard clinical curriculum guidelines provided.');
      }, 700);
    } finally {
      setIsTutorLoading(false);
    }
  };

  // Mock screenshot upload handler
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setScreenshotPreview(event.target?.result as string);
        setTutorHistory(prev => [
          ...prev,
          {
            sender: 'user',
            text: `[Attached image: ${file.name}] Can you analyze this laboratory smear/diagram?`
          },
          {
            sender: 'ai',
            text: `📷 **Screenshot / Image Doubt Analyzer Active:**\n\nAnalyzing visual elements...\nDetected: **Blood smear microscopy with irregular cell morphology**.\n\n**Visual Indicators:**\n1. Prominent nucleated red blood cells (NRBCs) showing dark basophilic cytoplasm.\n2. Polychromatic macrocytes indicating highly active bone marrow erythroid hyperplasia.\n3. Segmented neutrophils with normal lobulation.\n\n**DMLT Core Concepts to Review:**\n- **Reticulocyte Stain:** Supravital staining using Brilliant Cresyl Blue or New Methylene Blue to confirm reticulocytopenia or reticulocytosis.\n- **Anemias:** Microcytic Hypochromic anemia morphology vs Megaloblastic macrocytic smear.\n\nHow can I help you calculate clinical red cell indexes or clarify this microscopic visual today?`
          }
        ]);
        triggerNotification('Image Uploaded! 📷', 'AI computerized diagnostic analyzer completed image lookup.');
      };
      reader.readAsDataURL(file);
    }
  };

  // 2. Planner manual editing handlers
  const handleEditSlot = (slot: any) => {
    setEditingSlotId(slot.id);
    setEditingSlotTopic(slot.topic);
    setEditingSlotDuration(slot.duration);
  };

  const handleSaveSlot = (id: string) => {
    setCustomPlannerSlots(prev => prev.map(s => {
      if (s.id === id) {
        // Recalculate time block visually based on duration
        return {
          ...s,
          topic: editingSlotTopic,
          duration: editingSlotDuration
        };
      }
      return s;
    }));
    setEditingSlotId(null);
    triggerNotification('Slot Updated 📅', 'Manually edited your study planner slot successfully.');
    addXp(10);
  };

  const handleRegeneratePlan = () => {
    triggerNotification('AI Planner Compiling ⚡', 'Customizing schedule for ' + studyHours + ' daily study hours.');
    setTimeout(() => {
      setCustomPlannerSlots([
        { id: 'slot_gen_1', time: '08:00 AM - 09:30 AM', topic: `Primary block: ${plannerYear === 1 ? 'Anatomy & Physiology cell homeostasis' : 'Medical Microbiology media validation'}`, duration: 90 },
        { id: 'slot_gen_2', time: '11:00 AM - 12:00 PM', topic: `MCQ Lab prep session: ${plannerYear === 1 ? 'Hematology indices practice tests' : 'Histopath tissue processing steps'}`, duration: 60 },
        { id: 'slot_gen_3', time: '05:00 PM - 05:30 PM', topic: 'Interactive revision card deck reviews', duration: 30 }
      ]);
      addXp(30);
      triggerNotification('Schedule Complete ✅', 'New AI routine generated with custom parameters.');
    }, 1000);
  };

  // 3. AI Quiz Generator - Fetch from Gemini or load high-yield clinical MCQs
  const handleGenerateQuiz = async () => {
    setIsGeneratingQuiz(true);
    setGeneratedQuestions([]);
    setSelectedAnswers({});
    setRevealedAnswers({});
    setSubjectiveUserAnswers({});
    setRevealedSubjective({});
    setQuizScore(null);

    try {
      const response = await fetch('/api/ai/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: quizTopic,
          difficulty: quizDifficulty,
          quantity: quizCount,
          type: quizFormat
        })
      });

      const data = await response.json();
      if (data.success && data.questions && data.questions.length > 0) {
        setGeneratedQuestions(data.questions);
        triggerNotification('AI Quiz Compiled ⚡', `Generated ${data.questions.length} original clinical board questions.`);
      } else {
        throw new Error('Fallback needed');
      }
    } catch (err) {
      console.warn('API error during quiz generation, loading diagnostic board fallback:', err);
      // High-yield fallback database based on selected difficulty/topic
      setTimeout(() => {
        let fallbackQs = [];
        if (quizFormat === 'mcq') {
          fallbackQs = [
            {
              question: "What is the primary physiological mechanism of EDTA as a diagnostic blood anticoagulant?",
              options: [
                "Inhibition of prothrombinase enzymatic activation",
                "Chelation and binding of calcium ions (Ca2+) to prevent clot cascade",
                "Inactivation of thrombin and factor Xa complexes",
                "Precipitation of soluble plasma fibrinogen molecules"
              ],
              correctAnswerIndex: 1,
              explanation: "EDTA (Ethylenediaminetetraacetic acid) acts as an excellent anticoagulant primarily by chelating (binding) ionized calcium in blood, which is a required co-factor (Factor IV) in coagulation cascades."
            },
            {
              question: "Which of the following describes the correct blood-to-anticoagulant ratio for manual Westergren ESR tests?",
              options: [
                "1:9 ratio (1 part sodium citrate, 9 parts blood)",
                "1:4 ratio (1 part sodium citrate, 4 parts blood)",
                "1:5 ratio (1 part potassium oxalate, 5 parts blood)",
                "1:3 ratio (1 part sodium citrate, 3 parts blood)"
              ],
              correctAnswerIndex: 1,
              explanation: "Westergren ESR utilizes a 1:4 dilution ratio (4 parts blood to 1 part sodium citrate diluent). This differs from coagulation profiles which require 1:9 sodium citrate dilutions."
            },
            {
              question: "Which of the following urine crystals is normal in acidic urine and resembles envelope shapes under light microscopy?",
              options: [
                "Triple Phosphate coffin-lid prisms",
                "Amorphous Phosphates granular precipitates",
                "Calcium Oxalate dihydrate envelope crystals",
                "Ammonium Biurate thorny apple spheres"
              ],
              correctAnswerIndex: 2,
              explanation: "Calcium Oxalate dihydrate crystals occur naturally in acidic or neutral urine, appearing as colorless octohedral 'envelope' squares. Triple phosphate occurs primarily in alkaline urine."
            }
          ];
        } else {
          fallbackQs = [
            {
              question: "Describe Benedict's qualitative reagent composition and explain the clinical significance of a brick-red precipitate.",
              sampleAnswer: "Benedict's qualitative reagent contains Copper Sulfate (provides cupric ions), Sodium Carbonate (provides alkaline medium), and Sodium Citrate (prevents copper precipitation). When heated with reducing sugars (like glucose in diabetic glycosuria), blue cupric ions are reduced to insoluble cuprous oxide, yielding a brick-red precipitate signifying highly elevated glucose levels (>= 2.0 g/dl)."
            },
            {
              question: "State the biological indicators used for auditing steam autoclaves and describe optimal sterilization parameters.",
              sampleAnswer: "The biological indicator used for autoclaving audit is the bacterial spore Geobacillus stearophilous. Optimal steam autoclave parameters are 121°C (250°F) temperature at 15 pounds of pressure (psi) for exactly 15 to 20 minutes, killing all vegetative microorganisms and resilient endospores."
            }
          ];
        }

        setGeneratedQuestions(fallbackQs.slice(0, quizCount));
        triggerNotification('AI Quiz Compiled ⚡', `Generated ${Math.min(quizCount, fallbackQs.length)} clinical board questions.`);
      }, 900);
    } finally {
      setIsTutorLoading(false);
      setIsGeneratingQuiz(false);
    }
  };

  const handleMcqSelect = (questionIndex: number, optionIndex: number) => {
    setSelectedAnswers(prev => ({ ...prev, [questionIndex]: optionIndex }));
  };

  const handleSubmitMcq = (questionIndex: number) => {
    setRevealedAnswers(prev => ({ ...prev, [questionIndex]: true }));
    const isCorrect = selectedAnswers[questionIndex] === generatedQuestions[questionIndex].correctAnswerIndex;
    if (isCorrect) {
      addXp(25);
      triggerNotification('Correct! 🌟', '+25 XP. Excellent physiological correlation.');
    } else {
      triggerNotification('Incorrect', 'Review the physiological explanation.');
    }
  };

  const handleRevealSubjective = (qIdx: number) => {
    setRevealedSubjective(prev => ({ ...prev, [qIdx]: true }));
    addXp(15);
    triggerNotification('Self-Evaluated ✅', 'Gained +15 XP for reviewing clinical grading standards.');
  };

  // 4. Revision claims - spaced repetition
  const handleMarkRevised = (id: string) => {
    setRevisionDeck(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          lastStudied: 'Just now',
          count: item.count + 1,
          due: false
        };
      }
      return item;
    }));
    addXp(40);
    triggerNotification('Topic Revised! ⚡', 'Spaced repetition counter updated. Excellent memory consolidation. +40 XP');
  };

  // 5. Notes highlighting & saving
  const handleSaveNote = () => {
    if (!newNoteTitle.trim() || !newNoteContent.trim()) return;
    const newNote = {
      id: `note_${Date.now()}`,
      title: newNoteTitle,
      content: newNoteContent,
      date: new Date().toISOString().split('T')[0],
      highlightColor: selectedHighlight
    };
    setNotesList(prev => [newNote, ...prev]);
    setNewNoteTitle('');
    setNewNoteContent('');
    addXp(20);
    triggerNotification('Note Saved 📝', 'Study note cataloged inside storage. +20 XP');
  };

  const handleDeleteNote = (id: string) => {
    setNotesList(prev => prev.filter(n => n.id !== id));
    triggerNotification('Note Deleted', 'Removed note from active archive.');
  };

  // 6. Audio Player Simulation
  const handlePlayTts = () => {
    if (isPlayingTts) {
      setIsPlayingTts(false);
    } else {
      setIsPlayingTts(true);
      triggerNotification('Audio TTS Playing 🎙️', 'Synthesizing professional pronunciation of clinical parameters...');
      setTimeout(() => {
        setIsPlayingTts(false);
      }, 5000);
    }
  };

  const handlePronunciation = (term: string) => {
    setActivePronunciation(term);
    triggerNotification('Pronouncing 🔊', `Hearing: "${term}"`);
    setTimeout(() => {
      setActivePronunciation(null);
    }, 1500);
  };

  const handleRecordVoice = () => {
    if (isRecordingVoice) {
      setIsRecordingVoice(false);
      triggerNotification('Voice command processed 🎙️', 'AI processed speech: "Search clinical pathology diagrams"');
    } else {
      setIsRecordingVoice(true);
      triggerNotification('Recording 🎙️', 'Speak now... Pronounce terms for AI verification');
      setTimeout(() => {
        setIsRecordingVoice(false);
      }, 4000);
    }
  };

  // Trigger next daily coach tip
  const handleNextTip = () => {
    setTipIndex(prev => (prev + 1) % aiTips.length);
  };

  return (
    <div id="ai-hub-container" className="space-y-6">
      
      {/* ========================================== */}
      {/* 1. COMPACT PREMIUM TABBED PANEL SWITCHER */}
      {/* ========================================== */}
      <div className="flex flex-wrap items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2 gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-indigo-600 text-white rounded-lg flex items-center justify-center font-bold text-sm shadow-md">
            ✨
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              AI Personal Learning Platform
              <span className="text-[9px] font-bold bg-blue-50 text-blue-600 border border-blue-100 dark:bg-blue-950/40 dark:text-sky-400 dark:border-blue-900 px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
                GenAI Live
              </span>
            </h2>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">Board prep companion, mock exams developer & practical tutor.</p>
          </div>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap bg-slate-100 dark:bg-slate-900 p-1 rounded-xl text-xs font-bold text-slate-500 dark:text-slate-400 border border-slate-150 dark:border-slate-850">
          {(['dashboard', 'tutor', 'planner', 'quiz', 'voice', 'notes', 'admin'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3.5 py-1.5 rounded-lg transition-all ${
                activeTab === tab
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                  : 'hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab === 'dashboard' && 'AI Dashboard'}
              {tab === 'tutor' && 'AI Tutor & Doubt'}
              {tab === 'planner' && 'Study Planner'}
              {tab === 'quiz' && 'Quiz Generator'}
              {tab === 'voice' && 'Voice Corner'}
              {tab === 'notes' && 'Personal Notes'}
              {tab === 'admin' && 'Admin Panels'}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        
        {/* ======================================================== */}
        {/* TAB 1: AI HOME DASHBOARD */}
        {/* ======================================================== */}
        {activeTab === 'dashboard' && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            {/* Top row: Personalized Greeting & Tip of the Day */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Dynamic Welcome card */}
              <div className="lg:col-span-7 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 relative overflow-hidden border border-slate-800 shadow-xl shadow-indigo-950/10">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
                <div className="space-y-4 relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold text-indigo-400 bg-indigo-950/50 border border-indigo-900 px-2.5 py-1 rounded-lg">
                      Academic Assistant
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <CheckCircle2 size={12} className="text-emerald-400" /> Live AI Engine
                    </span>
                  </div>
                  
                  <div className="space-y-1">
                    <h3 className="font-display text-2xl font-extrabold tracking-tight">
                      Welcome, {user?.name || 'Pitendra'}! 👋
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Your current streak is <span className="font-bold text-amber-400">{user?.streakDays || 14} days</span>. We calculated your syllabus coverage is progressing 15% faster than average classmates in {user?.collegeName || 'SCB Cuttack'}.
                    </p>
                  </div>

                  {/* Continue Learning shortcuts */}
                  <div className="p-3 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between gap-3 text-xs">
                    <div>
                      <span className="text-[9px] text-indigo-300 uppercase block font-bold">CONTINUE LEARNING UNIT:</span>
                      <span className="font-bold text-white">Manual ESR Calculations & Smear Indexing</span>
                    </div>
                    <button
                      onClick={() => setActiveTab('tutor')}
                      className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 rounded-lg text-[10px] font-bold transition flex items-center gap-1 shrink-0"
                    >
                      Study Topic <ArrowRight size={10} />
                    </button>
                  </div>
                </div>
              </div>

              {/* AI Tip of the Day */}
              <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 flex flex-col justify-between shadow-sm">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold text-blue-600 dark:text-sky-400 uppercase tracking-widest flex items-center gap-1.5">
                      <Sparkles size={12} className="animate-pulse" />
                      AI Tip of the Day
                    </span>
                    <button
                      onClick={handleNextTip}
                      className="text-[10px] font-semibold text-slate-400 hover:text-slate-600 hover:underline"
                    >
                      Next Tip
                    </button>
                  </div>
                  <h4 className="font-display text-xs font-extrabold text-slate-800 dark:text-white">High-Yield Lab Tip:</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed italic">
                    "{aiTips[tipIndex]}"
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-[10px] text-slate-400">
                  <span>Topic: Board Preparation Guidelines</span>
                  <span className="font-bold text-emerald-500 flex items-center gap-0.5">
                    <CheckCircle2 size={11} fill="currentColor" className="text-white dark:text-slate-900" /> High-yield index
                  </span>
                </div>
              </div>

            </div>

            {/* Streak Consistency Widget Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Daily Streak Consistency Dashboard */}
              <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-[9px] font-bold text-amber-500 uppercase tracking-widest flex items-center gap-1">
                      <Flame size={12} className="animate-bounce" /> Consistency Log
                    </span>
                    <h3 className="font-display text-sm font-extrabold text-slate-800 dark:text-white">Daily Streak Reward Center</h3>
                  </div>
                  <div className="bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 text-xs px-2.5 py-1 rounded-xl border border-amber-100 dark:border-amber-900/40 font-bold">
                    {user?.streakDays || 14} Active Days
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-2 text-center p-3.5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850">
                  {[
                    { day: 'Mon', completed: true },
                    { day: 'Tue', completed: true },
                    { day: 'Wed', completed: true },
                    { day: 'Thu', completed: true },
                    { day: 'Fri', completed: true },
                    { day: 'Sat', completed: hasClaimedStreak },
                    { day: 'Sun', completed: false }
                  ].map((d, index) => (
                    <div key={index} className="space-y-1.5">
                      <span className="text-[10px] font-bold text-slate-400 block">{d.day}</span>
                      <div className={`w-8 h-8 rounded-full mx-auto flex items-center justify-center ${
                        d.completed
                          ? 'bg-amber-500 text-white shadow-md shadow-amber-500/10'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600'
                      }`}>
                        {d.completed ? <Flame size={14} className="fill-amber-100" /> : <Check size={14} />}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <div className="text-[11px] text-slate-500">
                    <span className="block font-bold">Weekly Goal: Study 6/7 Days</span>
                    <span className="text-[10px] text-slate-400">Current Streak gives +15% XP multiplier</span>
                  </div>

                  <button
                    onClick={handleClaimStreak}
                    disabled={hasClaimedStreak}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                      hasClaimedStreak
                        ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/40 cursor-not-allowed'
                        : 'bg-amber-500 hover:bg-amber-600 text-white hover:scale-[1.01]'
                    }`}
                  >
                    {hasClaimedStreak ? (
                      <>
                        <CheckCircle2 size={13} fill="currentColor" className="text-white dark:text-slate-900" />
                        Attendance Logged
                      </>
                    ) : (
                      <>
                        <Flame size={13} />
                        Log Attendance & Claim 🔥
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Weekly Study Minutes Progress (Recharts) */}
              <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-3 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[9px] font-bold text-indigo-500 uppercase tracking-widest block">Study Insights</span>
                    <h3 className="font-display text-sm font-extrabold text-slate-800 dark:text-white">Weekly Focus Consistency</h3>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">Daily Goal: 60m</span>
                </div>

                <div className="h-40 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={weeklyAnalyticsData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }} tickLine={false} axisLine={false} />
                      <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} tickLine={false} axisLine={false} />
                      <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '11px', border: 'none', background: '#0f172a', color: '#fff' }} />
                      <Line type="monotone" dataKey="minutes" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', r: 4 }} activeDot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>

            {/* Smart Spaced-Repetition System (Revision Reminders) */}
            <div id="spaced-repetition" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-[9px] font-bold text-rose-600 dark:text-rose-400 uppercase tracking-widest flex items-center gap-1">
                    <Clock size={12} className="animate-spin-slow" /> Spaced Repetition Engine
                  </span>
                  <h3 className="font-display text-sm font-extrabold text-slate-800 dark:text-white">Active Revision Reminders</h3>
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
                  {revisionDeck.filter(r => r.due).length} Topics Due
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {revisionDeck.map((item) => (
                  <div
                    key={item.id}
                    className={`p-4 rounded-2xl border transition-all ${
                      item.due
                        ? 'bg-rose-50/20 dark:bg-rose-950/10 border-rose-100 dark:border-rose-900/30'
                        : 'bg-slate-50 dark:bg-slate-950/20 border-slate-150 dark:border-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-md ${
                        item.confidence === 'Hard'
                          ? 'bg-red-50 text-red-600 border border-red-100 dark:bg-red-950/30'
                          : item.confidence === 'Medium'
                          ? 'bg-amber-50 text-amber-600 border border-amber-100 dark:bg-amber-950/30'
                          : 'bg-emerald-50 text-emerald-600 border border-emerald-100 dark:bg-emerald-950/30'
                      }`}>
                        {item.confidence} Recall
                      </span>

                      {item.due && (
                        <span className="text-[9px] font-bold text-rose-500 animate-pulse uppercase flex items-center gap-1">
                          <AlertCircle size={10} /> DUE NOW
                        </span>
                      )}
                    </div>

                    <h4 className="font-display text-xs font-bold text-slate-800 dark:text-white line-clamp-2 min-h-[32px]">
                      {item.topic}
                    </h4>

                    <div className="flex justify-between items-center text-[10px] text-slate-400 pt-3 border-t border-slate-100 dark:border-slate-800/80 mt-3">
                      <div>
                        <span className="block">Last: {item.lastStudied}</span>
                        <span className="block text-[9px]">Revisions: {item.count}</span>
                      </div>

                      <button
                        onClick={() => handleMarkRevised(item.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-[9px] font-bold transition ${
                          item.due
                            ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-sm'
                            : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-800'
                        }`}
                      >
                        {item.due ? 'Mark Revised' : 'Reviewed ✔'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weakness Analysis & Strong Topics Bento */}
            <div id="weakness-analyzer" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Weak Topics Box */}
              <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
                <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400">
                  <ShieldAlert size={18} />
                  <div>
                    <h4 className="font-display text-xs font-extrabold uppercase tracking-wider text-slate-400">Identified Weak Topics</h4>
                    <h3 className="font-display text-sm font-bold text-slate-800 dark:text-white">Critical Laboratory Pain Points</h3>
                  </div>
                </div>

                <div className="space-y-3.5 pt-1">
                  <div className="p-3.5 bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100/40 dark:border-rose-900/40 rounded-2xl text-xs space-y-2">
                    <span className="font-bold text-rose-600 dark:text-rose-400 block text-[10px] uppercase">1. Biliary Tract Obstruction enzymology</span>
                    <p className="text-slate-600 dark:text-slate-350 leading-relaxed">
                      Your quiz data records a 42% accuracy on distinguishing Alkaline Phosphatase (ALP) elevations from serum AST levels. You routinely mismatch hepatocellular jaundice with obstructive markers.
                    </p>
                    <div className="pt-2 border-t border-rose-100/50 dark:border-rose-950/50 flex justify-between items-center">
                      <span className="text-[10px] font-bold text-rose-500">Action Plan: Generate targeted ALP quiz</span>
                      <button
                        onClick={() => {
                          setQuizTopic('Clinical Enzymology: ALP, AST, and Obstructive Jaundice');
                          setActiveTab('quiz');
                        }}
                        className="px-2.5 py-1 bg-rose-600 text-white rounded font-bold text-[9px] hover:bg-rose-700 transition"
                      >
                        Start Prep
                      </button>
                    </div>
                  </div>

                  <div className="p-3.5 bg-amber-50/40 dark:bg-amber-950/10 border border-amber-100/40 dark:border-amber-900/20 rounded-2xl text-xs space-y-2">
                    <span className="font-bold text-amber-600 dark:text-amber-400 block text-[10px] uppercase">2. Serum Bilirubin Diazo chemistry (Jendrassik-Grof)</span>
                    <p className="text-slate-600 dark:text-slate-350 leading-relaxed">
                      Frequent chemical step-by-step mismatches regarding the usage of caffeine-benzoate accelerator for direct vs indirect bilirubin computation.
                    </p>
                  </div>
                </div>
              </div>

              {/* Strong Topics Box */}
              <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 size={18} />
                  <div>
                    <h4 className="font-display text-xs font-extrabold uppercase tracking-wider text-slate-400">Mastered Topics</h4>
                    <h3 className="font-display text-sm font-bold text-slate-800 dark:text-white">Clinical Pathology Strengths</h3>
                  </div>
                </div>

                <div className="space-y-3 pt-1">
                  {[
                    { topic: 'Leishman Stain Preparation & Buffering', accuracy: 94, desc: 'Flawless recall of Acetone-Free Methanol rationale and Buffer water pH 6.8 calibration.' },
                    { topic: 'Benedict\'s chemical Qualitative Scale', accuracy: 88, desc: 'Perfect correlation of urine blue-to-brick-red sugar gradients with clinical diabetes values.' },
                    { topic: 'Steam Autoclaving Validation Criteria', accuracy: 85, desc: 'Accurate biological spore indicators identification under pressure board evaluations.' }
                  ].map((item, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-850 text-xs">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-slate-700 dark:text-slate-300">{item.topic}</span>
                        <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.5 rounded border border-emerald-100 dark:border-emerald-900/30">
                          {item.accuracy}% Accuracy
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </motion.div>
        )}

        {/* ======================================================== */}
        {/* TAB 2: AI TUTOR INTERFACE & AI DOUBT SOLVER */}
        {/* ======================================================== */}
        {activeTab === 'tutor' && (
          <motion.div
            key="tutor"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            
            {/* Left side: Chat Console */}
            <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-[520px]">
              
              {/* Header and explanation choices */}
              <div className="border-b border-slate-100 dark:border-slate-800 pb-3 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold text-blue-600 dark:text-sky-400 uppercase tracking-widest flex items-center gap-1.5">
                    <MessageSquare size={12} /> Interactive Tutoring Sandbox
                  </span>
                  
                  <span className="text-[10px] font-bold text-rose-500 flex items-center gap-1 uppercase">
                    <ShieldAlert size={12} /> Safety Audited
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 text-[10px] font-bold text-slate-500">
                  <span className="self-center pr-1 text-slate-400 text-[9px] uppercase">AI Explainer Mode:</span>
                  {(['chat', 'simplify', 'detailed', 'analogy', 'mnemonic', 'summary'] as const).map(mode => (
                    <button
                      key={mode}
                      onClick={() => setTutorMode(mode)}
                      className={`px-2.5 py-1 rounded-md border transition-all ${
                        tutorMode === mode
                          ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                          : 'bg-slate-50 dark:bg-slate-850 border-slate-150 dark:border-slate-800 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {mode === 'chat' && 'Standard Chat'}
                      {mode === 'simplify' && 'Simplify Concept'}
                      {mode === 'detailed' && 'Scientific Detail'}
                      {mode === 'analogy' && 'Analogies'}
                      {mode === 'mnemonic' && 'Mnemonic / Tricks'}
                      {mode === 'summary' && 'Revision Summary'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chat Viewport */}
              <div className="flex-grow overflow-y-auto space-y-4 py-4 pr-1 scrollbar-thin">
                {tutorHistory.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`p-4 rounded-2xl text-xs max-w-[85%] leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-blue-600 text-white font-semibold rounded-tr-none shadow-sm shadow-blue-600/10'
                        : 'bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-200 border border-slate-150 dark:border-slate-800 rounded-tl-none font-medium'
                    }`}>
                      <div className="whitespace-pre-line leading-relaxed">
                        {msg.text}
                      </div>

                      {msg.mode && msg.mode !== 'chat' && (
                        <span className="text-[8px] font-bold opacity-60 uppercase block text-right mt-2">
                          Explainer Type: {msg.mode}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
                
                {isTutorLoading && (
                  <div className="flex justify-start">
                    <div className="p-4 bg-slate-50 dark:bg-slate-950 text-slate-500 rounded-2xl rounded-tl-none border border-slate-150 dark:border-slate-800 text-xs flex items-center gap-2">
                      <RefreshCw className="animate-spin text-blue-500" size={13} />
                      AI Laboratory Pathologist is compiling scientific rationale...
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Bottom input section */}
              <form onSubmit={handleTutorSubmit} className="border-t border-slate-150 dark:border-slate-800 pt-4 flex gap-3">
                <input
                  type="text"
                  placeholder={
                    tutorMode === 'simplify' ? 'Type concept to simplify e.g. Electrophoresis buffer...' :
                    tutorMode === 'mnemonic' ? 'Type topic to generate mnemonics e.g. Blood Bag preservatives...' :
                    tutorMode === 'analogy' ? 'Type process for analogy e.g. Platelet plug coagulation...' :
                    'Ask clinical doubts, e.g., Westergren citrate dilutions, Diazo accelerators...'
                  }
                  value={tutorQuery}
                  onChange={(e) => setTutorQuery(e.target.value)}
                  className="flex-grow px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />

                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  ref={fileInputRef}
                  onChange={handleFileSelect}
                />

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-600 dark:text-slate-300 rounded-xl transition"
                  title="Upload screenshot of doubt or diagnostic diagram"
                >
                  📷
                </button>

                <button
                  type="submit"
                  disabled={isTutorLoading || !tutorQuery.trim()}
                  className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition flex items-center justify-center font-bold"
                >
                  <Send size={13} />
                </button>
              </form>
            </div>

            {/* Right side: Clinical Guidelines & Suggestive Topics */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Clinical safety notification box */}
              <div className="p-5 bg-blue-50/40 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40 rounded-3xl space-y-3">
                <span className="text-[10px] uppercase font-extrabold text-blue-600 dark:text-sky-400 block">DMLT Ethical Guideline</span>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  As clinical laboratory professionals, accurate findings are vital. Remember to:
                </p>
                <ul className="space-y-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400 list-disc pl-4">
                  <li>Validate all control baselines prior to final diagnostic outputs.</li>
                  <li>Inoculate culture media in sterile laminar flow hoods.</li>
                  <li>Confirm panic-values immediately via manual checks.</li>
                </ul>
              </div>

              {/* Suggestive topics ledger */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 space-y-3 shadow-sm">
                <h4 className="font-display text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider">High-Yield Practice Doubt Topics:</h4>
                <div className="space-y-2">
                  {[
                    { topic: "Westergren manual ESR ratios", query: "What is Westergren ESR ratio and citrate dilution?" },
                    { topic: "Jendrassik-Grof accelerator rationale", query: "Why is caffeine benzoate accelerator used in Jendrassik bilirubin method?" },
                    { topic: "Romanowsky Stain buffering anomalies", query: "How does buffer pH affect blood cell staining morphology?" }
                  ].map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setTutorQuery(item.query);
                        setTutorMode('chat');
                      }}
                      className="w-full text-left p-2.5 bg-slate-50 dark:bg-slate-950/40 hover:bg-blue-50 dark:hover:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-850 text-[11px] text-slate-600 dark:text-slate-300 font-medium transition"
                    >
                      {item.topic}
                    </button>
                  ))}
                </div>
              </div>

            </div>

          </motion.div>
        )}

        {/* ======================================================== */}
        {/* TAB 3: AI STUDY PLANNER (WITH MANUAL EDITS) */}
        {/* ======================================================== */}
        {activeTab === 'planner' && (
          <motion.div
            key="planner"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            {/* Input criteria */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-800 dark:text-white">AI Personalized Study Planner</h3>
                  <p className="text-xs text-slate-400">Generate a modular schedule based on hours available, semester, and test records.</p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-slate-400 block uppercase">Year Term</label>
                    <select
                      value={plannerYear}
                      onChange={(e) => setPlannerYear(Number(e.target.value) as any)}
                      className="px-2.5 py-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                    >
                      <option value="1">1st Year Syllabus Focus</option>
                      <option value="2">2nd Year Syllabus Focus</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-slate-400 block uppercase">Daily Hours Available</label>
                    <input
                      type="number"
                      min="1"
                      max="12"
                      value={studyHours}
                      onChange={(e) => setStudyHours(Number(e.target.value))}
                      className="w-16 px-2 py-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-center"
                    />
                  </div>

                  <button
                    onClick={handleRegeneratePlan}
                    className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5"
                  >
                    <RefreshCw size={12} /> Regenerate Planner
                  </button>
                </div>
              </div>
            </div>

            {/* Time Slot Schedule Board */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-2">
                <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300">Daily Schedule Blocks (Allows Manual Edits)</span>
                <span className="text-[10px] text-slate-400 font-mono">Drag-and-drop simulation ready</span>
              </div>

              <div className="space-y-3">
                {customPlannerSlots.map((slot) => (
                  <div
                    key={slot.id}
                    className="p-4 bg-slate-50 dark:bg-slate-950/40 rounded-2xl border border-slate-150 dark:border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all"
                  >
                    {editingSlotId === slot.id ? (
                      // Edit Mode view
                      <div className="flex-grow space-y-3 w-full">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[9px] font-bold text-slate-400 uppercase">Study Topic</label>
                            <input
                              type="text"
                              value={editingSlotTopic}
                              onChange={(e) => setEditingSlotTopic(e.target.value)}
                              className="w-full p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[9px] font-bold text-slate-400 uppercase">Duration (Minutes)</label>
                            <input
                              type="number"
                              value={editingSlotDuration}
                              onChange={(e) => setEditingSlotDuration(Number(e.target.value))}
                              className="w-full p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs"
                            />
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => handleSaveSlot(slot.id)}
                            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition flex items-center gap-1"
                          >
                            <Check size={12} /> Save Slot
                          </button>
                          <button
                            onClick={() => setEditingSlotId(null)}
                            className="px-3 py-1.5 bg-slate-250 dark:bg-slate-800 hover:bg-slate-300 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-bold transition"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      // Standard display view
                      <>
                        <div className="flex gap-3.5 items-start">
                          <span className="p-2 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-sky-400 rounded-xl shrink-0 text-xs font-bold">
                            ⏳
                          </span>
                          <div className="space-y-1">
                            <span className="text-[10px] font-bold text-slate-400 block font-mono">{slot.time}</span>
                            <h4 className="font-display text-xs font-extrabold text-slate-800 dark:text-white leading-snug">
                              {slot.topic}
                            </h4>
                            <span className="text-[10px] text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full font-bold">
                              Duration: {slot.duration} mins
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 w-full md:w-auto justify-end">
                          <button
                            onClick={() => handleEditSlot(slot)}
                            className="p-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-300 rounded-xl transition"
                            title="Manually edit topic name or duration"
                          >
                            <Edit2 size={12} />
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ======================================================== */}
        {/* TAB 4: AI QUIZ GENERATOR (WITH DYNAMIC QUESTIONS) */}
        {/* ======================================================== */}
        {activeTab === 'quiz' && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            {/* Parameters Selector Panel */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
              <span className="text-[9px] font-bold text-blue-600 dark:text-sky-400 uppercase tracking-widest flex items-center gap-1.5">
                <Plus size={12} /> Board Exam Quiz Generator
              </span>
              <h3 className="font-display text-sm font-extrabold text-slate-800 dark:text-white">Configure Original AI Study Practice Test</h3>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs font-bold text-slate-500">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 uppercase block">Practice Topic</label>
                  <select
                    value={quizTopic}
                    onChange={(e) => setQuizTopic(e.target.value)}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
                  >
                    <option value="Westergren manual ESR ratios">Manual Westergren ESR & Calculations</option>
                    <option value="Benedict\'s qualitative glucose scale">Benedict's reagent reduction & Urine Glucose</option>
                    <option value="Widal Agglutination diagnostic titers">Widal Slide & Tube Test clinical values</option>
                    <option value="Ziehl-Neelsen Acid Fast staining">ZN Acid Fast Stain reagents & clinical rationales</option>
                    <option value="Jendrassik-Grof bilirubin DIAZO methods">Bilirubin DIAZO chemistry (caffeine accelerator)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 uppercase block">Difficulty Level</label>
                  <select
                    value={quizDifficulty}
                    onChange={(e) => setQuizDifficulty(e.target.value as any)}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
                  >
                    <option value="Easy">Easy (Board Basics)</option>
                    <option value="Medium">Medium (Standard Board MCQ)</option>
                    <option value="Hard">Hard (AIIMS/ESIC Advanced)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 uppercase block">Format Type</label>
                  <select
                    value={quizFormat}
                    onChange={(e) => setQuizFormat(e.target.value as any)}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
                  >
                    <option value="mcq">Multiple Choice MCQs</option>
                    <option value="subjective">Short-Answer Practice</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 uppercase block">No. of Questions</label>
                  <select
                    value={quizCount}
                    onChange={(e) => setQuizCount(Number(e.target.value))}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
                  >
                    <option value="3">3 Questions</option>
                    <option value="5">5 Questions</option>
                    <option value="10">10 Questions</option>
                  </select>
                </div>
              </div>

              <button
                onClick={handleGenerateQuiz}
                disabled={isGeneratingQuiz}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-md shadow-blue-500/10"
              >
                {isGeneratingQuiz ? <RefreshCw className="animate-spin" size={13} /> : 'Generate Custom Practice Test'}
              </button>
            </div>

            {/* Questions Console */}
            {generatedQuestions.length > 0 && (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
                <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-2">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Practice Test Console</span>
                  <span className="text-[10px] font-bold text-emerald-500">Live Clinical Board standards</span>
                </div>

                <div className="space-y-6">
                  {generatedQuestions.map((q, qIdx) => (
                    <div key={qIdx} className="p-5 bg-slate-50 dark:bg-slate-950/40 border border-slate-150 dark:border-slate-850 rounded-2xl space-y-4">
                      <div className="flex justify-between items-start gap-4">
                        <span className="p-1.5 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-sky-400 font-bold rounded-lg text-[10px] tracking-wide shrink-0">
                          Question {qIdx+1}
                        </span>
                        
                        <span className="text-[9px] font-mono text-slate-400 uppercase">
                          Topic: {quizTopic}
                        </span>
                      </div>

                      <p className="text-xs font-extrabold text-slate-800 dark:text-slate-100 leading-relaxed">
                        {q.question}
                      </p>

                      {quizFormat === 'mcq' ? (
                        // MCQ options
                        <div className="space-y-2 pt-1">
                          {q.options.map((opt: string, optIdx: number) => {
                            let optionStyle = "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300";
                            
                            if (selectedAnswers[qIdx] === optIdx) {
                              optionStyle = "bg-blue-50 border-blue-400 dark:bg-blue-950/30 text-blue-600 dark:text-sky-400 font-bold";
                            }

                            if (revealedAnswers[qIdx]) {
                              if (optIdx === q.correctAnswerIndex) {
                                optionStyle = "bg-emerald-50 border-emerald-400 dark:bg-emerald-950/25 text-emerald-700 dark:text-emerald-400 font-bold";
                              } else if (selectedAnswers[qIdx] === optIdx) {
                                optionStyle = "bg-red-50 border-red-400 dark:bg-red-950/25 text-red-600 dark:text-rose-400 font-bold";
                              } else {
                                optionStyle = "opacity-50 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400";
                              }
                            }

                            return (
                              <button
                                key={optIdx}
                                onClick={() => handleMcqSelect(qIdx, optIdx)}
                                disabled={revealedAnswers[qIdx]}
                                className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-start gap-2.5 ${optionStyle}`}
                              >
                                <span className="w-5 h-5 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-[10px] text-slate-500 shrink-0">
                                  {['A', 'B', 'C', 'D'][optIdx]}
                                </span>
                                <span>{opt}</span>
                              </button>
                            );
                          })}

                          {/* MCQ Submit feedback */}
                          {!revealedAnswers[qIdx] ? (
                            <button
                              onClick={() => handleSubmitMcq(qIdx)}
                              disabled={selectedAnswers[qIdx] === undefined}
                              className={`w-full py-2 rounded-xl text-xs font-bold transition ${
                                selectedAnswers[qIdx] === undefined
                                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                                  : 'bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 text-white'
                              }`}
                            >
                              Grade Question
                            </button>
                          ) : (
                            <div className="p-4 bg-emerald-50/10 border border-emerald-100 dark:border-emerald-900/30 rounded-xl text-xs space-y-1">
                              <span className="font-bold text-emerald-600 dark:text-emerald-400 block text-[10px] uppercase">Pathologist Rationale:</span>
                              <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                                {q.explanation}
                              </p>
                            </div>
                          )}
                        </div>
                      ) : (
                        // Subjective options
                        <div className="space-y-3 pt-1">
                          <textarea
                            placeholder="Type your clinical practice response here for self-evaluation..."
                            value={subjectiveUserAnswers[qIdx] || ''}
                            onChange={(e) => setSubjectiveUserAnswers(prev => ({ ...prev, [qIdx]: e.target.value }))}
                            disabled={revealedSubjective[qIdx]}
                            className="w-full p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs min-h-[80px]"
                          />

                          {!revealedSubjective[qIdx] ? (
                            <button
                              onClick={() => handleRevealSubjective(qIdx)}
                              disabled={!subjectiveUserAnswers[qIdx]?.trim()}
                              className={`w-full py-2 rounded-xl text-xs font-bold transition ${
                                !subjectiveUserAnswers[qIdx]?.trim()
                                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                                  : 'bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 text-white'
                              }`}
                            >
                              Reveal Pathologist Grading Standards
                            </button>
                          ) : (
                            <div className="p-4 bg-blue-50/20 border border-blue-100 dark:border-blue-900/30 rounded-xl text-xs space-y-2">
                              <span className="font-bold text-blue-600 dark:text-sky-400 block text-[10px] uppercase">Pathologist Sample Answer Model:</span>
                              <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                                {q.sampleAnswer}
                              </p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* ======================================================== */}
        {/* TAB 5: VOICE LEARNING CORNER */}
        {/* ======================================================== */}
        {activeTab === 'voice' && (
          <motion.div
            key="voice"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            
            {/* Audio Lesson TTS simulation */}
            <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
              <span className="text-[9px] font-bold text-blue-600 dark:text-sky-400 uppercase tracking-widest flex items-center gap-1.5">
                <Volume2 size={12} /> Scientific Pronunciation & Audio Reader
              </span>
              <h3 className="font-display text-sm font-extrabold text-slate-800 dark:text-white">Text-to-Speech Audio Lesson Reader</h3>

              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850 space-y-3">
                <textarea
                  value={ttsText}
                  onChange={(e) => setTtsText(e.target.value)}
                  className="w-full bg-transparent text-xs text-slate-700 dark:text-slate-200 focus:outline-none min-h-[100px] leading-relaxed resize-none font-medium"
                />

                <div className="flex items-center justify-between pt-2 border-t border-slate-150 dark:border-slate-800">
                  <span className="text-[10px] text-slate-400">Speaker: Dr. Pitendra (Clinical Pathology Lecturer)</span>
                  <button
                    onClick={handlePlayTts}
                    className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition flex items-center gap-1.5"
                  >
                    {isPlayingTts ? <X size={12} /> : <Play size={12} />}
                    {isPlayingTts ? 'Stop Playback' : 'Listen Now'}
                  </button>
                </div>
              </div>

              {isPlayingTts && (
                <div className="flex items-center gap-1.5 justify-center py-2 text-blue-500 animate-pulse text-xs font-bold">
                  <span>🔊 Streaming audio simulation (Pronunciation verify Active)</span>
                </div>
              )}
            </div>

            {/* Scientific term speech help */}
            <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
              <span className="text-[9px] font-bold text-indigo-500 uppercase tracking-widest flex items-center gap-1.5">
                <Mic size={12} /> Clinical Pronunciation Helper
              </span>
              <h3 className="font-display text-sm font-extrabold text-slate-800 dark:text-white">Scientific Pronunciation Audits</h3>

              <div className="space-y-3">
                <p className="text-xs text-slate-500 dark:text-slate-450 leading-relaxed">
                  Click on the clinical terms below to hear their correct academic pronunciations and common lab spellings.
                </p>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  {[
                    "Mycobacterium tuberculosis",
                    "Erythrocyte Sedimentation",
                    "Sulphosalicylic acid",
                    "Geobacillus stearophilus",
                    "Jendrassik-Grof bilirubin",
                    "Romanowsky eosinates"
                  ].map((term, index) => (
                    <button
                      key={index}
                      onClick={() => handlePronunciation(term)}
                      className={`p-3 text-left rounded-xl border text-xs font-bold flex items-center justify-between transition-all ${
                        activePronunciation === term
                          ? 'bg-indigo-50 dark:bg-indigo-950/20 border-indigo-400 text-indigo-600'
                          : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-950/30 border-slate-100 dark:border-slate-850 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <span className="truncate">{term}</span>
                      <Volume2 size={13} className="shrink-0 text-slate-400" />
                    </button>
                  ))}
                </div>

                {/* Microphone command */}
                <div className="pt-4 border-t border-slate-150 dark:border-slate-800 flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold text-slate-600 dark:text-slate-300 block">Voice Command Command:</span>
                    <span className="text-[10px] text-slate-400 font-medium">Say "Search Hematology" to control app hands-free</span>
                  </div>

                  <button
                    onClick={handleRecordVoice}
                    className={`p-3 rounded-full flex items-center justify-center transition-all ${
                      isRecordingVoice
                        ? 'bg-rose-500 text-white animate-ping'
                        : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <Mic size={15} />
                  </button>
                </div>
              </div>
            </div>

          </motion.div>
        )}

        {/* ======================================================== */}
        {/* TAB 6: PERSONAL STUDY NOTES & EXPORTS */}
        {/* ======================================================== */}
        {activeTab === 'notes' && (
          <motion.div
            key="notes"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            
            {/* Notes editor */}
            <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
              <span className="text-[9px] font-bold text-blue-600 dark:text-sky-400 uppercase tracking-widest flex items-center gap-1.5">
                <FileText size={12} /> Notes Notepad workspace
              </span>
              <h3 className="font-display text-sm font-extrabold text-slate-800 dark:text-white">Active Class Study Notes</h3>

              <div className="space-y-3.5">
                <input
                  type="text"
                  placeholder="Note Title e.g. Widal Agglutination dilutions..."
                  value={newNoteTitle}
                  onChange={(e) => setNewNoteTitle(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-1 focus:ring-blue-500 text-slate-800 dark:text-white font-bold"
                />

                <textarea
                  placeholder="Write details, key reagents, reference values here..."
                  value={newNoteContent}
                  onChange={(e) => setNewNoteContent(e.target.value)}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs min-h-[160px] focus:ring-1 focus:ring-blue-500 text-slate-800 dark:text-white font-medium"
                />

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-150 dark:border-slate-800 pt-3">
                  <div className="flex items-center gap-2 text-[10px] font-bold">
                    <span className="text-slate-400">Color Highlight:</span>
                    {[
                      'bg-yellow-100 dark:bg-yellow-950/40 text-yellow-800 dark:text-yellow-200',
                      'bg-green-100 dark:bg-green-950/40 text-green-800 dark:text-green-200',
                      'bg-blue-100 dark:bg-blue-950/40 text-blue-800 dark:text-blue-200',
                      'bg-rose-100 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200'
                    ].map((col) => (
                      <button
                        key={col}
                        type="button"
                        onClick={() => setSelectedHighlight(col)}
                        className={`w-6 h-6 rounded-full border border-slate-200 ${col.split(' ')[0]} ${
                          selectedHighlight === col ? 'ring-2 ring-blue-500 scale-110' : ''
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    onClick={handleSaveNote}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5"
                  >
                    <Plus size={12} /> Save note entry
                  </button>
                </div>
              </div>
            </div>

            {/* Saved Notes Ledger */}
            <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
              <span className="text-[9px] font-bold text-indigo-500 uppercase tracking-widest block">Saved Archives</span>
              <h3 className="font-display text-sm font-extrabold text-slate-800 dark:text-white">Active Note Ledger</h3>

              <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                {notesList.map((note) => (
                  <div
                    key={note.id}
                    className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-2xl text-xs space-y-2 relative group"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-mono text-slate-400">{note.date}</span>
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => {
                            triggerNotification('PDF Export Triggered 📄', `Exporting note "${note.title}" as Board Syllabus PDF...`);
                          }}
                          className="p-1 text-slate-400 hover:text-blue-500 transition"
                          title="Export note as PDF"
                        >
                          <Download size={12} />
                        </button>
                        <button
                          onClick={() => handleDeleteNote(note.id)}
                          className="p-1 text-slate-400 hover:text-red-500 transition"
                          title="Remove from archive"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>

                    <h4 className="font-display text-xs font-bold text-slate-850 dark:text-white">{note.title}</h4>
                    <p className={`p-2.5 rounded-lg leading-relaxed text-[11px] ${note.highlightColor}`}>
                      {note.content}
                    </p>
                  </div>
                ))}

                {notesList.length === 0 && (
                  <div className="text-center text-xs text-slate-400 py-12">
                    No active study notes compiled. Create one on the left!
                  </div>
                )}
              </div>
            </div>

          </motion.div>
        )}

        {/* ======================================================== */}
        {/* TAB 7: ADMIN CONTROL PANEL & MODERATION LOGS */}
        {/* ======================================================== */}
        {activeTab === 'admin' && (
          <motion.div
            key="admin"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            
            {/* Toggles and options */}
            <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
              <span className="text-[9px] font-bold text-blue-600 dark:text-sky-400 uppercase tracking-widest flex items-center gap-1.5">
                <Settings size={12} /> Platform Administrators AI Cockpit
              </span>
              <h3 className="font-display text-sm font-extrabold text-slate-800 dark:text-white">AI Module System Configurations</h3>

              <div className="space-y-3.5 text-xs">
                {Object.entries(aiEnabledModules).map(([moduleName, enabled]) => (
                  <div key={moduleName} className="flex justify-between items-center p-3.5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850">
                    <div>
                      <span className="font-bold text-slate-700 dark:text-slate-300 block uppercase text-[10px]">
                        {moduleName === 'tutor' ? 'AI Doubt Solver Tutor' :
                         moduleName === 'planner' ? 'Automated Syllabus Daily Planner' :
                         moduleName === 'quizGen' ? 'Original Quiz MCQ Generator' :
                         moduleName === 'voicePlayback' ? 'Voice TTS scientific Helper' : 'Computer Vision smear analyzer'}
                      </span>
                      <span className="text-[10px] text-slate-400">Controls backend server-side microservice calls</span>
                    </div>

                    <button
                      onClick={() => {
                        setAiEnabledModules(prev => ({ ...prev, [moduleName]: !enabled }));
                        triggerNotification('Config Changed ⚙', `${moduleName.toUpperCase()} module toggled.`);
                      }}
                      className={`w-12 h-6 rounded-full transition-all ${
                        enabled ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-800'
                      } relative p-0.5`}
                    >
                      <span className={`w-5 h-5 rounded-full bg-white block transition-all ${
                        enabled ? 'translate-x-6' : 'translate-x-0'
                      }`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Moderation log and AI temperature parameters */}
            <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
              <span className="text-[9px] font-bold text-indigo-500 uppercase tracking-widest block">Audit Logs</span>
              <h3 className="font-display text-sm font-extrabold text-slate-800 dark:text-white">Safety Audits & Log Verification</h3>

              <div className="space-y-4 text-xs font-bold text-slate-500">
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-[10px]">
                    <label className="text-slate-400 uppercase">AI Generation Randomness (Temperature)</label>
                    <span className="font-mono text-indigo-600 dark:text-sky-400">{aiTemperature}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={aiTemperature}
                    onChange={(e) => setAiTemperature(Number(e.target.value))}
                    className="w-full"
                  />
                  <span className="text-[10px] text-slate-400 font-medium block">Lower temperature ensures highly conservative, standard board-text answers.</span>
                </div>

                <div className="space-y-2 border-t border-slate-150 dark:border-slate-800 pt-3">
                  <span className="text-[10px] text-slate-400 uppercase block">Recent Content Moderation logs</span>
                  
                  <div className="space-y-2 max-h-[200px] overflow-y-auto pr-1">
                    {moderationLogs.map((log) => (
                      <div key={log.id} className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-850 text-[10px]">
                        <div className="flex justify-between text-slate-400 font-mono">
                          <span>Timestamp: {log.timestamp}</span>
                          <span className="text-emerald-500">{log.action}</span>
                        </div>
                        <p className="text-slate-700 dark:text-slate-300 font-extrabold mt-1">Student doubt: "{log.query}"</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
};
