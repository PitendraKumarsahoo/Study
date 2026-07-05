/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Clock, Bookmark, BookmarkCheck, ArrowLeft, ArrowRight, CheckCircle, AlertTriangle, AlertCircle, Sparkles, HelpCircle
} from 'lucide-react';
import { Question } from '../../types';

interface TestActiveProps {
  testName: string;
  questions: Question[];
  onFinishTest: (userAnswers: Record<string, any>, timeTakenSeconds: number) => void;
  onExitTest: () => void;
}

export const TestActive: React.FC<TestActiveProps> = ({
  testName,
  questions,
  onFinishTest,
  onExitTest
}) => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, any>>({});
  const [bookmarkedQuestionIds, setBookmarkedQuestionIds] = useState<string[]>([]);
  const [timeRemaining, setTimeRemaining] = useState<number>(() => {
    // Sum estimated times or default
    return questions.reduce((acc, q) => acc + q.estimatedTimeSeconds, 0);
  });
  const [timeTaken, setTimeTaken] = useState<number>(0);
  const [isConfirmOpen, setIsConfirmOpen] = useState<boolean>(false);
  const [isTimerActive, setIsTimerActive] = useState<boolean>(true);

  // For subjective rating
  const [subjectiveRatingInput, setSubjectiveRatingInput] = useState<Record<string, number>>({});
  const [subjectiveAnswers, setSubjectiveAnswers] = useState<Record<string, string>>({});

  const activeQuestion = questions[currentIdx];

  // Increment timer every second
  useEffect(() => {
    let interval: any = null;
    if (isTimerActive) {
      interval = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            setIsTimerActive(false);
            clearInterval(interval);
            // Auto submit when time runs out
            onFinishTest(userAnswers, timeTaken + 1);
            return 0;
          }
          return prev - 1;
        });
        setTimeTaken((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerActive, userAnswers, timeTaken]);

  const toggleBookmark = (qId: string) => {
    setBookmarkedQuestionIds((prev) =>
      prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId]
    );
  };

  const handleSingleMcqSelect = (idx: number) => {
    setUserAnswers((prev) => ({
      ...prev,
      [activeQuestion.id]: idx
    }));
  };

  const handleMultiMcqSelect = (idx: number) => {
    const currentList: number[] = userAnswers[activeQuestion.id] || [];
    const newList = currentList.includes(idx)
      ? currentList.filter((x) => x !== idx)
      : [...currentList, idx];
    setUserAnswers((prev) => ({
      ...prev,
      [activeQuestion.id]: newList
    }));
  };

  const handleTrueFalseSelect = (val: boolean) => {
    setUserAnswers((prev) => ({
      ...prev,
      [activeQuestion.id]: val ? 0 : 1 // 0 is True, 1 is False usually
    }));
  };

  const handleMatchSelect = (leftIdx: number, rightIdx: number) => {
    const currentMatches: Record<number, number> = userAnswers[activeQuestion.id] || {};
    const newMatches = { ...currentMatches, [leftIdx]: rightIdx };
    setUserAnswers((prev) => ({
      ...prev,
      [activeQuestion.id]: newMatches
    }));
  };

  const handleFillBlankChange = (val: string) => {
    setUserAnswers((prev) => ({
      ...prev,
      [activeQuestion.id]: val
    }));
  };

  const handleSubjectiveSubmit = (typedText: string) => {
    setSubjectiveAnswers((prev) => ({
      ...prev,
      [activeQuestion.id]: typedText
    }));
    // Default self-rating to half-marks initially
    setSubjectiveRatingInput((prev) => ({
      ...prev,
      [activeQuestion.id]: Math.round(activeQuestion.marks / 2)
    }));
  };

  const handleSelfRateSelect = (rating: number) => {
    setSubjectiveRatingInput((prev) => ({
      ...prev,
      [activeQuestion.id]: rating
    }));
    setUserAnswers((prev) => ({
      ...prev,
      [activeQuestion.id]: {
        text: subjectiveAnswers[activeQuestion.id] || '',
        score: rating
      }
    }));
  };

  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8 pb-12 animate-fadeIn relative">
      {/* LEFT 3 COLUMNS: THE TEST CONTAINER */}
      <div className="lg:col-span-3 space-y-6">
        {/* TEST HEADER CARD */}
        <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-100 dark:border-slate-800 flex justify-between items-center shadow-sm">
          <div className="space-y-1">
            <h3 className="text-sm font-black text-slate-800 dark:text-white truncate max-w-[250px] sm:max-w-md">
              {testName}
            </h3>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              {activeQuestion.subject} • {activeQuestion.chapter || 'Section Evaluation'}
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Live Countdowns */}
            <div className="flex items-center gap-2 bg-red-500/10 text-red-500 px-3.5 py-1.5 rounded-xl text-xs font-bold font-mono">
              <Clock size={14} className="animate-pulse" />
              {formatTime(timeRemaining)}
            </div>

            <button
              onClick={() => toggleBookmark(activeQuestion.id)}
              className="p-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-blue-500 transition cursor-pointer"
            >
              {bookmarkedQuestionIds.includes(activeQuestion.id) ? (
                <BookmarkCheck size={18} className="text-blue-500 fill-blue-500" />
              ) : (
                <Bookmark size={18} />
              )}
            </button>
          </div>
        </div>

        {/* WORKSPACE & QUESTION DETAILS */}
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 space-y-6 shadow-md min-h-[400px] flex flex-col justify-between">
          <div className="space-y-6">
            {/* Tag lines & marks */}
            <div className="flex justify-between items-center">
              <span className="text-[9px] bg-blue-500/10 text-blue-500 px-2.5 py-1 rounded-full font-black uppercase tracking-wider">
                {activeQuestion.type.replace('_', ' ')} • {activeQuestion.difficulty}
              </span>
              <div className="flex items-center gap-3 text-[10px] text-slate-400 font-bold font-mono">
                <span>Marks: +{activeQuestion.marks}</span>
                {activeQuestion.negativeMarks > 0 && (
                  <span className="text-red-400">Neg: -{activeQuestion.negativeMarks}</span>
                )}
              </div>
            </div>

            {/* Microscopic visual helper for clinical identifications */}
            {activeQuestion.image && (
              <div className="rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-800 max-h-[220px] bg-slate-50 dark:bg-slate-950/40 flex justify-center items-center">
                <img
                  src={activeQuestion.image}
                  alt="Clinical Diagnostic Parameter"
                  referrerPolicy="no-referrer"
                  className="max-h-[220px] object-contain w-full"
                />
              </div>
            )}

            {/* Clinical query text */}
            <h4 className="text-sm sm:text-base font-black text-slate-800 dark:text-white leading-relaxed whitespace-pre-line">
              Q{currentIdx + 1}: {activeQuestion.question}
            </h4>

            {/* INPUT PANEL BASED ON QUESTION TYPE */}
            <div className="pt-2">
              {/* 1. SINGLE MCQ, IMAGE_BASED, CLINICAL_SCENARIO, ETC. */}
              {(activeQuestion.type === 'single_mcq' ||
                activeQuestion.type === 'assertion_reason' ||
                activeQuestion.type === 'instrument_id' ||
                activeQuestion.type === 'case_study' ||
                activeQuestion.type === 'lab_scenario' ||
                activeQuestion.type === 'report_interpretation' ||
                activeQuestion.type === 'image_based') &&
                activeQuestion.options && (
                  <div className="space-y-2.5">
                    {activeQuestion.options.map((opt, i) => {
                      const isSelected = userAnswers[activeQuestion.id] === i;
                      return (
                        <button
                          key={i}
                          onClick={() => handleSingleMcqSelect(i)}
                          className={`w-full text-left p-4 rounded-2xl border text-xs font-semibold transition flex items-center justify-between cursor-pointer ${
                            isSelected
                              ? 'bg-blue-500/10 border-blue-500 text-blue-600 dark:text-blue-400 font-black'
                              : 'bg-slate-50 dark:bg-slate-950 border-slate-200/60 dark:border-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          <span>{opt}</span>
                          <span className="w-5 h-5 rounded-full border border-slate-300 dark:border-slate-700 flex items-center justify-center text-[10px]">
                            {isSelected ? '●' : ''}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

              {/* 2. MULTIPLE MCQ */}
              {activeQuestion.type === 'multi_mcq' && activeQuestion.options && (
                <div className="space-y-2.5">
                  <div className="p-2 bg-blue-50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 text-[10px] text-blue-600 dark:text-blue-400 rounded-xl font-bold mb-3 flex items-center gap-1.5">
                    <AlertCircle size={12} /> This is a multiple-correct question. Select all options that apply.
                  </div>
                  {activeQuestion.options.map((opt, i) => {
                    const currentList: number[] = userAnswers[activeQuestion.id] || [];
                    const isSelected = currentList.includes(i);
                    return (
                      <button
                        key={i}
                        onClick={() => handleMultiMcqSelect(i)}
                        className={`w-full text-left p-4 rounded-2xl border text-xs font-semibold transition flex items-center justify-between cursor-pointer ${
                          isSelected
                            ? 'bg-blue-500/10 border-blue-500 text-blue-600 dark:text-blue-400 font-black'
                            : 'bg-slate-50 dark:bg-slate-950 border-slate-200/60 dark:border-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <span>{opt}</span>
                        <span className="w-5 h-5 rounded-md border border-slate-300 dark:border-slate-700 flex items-center justify-center text-[10px]">
                          {isSelected ? '✓' : ''}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* 3. TRUE / FALSE */}
              {activeQuestion.type === 'true_false' && (
                <div className="grid grid-cols-2 gap-4">
                  {[true, false].map((val, i) => {
                    const isSelected = userAnswers[activeQuestion.id] === (val ? 0 : 1);
                    return (
                      <button
                        key={i}
                        onClick={() => handleTrueFalseSelect(val)}
                        className={`py-6 rounded-3xl border text-sm font-black transition flex flex-col items-center gap-2 cursor-pointer ${
                          isSelected
                            ? 'bg-blue-500/10 border-blue-500 text-blue-600 dark:text-blue-400'
                            : 'bg-slate-50 dark:bg-slate-950 border-slate-200/60 dark:border-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <span className="text-xl">{val ? '✓' : '✗'}</span>
                        <span>{val ? 'TRUE' : 'FALSE'}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* 4. FILL IN THE BLANKS */}
              {activeQuestion.type === 'fill_blanks' && (
                <div className="space-y-2">
                  <input
                    type="text"
                    value={userAnswers[activeQuestion.id] || ''}
                    onChange={(e) => handleFillBlankChange(e.target.value)}
                    placeholder="Type your diagnostic term here (case insensitive)..."
                    className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs font-semibold text-slate-700 dark:text-slate-300 focus:outline-none focus:border-blue-500"
                  />
                  <span className="text-[10px] text-slate-400 block leading-normal italic">
                    Note: Complete spelling counts. Double check chemical abbreviations before navigation.
                  </span>
                </div>
              )}

              {/* 5. MATCH THE FOLLOWING */}
              {activeQuestion.type === 'match_following' &&
                activeQuestion.matchLeft &&
                activeQuestion.matchRight && (
                  <div className="space-y-4">
                    <div className="p-3 bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/30 text-[10px] text-indigo-600 dark:text-indigo-400 rounded-xl font-bold flex items-center gap-1.5">
                      <HelpCircle size={12} /> Select the corresponding correct match on the right for each left reagent.
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Left list with drop downs for right selection */}
                      <div className="space-y-3">
                        {activeQuestion.matchLeft.map((leftText, leftIdx) => {
                          const matchedIdx = (userAnswers[activeQuestion.id] || {})[leftIdx];
                          return (
                            <div
                              key={leftIdx}
                              className="p-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl flex items-center justify-between"
                            >
                              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                                {leftIdx + 1}. {leftText}
                              </span>

                              <select
                                value={matchedIdx !== undefined ? matchedIdx : ''}
                                onChange={(e) =>
                                  handleMatchSelect(
                                    leftIdx,
                                    e.target.value !== '' ? parseInt(e.target.value, 10) : -1
                                  )
                                }
                                className="px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-[10px] font-black text-slate-600 dark:text-slate-300 focus:outline-none focus:border-blue-500 cursor-pointer"
                              >
                                <option value="">-- Choose Match --</option>
                                {activeQuestion.matchRight!.map((rightText, rightIdx) => (
                                  <option key={rightIdx} value={rightIdx}>
                                    {rightText}
                                  </option>
                                ))}
                              </select>
                            </div>
                          );
                        })}
                      </div>

                      {/* Right list reference items (randomized) */}
                      <div className="p-4 bg-slate-50/50 dark:bg-slate-950/20 rounded-2xl border border-slate-100 dark:border-slate-800/50 flex flex-col justify-center space-y-2.5">
                        <span className="text-[9px] uppercase font-black tracking-widest text-slate-400 block mb-1">
                          Options Pool
                        </span>
                        {activeQuestion.matchRight.map((rightText, i) => (
                          <div
                            key={i}
                            className="px-3.5 py-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-2"
                          >
                            <span className="w-4 h-4 rounded-full bg-slate-100 dark:bg-slate-800 text-[9px] font-bold text-slate-400 flex items-center justify-center">
                              {String.fromCharCode(65 + i)}
                            </span>
                            <span>{rightText}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

              {/* 6. SUBJECTIVE QUESTIONS (SHORT / LONG) */}
              {(activeQuestion.type === 'subjective_short' ||
                activeQuestion.type === 'subjective_long') && (
                <div className="space-y-4 animate-fadeIn">
                  {!subjectiveAnswers[activeQuestion.id] ? (
                    <div className="space-y-3">
                      <div className="p-3 bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30 text-[10px] text-amber-600 dark:text-amber-400 rounded-xl font-bold flex items-center gap-1.5">
                        <AlertTriangle size={12} /> This is a written descriptive task. Type your outline below, then self-rate using the board scoring rubric.
                      </div>
                      <textarea
                        rows={8}
                        placeholder="Draft your detailed answer. Mention core principles, reagents, specific clinical parameters, and classifications..."
                        className="w-full p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs font-semibold text-slate-700 dark:text-slate-300 focus:outline-none focus:border-blue-500 leading-relaxed font-sans"
                        id={`subjective_area_${activeQuestion.id}`}
                      />
                      <button
                        onClick={() => {
                          const el = document.getElementById(
                            `subjective_area_${activeQuestion.id}`
                          ) as HTMLTextAreaElement;
                          if (el && el.value.trim()) {
                            handleSubjectiveSubmit(el.value.trim());
                          }
                        }}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                      >
                        Submit Response for Self-Rating <ArrowRight size={12} />
                      </button>
                    </div>
                  ) : (
                    <div className="p-5 bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/15 rounded-2xl space-y-4">
                      <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                        <CheckCircle size={14} />
                        <span className="text-[10px] font-black uppercase tracking-wider">
                          Board Evaluator Rubric & Model Answer
                        </span>
                      </div>

                      <div className="space-y-3">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                          Ideal Scoring Points:
                        </span>
                        <div className="p-4 bg-white dark:bg-slate-950 rounded-xl border border-slate-200/60 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line font-medium">
                          {activeQuestion.explanation}
                        </div>
                      </div>

                      {/* Self Rating Picker */}
                      <div className="space-y-3 pt-2">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                          Compare & Grade Your Answer (Marks: 0 to {activeQuestion.marks})
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {Array.from({ length: activeQuestion.marks + 1 }).map((_, rating) => (
                            <button
                              key={rating}
                              onClick={() => handleSelfRateSelect(rating)}
                              className={`w-9 h-9 rounded-xl border text-xs font-black transition cursor-pointer flex items-center justify-center ${
                                subjectiveRatingInput[activeQuestion.id] === rating
                                  ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                                  : 'bg-white dark:bg-slate-900 border-slate-200 hover:bg-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                              }`}
                            >
                              {rating}
                            </button>
                          ))}
                        </div>
                        <p className="text-[10px] text-slate-400 leading-normal italic">
                          Selected self-rating: <span className="font-bold text-blue-500">{subjectiveRatingInput[activeQuestion.id] || 0}</span> out of {activeQuestion.marks} marks.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* EXTRAS CARD FOOTER NAVIGATION */}
          <div className="flex justify-between items-center pt-6 border-t border-slate-100 dark:border-slate-800 mt-8">
            <button
              onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
              disabled={currentIdx === 0}
              className={`px-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 text-slate-600 dark:text-slate-400 text-xs font-bold rounded-xl transition flex items-center gap-1 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed`}
            >
              <ArrowLeft size={13} />
              Previous
            </button>

            {currentIdx < questions.length - 1 ? (
              <button
                onClick={() => setCurrentIdx((prev) => prev + 1)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition flex items-center gap-1 cursor-pointer"
              >
                Next Question
                <ArrowRight size={13} />
              </button>
            ) : (
              <button
                onClick={() => setIsConfirmOpen(true)}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black rounded-xl shadow-md transition flex items-center gap-1 cursor-pointer"
              >
                Finish Assessment
                <CheckCircle size={13} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT SIDEBAR: QUESTION GRID PANEL */}
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 space-y-4 shadow-sm">
          <div className="space-y-1">
            <h4 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider">
              Assessment Matrix
            </h4>
            <p className="text-[10px] text-slate-400 font-medium">Click any cell to navigate directly.</p>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {questions.map((q, i) => {
              const isCurrent = currentIdx === i;
              const isAnswered = userAnswers[q.id] !== undefined;
              const isBookmarked = bookmarkedQuestionIds.includes(q.id);

              let bgStyle = 'bg-slate-50 dark:bg-slate-950 text-slate-400 border-transparent';
              if (isAnswered) bgStyle = 'bg-emerald-500/10 border-emerald-500 text-emerald-600 dark:text-emerald-400';
              if (isBookmarked) bgStyle = 'bg-amber-500/10 border-amber-500 text-amber-600 dark:text-amber-400';
              if (isCurrent) bgStyle = 'bg-blue-600 border-blue-600 text-white shadow-sm';

              return (
                <button
                  key={i}
                  onClick={() => setCurrentIdx(i)}
                  className={`h-9 rounded-xl border text-xs font-bold transition flex items-center justify-center cursor-pointer ${bgStyle}`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-100/50 dark:border-slate-800/50 flex flex-col gap-2">
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
              <span className="w-2.5 h-2.5 rounded bg-blue-600 inline-block" /> Current Question
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
              <span className="w-2.5 h-2.5 rounded bg-emerald-500/20 border border-emerald-500 inline-block" /> Answered Questions
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
              <span className="w-2.5 h-2.5 rounded bg-amber-500/20 border border-amber-500 inline-block" /> Flagged for Review
            </div>
          </div>
        </div>

        {/* RISK WARNINGS */}
        <div className="p-4 bg-rose-500/5 border border-rose-500/10 rounded-2xl space-y-2 text-xs">
          <span className="font-bold text-rose-500 flex items-center gap-1 uppercase text-[9px] tracking-wider">
            <AlertTriangle size={12} />
            Negative Scoring Warning
          </span>
          <p className="text-slate-500 leading-relaxed text-[10px]">
            This exam simulation replicates board negative markings. Avoid random guesses. Leave complex items blank if uncertain to shield your rank.
          </p>
        </div>

        <button
          onClick={() => {
            if (confirm('Are you sure you want to terminate this test? All active progress will be lost.')) {
              onExitTest();
            }
          }}
          className="w-full py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-xl text-xs transition cursor-pointer"
        >
          Abandon Evaluation Run
        </button>
      </div>

      {/* CONFIRMATION SUBMISSION MODAL OVERLAY */}
      {isConfirmOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 max-w-sm w-full p-6 space-y-5 text-center shadow-2xl">
            <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-full flex items-center justify-center mx-auto text-xl font-bold animate-bounce">
              📋
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-black text-slate-800 dark:text-white leading-tight">Submit Diagnostic Answer Sheet?</h4>
              <p className="text-xs text-slate-400 leading-normal">
                You have answered {Object.keys(userAnswers).length} out of {questions.length} questions. Are you ready to compile score reports and record metrics?
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setIsConfirmOpen(false)}
                className="py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-xl transition cursor-pointer"
              >
                No, Keep Editing
              </button>
              <button
                onClick={() => {
                  setIsConfirmOpen(false);
                  onFinishTest(userAnswers, timeTaken);
                }}
                className="py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-black rounded-xl transition cursor-pointer"
              >
                Yes, Submit Sheet
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
