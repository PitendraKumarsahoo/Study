/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search, Info, Database, Upload, FileText, CheckCircle, Award, Compass, RefreshCw
} from 'lucide-react';

interface PyqSupportProps {
  onStartPractice: (subject: string) => void;
  triggerNotification: (title: string, message: string) => void;
  addXp: (xp: number) => void;
}

interface PYQPaper {
  id: string;
  examName: string;
  year: number;
  recruitingAuthority: string;
  subject: string;
  totalQuestions: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  source: string;
  tags: string[];
  approved: boolean; // Managed by administrator
}

export const PyqSupport: React.FC<PyqSupportProps> = ({
  onStartPractice,
  triggerNotification,
  addXp
}) => {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Local storage / state managed previous-year questions
  const [papers, setPapers] = useState<PYQPaper[]>([
    {
      id: 'pyq_osssc_2025',
      examName: 'OSSSC Laboratory Technician Recruitment Solved Paper',
      year: 2025,
      recruitingAuthority: 'OSSSC Odisha',
      subject: 'Clinical Pathology, Hematology & Urinalysis',
      totalQuestions: 100,
      difficulty: 'Medium',
      source: 'State Examination Board',
      tags: ['OSSSC', 'Hematology', '2025 Solved'],
      approved: true
    },
    {
      id: 'pyq_esic_2024',
      examName: 'ESIC Multi-zone Laboratory Superintendent Examination',
      year: 2024,
      recruitingAuthority: 'ESIC Central Board',
      subject: 'Microbiology, Serology & Parasitology',
      totalQuestions: 80,
      difficulty: 'Hard',
      source: 'ESIC Gazette',
      tags: ['ESIC', 'Central Govt', 'Microbiology'],
      approved: true
    },
    {
      id: 'pyq_aiims_2026_draft',
      examName: 'AIIMS Grade-I Laboratory Officer Smear Diagnostics',
      year: 2026,
      recruitingAuthority: 'AIIMS Delhi',
      subject: 'Advanced Histotechnology & Molecular Diagnostics',
      totalQuestions: 90,
      difficulty: 'Hard',
      source: 'AIIMS Research Archives',
      tags: ['AIIMS', 'Molecular', 'HLA Typing'],
      approved: false // Needs approval to display to students!
    }
  ]);

  // Admin upload states
  const [newExamName, setNewExamName] = useState('');
  const [newYear, setNewYear] = useState(2026);
  const [newAuthority, setNewAuthority] = useState('OSSSC Odisha');
  const [newSubject, setNewSubject] = useState('Biochemistry');
  const [newQuestionsCount, setNewQuestionsCount] = useState(100);
  const [newDifficulty, setNewDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [newSource, setNewSource] = useState('Approved Syllabus Archive');
  const [newTagsString, setNewTagsString] = useState('OSSSC, Solved');

  const handleAdminUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExamName.trim()) {
      triggerNotification('Validation Error 🚨', 'Please enter a valid examination name.');
      return;
    }

    const tags = newTagsString.split(',').map(t => t.trim()).filter(Boolean);
    const newPaper: PYQPaper = {
      id: `pyq_custom_${Date.now()}`,
      examName: newExamName,
      year: Number(newYear),
      recruitingAuthority: newAuthority,
      subject: newSubject,
      totalQuestions: Number(newQuestionsCount),
      difficulty: newDifficulty,
      source: newSource,
      tags,
      approved: false // Must be approved explicitly!
    };

    setPapers([newPaper, ...papers]);
    setNewExamName('');
    triggerNotification('Paper Queued 📥', 'New exam-paper uploaded successfully. Awaiting administrator approval.');
  };

  const handleApprovePaper = (id: string) => {
    setPapers(papers.map(p => p.id === id ? { ...p, approved: true } : p));
    triggerNotification('Content Approved! ✅', 'PYQ paper approved and made live for the students directory.');
  };

  const handleDeletePaper = (id: string) => {
    setPapers(papers.filter(p => p.id !== id));
    triggerNotification('Content Removed 🗑️', 'PYQ paper deleted from database.');
  };

  // Only approved papers are visible to students
  const visiblePapers = papers.filter(p => {
    // If in admin mode, show all; otherwise show only approved
    const matchApproval = isAdminMode || p.approved;
    const matchSearch = p.examName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        p.recruitingAuthority.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchApproval && matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header controls with toggle */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl">
        <div className="space-y-0.5 text-center sm:text-left">
          <h4 className="font-display text-sm font-bold text-slate-800 dark:text-white">Solved Previous Year Papers</h4>
          <p className="text-[10px] text-slate-400">Strictly verified past papers managed by approved medical educators.</p>
        </div>

        <button
          onClick={() => setIsAdminMode(!isAdminMode)}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition ${
            isAdminMode
              ? 'bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 border border-purple-150'
              : 'bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-700'
          }`}
        >
          {isAdminMode ? 'Exit Admin Board' : 'Educator Admin Board'}
        </button>
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* PYQ PAPERS LIST */}
        <div className="lg:col-span-2 space-y-4">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
              <Search size={16} />
            </span>
            <input
              type="text"
              placeholder="Search solved papers by name, authority, or tag..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 transition shadow-sm"
            />
          </div>

          <div className="space-y-3">
            {visiblePapers.map((paper) => (
              <div
                key={paper.id}
                className={`p-5 bg-white dark:bg-slate-950 border rounded-3xl transition-all ${
                  !paper.approved ? 'border-dashed border-amber-300 bg-amber-50/10' : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[9px] font-mono font-bold bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded">
                        {paper.recruitingAuthority} • {paper.year}
                      </span>
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded font-mono ${
                        paper.difficulty === 'Easy' ? 'bg-emerald-50 text-emerald-600' :
                        paper.difficulty === 'Medium' ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'
                      }`}>
                        {paper.difficulty}
                      </span>
                      {!paper.approved && (
                        <span className="text-[9px] font-bold bg-amber-100 dark:bg-amber-950/40 text-amber-600 px-1.5 py-0.5 rounded uppercase">
                          Awaiting Approval
                        </span>
                      )}
                    </div>

                    <span className="text-[10px] text-slate-400 font-bold">{paper.totalQuestions} Questions</span>
                  </div>

                  <h4 className="font-display font-bold text-sm text-slate-800 dark:text-white leading-snug">
                    {paper.examName}
                  </h4>

                  <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-2xl text-[11px] text-slate-500 space-y-1">
                    <div><span className="font-bold text-slate-400">Core Subject:</span> {paper.subject}</div>
                    <div><span className="font-bold text-slate-400">Source:</span> {paper.source}</div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {paper.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="text-[9px] font-bold text-slate-400 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 px-2 py-0.5 rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs">
                    <span className="text-slate-400 text-[10px]">Ready to study</span>
                    
                    <div className="flex gap-2">
                      {isAdminMode && !paper.approved && (
                        <button
                          onClick={() => handleApprovePaper(paper.id)}
                          className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition"
                        >
                          Approve & Publish
                        </button>
                      )}

                      {isAdminMode && (
                        <button
                          onClick={() => handleDeletePaper(paper.id)}
                          className="px-2 py-1 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 font-bold rounded-lg transition"
                        >
                          Delete
                        </button>
                      )}

                      {paper.approved && (
                        <button
                          onClick={() => {
                            onStartPractice(paper.subject);
                            triggerNotification('Launching PYQ Practice 📚', `Pertaining to ${paper.examName}.`);
                          }}
                          className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition"
                        >
                          Practice Paper
                        </button>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            ))}

            {visiblePapers.length === 0 && (
              <div className="py-12 text-center bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800">
                <p className="text-xs text-slate-400">
                  {isAdminMode ? 'No papers uploaded yet.' : 'Approved papers will be shown here once uploaded by educators.'}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* ADMIN UPLOAD CARD PANEL */}
        <div className="space-y-4">
          {isAdminMode ? (
            <div className="p-5 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-3xl space-y-4">
              <span className="font-bold text-slate-400 text-[10px] uppercase block">Upload Solved Paper Draft</span>
              
              <form onSubmit={handleAdminUpload} className="space-y-3.5 text-xs">
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 font-bold">EXAM PAPER NAME</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. OSSSC Lab Technician 2026 Core Paper"
                    value={newExamName}
                    onChange={(e) => setNewExamName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 font-bold">YEAR</label>
                    <input
                      type="number"
                      value={newYear}
                      onChange={(e) => setNewYear(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 font-bold">QUESTIONS</label>
                    <input
                      type="number"
                      value={newQuestionsCount}
                      onChange={(e) => setNewQuestionsCount(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 font-bold">RECRUITING BODY</label>
                  <input
                    type="text"
                    value={newAuthority}
                    onChange={(e) => setNewAuthority(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 font-bold">TAGS (COMMA SEPARATED)</label>
                  <input
                    type="text"
                    placeholder="OSSSC, Solved, 2026"
                    value={newTagsString}
                    onChange={(e) => setNewTagsString(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition flex items-center justify-center gap-1"
                >
                  <Upload size={14} /> Queue Upload
                </button>
              </form>
            </div>
          ) : (
            <div className="p-5 bg-gradient-to-br from-indigo-50/50 to-blue-100/50 dark:from-slate-900 dark:to-indigo-950/20 border border-indigo-100/40 dark:border-slate-800 rounded-3xl space-y-3.5">
              <span className="p-2.5 bg-indigo-50 dark:bg-slate-800 text-indigo-500 rounded-2xl w-max block">
                <Database size={18} />
              </span>
              <h5 className="font-display font-bold text-xs text-slate-800 dark:text-white">Copyright Integrity Mandate</h5>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                We strictly adhere to medical board intellectual integrity criteria. All copyrighted past papers undergo sanitization. Unofficial summaries are strictly restricted until fully audited by state educators.
              </p>
              <div className="p-3 bg-white/60 dark:bg-slate-950/40 rounded-xl border border-white/80 dark:border-slate-800 flex items-center gap-2 text-[10px] text-slate-400">
                <Info size={14} className="text-indigo-500" />
                <span>To volunteer as an approved state medical question compiler, message educators.</span>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
