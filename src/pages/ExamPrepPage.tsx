/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import {
  GraduationCap, Calendar, Award, Sparkles, FileText, Compass, Briefcase, Bot, LayoutDashboard, Bookmark, FolderLock
} from 'lucide-react';

// Import sub-components
import { GovtExamDashboard } from '../components/GovtExamDashboard';
import { ExamDirectory } from '../components/ExamDirectory';
import { PreparationRoadmap } from '../components/PreparationRoadmap';
import { SubjectPrepList } from '../components/SubjectPrepList';
import { QuestionPracticeArea } from '../components/QuestionPracticeArea';
import { MockTestSystem } from '../components/MockTestSystem';
import { PyqSupport } from '../components/PyqSupport';
import { CurrentAffairsManager } from '../components/CurrentAffairsManager';
import { AiLearningCoach } from '../components/AiLearningCoach';
import { CareerCorner } from '../components/CareerCorner';

type MainTab = 'dashboard' | 'directory' | 'roadmaps' | 'subjects' | 'practice' | 'ai_coach' | 'career';

export const ExamPrepPage: React.FC = () => {
  const {
    currentPage,
    setCurrentPage,
    triggerNotification,
    addXp
  } = useApp();

  // Active sub-tab inside 'govt_exam_prep'
  const [activeSubTab, setActiveSubTab] = useState<MainTab>('dashboard');
  
  // Selected exam inside directory & roadmap sync
  const [selectedExamId, setSelectedExamId] = useState<string | null>('osssc_dmlt');

  // Selected subject for fast practice launcher
  const [selectedPracticeSubject, setSelectedPracticeSubject] = useState<string | null>(null);

  if (
    currentPage !== 'govt_exam_prep' &&
    currentPage !== 'current_affairs' &&
    currentPage !== 'previous_year_questions' &&
    currentPage !== 'mock_tests'
  ) {
    return null;
  }

  const handleNavigateToExam = (examId: string) => {
    setSelectedExamId(examId);
    setActiveSubTab('directory');
  };

  const handleNavigateToSection = (section: string) => {
    if (section === 'exam_directory') {
      setActiveSubTab('directory');
    }
  };

  const handleStartSubjectPractice = (subjectName: string) => {
    setSelectedPracticeSubject(subjectName);
    setActiveSubTab('practice');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="space-y-6 pb-24"
    >
      {/* ================================================= */}
      {/* DYNAMIC TITLE BANNER BASE ON NAVIGATION ROUTE */}
      {/* ================================================= */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-black text-slate-800 dark:text-white flex items-center gap-2">
            {currentPage === 'govt_exam_prep' && (
              <>
                <GraduationCap className="text-blue-500" size={28} />
                OSSSC & Govt Exam Preparation Hub
              </>
            )}
            {currentPage === 'current_affairs' && (
              <>
                <Sparkles className="text-indigo-500 animate-pulse" size={28} />
                Clinical Current Affairs
              </>
            )}
            {currentPage === 'previous_year_questions' && (
              <>
                <FileText className="text-blue-500" size={28} />
                Previous Year Papers Vault
              </>
            )}
            {currentPage === 'mock_tests' && (
              <>
                <Award className="text-amber-500" size={28} />
                Live Mock Test Arena
              </>
            )}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
            {currentPage === 'govt_exam_prep' && "Access Odisha's most advanced computer-based preparation engine customized for diploma and degree laboratory technologists."}
            {currentPage === 'current_affairs' && "Stay updated on global biosafety modifications, national healthcare policies, and local state clinical recruitment postings."}
            {currentPage === 'previous_year_questions' && "Examine authentic solved question papers containing detailed explanations and clinical rationale."}
            {currentPage === 'mock_tests' && "Participate in real-time randomized mock exams under negative marking rules to compute your Odisha statewide rank."}
          </p>
        </div>
      </div>

      {/* ================================================= */}
      {/* PRIMARY TAB BAR FOR GOVT EXAM PREP HOME PORTAL */}
      {/* ================================================= */}
      {currentPage === 'govt_exam_prep' && (
        <div className="flex flex-wrap border-b border-slate-100 dark:border-slate-800/80 gap-1.5 pb-0.5">
          <button
            onClick={() => setActiveSubTab('dashboard')}
            className={`px-4 py-2.5 text-xs font-bold rounded-xl transition flex items-center gap-1.5 ${
              activeSubTab === 'dashboard'
                ? 'bg-blue-500 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-900'
            }`}
          >
            <LayoutDashboard size={14} /> Exam Dashboard
          </button>
          
          <button
            onClick={() => setActiveSubTab('directory')}
            className={`px-4 py-2.5 text-xs font-bold rounded-xl transition flex items-center gap-1.5 ${
              activeSubTab === 'directory'
                ? 'bg-blue-500 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-900'
            }`}
          >
            <Compass size={14} /> Exam Directory
          </button>

          <button
            onClick={() => setActiveSubTab('roadmaps')}
            className={`px-4 py-2.5 text-xs font-bold rounded-xl transition flex items-center gap-1.5 ${
              activeSubTab === 'roadmaps'
                ? 'bg-blue-500 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-900'
            }`}
          >
            <Calendar size={14} /> Preparation Roadmaps
          </button>

          <button
            onClick={() => setActiveSubTab('subjects')}
            className={`px-4 py-2.5 text-xs font-bold rounded-xl transition flex items-center gap-1.5 ${
              activeSubTab === 'subjects'
                ? 'bg-blue-500 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-900'
            }`}
          >
            <FileText size={14} /> Subject Prep Folders
          </button>

          <button
            onClick={() => {
              setSelectedPracticeSubject(null);
              setActiveSubTab('practice');
            }}
            className={`px-4 py-2.5 text-xs font-bold rounded-xl transition flex items-center gap-1.5 ${
              activeSubTab === 'practice'
                ? 'bg-blue-500 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-900'
            }`}
          >
            <GraduationCap size={14} /> Practice Room
          </button>

          <button
            onClick={() => setActiveSubTab('ai_coach')}
            className={`px-4 py-2.5 text-xs font-bold rounded-xl transition flex items-center gap-1.5 ${
              activeSubTab === 'ai_coach'
                ? 'bg-blue-500 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-900'
            }`}
          >
            <Bot size={14} /> AI Study Planner & Coach
          </button>

          <button
            onClick={() => setActiveSubTab('career')}
            className={`px-4 py-2.5 text-xs font-bold rounded-xl transition flex items-center gap-1.5 ${
              activeSubTab === 'career'
                ? 'bg-blue-500 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-900'
            }`}
          >
            <Briefcase size={14} /> Career & Soft Skills
          </button>
        </div>
      )}

      {/* ================================================= */}
      {/* ROUTED CONTENT VIEWPORT */}
      {/* ================================================= */}
      <div className="pt-2">
        <AnimatePresence mode="wait">
          
          {/* A. GOVT EXAM PREP SCREEN */}
          {currentPage === 'govt_exam_prep' && (
            <div key="govt_prep">
              {activeSubTab === 'dashboard' && (
                <GovtExamDashboard
                  onNavigateToExam={handleNavigateToExam}
                  onNavigateToSection={handleNavigateToSection}
                />
              )}

              {activeSubTab === 'directory' && (
                <ExamDirectory
                  selectedExamId={selectedExamId}
                  onSelectExam={setSelectedExamId}
                  triggerNotification={triggerNotification}
                />
              )}

              {activeSubTab === 'roadmaps' && (
                <PreparationRoadmap
                  selectedExamId={selectedExamId || 'osssc_dmlt'}
                  triggerNotification={triggerNotification}
                  addXp={addXp}
                />
              )}

              {activeSubTab === 'subjects' && (
                <SubjectPrepList
                  onStartSubjectPractice={handleStartSubjectPractice}
                  triggerNotification={triggerNotification}
                  addXp={addXp}
                />
              )}

              {activeSubTab === 'practice' && (
                <QuestionPracticeArea
                  initialSubject={selectedPracticeSubject}
                  triggerNotification={triggerNotification}
                  addXp={addXp}
                />
              )}

              {activeSubTab === 'ai_coach' && (
                <AiLearningCoach
                  triggerNotification={triggerNotification}
                  addXp={addXp}
                />
              )}

              {activeSubTab === 'career' && (
                <CareerCorner
                  triggerNotification={triggerNotification}
                  addXp={addXp}
                />
              )}
            </div>
          )}

          {/* B. CURRENT AFFAIRS SCREEN */}
          {currentPage === 'current_affairs' && (
            <div key="current_affairs">
              <CurrentAffairsManager
                triggerNotification={triggerNotification}
                addXp={addXp}
              />
            </div>
          )}

          {/* C. PREVIOUS YEAR PAPERS SCREEN */}
          {currentPage === 'previous_year_questions' && (
            <div key="pyqs">
              <PyqSupport
                onStartPractice={handleStartSubjectPractice}
                triggerNotification={triggerNotification}
                addXp={addXp}
              />
            </div>
          )}

          {/* D. LIVE MOCK TESTS SCREEN */}
          {currentPage === 'mock_tests' && (
            <div key="mock_tests">
              <MockTestSystem
                triggerNotification={triggerNotification}
                addXp={addXp}
              />
            </div>
          )}

        </AnimatePresence>
      </div>
    </motion.div>
  );
};
