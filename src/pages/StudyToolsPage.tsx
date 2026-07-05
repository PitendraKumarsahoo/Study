/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import {
  Clock, Play, Pause, RotateCcw, Layers, HelpCircle, FileText, Download,
  Check, Award, Sparkles, BookOpen, MessageCircle, RefreshCw
} from 'lucide-react';
import { ConceptMapper } from '../components/ConceptMapper';

// Quick Recall Flashcards dataset
const quickRecallCards = [
  {
    id: 'qr_1',
    subjectId: 'sub_hematology',
    front: 'Anisocytosis',
    back: 'Significant variation in Red Blood Cell size. Identified on a peripheral blood smear under a microscope. Associated with various types of anemia, especially iron deficiency anemia.',
    boxNumber: 1,
    isEasy: false
  },
  {
    id: 'qr_2',
    subjectId: 'sub_hematology',
    front: 'Poikilocytosis',
    back: 'Significant variation in Red Blood Cell shape (e.g., sickle-shaped, teardrop, ovalocytes). Evaluated under 100x oil immersion microscopy. Points to specific blood dyscrasias.',
    boxNumber: 1,
    isEasy: false
  },
  {
    id: 'qr_3',
    subjectId: 'sub_microbiology',
    front: 'Gram Staining Procedure',
    back: 'Key Bacteriology procedure: 1. Crystal Violet (Primary stain - 1 min) -> 2. Gram\'s Iodine (Mordant - 1 min) -> 3. Acetone/Alcohol (Decolorizer - 5-10 sec) -> 4. Safranin (Counterstain - 30 sec). Washing with water in between.',
    boxNumber: 1,
    isEasy: false
  },
  {
    id: 'qr_4',
    subjectId: 'sub_microbiology',
    front: 'Acid-Fast Bacilli (AFB) / ZN Stain',
    back: 'Used to identify Mycobacterium tuberculosis: 1. Carbol Fuchsin (with gentle heat to melt wax) -> 2. 20% Sulfuric Acid (Decolorizer) -> 3. Methylene Blue (Counterstain). Acid-fast bacteria stain bright red against blue background.',
    boxNumber: 1,
    isEasy: false
  },
  {
    id: 'qr_5',
    subjectId: 'sub_microbiology',
    front: 'Widal Slide Agglutination Test',
    back: 'Diagnostic screening for Typhoid fever (Salmonella enterica serovars typhi). Mix patient serum with Salmonella O and H antigens on a slide. Agglutination within 1-2 minutes indicates active immune response.',
    boxNumber: 1,
    isEasy: false
  },
  {
    id: 'qr_6',
    subjectId: 'sub_hematology',
    front: 'Reticulocyte Count',
    back: 'Evaluates bone marrow erythropoiesis. Uses supravital stain (New Methylene Blue or Brilliant Cresyl Blue) mixed with whole blood (1:1 ratio) for 15 mins. Immature RBCs with ribosomal networks are counted per 1000 RBCs.',
    boxNumber: 1,
    isEasy: false
  },
  {
    id: 'qr_7',
    subjectId: 'sub_hematology',
    front: 'Leishman\'s Blood Smear Staining',
    back: 'Romanowsky stain method: 1. Cover dry smear with Leishman stain for 2 mins (Fixation with acetone-free methanol) -> 2. Add twice the volume of pH 6.8 phosphate buffer and mix by blowing gently for 8 mins -> 3. Wash with water.',
    boxNumber: 1,
    isEasy: false
  }
];

