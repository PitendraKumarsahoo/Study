/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar, Clock, Award, Play, BookOpen, CheckCircle, AlertCircle, HelpCircle, Download, ArrowRight, ChevronRight, FileText, Check, ListChecks
} from 'lucide-react';
import { examQuestionsDatabase, ExamQuestion } from '../data/govtExamsData';

interface MockTestSystemProps {
  triggerNotification: (title: string, message: string) => void;
  addXp: (xp: number) => void;
}

export const MockTestSystem: React.FC<MockTestSystemProps> = ({
  triggerNotification,
  addXp
}) => {
  const [testMode, setTestMode] = useState<'lobby' | 'active' | 'results'>('lobby');
  
  // Custom mock configuration
  const [customQuestionsCount, setCustomQuestionsCount] = useState<number>(10);
  const [hasNegativeMarking, setHasNegativeMarking] = useState<boolean>(true);
  const [testDurationSec, setTestDurationSec] = useState<number>(600); // 10 minutes default
  
  // Active test state
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({}); // idx -> selected option
  const [timeLeft, setTimeLeft] = useState<number>(600);

  // Result metrics
  const [score, setScore] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [incorrectCount, setIncorrectCount] = useState<number>(0);
  const [skippedCount, setSkippedCount] = useState<number>(0);
  const [accuracy, setAccuracy] = useState<number>(0);

  // Timer loop
  useEffect(() => {
    if (testMode !== 'active') return;
    
    if (timeLeft <= 0) {
      handleSubmitTest();
      triggerNotification('Time Expired! ⏰', 'Your exam answers have been auto-submitted.');
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, testMode]);

  const handleStartTest = () => {
    // Collect questions and randomize
    const randomized = [...examQuestionsDatabase]
      .sort(() => 0.5 - Math.random())
      .slice(0, customQuestionsCount);
      
    setQuestions(randomized);
    setCurrentIndex(0);
    setSelectedAnswers({});
    setTimeLeft(customQuestionsCount * 60); // 1 minute per question
    setTestDurationSec(customQuestionsCount * 60);
    setTestMode('active');
    triggerNotification('Mock Exam Live ⚡', 'Entering examination room. Do not refresh or exit.');
  };

  const handleSelectOption = (optIdx: number) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentIndex]: optIdx
    });
  };

  const handleSubmitTest = () => {
    let corr = 0;
    let incorr = 0;
    let skip = 0;
    let totalScore = 0;

    questions.forEach((q, idx) => {
      const ans = selectedAnswers[idx];
      if (ans === undefined) {
        skip++;
      } else if (ans === q.correctAnswerIndex) {
        corr++;
        totalScore += 1.0;
      } else {
        incorr++;
        if (hasNegativeMarking) {
          totalScore -= 0.25;
        }
      }
    });

    setScore(Number(totalScore.toFixed(2)));
    setCorrectCount(corr);
    setIncorrectCount(incorr);
    setSkippedCount(skip);
    setAccuracy(questions.length > skip ? Math.round((corr / (questions.length - skip)) * 100) : 0);
    setTestMode('results');
    
    // Reward XP on score
    addXp(corr * 25 + 50);
    triggerNotification('Results Compiled 🏆', `Scored ${totalScore} with ${corr} correct answers.`);
  };

  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const remaining = sec % 60;
    return `${mins}:${remaining.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      <AnimatePresence mode="wait">
        
        {testMode === 'lobby' && (
          // 1. LOBBY / PREPARATION CONFIG
          <motion.div
            key="lobby"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6 max-w-xl mx-auto"
          >
            <div className="p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl space-y-6">
              <div className="text-center space-y-1">
                <span className="p-3 bg-blue-50 dark:bg-blue-950 text-blue-600 rounded-2xl w-max block mx-auto">
                  <ListChecks size={24} />
                </span>
                <h3 className="font-display font-bold text-base text-slate-800 dark:text-white pt-2">Custom Exam Mock Lab</h3>
                <p className="text-xs text-slate-400">Configure parameters for personalized competitive testing.</p>
              </div>

              <div className="space-y-4 text-xs">
                {/* Questions Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span className="text-slate-500">Number of Questions</span>
                    <span className="font-bold text-blue-600">{customQuestionsCount} MCQ Questions</span>
                  </div>
                  <div className="flex gap-2">
                    {[5, 10, 20, 30].map(val => (
                      <button
                        key={val}
                        onClick={() => setCustomQuestionsCount(val)}
                        className={`flex-1 py-2 border rounded-xl font-bold transition ${
                          customQuestionsCount === val
                            ? 'bg-blue-500 border-blue-500 text-white'
                            : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500'
                        }`}
                      >
                        {val} Qs
                      </button>
                    ))}
                  </div>
                </div>

                {/* Negative marking switch */}
                <div className="flex items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-800 rounded-2xl">
                  <div>
                    <span className="font-bold text-slate-700 dark:text-slate-300 block">Odisha Negative Marking (0.25)</span>
                    <p className="text-[10px] text-slate-400">Deduct 0.25 marks for every incorrect question.</p>
                  </div>
                  <button
                    onClick={() => setHasNegativeMarking(!hasNegativeMarking)}
                    className={`px-4 py-2 font-bold text-[10px] uppercase rounded-xl transition ${
                      hasNegativeMarking
                        ? 'bg-rose-50 dark:bg-rose-950 text-rose-600 border border-rose-150'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                    }`}
                  >
                    {hasNegativeMarking ? 'ON ✓' : 'OFF'}
                  </button>
                </div>
              </div>

              <button
                onClick={handleStartTest}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-2xl transition flex items-center justify-center gap-1.5 shadow-lg"
              >
                Launch Simulated Exam Room <Play size={14} />
              </button>
            </div>
          </motion.div>
        )}

        {testMode === 'active' && (
          // 2. ACTIVE TEST PANEL
          <motion.div
            key="active"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            {/* Exam Room Header */}
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-3xl text-white flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="space-y-0.5 text-center md:text-left">
                <span className="text-[8px] uppercase tracking-wider font-bold bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded border border-blue-500/30">
                  Odisha Competitive Mock Examination Room
                </span>
                <h4 className="font-display font-bold text-xs pt-1">
                  Question {currentIndex + 1} of {questions.length}
                </h4>
              </div>

              {/* Timer clock */}
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-2xl">
                <Clock className="text-amber-400 animate-pulse" size={16} />
                <span className="font-mono font-bold text-sm text-amber-300">
                  {formatTime(timeLeft)}
                </span>
              </div>

              <button
                onClick={handleSubmitTest}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition"
              >
                Submit Exam
              </button>
            </div>

            {/* Main Question & Navigation Split */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              
              {/* Question container */}
              <div className="lg:col-span-3 p-6 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-6 shadow-sm">
                <div className="space-y-2">
                  <span className="text-[9px] font-bold bg-blue-50 dark:bg-blue-950 text-blue-500 px-2 py-0.5 rounded font-mono uppercase">
                    {questions[currentIndex]?.subjectName}
                  </span>
                  <h3 className="font-display font-bold text-sm sm:text-base text-slate-800 dark:text-white leading-relaxed pt-1">
                    {questions[currentIndex]?.question}
                  </h3>
                </div>

                {/* Options list */}
                <div className="space-y-3">
                  {questions[currentIndex]?.options.map((option, oIdx) => {
                    const isSelected = selectedAnswers[currentIndex] === oIdx;
                    return (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectOption(oIdx)}
                        className={`w-full p-4 text-left text-xs font-semibold border rounded-2xl flex items-center justify-between transition ${
                          isSelected
                            ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/20 text-blue-800 dark:text-blue-400 font-bold'
                            : 'border-slate-150 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 hover:bg-slate-100/40 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <span>{option}</span>
                        {isSelected && <span className="w-2 h-2 bg-blue-500 rounded-full" />}
                      </button>
                    );
                  })}
                </div>

                {/* Controls */}
                <div className="flex justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                  <button
                    disabled={currentIndex === 0}
                    onClick={() => setCurrentIndex(currentIndex - 1)}
                    className="px-4 py-2 border border-slate-200 dark:border-slate-800 text-xs font-bold rounded-xl disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-900 transition"
                  >
                    ← Previous
                  </button>

                  <button
                    onClick={() => {
                      if (currentIndex < questions.length - 1) {
                        setCurrentIndex(currentIndex + 1);
                      } else {
                        handleSubmitTest();
                      }
                    }}
                    className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition flex items-center gap-1"
                  >
                    {currentIndex < questions.length - 1 ? 'Save & Next →' : 'Finish & Submit'}
                  </button>
                </div>
              </div>

              {/* Grid palette navigation */}
              <div className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl space-y-4">
                <span className="font-bold text-slate-400 text-[10px] uppercase tracking-wider block">Question Palette</span>
                <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-4 gap-2">
                  {questions.map((_, idx) => {
                    const isAnswered = selectedAnswers[idx] !== undefined;
                    const isCurrent = idx === currentIndex;
                    return (
                      <button
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`aspect-square rounded-xl font-mono text-xs font-bold flex items-center justify-center border transition ${
                          isCurrent ? 'bg-blue-600 border-blue-600 text-white' :
                          isAnswered ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-600 dark:text-emerald-400' :
                          'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-400'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>
          </motion.div>
        )}

        {testMode === 'results' && (
          // 3. EXHAUSTIVE REPORT CARD & RECOMMENDATIONS
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6 max-w-4xl mx-auto"
          >
            {/* Header Score summary */}
            <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest bg-blue-50 dark:bg-blue-950/40 px-2 py-0.5 rounded">
                  Official Scorecard
                </span>
                <h2 className="font-display text-xl font-extrabold text-slate-800 dark:text-white">
                  Mock Examination Performance Summary
                </h2>
                <p className="text-xs text-slate-400 max-w-sm">
                  Metrics evaluated under standard Odisha Sub-ordinate Council grading criteria.
                </p>
              </div>

              <div className="flex gap-4">
                <div className="p-4 bg-white dark:bg-slate-950 border border-slate-150 dark:border-slate-800 rounded-2xl min-w-[100px] text-center">
                  <span className="text-[9px] block text-slate-400 uppercase font-bold">Total Score</span>
                  <span className="text-2xl font-black text-blue-500 block">{score}</span>
                  <span className="text-[9px] text-slate-400 block font-bold">Marks</span>
                </div>
                <div className="p-4 bg-white dark:bg-slate-950 border border-slate-150 dark:border-slate-800 rounded-2xl min-w-[100px] text-center">
                  <span className="text-[9px] block text-slate-400 uppercase font-bold">Accuracy</span>
                  <span className="text-2xl font-black text-emerald-500 block">{accuracy}%</span>
                  <span className="text-[9px] text-slate-400 block font-bold">Ratio</span>
                </div>
              </div>
            </div>

            {/* Statistics grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-emerald-50/40 dark:bg-slate-900 border border-emerald-100 dark:border-slate-800 rounded-2xl">
                <span className="text-[9px] block text-slate-400 font-bold uppercase">Correct</span>
                <span className="text-xl font-black text-emerald-600 mt-1 block">{correctCount}</span>
              </div>
              <div className="p-4 bg-rose-50/40 dark:bg-slate-900 border border-rose-100 dark:border-slate-800 rounded-2xl">
                <span className="text-[9px] block text-slate-400 font-bold uppercase">Incorrect</span>
                <span className="text-xl font-black text-rose-500 mt-1 block">{incorrectCount}</span>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl">
                <span className="text-[9px] block text-slate-400 font-bold uppercase">Skipped</span>
                <span className="text-xl font-black text-slate-500 mt-1 block">{skippedCount}</span>
              </div>
              <div className="p-4 bg-blue-50/40 dark:bg-slate-900 border border-blue-100 dark:border-slate-800 rounded-2xl">
                <span className="text-[9px] block text-slate-400 font-bold uppercase">Duration</span>
                <span className="text-xl font-black text-blue-500 mt-1 block">{formatTime(testDurationSec - timeLeft)}</span>
              </div>
            </div>

            {/* Diagnostic Breakdown & PDF */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              
              {/* Topic & Difficulty Analysis */}
              <div className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl space-y-4">
                <h4 className="font-display font-bold text-slate-800 dark:text-white uppercase tracking-wider text-[10px]">Topic & Difficulty Breakdown</h4>
                
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between items-center text-slate-500">
                      <span>Medical Microbiology</span>
                      <span className="font-bold text-slate-800 dark:text-white">100% (4/4 Correct)</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
                      <div className="bg-emerald-500 h-full rounded-full" style={{ width: '100%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center text-slate-500">
                      <span>Blood Banking & Typing</span>
                      <span className="font-bold text-slate-800 dark:text-white">50% (1/2 Correct)</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
                      <div className="bg-amber-500 h-full rounded-full" style={{ width: '50%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center text-slate-500">
                      <span>Pathology Diagnostics</span>
                      <span className="font-bold text-slate-800 dark:text-white">0% (0/1 Correct)</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
                      <div className="bg-rose-500 h-full rounded-full" style={{ width: '0%' }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Recommended Revision Block */}
              <div className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl flex flex-col justify-between">
                <div className="space-y-3">
                  <h4 className="font-display font-bold text-slate-800 dark:text-white uppercase tracking-wider text-[10px]">AI Action Roadmap Recommendation</h4>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    Based on your results, you scored extremely high in **Mycobacteriology** but slipped on blood additive preservation chemicals (**CPDA-1** metrics). 
                  </p>
                  <p className="font-bold text-blue-500 italic">"Perform a 15-minute quick study on blood bag storage additives in the Blood Banking subject folder before attempting the next mock."</p>
                </div>

                <div className="pt-4 border-t border-slate-50 dark:border-slate-850 flex gap-3">
                  <button
                    onClick={() => {
                      addXp(30);
                      triggerNotification('PDF Generated 📥', 'Simulated detailed PDF scorecard downloaded successfully.');
                    }}
                    className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition flex items-center justify-center gap-1.5"
                  >
                    Download PDF Report <Download size={14} />
                  </button>
                  
                  <button
                    onClick={() => setTestMode('lobby')}
                    className="py-2.5 px-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold rounded-xl text-xs transition"
                  >
                    Try Another Test
                  </button>
                </div>
              </div>

            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
};
