/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Award, RefreshCw, CheckCircle, XCircle, AlertCircle, FileText, Download, PlayCircle, Sparkles, Sliders, ChevronRight, BookOpen, Clock, Printer
} from 'lucide-react';
import { Question, TestAttempt } from '../../types';

interface TestResultsProps {
  attempt: TestAttempt;
  onReviewAnswers: () => void;
  onRestartTest: () => void;
  onBackToLobby: () => void;
}

export const TestResults: React.FC<TestResultsProps> = ({
  attempt,
  onReviewAnswers,
  onRestartTest,
  onBackToLobby
}) => {
  const [isRevisionSheetOpen, setIsRevisionSheetOpen] = useState<boolean>(false);

  // Group performance by subject to find strong/weak
  const subjectPerformance: Record<string, { total: number; correct: number; incorrect: number }> = {};
  attempt.questions.forEach((q) => {
    const sub = q.subject || 'General Path';
    if (!subjectPerformance[sub]) {
      subjectPerformance[sub] = { total: 0, correct: 0, incorrect: 0 };
    }
    subjectPerformance[sub].total += 1;

    // Check if correct
    const isCorrect = evaluateAnswerIsCorrect(q, attempt.userAnswers[q.id]);
    if (isCorrect) {
      subjectPerformance[sub].correct += 1;
    } else {
      subjectPerformance[sub].incorrect += 1;
    }
  });

  const strongSubjects = Object.keys(subjectPerformance).filter(
    (s) => (subjectPerformance[s].correct / subjectPerformance[s].total) >= 0.7
  );
  const weakSubjects = Object.keys(subjectPerformance).filter(
    (s) => (subjectPerformance[s].correct / subjectPerformance[s].total) < 0.7
  );

  // Exporters helper
  const handlePrintResult = () => {
    window.print();
  };

  const handleDownloadIncorrect = () => {
    const incorrectQs = attempt.questions.filter(
      (q) => !evaluateAnswerIsCorrect(q, attempt.userAnswers[q.id])
    );

    const blobData = {
      testName: attempt.testName,
      date: attempt.date,
      score: attempt.score,
      maxScore: attempt.maxScore,
      incorrectCount: attempt.incorrectCount,
      revisions: incorrectQs.map((q) => ({
        question: q.question,
        yourAnswer: getAnswerReadableText(q, attempt.userAnswers[q.id]),
        correctAnswer: getCorrectAnswerReadableText(q),
        rationale: q.explanation,
        referenceNotes: q.referenceNotes || 'DMLT Syllabus Odisha'
      }))
    };

    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(blobData, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute('href', dataStr);
    dlAnchor.setAttribute('download', `DMLT_Review_Incorrect_${attempt.id}.json`);
    document.body.appendChild(dlAnchor);
    dlAnchor.click();
    dlAnchor.remove();
  };

  const handleCopyRevisionMarkdown = () => {
    const incorrectQs = attempt.questions.filter(
      (q) => !evaluateAnswerIsCorrect(q, attempt.userAnswers[q.id])
    );

    let markdown = `# Clinical Revision Sheet: ${attempt.testName}\n\n`;
    markdown += `*Generated automatically based on incorrect responses on ${new Date().toLocaleDateString()}*\n\n`;
    markdown += `**Performance Metrics:**\n`;
    markdown += `- Score: ${attempt.score}/${attempt.maxScore}\n`;
    markdown += `- Diagnostic Accuracy: ${attempt.accuracy}%\n\n`;
    markdown += `## High-Yield Concepts for Patching Knowledge Gaps:\n\n`;

    incorrectQs.forEach((q, idx) => {
      markdown += `### ${idx + 1}. ${q.topic || 'Medical Diagnostics'} (${q.subject})\n`;
      markdown += `> **Question missed:** ${q.question}\n\n`;
      markdown += `**Scoring Rationale & Reagent Specifications:**\n`;
      markdown += `${q.explanation}\n\n`;
      if (q.referenceNotes) {
        markdown += `*Syllabus Reference:* ${q.referenceNotes}\n\n`;
      }
      markdown += `---\n\n`;
    });

    navigator.clipboard.writeText(markdown);
    alert('Markdown revision sheet copied to clipboard! You can paste it into Notes or Obsidian.');
  };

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
      // Defer to their self-eval scoring (correct if self score is more than half of max marks)
      const selfScore = answer && typeof answer === 'object' ? (answer.score || 0) : 0;
      return selfScore >= (q.marks / 2);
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

  const durationMinutes = Math.round(attempt.timeTakenSeconds / 60);
  const durationSeconds = attempt.timeTakenSeconds % 60;

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20 animate-fadeIn" id="printable-result-sheet">
      {/* SCORE HEADER */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-8 shadow-xl text-center space-y-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-6 -mt-6" />

        <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto border-4 border-emerald-500/30">
          <Award size={40} className="animate-pulse" />
        </div>

        <div className="space-y-2">
          <h2 className="font-display text-2xl font-black text-slate-800 dark:text-white leading-tight">
            Assessment Completed Successfully!
          </h2>
          <p className="text-xs text-slate-400 max-w-md mx-auto leading-normal">
            Your answer sheet has been compiled. Performance grades are registered in the SCB student directory ledger.
          </p>
        </div>

        {/* METRICS ROW */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto pt-4">
          <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-2xl">
            <p className="text-[10px] uppercase font-black tracking-widest text-slate-400">Total Score</p>
            <p className="text-xl font-bold text-slate-800 dark:text-white mt-1">
              {attempt.score} <span className="text-xs text-slate-400">/ {attempt.maxScore}</span>
            </p>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-2xl">
            <p className="text-[10px] uppercase font-black tracking-widest text-slate-400">Accuracy Rate</p>
            <p className="text-xl font-bold text-blue-500 mt-1">{attempt.accuracy}%</p>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-2xl">
            <p className="text-[10px] uppercase font-black tracking-widest text-slate-400">Odisha Rank</p>
            <p className="text-xl font-bold text-amber-500 mt-1">
              #{attempt.rank} <span className="text-[10px] text-slate-400">of 1,420</span>
            </p>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-2xl">
            <p className="text-[10px] uppercase font-black tracking-widest text-slate-400">Percentile</p>
            <p className="text-xl font-bold text-purple-500 mt-1">{attempt.percentile}th</p>
          </div>
        </div>

        {/* TIME TAKEN */}
        <div className="text-xs text-slate-400 font-semibold font-mono">
          Duration Taken: {durationMinutes} mins {durationSeconds} secs • Recorded on: {new Date(attempt.date).toLocaleString()}
        </div>

        {/* SUBSTATS ROW */}
        <div className="flex justify-center gap-6 text-xs font-bold pt-2 border-t border-slate-100/60 dark:border-slate-800/60 max-w-md mx-auto">
          <span className="flex items-center gap-1 text-emerald-500">
            <span className="w-2 h-2 rounded-full bg-emerald-500" /> {attempt.correctCount} Correct
          </span>
          <span className="flex items-center gap-1 text-red-500">
            <span className="w-2 h-2 rounded-full bg-red-500" /> {attempt.incorrectCount} Incorrect
          </span>
          <span className="flex items-center gap-1 text-slate-400">
            <span className="w-2 h-2 rounded-full bg-slate-400" /> {attempt.skippedCount} Skipped
          </span>
        </div>
      </div>

      {/* DETAILED ANALYSIS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* WEAK & STRONG CLASSIFICATIONS */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 space-y-6">
          <div className="space-y-1">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">Curricular Strength Mapping</h3>
            <p className="text-[10px] text-slate-400">Visual mapping of diagnostic performance areas.</p>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500 block">
                Strong Sub-specialties (&gt;=70% accuracy)
              </span>
              {strongSubjects.length === 0 ? (
                <p className="text-xs text-slate-400 italic">No strong subjects registered in this attempt run.</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {strongSubjects.map((sub, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/10 rounded-xl text-xs font-bold"
                    >
                      ✓ {sub}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-500 block">
                Weakness Remediation Node (&lt;70% accuracy)
              </span>
              {weakSubjects.length === 0 ? (
                <p className="text-xs text-emerald-500 italic font-bold">Excellent! Absolute mastery across all subject nodes.</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {weakSubjects.map((sub, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/10 rounded-xl text-xs font-bold"
                    >
                      ⚠️ {sub}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ACTION CHEAT SHEET / EXPORTS */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 space-y-5">
          <div className="space-y-1">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">Knowledge Export Suite</h3>
            <p className="text-[10px] text-slate-400">Download tools to synthesize and study offline.</p>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            <button
              onClick={handlePrintResult}
              className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Printer size={13} />
              Print Score Summary (PDF)
            </button>

            <button
              onClick={handleDownloadIncorrect}
              className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Download size={13} />
              Download Incorrect Ledger (.json)
            </button>

            <button
              onClick={() => setIsRevisionSheetOpen(true)}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Sparkles size={13} />
              Generate Clinical Revision Cheat Sheet
            </button>
          </div>
        </div>
      </div>

      {/* CORE CONTROL HUB ACTIONS */}
      <div className="flex flex-wrap gap-4 justify-center pt-4">
        <button
          onClick={onReviewAnswers}
          className="px-6 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-black rounded-xl transition cursor-pointer"
        >
          Review Answer Key & Rationales
        </button>

        <button
          onClick={onRestartTest}
          className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white text-xs font-black rounded-xl shadow-md transition flex items-center gap-1 cursor-pointer"
        >
          <RefreshCw size={13} /> Practice Again
        </button>

        <button
          onClick={onBackToLobby}
          className="px-6 py-3 bg-slate-900 hover:bg-slate-950 text-white text-xs font-black rounded-xl transition cursor-pointer"
        >
          Exit to Dashboard Lobby
        </button>
      </div>

      {/* REVISION SHEET MODAL POPUP */}
      {isRevisionSheetOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 max-w-2xl w-full p-6 space-y-6 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="space-y-0.5">
                <h4 className="text-sm font-black text-slate-800 dark:text-white flex items-center gap-1.5 text-blue-500">
                  <Sparkles size={16} /> Curated Concept Revision Sheet
                </h4>
                <p className="text-[10px] text-slate-400">Study key diagnostic parameters of missed questions.</p>
              </div>
              <button
                onClick={() => setIsRevisionSheetOpen(false)}
                className="text-xs text-slate-400 hover:text-slate-600"
              >
                ✕ Close
              </button>
            </div>

            <div className="space-y-4">
              {attempt.questions
                .filter((q) => !evaluateAnswerIsCorrect(q, attempt.userAnswers[q.id]))
                .map((q, idx) => (
                  <div
                    key={q.id}
                    className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 rounded-2xl space-y-2 text-xs"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-blue-500 uppercase tracking-wider text-[9px]">
                        Concept {idx + 1}: {q.topic || 'Chemical Pathology'}
                      </span>
                      <span className="text-[9px] text-slate-400">{q.subject}</span>
                    </div>
                    <p className="font-bold text-slate-700 dark:text-slate-300">Q: {q.question}</p>
                    <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-150 dark:border-slate-800 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400 whitespace-pre-line">
                      {q.explanation}
                    </div>
                  </div>
                ))}

              {attempt.questions.filter((q) => !evaluateAnswerIsCorrect(q, attempt.userAnswers[q.id]))
                .length === 0 && (
                <div className="text-center py-8 text-slate-400 font-bold">
                  Absolute perfection! No incorrect questions found to synthesize revision sheets.
                </div>
              )}
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={handleCopyRevisionMarkdown}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold transition cursor-pointer"
              >
                Copy Markdown Cheat Sheet
              </button>
              <button
                onClick={() => setIsRevisionSheetOpen(false)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
