/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  PlusCircle, Trash2, Edit, Save, ArrowLeft, RefreshCw, Download, Upload, CheckSquare, Search, Sliders, Database, Eye, X, BookOpen, AlertTriangle
} from 'lucide-react';
import { Question, QuestionType, QuestionDifficulty } from '../../types';

interface TestAdminProps {
  questions: Question[];
  onUpdateQuestions: (newQuestions: Question[]) => void;
  onCloseAdmin: () => void;
}

export const TestAdmin: React.FC<TestAdminProps> = ({
  questions,
  onUpdateQuestions,
  onCloseAdmin
}) => {
  const [search, setSearch] = useState<string>('');
  const [filterSubject, setFilterSubject] = useState<string>('All');
  const [filterDifficulty, setFilterDifficulty] = useState<string>('All');
  const [filterType, setFilterType] = useState<string>('All');

  // Form State for creating/editing
  const [editingQuestion, setEditingQuestion] = useState<Partial<Question> | null>(null);
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [bulkText, setBulkText] = useState<string>('');
  const [isBulkOpen, setIsBulkOpen] = useState<boolean>(false);

  // Form Field helpers
  const [optionsText, setOptionsText] = useState<string>('');
  const [matchLeftText, setMatchLeftText] = useState<string>('');
  const [matchRightText, setMatchRightText] = useState<string>('');

  const subjects = ['All', ...Array.from(new Set(questions.map(q => q.subject).filter(Boolean)))];
  const difficulties = ['All', 'Easy', 'Medium', 'Hard', 'Govt Exam', 'Clinical', 'Practical'];
  const types = ['All', 'single_mcq', 'multi_mcq', 'true_false', 'match_following', 'fill_blanks', 'assertion_reason', 'case_study', 'subjective_short', 'subjective_long'];

  // Filter logic
  const filteredQuestions = questions.filter((q) => {
    const matchesSearch = q.question.toLowerCase().includes(search.toLowerCase()) || 
                          (q.topic && q.topic.toLowerCase().includes(search.toLowerCase()));
    const matchesSubject = filterSubject === 'All' || q.subject === filterSubject;
    const matchesDifficulty = filterDifficulty === 'All' || q.difficulty === filterDifficulty;
    const matchesType = filterType === 'All' || q.type === filterType;
    return matchesSearch && matchesSubject && matchesDifficulty && matchesType;
  });

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this question? This action cannot be undone.')) {
      const updated = questions.filter((q) => q.id !== id);
      onUpdateQuestions(updated);
    }
  };

  const handleEdit = (q: Question) => {
    setEditingQuestion(q);
    setOptionsText(q.options ? q.options.join('\n') : '');
    setMatchLeftText(q.matchLeft ? q.matchLeft.join('\n') : '');
    setMatchRightText(q.matchRight ? q.matchRight.join('\n') : '');
    setIsFormOpen(true);
  };

  const handleCreateNew = () => {
    setEditingQuestion({
      id: `q_${Date.now()}`,
      type: 'single_mcq',
      question: '',
      options: ['Option A', 'Option B', 'Option C', 'Option D'],
      correctAnswerIndex: 0,
      explanation: '',
      difficulty: 'Medium',
      subject: 'Hematology & Blood Banking',
      chapter: '',
      topic: '',
      marks: 1,
      negativeMarks: 0.25,
      estimatedTimeSeconds: 60,
      status: 'Approved',
      createdDate: new Date().toISOString(),
      modifiedDate: new Date().toISOString()
    });
    setOptionsText('Option A\nOption B\nOption C\nOption D');
    setMatchLeftText('');
    setMatchRightText('');
    setIsFormOpen(true);
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingQuestion) return;

    // Compile dynamic option structures
    const updatedQ: Question = {
      ...(editingQuestion as Question),
      modifiedDate: new Date().toISOString()
    };

    if (optionsText.trim()) {
      updatedQ.options = optionsText.split('\n').map((o) => o.trim()).filter(Boolean);
    }

    if (matchLeftText.trim() && matchRightText.trim()) {
      updatedQ.matchLeft = matchLeftText.split('\n').map((o) => o.trim()).filter(Boolean);
      updatedQ.matchRight = matchRightText.split('\n').map((o) => o.trim()).filter(Boolean);
      
      // Default sequential mapping if map not set
      if (!updatedQ.matchCorrectMap) {
        const tempMap: Record<number, number> = {};
        updatedQ.matchLeft.forEach((_, idx) => {
          tempMap[idx] = idx;
        });
        updatedQ.matchCorrectMap = tempMap;
      }
    }

    // Insert or update in question bank
    const exists = questions.some((q) => q.id === updatedQ.id);
    let newQuestions: Question[] = [];
    if (exists) {
      newQuestions = questions.map((q) => (q.id === updatedQ.id ? updatedQ : q));
    } else {
      newQuestions = [updatedQ, ...questions];
    }

    onUpdateQuestions(newQuestions);
    setIsFormOpen(false);
    setEditingQuestion(null);
  };

  const handleBulkImport = () => {
    try {
      const parsed = JSON.parse(bulkText);
      if (Array.isArray(parsed)) {
        onUpdateQuestions([...parsed, ...questions]);
        alert(`Successfully imported ${parsed.length} questions into the active bank!`);
        setIsBulkOpen(false);
        setBulkText('');
      } else {
        alert('Invalid JSON! Must be an array of Question objects.');
      }
    } catch (err: any) {
      alert(`Import error: ${err.message}`);
    }
  };

  const handleBulkExport = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(questions, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute('href', dataStr);
    dlAnchor.setAttribute('download', 'DMLT_Complete_QuestionBank.json');
    document.body.appendChild(dlAnchor);
    dlAnchor.click();
    dlAnchor.remove();
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* HEADER SECTION */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-blue-500">
            <Database size={18} />
            <h3 className="text-sm font-black uppercase tracking-wider">Educational Authoring Engine</h3>
          </div>
          <p className="text-[11px] text-slate-400">Add, edit, approve, and bulk import/export clinical DMLT questions.</p>
        </div>

        <div className="flex gap-2 flex-wrap">
          <button
            onClick={handleCreateNew}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer"
          >
            <PlusCircle size={13} />
            Create Item
          </button>
          <button
            onClick={() => setIsBulkOpen(true)}
            className="px-3 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer"
          >
            <Upload size={13} />
            Bulk Import
          </button>
          <button
            onClick={handleBulkExport}
            className="px-3 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer"
          >
            <Download size={13} />
            Bulk Export
          </button>
          <button
            onClick={onCloseAdmin}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-950 text-white rounded-xl text-xs font-black transition cursor-pointer"
          >
            Exit Admin
          </button>
        </div>
      </div>

      {/* FILTER CONTROLS */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 space-y-4 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search questions or topics..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:border-blue-500 text-slate-700 dark:text-slate-300"
            />
          </div>

          <select
            value={filterSubject}
            onChange={(e) => setFilterSubject(e.target.value)}
            className="px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-700 dark:text-slate-300 focus:outline-none cursor-pointer"
          >
            <option value="All">All Subjects</option>
            {subjects.filter(s => s !== 'All').map((sub, i) => (
              <option key={i} value={sub ?? ''}>{sub}</option>
            ))}
          </select>

          <select
            value={filterDifficulty}
            onChange={(e) => setFilterDifficulty(e.target.value)}
            className="px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-700 dark:text-slate-300 focus:outline-none cursor-pointer"
          >
            {difficulties.map((diff, i) => (
              <option key={i} value={diff}>{diff === 'All' ? 'All Difficulties' : diff}</option>
            ))}
          </select>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-700 dark:text-slate-300 focus:outline-none cursor-pointer"
          >
            {types.map((type, i) => (
              <option key={i} value={type}>{type === 'All' ? 'All Formats' : type.replace('_', ' ').toUpperCase()}</option>
            ))}
          </select>
        </div>
      </div>

      {/* ITEMS TABLE */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 bg-slate-50 dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs font-bold text-slate-400">
          <span>Item Bank ({filteredQuestions.length} of {questions.length} items)</span>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {filteredQuestions.length === 0 ? (
            <div className="text-center py-12 text-slate-400 font-semibold text-xs">
              No questions found matching active filters.
            </div>
          ) : (
            filteredQuestions.map((q) => (
              <div
                key={q.id}
                className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/50 dark:hover:bg-slate-950/20 transition"
              >
                <div className="space-y-1.5 flex-grow max-w-3xl">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[9px] font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded">
                      ID: {q.id}
                    </span>
                    <span className="text-[9px] font-black uppercase tracking-wider bg-blue-500/10 text-blue-500 px-2.5 py-0.5 rounded-full">
                      {q.type.replace('_', ' ')}
                    </span>
                    <span className="text-[9px] font-bold text-slate-400 uppercase">
                      {q.subject}
                    </span>
                  </div>

                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 line-clamp-2">
                    {q.question}
                  </p>

                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-slate-400 font-bold">
                    <span>Topic: <strong className="text-slate-500">{q.topic || 'General'}</strong></span>
                    <span>Diff: <strong className="text-slate-500">{q.difficulty}</strong></span>
                    {q.examName && (
                      <span className="text-amber-500 font-black">
                        🏆 PYQ: {q.examName} ({q.examYear})
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => handleEdit(q)}
                    className="p-2 bg-blue-50 hover:bg-blue-100 text-blue-600 dark:bg-blue-950/30 dark:hover:bg-blue-900/30 rounded-xl transition cursor-pointer"
                  >
                    <Edit size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete(q.id)}
                    className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 dark:bg-rose-950/30 dark:hover:bg-rose-900/30 rounded-xl transition cursor-pointer"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* DETAILED CREATE / EDIT FORM MODAL */}
      {isFormOpen && editingQuestion && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveForm}
            className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 max-w-2xl w-full p-6 space-y-5 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800">
              <h4 className="text-sm font-black text-slate-800 dark:text-white flex items-center gap-1.5 text-blue-500">
                <Database size={16} />
                {editingQuestion.id?.startsWith('q_') ? 'Add New Evaluation Item' : 'Modify Syllabus Item'}
              </h4>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-xs"
              >
                ✕ Close
              </button>
            </div>

            {/* FORM BODY */}
            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Question Layout Type</label>
                  <select
                    value={editingQuestion.type}
                    onChange={(e) => setEditingQuestion({ ...editingQuestion, type: e.target.value as QuestionType })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none"
                  >
                    <option value="single_mcq">Single Correct MCQ</option>
                    <option value="multi_mcq">Multiple Correct MCQ</option>
                    <option value="true_false">True / False</option>
                    <option value="match_following">Match the Following</option>
                    <option value="fill_blanks">Fill in the Blanks</option>
                    <option value="assertion_reason">Assertion & Reason</option>
                    <option value="image_based">Image-based Question</option>
                    <option value="case_study">Clinical Case-based</option>
                    <option value="lab_scenario">Laboratory Scenario</option>
                    <option value="instrument_id">Instrument Identification</option>
                    <option value="report_interpretation">Report Interpretation</option>
                    <option value="subjective_short">Subjective Short Notes</option>
                    <option value="subjective_long">Subjective Long Answer</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Difficulty Level</label>
                  <select
                    value={editingQuestion.difficulty}
                    onChange={(e) => setEditingQuestion({ ...editingQuestion, difficulty: e.target.value as QuestionDifficulty })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                    <option value="Govt Exam">Government Exam Level</option>
                    <option value="Clinical">Clinical Level</option>
                    <option value="Practical">Practical Level</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-400">Question Content (Query Text)</label>
                <textarea
                  rows={3}
                  required
                  value={editingQuestion.question}
                  onChange={(e) => setEditingQuestion({ ...editingQuestion, question: e.target.value })}
                  placeholder="Type the clinical query text..."
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none leading-relaxed"
                />
              </div>

              {/* Options lists for MCQ types */}
              {(editingQuestion.type === 'single_mcq' ||
                editingQuestion.type === 'multi_mcq' ||
                editingQuestion.type === 'assertion_reason' ||
                editingQuestion.type === 'instrument_id' ||
                editingQuestion.type === 'case_study' ||
                editingQuestion.type === 'lab_scenario' ||
                editingQuestion.type === 'report_interpretation' ||
                editingQuestion.type === 'image_based') && (
                <div className="space-y-2">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400 block">Options List (One option per line)</label>
                    <textarea
                      rows={3}
                      value={optionsText}
                      onChange={(e) => setOptionsText(e.target.value)}
                      placeholder="Option A&#10;Option B&#10;Option C&#10;Option D"
                      className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none leading-normal font-mono"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-400 block">Correct Option Index (0-based)</label>
                      <input
                        type="number"
                        min="0"
                        max="10"
                        value={editingQuestion.correctAnswerIndex ?? 0}
                        onChange={(e) => setEditingQuestion({ ...editingQuestion, correctAnswerIndex: parseInt(e.target.value, 10) })}
                        className="w-full p-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none font-mono"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* MATCH THE FOLLOWING SUBINPUTS */}
              {editingQuestion.type === 'match_following' && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Left Column (One per line)</label>
                    <textarea
                      rows={3}
                      value={matchLeftText}
                      onChange={(e) => setMatchLeftText(e.target.value)}
                      placeholder="Turk's Fluid&#10;Hayem's Fluid"
                      className="w-full p-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none font-mono"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Right Column (One per line, matches in order)</label>
                    <textarea
                      rows={3}
                      value={matchRightText}
                      onChange={(e) => setMatchRightText(e.target.value)}
                      placeholder="Total Leukocyte Count&#10;Total Erythrocyte Count"
                      className="w-full p-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none font-mono"
                    />
                  </div>
                </div>
              )}

              {/* PYQ FUTURE-PROOFING COMPLIANCE FIELDS */}
              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 space-y-3">
                <span className="font-black text-[9px] uppercase tracking-wider text-slate-400 block">
                  Future-Proof PYQ Metadata (Previous Year Exam References)
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400">Exam Name</label>
                    <input
                      type="text"
                      value={editingQuestion.examName ?? ''}
                      onChange={(e) => setEditingQuestion({ ...editingQuestion, examName: e.target.value })}
                      placeholder="e.g. OSSSC recruitment"
                      className="w-full p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400">Exam Year</label>
                    <input
                      type="number"
                      value={editingQuestion.examYear ?? ''}
                      onChange={(e) => setEditingQuestion({ ...editingQuestion, examYear: e.target.value ? parseInt(e.target.value, 10) : undefined })}
                      placeholder="e.g. 2024"
                      className="w-full p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none font-mono"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400">Authority</label>
                    <input
                      type="text"
                      value={editingQuestion.examAuthority ?? ''}
                      onChange={(e) => setEditingQuestion({ ...editingQuestion, examAuthority: e.target.value })}
                      placeholder="e.g. OSSSC Cuttack"
                      className="w-full p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400">Q No.</label>
                    <input
                      type="number"
                      value={editingQuestion.questionNumber ?? ''}
                      onChange={(e) => setEditingQuestion({ ...editingQuestion, questionNumber: e.target.value ? parseInt(e.target.value, 10) : undefined })}
                      placeholder="e.g. 45"
                      className="w-full p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* RATIONALE & OTHER INFO */}
              <div className="space-y-1">
                <label className="font-bold text-slate-400 block">Explanation / Rationale Details</label>
                <textarea
                  rows={3}
                  required
                  value={editingQuestion.explanation}
                  onChange={(e) => setEditingQuestion({ ...editingQuestion, explanation: e.target.value })}
                  placeholder="Provide clinical rationale. For MCQs, also highlight why correctness applies..."
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none leading-normal"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Subject</label>
                  <input
                    type="text"
                    required
                    value={editingQuestion.subject ?? ''}
                    onChange={(e) => setEditingQuestion({ ...editingQuestion, subject: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none font-sans"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-400">Topic Node</label>
                  <input
                    type="text"
                    value={editingQuestion.topic ?? ''}
                    onChange={(e) => setEditingQuestion({ ...editingQuestion, topic: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Marks</label>
                    <input
                      type="number"
                      step="0.5"
                      min="1"
                      value={editingQuestion.marks ?? 1}
                      onChange={(e) => setEditingQuestion({ ...editingQuestion, marks: parseFloat(e.target.value) })}
                      className="w-full p-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Neg. Marks</label>
                    <input
                      type="number"
                      step="0.25"
                      min="0"
                      value={editingQuestion.negativeMarks ?? 0}
                      onChange={(e) => setEditingQuestion({ ...editingQuestion, negativeMarks: parseFloat(e.target.value) })}
                      className="w-full p-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* FORM FOOTER */}
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black transition flex items-center gap-1 cursor-pointer"
              >
                <Save size={12} />
                Save Question to Ledger
              </button>
            </div>
          </form>
        </div>
      )}

      {/* BULK IMPORT POPUP MODAL */}
      {isBulkOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 max-w-lg w-full p-6 space-y-5 shadow-2xl">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800">
              <h4 className="text-sm font-black text-slate-800 dark:text-white flex items-center gap-1 text-blue-500">
                <Upload size={14} /> Bulk JSON Importer
              </h4>
              <button
                onClick={() => setIsBulkOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-xs"
              >
                ✕ Close
              </button>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
                Paste JSON Array below:
              </label>
              <textarea
                rows={10}
                value={bulkText}
                onChange={(e) => setBulkText(e.target.value)}
                placeholder="[ { 'id': 'q_custom_01', 'type': 'single_mcq', 'question': 'Example question...', ... } ]"
                className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-[11px] focus:outline-none font-mono"
              />
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => setIsBulkOpen(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold transition"
              >
                Cancel
              </button>
              <button
                onClick={handleBulkImport}
                disabled={!bulkText.trim()}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black transition disabled:opacity-40 cursor-pointer"
              >
                Validate & Import Questions
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