export const StudyToolsPage: React.FC = () => {
  const {
    currentPage,
    setCurrentPage,
    timerSeconds,
    isTimerRunning,
    setIsTimerRunning,
    resetTimer,
    timerMode,
    setTimerMode,
    notes,
    diagrams,
    flashcards,
    customTopics,
    triggerNotification,
    addXp,
    user,
    setUser
  } = useApp();

  // Flashcards state
  const [currentFcIdx, setCurrentFcIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedDeckType, setSelectedDeckType] = useState<string>('default'); // 'default' or a custom topic ID

  // Diagrams annotation focus
  const [activeLabelIdx, setActiveLabelIdx] = useState<number | null>(null);

  const aiGeneratedTopicsWithFlashcards = customTopics?.filter(
    (ct: any) => ct.originalLesson?.learningTools?.flashcards && ct.originalLesson.learningTools.flashcards.length > 0
  ) || [];

  const selectedCustomTopic = aiGeneratedTopicsWithFlashcards.find((t: any) => t.id === selectedDeckType);
  const activeDeckCards = selectedDeckType === 'quick_recall'
    ? quickRecallCards
    : selectedCustomTopic 
    ? selectedCustomTopic.originalLesson.learningTools.flashcards.map((fc: any, index: number) => ({
        id: `custom_${selectedCustomTopic.id}_${index}`,
        front: fc.front,
        back: fc.back,
        boxNumber: 1,
        isEasy: false
      }))
    : flashcards;

  if (
    currentPage !== 'notes' &&
    currentPage !== 'pdf_notes' &&
    currentPage !== 'diagrams' &&
    currentPage !== 'flashcards' &&
    currentPage !== 'concept_mapper' &&
    currentPage !== 'downloads' &&
    currentPage !== 'study_timer' &&
    currentPage !== 'daily_planner'
  ) {
    return null;
  }

  // Timer helper formatting
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  const handleFlashcardReview = (isEasy: boolean) => {
    setIsFlipped(false);
    addXp(40);
    triggerNotification('Card Synced 🗲', `Card marked: ${isEasy ? 'Easy (Box 2)' : 'Hard (Box 1)'}. +40 XP`);
    setTimeout(() => {
      setCurrentFcIdx((prev) => (prev + 1) % activeDeckCards.length);
    }, 200);
  };

  return (
    <div className="space-y-8 pb-24">
      
      {/* ================================================= */}
      {/* 1. FOCUS STUDY TIMER (POMODORO) */}
      {/* ================================================= */}
      {currentPage === 'study_timer' && (
        <div className="max-w-md mx-auto bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 text-center space-y-8 shadow-xl">
          <div className="space-y-3">
            <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-950 p-3 rounded-2xl border border-slate-100 dark:border-slate-800 text-xs font-bold">
              <span className="text-slate-500 dark:text-slate-400">Total Study Points</span>
              <span className="text-blue-600 dark:text-sky-400 font-extrabold flex items-center gap-1">
                <Award size={14} className="text-amber-500 fill-amber-500" />
                {user?.studyPoints ?? 0} pts
              </span>
            </div>
            
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full inline-block">
                {timerMode === 'focus' ? '🍅 Deep Focus Mode' : '☕ Restorative Break Mode'}
              </span>
              <h3 className="font-display text-lg font-bold text-slate-800 dark:text-white">DMLT Pomodoro Engine</h3>
              <p className="text-[10px] text-slate-400">Maintains peak mental focus during difficult histology reviews.</p>
            </div>
          </div>

          {/* Big countdown display */}
          <div className="relative w-48 h-48 mx-auto flex items-center justify-center rounded-full border-4 border-slate-100 dark:border-slate-800">
            {isTimerRunning && (
              <div className="absolute inset-2 bg-blue-500/5 rounded-full animate-ping" />
            )}
            <div className="space-y-1 z-10">
              <span className="font-display text-4xl sm:text-5xl font-extrabold text-slate-800 dark:text-white tracking-tight leading-none block">
                {formatTime(timerSeconds)}
              </span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Remaining</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col gap-3">
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setIsTimerRunning(!isTimerRunning)}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-lg shadow-blue-500/10 transition-all flex items-center gap-2"
              >
                {isTimerRunning ? <Pause size={14} /> : <Play size={14} />}
                {isTimerRunning ? 'Pause Engine' : 'Resume Timer'}
              </button>
              <button
                onClick={resetTimer}
                className="p-2.5 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-xl transition"
              >
                <RotateCcw size={14} />
              </button>
            </div>

            {timerMode === 'focus' && (
              <button
                onClick={() => {
                  if (!user) return;
                  setIsTimerRunning(false);
                  addXp(150);
                  setUser({
                    ...user,
                    studyTimeMinutes: user.studyTimeMinutes + 25,
                    studyPoints: (user.studyPoints || 0) + 15
                  });
                  resetTimer();
                  triggerNotification('Goal Achieved! 🏆', 'Claimed 25 minutes of focus! +150 XP & +15 Study Points');
                }}
                className="mx-auto w-fit px-4 py-1.5 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 text-[10px] font-extrabold rounded-lg border border-emerald-100 dark:border-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 transition-all flex items-center gap-1"
              >
                <Sparkles size={11} className="text-emerald-500" />
                Instantly Complete Session & Claim Reward (+15 pts)
              </button>
            )}
          </div>

          {/* Preset fast selectors */}
          <div className="flex justify-center gap-2 pt-2 text-[10px] font-bold">
            <button
              onClick={() => {
                setTimerMode('focus');
                setIsTimerRunning(false);
                resetTimer();
              }}
              className={`px-3 py-1.5 rounded-lg border transition ${
                timerMode === 'focus'
                  ? 'border-blue-500 text-blue-500'
                  : 'border-slate-200 text-slate-400 hover:border-slate-300'
              }`}
            >
              Focus (25m)
            </button>
            <button
              onClick={() => {
                setTimerMode('break');
                setIsTimerRunning(false);
                resetTimer();
              }}
              className={`px-3 py-1.5 rounded-lg border transition ${
                timerMode === 'break'
                  ? 'border-emerald-500 text-emerald-500'
                  : 'border-slate-200 text-slate-400 hover:border-slate-300'
              }`}
            >
              Short Break (5m)
            </button>
          </div>
        </div>
      )}

      {/* ================================================= */}
      {/* 2. INTERACTIVE ANNOTATED DIAGRAMS */}
      {/* ================================================= */}
      {currentPage === 'diagrams' && (
        <div className="space-y-6 max-w-4xl mx-auto">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Annotated Laboratory Diagrams</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Interactive clinical biology diagrams. Click on any label callout to reveal diagnostic nuclear definitions.
            </p>
          </div>

          {diagrams.map((diag) => (
            <div
              key={diag.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-xl items-start"
            >
              {/* Graphic container with hover pins */}
              <div className="lg:col-span-7 space-y-4">
                <div className="relative rounded-2xl overflow-hidden border border-slate-200/60 shadow-inner bg-slate-50">
                  <img
                    src={diag.imageUrl}
                    alt={diag.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-80 object-cover opacity-80"
                  />
                  
                  {/* Overlay labels pins */}
                  {diag.labels.map((lbl, idx) => (
                    <button
                      key={idx}
                      style={{ left: `${lbl.x}%`, top: `${lbl.y}%` }}
                      onClick={() => {
                        setActiveLabelIdx(idx);
                        triggerNotification('Marker Inspected 🔍', lbl.text.split('(')[0]);
                      }}
                      className={`absolute w-5 h-5 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center text-[10px] font-bold border shadow-md transition-all ${
                        activeLabelIdx === idx
                          ? 'bg-blue-600 border-white text-white scale-110 ring-4 ring-blue-500/20'
                          : 'bg-white border-blue-500 text-blue-600 hover:scale-105'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
                <span className="text-[10px] text-slate-400 font-bold block text-center uppercase tracking-widest">
                  WBC Differential Morphology Diagram Grid
                </span>
              </div>

              {/* Descriptions sidebar */}
              <div className="lg:col-span-5 space-y-4 flex flex-col justify-between h-full">
                <div className="space-y-2">
                  <h3 className="font-display text-sm sm:text-base font-bold text-slate-800 dark:text-white">{diag.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{diag.explanation}</p>
                </div>

                {/* Inspect Details panel */}
                <div className="p-4 bg-slate-50 dark:bg-slate-950/40 rounded-2xl border border-slate-100 dark:border-slate-800/80 min-h-[140px] flex flex-col justify-center">
                  {activeLabelIdx !== null ? (
                    <div className="space-y-1.5">
                      <span className="text-[9px] font-bold text-blue-500 uppercase tracking-widest block">
                        Inspecting Cell Marker #{activeLabelIdx + 1}
                      </span>
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
                        {diag.labels[activeLabelIdx].text.split('(')[0]}
                      </p>
                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        ({diag.labels[activeLabelIdx].text.split('(')[1] || 'Details pending clinical review.'}
                      </p>
                    </div>
                  ) : (
                    <div className="text-center text-xs text-slate-400 space-y-2 py-4">
                      <HelpCircle size={20} className="mx-auto text-slate-300" />
                      <p>Tap any numbered pin on the cellular diagram to inspect chromatin nuclei descriptions.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ================================================= */}
      {/* 3. LEITNER REVISION FLASHCARDS */}
      {/* ================================================= */}
      {currentPage === 'flashcards' && (
        <div className="max-w-md mx-auto space-y-6">
          <div className="space-y-1.5 text-center">
            <h2 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Active Flashcards Ledger</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Uses Spaced Repetition algorithms. Select a standard or AI-generated topic deck to begin.
            </p>
          </div>

          {/* Deck selector dropdown if there are any AI-generated flashcards */}
          <div className="space-y-1">
            <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
              Choose Study Deck
            </label>
            <select
              value={selectedDeckType}
              onChange={(e) => {
                setSelectedDeckType(e.target.value);
                setCurrentFcIdx(0);
                setIsFlipped(false);
              }}
              className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-700 dark:text-slate-200 font-medium focus:outline-none focus:border-blue-500 cursor-pointer shadow-sm"
            >
              <option value="default">Default Syllabus Flashcards (Mock)</option>
              <option value="quick_recall">⚡ Quick Recall: Terminology & Lab Procedures (High Yield)</option>
              {aiGeneratedTopicsWithFlashcards.map((ct: any) => (
                <option key={ct.id} value={ct.id}>
                  ✨ AI-Generated: {ct.name} ({ct.originalLesson.learningTools.flashcards.length} cards)
                </option>
              ))}
            </select>
          </div>

          {/* Flashcard item flip card */}
          {activeDeckCards && activeDeckCards.length > 0 ? (
            <div className="perspective-[1000px]">
              <motion.div
                onClick={() => setIsFlipped(!isFlipped)}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.4 }}
                className="relative w-full h-64 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl cursor-pointer preserve-3d"
              >
                {/* Front side card */}
                <div className={`absolute inset-0 p-8 flex flex-col justify-between backface-hidden ${isFlipped ? 'pointer-events-none opacity-0' : ''}`}>
                  <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    <span>{selectedDeckType === 'quick_recall' ? '⚡ Quick Recall Term' : 'Syllabus Flashcard'}</span>
                    <span>Box {activeDeckCards[currentFcIdx]?.boxNumber || 1}</span>
                  </div>
                  <h4 className="font-display text-sm sm:text-base font-bold text-slate-800 dark:text-white text-center leading-relaxed">
                    {activeDeckCards[currentFcIdx]?.front}
                  </h4>
                  <span className="text-[10px] font-bold text-blue-500 text-center uppercase tracking-wider animate-pulse">
                    Click to reveal answers
                  </span>
                </div>

                {/* Back side card */}
                <div
                  style={{ transform: 'rotateY(180deg)' }}
                  className={`absolute inset-0 p-8 flex flex-col justify-between bg-slate-900 text-white rounded-3xl backface-hidden ${!isFlipped ? 'pointer-events-none opacity-0' : ''}`}
                >
                  <div className="flex justify-between items-center text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
                    <span>{selectedDeckType === 'quick_recall' ? '⚡ Recall Answer & Procedure' : 'Answer Slate'}</span>
                    <span>Box {activeDeckCards[currentFcIdx]?.boxNumber || 1}</span>
                  </div>
                  <p className="text-xs font-semibold text-center leading-relaxed text-slate-200">
                    {activeDeckCards[currentFcIdx]?.back}
                  </p>
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleFlashcardReview(false);
                      }}
                      className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-[10px] font-bold rounded-lg transition"
                    >
                      Mark Hard (Box 1)
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleFlashcardReview(true);
                      }}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold rounded-lg transition"
                    >
                      Mark Easy (Box 2)
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          ) : (
            <div className="text-center py-8 text-xs text-slate-400">
              No flashcards available in this deck.
            </div>
          )}
        </div>
      )}

      {/* ================================================= */}
      {/* 4. NOTES & SYLLABUS PDFS DOWNLOADS */}
      {/* ================================================= */}
      {(currentPage === 'notes' || currentPage === 'pdf_notes' || currentPage === 'downloads') && (
        <div className="space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-800 dark:text-white">
              {currentPage === 'notes' && 'Notes Archive'}
              {currentPage === 'pdf_notes' && 'Board PDF Notes directory'}
              {currentPage === 'downloads' && 'Syllabus Download centers'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Download secure, state-certified PDF summary papers matching official laboratory techniques.
            </p>
          </div>

          <div className="space-y-3">
            {notes.map((note) => (
              <div
                key={note.id}
                className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 flex justify-between items-center gap-4 text-xs"
              >
                <div className="space-y-0.5">
                  <span className="text-[9px] font-bold text-blue-500 uppercase tracking-wider bg-blue-50 dark:bg-blue-950/30 px-2 py-0.5 rounded">
                    {note.type} DOCUMENT
                  </span>
                  <h4 className="font-display font-bold text-slate-800 dark:text-white leading-snug">
                    {note.title}
                  </h4>
                  <p className="text-[10px] text-slate-400 font-semibold">Size: {note.fileSize} • Read count: {note.readCount}</p>
                </div>

                <button
                  onClick={() => {
                    addXp(30);
                    triggerNotification('Document Saved 📂', `File downloaded to device storage: ${note.title}`);
                  }}
                  className="p-2.5 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 rounded-xl hover:bg-blue-100 transition flex items-center justify-center"
                >
                  <Download size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================================================= */}
      {/* 5. D3 CONCEPT MAPPER TOOL */}
      {/* ================================================= */}
      {currentPage === 'concept_mapper' && (
        <ConceptMapper />
      )}

    </div>
  );
};
