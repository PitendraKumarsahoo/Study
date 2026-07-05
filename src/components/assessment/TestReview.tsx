/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  CheckCircle, XCircle, AlertCircle, HelpCircle, Bookmark, BookmarkCheck, ArrowLeft, ArrowRight, BookOpen, Sparkles
} from 'lucide-react';
import { Question, TestAttempt } from '../../types';

interface TestReviewProps {
  attempt: TestAttempt;
  bookmarkedQuestionIds: string[];
  onToggleBookmark: (qId: string) => void;
  onExitReview: () => void;
}

export const TestReview: React.FC<TestReviewProps> = ({
  attempt,
  bookmarkedQuestionIds,
  onToggleBookmark,
  onExitReview
}) => {
  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20 animate-fadeIn">
      {/* HEADER */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 flex justify-between items-center shadow-sm">
        <div className="space-y-1">
          <h3 className="text-sm font-black text-slate-800 dark:text-white leading-tight">
            Comprehensive Review Key: {attempt.testName}
          </h3>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
            Diagnostics: {attempt.correctCount} Correct • {attempt.incorrectCount} Incorrect • {attempt.skippedCount} Skipped
          </p>
        </div>
        <button
          onClick={onExitReview}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-950 text-white rounded-xl text-xs font-black transition cursor-pointer"
        >
          Exit Review
        </button>
      </div>

      {/* SCROLLING QUESTIONS */}
      <div className="space-y-6">
        {attempt.questions.map((q, idx) => {
          const userAnswer = attempt.userAnswers[q.id];
          const isCorrect = evaluateAnswerIsCorrect(q, userAnswer);
          const isSkipped = userAnswer === undefined;
          const isBookmarked = bookmarkedQuestionIds.includes(q.id);

          return (
            <div
              key={q.id}
              className={`p-6 bg-white dark:bg-slate-900 rounded-3xl border shadow-sm space-y-5 transition ${
                isSkipped
                  ? 'border-slate-100 dark:border-slate-800'
                  : isCorrect
                  ? 'border-emerald-500/30'
                  : 'border-red-500/30'
              }`}
            >
              {/* SUB HEADER */}
              <div className="flex justify-between items-center pb-2.5 border-b border-slate-100/60 dark:border-slate-800/60">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black font-mono bg-slate-100 dark:bg-slate-800 text-slate-500 px-2.5 py-1 rounded">
                    Q{idx + 1}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">
                    {q.type.replace('_', ' ')} • Marks: {q.marks}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full ${
                      isSkipped
                        ? 'bg-slate-100 text-slate-400'
                        : isCorrect
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                        : 'bg-red-500/10 text-red-600 dark:text-red-400'
                    }`}
                  >
                    {isSkipped ? 'Skipped' : isCorrect ? 'Correct ✓' : 'Incorrect ✗'}
                  </span>

                  <button
                    onClick={() => onToggleBookmark(q.id)}
                    className="text-slate-400 hover:text-blue-500 transition"
                  >
                    {isBookmarked ? (
                      <BookmarkCheck size={16} className="text-blue-500 fill-blue-500" />
                    ) : (
                      <Bookmark size={16} />
                    )}
                  </button>
                </div>
              </div>

              {/* IMAGE BASED QUESTION ATTACHMENT */}
              {q.image && (
                <div className="rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-800 max-h-[160px] bg-slate-50 dark:bg-slate-950/40 flex justify-center items-center">
                  <img src={q.image} alt="Clinical Visual attachment" referrerPolicy="no-referrer" className="max-h-[160px] object-contain" />
                </div>
              )}

              {/* QUESTION QUERY TEXT */}
              <h4 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-white leading-relaxed">
                {q.question}
              </h4>

              {/* OPTION COMPONENT DISPLAY */}
              {q.options && (
                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = evaluateOptionSelected(q, userAnswer, optIdx);
                    const isCorrectOpt = evaluateOptionCorrect(q, optIdx);

                    let optStyle = 'border-slate-100 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-950/30 text-slate-500';

                    if (isCorrectOpt) {
                      optStyle = 'border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-bold';
                    } else if (isSelected && !isCorrectOpt) {
                      optStyle = 'border-red-500 bg-red-500/10 text-red-700 dark:text-red-400';
                    }

                    return (
                      <div
                        key={optIdx}
                        className={`p-3 rounded-2xl border text-[11px] flex items-center justify-between transition ${optStyle}`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-slate-200/50 dark:bg-slate-800 text-[10px] font-bold flex items-center justify-center text-slate-500">
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span>{opt}</span>
                        </div>

                        {isCorrectOpt && <CheckCircle size={14} className="text-emerald-500" />}
                        {isSelected && !isCorrectOpt && <XCircle size={14} className="text-red-500" />}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* FOR TEXT FILL OR MATCH FOLLOWING DISPLAY READABLE METRICS */}
              {(q.type === 'fill_blanks' || q.type === 'match_following' || q.type === 'subjective_short' || q.type === 'subjective_long') && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[11px]">
                  <div className="p-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-2xl">
                    <span className="font-bold text-slate-400 block mb-1">Your Submission:</span>
                    <span className={isCorrect ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-red-600 dark:text-red-400'}>
                      {getAnswerReadableText(q, userAnswer)}
                    </span>
                  </div>

                  <div className="p-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-2xl">
                    <span className="font-bold text-slate-400 block mb-1">Standard Correct Metric:</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                      {getCorrectAnswerReadableText(q)}
                    </span>
                  </div>
                </div>
              )}

              {/* RATIONALE REAGENT EXPLANATION */}
              <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl space-y-3">
                <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 uppercase text-[9px] tracking-wider">
                  <AlertCircle size={12} className="text-blue-500" />
                  Diagnostic Rationale
                </span>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed whitespace-pre-line">
                  {q.explanation}
                </p>

                {/* Option-level specific rationales if provided */}
                {q.optionExplanations && q.options && (
                  <div className="pt-2 border-t border-slate-150 dark:border-slate-800 space-y-1">
                    <span className="text-[9px] font-black uppercase text-slate-400">Option analysis:</span>
                    <div className="space-y-1.5 pl-2">
                      {q.optionExplanations.map((exp, expIdx) => {
                        const isCorrectExp = evaluateOptionCorrect(q, expIdx);
                        return (
                          <div key={expIdx} className="text-[10px] leading-normal text-slate-400">
                            <strong className={isCorrectExp ? 'text-emerald-500/95' : 'text-slate-500'}>
                              {String.fromCharCode(65 + expIdx)}:
                            </strong>{' '}
                            {exp}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* ADDITIONAL CLINICAL PATH REFERENCES */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-4 text-[10px] text-slate-400 font-bold">
                {q.referenceTopic && (
                  <span>
                    Syllabus Ref: <strong className="text-slate-500">{q.referenceTopic}</strong>
                  </span>
                )}
                {q.referenceNotes && (
                  <span>
                    Lecture notes: <strong className="text-slate-500">{q.referenceNotes}</strong>
                  </span>
                )}
                {q.learningObjective && (
                  <span className="w-full mt-1 font-medium text-slate-400 italic">
                    Objective: {q.learningObjective}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-center">
        <button
          onClick={onExitReview}
          className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl text-xs shadow-md transition cursor-pointer"
        >
          Exit to Evaluation Dashboard
        </button>
      </div>
    </div>
  );
};

// Pure utility evaluations matching results sheet exactly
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

function evaluateOptionSelected(q: Question, answer: any, optIdx: number): boolean {
  if (answer === undefined) return false;
  if (q.type === 'multi_mcq') {
    return Array.isArray(answer) && answer.includes(optIdx);
  }
  return answer === optIdx;
}

function evaluateOptionCorrect(q: Question, optIdx: number): boolean {
  if (q.correctAnswerIndex !== undefined) {
    return q.correctAnswerIndex === optIdx;
  }
  if (q.correctAnswerIndices !== undefined) {
    return q.correctAnswerIndices.includes(optIdx);
  }
  return false;
}

function getAnswerReadableText(q: Question, answer: any): string {
  if (answer === undefined) return 'Skipped / Unanswered';

  if (q.type === 'single_mcq' || q.type === 'true_false' || q.type === 'assertion_reason' || q.type === 'instrument_id' || q.type === 'case_study' || q.type === 'lab_scenario' || q.type === 'report_interpretation' || q.type === 'image_based') {
    return q.options && q.options[answer] ? q.options[answer] : String(answer);
  }

  if (q.type === 'multi_mcq') {
    const arr = Array.isArray(answer) ? answer : [];
    return arr.map((idx) => (q.options ? q.options[idx] : idx)).join(', ');
  }

  if (q.type === 'match_following') {
    const matched: Record<number, number> = answer || {};
    return Object.entries(matched)
      .map(([l, r]) => {
        const leftText = q.matchLeft ? q.matchLeft[parseInt(l, 10)] : l;
        const rightText = q.matchRight ? q.matchRight[r] : r;
        return `${leftText} -> ${rightText}`;
      })
      .join(' | ');
  }

  if (q.type === 'subjective_short' || q.type === 'subjective_long') {
    return answer && typeof answer === 'object' ? `${answer.text} (Self Score: ${answer.score})` : String(answer);
  }

  return String(answer);
}

function getCorrectAnswerReadableText(q: Question): string {
  if (q.type === 'single_mcq' || q.type === 'true_false' || q.type === 'assertion_reason' || q.type === 'instrument_id' || q.type === 'case_study' || q.type === 'lab_scenario' || q.type === 'report_interpretation' || q.type === 'image_based') {
    return q.options && q.correctAnswerIndex !== undefined ? q.options[q.correctAnswerIndex] : '';
  }

  if (q.type === 'multi_mcq') {
    const arr = q.correctAnswerIndices || [];
    return arr.map((idx) => (q.options ? q.options[idx] : idx)).join(', ');
  }

  if (q.type === 'fill_blanks') {
    return (q.correctFillInTheBlanks || []).join(' or ');
  }

  if (q.type === 'match_following') {
    const correctMap = q.matchCorrectMap || {};
    return Object.entries(correctMap)
      .map(([l, r]) => {
        const leftText = q.matchLeft ? q.matchLeft[parseInt(l, 10)] : l;
        const rightText = q.matchRight ? q.matchRight[r] : r;
        return `${leftText} -> ${rightText}`;
      })
      .join(' | ');
  }

  return 'Check model rubric details';
}
