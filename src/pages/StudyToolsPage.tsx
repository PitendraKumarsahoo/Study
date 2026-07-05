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
    triggerNotification,
    addXp
  } = useApp();

  // Flashcards state
  const [currentFcIdx, setCurrentFcIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Diagrams annotation focus
  const [activeLabelIdx, setActiveLabelIdx] = useState<number | null>(null);

  if (
    currentPage !== 'notes' &&
    currentPage !== 'pdf_notes' &&
    currentPage !== 'diagrams' &&
    currentPage !== 'flashcards' &&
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
      setCurrentFcIdx((prev) => (prev + 1) % flashcards.length);
    }, 200);
  };

  return (
    <div className="space-y-8 pb-24">
      
      {/* ================================================= */}
      {/* 1. FOCUS STUDY TIMER (POMODORO) */}
      {/* ================================================= */}
      {currentPage === 'study_timer' && (
        <div className="max-w-md mx-auto bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 text-center space-y-8 shadow-xl">
          <div className="space-y-1.5">
            <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full inline-block">
              {timerMode === 'focus' ? '🍅 Deep Focus Mode' : '☕ Restorative Break Mode'}
            </span>
            <h3 className="font-display text-lg font-bold text-slate-800 dark:text-white">DMLT Pomodoro Engine</h3>
            <p className="text-[10px] text-slate-400">Maintains peak mental focus during difficult histology reviews.</p>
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
              Uses Leitner Spaced Repetition algorithms. Box 1 cards repeat daily, Box 2 cards repeat weekly.
            </p>
          </div>

          {/* Flashcard item flip card */}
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
                  <span>Syllabus Flashcard</span>
                  <span>Box {flashcards[currentFcIdx].boxNumber}</span>
                </div>
                <h4 className="font-display text-sm sm:text-base font-bold text-slate-800 dark:text-white text-center leading-relaxed">
                  {flashcards[currentFcIdx].front}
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
                  <span>Answer Slate</span>
                  <span>Box {flashcards[currentFcIdx].boxNumber}</span>
                </div>
                <p className="text-xs font-semibold text-center leading-relaxed text-slate-200">
                  {flashcards[currentFcIdx].back}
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

    </div>
  );
};
