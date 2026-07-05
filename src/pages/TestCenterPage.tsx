/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { mockQuestionBank } from '../data/questionBank';
import { Question, TestAttempt } from '../types';

// Import our newly created sub-components
import { TestLobby } from '../components/assessment/TestLobby';
import { TestActive } from '../components/assessment/TestActive';
import { TestResults } from '../components/assessment/TestResults';
import { TestReview } from '../components/assessment/TestReview';
import { TestAdmin } from '../components/assessment/TestAdmin';

export const TestCenterPage: React.FC = () => {
  const {
    currentPage,
    setCurrentPage,
    user,
    revisionReminders,
    addRevisionReminder,
    addXp,
    triggerNotification
  } = useApp();

  // Route guards
  const isTestCenterPageId = 
    currentPage === 'mcq_practice' ||
    currentPage === 'subjective_questions' ||
    currentPage === 'chapter_tests' ||
    currentPage === 'semester_tests' ||
    currentPage === 'grand_tests' ||
    currentPage === 'govt_exam_prep' ||
    currentPage === 'mock_tests';

  if (!isTestCenterPageId) {
    return null;
  }

  // Active Screen states: 'lobby' | 'active_test' | 'results' | 'review' | 'admin'
  const [screen, setScreen] = useState<'lobby' | 'active_test' | 'results' | 'review' | 'admin'>('lobby');

  // Core Persistent Question Bank (with default fallback)
  const [questionBank, setQuestionBank] = useState<Question[]>(() => {
    const saved = localStorage.getItem('dmlt_question_bank');
    return saved ? JSON.parse(saved) : mockQuestionBank;
  });

  // Core Persistent Attempts History
  const [attemptsHistory, setAttemptsHistory] = useState<TestAttempt[]>(() => {
    const saved = localStorage.getItem('dmlt_test_attempts');
    return saved ? JSON.parse(saved) : [];
  });

  // Current Assessment Session
  const [activeTestName, setActiveTestName] = useState<string>('');
  const [activeTestType, setActiveTestType] = useState<string>('');
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [selectedAttempt, setSelectedAttempt] = useState<TestAttempt | null>(null);

  // Sync state to local storage when changed
  useEffect(() => {
    localStorage.setItem('dmlt_question_bank', JSON.stringify(questionBank));
  }, [questionBank]);

  useEffect(() => {
    localStorage.setItem('dmlt_test_attempts', JSON.stringify(attemptsHistory));
  }, [attemptsHistory]);

  // Route matching triggers
  useEffect(() => {
    // If the student changes routes via sidebar, reset screen to lobby and prepare context
    setScreen('lobby');
    
    // Auto trigger micro confirmations
    if (currentPage === 'govt_exam_prep') {
      triggerNotification('OSSSC Recruitment Mode 🏆', 'Loading official Odisha state board questions.');
    } else if (currentPage === 'subjective_questions') {
      triggerNotification('Subjective Prep 📖', 'Loading short notes and essay rubrics.');
    } else if (currentPage === 'grand_tests') {
      triggerNotification('Grand Trials ⚡', 'Prepare for a full 150Q mixed trial.');
    }
  }, [currentPage]);

  // START AN ACTIVE TEST SESSION
  const handleStartTest = (config: { type: string; name: string; size: number; filters?: any }) => {
    let pool = [...questionBank];

    // 1. FILTER QUESTIONS BY TYPE / PRESET
    if (config.type === 'govt' || currentPage === 'govt_exam_prep') {
      pool = pool.filter((q) => q.difficulty === 'Govt Exam' || q.tags?.includes('OSSSC'));
    } else if (currentPage === 'subjective_questions') {
      pool = pool.filter((q) => q.type === 'subjective_short' || q.type === 'subjective_long');
    } else if (config.type === 'practical') {
      pool = pool.filter((q) => q.difficulty === 'Practical' || q.type === 'instrument_id' || q.type === 'practical_procedure');
    } else if (config.type === 'adaptive' && user) {
      // Prioritize subjects in the weakSubjects array!
      const weak = user.weakSubjects || [];
      const weakPool = pool.filter((q) => q.subject && weak.includes(q.subject));
      if (weakPool.length > 0) {
        pool = weakPool;
      }
    }

    // Custom form filters
    if (config.filters) {
      if (config.filters.subject && config.filters.subject !== 'All') {
        pool = pool.filter((q) => q.subject === config.filters.subject);
      }
      if (config.filters.difficulty && config.filters.difficulty !== 'All') {
        pool = pool.filter((q) => q.difficulty === config.filters.difficulty);
      }
      if (config.filters.type && config.filters.type !== 'All') {
        pool = pool.filter((q) => q.type === config.filters.type);
      }
    }

    // Guard against empty pool
    if (pool.length === 0) {
      triggerNotification('Insufficient Questions ⚠️', 'Resetting filters to load standard mock questions.');
      pool = [...questionBank];
    }

    // 2. SHUFFLE QUESTIONS
    let shuffled = shuffleArray(pool);

    // If pool is smaller than size, we cap it or slice to max
    const finalSize = Math.min(config.size, shuffled.length);
    let selectedQs = shuffled.slice(0, finalSize);

    // 3. SHUFFLE OPTIONS OF EACH MCQ
    selectedQs = selectedQs.map((q) => {
      if (q.type === 'match_following') {
        return prepareMatchQuestion(q);
      }
      return shuffleQuestionOptions(q);
    });

    // 4. TRANSITION TO ACTIVE TEST SCREEN
    setActiveTestName(config.name);
    setActiveTestType(config.type);
    setActiveQuestions(selectedQs);
    setScreen('active_test');
    addXp(20);
    triggerNotification('Exam Live 🚀', `Time to complete: ${selectedQs.length * 2} minutes. Stay focused!`);
  };

  // EVALUATE & COMPILE RESULTS
  const handleFinishTest = (userAnswers: Record<string, any>, timeTakenSeconds: number) => {
    let correctCount = 0;
    let incorrectCount = 0;
    let skippedCount = 0;
    let score = 0;
    let maxScore = 0;

    activeQuestions.forEach((q) => {
      maxScore += q.marks;
      const answer = userAnswers[q.id];

      if (answer === undefined) {
        skippedCount += 1;
      } else {
        const isCorrect = evaluateAnswerIsCorrect(q, answer);
        if (isCorrect) {
          correctCount += 1;
          score += q.marks;
        } else {
          incorrectCount += 1;
          score -= q.negativeMarks; // Negative marking
        }
      }
    });

    // Cap score at 0 minimum
    score = Math.max(0, score);
    const accuracy = maxScore > 0 ? Math.round((correctCount / activeQuestions.length) * 100) : 0;

    // Simulate percentile and rank
    const simulatedPercentile = accuracy >= 90 ? 98 : accuracy >= 80 ? 91 : accuracy >= 60 ? 76 : 48;
    const simulatedRank = Math.max(1, Math.round((100 - simulatedPercentile) * 14.2));

    const newAttempt: TestAttempt = {
      id: `attempt_${Date.now()}`,
      testType: activeTestType,
      testName: activeTestName,
      date: new Date().toISOString(),
      questions: activeQuestions,
      userAnswers,
      score,
      maxScore,
      timeTakenSeconds,
      accuracy,
      correctCount,
      incorrectCount,
      skippedCount,
      percentile: simulatedPercentile,
      rank: simulatedRank
    };

    // Update history states
    setAttemptsHistory((prev) => [newAttempt, ...prev]);
    setSelectedAttempt(newAttempt);

    // Spaced repetition triggers: if they score poorly on a topic, add revision reminder!
    if (accuracy < 80 && activeQuestions.length > 0) {
      const mainTopic = activeQuestions[0].topic || 'General Path';
      addRevisionReminder(
        activeQuestions[0].id,
        mainTopic,
        score,
        maxScore,
        accuracy < 50 ? 2 : 5 // review in 2 days if bad, 5 if okay
      );
      triggerNotification('Weak Area Tagged ⚠️', `Spaced recall scheduled for: ${mainTopic}`);
    }

    // Reward XP points
    const earnedXp = Math.round(score * 15) + 100;
    addXp(earnedXp);

    setScreen('results');
    triggerNotification('Results Compiled! 🏆', `Earned +${earnedXp} XP. Diagnostic report ready.`);
  };

  return (
    <div className="pb-24">
      {screen === 'lobby' && (
        <TestLobby
          questions={questionBank}
          attempts={attemptsHistory}
          revisionReminders={revisionReminders}
          user={user}
          onStartTest={handleStartTest}
          onOpenAdmin={() => setScreen('admin')}
          onViewHistory={() => triggerNotification('Analytics Page 📊', 'Open from Personal Hub sidebar link for full reports.')}
        />
      )}

      {screen === 'active_test' && (
        <TestActive
          testName={activeTestName}
          questions={activeQuestions}
          onFinishTest={handleFinishTest}
          onExitTest={() => setScreen('lobby')}
        />
      )}

      {screen === 'results' && selectedAttempt && (
        <TestResults
          attempt={selectedAttempt}
          onReviewAnswers={() => setScreen('review')}
          onRestartTest={() => handleStartTest({ type: activeTestType, name: activeTestName, size: activeQuestions.length })}
          onBackToLobby={() => setScreen('lobby')}
        />
      )}

      {screen === 'review' && selectedAttempt && (
        <TestReview
          attempt={selectedAttempt}
          bookmarkedQuestionIds={[]}
          onToggleBookmark={(id) => triggerNotification('Bookmarked 🔖', 'Question pinned in student bookmarks ledger.')}
          onExitReview={() => setScreen('results')}
        />
      )}

      {screen === 'admin' && (
        <TestAdmin
          questions={questionBank}
          onUpdateQuestions={setQuestionBank}
          onCloseAdmin={() => setScreen('lobby')}
        />
      )}
    </div>
  );
};

