/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'motion/react';
import { DatabaseSchemaVisualizer } from '../components/DatabaseSchemaVisualizer';
import { EnterpriseAdminCms } from '../components/EnterpriseAdminCms';
import { mockStatesList, mockStateCurriculums } from '../data/mockSyllabus';
import {
  Award, Medal, Flame, Shield, Eye, Settings, User, Database, Bookmark,
  TrendingUp, Sparkles, BookOpen, AlertCircle, RefreshCw, KeyRound, Globe, HelpCircle,
  Plus, Cpu, Book, CheckCircle, FileSignature, Trash2, Clock
} from 'lucide-react';

export const PersonalPage: React.FC = () => {
  const {
    currentPage,
    setCurrentPage,
    user,
    setUser,
    leaderboard,
    achievements,
    mcqs,
    bookmarkedMcqIds,
    toggleMcqBookmark,
    triggerNotification,
    customTopics,
    addCustomTopic,
    revisionReminders,
    deleteRevisionReminder
  } = useApp();

  // Settings State parameters
  const [profileName, setProfileName] = useState(user?.name || '');
  const [profileCollege, setProfileCollege] = useState(user?.collegeName || '');
  const [profileGoal, setProfileGoal] = useState(user?.studyGoalMinutes || 60);

  // Admin Topic Generator States
  const [adminStateId, setAdminStateId] = useState('odisha');
  const [adminYear, setAdminYear] = useState<1 | 2>(1);
  const [adminSubjectId, setAdminSubjectId] = useState('');
  const [adminChapterId, setAdminChapterId] = useState('');
  const [adminTopicName, setAdminTopicName] = useState('');
  const [adminDifficulty, setAdminDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Easy');
  const [adminTimeRequired, setAdminTimeRequired] = useState(30);
  const [isGeneratingTopic, setIsGeneratingTopic] = useState(false);
  const [generationStage, setGenerationStage] = useState(0);

  // Dynamically filtered subjects and chapters
  const filteredSubjects = (mockStateCurriculums[adminStateId]?.subjects || []).filter(
    (sub) => sub.year === adminYear
  );

  React.useEffect(() => {
    if (filteredSubjects.length > 0) {
      setAdminSubjectId(filteredSubjects[0].id);
    } else {
      setAdminSubjectId('');
    }
  }, [adminStateId, adminYear]);

  const selectedSubject = filteredSubjects.find((s) => s.id === adminSubjectId);
  const availableChapters = selectedSubject?.chapters || [];

  React.useEffect(() => {
    if (availableChapters.length > 0) {
      setAdminChapterId(availableChapters[0].id);
    } else {
      setAdminChapterId('');
    }
  }, [adminSubjectId]);

  if (
    currentPage !== 'leaderboard' &&
    currentPage !== 'achievements' &&
    currentPage !== 'bookmarks' &&
    currentPage !== 'revision' &&
    currentPage !== 'motivation' &&
    currentPage !== 'profile' &&
    currentPage !== 'settings' &&
    currentPage !== 'admin_panel'
  ) {
    return null;
  }

  const handleSettingsSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setUser({
      ...user,
      name: profileName,
      collegeName: profileCollege,
      studyGoalMinutes: Number(profileGoal)
    });
    triggerNotification('Settings Saved 💾', 'Student profile attributes updated.');
  };

  const handleGenerateTopic = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminTopicName.trim() || !adminSubjectId || !adminChapterId) {
      triggerNotification('Validation Error', 'Please complete all required fields.');
      return;
    }

    setIsGeneratingTopic(true);
    setGenerationStage(0);

    const stageIntervals = [
      'Establishing connection with Google Gemini 3.5 AI Core...',
      'Analyzing DMLT board curricula requirements and syllabus alignment...',
      'Drafting highly accurate Beginner & Detailed theoretical modules...',
      'Synthesizing clinical applications, diagnostic steps, and real-life examples...',
      'Assembling the 12 lesson segments & 5 interactive board-style MCQs...',
      'Verifying academic rigor & compiling visual placeholder instructions...',
      'Saving original lessons to the secure cloud repository...',
    ];

    const timer = setInterval(() => {
      setGenerationStage((prev) => {
        if (prev < stageIntervals.length - 1) {
          return prev + 1;
        } else {
          clearInterval(timer);
          return prev;
        }
      });
    }, 3000);

    const res = await addCustomTopic({
      topicName: adminTopicName,
      difficulty: adminDifficulty,
      timeRequiredMinutes: adminTimeRequired,
      stateId: adminStateId,
      subjectId: adminSubjectId,
      chapterId: adminChapterId
    });

    clearInterval(timer);
    setIsGeneratingTopic(false);

    if (res.success) {
      setAdminTopicName('');
      triggerNotification('AI Synthesis Success ✨', `Lesson "${adminTopicName}" is now fully study-active!`);
    }
  };

  const bookmarkedQuestions = mcqs.filter((q) => bookmarkedMcqIds.includes(q.id));

  return (
    <div className="space-y-8 pb-24">
      
      {/* ================================================= */}
      {/* 1. ODISHA COLLEGE LEADERBOARD */}
      {/* ================================================= */}
      {currentPage === 'leaderboard' && (
        <div className="space-y-6 max-w-2xl mx-auto">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Odisha DMLT Leaderboard</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Honoring registered students with peak study habits across major state medical centers.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 overflow-hidden shadow-xl">
            {/* Top Three Podium design */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white grid grid-cols-3 text-center items-end border-b border-blue-500/10 h-40">
              {/* Rank 2 */}
              <div className="space-y-1">
                <Medal size={24} className="text-slate-300 mx-auto" />
                <span className="text-[10px] font-bold block truncate">{leaderboard[1].name}</span>
                <span className="text-xs font-bold block">{leaderboard[1].xp} XP</span>
                <span className="text-[9px] opacity-75">SCB Cuttack</span>
              </div>
              {/* Rank 1 */}
              <div className="space-y-1 scale-110 pb-2">
                <Medal size={32} className="text-amber-300 mx-auto animate-bounce" />
                <span className="text-xs font-extrabold block truncate">{leaderboard[0].name}</span>
                <span className="text-sm font-extrabold block">{leaderboard[0].xp} XP</span>
                <span className="text-[9px] opacity-90">AIIMS BBSR</span>
              </div>
              {/* Rank 3 */}
              <div className="space-y-1">
                <Medal size={24} className="text-amber-600 mx-auto" />
                <span className="text-[10px] font-bold block truncate">{leaderboard[2].name}</span>
                <span className="text-xs font-bold block">{leaderboard[2].xp} XP</span>
                <span className="text-[9px] opacity-75">SCB Cuttack</span>
              </div>
            </div>

            {/* List entries */}
            <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs font-medium">
              {leaderboard.map((student) => (
                <div
                  key={student.rank}
                  className={`p-4 flex items-center justify-between transition ${
                    student.isCurrentUser
                      ? 'bg-blue-50/40 dark:bg-blue-950/20'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-slate-400 w-4">{student.rank}</span>
                    <img
                      src={student.avatar}
                      alt={student.name}
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 rounded-lg object-cover"
                    />
                    <div>
                      <span className="font-bold text-slate-800 dark:text-white flex items-center gap-1">
                        {student.name}
                        {student.isCurrentUser && <span className="text-[8px] bg-blue-500 text-white px-1 rounded uppercase font-bold">You</span>}
                      </span>
                      <span className="text-[10px] text-slate-400 block">{student.college}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-slate-700 dark:text-slate-300">
                    <div className="flex items-center gap-1">
                      <Flame size={12} className="text-amber-500 fill-amber-500" />
                      <span className="text-[10px] font-bold">{student.activeStreak}</span>
                    </div>
                    <span className="font-bold">{student.xp} XP</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================================================= */}
      {/* 2. ACHIEVEMENTS & MEDALS */}
      {/* ================================================= */}
      {currentPage === 'achievements' && (
        <div className="space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Student Achievements</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Unlock competitive badges and earn XP rewards.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {achievements.map((ach) => (
              <div
                key={ach.id}
                className={`p-5 rounded-2xl border flex items-start gap-4 transition ${
                  ach.unlockedAt
                    ? 'bg-white dark:bg-slate-900 border-emerald-100 dark:border-emerald-950/40 shadow-md shadow-emerald-500/5'
                    : 'bg-white/50 dark:bg-slate-900/40 border-slate-100 dark:border-slate-800/60 opacity-60'
                }`}
              >
                <div className={`p-3 rounded-xl ${ach.unlockedAt ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 animate-pulse' : 'bg-slate-50 dark:bg-slate-800 text-slate-300'}`}>
                  <Award size={22} />
                </div>

                <div className="space-y-1">
                  <h4 className="font-display text-xs sm:text-sm font-bold text-slate-800 dark:text-white">{ach.title}</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">{ach.description}</p>
                  <div className="pt-2 text-[10px] font-bold text-slate-400 flex items-center gap-2">
                    <span className="text-blue-500">+{ach.xpAward} XP Reward</span>
                    {ach.unlockedAt && <span className="text-emerald-500 font-bold uppercase">Unlocked: {ach.unlockedAt}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================================================= */}
      {/* 3. BOOKMARKED MCQS LEDGER */}
      {/* ================================================= */}
      {currentPage === 'bookmarks' && (
        <div className="space-y-6 max-w-3xl mx-auto">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Personal Revision Bookmarks</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Questions flagged during standard assessments reserved for focused revision.</p>
          </div>

          <div className="space-y-3">
            {bookmarkedQuestions.length > 0 ? (
              bookmarkedQuestions.map((q) => (
                <div
                  key={q.id}
                  className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4"
                >
                  <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800/80">
                    <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest bg-blue-50 dark:bg-blue-950/30 px-2 py-0.5 rounded">
                      Practice MCQ
                    </span>
                    <button
                      onClick={() => toggleMcqBookmark(q.id)}
                      className="text-xs text-red-500 hover:underline font-bold"
                    >
                      Remove Bookmark
                    </button>
                  </div>

                  <h4 className="font-display text-xs sm:text-sm font-bold text-slate-800 dark:text-white leading-relaxed">
                    {q.question}
                  </h4>

                  <div className="p-3 bg-slate-50 dark:bg-slate-950/40 rounded-xl border border-slate-100 dark:border-slate-800 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                    <span className="font-bold text-slate-700 dark:text-slate-200 block text-[10px] uppercase mb-0.5">Correct Answer & Rationale:</span>
                    {q.options[q.correctAnswerIndex]} — {q.explanation}
                  </div>
                </div>
              ))
            ) : (
              <div className="p-12 text-center text-xs text-slate-400 space-y-2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl">
                <Bookmark size={32} className="mx-auto text-slate-300" />
                <p>No bookmarked MCQs available. Flag questions during study console practice sessions.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================================================= */}
      {/* 4. ACTIVE REVISIONS TIMELINE */}
      {/* ================================================= */}
      {currentPage === 'revision' && (
        <div className="space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Active Revision Timelines</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Revisit completed chapters continuously to counter memory decay curve anomalies.</p>
          </div>

          {/* Spaced Repetition Stats Summary */}
          {revisionReminders.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl flex items-center justify-between shadow-sm">
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Total Scheduled</span>
                  <span className="text-xl font-bold font-mono text-blue-500">{revisionReminders.length}</span>
                </div>
                <div className="w-9 h-9 bg-blue-500/10 text-blue-500 rounded-full flex items-center justify-center">
                  <BookOpen size={16} />
                </div>
              </div>

              <div className="p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl flex items-center justify-between shadow-sm">
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Overdue Now</span>
                  <span className="text-xl font-bold font-mono text-red-500">
                    {revisionReminders.filter((r) => {
                      const diffMs = new Date(r.scheduledDate).getTime() - new Date().getTime();
                      return Math.ceil(diffMs / (1000 * 60 * 60 * 24)) < 0;
                    }).length}
                  </span>
                </div>
                <div className="w-9 h-9 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center">
                  <AlertCircle size={16} />
                </div>
              </div>

              <div className="p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl flex items-center justify-between shadow-sm">
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Avg Interval</span>
                  <span className="text-xl font-bold font-mono text-emerald-500">
                    {(revisionReminders.reduce((acc, curr) => acc + curr.intervalDays, 0) / revisionReminders.length).toFixed(1)} Days
                  </span>
                </div>
                <div className="w-9 h-9 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center">
                  <RefreshCw size={16} />
                </div>
              </div>
            </div>
          )}

          {revisionReminders.length === 0 ? (
            <div className="p-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl text-center space-y-4 max-w-xl mx-auto py-12">
              <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950/40 text-blue-500 rounded-full flex items-center justify-center mx-auto">
                <RefreshCw size={24} className="animate-spin" />
              </div>
              <div className="space-y-1.5">
                <h4 className="font-display font-bold text-slate-800 dark:text-white">Spaced Repetition Active Syncing</h4>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  No immediate revision decay flags detected. Take practice quizzes in the AI Lesson study tab to calculate and generate active spaced repetition trackers.
                </p>
              </div>
              <button
                onClick={() => {
                  setCurrentPage('first_year');
                  triggerNotification('Opening Syllabus 📚', 'Go to first year syllabus topics to generate your study plans.');
                }}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition cursor-pointer"
              >
                Go to Syllabus Topics
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-display text-sm font-black text-slate-700 dark:text-slate-300">Spaced Repetition Schedule List</h3>
                <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded font-bold font-mono">Calculated by SM-2 Algorithm</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {revisionReminders.map((reminder) => {
                  // Calculate relative status
                  const scheduledDate = new Date(reminder.scheduledDate);
                  const now = new Date();
                  const diffMs = scheduledDate.getTime() - now.getTime();
                  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
                  
                  let badgeColor = '';
                  let badgeText = '';
                  if (diffDays < 0) {
                    const absDays = Math.abs(diffDays);
                    badgeText = `Overdue by ${absDays} Day${absDays > 1 ? 's' : ''} ⚠️`;
                    badgeColor = 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20';
                  } else if (diffDays === 0) {
                    badgeText = 'Review due today! ⏱️';
                    badgeColor = 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20';
                  } else {
                    badgeText = `Review in ${diffDays} Day${diffDays > 1 ? 's' : ''}`;
                    badgeColor = 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-transparent';
                  }

                  const scorePercentage = Math.round((reminder.lastScore / reminder.maxScore) * 100);

                  return (
                    <div
                      key={reminder.id}
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 hover:border-blue-400 transition flex flex-col justify-between space-y-4 shadow-sm"
                    >
                      <div className="space-y-2">
                        <div className="flex justify-between items-start gap-2">
                          <span className={`px-2 py-0.5 border text-[9px] font-bold rounded-md uppercase tracking-wide ${badgeColor}`}>
                            {badgeText}
                          </span>
                          <button
                            onClick={() => {
                              deleteRevisionReminder(reminder.id);
                              triggerNotification('Reminder Cleared', `Removed revision tracker for "${reminder.topicName}".`);
                            }}
                            className="p-1 text-slate-400 hover:text-red-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                            title="Remove from schedule"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>

                        <div className="space-y-1">
                          <h4 className="text-xs font-black text-slate-800 dark:text-white leading-tight">
                            {reminder.topicName}
                          </h4>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-slate-400 font-mono font-medium">
                            <span className="flex items-center gap-1">
                              <Award size={11} className="text-amber-500" />
                              Last Score: {reminder.lastScore}/{reminder.maxScore} ({scorePercentage}%)
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock size={11} />
                              Interval: {reminder.intervalDays} day{reminder.intervalDays > 1 ? 's' : ''}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                        <span className="text-[10px] text-slate-400 font-mono">
                          Due: {scheduledDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </span>

                        <button
                          onClick={() => {
                            setCurrentPage('first_year');
                            triggerNotification('Navigating to Syllabus 📖', `Please choose "${reminder.topicName}" to begin your clinical revision session!`);
                          }}
                          className="px-3.5 py-1.5 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-xl text-[10px] shadow-sm transition cursor-pointer"
                        >
                          Revise Now
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================================================= */}
      {/* 5. MOTIVATIONAL CAROUSEL LIST */}
      {/* ================================================= */}
      {currentPage === 'motivation' && (
        <div className="space-y-6 max-w-2xl mx-auto">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Clinical Motivation Deck</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Quotes celebrating accuracy, diagnostics, and patient safety from state experts.</p>
          </div>

          <div className="space-y-4">
            {[
              { q: 'In clinical pathology, precision is not a benchmark. It is a lifeline.', source: 'SCB Pathology Senior Coordinator' },
              { q: 'pathology is the foundation of medicine. Without clinical laboratory, physicians operate in darkness.', source: 'Odisha Directorate of Health guidelines' },
              { q: 'Every culture plate, every dilution, and every staining block you craft shapes human diagnostic outcomes.', source: 'AIIMS Microbiology Coordinator' }
            ].map((card, i) => (
              <div
                key={i}
                className="p-6 bg-gradient-to-br from-slate-950 to-slate-900 text-white border border-slate-800 rounded-2xl space-y-3 relative overflow-hidden"
              >
                <p className="text-xs sm:text-sm font-medium italic">"{card.q}"</p>
                <span className="text-[10px] text-slate-400 block text-right">— {card.source}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================================================= */}
      {/* 6. STUDENT PROFILE DETAILS */}
      {/* ================================================= */}
      {currentPage === 'profile' && user && (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 overflow-hidden shadow-xl">
            {/* Header backdrop banner */}
            <div className="h-28 bg-gradient-to-r from-blue-600 via-sky-500 to-emerald-500" />
            
            {/* Profile specifications */}
            <div className="p-6 sm:p-8 -mt-12 space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-slate-100 dark:border-slate-800/80 pb-6">
                <div className="flex items-end gap-4">
                  <img
                    src={user.photoUrl}
                    alt={user.name}
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 rounded-2xl object-cover border-4 border-white dark:border-slate-900 shadow-md"
                  />
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-800 dark:text-white">
                      {user.name}
                    </h3>
                    <p className="text-xs text-slate-400 font-semibold">{user.collegeName}</p>
                  </div>
                </div>

                <span className="text-[10px] font-bold px-3 py-1 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 rounded-full border border-blue-100 dark:border-blue-900/30 uppercase">
                  {user.currentYear.replace('_', ' ')}
                </span>
              </div>

              {/* Progress summaries */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                <div className="p-4 bg-slate-50 dark:bg-slate-950/20 rounded-2xl border border-slate-100/50">
                  <span className="text-[10px] text-slate-400 block uppercase font-bold">Study Streak</span>
                  <span className="text-lg font-extrabold text-slate-800 dark:text-white">{user.streakDays} Days</span>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-950/20 rounded-2xl border border-slate-100/50">
                  <span className="text-[10px] text-slate-400 block uppercase font-bold">Total Score</span>
                  <span className="text-lg font-extrabold text-slate-800 dark:text-white">{user.totalXp} XP</span>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-950/20 rounded-2xl border border-slate-100/50">
                  <span className="text-[10px] text-slate-400 block uppercase font-bold">Chapters</span>
                  <span className="text-lg font-extrabold text-slate-800 dark:text-white">{user.completedChaptersCount} Done</span>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-950/20 rounded-2xl border border-slate-100/50">
                  <span className="text-[10px] text-slate-400 block uppercase font-bold">Rank</span>
                  <span className="text-lg font-extrabold text-slate-800 dark:text-white">#3 College</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================= */}
      {/* 7. STUDENT SETTINGS EDIT PANEL */}
      {/* ================================================= */}
      {currentPage === 'settings' && (
        <div className="max-w-xl mx-auto bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-xl space-y-6">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <Settings size={18} />
              Settings Panel
            </h2>
            <p className="text-xs text-slate-400">Configure personal academic goals, college registrations, and credentials.</p>
          </div>

          <form onSubmit={handleSettingsSave} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Student Name</label>
              <input
                type="text"
                required
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Odisha Medical College</label>
              <input
                type="text"
                required
                value={profileCollege}
                onChange={(e) => setProfileCollege(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Daily Study Goal (Minutes)</label>
              <input
                type="number"
                required
                min={15}
                value={profileGoal}
                onChange={(e) => setProfileGoal(Number(e.target.value))}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-lg transition"
            >
              Save Changes
            </button>
          </form>
        </div>
      )}

      {/* ================================================= */}
      {/* 8. ENTERPRISE LEVEL ADMIN CMS */}
      {/* ================================================= */}
      {currentPage === 'admin_panel' && (
        <div className="space-y-8 animate-fade-in">
          <EnterpriseAdminCms />
        </div>
      )}

    </div>
  );
};
