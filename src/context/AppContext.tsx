/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserProfile,
  Subject,
  Chapter,
  MCQ,
  Flashcard,
  PracticalLab,
  Diagram,
  LeaderboardEntry,
  Achievement,
  Note,
  DailyTask,
  CurrentAffair,
  PreviousYearQuestion
} from '../types';
import {
  mockUserProfile,
  mockSubjects,
  mockChapters,
  mockMCQs,
  mockFlashcards,
  mockPracticalLabs,
  mockDiagrams,
  mockLeaderboard,
  mockAchievements,
  mockNotes,
  mockDailyTasks,
  mockCurrentAffairs,
  mockPYQs
} from '../data/mockData';
import { mockStateCurriculums } from '../data/mockSyllabus';
import { StateCurriculum } from '../types/academic';

export type PageId =
  | 'home'
  | 'about_dmlt'
  | 'dashboard'
  | 'first_year'
  | 'second_year'
  | 'subjects'
  | 'topic_learning'
  | 'practical_lab'
  | 'community_forum'
  | 'notes'
  | 'diagrams'
  | 'mcq_practice'
  | 'subjective_questions'
  | 'chapter_tests'
  | 'semester_tests'
  | 'grand_tests'
  | 'govt_exam_prep'
  | 'current_affairs'
  | 'previous_year_questions'
  | 'mock_tests'
  | 'performance_dashboard'
  | 'bookmarks'
  | 'revision'
  | 'flashcards'
  | 'concept_mapper'
  | 'downloads'
  | 'pdf_notes'
  | 'daily_planner'
  | 'study_timer'
  | 'motivation'
  | 'leaderboard'
  | 'achievements'
  | 'profile'
  | 'settings'
  | 'admin_panel'
  | 'contact'
  | 'privacy_policy'
  | 'terms';

interface AppContextType {
  // Navigation & UI
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  selectedSubjectId: string | null;
  setSelectedSubjectId: (id: string | null) => void;
  selectedChapterId: string | null;
  setSelectedChapterId: (id: string | null) => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  // Auth state simulation
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  authStep: 'login' | 'otp' | 'forgot' | 'profile_setup';
  setAuthStep: (step: 'login' | 'otp' | 'forgot' | 'profile_setup') => void;
  
  // Live Study Timer
  timerSeconds: number;
  isTimerRunning: boolean;
  setIsTimerRunning: (running: boolean) => void;
  resetTimer: () => void;
  timerMode: 'focus' | 'break';
  setTimerMode: (mode: 'focus' | 'break') => void;
  
  // Data State
  subjects: Subject[];
  chapters: Chapter[];
  mcqs: MCQ[];
  flashcards: Flashcard[];
  labs: PracticalLab[];
  diagrams: Diagram[];
  leaderboard: LeaderboardEntry[];
  achievements: Achievement[];
  notes: Note[];
  dailyTasks: DailyTask[];
  currentAffairs: CurrentAffair[];
  pyqs: PreviousYearQuestion[];
  bookmarkedMcqIds: string[];
  
  // Custom AI Topics State
  customTopics: any[];
  addCustomTopic: (topicData: {
    topicName: string;
    difficulty: string;
    timeRequiredMinutes: number;
    stateId: string;
    subjectId: string;
    chapterId: string;
  }) => Promise<{ success: boolean; topic?: any; message?: string }>;
  getMergedCurriculum: (stateId: string) => StateCurriculum;

  // Revision Reminders
  revisionReminders: any[];
  addRevisionReminder: (topicId: string, topicName: string, lastScore: number, maxScore: number, intervalDays: number) => void;
  deleteRevisionReminder: (reminderId: string) => void;
  