// =========================================================
// PSYCHOMETRIC UTILITY HELPERS
// =========================================================

function shuffleArray<T>(arr: T[]): T[] {
  const newArr = [...arr];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}

function shuffleQuestionOptions(q: Question): Question {
  if (!q.options || q.options.length === 0) return q;

  const indexedOptions = q.options.map((opt, idx) => ({ idx, opt }));
  const shuffledOptions = shuffleArray(indexedOptions);

  const newOptions = shuffledOptions.map((x) => x.opt);

  let newCorrectIndex = q.correctAnswerIndex;
  if (q.correctAnswerIndex !== undefined) {
    newCorrectIndex = shuffledOptions.findIndex((x) => x.idx === q.correctAnswerIndex);
  }

  let newCorrectIndices = q.correctAnswerIndices;
  if (q.correctAnswerIndices !== undefined) {
    newCorrectIndices = q.correctAnswerIndices.map((origIdx) =>
      shuffledOptions.findIndex((x) => x.idx === origIdx)
    );
  }

  let newOptionExplanations = q.optionExplanations;
  if (q.optionExplanations && q.optionExplanations.length === q.options.length) {
    newOptionExplanations = shuffledOptions.map((x) => q.optionExplanations![x.idx]);
  }

  return {
    ...q,
    options: newOptions,
    correctAnswerIndex: newCorrectIndex,
    correctAnswerIndices: newCorrectIndices,
    optionExplanations: newOptionExplanations
  };
}

