/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AppProvider, useApp } from './context/AppContext';
import { Navigation } from './components/Navigation';
import { AuthModal } from './components/AuthModal';
import { GeneralPage } from './pages/GeneralPage';
import { DashboardPage } from './pages/DashboardPage';
import { CurriculumPage } from './pages/CurriculumPage';
import { ExamPrepPage } from './pages/ExamPrepPage';
import { TestCenterPage } from './pages/TestCenterPage';
import { StudyToolsPage } from './pages/StudyToolsPage';
import { PersonalPage } from './pages/PersonalPage';
import { PracticalLabPage } from './pages/PracticalLabPage';
import { CommunityForumPage } from './pages/CommunityForumPage';
import { Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

function AppContent() {
  const { currentPage, notification } = useApp();

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 text-slate-800 dark:text-slate-200 flex flex-col transition-colors duration-300">
      
      {/* 1. Header & Sidebars */}
      <Navigation />

      {/* 2. Main Stage (On desktop, padded to give the permanent sidebar space) */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 lg:pl-72 transition-all">
        <AnimatePresence mode="wait">
          {/* Each page handles its own route matching internally and renders accordingly */}
          <GeneralPage key="general" />
          <DashboardPage key="dashboard" />
          <CurriculumPage key="curriculum" />
          <ExamPrepPage key="examprep" />
          <TestCenterPage key="testcenter" />
          <StudyToolsPage key="studytools" />
          <PersonalPage key="personal" />
          <PracticalLabPage key="practicallab" />
          <CommunityForumPage key="communityforum" />
        </AnimatePresence>
      </main>

      {/* 3. Global simulated Auth overlays */}
      <AuthModal />

      {/* 4. Global Floating Dynamic Notification pop-ups */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-20 sm:bottom-8 left-1/2 -translate-x-1/2 z-50 px-5 py-3.5 bg-slate-900/95 dark:bg-white/95 text-white dark:text-slate-950 shadow-2xl rounded-2xl border border-slate-800 dark:border-slate-200 flex items-center gap-3 w-max max-w-[90vw] text-xs font-semibold"
          >
            <div className="p-1.5 bg-blue-500/10 text-blue-400 rounded-lg animate-pulse">
              <Bell size={14} />
            </div>
            <div>
              <p className="font-bold text-slate-100 dark:text-slate-900 leading-tight">{notification.title}</p>
              <p className="text-slate-400 dark:text-slate-500 text-[10px] font-medium leading-none mt-1">{notification.message}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