  // Actions
  toggleChapterComplete: (chapterId: string) => void;
  toggleMcqBookmark: (mcqId: string) => void;
  addDailyTask: (title: string, category: 'revision' | 'mcq' | 'lab' | 'reading') => void;
  toggleTaskComplete: (taskId: string) => void;
  deleteTask: (taskId: string) => void;
  addXp: (amount: number) => void;
  triggerNotification: (title: string, message: string) => void;
  notification: { title: string; message: string } | null;
  recordStudyActivity: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  
  // Theme state
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('dmlt_dark_mode');
    return saved ? JSON.parse(saved) : false;
  });

  // Global Search everywhere
  const [searchQuery, setSearchQuery] = useState<string>('');

  // User auth state
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('dmlt_user_profile');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed.studyPoints !== 'number') {
          parsed.studyPoints = 120;
        }
        return parsed;
      } catch {
        return mockUserProfile;
      }
    }
    return mockUserProfile;
  });
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authStep, setAuthStep] = useState<'login' | 'otp' | 'forgot' | 'profile_setup'>('login');

  // Study Timer States
  const [timerSeconds, setTimerSeconds] = useState<number>(1500); // 25 mins Focus default
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [timerMode, setTimerMode] = useState<'focus' | 'break'>('focus');

  // Data states (with local persistence)
  const [chapters, setChapters] = useState<Chapter[]>(() => {
    const saved = localStorage.getItem('dmlt_chapters');
    return saved ? JSON.parse(saved) : mockChapters;
  });
  
  const [dailyTasks, setDailyTasks] = useState<DailyTask[]>(() => {
    const saved = localStorage.getItem('dmlt_daily_tasks');
    return saved ? JSON.parse(saved) : mockDailyTasks;
  });

  const [bookmarkedMcqIds, setBookmarkedMcqIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('dmlt_bookmarked_mcqs');
    return saved ? JSON.parse(saved) : ['mcq_3'];
  });

  const [customTopics, setCustomTopics] = useState<any[]>([]);

  // Revision Reminders State (Spaced Repetition)
  const [revisionReminders, setRevisionReminders] = useState<any[]>(() => {
    const saved = localStorage.getItem('dmlt_revision_reminders');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('dmlt_revision_reminders', JSON.stringify(revisionReminders));
  }, [revisionReminders]);

  const addRevisionReminder = (topicId: string, topicName: string, lastScore: number, maxScore: number, intervalDays: number) => {
    const scheduledDate = new Date();
    scheduledDate.setDate(scheduledDate.getDate() + intervalDays);
    
    const newReminder = {
      id: `rem_${Date.now()}`,
      topicId,
      topicName,
      lastScore,
      maxScore,
      scheduledDate: scheduledDate.toISOString(),
      intervalDays,
      createdAt: new Date().toISOString()
    };
    
    setRevisionReminders((prev) => {
      const filtered = prev.filter((r) => r.topicId !== topicId);
      return [newReminder, ...filtered];
    });
  };

  const deleteRevisionReminder = (reminderId: string) => {
    setRevisionReminders((prev) => prev.filter((r) => r.id !== reminderId));
  };

  // Fetch custom topics on load
  useEffect(() => {
    fetch('/api/topics')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.topics) {
          setCustomTopics(data.topics);
        }
      })
      .catch((err) => console.error('Error fetching custom topics:', err));
  }, []);

  // Initialize and calculate learning streak on load
  useEffect(() => {
    let savedDates: string[] = [];
    const saved = localStorage.getItem('dmlt_study_dates');
    if (!saved) {
      const initialDates: string[] = [];
      const today = new Date();
      // Seed last 14 days
      for (let i = 0; i < 14; i++) {
        const d = new Date();
        d.setDate(today.getDate() - i);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        initialDates.push(`${year}-${month}-${day}`);
      }
      localStorage.setItem('dmlt_study_dates', JSON.stringify(initialDates));
      savedDates = initialDates;
    } else {
      try {
        savedDates = JSON.parse(saved);
      } catch {
        savedDates = [];
      }
    }

    if (user && Array.isArray(savedDates)) {
      const getLocalDateStringOfDate = (d: Date) => {
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
      };
      
      const todayStr = getLocalDateStringOfDate(new Date());
      const uniqueDates = Array.from(new Set(savedDates)).sort((a, b) => b.localeCompare(a));
      
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = getLocalDateStringOfDate(yesterday);
      
      let streak = 0;
      if (uniqueDates.includes(todayStr) || uniqueDates.includes(yesterdayStr)) {
        let currentCheckDate = uniqueDates.includes(todayStr) ? new Date() : yesterday;
        let attempts = 0; // prevent infinite loops
        while (attempts < 1000) {
          attempts++;
          const checkStr = getLocalDateStringOfDate(currentCheckDate);
          if (uniqueDates.includes(checkStr)) {
            streak++;
            currentCheckDate.setDate(currentCheckDate.getDate() - 1);
          } else {
            break;
          }
        }
      }
      
      if (user.streakDays !== streak) {
        setUser(prev => prev ? { ...prev, streakDays: streak } : null);
      }
    }
  }, []);

  const addCustomTopic = async (topicData: {
    topicName: string;
    difficulty: string;
    timeRequiredMinutes: number;
    stateId: string;
    subjectId: string;
    chapterId: string;
  }) => {
    try {
      const response = await fetch('/api/topics/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(topicData),
      });
      const result = await response.json();
      if (result.success && result.topic) {
        setCustomTopics((prev) => [...prev, result.topic]);
        triggerNotification('Topic Added ✨', `Generated lesson for "${topicData.topicName}" via AI!`);
        return { success: true, topic: result.topic };
      } else {
        triggerNotification('Generation Failed', result.message || 'Error occurred during generation.');
        return { success: false, message: result.message };
      }
    } catch (err: any) {
      console.error('Error adding custom topic:', err);
      triggerNotification('Generation Failed', err.message || 'Network error.');
      return { success: false, message: err.message };
    }
  };

  const getMergedCurriculum = (stateId: string): StateCurriculum => {
    const baseCurriculum = JSON.parse(JSON.stringify(mockStateCurriculums[stateId] || mockStateCurriculums.odisha));
    customTopics.forEach((ct) => {
      if (ct.stateId === stateId) {
        const subject = baseCurriculum.subjects.find((s: any) => s.id === ct.subjectId);
        if (subject) {
          const chapter = subject.chapters.find((ch: any) => ch.id === ct.chapterId);
          if (chapter) {
            if (!chapter.topics.some((tp: any) => tp.id === ct.id)) {
              chapter.topics.push(ct);
            }
          }
        }
      }
    });
    return baseCurriculum;
  };

  const [notification, setNotification] = useState<{ title: string; message: string } | null>(null);

  // Sync theme
  useEffect(() => {
    localStorage.setItem('dmlt_dark_mode', JSON.stringify(isDarkMode));
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Sync User profile
  useEffect(() => {
    if (user) {
      localStorage.setItem('dmlt_user_profile', JSON.stringify(user));
    } else {
      localStorage.removeItem('dmlt_user_profile');
    }
  }, [user]);

  // Sync chapters
  useEffect(() => {
    localStorage.setItem('dmlt_chapters', JSON.stringify(chapters));
  }, [chapters]);

  // Sync tasks
  useEffect(() => {
    localStorage.setItem('dmlt_daily_tasks', JSON.stringify(dailyTasks));
  }, [dailyTasks]);

  // Sync bookmarks
  useEffect(() => {
    localStorage.setItem('dmlt_bookmarked_mcqs', JSON.stringify(bookmarkedMcqIds));
  }, [bookmarkedMcqIds]);

  // Live Timer tick
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            // End of timer actions
            if (timerMode === 'focus') {
              addXp(150);
              if (user) {
                setUser({
                  ...user,
                  studyTimeMinutes: user.studyTimeMinutes + 25,
                  studyPoints: (user.studyPoints || 0) + 15
                });
              }
              triggerNotification('Study Goal Achieved! 🍅', 'You completed a 25-minute Pomodoro study session! +150 XP & +15 Study Points');
            } else {
              triggerNotification('Break Over!', 'Time to focus again. Keep studying DMLT modules!');
            }
            return timerMode === 'focus' ? 300 : 1500; // Switch default mode seconds
          }
          return prev - 1;
        });
      }, 1000);
    } else if (interval) {
      clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, timerMode, user]);

  const resetTimer = () => {
    setIsTimerRunning(false);
    setTimerSeconds(timerMode === 'focus' ? 1500 : 300);
  };

  const recordStudyActivity = () => {
    if (!user) return;
    
    const getLocalDateStringOfDate = (d: Date) => {
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };
    
    const todayStr = getLocalDateStringOfDate(new Date());
    
    let savedDates: string[] = [];
    const saved = localStorage.getItem('dmlt_study_dates');
    if (saved) {
      try {
        savedDates = JSON.parse(saved);
      } catch {
        savedDates = [];
      }
    }
    
    if (!Array.isArray(savedDates)) {
      savedDates = [];
    }
    
    if (!savedDates.includes(todayStr)) {
      savedDates.push(todayStr);
      localStorage.setItem('dmlt_study_dates', JSON.stringify(savedDates));
    }
    
    const uniqueDates = Array.from(new Set(savedDates)).sort((a, b) => b.localeCompare(a));
    
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = getLocalDateStringOfDate(yesterday);
    
    let streak = 0;
    if (uniqueDates.includes(todayStr) || uniqueDates.includes(yesterdayStr)) {
      let currentCheckDate = uniqueDates.includes(todayStr) ? new Date() : yesterday;
      let attempts = 0;
      while (attempts < 1000) {
        attempts++;
        const checkStr = getLocalDateStringOfDate(currentCheckDate);
        if (uniqueDates.includes(checkStr)) {
          streak++;
          currentCheckDate.setDate(currentCheckDate.getDate() - 1);
        } else {
          break;
        }
      }
    }
    
    setUser(prev => {
      if (!prev) return null;
      if (prev.streakDays === streak) return prev;
      return {
        ...prev,
        streakDays: streak
      };
    });
  };

  const addXp = (amount: number) => {
    if (!user) return;
    const updatedXp = user.totalXp + amount;
    setUser(prev => {
      if (!prev) return null;
      return {
        ...prev,
        totalXp: updatedXp
      };
    });

    // Check achievements
    if (updatedXp >= 4000 && !mockAchievements.find(a => a.id === 'ach_3')?.unlockedAt) {
      triggerNotification('Achievement Unlocked!', 'You earned the Hemato King badge!');
    }

    // Automatically record study activity and update streak
    recordStudyActivity();
  };

  const triggerNotification = (title: string, message: string) => {
    setNotification({ title, message });
    setTimeout(() => {
      setNotification(null);
    }, 4500);
  };

  const toggleChapterComplete = (chapterId: string) => {
    setChapters((prev) =>
      prev.map((ch) => {
        if (ch.id === chapterId) {
          const nextCompletedState = !ch.isCompleted;
          if (nextCompletedState) {
            addXp(100);
            triggerNotification('Chapter Completed! 🎉', `Completed: ${ch.name}. +100 XP`);
            if (user) {
              setUser({
                ...user,
                completedChaptersCount: user.completedChaptersCount + 1
              });
            }
          } else {
            if (user) {
              setUser({
                ...user,
                completedChaptersCount: Math.max(0, user.completedChaptersCount - 1)
              });
            }
          }
          return { ...ch, isCompleted: nextCompletedState };
        }
        return ch;
      })
    );
  };

  const toggleMcqBookmark = (mcqId: string) => {
    setBookmarkedMcqIds((prev) => {
      const exists = prev.includes(mcqId);
      if (exists) {
        triggerNotification('Bookmark Removed', 'Question removed from your revision book.');
        return prev.filter((id) => id !== mcqId);
      } else {
        triggerNotification('Question Bookmarked 🔖', 'Question added to your personal revisions ledger.');
        return [...prev, mcqId];
      }
    });
  };

  const addDailyTask = (title: string, category: 'revision' | 'mcq' | 'lab' | 'reading') => {
    const newTask: DailyTask = {
      id: `task_${Date.now()}`,
      title,
      isCompleted: false,
      category
    };
    setDailyTasks((prev) => [newTask, ...prev]);
    triggerNotification('Task Added 📅', `New study planner target added.`);
  };

  const toggleTaskComplete = (taskId: string) => {
    setDailyTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          const nextCompletedState = !t.isCompleted;
          if (nextCompletedState) {
            addXp(30);
            triggerNotification('Task Completed ✔️', `Well done on completing your daily task! +30 XP`);
          }
          return { ...t, isCompleted: nextCompletedState };
        }
        return t;
      })
    );
  };

  const deleteTask = (taskId: string) => {
    setDailyTasks((prev) => prev.filter((t) => t.id !== taskId));
    triggerNotification('Task Cleared', 'Planner task item deleted.');
  };

  return (
    <AppContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        selectedSubjectId,
        setSelectedSubjectId,
        selectedChapterId,
        setSelectedChapterId,
        isDarkMode,
        setIsDarkMode,
        searchQuery,
        setSearchQuery,
        user,
        setUser,
        isAuthModalOpen,
        setIsAuthModalOpen,
        authStep,
        setAuthStep,
        timerSeconds,
        isTimerRunning,
        setIsTimerRunning,
        resetTimer,
        timerMode,
        setTimerMode,
        subjects: mockSubjects,
        chapters,
        mcqs: mockMCQs,
        flashcards: mockFlashcards,
        labs: mockPracticalLabs,
        diagrams: mockDiagrams,
        leaderboard: mockLeaderboard,
        achievements: mockAchievements,
        notes: mockNotes,
        dailyTasks,
        currentAffairs: mockCurrentAffairs,
        pyqs: mockPYQs,
        bookmarkedMcqIds,
        customTopics,
        addCustomTopic,
        getMergedCurriculum,
        revisionReminders,
        addRevisionReminder,
        deleteRevisionReminder,
        toggleChapterComplete,
        toggleMcqBookmark,
        addDailyTask,
        toggleTaskComplete,
        deleteTask,
        addXp,
        triggerNotification,
        notification,
        recordStudyActivity
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
