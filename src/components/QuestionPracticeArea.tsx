/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  HelpCircle, CheckCircle, AlertCircle, Play, Info, ArrowRight, RefreshCw, Award, BookOpen
} from 'lucide-react';
import { examQuestionsDatabase, ExamQuestion } from '../data/govtExamsData';

interface QuestionPracticeAreaProps {
  initialSubject?: string | null;
  triggerNotification: (title: string, message: string) => void;
  addXp: (xp: number) => void;
}

export const QuestionPracticeArea: React.FC<QuestionPracticeAreaProps> = ({
  initialSubject,
  triggerNotification,
  addXp
}) => {
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState<string>(initialSubject || 'All');
  const [activePracticeMode, setActivePracticeMode] = useState<'selection' | 'quiz'>('selection');
  
  // Quiz variables
  const [currentQuestionsList, setCurrentQuestionsList] = useState<ExamQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  // Available unique subjects in question database
  const uniqueSubjects = ['All', ...Array.from(new Set(examQuestionsDatabase.map(q => q.subjectName)))];

  const handleStartPractice = (mode: string) => {
    let filtered = [...examQuestionsDatabase];
    if (selectedSubjectFilter !== 'All') {
      filtered = examQuestionsDatabase.filter(q => q.subjectName === selectedSubjectFilter);
    }
    
    // Shuffle questions slightly for randomized mock effect
    const shuffled = filtered.sort(() => 0.5 - Math.random());
    
    if (shuffled.length === 0) {
      triggerNotification('Practice Empty 🚨', `We are preparing questions for ${selectedSubjectFilter}. Choose another category!`);
      return;
    }

    setCurrentQuestionsList(shuffled);
    setCurrentQuestionIndex(0);
    setSelectedOptionIndex(null);
    setHasAnswered(false);
    setQuizScore(0);
    setActivePracticeMode('quiz');
    triggerNotification('Practice Commenced 🎯', `Entering diagnostic ${mode} practice session.`);
  };

  const handleSelectOption = (index: number) => {
    if (hasAnswered) return;
    setSelectedOptionIndex(index);
    setHasAnswered(true);

    const activeQuestion = currentQuestionsList[currentQuestionIndex];
    if (index === activeQuestion.correctAnswerIndex) {
      setQuizScore(quizScore + 1);
      addXp(20);
      triggerNotification('Correct Answer! 🎉', '+20 XP awarded for clinical accuracy.');
    } else {
      triggerNotification('Incorrect Selection ❌', 'Read the expert clinical rationale to learn.');
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < currentQuestionsList.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOptionIndex(null);
      setHasAnswered(false);
    } else {
      // Completed practice
      addXp(50);
      triggerNotification('Session Completed! 🏆', `Awesome! You scored ${quizScore}/${currentQuestionsList.length}. +50 XP bonus.`);
      setActivePracticeMode('selection');
    }
  };

  return (
    <div className="space-y-6">
      <AnimatePresence mode="wait">
        
        {activePracticeMode === 'selection' ? (
          // 1. PRACTICE MODE SELECTION
          <motion.div
            key="selection"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            {/* Filter selection */}
            <div className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl space-y-3">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest block">Choose Target Subject</span>
              <div className="flex flex-wrap gap-2">
                {uniqueSubjects.map((subName) => (
                  <button
                    key={subName}
                    onClick={() => setSelectedSubjectFilter(subName)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                      selectedSubjectFilter === subName
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    {subName}
                  </button>
                ))}
              </div>
            </div>

            {/* Practice Options Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="p-2 bg-blue-50 dark:bg-blue-950/40 text-blue-500 rounded-xl w-max block">
                    <HelpCircle size={18} />
                  </span>
                  <h4 className="font-display font-bold text-sm text-slate-800 dark:text-white mt-2">Topic Practice</h4>
                  <p className="text-xs text-slate-400">Drill specific focused questions matching only your selected subject branch.</p>
                </div>
                <button
                  onClick={() => handleStartPractice('Topic')}
                  className="mt-4 w-full py-2 bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950 hover:text-blue-600 dark:hover:text-blue-400 text-slate-700 dark:text-slate-200 font-bold text-xs rounded-xl transition flex items-center justify-center gap-1"
                >
                  Start Practice <Play size={12} />
                </button>
              </div>

              <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="p-2 bg-purple-50 dark:bg-purple-950/40 text-purple-500 rounded-xl w-max block">
                    <Award size={18} />
                  </span>
                  <h4 className="font-display font-bold text-sm text-slate-800 dark:text-white mt-2">Daily competitive quiz</h4>
                  <p className="text-xs text-slate-400">A daily 5-question speed quiz to compare scores with students state-wide.</p>
                </div>
                <button
                  onClick={() => handleStartPractice('Daily Quiz')}
                  className="mt-4 w-full py-2 bg-slate-50 dark:bg-slate-800 hover:bg-purple-50 dark:hover:bg-purple-950 hover:text-purple-600 dark:hover:text-purple-400 text-slate-700 dark:text-slate-200 font-bold text-xs rounded-xl transition flex items-center justify-center gap-1"
                >
                  Start Daily Quiz <Play size={12} />
                </button>
              </div>

              <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="p-2 bg-amber-50 dark:bg-amber-950/40 text-amber-500 rounded-xl w-max block">
                    <RefreshCw size={18} />
                  </span>
                  <h4 className="font-display font-bold text-sm text-slate-800 dark:text-white mt-2">Revision quiz</h4>
                  <p className="text-xs text-slate-400">Pulls heavily from bookmarked questions or previously incorrect responses.</p>
                </div>
                <button
                  onClick={() => handleStartPractice('Revision Quiz')}
                  className="mt-4 w-full py-2 bg-slate-50 dark:bg-slate-800 hover:bg-amber-50 dark:hover:bg-amber-950 hover:text-amber-600 dark:hover:text-amber-400 text-slate-700 dark:text-slate-200 font-bold text-xs rounded-xl transition flex items-center justify-center gap-1"
                >
                  Start Revision <Play size={12} />
                </button>
              </div>

            </div>
          </motion.div>
        ) : (
          // 2. ACTIVE QUIZ WORKSPACE
          <motion.div
            key="quiz"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6 max-w-3xl mx-auto"
          >
            {/* Status header */}
            <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-900 px-5 py-3 rounded-2xl border border-slate-100 dark:border-slate-800 text-xs font-semibold">
              <span className="text-slate-500">
                Question <span className="font-bold text-slate-700 dark:text-white">{currentQuestionIndex + 1}</span> of <span className="font-bold text-slate-700 dark:text-white">{currentQuestionsList.length}</span>
              </span>
              <span className="text-blue-500">
                Score: <span className="font-bold">{quizScore}</span>
              </span>
              <button
                onClick={() => setActivePracticeMode('selection')}
                className="text-rose-500 hover:underline font-bold"
              >
                Exit Session
              </button>
            </div>

            {/* Question Card */}
            <div className="bg-white dark:bg-slate-950 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-6 shadow-sm">
              
              {/* Question text & metadata tags */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[9px] font-bold bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded uppercase font-mono">
                    {currentQuestionsList[currentQuestionIndex].subjectName}
                  </span>
                  <span className="text-[9px] font-bold bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 px-2 py-0.5 rounded uppercase font-mono">
                    {currentQuestionsList[currentQuestionIndex].topic}
                  </span>
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded uppercase font-mono ${
                    currentQuestionsList[currentQuestionIndex].difficulty === 'Easy' ? 'bg-emerald-50 text-emerald-600' :
                    currentQuestionsList[currentQuestionIndex].difficulty === 'Medium' ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'
                  }`}>
                    {currentQuestionsList[currentQuestionIndex].difficulty}
                  </span>
                </div>

                <h3 className="font-display font-bold text-sm sm:text-base text-slate-800 dark:text-white leading-relaxed">
                  {currentQuestionsList[currentQuestionIndex].question}
                </h3>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {currentQuestionsList[currentQuestionIndex].options.map((option, idx) => {
                  const isCorrect = idx === currentQuestionsList[currentQuestionIndex].correctAnswerIndex;
                  const isSelected = idx === selectedOptionIndex;
                  
                  let optionStyle = 'border-slate-150 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 hover:bg-slate-100/40';
                  if (hasAnswered) {
                    if (isCorrect) {
                      optionStyle = 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-400';
                    } else if (isSelected) {
                      optionStyle = 'border-rose-500 bg-rose-50/50 dark:bg-rose-950/20 text-rose-800 dark:text-rose-400';
                    } else {
                      optionStyle = 'border-slate-100 dark:border-slate-900 opacity-60 bg-slate-50/20 dark:bg-slate-900/10';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full p-4 border rounded-2xl text-left text-xs font-semibold flex justify-between items-center transition-all ${optionStyle}`}
                    >
                      <span>{option}</span>
                      {hasAnswered && isCorrect && <CheckCircle className="text-emerald-500" size={16} />}
                      {hasAnswered && isSelected && !isCorrect && <AlertCircle className="text-rose-500" size={16} />}
                    </button>
                  );
                })}
              </div>

              {/* EXPERT DETAILED RATIONALE AND ANSWERS */}
              <AnimatePresence>
                {hasAnswered && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="pt-5 border-t border-slate-100 dark:border-slate-800 space-y-4 overflow-hidden"
                  >
                    {/* Learning Objective */}
                    <div className="p-3.5 bg-blue-50/40 dark:bg-slate-900 rounded-2xl">
                      <span className="font-bold text-blue-600 dark:text-blue-400 block text-[9px] uppercase tracking-wider">Learning Objective</span>
                      <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed mt-0.5 font-medium">
                        {currentQuestionsList[currentQuestionIndex].learningObjective}
                      </p>
                    </div>

                    {/* Rationale explanation */}
                    <div className="space-y-1">
                      <span className="font-bold text-slate-800 dark:text-white text-[10px] uppercase tracking-wider block">Detailed Clinical Explanation</span>
                      <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                        {currentQuestionsList[currentQuestionIndex].explanation}
                      </p>
                    </div>

                    {/* Why incorrect options are incorrect */}
                    <div className="space-y-2 pt-2">
                      <span className="font-bold text-rose-500 text-[9px] uppercase tracking-wider block">Why Other Options Are Incorrect</span>
                      <div className="space-y-1.5 pl-2 border-l border-slate-200 dark:border-slate-800">
                        {currentQuestionsList[currentQuestionIndex].incorrectRationales.map((rat, idx) => (
                          <p key={idx} className="text-slate-400 text-[10px] leading-relaxed">
                            • <span className="font-medium text-slate-500 dark:text-slate-400">{rat}</span>
                          </p>
                        ))}
                      </div>
                    </div>

                    {/* Related Lesson */}
                    <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-900 p-3 rounded-xl text-[10px] text-slate-400 font-bold">
                      <span>Related Lesson: {currentQuestionsList[currentQuestionIndex].relatedLesson}</span>
                      <button
                        onClick={handleNextQuestion}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-1 transition"
                      >
                        {currentQuestionIndex < currentQuestionsList.length - 1 ? 'Next Question' : 'Complete Practice'} <ArrowRight size={10} />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
