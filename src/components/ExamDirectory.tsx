/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search, Info, Award, Calendar, BookOpen, Clock, Globe, Download, ArrowUpRight, ChevronRight, FileText, CheckCircle
} from 'lucide-react';
import { mockGovtExams, ExamDetails } from '../data/govtExamsData';

interface ExamDirectoryProps {
  selectedExamId: string | null;
  onSelectExam: (id: string | null) => void;
  triggerNotification: (title: string, message: string) => void;
}

export const ExamDirectory: React.FC<ExamDirectoryProps> = ({
  selectedExamId,
  onSelectExam,
  triggerNotification
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'eligibility' | 'pattern' | 'career'>('overview');

  const filteredExams = mockGovtExams.filter(exam =>
    exam.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    exam.recruitingOrg.toLowerCase().includes(searchQuery.toLowerCase()) ||
    exam.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedExam = mockGovtExams.find(e => e.id === selectedExamId);

  return (
    <div className="space-y-6">
      <AnimatePresence mode="wait">
        {!selectedExamId ? (
          // LIST VIEW
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            {/* Search Box */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Search size={16} />
              </span>
              <input
                type="text"
                placeholder="Search exams (e.g. OSSSC, AIIMS, ESIC)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 transition shadow-sm"
              />
            </div>

            {/* List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredExams.map((exam) => (
                <div
                  key={exam.id}
                  onClick={() => onSelectExam(exam.id)}
                  className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 hover:border-blue-500 hover:shadow-lg transition cursor-pointer flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <span className="inline-block px-2.5 py-0.5 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-bold text-[9px] rounded-md uppercase tracking-wider">
                        {exam.category}
                      </span>
                      <span className="font-mono text-[9px] text-slate-400">{exam.code}</span>
                    </div>

                    <h3 className="font-display font-bold text-sm text-slate-800 dark:text-white leading-snug">
                      {exam.title}
                    </h3>
                    
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3">
                      {exam.overview}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex justify-between items-center text-xs font-semibold">
                    <span className="text-slate-400 font-medium">{exam.vacancies} vacancies</span>
                    <span className="text-blue-500 flex items-center gap-1">
                      Check Syllabus <ChevronRight size={14} />
                    </span>
                  </div>
                </div>
              ))}

              {filteredExams.length === 0 && (
                <div className="col-span-full py-12 text-center bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <p className="text-sm text-slate-500">No recruitment exams found matching your query.</p>
                </div>
              )}
            </div>
          </motion.div>
        ) : (
          // DETAILED EXAM VIEW
          <motion.div
            key="details"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Header info */}
            <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 relative">
              <button
                onClick={() => onSelectExam(null)}
                className="absolute top-6 right-6 px-3 py-1.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-[10px] font-bold text-slate-500 hover:text-slate-800 hover:border-slate-300 dark:hover:text-white transition"
              >
                ← Back to List
              </button>

              <div className="space-y-2 max-w-2xl">
                <span className="inline-block px-2.5 py-0.5 bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-bold text-[9px] rounded uppercase">
                  {selectedExam?.category}
                </span>
                <h2 className="font-display text-xl sm:text-2xl font-black text-slate-800 dark:text-white">
                  {selectedExam?.title}
                </h2>
                <p className="text-xs text-slate-400 font-medium">Recruiting Body: <span className="font-bold text-slate-600 dark:text-slate-200">{selectedExam?.recruitingOrg}</span></p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed pt-2">
                  {selectedExam?.overview}
                </p>
              </div>
            </div>

            {/* Tabs selector */}
            <div className="flex border-b border-slate-100 dark:border-slate-800">
              {(['overview', 'eligibility', 'pattern', 'career'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-3 text-xs font-bold border-b-2 transition ${
                    activeTab === tab
                      ? 'border-blue-500 text-blue-500'
                      : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-white'
                  }`}
                >
                  {tab === 'overview' && 'Overview & Dates'}
                  {tab === 'eligibility' && 'Eligibility & Relaxation'}
                  {tab === 'pattern' && 'Pattern & Syllabus'}
                  {tab === 'career' && 'Salary & Job Profile'}
                </button>
              ))}
            </div>

            {/* TAB CONTENTS */}
            <div className="bg-white dark:bg-slate-950 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-6">
              
              {/* TAB 1: OVERVIEW & DATES */}
              {activeTab === 'overview' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-display text-sm font-bold text-slate-800 dark:text-white">Exam Overview Dashboard</h4>
                    <div className="space-y-3 text-xs">
                      <div className="flex justify-between items-center py-2 border-b border-slate-50 dark:border-slate-800">
                        <span className="text-slate-400">Recruitment Code</span>
                        <span className="font-bold font-mono text-slate-800 dark:text-white">{selectedExam?.code}</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-slate-50 dark:border-slate-800">
                        <span className="text-slate-400">Total Vacancies</span>
                        <span className="font-bold text-emerald-600">{selectedExam?.vacancies}</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-slate-50 dark:border-slate-800">
                        <span className="text-slate-400">Selection Process</span>
                        <span className="font-bold text-slate-800 dark:text-slate-200">{selectedExam?.selectionProcess}</span>
                      </div>
                      <div className="flex justify-between items-center py-2">
                        <span className="text-slate-400">Languages Available</span>
                        <span className="font-bold text-slate-800 dark:text-slate-200">{selectedExam?.languages.join(', ')}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-display text-sm font-bold text-slate-800 dark:text-white">Important Recruitment Calendar</h4>
                    <div className="space-y-3">
                      {selectedExam?.importantDates.map((item, idx) => (
                        <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs">
                          <span className="text-slate-500 font-medium">{item.event}</span>
                          <span className="font-mono font-bold text-blue-600 dark:text-blue-400">{item.date}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        onClick={() => {
                          triggerNotification('External Link Triggered 🌐', `Redirecting to ${selectedExam?.recruitingOrg} bulletin portal.`);
                        }}
                        className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition"
                      >
                        Official Notification PDF <Download size={12} />
                      </button>
                      <button
                        onClick={() => {
                          triggerNotification('Official Portal Redirect 🌐', `Navigating to recruiting agency portal.`);
                        }}
                        className="py-2.5 px-4 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-850 text-slate-700 dark:text-slate-200 font-bold rounded-xl text-xs flex items-center gap-1 transition"
                      >
                        Official Website <Globe size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: ELIGIBILITY & AGE */}
              {activeTab === 'eligibility' && (
                <div className="space-y-5">
                  <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-3">
                    <h4 className="font-display text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                      <Info size={16} className="text-blue-500" />
                      Educational Qualifications
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {selectedExam?.qualification}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                    <div className="space-y-2">
                      <span className="font-bold text-slate-400 uppercase text-[10px]">Nationality & Eligibility General Rules</span>
                      <p className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                        {selectedExam?.eligibility}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <span className="font-bold text-slate-400 uppercase text-[10px]">Age Limit & Age Relaxation Rulebooks</span>
                      <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-2">
                        <div className="flex justify-between items-center border-b border-slate-100/40 pb-1.5">
                          <span className="text-slate-400">Baseline age window</span>
                          <span className="font-bold text-slate-800 dark:text-white">{selectedExam?.ageLimit}</span>
                        </div>
                        <div className="text-[11px] text-slate-500 leading-relaxed">
                          <span className="font-bold text-slate-700 dark:text-slate-300 block">Relaxations:</span>
                          {selectedExam?.ageRelaxation}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-2 text-xs">
                    <span className="font-bold text-slate-400 uppercase text-[10px] block">State Council Reservation Mandates</span>
                    <p className="text-slate-600 dark:text-slate-300">
                      {selectedExam?.reservationRules}
                    </p>
                  </div>
                </div>
              )}

              {/* TAB 3: EXAM PATTERN & SYLLABUS */}
              {activeTab === 'pattern' && (
                <div className="space-y-6">
                  {/* Exam Layout Metrics */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                      <span className="text-slate-400 text-[10px] uppercase block">Marking Protocol</span>
                      <span className="font-bold text-slate-800 dark:text-white text-sm block mt-1">{selectedExam?.markingScheme}</span>
                    </div>
                    <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                      <span className="text-slate-400 text-[10px] uppercase block">Negative Marking Penalty</span>
                      <span className="font-bold text-rose-500 text-sm block mt-1">{selectedExam?.negativeMarking}</span>
                    </div>
                    <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                      <span className="text-slate-400 text-[10px] uppercase block">Total Duration Allowed</span>
                      <span className="font-bold text-blue-500 text-sm block mt-1">{selectedExam?.duration}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                    {/* Pattern */}
                    <div className="space-y-3">
                      <h4 className="font-display font-bold text-slate-800 dark:text-white">Exam Marks Breakdown</h4>
                      <div className="space-y-2">
                        {selectedExam?.examPattern.map((sec, idx) => (
                          <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 flex justify-between items-center">
                            <span className="font-semibold text-slate-600 dark:text-slate-300">{sec.section}</span>
                            <span className="font-bold font-mono text-slate-800 dark:text-white">{sec.questions} Qs / {sec.marks} Marks</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Syllabus */}
                    <div className="space-y-3">
                      <h4 className="font-display font-bold text-slate-800 dark:text-white">Approved Topic Syllabus Outline</h4>
                      <div className="space-y-1.5 max-h-[220px] overflow-y-auto pr-1">
                        {selectedExam?.syllabus.map((topic, idx) => (
                          <div key={idx} className="flex items-start gap-2 py-1">
                            <span className="p-0.5 bg-blue-50 dark:bg-blue-950 text-blue-600 rounded mt-0.5">
                              <CheckCircle size={10} />
                            </span>
                            <span className="text-slate-600 dark:text-slate-300 font-medium">{topic}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: CAREER, SALARY, JOB PROFILE */}
              {activeTab === 'career' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                    <div className="space-y-2">
                      <span className="font-bold text-slate-400 uppercase text-[10px]">Monthly Payscale Structure</span>
                      <p className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 text-slate-800 dark:text-slate-200 font-bold text-sm">
                        {selectedExam?.salary}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <span className="font-bold text-slate-400 uppercase text-[10px]">Job Postings Location Scope</span>
                      <p className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                        {selectedExam?.postingLocations}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-2 text-xs">
                    <span className="font-bold text-slate-400 uppercase text-[10px] block">Role & Responsibility Profile</span>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {selectedExam?.jobProfile}
                    </p>
                  </div>

                  <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-2 text-xs">
                    <span className="font-bold text-slate-400 uppercase text-[10px] block">Promotion & Career Ladder Prospects</span>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {selectedExam?.promotionOpps}
                    </p>
                  </div>
                </div>
              )}

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
