/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp, PageId } from '../context/AppContext';
import {
  Menu, X, Search, Sun, Moon, Flame, LayoutDashboard, BookOpen, Clock, Award,
  GraduationCap, HelpCircle, FileText, ChevronRight, Settings, User, Bell,
  FolderLock, Compass, Sparkles, BookMarked, Layers, Database, LogIn, CheckCircle2,
  Network
} from 'lucide-react';

interface SidebarSection {
  title: string;
  items: {
    id: PageId;
    label: string;
    icon: any;
    badge?: string;
  }[];
}

export const Navigation: React.FC = () => {
  const {
    currentPage,
    setCurrentPage,
    isDarkMode,
    setIsDarkMode,
    user,
    setIsAuthModalOpen,
    searchQuery,
    setSearchQuery,
    triggerNotification
  } = useApp();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Grouped pages matching all 35 requested paths
  const sidebarSections: SidebarSection[] = [
    {
      title: 'Academy Central',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'first_year', label: 'First Year DMLT', icon: BookOpen, badge: 'Yr 1' },
        { id: 'second_year', label: 'Second Year DMLT', icon: Layers, badge: 'Yr 2' },
        { id: 'subjects', label: 'All Subjects', icon: BookMarked },
        { id: 'topic_learning', label: 'Topic Learning', icon: Compass },
        { id: 'practical_lab', label: 'Practical Lab Sim', icon: Compass, badge: '3D' },
        { id: 'community_forum', label: 'Community Forum', icon: HelpCircle, badge: 'Forum' }
      ]
    },
    {
      title: 'Test Center & Prep',
      items: [
        { id: 'mcq_practice', label: 'MCQ Practice', icon: GraduationCap },
        { id: 'subjective_questions', label: 'Subjective Questions', icon: FileText },
        { id: 'chapter_tests', label: 'Chapter Tests', icon: HelpCircle },
        { id: 'semester_tests', label: 'Semester Tests', icon: HelpCircle },
        { id: 'grand_tests', label: 'Grand Tests', icon: Award, badge: 'Live' }
      ]
    },
    {
      title: 'Govt Job Portal',
      items: [
        { id: 'govt_exam_prep', label: 'Odisha Govt Exam', icon: GraduationCap, badge: 'OSSSC' },
        { id: 'current_affairs', label: 'Current Affairs', icon: Sparkles },
        { id: 'previous_year_questions', label: 'Previous Year Papers', icon: FileText },
        { id: 'mock_tests', label: 'Live Mock Tests', icon: Award }
      ]
    },
    {
      title: 'Study Tools',
      items: [
        { id: 'notes', label: 'Notes Storage', icon: FileText },
        { id: 'pdf_notes', label: 'Syllabus PDF Notes', icon: FileText, badge: 'DL' },
        { id: 'diagrams', label: 'Lab Diagrams', icon: Layers },
        { id: 'flashcards', label: 'Revision Flashcards', icon: Sparkles },
        { id: 'concept_mapper', label: 'Concept Mapper', icon: Network, badge: 'D3' },
        { id: 'daily_planner', label: 'Daily Planner', icon: Clock },
        { id: 'study_timer', label: 'Focus Study Timer', icon: Clock }
      ]
    },
    {
      title: 'Personal Hub',
      items: [
        { id: 'leaderboard', label: 'Odisha Leaderboard', icon: Award },
        { id: 'achievements', label: 'Achievements', icon: Award },
        { id: 'bookmarks', label: 'Bookmarks Ledger', icon: BookMarked },
        { id: 'revision', label: 'Active Revisions', icon: Sparkles },
        { id: 'downloads', label: 'Saved Downloads', icon: FolderLock },
        { id: 'motivation', label: 'Motivational Deck', icon: Sparkles },
        { id: 'profile', label: 'Student Profile', icon: User },
        { id: 'settings', label: 'Settings Panel', icon: Settings },
        { id: 'admin_panel', label: 'Admin DB Visualizer', icon: Database, badge: 'SQL' }
      ]
    },
    {
      title: 'Institutional',
      items: [
        { id: 'home', label: 'Platform Home', icon: LayoutDashboard },
        { id: 'about_dmlt', label: 'About DMLT Course', icon: BookOpen },
        { id: 'contact', label: 'Contact Support', icon: Settings },
        { id: 'privacy_policy', label: 'Privacy Policy', icon: FileText },
        { id: 'terms', label: 'Terms of Use', icon: FileText }
      ]
    }
  ];

  // Flat list of all items for search lookup
  const allNavItems = sidebarSections.flatMap((s) => s.items);

  // Close search list on clicking outside
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleSearchSelect = (page: PageId) => {
    setCurrentPage(page);
    setSearchQuery('');
    setIsSearchFocused(false);
    triggerNotification('Redirecting 🚀', `Opening: ${page.replace('_', ' ').toUpperCase()}`);
  };

  const filteredSearchItems = searchQuery
    ? allNavItems.filter((item) =>
        item.label.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <>
      {/* 1. STICKY TOP NAVBAR */}
      <nav id="header-navbar" className="sticky top-0 z-40 w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm transition">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo & Toggle Button */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 -ml-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 lg:hidden rounded-xl focus:outline-none"
              >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>

              <div
                onClick={() => setCurrentPage('home')}
                className="flex items-center gap-2.5 cursor-pointer select-none group"
              >
                <div className="w-9 h-9 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white font-display font-bold shadow-lg shadow-blue-500/10 group-hover:scale-105 transition-all">
                  Ω
                </div>
                <div>
                  <h1 className="font-display font-bold text-slate-900 dark:text-white text-base tracking-tight leading-none">
                    DMLT Master
                  </h1>
                  <span className="text-[10px] font-bold text-blue-600 dark:text-sky-400 tracking-wider uppercase">
                    Odisha Edition
                  </span>
                </div>
              </div>
            </div>

            {/* Smart Search Everywhere Engine */}
            <div ref={searchRef} className="hidden md:block relative w-96">
              <div className="relative">
                <Search size={16} className="absolute left-3.5 top-2.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search syllabus, MCQs, or tools..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setIsSearchFocused(true);
                  }}
                  onFocus={() => setIsSearchFocused(true)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 dark:bg-slate-800 dark:border-slate-700 rounded-xl text-xs text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>

              {/* Dynamic Dropdown Search Outcomes */}
              <AnimatePresence>
                {isSearchFocused && (searchQuery.length > 0 || filteredSearchItems.length > 0) && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-12 left-0 right-0 max-h-72 overflow-y-auto bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-2 space-y-1"
                  >
                    {filteredSearchItems.length > 0 ? (
                      filteredSearchItems.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => handleSearchSelect(item.id)}
                          className="w-full text-left px-3.5 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/60 rounded-xl flex items-center justify-between transition group text-xs text-slate-700 dark:text-slate-300 font-medium"
                        >
                          <div className="flex items-center gap-2.5">
                            <item.icon size={14} className="text-blue-500" />
                            <span>{item.label}</span>
                          </div>
                          <ChevronRight size={12} className="text-slate-300 group-hover:text-blue-500 group-hover:translate-x-0.5 transition" />
                        </button>
                      ))
                    ) : (
                      <div className="p-4 text-center text-xs text-slate-400">
                        No matches found for "{searchQuery}"
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Utility Widgets (Streak, Theme, Login) */}
            <div className="flex items-center gap-3">
              {/* Daily Streak Fire indicator */}
              {user && (
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setCurrentPage('leaderboard')}
                  className="flex items-center gap-1 bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30 px-2.5 py-1.5 rounded-xl text-amber-600 dark:text-amber-400 font-bold text-xs cursor-pointer select-none shadow-sm shadow-amber-500/5"
                >
                  <Flame size={14} className="animate-pulse fill-amber-500 text-amber-600" />
                  <span>{user.streakDays} Day Streak</span>
                </motion.div>
              )}

              {/* Theme Toggle sliding switch */}
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                className="relative inline-flex h-8 w-14 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none bg-slate-200 dark:bg-slate-800 items-center hover:scale-[1.02] active:scale-[0.98]"
              >
                <span
                  className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white dark:bg-slate-900 shadow-md ring-0 transition duration-200 ease-in-out flex items-center justify-center ${
                    isDarkMode ? 'translate-x-6' : 'translate-x-0'
                  }`}
                >
                  {isDarkMode ? (
                    <Moon size={11} className="text-sky-400 fill-sky-400" />
                  ) : (
                    <Sun size={11} className="text-amber-500 fill-amber-500" />
                  )}
                </span>
              </button>

              {/* Authentication Status / Profile Box */}
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center gap-2 p-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700/80 rounded-xl transition"
                  >
                    <img
                      src={user.photoUrl}
                      alt={user.name}
                      referrerPolicy="no-referrer"
                      className="w-7 h-7 rounded-lg object-cover"
                    />
                    <span className="hidden sm:inline text-xs font-semibold text-slate-700 dark:text-slate-300 pr-2">
                      {user.name.split(' ')[0]}
                    </span>
                  </button>

                  <AnimatePresence>
                    {isProfileOpen && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setIsProfileOpen(false)} />
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-2 z-20 space-y-1 text-xs"
                        >
                          <div className="p-3 border-b border-slate-100 dark:border-slate-800">
                            <p className="font-bold text-slate-800 dark:text-white">{user.name}</p>
                            <p className="text-[10px] text-slate-400 font-mono truncate">{user.email}</p>
                          </div>
                          <button
                            onClick={() => {
                              setCurrentPage('profile');
                              setIsProfileOpen(false);
                            }}
                            className="w-full text-left px-3 py-2 hover:bg-slate-50 dark:hover:bg-slate-800/60 rounded-xl transition font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2"
                          >
                            <User size={13} /> My Profile Page
                          </button>
                          <button
                            onClick={() => {
                              setCurrentPage('settings');
                              setIsProfileOpen(false);
                            }}
                            className="w-full text-left px-3 py-2 hover:bg-slate-50 dark:hover:bg-slate-800/60 rounded-xl transition font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2"
                          >
                            <Settings size={13} /> settings
                          </button>
                          <button
                            onClick={() => {
                              setIsProfileOpen(false);
                              setIsAuthModalOpen(true);
                            }}
                            className="w-full text-left px-3 py-2 hover:bg-slate-50 dark:hover:bg-slate-800/60 rounded-xl text-blue-500 transition font-bold flex items-center gap-2"
                          >
                            <LogIn size={13} /> Switch Account
                          </button>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <button
                  onClick={() => setIsAuthModalOpen(true)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/10 text-xs active:scale-95 transition"
                >
                  Sign In
                </button>
              )}
            </div>

          </div>
        </div>
      </nav>

      {/* 2. RESPONSIVE SIDEBAR DRAWER (FOR MOBILE) & PERMANENT (FOR DESKTOP) */}
      <div className="flex max-w-7xl mx-auto">
        
        {/* Permanent Desktop Sidebar */}
        <aside className="hidden lg:block w-64 h-[calc(100vh-4rem)] sticky top-16 overflow-y-auto bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-4 space-y-6">
          {sidebarSections.map((section, idx) => (
            <div key={idx} className="space-y-1.5">
              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest px-3 block">
                {section.title}
              </span>
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const isActive = currentPage === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setCurrentPage(item.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl flex items-center justify-between text-xs transition-all font-medium ${
                        isActive
                          ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border-l-4 border-blue-500 pl-2'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-800 dark:hover:text-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <item.icon size={14} className={isActive ? 'text-blue-500' : 'text-slate-400'} />
                        <span>{item.label}</span>
                      </div>
                      {item.badge && (
                        <span className={`text-[9px] px-1.5 py-0.5 rounded-md font-bold uppercase ${
                          isActive 
                            ? 'bg-blue-100 dark:bg-blue-900/60 text-blue-600 dark:text-blue-400'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                        }`}>
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </aside>

        {/* Mobile Navigation Drawer Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <>
              {/* Back backdrop */}
              <div
                className="fixed inset-0 z-30 bg-black/50 backdrop-blur-xs lg:hidden"
                onClick={() => setIsMobileMenuOpen(false)}
              />
              <motion.aside
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'tween', duration: 0.25 }}
                className="fixed top-0 bottom-0 left-0 z-40 w-72 bg-white dark:bg-slate-900 overflow-y-auto p-5 space-y-6 shadow-2xl lg:hidden"
              >
                <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <h2 className="font-display font-bold text-slate-800 dark:text-white">DMLT Odisha</h2>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-blue-500 font-bold uppercase">Syllabus Index</span>
                      {user && (
                        <span className="flex items-center gap-0.5 text-[9px] font-extrabold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30 px-1.5 py-0.5 rounded-md border border-amber-100 dark:border-amber-900/20">
                          <Flame size={10} className="fill-amber-500 text-amber-500" />
                          {user.streakDays}d streak
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setIsDarkMode(!isDarkMode)}
                      title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                      className="relative inline-flex h-8 w-14 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none bg-slate-200 dark:bg-slate-800 items-center hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <span
                        className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white dark:bg-slate-900 shadow-md ring-0 transition duration-200 ease-in-out flex items-center justify-center ${
                          isDarkMode ? 'translate-x-6' : 'translate-x-0'
                        }`}
                      >
                        {isDarkMode ? (
                          <Moon size={11} className="text-sky-400 fill-sky-400" />
                        ) : (
                          <Sun size={11} className="text-amber-500 fill-amber-500" />
                        )}
                      </span>
                    </button>
                    <button
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-350 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <X size={18} />
                    </button>
                  </div>
                </div>

                {sidebarSections.map((section, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
                      {section.title}
                    </span>
                    <div className="space-y-1">
                      {section.items.map((item) => {
                        const isActive = currentPage === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => {
                              setCurrentPage(item.id);
                              setIsMobileMenuOpen(false);
                            }}
                            className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center justify-between text-xs transition font-semibold ${
                              isActive
                                ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400'
                                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <item.icon size={14} className={isActive ? 'text-blue-500' : 'text-slate-400'} />
                              <span>{item.label}</span>
                            </div>
                            {item.badge && (
                              <span className="text-[8px] bg-slate-100 dark:bg-slate-800 text-slate-500 px-1.5 py-0.5 rounded font-bold uppercase">
                                {item.badge}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </motion.aside>
            </>
          )}
        </AnimatePresence>

      </div>

      {/* 3. MOBILE BOTTOM NAVIGATION (UX Standards: Touch targets >= 44px) */}
      <nav id="mobile-bottom-navbar" className="fixed bottom-0 left-0 right-0 z-30 lg:hidden h-16 bg-white/90 dark:bg-slate-900/95 border-t border-slate-200 dark:border-slate-800/80 backdrop-blur-md px-4 flex justify-around items-center">
        {(
          [
            { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { id: 'subjects', label: 'Curriculum', icon: BookMarked },
            { id: 'mcq_practice', label: 'Test Prep', icon: GraduationCap },
            { id: 'profile', label: 'Profile', icon: User }
          ] as const
        ).map((tab) => {
          const isActive = currentPage === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setCurrentPage(tab.id)}
              style={{ minHeight: '44px', minWidth: '44px' }}
              className={`flex flex-col items-center justify-center flex-1 py-1 text-[10px] font-bold transition ${
                isActive ? 'text-blue-600 dark:text-sky-400' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <tab.icon size={20} className={isActive ? 'stroke-[2.5px]' : 'stroke-[2px]'} />
              <span className="mt-1">{tab.label}</span>
            </button>
          );
        })}

        <button
          onClick={() => setIsMobileMenuOpen(true)}
          style={{ minHeight: '44px', minWidth: '44px' }}
          className="flex flex-col items-center justify-center flex-1 py-1 text-[10px] font-bold text-slate-500 dark:text-slate-400"
        >
          <Menu size={20} />
          <span className="mt-1">Menu</span>
        </button>
      </nav>
    </>
  );
};