function prepareMatchQuestion(q: Question): Question {
  if (q.type !== 'match_following' || !q.matchLeft || !q.matchRight || !q.matchCorrectMap) return q;

  const originalRight = [...q.matchRight];
  const shuffledRight = shuffleArray(originalRight);

  const newMatchCorrectMap: Record<number, number> = {};
  q.matchLeft.forEach((_, leftIdx) => {
    const origRightIdx = q.matchCorrectMap![leftIdx];
    const rightText = originalRight[origRightIdx];
    const newRightIdx = shuffledRight.indexOf(rightText);
    newMatchCorrectMap[leftIdx] = newRightIdx;
  });

  return {
    ...q,
    matchRight: shuffledRight,
    matchCorrectMap: newMatchCorrectMap
  };
}

function evaluateAnswerIsCorrect(q: Question, answer: any): boolean {
  if (answer === undefined) return false;

  if (q.type === 'single_mcq' || q.type === 'true_false' || q.type === 'assertion_reason' || q.type === 'instrument_id' || q.type === 'case_study' || q.type === 'lab_scenario' || q.type === 'report_interpretation' || q.type === 'image_based') {
    return answer === q.correctAnswerIndex;
  }

  if (q.type === 'multi_mcq') {
    const ansArr = Array.isArray(answer) ? answer : [];
    const correctArr = q.correctAnswerIndices || [];
    if (ansArr.length !== correctArr.length) return false;
    return ansArr.every((v) => correctArr.includes(v));
  }

  if (q.type === 'fill_blanks') {
    const typed = String(answer).trim().toLowerCase();
    const approved = (q.correctFillInTheBlanks || []).map((x) => x.trim().toLowerCase());
    return approved.includes(typed);
  }

  if (q.type === 'match_following') {
    const matchedMap: Record<number, number> = answer || {};
    const correctMap = q.matchCorrectMap || {};
    return Object.keys(correctMap).every(
      (key) => matchedMap[parseInt(key, 10)] === correctMap[parseInt(key, 10)]
    );
  }

  if (q.type === 'subjective_short' || q.type === 'subjective_long') {
    const selfScore = answer && typeof answer === 'object' ? (answer.score || 0) : 0;
    return selfScore >= (q.marks / 2);
  }

  return false;
}
