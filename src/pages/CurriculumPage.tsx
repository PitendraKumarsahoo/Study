/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen, ChevronRight, CheckCircle2, Circle, Clock, AlertCircle, Play,
  FlaskConical, HeartPulse, Droplet, Eye, ShieldAlert, Layers, Compass, Dna,
  ArrowRight, FileText, Check, HelpCircle, Search, Download, Printer, Bookmark,
  MapPin, RotateCcw, Sparkles, TrendingUp, ChevronDown, BookMarked, Award, Info,
  List, FileSignature, RefreshCw
} from 'lucide-react';
import { mockStatesList, mockStateCurriculums } from '../data/mockSyllabus';
import { AcademicSubject, AcademicChapter, Topic, Practical } from '../types/academic';
import { generateDmltPdf } from '../utils/pdfGenerator';

export const CurriculumPage: React.FC = () => {
  const {
    currentPage,
    setCurrentPage,
    selectedSubjectId,
    setSelectedSubjectId,
    selectedChapterId,
    setSelectedChapterId,
    triggerNotification,
    addXp,
    getMergedCurriculum,
    addCustomTopic,
    revisionReminders,
    addRevisionReminder,
    customTopics
  } = useApp();

  // 1. State Curriculums selection
  const [selectedStateId, setSelectedStateId] = useState<string>(() => {
    return localStorage.getItem('dmlt_selected_state') || 'odisha';
  });
  const [isStateDropdownOpen, setIsStateDropdownOpen] = useState(false);

  // Sync state selection to local storage
  useEffect(() => {
    localStorage.setItem('dmlt_selected_state', selectedStateId);
  }, [selectedStateId]);

  // Active curriculum from chosen state with merged AI custom topics
  const activeCurriculum = getMergedCurriculum(selectedStateId);

  // 2. Navigation sub-states
  const [activeYearTab, setActiveYearTab] = useState<1 | 2>(() => {
    if (currentPage === 'second_year') return 2;
    return 1;
  });

  // Sync year tab when page triggers it
  useEffect(() => {
    if (currentPage === 'first_year') setActiveYearTab(1);
    if (currentPage === 'second_year') setActiveYearTab(2);
  }, [currentPage]);

  // Selected sub-items
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [selectedPracticalId, setSelectedPracticalId] = useState<string | null>(null);
  
  // Chapter Detail active view tabs: 'theory' | 'application' | 'revision' | 'assessments'
  const [chapterActiveTab, setChapterActiveTab] = useState<'theory' | 'application' | 'revision' | 'assessments'>('theory');

  // Interactive search state specifically for Academic search
  const [academicSearchQuery, setAcademicSearchQuery] = useState('');
  const [searchFilterType, setSearchFilterType] = useState<'all' | 'subject' | 'chapter' | 'topic' | 'practical' | 'govt'>('all');

  // Bookmark states
  const [bookmarkedChapterIds, setBookmarkedChapterIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('dmlt_bookmarked_chapters');
    return saved ? JSON.parse(saved) : [];
  });

  // Highlight state simulation
  const [highlightedTextActive, setHighlightedTextActive] = useState(false);
  const [offlineReadingActive, setOfflineReadingActive] = useState(false);

  // Completed elements trackers
  const [completedTopicIds, setCompletedTopicIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('dmlt_completed_topics');
    return saved ? JSON.parse(saved) : ['tp_hem_1_1'];
  });
  const [completedChapterIds, setCompletedChapterIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('dmlt_completed_chapters_v2');
    return saved ? JSON.parse(saved) : ['ch_hem_1_od'];
  });

  // AI Learning Engine States
  const [aiActiveTab, setAiActiveTab] = useState<'theory' | 'laboratory' | 'mnemonics' | 'assessment'>('theory');
  const [personalNotesText, setPersonalNotesText] = useState('');
  const [quizActive, setQuizActive] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState<any[]>([]);
  const [quizCurrentIdx, setQuizCurrentIdx] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFeedback, setQuizFeedback] = useState<string[]>([]);
  const [isUpgradingAi, setIsUpgradingAi] = useState(false);
  const [upgradeStage, setUpgradeStage] = useState(0);
  const [personalBookmarkedTopics, setPersonalBookmarkedTopics] = useState<string[]>(() => {
    const saved = localStorage.getItem('dmlt_bookmarked_topics');
    return saved ? JSON.parse(saved) : [];
  });

  // Custom AI Lesson Generator Form States
  const [generatorTopicName, setGeneratorTopicName] = useState('');
  const [generatorDifficulty, setGeneratorDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [generatorTime, setGeneratorTime] = useState(30);

  // Flashcard & Revision Checklist States
  const [currentFlashcardIdx, setCurrentFlashcardIdx] = useState(0);
  const [isFlashcardFlipped, setIsFlashcardFlipped] = useState(false);
  const [checkedRevisionTasks, setCheckedRevisionTasks] = useState<Record<string, boolean>>({});

  // Dedicated Educational Content Generator States
  const [isContentGeneratorViewActive, setIsContentGeneratorViewActive] = useState(false);
  const [genSubjectId, setGenSubjectId] = useState('');
  const [genChapterId, setGenChapterId] = useState('');
  const [genTopicName, setGenTopicName] = useState('');
  const [genDifficulty, setGenDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [genTime, setGenTime] = useState(30);
  const [selectedGenTopicId, setSelectedGenTopicId] = useState<string | null>(null);
  const [genActiveSectionTab, setGenActiveSectionTab] = useState<'theory' | 'flashcards' | 'checklist' | 'mcq' | 'subjective'>('theory');
  const [genMcqAnswers, setGenMcqAnswers] = useState<Record<number, number>>({});
  const [genMcqSubmitted, setGenMcqSubmitted] = useState(false);
  const [genFcIdx, setGenFcIdx] = useState(0);
  const [genFcIsFlipped, setGenFcIsFlipped] = useState(false);

  // Load personal notes & reset quiz when topic changes
  useEffect(() => {
    if (selectedTopicId) {
      const savedNotes = localStorage.getItem(`topic_notes_${selectedTopicId}`);
      setPersonalNotesText(savedNotes || '');
      setQuizActive(false);
      setQuizSubmitted(false);
      setQuizAnswers([]);
      setQuizQuestions([]);
      setAiActiveTab('theory');
      setCurrentFlashcardIdx(0);
      setIsFlashcardFlipped(false);
      const savedTasks = localStorage.getItem(`topic_revision_tasks_${selectedTopicId}`);
      setCheckedRevisionTasks(savedTasks ? JSON.parse(savedTasks) : {});
      setIsVoiceQuizActive(false);
      setIsListeningForVoice(false);
      setVoiceLog('');
    }
  }, [selectedTopicId]);

  // Voice Quiz States
  const [isVoiceQuizActive, setIsVoiceQuizActive] = useState(false);
  const [isListeningForVoice, setIsListeningForVoice] = useState(false);
  const [voiceLog, setVoiceLog] = useState('');

  // Ref to hold the active speech recognition instance
  const recognitionRef = useRef<any>(null);

  // Speak helper
  const speakText = (text: string, onEndCallback?: () => void) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel(); // Stop any current speech
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-IN'; // Indian English works beautifully for Odisha clinical trainees!
    utterance.rate = 0.95; // Slightly slower for comprehension
    
    if (onEndCallback) {
      utterance.onend = () => {
        onEndCallback();
      };
    }
    window.speechSynthesis.speak(utterance);
  };

  // Start speech listening
  const startSpeechListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      triggerNotification('Web Speech Error 🎤', 'Speech recognition is not supported in this browser.');
      return;
    }

    try {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }

      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'en-IN';

      rec.onstart = () => {
        setIsListeningForVoice(true);
        setVoiceLog('Listening for your answer...');
      };

      rec.onerror = (e: any) => {
        console.error('Speech recognition error', e);
        setIsListeningForVoice(false);
        if (e.error === 'not-allowed') {
          setVoiceLog('Microphone permission blocked. Try opening the app in a new tab.');
        } else {
          setVoiceLog(`Error: ${e.error}`);
        }
      };

      rec.onend = () => {
        setIsListeningForVoice(false);
      };

      rec.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript.toLowerCase().trim();
        console.log('Spoken transcript:', transcript);
        setVoiceLog(`Matched: "${transcript}"`);

        // Find match for A, B, C, D
        let matchedIdx = -1;
        if (transcript.startsWith('option a') || transcript === 'a' || transcript === 'alpha' || transcript === 'one' || transcript === 'first' || transcript === 'apple') {
          matchedIdx = 0;
        } else if (transcript.startsWith('option b') || transcript === 'b' || transcript === 'bravo' || transcript === 'two' || transcript === 'second' || transcript === 'ball') {
          matchedIdx = 1;
        } else if (transcript.startsWith('option c') || transcript === 'c' || transcript === 'charlie' || transcript === 'three' || transcript === 'third' || transcript === 'cat') {
          matchedIdx = 2;
        } else if (transcript.startsWith('option d') || transcript === 'd' || transcript === 'delta' || transcript === 'four' || transcript === 'fourth' || transcript === 'dog') {
          matchedIdx = 3;
        }

        // Voice navigation commands
        if (transcript === 'next' || transcript === 'next question' || transcript === 'proceed') {
          if (quizAnswers[quizCurrentIdx] !== -1 && quizCurrentIdx < quizQuestions.length - 1) {
            setQuizCurrentIdx(p => p + 1);
            return;
          }
        } else if (transcript === 'previous' || transcript === 'back') {
          if (quizCurrentIdx > 0) {
            setQuizCurrentIdx(p => p - 1);
            return;
          }
        } else if (transcript === 'submit' || transcript === 'finish') {
          if (!quizAnswers.includes(-1)) {
            submitQuiz();
            return;
          }
        }

        if (matchedIdx !== -1) {
          // Select this answer option
          setQuizAnswers(prev => {
            const next = [...prev];
            next[quizCurrentIdx] = matchedIdx;
            return next;
          });

          // Check answer immediately and speak immediate clinical audio feedback
          const currentQ = quizQuestions[quizCurrentIdx];
          const isCorrect = matchedIdx === currentQ.correctAnswerIndex;
          const feedbackText = isCorrect 
            ? `Correct! Excellent work. ${currentQ.explanation || 'That is the right clinical explanation.'}` 
            : `Incorrect. The correct answer is option ${String.fromCharCode(65 + currentQ.correctAnswerIndex)}. ${currentQ.explanation || ''}`;
          
          speakText(feedbackText, () => {
            // Automatically advance to the next question if it's not the last one, or submit!
            if (quizCurrentIdx < quizQuestions.length - 1) {
              setVoiceLog('Preparing next question...');
              setTimeout(() => {
                setQuizCurrentIdx(p => p + 1);
              }, 1200);
            } else {
              setVoiceLog('All questions answered. Submitting quiz...');
              setTimeout(() => {
                submitQuiz();
              }, 1500);
            }
          });
        } else {
          // Speak back that we didn't understand and re-trigger listen
          speakText('Sorry, I did not catch that. Please say option A, B, C, or D.', () => {
            startSpeechListening();
          });
        }
      };

      recognitionRef.current = rec;
      rec.start();
    } catch (err) {
      console.error(err);
    }
  };

  const toggleVoiceQuizMode = () => {
    const nextVal = !isVoiceQuizActive;
    setIsVoiceQuizActive(nextVal);
    if (!nextVal) {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsListeningForVoice(false);
      setVoiceLog('');
    } else {
      triggerNotification('Voice Mode Enabled 🎤', 'DMLT Voice Tutor will read the questions and record your spoken answers.');
    }
  };

  // Trigger speak question when question index changes or voice mode turns on
  useEffect(() => {
    if (quizActive && isVoiceQuizActive && quizQuestions[quizCurrentIdx] && !quizSubmitted) {
      const q = quizQuestions[quizCurrentIdx];
      const spokenText = `Question ${quizCurrentIdx + 1}. ${q.questionText}. Option A: ${q.options[0]}. Option B: ${q.options[1]}. Option C: ${q.options[2]}. Option D: ${q.options[3]}. Please speak your answer.`;
      
      setVoiceLog('Reading question aloud...');
      speakText(spokenText, () => {
        startSpeechListening();
      });
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [quizActive, isVoiceQuizActive, quizCurrentIdx, quizQuestions.length]);

  const savePersonalNotes = (topicId: string, text: string) => {
    localStorage.setItem(`topic_notes_${topicId}`, text);
    setPersonalNotesText(text);
    triggerNotification('Notes Saved 💾', 'Your personal review notes have been saved locally.');
  };

  const toggleTopicBookmark = (topicId: string) => {
    setPersonalBookmarkedTopics((prev) => {
      const exists = prev.includes(topicId);
      let next;
      if (exists) {
        next = prev.filter((id) => id !== topicId);
        triggerNotification('Bookmark Removed', 'Topic removed from your custom library.');
      } else {
        next = [...prev, topicId];
        triggerNotification('Topic Bookmarked 🔖', 'Topic pinned for priority review!');
      }
      localStorage.setItem('dmlt_bookmarked_topics', JSON.stringify(next));
      return next;
    });
  };

  const upgradeLessonToAi = async (topic: Topic) => {
    setIsUpgradingAi(true);
    setUpgradeStage(0);
    
    const stages = [
      'Analyzing topic coordinates...',
      'Contacting Gemini 3.5 AI Core...',
      'Generating 12-section medical layout...',
      'Inverting and randomizing question options...',
      'Inoculating clinical application indices...',
      'Synchronizing lesson workspace...'
    ];
    
    const interval = setInterval(() => {
      setUpgradeStage((prev) => {
        if (prev < stages.length - 1) return prev + 1;
        clearInterval(interval);
        return prev;
      });
    }, 2500);
    
    const res = await addCustomTopic({
      topicName: topic.name,
      difficulty: topic.difficulty,
      timeRequiredMinutes: topic.timeRequiredMinutes,
      stateId: selectedStateId,
      subjectId: selectedSubjectId || '',
      chapterId: selectedChapterId || ''
    });
    
    clearInterval(interval);
    setIsUpgradingAi(false);
    
    if (res.success && res.topic) {
      triggerNotification('Syllabus Upgrade Active! ✨', `Topic "${topic.name}" now features the full AI study workspace.`);
      setSelectedTopicId(res.topic.id);
    }
  };

  const runAiGeneratorService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!generatorTopicName.trim()) {
      triggerNotification('Validation Error ⚠️', 'Please enter a clinical topic name to generate.');
      return;
    }

    setIsUpgradingAi(true);
    setUpgradeStage(0);
    
    const stages = [
      'Locating diagnostic coordinate maps...',
      'Opening Gemini 3.5 secure channel...',
      'Structuring all 12 academic sections...',
      'Generating high-yield practice MCQs...',
      'Injecting memory mnemonics & clinical case studies...',
      'Synchronizing completed curriculum nodes...'
    ];
    
    const interval = setInterval(() => {
      setUpgradeStage((prev) => {
        if (prev < stages.length - 1) return prev + 1;
        clearInterval(interval);
        return prev;
      });
    }, 2500);
    
    const res = await addCustomTopic({
      topicName: generatorTopicName,
      difficulty: generatorDifficulty,
      timeRequiredMinutes: generatorTime,
      stateId: selectedStateId,
      subjectId: selectedSubjectId || 'sub_hem_1',
      chapterId: selectedChapterId || 'ch_hem_1_od'
    });
    
    clearInterval(interval);
    setIsUpgradingAi(false);
    
    if (res.success && res.topic) {
      addXp(200);
      triggerNotification('AI Lesson Generated! ✨', `Structured 12-section study guide for "${generatorTopicName}". +200 XP`);
      setSelectedTopicId(res.topic.id);
      setGeneratorTopicName('');
    } else {
      triggerNotification('Generation Failed ❌', res.message || 'Error occurred during AI synthesis.');
    }
  };

  const runDedicatedGenerator = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!genSubjectId) {
      triggerNotification('Validation Error ⚠️', 'Please select a Subject first.');
      return;
    }
    if (!genChapterId) {
      triggerNotification('Validation Error ⚠️', 'Please select a Unit/Chapter first.');
      return;
    }
    if (!genTopicName.trim()) {
      triggerNotification('Validation Error ⚠️', 'Please enter a clinical topic name to generate.');
      return;
    }

    setIsUpgradingAi(true);
    setUpgradeStage(0);
    
    const stages = [
      'Locating diagnostic coordinate maps...',
      'Opening Gemini 3.5 secure channel...',
      'Synthesizing all 14 clinical study sections...',
      'Populating detailed medical definitions and terminology...',
      'Compiling 5 interactive self-assessment MCQs with choice-level explanations...',
      'Generating Leitner spaced-repetition flashcards...',
      'Publishing clinical-grade study note assets...'
    ];
    
    const interval = setInterval(() => {
      setUpgradeStage((prev) => {
        if (prev < stages.length - 1) return prev + 1;
        clearInterval(interval);
        return prev;
      });
    }, 2500);
    
    const res = await addCustomTopic({
      topicName: genTopicName,
      difficulty: genDifficulty,
      timeRequiredMinutes: genTime,
      stateId: selectedStateId,
      subjectId: genSubjectId,
      chapterId: genChapterId
    });
    
    clearInterval(interval);
    setIsUpgradingAi(false);
    
    if (res.success && res.topic) {
      addXp(250);
      triggerNotification('14-Section Study Notes Built! ✨', `Educational guide successfully compiled for "${genTopicName}". +250 XP`);
      setSelectedGenTopicId(res.topic.id);
      setGenTopicName('');
      setGenActiveSectionTab('theory');
      setGenMcqAnswers({});
      setGenMcqSubmitted(false);
      setGenFcIdx(0);
      setGenFcIsFlipped(false);
    } else {
      triggerNotification('Generation Failed ❌', res.message || 'Error occurred during AI synthesis.');
    }
  };

  const renderWithHighlights = (text: string) => {
    if (!text) return null;
    if (!highlightedTextActive) return text;

    const keywords = [
      'WBC', 'RBC', 'hemoglobin', 'platelets', 'plasma', 'reagent', 'microscope', 
      'dilution', 'pipette', 'anticoagulant', 'centrifuge', 'serum', 'antigen', 
      'antibody', 'staining', 'incubation', 'buffer', 'bilirubin', 'glucose', 
      'urea', 'creatinine', 'pathogen', 'clinical laboratory', 'diagnostic', 
      'hematology', 'pathology', 'biochemistry', 'microbiology', 'blood bank',
      'hemostasis', 'analyzer', 'smear', 'agglutination', 'eosinophil', 'neutrophil',
      'basophil', 'monocyte', 'lymphocyte'
    ];

    const escapedKeywords = keywords.map(k => k.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&'));
    const regex = new RegExp(`\\b(${escapedKeywords.join('|')})\\b`, 'gi');
    
    const parts = text.split(regex);
    return parts.map((part, index) => {
      const isKeyword = keywords.some(k => k.toLowerCase() === part.toLowerCase());
      if (isKeyword) {
        return (
          <mark 
            key={index} 
            className="bg-yellow-200 dark:bg-yellow-950/60 text-slate-900 dark:text-yellow-100 font-bold px-1.5 py-0.5 rounded shadow-sm border border-yellow-300 dark:border-yellow-900/40 font-mono text-[11px]"
          >
            {part}
          </mark>
        );
      }
      return part;
    });
  };

  const exportLessonToPDF = (topic: any) => {
    if (!topic || !topic.originalLesson) {
      triggerNotification('PDF Export Error', 'No structured lesson content available to export.');
      return;
    }
    
    try {
      triggerNotification('PDF Exporting 📄', 'Generating high-yield DMLT study guide...');
      generateDmltPdf(topic.name, topic.originalLesson);
      addXp(50);
    } catch (err: any) {
      console.error('Error generating PDF:', err);
      triggerNotification('Export Failed ❌', err.message || 'An error occurred during PDF compiling.');
    }
  };

  const startQuiz = (mcqs: any[]) => {
    if (!mcqs || mcqs.length === 0) return;
    const shuffledMcqs = [...mcqs].sort(() => Math.random() - 0.5).slice(0, 5);
    const processedQuestions = shuffledMcqs.map((q) => {
      const originalOptions = [...q.options];
      const correctOptionText = originalOptions[q.correctAnswerIndex];
      const shuffledOptions = [...originalOptions].sort(() => Math.random() - 0.5);
      const newCorrectIdx = shuffledOptions.indexOf(correctOptionText);
      let newExplanations = q.explanations || [];
      if (q.explanations && q.explanations.length === 4) {
        newExplanations = shuffledOptions.map((opt) => {
          const originalIndex = originalOptions.indexOf(opt);
          return q.explanations[originalIndex];
        });
      }
      return {
        ...q,
        options: shuffledOptions,
        correctAnswerIndex: newCorrectIdx,
        explanations: newExplanations
      };
    });
    setQuizQuestions(processedQuestions);
    setQuizAnswers(new Array(processedQuestions.length).fill(-1));
    setQuizCurrentIdx(0);
    setQuizSubmitted(false);
    setQuizActive(true);
    triggerNotification('Quiz Shuffled! ✏️', 'Question order and options randomized for maximum active recall.');
  };

  const submitQuiz = () => {
    let score = 0;
    const feedbackList: string[] = [];
    quizQuestions.forEach((q, idx) => {
      const userAnswer = quizAnswers[idx];
      if (userAnswer === q.correctAnswerIndex) {
        score++;
      } else {
        feedbackList.push(q.options[q.correctAnswerIndex] || 'Correct answer');
      }
    });
    setQuizScore(score);
    setQuizSubmitted(true);
    setQuizFeedback(feedbackList);
    addXp(score * 40);
    triggerNotification('Quiz Checked! 🎯', `You scored ${score}/${quizQuestions.length}! +${score * 40} XP`);

    // Spaced Repetition Scheduling based on grade performance
    if (activeTopic) {
      const percentage = (score / quizQuestions.length) * 100;
      let intervalDays = 1;
      if (percentage === 100) intervalDays = 7;
      else if (percentage >= 80) intervalDays = 4;
      else if (percentage >= 60) intervalDays = 2;
      else intervalDays = 1;

      addRevisionReminder(activeTopic.id, activeTopic.name, score, quizQuestions.length, intervalDays);
      setTimeout(() => {
        triggerNotification('Spaced Repetition Updated! ⏳', `Memory decay curve sync: optimal review set in ${intervalDays} days.`);
      }, 1500);
    }
  };

  // Score simulation for tests
  const [miniTestScores, setMiniTestScores] = useState<Record<string, number>>({});
  const [activeMiniTestAnswers, setActiveMiniTestAnswers] = useState<Record<string, number>>({});
  const [showMiniTestResults, setShowMiniTestResults] = useState<string | null>(null);

  // Toggle highlight
  const toggleHighlight = () => {
    setHighlightedTextActive(!highlightedTextActive);
    triggerNotification(
      highlightedTextActive ? 'Highlight Removed' : 'Notes Highlighted ✏️',
      highlightedTextActive ? 'Standard viewing restored.' : 'Text highlights applied for active scanning.'
    );
  };

  // Toggle offline reading
  const toggleOfflineReading = () => {
    setOfflineReadingActive(!offlineReadingActive);
    triggerNotification(
      offlineReadingActive ? 'Online Sync Active' : 'Offline Ready 📲',
      offlineReadingActive ? 'Re-synced with live cloud sync.' : 'Notes cached locally for offline library access.'
    );
  };

  // Toggle chapter bookmark
  const toggleChapterBookmark = (chId: string) => {
    setBookmarkedChapterIds((prev) => {
      const exists = prev.includes(chId);
      let updated;
      if (exists) {
        updated = prev.filter(id => id !== chId);
        triggerNotification('Bookmark Removed', 'Unit removed from your revision ledger.');
      } else {
        updated = [...prev, chId];
        triggerNotification('Unit Bookmarked 🔖', 'Unit saved to bookmarks.');
      }
      localStorage.setItem('dmlt_bookmarked_chapters', JSON.stringify(updated));
      return updated;
    });
  };

  // Toggle Topic Completed
  const toggleTopicCompleted = (topicId: string, topicName: string) => {
    setCompletedTopicIds((prev) => {
      const exists = prev.includes(topicId);
      let updated;
      if (exists) {
        updated = prev.filter(id => id !== topicId);
        triggerNotification('Progress Reset', `Marked incomplete: ${topicName}`);
      } else {
        updated = [...prev, topicId];
        addXp(50);
        triggerNotification('Topic Mastered! 🎉', `Completed: ${topicName}. +50 XP`);
      }
      localStorage.setItem('dmlt_completed_topics', JSON.stringify(updated));
      return updated;
    });
  };

  // Toggle Chapter Completed
  const toggleChapterCompletedV2 = (chapterId: string, chapterName: string) => {
    setCompletedChapterIds((prev) => {
      const exists = prev.includes(chapterId);
      let updated;
      if (exists) {
        updated = prev.filter(id => id !== chapterId);
        triggerNotification('Progress Reset', `Unit marked incomplete.`);
      } else {
        updated = [...prev, chapterId];
        addXp(150);
        triggerNotification('Unit Completed! 🏆', `Mastered Unit: ${chapterName}. +150 XP`);
      }
      localStorage.setItem('dmlt_completed_chapters_v2', JSON.stringify(updated));
      return updated;
    });
  };

  // Handle mini MCQ test submissions
  const handleMiniTestSubmit = (testId: string, questionsCount: number, correctIdx: number) => {
    const selectedAnswer = activeMiniTestAnswers[testId];
    if (selectedAnswer === undefined) {
      triggerNotification('Selection Required', 'Please select an option before submitting.');
      return;
    }

    const isCorrect = selectedAnswer === correctIdx;
    const score = isCorrect ? 100 : 0;
    setMiniTestScores(prev => ({ ...prev, [testId]: score }));
    setShowMiniTestResults(testId);
    if (isCorrect) {
      addXp(80);
      triggerNotification('Correct Answer! 🌟', 'Excellent clinical rationale. +80 XP');
    } else {
      triggerNotification('Incorrect Response', 'Review the diagnostic rationale explanation.');
    }
  };

  // Icons matching name
  const getSubjectIcon = (name: string) => {
    switch (name) {
      case 'HeartPulse': return <HeartPulse className="text-rose-500" />;
      case 'Droplet': return <Droplet className="text-red-500" />;
      case 'TestTube': return <FlaskConical className="text-blue-500" />;
      case 'FlaskConical': return <FlaskConical className="text-emerald-500" />;
      case 'Dna': return <Dna className="text-purple-500" />;
      case 'ShieldAlert': return <ShieldAlert className="text-amber-500" />;
      case 'Layers': return <Layers className="text-cyan-500" />;
      case 'Eye': return <Eye className="text-indigo-500" />;
      default: return <BookOpen className="text-blue-500" />;
    }
  };

  const getThemeColorClass = (theme: string) => {
    switch (theme) {
      case 'rose': return 'from-rose-500 to-pink-600 bg-rose-50 dark:bg-rose-950/20 text-rose-600 border-rose-200 dark:border-rose-900';
      case 'red': return 'from-red-500 to-rose-600 bg-red-50 dark:bg-red-950/20 text-red-600 border-red-200 dark:border-red-900';
      case 'blue': return 'from-blue-500 to-indigo-600 bg-blue-50 dark:bg-blue-950/20 text-blue-600 border-blue-200 dark:border-blue-900';
      case 'emerald': return 'from-emerald-500 to-teal-600 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 border-emerald-200 dark:border-emerald-900';
      case 'purple': return 'from-purple-500 to-violet-600 bg-purple-50 dark:bg-purple-950/20 text-purple-600 border-purple-200 dark:border-purple-900';
      case 'amber': return 'from-amber-500 to-orange-600 bg-amber-50 dark:bg-amber-950/20 text-amber-600 border-amber-200 dark:border-amber-900';
      case 'cyan': return 'from-cyan-500 to-blue-600 bg-cyan-50 dark:bg-cyan-950/20 text-cyan-600 border-cyan-200 dark:border-cyan-900';
      case 'indigo': return 'from-indigo-500 to-blue-600 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 border-indigo-200 dark:border-indigo-900';
      default: return 'from-blue-500 to-indigo-600 bg-blue-50 dark:bg-blue-950/20 text-blue-600 border-blue-200 dark:border-blue-900';
    }
  };

  // Find active data elements
  const activeSubject = activeCurriculum.subjects.find(s => s.id === selectedSubjectId);
  const activeChapter = activeSubject?.chapters.find(c => c.id === selectedChapterId);
  const activeTopic = activeChapter?.topics.find(t => t.id === selectedTopicId);
  const activePractical = activeChapter?.practicals.find(p => p.id === selectedPracticalId);

  // Global filtered subjects based on current page / tabs
  const subjectsToDisplay = activeCurriculum.subjects.filter(s => {
    if (currentPage === 'first_year') return s.year === 1;
    if (currentPage === 'second_year') return s.year === 2;
    return s.year === activeYearTab;
  });

  // Calculate high-level progress indicators
  const totalTopicsCount = activeCurriculum.subjects.reduce((sum, s) => {
    return sum + s.chapters.reduce((sumC, c) => sumC + c.topics.length, 0);
  }, 0);
  const totalChaptersCount = activeCurriculum.subjects.reduce((sum, s) => sum + s.chapters.length, 0);
  const completedChaptersCount = activeCurriculum.subjects.reduce((sum, s) => {
    return sum + s.chapters.filter(c => completedChapterIds.includes(c.id)).length;
  }, 0);
  const completedTopicsCount = activeCurriculum.subjects.reduce((sum, s) => {
    return sum + s.chapters.reduce((sumC, c) => sumC + c.topics.filter(t => completedTopicIds.includes(t.id)).length, 0);
  }, 0);

  // Academic Search filter logic
  const performSearchFilter = () => {
    if (!academicSearchQuery.trim()) return [];
    const query = academicSearchQuery.toLowerCase();
    const results: {
      type: 'subject' | 'chapter' | 'topic' | 'practical';
      title: string;
      subtitle: string;
      subjectId: string;
      chapterId?: string;
      itemId?: string;
      govtExam?: boolean;
    }[] = [];

    activeCurriculum.subjects.forEach(sub => {
      // Subject match
      if (sub.name.toLowerCase().includes(query) || sub.code.toLowerCase().includes(query) || sub.description.toLowerCase().includes(query)) {
        if (searchFilterType === 'all' || searchFilterType === 'subject') {
          results.push({ type: 'subject', title: sub.name, subtitle: `${sub.code} • Year ${sub.year} Syllabus`, subjectId: sub.id });
        }
      }

      sub.chapters.forEach(ch => {
        // Chapter match
        if (ch.name.toLowerCase().includes(query) || ch.description.toLowerCase().includes(query) || ch.introduction.toLowerCase().includes(query)) {
          if (searchFilterType === 'all' || searchFilterType === 'chapter') {
            results.push({ type: 'chapter', title: ch.name, subtitle: `${sub.name} • Unit ${ch.order}`, subjectId: sub.id, chapterId: ch.id });
          }
        }

        ch.topics.forEach(tp => {
          // Topic match
          const matchesGovt = tp.practiceMcq?.question.toLowerCase().includes(query) || tp.practiceMcq?.explanation.toLowerCase().includes(query);
          if (tp.name.toLowerCase().includes(query) || tp.simpleExplanation.toLowerCase().includes(query) || tp.detailedExplanation.toLowerCase().includes(query) || matchesGovt) {
            if (searchFilterType === 'all' || searchFilterType === 'topic' || (searchFilterType === 'govt' && matchesGovt)) {
              results.push({ type: 'topic', title: tp.name, subtitle: `${sub.name} • ${ch.name}`, subjectId: sub.id, chapterId: ch.id, itemId: tp.id, govtExam: matchesGovt });
            }
          }
        });

        ch.practicals.forEach(pr => {
          // Practical match
          if (pr.title.toLowerCase().includes(query) || pr.aim.toLowerCase().includes(query) || pr.principle.toLowerCase().includes(query)) {
            if (searchFilterType === 'all' || searchFilterType === 'practical') {
              results.push({ type: 'practical', title: pr.title, subtitle: `${sub.name} • Practical Aim`, subjectId: sub.id, chapterId: ch.id, itemId: pr.id });
            }
          }
        });
      });
    });

    return results;
  };

  const searchResults = performSearchFilter();

  if (
    currentPage !== 'first_year' &&
    currentPage !== 'second_year' &&
    currentPage !== 'subjects' &&
    currentPage !== 'topic_learning'
  ) {
    return null;
  }

  return (
    <div className="space-y-8 pb-24 text-slate-800 dark:text-slate-100">
      
      {/* 1. STATE & BOARD HEADER LEVEL - Dynamic Expansion */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 rounded-full text-xs font-bold border border-blue-100 dark:border-blue-900/60">
              <MapPin size={13} className="animate-pulse" />
              <span>{activeCurriculum.stateName}</span>
            </div>
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">
              Active Curriculum Portal
            </span>
          </div>
          <h2 className="font-display text-2xl font-extrabold tracking-tight">
            DMLT Academic Workspace
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-2xl">
            Fully mapped to standard medical laboratory technology boards. Tap State options below to explore future expansion paths.
          </p>
        </div>

        {/* State Changer Dropdown */}
        <div className="relative self-stretch md:self-auto">
          <button
            onClick={() => setIsStateDropdownOpen(!isStateDropdownOpen)}
            className="w-full md:w-auto px-4 py-2.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700/80 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold flex items-center justify-between gap-3 transition"
          >
            <span className="flex items-center gap-2">
              <Compass size={14} className="text-slate-500" />
              Switch State Board
            </span>
            <ChevronDown size={14} className={`text-slate-400 transition-transform ${isStateDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          <AnimatePresence>
            {isStateDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl z-50 overflow-hidden text-xs"
              >
                <div className="p-2.5 bg-slate-50 dark:bg-slate-950 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 dark:border-slate-800">
                  Select Board
                </div>
                <div className="p-1.5 space-y-1">
                  {mockStatesList.map((st) => (
                    <button
                      key={st.id}
                      onClick={() => {
                        setSelectedStateId(st.id);
                        setIsStateDropdownOpen(false);
                        setSelectedSubjectId(null);
                        setSelectedChapterId(null);
                        setSelectedTopicId(null);
                        setSelectedPracticalId(null);
                        triggerNotification('Board Switched 🗺️', `Curriculum updated to: ${st.name}`);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl flex items-center justify-between transition ${
                        selectedStateId === st.id
                          ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-bold'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <span>{st.name}</span>
                      <span className="text-[9px] font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-400 px-1 rounded">
                        {st.code}
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 2. REGULATORY NOTICE / PLACEHOLDER for non-populated states */}
      {subjectsToDisplay.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-8 bg-amber-50/60 dark:bg-amber-950/10 border border-amber-200 dark:border-amber-900/60 rounded-3xl space-y-4 text-center max-w-2xl mx-auto"
        >
          <div className="w-12 h-12 bg-amber-100 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 rounded-full flex items-center justify-center mx-auto text-xl">
            🚧
          </div>
          <div className="space-y-1.5">
            <h4 className="font-display font-bold text-slate-800 dark:text-amber-400">
              Syllabus Under Regulatory Mapping
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Curriculum structures for <strong>{mockStatesList.find(s => s.id === selectedStateId)?.name}</strong> are currently being mapped to match state-specific laboratory codes.
            </p>
          </div>
          <div className="pt-2">
            <button
              onClick={() => {
                setSelectedStateId('odisha');
                triggerNotification('Board Switched', 'Loaded Odisha Board Curriculum.');
              }}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition shadow-md shadow-blue-500/10"
            >
              Explore Populated Odisha Board (Default)
            </button>
          </div>
        </motion.div>
      )}

      {/* 1b. TAB TOGGLE BETWEEN SYLLABUS EXPLORER AND AI LESSON BUILDER */}
      {subjectsToDisplay.length > 0 && (
        <div className="flex bg-slate-100 dark:bg-slate-950 p-1 rounded-2xl max-w-md border border-slate-200 dark:border-slate-800 shadow-inner">
          <button
            onClick={() => {
              setIsContentGeneratorViewActive(false);
            }}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
              !isContentGeneratorViewActive
                ? 'bg-white dark:bg-slate-900 text-slate-800 dark:text-white shadow-md'
                : 'text-slate-500 hover:text-slate-850 dark:hover:text-slate-200'
            }`}
          >
            <BookOpen size={14} className={!isContentGeneratorViewActive ? 'text-blue-500' : ''} />
            Syllabus Explorer
          </button>
          <button
            onClick={() => {
              setIsContentGeneratorViewActive(true);
            }}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
              isContentGeneratorViewActive
                ? 'bg-white dark:bg-slate-900 text-slate-800 dark:text-white shadow-md'
                : 'text-slate-500 hover:text-slate-850 dark:hover:text-slate-200'
            }`}
          >
            <Sparkles size={14} className="text-yellow-500 animate-pulse" />
            AI Lesson Builder
          </button>
        </div>
      )}

      {/* ============================================== */}
      {/* DEDICATED EDUCATIONAL CONTENT GENERATOR VIEW  */}
      {/* ============================================== */}
      {isContentGeneratorViewActive && subjectsToDisplay.length > 0 && (
        <div className="space-y-8 animate-fade-in">
          {/* Welcome/Intro Banner */}
          <div className="bg-gradient-to-r from-blue-900/10 via-indigo-900/10 to-purple-900/10 dark:from-blue-950/40 dark:via-indigo-950/40 dark:to-purple-950/40 border border-blue-100 dark:border-blue-950 p-6 sm:p-8 rounded-3xl space-y-2 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl -mr-12 -mt-12" />
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-extrabold text-[10px] uppercase tracking-widest">
              <Sparkles size={14} className="text-yellow-500 animate-spin" style={{ animationDuration: '6s' }} />
              <span>Advanced AI Studio Service</span>
            </div>
            <h3 className="font-display text-2xl font-black text-slate-800 dark:text-white tracking-tight leading-none">
              Educational Content Generator
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-3xl leading-relaxed font-medium">
              Create comprehensive 14-section DMLT syllabus study note structures with custom high-yield interactive practice MCQs, clinical significance breakdowns, memory mnemonics, and printable PDF outputs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT COLUMN: FORM PANEL */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                <h4 className="font-display text-sm font-black text-slate-800 dark:text-white flex items-center gap-2">
                  <Sparkles size={14} className="text-yellow-500 animate-pulse" />
                  Syllabus Lesson Creator
                </h4>

                <form onSubmit={runDedicatedGenerator} className="space-y-4">
                  {/* Select Subject */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
                      Target Subject
                    </label>
                    <select
                      value={genSubjectId}
                      onChange={(e) => {
                        setGenSubjectId(e.target.value);
                        setGenChapterId('');
                      }}
                      className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:border-blue-500 font-bold transition cursor-pointer"
                    >
                      <option value="">-- Choose Academic Subject --</option>
                      {activeCurriculum.subjects.map((sub) => (
                        <option key={sub.id} value={sub.id}>
                          {sub.code} • {sub.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Select Chapter */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
                      Target Unit / Chapter
                    </label>
                    <select
                      value={genChapterId}
                      disabled={!genSubjectId}
                      onChange={(e) => setGenChapterId(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:border-blue-500 font-bold transition cursor-pointer disabled:opacity-40"
                    >
                      <option value="">-- Choose Target Unit --</option>
                      {activeCurriculum.subjects
                        .find((s) => s.id === genSubjectId)
                        ?.chapters.map((ch) => (
                          <option key={ch.id} value={ch.id}>
                            {ch.name}
                          </option>
                        ))}
                    </select>
                  </div>

                  {/* Topic Title */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
                      Clinical Topic Name
                    </label>
                    <input
                      type="text"
                      value={genTopicName}
                      onChange={(e) => setGenTopicName(e.target.value)}
                      placeholder="e.g., ABO Incompatibility & Hemolytic Disease"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 dark:bg-slate-950 dark:border-slate-800 rounded-xl text-xs text-slate-750 dark:text-slate-200 focus:outline-none focus:border-blue-500 font-bold transition"
                    />
                  </div>

                  {/* Difficulty & Time */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
                        Target Difficulty
                      </label>
                      <select
                        value={genDifficulty}
                        onChange={(e) => setGenDifficulty(e.target.value as any)}
                        className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-750 dark:text-slate-200 focus:outline-none focus:border-blue-500 font-bold cursor-pointer"
                      >
                        <option value="Easy">Easy Level</option>
                        <option value="Medium">Medium Level</option>
                        <option value="Hard">Hard Level</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
                        Study Time Estimate
                      </label>
                      <select
                        value={genTime}
                        onChange={(e) => setGenTime(parseInt(e.target.value, 10))}
                        className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-750 dark:text-slate-200 focus:outline-none focus:border-blue-500 font-bold cursor-pointer"
                      >
                        <option value="15">15 Minutes</option>
                        <option value="30">30 Minutes</option>
                        <option value="45">45 Minutes</option>
                        <option value="60">60 Minutes</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isUpgradingAi}
                    className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-2xl text-xs shadow-md shadow-blue-500/10 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <Sparkles size={14} className="animate-pulse" />
                    {isUpgradingAi ? 'Synthesizing 14 Sections...' : 'Generate 14-Section Study Deck (+250 XP)'}
                  </button>
                </form>
              </div>

              {/* Multi-Stage Dynamic Loader */}
              <AnimatePresence>
                {isUpgradingAi && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="p-6 bg-slate-900 text-white rounded-3xl border border-slate-800 space-y-4 shadow-xl"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-blue-400 font-extrabold uppercase tracking-widest">
                        Core AI Compilation Active
                      </span>
                      <RefreshCw size={14} className="text-blue-400 animate-spin" />
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-xs font-bold">Synthesizing Lesson Structure</h4>
                      <p className="text-[10px] text-slate-400">
                        {upgradeStage === 0 && 'Locating board syllabus specifications...'}
                        {upgradeStage === 1 && 'Opening secure Gemini-3.5-Flash channel...'}
                        {upgradeStage === 2 && 'Synthesizing all 14 clinical study sections...'}
                        {upgradeStage === 3 && 'Populating detailed medical definitions and terminology...'}
                        {upgradeStage === 4 && 'Compiling 5 interactive self-assessment MCQs with choice-level explanations...'}
                        {upgradeStage === 5 && 'Generating Leitner spaced-repetition flashcards...'}
                        {upgradeStage === 6 && 'Publishing clinical-grade study note assets...'}
                      </p>
                    </div>

                    {/* Animated Progress Bar */}
                    <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-blue-500"
                        animate={{ width: `${((upgradeStage + 1) / 7) * 100}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* AI GENERATED STUDY LIBRARY */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                <h4 className="font-display text-sm font-black text-slate-800 dark:text-white flex items-center gap-1.5">
                  <BookMarked size={14} className="text-blue-600" />
                  Your Generated Study Library ({customTopics.length})
                </h4>
                {customTopics.length === 0 ? (
                  <p className="text-xs text-slate-400 italic text-center py-4">
                    No custom-generated topics in this deck yet. Fill the form above to build your first one!
                  </p>
                ) : (
                  <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                    {customTopics.map((ct) => (
                      <button
                        key={ct.id}
                        onClick={() => {
                          setSelectedGenTopicId(ct.id);
                          setGenActiveSectionTab('theory');
                          setGenMcqAnswers({});
                          setGenMcqSubmitted(false);
                          setGenFcIdx(0);
                          setGenFcIsFlipped(false);
                          addXp(10);
                          triggerNotification('Opening AI Study Guide 📖', ct.name);
                        }}
                        className={`w-full text-left p-3 rounded-xl border flex items-center justify-between transition-all duration-150 ${
                          selectedGenTopicId === ct.id
                            ? 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-900 text-blue-600 dark:text-blue-400 font-bold'
                            : 'bg-slate-50 dark:bg-slate-950 border-transparent hover:border-slate-250 dark:hover:border-slate-850 hover:bg-slate-100 dark:hover:bg-slate-900/60 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <div className="space-y-0.5 max-w-[85%]">
                          <h5 className="text-xs font-bold truncate">{ct.name}</h5>
                          <p className="text-[9px] text-slate-400 font-semibold uppercase tracking-wider font-mono">
                            {ct.difficulty} • {ct.timeRequiredMinutes} Mins • {activeCurriculum.subjects.find(s => s.id === ct.subjectId)?.code || 'Syllabus'}
                          </p>
                        </div>
                        <ChevronRight size={14} className="text-slate-400 shrink-0" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN: ACTIVE STUDY WORKSPACE (ONLY VISIBLE IF SELECTED) */}
            <div className="lg:col-span-7">
              {selectedGenTopicId && customTopics.find(t => t.id === selectedGenTopicId) ? (
                (() => {
                  const activeGenTopicObj = customTopics.find(t => t.id === selectedGenTopicId)!;
                  const lesson = activeGenTopicObj.originalLesson;

                  return (
                    <div className="space-y-6">
                      {/* Active Lesson Header Banner */}
                      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                        <div className="flex justify-between items-start gap-4">
                          <div className="space-y-1">
                            <div className="flex flex-wrap gap-1.5 items-center">
                              <span className="px-2 py-0.5 bg-yellow-500 text-slate-950 font-mono text-[9px] font-extrabold uppercase rounded">
                                {activeGenTopicObj.difficulty} Difficulty
                              </span>
                              <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-mono text-[9px] font-extrabold uppercase rounded">
                                {activeGenTopicObj.timeRequiredMinutes} Minutes Load
                              </span>
                            </div>
                            <h3 className="font-display text-xl font-black text-slate-800 dark:text-white leading-tight">
                              {activeGenTopicObj.name}
                            </h3>
                            <p className="text-[10px] text-slate-400 font-mono">
                              Mapped under: {activeCurriculum.subjects.find(s => s.id === activeGenTopicObj.subjectId)?.name}
                            </p>
                          </div>

                          {/* Quick Actions */}
                          <div className="flex gap-1.5">
                            <button
                              onClick={() => {
                                generateDmltPdf(activeGenTopicObj.name, lesson);
                                addXp(30);
                                triggerNotification('Syllabus PDF notes downloaded 📥', `Successfully exported study notes for "${activeGenTopicObj.name}". +30 XP`);
                              }}
                              className="p-2 bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/40 dark:hover:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-xl transition cursor-pointer shadow-xs border border-blue-100/40 dark:border-blue-900/30"
                              title="Download Textbook PDF"
                            >
                              <Download size={14} />
                            </button>

                            <button
                              onClick={() => {
                                addXp(25);
                                triggerNotification('Syllabus Printed 🖨️', 'Opening printer window...');
                                setTimeout(() => { window.print(); }, 400);
                              }}
                              className="p-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 hover:text-slate-800 dark:text-slate-300 rounded-xl transition cursor-pointer shadow-xs border border-slate-200/40 dark:border-slate-700/40"
                              title="Print Study Guide"
                            >
                              <Printer size={14} />
                            </button>
                          </div>
                        </div>

                        {/* Interactive Section Selector Tabs */}
                        <div className="flex bg-slate-150/65 dark:bg-slate-950 p-1 rounded-2xl text-[11px] font-black border border-slate-200/40 dark:border-slate-800 overflow-x-auto">
                          {(['theory', 'flashcards', 'checklist', 'mcq', 'subjective'] as const).map((tab) => (
                            <button
                              key={tab}
                              onClick={() => setGenActiveSectionTab(tab)}
                              className={`flex-1 py-2 px-3 rounded-xl transition-all duration-150 capitalize shrink-0 text-center cursor-pointer ${
                                genActiveSectionTab === tab
                                  ? 'bg-white dark:bg-slate-900 text-slate-800 dark:text-white shadow-xs'
                                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                              }`}
                            >
                              {tab === 'mcq' ? 'MCQs Practice' : tab}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* RENDERING DYNAMIC SECTION SUBTABS */}
                      {genActiveSectionTab === 'theory' && (
                        <div className="space-y-6 animate-fade-in printable-study-area">
                          
                          {/* 1. Introduction */}
                          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-3 shadow-xs">
                            <span className="text-[9px] font-mono text-blue-500 font-extrabold uppercase tracking-widest block">
                              Section 1 of 14 • Course introduction
                            </span>
                            <h4 className="font-display text-base font-black text-slate-800 dark:text-white">
                              Topic Introduction & Board Context
                            </h4>
                            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                              {lesson?.introduction || lesson?.topicOverview?.what || 'Introduction pending.'}
                            </p>
                          </div>

                          {/* 2. Learning Objectives */}
                          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-3 shadow-xs">
                            <span className="text-[9px] font-mono text-emerald-500 font-extrabold uppercase tracking-widest block">
                              Section 2 of 14 • Syllabus Objectives
                            </span>
                            <h4 className="font-display text-base font-black text-slate-800 dark:text-white flex items-center gap-1.5">
                              <CheckCircle2 size={16} className="text-emerald-500" />
                              Course Learning Outcomes
                            </h4>
                            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-350 font-medium">
                              {(lesson?.learningObjectives || lesson?.topicOverview?.learningObjectives || ['Master the physiological basics.', 'Review key manual protocols.']).map((obj: string, idx: number) => (
                                <li key={idx} className="flex gap-2">
                                  <span className="text-emerald-500 font-extrabold font-mono">{idx + 1}.</span>
                                  <span>{obj}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* 3. Beginner Friendly Explanation */}
                          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-3 shadow-xs">
                            <span className="text-[9px] font-mono text-purple-500 font-extrabold uppercase tracking-widest block">
                              Section 3 of 14 • Simple Core Explanation
                            </span>
                            <h4 className="font-display text-base font-black text-slate-800 dark:text-white">
                              Beginner-Friendly Concept Analogy
                            </h4>
                            <div className="p-4 bg-purple-50/30 dark:bg-purple-950/10 rounded-2xl border border-purple-100/40 dark:border-purple-900/30 text-xs italic text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                              "{lesson?.beginnerExplanation || lesson?.simpleExplanation || 'Explanation pending.'}"
                            </div>
                          </div>

                          {/* 4. Detailed Scientific Explanation */}
                          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-3 shadow-xs">
                            <span className="text-[9px] font-mono text-indigo-500 font-extrabold uppercase tracking-widest block">
                              Section 4 of 14 • Deep Clinical Scientific Explanation
                            </span>
                            <h4 className="font-display text-base font-black text-slate-800 dark:text-white">
                              Detailed Clinical Medical Rationale
                            </h4>
                            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap font-medium">
                              {lesson?.detailedExplanation || 'Detailed explanation pending.'}
                            </p>
                          </div>

                          {/* 5. Clinical Relevance */}
                          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-3 shadow-xs">
                            <span className="text-[9px] font-mono text-pink-500 font-extrabold uppercase tracking-widest block">
                              Section 5 of 14 • Patient Care Importance
                            </span>
                            <h4 className="font-display text-base font-black text-slate-800 dark:text-white flex items-center gap-1.5">
                              <HeartPulse size={16} className="text-pink-500" />
                              Clinical Diagnostic Significance
                            </h4>
                            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                              {lesson?.clinicalRelevance || lesson?.clinicalExample || 'Clinical relevance details pending.'}
                            </p>
                          </div>

                          {/* 6. Laboratory Application */}
                          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-xs">
                            <span className="text-[9px] font-mono text-blue-500 font-extrabold uppercase tracking-widest block">
                              Section 6 of 14 • Lab Application & Workflow
                            </span>
                            <h4 className="font-display text-base font-black text-slate-800 dark:text-white flex items-center gap-1.5">
                              <FlaskConical size={16} className="text-blue-500" />
                              Laboratory Protocol & Standard Operational Workflow
                            </h4>
                            {lesson?.laboratoryApplication ? (
                              <div className="space-y-3 text-xs">
                                <div className="space-y-1">
                                  <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
                                    Analytical Principle
                                  </span>
                                  <p className="text-slate-600 dark:text-slate-350 leading-relaxed font-medium">
                                    {lesson.laboratoryApplication.description || lesson.laboratoryExample}
                                  </p>
                                </div>
                                {lesson.laboratoryApplication.instruments && lesson.laboratoryApplication.instruments.length > 0 && (
                                  <div className="space-y-1">
                                    <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
                                      Required Equipment & Reagents
                                    </span>
                                    <div className="flex flex-wrap gap-1.5">
                                      {lesson.laboratoryApplication.instruments.map((ins: string, idx: number) => (
                                        <span key={idx} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-bold rounded-lg border border-slate-200/40 dark:border-slate-700/40">
                                          {ins}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                )}
                                {lesson.laboratoryApplication.workflow && lesson.laboratoryApplication.workflow.length > 0 && (
                                  <div className="space-y-1.5">
                                    <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
                                      Step-by-Step Practical Workflow
                                    </span>
                                    <div className="space-y-1">
                                      {lesson.laboratoryApplication.workflow.map((wf: string, idx: number) => (
                                        <div key={idx} className="flex gap-2.5 p-2 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-xl">
                                          <span className="font-mono font-black text-blue-500 text-xs shrink-0">{idx + 1}.</span>
                                          <p className="text-slate-600 dark:text-slate-300 leading-normal font-semibold text-[11px]">{wf}</p>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>
                            ) : (
                              <p className="text-xs text-slate-500">{lesson?.laboratoryExample || 'Lab protocol pending.'}</p>
                            )}
                          </div>

                          {/* 7. Key Terminology */}
                          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-xs">
                            <span className="text-[9px] font-mono text-cyan-500 font-extrabold uppercase tracking-widest block">
                              Section 7 of 14 • Dictionary of Terms
                            </span>
                            <h4 className="font-display text-base font-black text-slate-800 dark:text-white">
                              Key Laboratory Medical Terminology
                            </h4>
                            <div className="grid grid-cols-1 gap-3.5">
                              {(lesson?.keyTerms || lesson?.medicalTerminology || []).map((termObj: any, idx: number) => (
                                <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl space-y-1 text-xs">
                                  <div className="flex justify-between items-baseline">
                                    <span className="font-bold text-slate-800 dark:text-white text-xs">{termObj.term || termObj.concept}</span>
                                    {termObj.pronunciation && (
                                      <span className="text-[10px] text-slate-400 italic">Pronunciation: {termObj.pronunciation}</span>
                                    )}
                                  </div>
                                  <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed font-semibold">{termObj.definition || termObj.explanation}</p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* 8. High-Yield Takeaway Points */}
                          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-3 shadow-xs">
                            <span className="text-[9px] font-mono text-yellow-500 font-extrabold uppercase tracking-widest block">
                              Section 8 of 14 • board hot topics
                            </span>
                            <h4 className="font-display text-base font-black text-slate-800 dark:text-white flex items-center gap-1.5">
                              <Award size={16} className="text-yellow-500" />
                              High-Yield Takeaway Points (Exams Focus)
                            </h4>
                            <div className="space-y-2">
                              {(lesson?.importantPoints || ['Keep reagents safely refrigerated between 2-8°C at all times.', 'Inspect patient specimens for macroscopic indicators of microclots before parsing.']).map((pt: string, idx: number) => (
                                <div key={idx} className="flex gap-2.5 p-3 bg-amber-500/5 dark:bg-amber-500/10 border border-amber-500/20 rounded-2xl text-xs text-slate-700 dark:text-slate-350 font-semibold">
                                  <Sparkles size={14} className="text-yellow-500 shrink-0 mt-0.5" />
                                  <span>{pt}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* 9. Critical Pitfalls */}
                          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-3 shadow-xs">
                            <span className="text-[9px] font-mono text-red-500 font-extrabold uppercase tracking-widest block">
                              Section 9 of 14 • common mistakes
                            </span>
                            <h4 className="font-display text-base font-black text-slate-800 dark:text-white flex items-center gap-1.5">
                              <AlertCircle size={16} className="text-red-500" />
                              Critical Pitfalls & Common Mistakes
                            </h4>
                            <div className="space-y-3.5">
                              {(lesson?.commonMistakes || lesson?.commonErrors || []).map((err: any, idx: number) => (
                                <div key={idx} className="p-3.5 bg-red-500/5 dark:bg-red-500/10 border border-red-500/20 rounded-2xl space-y-1.5 text-xs">
                                  <span className="font-extrabold text-red-600 dark:text-red-400 block">❌ Pitfall: {err.mistake || err.error}</span>
                                  <p className="text-slate-500 dark:text-slate-400 font-semibold text-[11px] italic">🛡️ Prevention Tip: {err.tip || err.prevention}</p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* 10. Memory Mnemonics */}
                          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-3 shadow-xs">
                            <span className="text-[9px] font-mono text-pink-500 font-extrabold uppercase tracking-widest block">
                              Section 10 of 14 • mnemonics
                            </span>
                            <h4 className="font-display text-base font-black text-slate-800 dark:text-white flex items-center gap-1.5">
                              <Sparkles size={16} className="text-pink-500" />
                              Memory Mnemonics & Tricks
                            </h4>
                            <div className="space-y-3">
                              {(lesson?.memoryTricks || []).map((m: any, idx: number) => (
                                <div key={idx} className="p-4 bg-gradient-to-tr from-pink-500/5 to-indigo-500/5 border border-pink-500/20 dark:border-indigo-500/20 rounded-2xl space-y-1 text-xs">
                                  <span className="font-mono font-black text-pink-600 dark:text-pink-400 uppercase text-[10px] tracking-widest block">Mnemonic Blueprint</span>
                                  <h5 className="font-extrabold text-slate-800 dark:text-white text-sm">"{m.trick || m.concept}"</h5>
                                  <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-semibold text-[11px]">{m.explanation || m.mnemonic}</p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* 11. Quick Revision Summary Card */}
                          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-3 shadow-xs">
                            <span className="text-[9px] font-mono text-emerald-500 font-extrabold uppercase tracking-widest block">
                              Section 11 of 14 • revision summary
                            </span>
                            <h4 className="font-display text-base font-black text-slate-800 dark:text-white">
                              Quick Revision Summary Card
                            </h4>
                            <div className="p-5 bg-gradient-to-r from-emerald-600/5 to-teal-600/5 border border-emerald-500/20 rounded-2xl space-y-2 text-xs">
                              {lesson?.revisionCard ? (
                                <p className="text-slate-600 dark:text-slate-350 leading-relaxed font-semibold">{lesson.revisionCard}</p>
                              ) : (
                                (lesson?.quickRevision || []).map((rev: string, idx: number) => (
                                  <div key={idx} className="flex gap-2">
                                    <Check size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                                    <span className="text-slate-600 dark:text-slate-300 font-semibold">{rev}</span>
                                  </div>
                                ))
                              )}
                            </div>
                          </div>

                          {/* 12. Frequently Asked Questions */}
                          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-xs">
                            <span className="text-[9px] font-mono text-blue-500 font-extrabold uppercase tracking-widest block">
                              Section 12 of 14 • Student FAQs
                            </span>
                            <h4 className="font-display text-base font-black text-slate-800 dark:text-white">
                              Frequently Asked Questions (FAQ)
                            </h4>
                            <div className="space-y-3.5">
                              {(lesson?.faqs || lesson?.frequentlyAskedQuestions || []).map((faq: any, idx: number) => (
                                <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl space-y-1 text-xs">
                                  <h5 className="font-black text-slate-800 dark:text-white flex gap-1.5">
                                    <span className="text-blue-500 font-mono">Q:</span>
                                    <span>{faq.question}</span>
                                  </h5>
                                  <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-semibold pl-4">
                                    <span className="text-emerald-500 font-mono font-bold">A: </span>
                                    {faq.answer}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* 13. Practical Connections */}
                          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-3 shadow-xs">
                            <span className="text-[9px] font-mono text-indigo-500 font-extrabold uppercase tracking-widest block">
                              Section 13 of 14 • log book & Viva queries
                            </span>
                            <h4 className="font-display text-base font-black text-slate-800 dark:text-white">
                              Practical Connections & Viva Prep
                            </h4>
                            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                              {lesson?.practicalConnection || 'Practical log connection notes pending.'}
                            </p>
                          </div>

                          {/* 14. References */}
                          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-3 shadow-xs">
                            <span className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-widest block">
                              Section 14 of 14 • textbooks
                            </span>
                            <h4 className="font-display text-base font-black text-slate-800 dark:text-white">
                              Recommended Textbooks & References
                            </h4>
                            <div className="space-y-1.5">
                              {(lesson?.references || []).map((ref: string, idx: number) => (
                                <div key={idx} className="flex gap-2 text-xs text-slate-500 dark:text-slate-450 font-semibold">
                                  <span>📚</span>
                                  <span>{ref}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* RENDERING FLASHCARDS SUBTAB */}
                      {genActiveSectionTab === 'flashcards' && (
                        <div className="max-w-md mx-auto space-y-6 animate-fade-in">
                          <div className="space-y-1.5 text-center">
                            <h4 className="font-display text-lg font-bold text-slate-800 dark:text-white">Revision Flashcards Deck</h4>
                            <p className="text-[10px] text-slate-400">Click to flip the card and reveal the answer. Mark Easy or Hard to review.</p>
                          </div>

                          {lesson?.learningTools?.flashcards && lesson.learningTools.flashcards.length > 0 ? (
                            <div className="perspective-[1000px] w-full">
                              <motion.div
                                onClick={() => setGenFcIsFlipped(!genFcIsFlipped)}
                                animate={{ rotateY: genFcIsFlipped ? 180 : 0 }}
                                transition={{ duration: 0.35 }}
                                className="relative w-full h-60 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-md cursor-pointer preserve-3d"
                              >
                                {/* Front */}
                                <div className={`absolute inset-0 p-6 flex flex-col justify-between backface-hidden ${genFcIsFlipped ? 'pointer-events-none opacity-0' : ''}`}>
                                  <span className="text-[9px] font-mono text-slate-400 font-extrabold uppercase">Syllabus Flashcard • Card {genFcIdx + 1} of {lesson.learningTools.flashcards.length}</span>
                                  <h5 className="font-display text-sm font-extrabold text-slate-800 dark:text-white text-center px-4 leading-relaxed">
                                    {lesson.learningTools.flashcards[genFcIdx]?.front}
                                  </h5>
                                  <span className="text-[9px] font-bold text-blue-500 text-center animate-pulse">CLICK CARD TO REVEAL ANSWER</span>
                                </div>

                                {/* Back */}
                                <div
                                  style={{ transform: 'rotateY(180deg)' }}
                                  className={`absolute inset-0 p-6 flex flex-col justify-between bg-slate-900 text-white rounded-3xl backface-hidden ${!genFcIsFlipped ? 'pointer-events-none opacity-0' : ''}`}
                                >
                                  <span className="text-[9px] font-mono text-emerald-400 font-extrabold uppercase">Answer Key</span>
                                  <p className="text-xs font-semibold text-center text-slate-200 px-4 leading-relaxed font-medium">
                                    {lesson.learningTools.flashcards[genFcIdx]?.back}
                                  </p>
                                  <div className="flex justify-center gap-2">
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setGenFcIsFlipped(false);
                                        addXp(30);
                                        triggerNotification('Leitner Synced 🧠', 'Card marked: Hard. Mapped for repeat review.');
                                        setTimeout(() => {
                                          setGenFcIdx((prev) => (prev + 1) % lesson.learningTools.flashcards.length);
                                        }, 150);
                                      }}
                                      className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-[9px] font-bold rounded-lg transition"
                                    >
                                      Mark Hard
                                    </button>
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setGenFcIsFlipped(false);
                                        addXp(40);
                                        triggerNotification('Leitner Synced 🧠', 'Card marked: Easy. Mastered node! +40 XP');
                                        setTimeout(() => {
                                          setGenFcIdx((prev) => (prev + 1) % lesson.learningTools.flashcards.length);
                                        }, 150);
                                      }}
                                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[9px] font-bold rounded-lg transition"
                                    >
                                      Mark Easy
                                    </button>
                                  </div>
                                </div>
                              </motion.div>
                            </div>
                          ) : (
                            <p className="text-xs text-slate-400 italic text-center py-6">No flashcards compiled in this topic deck.</p>
                          )}
                        </div>
                      )}

                      {/* RENDERING REVISION CHECKLIST SUBTAB */}
                      {genActiveSectionTab === 'checklist' && (
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm animate-fade-in">
                          <div className="space-y-1">
                            <h4 className="font-display text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider">Active Revision Milestones</h4>
                            <p className="text-[10px] text-slate-400">Checkbox progress is synchronized to browser local storage. Cleared parameters are logged for board compliance reports.</p>
                          </div>

                          <div className="space-y-2">
                            {(lesson?.learningTools?.revisionChecklist || [
                              { task: 'Study beginner concept overview analogy.' },
                              { task: 'Analyze the step-by-step wet lab protocol steps.' },
                              { task: 'Recall board takeaway high-yield exam specs.' },
                              { task: 'Master the 5 multiple-choice practice quiz options.' }
                            ]).map((taskObj: any, index: number) => {
                              const taskId = `gen_task_${activeGenTopicObj.id}_${index}`;
                              const isChecked = !!checkedRevisionTasks[taskId];
                              return (
                                <label
                                  key={index}
                                  className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-xl cursor-pointer hover:bg-indigo-50/20 dark:hover:bg-indigo-950/20 transition-all duration-150 select-none"
                                >
                                  <input
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={() => {
                                      const updated = {
                                        ...checkedRevisionTasks,
                                        [taskId]: !isChecked
                                      };
                                      setCheckedRevisionTasks(updated);
                                      localStorage.setItem(`topic_revision_tasks_${activeGenTopicObj.id}`, JSON.stringify(updated));
                                      if (!isChecked) {
                                        addXp(15);
                                        triggerNotification('Milestone Achieved! ✅', 'Revision checkbox checked. +15 XP');
                                      }
                                    }}
                                    className="mt-0.5 w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500 cursor-pointer shrink-0"
                                  />
                                  <span className={`text-xs font-semibold ${isChecked ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-700 dark:text-slate-200'}`}>
                                    {taskObj.task}
                                  </span>
                                </label>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* RENDERING PRACTICE MCQS SUBTAB */}
                      {genActiveSectionTab === 'mcq' && (
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-6 shadow-sm animate-fade-in">
                          <div className="space-y-1">
                            <h4 className="font-display text-base font-black text-slate-800 dark:text-white uppercase tracking-wider">
                              Interactive Multiple-Choice Self-Assessment
                            </h4>
                            <p className="text-[10px] text-slate-400 leading-normal">
                              Fully structured with board-level options. Includes high-fidelity choice-level feedback detailing why options are incorrect.
                            </p>
                          </div>

                          {lesson?.selfAssessment?.mcqs && lesson.selfAssessment.mcqs.length > 0 ? (
                            <div className="space-y-6">
                              {lesson.selfAssessment.mcqs.map((mcq: any, qIdx: number) => {
                                const selectedOptIdx = genMcqAnswers[qIdx];
                                const isCorrect = selectedOptIdx === mcq.correctAnswerIndex;

                                return (
                                  <div key={qIdx} className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-2xl space-y-3">
                                    <h5 className="font-display text-xs font-black text-slate-800 dark:text-white">
                                      {qIdx + 1}. {mcq.question}
                                    </h5>

                                    <div className="grid grid-cols-1 gap-2">
                                      {mcq.options.map((opt: string, optIdx: number) => {
                                        const isSelected = selectedOptIdx === optIdx;
                                        let btnStyle = 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300';
                                        
                                        if (genMcqSubmitted) {
                                          if (optIdx === mcq.correctAnswerIndex) {
                                            btnStyle = 'bg-emerald-500/10 border-emerald-500 text-emerald-600 dark:text-emerald-400 font-bold';
                                          } else if (isSelected) {
                                            btnStyle = 'bg-red-500/10 border-red-500 text-red-600 dark:text-red-400 font-bold';
                                          }
                                        } else if (isSelected) {
                                          btnStyle = 'bg-blue-600 text-white border-transparent font-bold shadow-xs';
                                        }

                                        return (
                                          <button
                                            key={optIdx}
                                            disabled={genMcqSubmitted}
                                            onClick={() => {
                                              setGenMcqAnswers({
                                                ...genMcqAnswers,
                                                [qIdx]: optIdx
                                              });
                                            }}
                                            className={`w-full text-left p-2.5 rounded-xl border text-xs transition cursor-pointer font-semibold ${btnStyle}`}
                                          >
                                            {String.fromCharCode(65 + optIdx)}. {opt}
                                          </button>
                                        );
                                      })}
                                    </div>

                                    {genMcqSubmitted && (
                                      <div className={`p-3 rounded-xl border text-[11px] font-semibold leading-relaxed ${
                                        isCorrect
                                          ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-700 dark:text-emerald-400'
                                          : 'bg-red-500/5 border-red-500/20 text-red-700 dark:text-red-400'
                                      }`}>
                                        <div className="font-black mb-1 flex items-center gap-1.5 font-sans">
                                          <span>{isCorrect ? '✓ Correct Answer' : '✗ Incorrect choice selected'}</span>
                                        </div>
                                        <p>{mcq.explanations ? mcq.explanations[selectedOptIdx ?? 0] || mcq.explanation : mcq.explanation || 'Detailed clinical explanation matching standard laboratory standards.'}</p>
                                      </div>
                                    )}
                                  </div>
                                );
                              })}

                              {!genMcqSubmitted ? (
                                <button
                                  onClick={() => {
                                    if (Object.keys(genMcqAnswers).length < lesson.selfAssessment.mcqs.length) {
                                      triggerNotification('Validation Error ⚠️', 'Please answer all 5 MCQ questions prior to submission.');
                                      return;
                                    }
                                    setGenMcqSubmitted(true);
                                    let score = 0;
                                    lesson.selfAssessment.mcqs.forEach((m: any, idx: number) => {
                                      if (genMcqAnswers[idx] === m.correctAnswerIndex) score++;
                                    });
                                    addXp(50 + score * 10);
                                    triggerNotification('Practice Quiz submitted! 🏁', `You scored ${score}/5. Excellent study effort. +${50 + score * 10} XP`);
                                  }}
                                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-md transition cursor-pointer"
                                >
                                  Submit Quiz Solutions
                                </button>
                              ) : (
                                <button
                                  onClick={() => {
                                    setGenMcqAnswers({});
                                    setGenMcqSubmitted(false);
                                  }}
                                  className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-xl text-xs transition cursor-pointer"
                                >
                                  Retake Practice Quiz
                                </button>
                              )}
                            </div>
                          ) : (
                            <p className="text-xs text-slate-400 italic text-center py-6">No self-assessment MCQs available for this topic.</p>
                          )}
                        </div>
                      )}

                      {/* RENDERING SUBJECTIVE PRACTICE SUBTAB */}
                      {genActiveSectionTab === 'subjective' && (
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm animate-fade-in">
                          <div className="space-y-1">
                            <h4 className="font-display text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider">Board Subjective Writing Exercises</h4>
                            <p className="text-[10px] text-slate-400">Read and prepare sample written textbook definitions. Practice sketching corresponding diagrams for board theory credentials.</p>
                          </div>

                          <div className="space-y-4">
                            {lesson?.selfAssessment?.shortAnswer && lesson.selfAssessment.shortAnswer.length > 0 ? (
                              lesson.selfAssessment.shortAnswer.map((sa: any, idx: number) => (
                                <div key={idx} className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-2xl space-y-2 text-xs">
                                  <span className="font-mono font-black text-pink-600 dark:text-pink-400 uppercase text-[9px] tracking-widest">Question {idx + 1} • Short Answer Focus</span>
                                  <h5 className="font-black text-slate-800 dark:text-white">"{sa.question}"</h5>
                                  <div className="p-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl space-y-1">
                                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">Reference Sample Answer</span>
                                    <p className="text-slate-500 dark:text-slate-400 font-semibold leading-relaxed text-[11px] whitespace-pre-wrap">{sa.sampleAnswer}</p>
                                  </div>
                                </div>
                              ))
                            ) : null}

                            {lesson?.selfAssessment?.longAnswer ? (
                              <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-2xl space-y-2 text-xs">
                                <span className="font-mono font-black text-blue-600 dark:text-blue-400 uppercase text-[9px] tracking-widest">Long Essay Question • High-Weightage</span>
                                <h5 className="font-black text-slate-800 dark:text-white">"{lesson.selfAssessment.longAnswer.question}"</h5>
                                <div className="p-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl space-y-1">
                                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">Reference Sample Essay</span>
                                  <p className="text-slate-500 dark:text-slate-400 font-semibold leading-relaxed text-[11px] whitespace-pre-wrap">{lesson.selfAssessment.longAnswer.sampleAnswer}</p>
                                </div>
                              </div>
                            ) : null}
                          </div>
                        </div>
                      )}

                    </div>
                  );
                })()
              ) : (
                <div className="bg-slate-50 dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl p-8 text-center text-xs text-slate-400 space-y-3 h-[480px] flex flex-col justify-center items-center">
                  <Sparkles size={32} className="text-slate-300 dark:text-slate-700 animate-pulse" />
                  <div className="space-y-1 max-w-xs mx-auto">
                    <p className="font-bold text-slate-700 dark:text-slate-300">No Custom Topic Inspected</p>
                    <p className="leading-relaxed">Select an AI-generated topic from your study library on the left, or build a new clinical lesson using the syllabus builder form.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {!isContentGeneratorViewActive && subjectsToDisplay.length > 0 && (
        <div className="space-y-8">
          
          {/* ============================================== */}
          {/* A. SEARCH BAR & GLOBAL ACADEMIC PROGRESS CARD */}
          {/* ============================================== */}
          {!selectedSubjectId && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Comprehensive Academic Search Panel */}
              <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold flex items-center gap-1">
                  <Search size={12} />
                  Academic Quick Search
                </span>
                
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search by subject, chapter, topic, practical aim, or govt exam tags..."
                    value={academicSearchQuery}
                    onChange={(e) => setAcademicSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 dark:bg-slate-800 dark:border-slate-700 rounded-xl text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                  <Search size={14} className="absolute left-3.5 top-3.5 text-slate-400" />
                </div>

                {/* Filter tags matching "Allow searching by Year, Subject, Chapter, Topic, Keyword, Practical, Govt" */}
                <div className="flex flex-wrap gap-1.5">
                  {(['all', 'subject', 'chapter', 'topic', 'practical', 'govt'] as const).map(type => (
                    <button
                      key={type}
                      onClick={() => setSearchFilterType(type)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition ${
                        searchFilterType === type
                          ? 'bg-blue-600 text-white border-transparent'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-500 hover:text-slate-700 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {type === 'all' && 'All Types'}
                      {type === 'subject' && 'Subjects Only'}
                      {type === 'chapter' && 'Chapters Only'}
                      {type === 'topic' && 'Topics Only'}
                      {type === 'practical' && 'Practicals Only'}
                      {type === 'govt' && 'Govt Exam Relevance'}
                    </button>
                  ))}
                </div>

                {/* Display Instant Search results matching checklist */}
                {academicSearchQuery.trim() && (
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 max-h-60 overflow-y-auto space-y-2">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2">
                      Results Found ({searchResults.length})
                    </p>
                    {searchResults.length === 0 ? (
                      <p className="text-xs text-slate-400 italic text-center py-4">No matching curriculum indexes found.</p>
                    ) : (
                      searchResults.map((res, idx) => (
                        <div
                          key={idx}
                          onClick={() => {
                            setSelectedSubjectId(res.subjectId);
                            if (res.chapterId) setSelectedChapterId(res.chapterId);
                            if (res.itemId) {
                              if (res.type === 'topic') setSelectedTopicId(res.itemId);
                              if (res.type === 'practical') setSelectedPracticalId(res.itemId);
                            }
                            setAcademicSearchQuery('');
                            triggerNotification('Opening Search result ⚡', res.title);
                          }}
                          className="p-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/60 rounded-xl cursor-pointer border border-transparent hover:border-slate-100 dark:hover:border-slate-700/40 flex items-center justify-between transition"
                        >
                          <div className="space-y-0.5">
                            <span className="text-[9px] uppercase font-mono font-extrabold px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded">
                              {res.type}
                            </span>
                            <h5 className="text-xs font-bold text-slate-700 dark:text-slate-200 mt-1">{res.title}</h5>
                            <p className="text-[10px] text-slate-400">{res.subtitle}</p>
                          </div>
                          <ChevronRight size={14} className="text-slate-300" />
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>

              {/* Robust Academic Progress Tracker matching: "Track Topics, Chapters, Subjects completed, Study hours, Revision count, Test scores, Mock test performance" */}
              <div className="lg:col-span-5 bg-gradient-to-tr from-slate-900 to-slate-800 dark:from-slate-950 dark:to-slate-900 border border-slate-800 rounded-3xl p-6 text-white space-y-5 shadow-xl">
                <div>
                  <span className="text-[9px] font-mono tracking-widest uppercase text-blue-400 font-bold block">
                    Academic Metrics Dashboard
                  </span>
                  <h3 className="font-display text-lg font-bold">Curriculum Roadmap Progress</h3>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-3 space-y-1">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Subjects Synced</span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-lg font-bold font-mono text-blue-400">
                        {subjectsToDisplay.filter(s => s.completedChapters === s.totalChapters && s.totalChapters > 0).length}
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium">/ {subjectsToDisplay.length} completed</span>
                    </div>
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded-2xl p-3 space-y-1">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Units Mastered</span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-lg font-bold font-mono text-emerald-400">{completedChaptersCount}</span>
                      <span className="text-[10px] text-slate-400 font-medium">/ {totalChaptersCount} units</span>
                    </div>
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded-2xl p-3 space-y-1">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Topics Completed</span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-lg font-bold font-mono text-pink-400">{completedTopicsCount}</span>
                      <span className="text-[10px] text-slate-400 font-medium">/ {totalTopicsCount} topics</span>
                    </div>
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded-2xl p-3 space-y-1">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Active Study Time</span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-lg font-bold font-mono text-amber-400">24.5</span>
                      <span className="text-[10px] text-slate-400 font-medium">total hours</span>
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-semibold text-slate-300">
                    <span>Syllabus Completion</span>
                    <span>{Math.round((completedChaptersCount / (totalChaptersCount || 1)) * 100)}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full transition-all duration-500"
                      style={{ width: `${(completedChaptersCount / (totalChaptersCount || 1)) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* ============================================== */}
          {/* B. GENERAL SUBJECT DIRECTORY LISTING */}
          {/* ============================================== */}
          {!selectedSubjectId && (
            <div className="space-y-4">
              
              {/* Year Navigation Segment Tab */}
              <div className="flex justify-between items-center">
                <div className="flex bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 rounded-2xl shadow-sm text-xs font-bold">
                  <button
                    onClick={() => setActiveYearTab(1)}
                    className={`px-4 py-2 rounded-xl transition flex items-center gap-1.5 ${
                      activeYearTab === 1
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                        : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    <BookOpen size={13} />
                    First Year DMLT
                  </button>
                  <button
                    onClick={() => setActiveYearTab(2)}
                    className={`px-4 py-2 rounded-xl transition flex items-center gap-1.5 ${
                      activeYearTab === 2
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                        : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    <Layers size={13} />
                    Second Year DMLT
                  </button>
                </div>
                
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-xl">
                  {subjectsToDisplay.length} Academic Subjects Loaded
                </span>
              </div>

              {/* Subjects Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {subjectsToDisplay.map((subject) => {
                  const subjectTheme = getThemeColorClass(subject.colorTheme);
                  return (
                    <motion.div
                      key={subject.id}
                      whileHover={{ y: -3 }}
                      onClick={() => {
                        setSelectedSubjectId(subject.id);
                        triggerNotification('Opening Syllabus 📂', subject.name);
                      }}
                      className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-900 transition-all cursor-pointer flex flex-col justify-between space-y-6 shadow-sm"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-3.5">
                          <div className={`p-3.5 rounded-2xl border ${subjectTheme.split(' ')[1]}`}>
                            {getSubjectIcon(subject.iconName)}
                          </div>
                          <div>
                            <span className="text-[10px] font-mono font-extrabold text-blue-500 uppercase tracking-wider block">
                              {subject.code}
                            </span>
                            <h4 className="font-display text-base font-extrabold text-slate-800 dark:text-white leading-tight">
                              {subject.name}
                            </h4>
                          </div>
                        </div>
                        <span className="text-[9px] font-bold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 border border-slate-200/40 dark:border-slate-700/40">
                          Year {subject.year}
                        </span>
                      </div>

                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                        {subject.description}
                      </p>

                      <div className="pt-4 border-t border-slate-100 dark:border-slate-800/60 flex justify-between items-center text-[11px] text-slate-400 font-bold">
                        <span className="flex items-center gap-1">
                          <BookMarked size={12} className="text-slate-400" />
                          {subject.totalChapters} academic units
                        </span>
                        <span className="text-blue-500 flex items-center gap-1">
                          Access Syllabus <ArrowRight size={12} />
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ============================================== */}
          {/* C. SUBJECT PAGE LEVEL DETAILS (Modular Card layout) */}
          {/* ============================================== */}
          {selectedSubjectId && activeSubject && !selectedChapterId && (
            <div className="space-y-6">
              
              {/* Back to subjects button */}
              <button
                onClick={() => setSelectedSubjectId(null)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white transition"
              >
                <RotateCcw size={13} />
                Back to Year Curriculum
              </button>

              <div className="p-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl text-white space-y-4 shadow-xl shadow-blue-500/10">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono font-bold px-3 py-1 bg-white/20 rounded-full">
                    {activeSubject.code} • Year {activeSubject.year} Course
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-yellow-500 text-slate-950 rounded-full">
                      {activeSubject.difficultyLevel} Difficulty
                    </span>
                  </div>
                </div>
                <h3 className="font-display text-2xl font-black tracking-tight">{activeSubject.name}</h3>
                <p className="text-xs text-blue-100 leading-relaxed max-w-3xl">{activeSubject.overview}</p>

                {/* Simulated action row as requested on Subject Page */}
                <div className="pt-4 flex flex-wrap gap-2 text-xs font-bold">
                  <button
                    onClick={() => {
                      if (activeSubject.chapters.length > 0) {
                        setSelectedChapterId(activeSubject.chapters[0].id);
                        triggerNotification('Launching Curriculum 📚', `Opened Chapter 1: ${activeSubject.chapters[0].name}`);
                      }
                    }}
                    className="px-4 py-2.5 bg-white text-blue-600 rounded-xl hover:bg-blue-50 transition shadow-sm"
                  >
                    Continue Learning
                  </button>
                  <button
                    onClick={() => triggerNotification('PDF Notes compilation started 📥', `Downloading syllabus summary for ${activeSubject.name}`)}
                    className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl transition border border-white/25"
                  >
                    Download Notes
                  </button>
                  <button
                    onClick={() => {
                      setCurrentPage('mcq_practice');
                      triggerNotification('Practice Active 🎯', 'Switched to MCQ Portal.');
                    }}
                    className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl transition border border-white/25"
                  >
                    Practice Questions
                  </button>
                  <button
                    onClick={() => {
                      setCurrentPage('chapter_tests');
                      triggerNotification('Chapter Test Center', 'Opening test modules.');
                    }}
                    className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl transition border border-white/25"
                  >
                    Take Test
                  </button>
                </div>
              </div>

              {/* Grid with metadata elements */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Learning objectives panel */}
                <div className="md:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
                  <h4 className="font-display text-sm font-extrabold flex items-center gap-1.5">
                    <CheckCircle2 size={15} className="text-emerald-500" />
                    Course Learning Objectives
                  </h4>
                  <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
                    {activeSubject.learningObjectives.map((obj, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-emerald-500 font-extrabold font-mono">{i + 1}.</span>
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Practical significance card */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
                  <h4 className="font-display text-sm font-extrabold flex items-center gap-1.5">
                    <FlaskConical size={15} className="text-blue-500" />
                    Laboratory Application
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {activeSubject.laboratoryImportance}
                  </p>
                </div>

                {/* Career relevance card */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
                  <h4 className="font-display text-sm font-extrabold flex items-center gap-1.5">
                    <TrendingUp size={15} className="text-pink-500" />
                    Career & Recruitment Scope
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {activeSubject.careerRelevance}
                  </p>
                </div>

                {/* Government test weightage */}
                <div className="md:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm flex flex-col justify-between">
                  <div className="space-y-2">
                    <h4 className="font-display text-sm font-extrabold flex items-center gap-1.5">
                      <Award size={15} className="text-yellow-500" />
                      Government Exam Representation
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {activeSubject.govtExamImportance}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400 font-bold">
                    <span>Estimated total study: {activeSubject.estimatedStudyTimeHours} Hours</span>
                    <span className="text-yellow-500">Board Priority: High</span>
                  </div>
                </div>
              </div>

              {/* Subject search topics specifically inside subject */}
              <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-3xl space-y-3">
                <span className="text-[9px] uppercase font-mono font-bold tracking-widest text-slate-400">Search Units within Subject</span>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Filter chapters or topics here..."
                    value={academicSearchQuery}
                    onChange={(e) => setAcademicSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-700 rounded-xl text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                  <Search size={13} className="absolute left-3 top-3 text-slate-400" />
                </div>
              </div>

              {/* Chapters Syllabus unit listing */}
              <div className="space-y-3">
                <h4 className="font-display text-sm font-extrabold tracking-tight">Syllabus Chapters & Units</h4>
                <div className="space-y-3">
                  {activeSubject.chapters.map((ch) => {
                    const isChCompleted = completedChapterIds.includes(ch.id);
                    return (
                      <div
                        key={ch.id}
                        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 hover:border-blue-300 dark:hover:border-blue-900 transition flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm"
                      >
                        <div className="flex items-start gap-3.5">
                          <button
                            onClick={() => toggleChapterCompletedV2(ch.id, ch.name)}
                            className={`p-2 rounded-xl border transition ${
                              isChCompleted
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-500 dark:bg-emerald-950/20 dark:border-emerald-900'
                                : 'bg-slate-50 border-slate-200 text-slate-400 dark:bg-slate-800 dark:border-slate-700'
                            }`}
                          >
                            <CheckCircle2 size={16} className={isChCompleted ? 'fill-emerald-500 text-white dark:text-emerald-950' : ''} />
                          </button>

                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-mono font-black text-blue-500 uppercase">
                                Unit {ch.order}
                              </span>
                              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">
                                {ch.difficulty}
                              </span>
                            </div>
                            <h5 className="text-sm font-extrabold text-slate-800 dark:text-white">{ch.name}</h5>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{ch.description}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 self-stretch md:self-auto justify-between md:justify-start">
                          <button
                            onClick={() => toggleChapterBookmark(ch.id)}
                            className={`p-2.5 rounded-xl border transition ${
                              bookmarkedChapterIds.includes(ch.id)
                                ? 'bg-amber-50 border-amber-200 text-amber-500'
                                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-400 dark:bg-slate-800 dark:border-slate-700'
                            }`}
                          >
                            <Bookmark size={13} className={bookmarkedChapterIds.includes(ch.id) ? 'fill-amber-500' : ''} />
                          </button>
                          
                          <button
                            onClick={() => {
                              setSelectedChapterId(ch.id);
                              triggerNotification('Opened Chapter Workspace', ch.name);
                            }}
                            className="px-4 py-2 bg-blue-50 hover:bg-blue-100 dark:bg-blue-950 dark:hover:bg-blue-900/60 text-blue-600 dark:text-blue-400 text-xs font-bold rounded-xl transition flex items-center gap-1"
                          >
                            Study Unit
                            <ChevronRight size={13} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

          {/* ============================================== */}
          {/* D. CHAPTER PAGE LEVEL DETAILS (Comprehensive Modular Panels) */}
          {/* ============================================== */}
          {selectedSubjectId && activeSubject && selectedChapterId && activeChapter && !selectedTopicId && !selectedPracticalId && (
            <div className="space-y-6">
              
              {/* Back to Subject Details */}
              <button
                onClick={() => setSelectedChapterId(null)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white transition"
              >
                <RotateCcw size={13} />
                Back to {activeSubject.name} Directory
              </button>

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
                <div className="flex justify-between items-start flex-wrap gap-2">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono font-bold text-blue-500 tracking-wider block">
                      {activeSubject.code} • UNIT {activeChapter.order} WORKSPACE
                    </span>
                    <h3 className="font-display text-xl font-bold text-slate-800 dark:text-white">
                      {activeChapter.name}
                    </h3>
                  </div>

                  {/* Highlight, offline reading, download buttons as requested */}
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={toggleHighlight}
                      className={`p-2 rounded-xl border text-xs font-bold transition flex items-center gap-1 ${
                        highlightedTextActive ? 'bg-yellow-500/10 border-yellow-500 text-yellow-600' : 'bg-slate-50 border-slate-200 text-slate-500 dark:bg-slate-800 dark:border-slate-700'
                      }`}
                      title="Simulate active highlighting of terms"
                    >
                      <Sparkles size={13} />
                      Highlight
                    </button>
                    <button
                      onClick={toggleOfflineReading}
                      className={`p-2 rounded-xl border text-xs font-bold transition flex items-center gap-1 ${
                        offlineReadingActive ? 'bg-emerald-500/10 border-emerald-500 text-emerald-600' : 'bg-slate-50 border-slate-200 text-slate-500 dark:bg-slate-800 dark:border-slate-700'
                      }`}
                      title="Toggle offline library sync"
                    >
                      <Compass size={13} />
                      Offline Mode
                    </button>
                    <button
                      onClick={() => {
                        addXp(15);
                        triggerNotification('Print Layout 🖨️', `Opening print preview. Choose "Save as PDF" to download.`);
                        setTimeout(() => { window.print(); }, 400);
                      }}
                      className="p-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-800 rounded-xl dark:bg-slate-800 dark:hover:bg-slate-700 dark:border-slate-700 dark:text-slate-300 transition cursor-pointer"
                      title="Print Notes"
                    >
                      <Printer size={13} />
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {activeChapter.description}
                </p>

                {/* Sub-tabs for detailed chapter elements */}
                <div className="flex border-b border-slate-100 dark:border-slate-800 pt-2 overflow-x-auto text-xs font-bold whitespace-nowrap">
                  {(['theory', 'application', 'revision', 'assessments'] as const).map(tab => (
                    <button
                      key={tab}
                      onClick={() => setChapterActiveTab(tab)}
                      className={`px-4 py-2 border-b-2 transition ${
                        chapterActiveTab === tab
                          ? 'border-blue-600 text-blue-600'
                          : 'border-transparent text-slate-400 hover:text-slate-600'
                      }`}
                    >
                      {tab === 'theory' && '1. Overview & Theory'}
                      {tab === 'application' && '2. Clinical & Lab Applications'}
                      {tab === 'revision' && '3. Revision Notes & Memory Tricks'}
                      {tab === 'assessments' && '4. Assessments & Board PYQs'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic rendering based on active unit sub-tab */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={chapterActiveTab}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="space-y-6"
                >
                  
                  {/* TAB 1: OVERVIEW & THEORY */}
                  {chapterActiveTab === 'theory' && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        
                        {/* Theory Module Placeholder */}
                        <div className="md:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
                          <h4 className="font-display text-sm font-extrabold flex items-center gap-1.5">
                            <BookOpen size={14} className="text-blue-500" />
                            Introduction & Core Syllabus
                          </h4>
                          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                            {activeChapter.introduction}
                          </p>
                          <div className={`p-4 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 ${highlightedTextActive ? 'bg-yellow-500/10 border-yellow-300' : ''}`}>
                            <span className="text-[10px] font-mono text-slate-400 uppercase font-black block">Theory Module Placeholder</span>
                            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                              {activeChapter.theoryPlaceholder}
                            </p>
                          </div>
                        </div>

                        {/* Learning outcomes Checklist */}
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
                          <h4 className="font-display text-sm font-extrabold flex items-center gap-1.5">
                            <CheckCircle2 size={14} className="text-emerald-500" />
                            Unit Outcomes
                          </h4>
                          <ul className="space-y-2 text-xs text-slate-500">
                            {activeChapter.learningOutcomes.map((out, i) => (
                              <li key={i} className="flex gap-2">
                                <span className="text-emerald-500 font-bold">•</span>
                                <span>{out}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Visual Diagram Playgrounds requested */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-3 shadow-sm text-center">
                          <span className="text-[9px] uppercase font-mono tracking-wider font-extrabold text-blue-500">Flowchart Placeholder</span>
                          <div className="h-32 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 flex items-center justify-center text-xs text-slate-400 italic">
                            {activeChapter.flowchartsPlaceholder}
                          </div>
                        </div>
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-3 shadow-sm text-center">
                          <span className="text-[9px] uppercase font-mono tracking-wider font-extrabold text-blue-500">Normal Values Tables</span>
                          <div className="h-32 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 flex items-center justify-center text-xs text-slate-400 italic">
                            {activeChapter.tablesPlaceholder}
                          </div>
                        </div>
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-3 shadow-sm text-center">
                          <span className="text-[9px] uppercase font-mono tracking-wider font-extrabold text-blue-500">Diagram Placeholder</span>
                          <div className="h-32 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 flex items-center justify-center text-xs text-slate-400 italic">
                            {activeChapter.diagramsPlaceholder}
                          </div>
                        </div>
                      </div>

                      {/* Terminology dictionary in Theory Tab */}
                      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
                        <h4 className="font-display text-sm font-extrabold flex items-center gap-1.5">
                          <Dna size={14} className="text-purple-500" />
                          Medical Terminology Dictionary
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {activeChapter.medicalTerminology.map((term, i) => (
                            <div key={i} className="p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 space-y-1">
                              <span className="font-bold text-xs text-slate-800 dark:text-white">{term.term}</span>
                              <p className="text-[11px] text-slate-500 dark:text-slate-400">{term.definition}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 2: APPLICATIONS */}
                  {chapterActiveTab === 'application' && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
                          <h4 className="font-display text-sm font-extrabold flex items-center gap-1.5">
                            <FlaskConical size={14} className="text-blue-500" />
                            Laboratory Application Protocols
                          </h4>
                          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                            {activeChapter.laboratoryApplication}
                          </p>
                        </div>

                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
                          <h4 className="font-display text-sm font-extrabold flex items-center gap-1.5">
                            <HeartPulse size={14} className="text-red-500" />
                            Clinical Importance
                          </h4>
                          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                            {activeChapter.clinicalImportance}
                          </p>
                        </div>
                      </div>

                      {/* Practical relation card matching checklist */}
                      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-800/40 dark:to-indigo-950/20 rounded-3xl p-6 border border-blue-100 dark:border-blue-900/40 space-y-3">
                        <h4 className="font-display text-sm font-extrabold flex items-center gap-1.5">
                          <Compass size={14} className="text-indigo-600 dark:text-indigo-400" />
                          Practical Laboratory Relation
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {activeChapter.practicalRelation}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* TAB 3: REVISIONS */}
                  {chapterActiveTab === 'revision' && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        
                        {/* Revision notes */}
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
                          <h4 className="font-display text-sm font-extrabold flex items-center gap-1.5">
                            <FileText size={14} className="text-yellow-500" />
                            Revision Notes & Summaries
                          </h4>
                          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                            {activeChapter.revisionNotes}
                          </p>
                          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1.5 text-xs">
                            <span className="font-bold block">Important points:</span>
                            <ul className="list-disc pl-4 space-y-1 text-[11px] text-slate-500">
                              {activeChapter.importantPoints.map((pt, i) => (
                                <li key={i}>{pt}</li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Memory Tricks & Mistakes */}
                        <div className="space-y-6">
                          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-3 shadow-sm">
                            <h4 className="font-display text-sm font-extrabold flex items-center gap-1.5">
                              <Sparkles size={14} className="text-purple-500" />
                              Memory Tricks (Mnemonic)
                            </h4>
                            <ul className="space-y-2 text-xs text-slate-500">
                              {activeChapter.memoryTricks.map((trick, i) => (
                                <li key={i} className="bg-purple-50 dark:bg-purple-950/20 p-2.5 rounded-xl border border-purple-100 dark:border-purple-900/40 font-mono text-purple-700 dark:text-purple-300">
                                  {trick}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-3 shadow-sm">
                            <h4 className="font-display text-sm font-extrabold flex items-center gap-1.5">
                              <AlertCircle size={14} className="text-red-500" />
                              Common Analytical Errors to Avoid
                            </h4>
                            <ul className="space-y-1.5 text-xs text-slate-500">
                              {activeChapter.commonMistakes.map((err, i) => (
                                <li key={i} className="flex gap-1.5 items-start">
                                  <span className="text-red-500">⚠️</span>
                                  <span>{err}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 4: ASSESSMENTS & PYQS */}
                  {chapterActiveTab === 'assessments' && (
                    <div className="space-y-6">
                      
                      {/* Government exam tips & pyqs */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
                          <h4 className="font-display text-sm font-extrabold flex items-center gap-1.5">
                            <Award size={14} className="text-yellow-500" />
                            Government Exam Board Tips
                          </h4>
                          <ul className="space-y-2 text-xs text-slate-500">
                            {activeChapter.govtExamTips.map((tip, i) => (
                              <li key={i} className="bg-yellow-50 dark:bg-yellow-950/20 p-2.5 rounded-xl border border-yellow-100 dark:border-yellow-900/40 text-yellow-800 dark:text-yellow-400 font-semibold">
                                {tip}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
                          <h4 className="font-display text-sm font-extrabold flex items-center gap-1.5">
                            <FileSignature size={14} className="text-pink-500" />
                            Board Previous Year Questions (PYQ)
                          </h4>
                          <div className="space-y-3 text-xs">
                            {activeChapter.previousYearQuestions.map((pyq, i) => (
                              <div key={i} className="p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700">
                                <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono font-bold">
                                  <span>Year {pyq.year}</span>
                                  <span>{pyq.examName}</span>
                                </div>
                                <p className="font-bold text-slate-700 dark:text-slate-300 mt-1">"{pyq.question}"</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Subjective assignments list */}
                      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
                        <h4 className="font-display text-sm font-extrabold flex items-center gap-1.5">
                          <FileText size={14} className="text-blue-500" />
                          Recommended Subjective Practice Queries
                        </h4>
                        <ul className="list-decimal pl-5 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                          {activeChapter.subjectiveQuestions.map((q, i) => (
                            <li key={i}>{q}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                </motion.div>
              </AnimatePresence>

              {/* TOPICS & SUBTOPICS SECTION */}
              <div className="space-y-4">
                <h4 className="font-display text-sm font-black flex items-center gap-1.5">
                  <List size={15} className="text-blue-600" />
                  Unit Topic Deck ({activeChapter.topics.length})
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* ✨ INLINE AI LESSON GENERATOR CARD */}
                  <form
                    onSubmit={runAiGeneratorService}
                    className="bg-gradient-to-br from-blue-500/10 to-indigo-500/10 border border-blue-500/20 dark:border-blue-500/10 rounded-3xl p-5 flex flex-col justify-between space-y-3 shadow-sm relative overflow-hidden"
                  >
                    {/* Ambient background sparkle */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl -mr-6 -mt-6" />
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400">
                        <Sparkles size={13} className="animate-pulse" />
                        <span className="text-[9px] font-black uppercase tracking-wider">AI Studio Service</span>
                      </div>
                      <h5 className="text-xs font-black text-slate-800 dark:text-white leading-tight">Generate Custom Topic Lesson</h5>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-normal">
                        Create an original, clinical-grade 12-section syllabus study deck with random high-yield practice quiz questions.
                      </p>
                      
                      <div className="space-y-2 pt-1 relative">
                        <input
                          type="text"
                          value={generatorTopicName}
                          onChange={(e) => setGeneratorTopicName(e.target.value)}
                          placeholder="e.g., Blood Transfusion Protocols"
                          className="w-full px-3 py-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:border-blue-500 text-slate-700 dark:text-slate-300 font-medium"
                        />
                        
                        <div className="grid grid-cols-2 gap-2">
                          <select
                            value={generatorDifficulty}
                            onChange={(e) => setGeneratorDifficulty(e.target.value as any)}
                            className="px-2 py-1.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-[10px] font-bold text-slate-600 dark:text-slate-300 focus:outline-none cursor-pointer"
                          >
                            <option value="Easy">Easy Level</option>
                            <option value="Medium">Medium Level</option>
                            <option value="Hard">Hard Level</option>
                          </select>
                          
                          <select
                            value={generatorTime}
                            onChange={(e) => setGeneratorTime(parseInt(e.target.value, 10))}
                            className="px-2 py-1.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-[10px] font-bold text-slate-600 dark:text-slate-300 focus:outline-none cursor-pointer"
                          >
                            <option value="15">15 Mins</option>
                            <option value="30">30 Mins</option>
                            <option value="45">45 Mins</option>
                            <option value="60">60 Mins</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isUpgradingAi}
                      className="w-full py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl text-xs shadow-md transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <Sparkles size={12} />
                      {isUpgradingAi ? 'Generating Lesson...' : 'Structure AI Lesson (+200 XP)'}
                    </button>
                  </form>

                  {activeChapter.topics.map((tp) => {
                    const isCompleted = completedTopicIds.includes(tp.id);
                    return (
                      <div
                        key={tp.id}
                        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 hover:border-blue-400 transition flex flex-col justify-between space-y-3 shadow-sm"
                      >
                        <div className="space-y-1">
                          <div className="flex justify-between items-center">
                            <span className="text-[9px] font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-500 px-1.5 py-0.5 rounded">
                              {tp.difficulty} Difficulty
                            </span>
                            <span className="text-[9px] text-slate-400">{tp.timeRequiredMinutes} mins study</span>
                          </div>
                          <h5 className="text-xs font-black text-slate-800 dark:text-white">{tp.name}</h5>
                          <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">{tp.simpleExplanation}</p>
                        </div>

                        <div className="pt-2 border-t border-slate-50 dark:border-slate-800 flex justify-between items-center">
                          <button
                            onClick={() => toggleTopicCompleted(tp.id, tp.name)}
                            className={`p-1.5 rounded-lg border transition ${
                              isCompleted
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-500'
                                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-400'
                            }`}
                          >
                            <Check size={12} />
                          </button>

                          <button
                            onClick={() => {
                              setSelectedTopicId(tp.id);
                              triggerNotification('Opened Topic Deck', tp.name);
                            }}
                            className="text-xs text-blue-500 hover:underline font-bold flex items-center gap-0.5"
                          >
                            Launch Slide Deck <ChevronRight size={12} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* PRACTICALS LISTING SECTION */}
              <div className="space-y-4">
                <h4 className="font-display text-sm font-black flex items-center gap-1.5">
                  <FlaskConical size={15} className="text-indigo-600" />
                  Practical Protocols ({activeChapter.practicals.length})
                </h4>
                <div className="space-y-3">
                  {activeChapter.practicals.map((pr) => (
                    <div
                      key={pr.id}
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 hover:border-indigo-400 transition flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm"
                    >
                      <div className="space-y-1">
                        <span className="text-[9px] uppercase font-mono font-bold tracking-widest text-indigo-500">Board Practical Aim</span>
                        <h5 className="text-xs font-black text-slate-800 dark:text-white">{pr.title}</h5>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">{pr.aim}</p>
                      </div>

                      <button
                        onClick={() => {
                          setSelectedPracticalId(pr.id);
                          triggerNotification('Opened Practical Lab', pr.title);
                        }}
                        className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950 dark:hover:bg-indigo-900 text-indigo-600 dark:text-indigo-400 text-xs font-bold rounded-xl transition flex items-center gap-0.5 self-stretch md:self-auto justify-center"
                      >
                        Launch Protocol <ChevronRight size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* ============================================== */}
          {/* E. TOPIC DECK LEVEL DETAILS */}
          {/* ============================================== */}
          {selectedSubjectId && activeSubject && selectedChapterId && activeChapter && selectedTopicId && activeTopic && (
            <div className="max-w-7xl mx-auto space-y-6">
              
              {/* Back to Unit Workspace */}
              <div className="flex justify-between items-center">
                <button
                  onClick={() => setSelectedTopicId(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white transition cursor-pointer"
                >
                  <RotateCcw size={13} />
                  Back to Unit Workspace
                </button>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      addXp(25);
                      triggerNotification('Preparing Notes 🖨️', 'Opening printer window...');
                      setTimeout(() => {
                        window.print();
                      }, 400);
                    }}
                    className="p-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    <Printer size={14} />
                    <span className="hidden sm:inline">Print Notes</span>
                  </button>

                  <button
                    onClick={() => toggleTopicBookmark(activeTopic.id)}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                      personalBookmarkedTopics.includes(activeTopic.id)
                        ? 'bg-blue-500/10 border-blue-500/30 text-blue-600 dark:text-blue-400'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/80'
                    }`}
                  >
                    <Bookmark size={14} className={personalBookmarkedTopics.includes(activeTopic.id) ? 'fill-current' : ''} />
                    {personalBookmarkedTopics.includes(activeTopic.id) ? 'Bookmarked' : 'Bookmark'}
                  </button>

                  <button
                    onClick={() => toggleTopicCompleted(activeTopic.id, activeTopic.name)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                      completedTopicIds.includes(activeTopic.id)
                        ? 'bg-emerald-500 text-white shadow-md'
                        : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/80'
                    }`}
                  >
                    <CheckCircle2 size={14} />
                    {completedTopicIds.includes(activeTopic.id) ? 'Completed ✓' : 'Mark Completed (+50 XP)'}
                  </button>
                </div>
              </div>

              {/* Check if AI-generated / originalLesson exists */}
              {activeTopic.originalLesson ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  
                  {/* Left Column: Lesson Content Workspace (Tabs based) */}
                  <div className="lg:col-span-8 space-y-6">
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden printable-study-area">
                      {/* Ambient background accent */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10" />
                      
                      {/* Header metadata */}
                      <div className="flex flex-wrap justify-between items-start gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="px-2.5 py-0.5 bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-bold rounded-md flex items-center gap-1">
                              <Sparkles size={10} />
                              AI Master Lesson
                            </span>
                            <span className={`px-2 py-0.5 text-[10px] font-bold rounded-md ${
                              activeTopic.difficulty === 'Hard' ? 'bg-red-500/10 text-red-500' :
                              activeTopic.difficulty === 'Medium' ? 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400' :
                              'bg-emerald-500/10 text-emerald-600'
                            }`}>
                              {activeTopic.difficulty} Level
                            </span>
                          </div>
                          <h2 className="font-display text-2xl font-bold text-slate-800 dark:text-white leading-tight">
                            {activeTopic.name}
                          </h2>
                        </div>

                        <div className="flex items-center gap-3 text-xs font-semibold text-slate-400 dark:text-slate-500 font-mono">
                          <div className="flex items-center gap-1">
                            <Clock size={12} />
                            <span>{activeTopic.timeRequiredMinutes} Mins Study</span>
                          </div>
                        </div>
                      </div>

                      {/* Learning Engine Sub-Tabs */}
                      <div className="flex border-b border-slate-100 dark:border-slate-800 p-1 bg-slate-100/60 dark:bg-slate-950/40 rounded-xl text-xs font-bold text-slate-500 dark:text-slate-400">
                        <button
                          onClick={() => setAiActiveTab('theory')}
                          className={`flex-1 py-2 rounded-lg transition-all cursor-pointer ${
                            aiActiveTab === 'theory'
                              ? 'bg-white dark:bg-slate-900 text-slate-800 dark:text-white shadow-sm'
                              : 'hover:text-slate-800 dark:hover:text-slate-200'
                          }`}
                        >
                          📖 Theory & Overview
                        </button>
                        <button
                          onClick={() => setAiActiveTab('laboratory')}
                          className={`flex-1 py-2 rounded-lg transition-all cursor-pointer ${
                            aiActiveTab === 'laboratory'
                              ? 'bg-white dark:bg-slate-900 text-slate-800 dark:text-white shadow-sm'
                              : 'hover:text-slate-800 dark:hover:text-slate-200'
                          }`}
                        >
                          🔬 Lab Procedure
                        </button>
                        <button
                          onClick={() => setAiActiveTab('mnemonics')}
                          className={`flex-1 py-2 rounded-lg transition-all cursor-pointer ${
                            aiActiveTab === 'mnemonics'
                              ? 'bg-white dark:bg-slate-900 text-slate-800 dark:text-white shadow-sm'
                              : 'hover:text-slate-800 dark:hover:text-slate-200'
                          }`}
                        >
                          💡 Key Terms & Hacks
                        </button>
                        <button
                          onClick={() => setAiActiveTab('assessment')}
                          className={`flex-1 py-2 rounded-lg transition-all cursor-pointer ${
                            aiActiveTab === 'assessment'
                              ? 'bg-white dark:bg-slate-900 text-slate-800 dark:text-white shadow-sm'
                              : 'hover:text-slate-800 dark:hover:text-slate-200'
                          }`}
                        >
                          📝 Practice Quiz
                        </button>
                      </div>

                      {/* Tab Content Rendering */}
                      <div className="space-y-6">
                        
                        {/* 1. THEORY & OVERVIEW TAB */}
                        {aiActiveTab === 'theory' && (
                          <div className="space-y-6 animate-fade-in">
                            {/* Topic Introduction Section */}
                            <div className="p-5 bg-blue-50/40 dark:bg-blue-950/20 rounded-2xl border border-blue-100/50 dark:border-blue-900/30 space-y-3">
                              <span className="text-[10px] font-mono uppercase tracking-widest text-blue-500 font-black block">
                                1. Introduction & Overview
                              </span>
                              <div className="space-y-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300 font-medium">
                                <p className="leading-relaxed">
                                  {renderWithHighlights(activeTopic.originalLesson.introduction || activeTopic.originalLesson.topicOverview?.what || '')}
                                </p>
                              </div>
                              <div className="pt-2">
                                <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1">
                                  2. Learning Objectives
                                </span>
                                <ul className="list-disc list-inside text-xs text-slate-500 dark:text-slate-400 space-y-1 pl-1 font-medium">
                                  {(activeTopic.originalLesson.learningObjectives || activeTopic.originalLesson.topicOverview?.learningObjectives || []).map((obj: string, idx: number) => (
                                    <li key={idx}>{obj}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            {/* Beginner Explanation */}
                            <div className="space-y-2">
                              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-black block">
                                3. Beginner-Friendly Explanation
                              </span>
                              <div className="p-5 bg-emerald-500/5 dark:bg-emerald-500/10 rounded-2xl border border-dashed border-emerald-500/20 text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                                <p className="italic">
                                  "{renderWithHighlights(activeTopic.originalLesson.beginnerExplanation || '')}"
                                </p>
                              </div>
                            </div>

                            {/* Detailed Explanation */}
                            <div className="space-y-3">
                              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-black block">
                                4. Detailed Clinical Explanation
                              </span>
                              <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed space-y-3 pr-1 font-medium">
                                <p className="whitespace-pre-line leading-relaxed">
                                  {renderWithHighlights(activeTopic.originalLesson.detailedExplanation || '')}
                                </p>
                              </div>
                            </div>

                            {/* Clinical Relevance */}
                            <div className="p-5 bg-purple-50/40 dark:bg-purple-950/20 rounded-2xl border border-purple-100/50 dark:border-purple-900/30 space-y-2">
                              <span className="text-[10px] font-mono uppercase tracking-widest text-purple-500 font-black block">
                                5. Clinical Relevance & Significance
                              </span>
                              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                                {renderWithHighlights(activeTopic.originalLesson.clinicalRelevance || activeTopic.originalLesson.topicOverview?.why || '')}
                              </p>
                            </div>

                            {/* Important Points */}
                            {activeTopic.originalLesson.importantPoints && activeTopic.originalLesson.importantPoints.length > 0 && (
                              <div className="p-5 bg-amber-500/5 dark:bg-amber-500/10 rounded-2xl border border-amber-500/20 space-y-3 text-xs">
                                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-black block">
                                  6. High-Yield Exam Important Points
                                </span>
                                <ul className="list-disc list-inside space-y-1.5 text-slate-600 dark:text-slate-350 font-medium">
                                  {activeTopic.originalLesson.importantPoints.map((pt: string, idx: number) => (
                                    <li key={idx} className="leading-relaxed">{renderWithHighlights(pt)}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* Real Life Analogy */}
                            {activeTopic.originalLesson.realLifeExample && (
                              <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-100 dark:border-slate-800 text-xs space-y-1.5">
                                <span className="text-[9px] uppercase font-mono font-extrabold text-blue-500 block">
                                  Real-Life Analogy
                                </span>
                                <p className="text-slate-500 dark:text-slate-400 leading-relaxed italic">
                                  {renderWithHighlights(activeTopic.originalLesson.realLifeExample)}
                                </p>
                              </div>
                            )}

                            {/* Practical Connection */}
                            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-100 dark:border-slate-800 text-xs space-y-1.5">
                              <span className="text-[9px] uppercase font-mono font-extrabold text-indigo-500 block">
                                Related Practical Connection
                              </span>
                              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                                {renderWithHighlights(activeTopic.originalLesson.practicalConnection)}
                              </p>
                            </div>

                            {/* References list */}
                            {activeTopic.originalLesson.references && activeTopic.originalLesson.references.length > 0 && (
                              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                                <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-black block">
                                  References & Textbooks (Odisha Board Approved)
                                </span>
                                <ul className="list-disc list-inside text-[10px] text-slate-400 dark:text-slate-500 space-y-1 font-medium">
                                  {activeTopic.originalLesson.references.map((ref: string, idx: number) => (
                                    <li key={idx}>{ref}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        )}

                        {/* 2. LABORATORY PROCEDURE TAB */}
                        {aiActiveTab === 'laboratory' && (
                          <div className="space-y-6 animate-fade-in">
                            <div className="space-y-3">
                              <span className="text-[10px] font-mono uppercase tracking-widest text-blue-500 font-black block">
                                1. Laboratory Application & Protocols
                              </span>
                              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                                {renderWithHighlights(activeTopic.originalLesson.laboratoryApplication?.description || '')}
                              </p>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                                <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-800 rounded-2xl space-y-2 text-xs">
                                  <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300 block uppercase tracking-wider">
                                    Required Equipment / Instruments
                                  </span>
                                  <ul className="list-disc list-inside text-slate-500 dark:text-slate-400 space-y-1 pl-1 font-medium">
                                    {(activeTopic.originalLesson.laboratoryApplication?.instruments || []).map((ins: string, i: number) => (
                                      <li key={i}>{ins}</li>
                                    ))}
                                  </ul>
                                </div>

                                <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-800 rounded-2xl space-y-2 text-xs">
                                  <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300 block uppercase tracking-wider">
                                    Standard Laboratory Workflow
                                  </span>
                                  <ol className="list-decimal list-inside text-slate-500 dark:text-slate-400 space-y-1 pl-1 font-medium">
                                    {(activeTopic.originalLesson.laboratoryApplication?.workflow || []).map((wf: string, i: number) => (
                                      <li key={i}>{wf}</li>
                                    ))}
                                  </ol>
                                </div>
                              </div>
                            </div>

                            {/* Equipment formulas if present */}
                            {activeTopic.importantFormulas && (
                              <div className="p-4 bg-blue-50/40 dark:bg-blue-950/10 rounded-2xl border border-blue-100 dark:border-blue-900/60 text-center font-mono text-xs text-blue-600 dark:text-blue-400">
                                <span className="text-[9px] block uppercase font-mono text-slate-400 font-bold mb-1">Standard Mathematical Formula</span>
                                {activeTopic.importantFormulas}
                              </div>
                            )}

                            {/* Practical connection in lab tab */}
                            {activeTopic.originalLesson.practicalConnection && (
                              <div className="p-4 bg-indigo-50/40 dark:bg-indigo-950/20 border border-indigo-100/50 dark:border-indigo-900/30 rounded-2xl text-xs space-y-1">
                                <span className="text-[9px] font-bold text-indigo-500 uppercase tracking-widest block">
                                  Board-Mandated Lab Practical Connection
                                </span>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                                  {renderWithHighlights(activeTopic.originalLesson.practicalConnection)}
                                </p>
                              </div>
                            )}

                            {/* Visual Placeholders Grid */}
                            <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-black block">
                                2. Diagnostic & Visual Reference Guides
                              </span>
                              
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-800 text-xs space-y-1">
                                  <span className="text-[9px] font-bold text-blue-500 uppercase tracking-widest block">1. Process Flowchart</span>
                                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed italic font-medium">
                                    {activeTopic.originalLesson.visualPlaceholders?.flowchart || activeTopic.visualPlaceholders?.flowchart || activeTopic.flowchartPlaceholder}
                                  </p>
                                </div>

                                <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-800 text-xs space-y-1">
                                  <span className="text-[9px] font-bold text-indigo-500 uppercase tracking-widest block">2. Concept Diagram</span>
                                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed italic font-medium">
                                    {activeTopic.originalLesson.visualPlaceholders?.conceptDiagram || activeTopic.visualPlaceholders?.conceptDiagram || activeTopic.diagramPlaceholder}
                                  </p>
                                </div>

                                <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-800 text-xs space-y-1">
                                  <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest block">3. Laboratory Equipment Visual</span>
                                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed italic font-medium">
                                    {activeTopic.originalLesson.visualPlaceholders?.equipmentImage || activeTopic.visualPlaceholders?.equipmentImage || activeTopic.imagePlaceholder}
                                  </p>
                                </div>

                                <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-800 text-xs space-y-1">
                                  <span className="text-[9px] font-bold text-purple-500 uppercase tracking-widest block">4. Process Illustration</span>
                                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed italic font-medium">
                                    {activeTopic.originalLesson.visualPlaceholders?.processIllustration || activeTopic.visualPlaceholders?.processIllustration || "Detailed diagram showing steps for calibration and diagnostic reading."}
                                  </p>
                                </div>

                                <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-800 text-xs space-y-1">
                                  <span className="text-[9px] font-bold text-amber-500 uppercase tracking-widest block">5. Medical Reference Table</span>
                                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed italic font-medium">
                                    {activeTopic.originalLesson.visualPlaceholders?.table || activeTopic.visualPlaceholders?.table || "Reference range matrix mapping clinical levels to standard diagnostic outcomes."}
                                  </p>
                                </div>

                                <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-800 text-xs space-y-1">
                                  <span className="text-[9px] font-bold text-rose-500 uppercase tracking-widest block">6. Comparison & Differential Chart</span>
                                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed italic font-medium">
                                    {activeTopic.originalLesson.visualPlaceholders?.comparisonChart || activeTopic.visualPlaceholders?.comparisonChart || "Comparison chart contrasting positive vs negative control validations."}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* 3. KEY TERMS & MNEMONICS TAB */}
                        {aiActiveTab === 'mnemonics' && (
                          <div className="space-y-6 animate-fade-in">
                            {/* Key terms glossary */}
                            <div className="space-y-3">
                              <span className="text-[10px] font-mono uppercase tracking-widest text-blue-500 font-black block">
                                1. Key Terminology Glossary
                              </span>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {activeTopic.originalLesson.keyTerms.map((term: any, idx: number) => (
                                  <div key={idx} className="p-4 bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-800 rounded-2xl text-xs space-y-1">
                                    <div className="flex justify-between items-center">
                                      <span className="font-bold text-slate-800 dark:text-white">{term.term}</span>
                                      {term.pronunciation && (
                                        <span className="text-[10px] font-mono text-slate-400 font-medium italic">/ {term.pronunciation} /</span>
                                      )}
                                    </div>
                                    <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{term.definition}</p>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Memory Tricks Mnemonics */}
                            {activeTopic.originalLesson.memoryTricks && activeTopic.originalLesson.memoryTricks.length > 0 && (
                              <div className="p-5 bg-yellow-500/5 dark:bg-yellow-500/10 rounded-2xl border border-yellow-500/20 space-y-2 text-xs">
                                <span className="text-[10px] font-mono uppercase tracking-widest text-yellow-600 dark:text-yellow-400 font-black block">
                                  2. Memory Tricks & Mnemonics
                                </span>
                                {activeTopic.originalLesson.memoryTricks.map((trick: any, idx: number) => (
                                  <div key={idx} className="space-y-1">
                                    <p className="font-bold text-yellow-700 dark:text-yellow-400">
                                      💡 {trick.trick}
                                    </p>
                                    <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                                      {trick.explanation}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* Common Mistakes */}
                            {activeTopic.originalLesson.commonMistakes && activeTopic.originalLesson.commonMistakes.length > 0 && (
                              <div className="p-5 bg-rose-500/5 dark:bg-rose-500/10 rounded-2xl border border-rose-500/20 space-y-3 text-xs">
                                <span className="text-[10px] font-mono uppercase tracking-widest text-rose-500 font-black block">
                                  3. Critical Pitfalls & Common Mistakes
                                </span>
                                <div className="space-y-3">
                                  {activeTopic.originalLesson.commonMistakes.map((mistake: any, idx: number) => (
                                    <div key={idx} className="space-y-1">
                                      <p className="font-bold text-rose-700 dark:text-rose-400">
                                        ⚠️ Mistake: {mistake.mistake}
                                      </p>
                                      <p className="text-slate-500 dark:text-slate-400 pl-4 leading-relaxed font-medium">
                                        <strong>How to avoid:</strong> {mistake.tip}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Frequently Asked Questions (Collapsible Details summary tags) */}
                            {activeTopic.originalLesson.faqs && activeTopic.originalLesson.faqs.length > 0 && (
                              <div className="space-y-3">
                                <span className="text-[10px] font-mono uppercase tracking-widest text-indigo-500 font-black block">
                                  4. Frequently Asked Questions (FAQ)
                                </span>
                                <div className="space-y-2">
                                  {activeTopic.originalLesson.faqs.map((faq: any, idx: number) => (
                                    <details key={idx} className="group p-4 bg-slate-50 dark:bg-slate-800/80 border border-slate-150 dark:border-slate-800 rounded-2xl text-xs cursor-pointer select-none transition-all duration-200">
                                      <summary className="font-bold text-slate-800 dark:text-white flex justify-between items-center outline-none list-none [&::-webkit-details-marker]:hidden">
                                        <span>🙋 {faq.question}</span>
                                        <span className="text-[10px] text-slate-400 group-open:rotate-180 transition-transform duration-200">▼</span>
                                      </summary>
                                      <div className="text-slate-600 dark:text-slate-400 mt-2.5 leading-relaxed pl-5 font-medium border-t border-slate-150 dark:border-slate-850 pt-2 cursor-text select-text" onClick={(e) => e.stopPropagation()}>
                                        {faq.answer}
                                      </div>
                                    </details>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {/* 4. ASSESSMENT & REVISION QUIZ */}
                        {aiActiveTab === 'assessment' && (
                          <div className="space-y-6 animate-fade-in">
                            {/* Quick Revision Cards */}
                            <div className="p-5 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-100 dark:border-slate-800 text-xs space-y-2">
                              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-black block">
                                Quick Revision Card
                              </span>
                              <p className="text-slate-700 dark:text-slate-200 font-medium whitespace-pre-line leading-relaxed">
                                {activeTopic.originalLesson.quickRevision.join('\n\n')}
                              </p>
                            </div>

                            {/* Quiz Player */}
                            {!quizActive ? (
                              <div className="p-6 bg-slate-900 text-white rounded-3xl text-center space-y-4 shadow-xl border border-slate-800">
                                <div className="p-3 bg-white/5 rounded-full w-12 h-12 flex items-center justify-center mx-auto text-yellow-500 animate-pulse">
                                  <FileSignature size={24} />
                                </div>
                                <div className="space-y-1">
                                  <h4 className="font-display text-base font-bold text-yellow-400">
                                    Interactive Board-Style Recall Quiz
                                  </h4>
                                  <p className="text-xs text-slate-400 max-w-md mx-auto">
                                    Evaluate your understanding. Features 5 randomized board-style MCQs with distinct, full explanations for each of the correct and incorrect answers!
                                  </p>
                                </div>
                                <button
                                  onClick={() => startQuiz(activeTopic.originalLesson.selfAssessment.mcqs)}
                                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl text-xs shadow-lg transition cursor-pointer"
                                >
                                  Begin Interactive Assessment
                                </button>
                              </div>
                            ) : (
                              <div className="p-5 sm:p-6 bg-slate-900 text-white rounded-3xl space-y-4 border border-slate-800 relative">
                                
                                {!quizSubmitted ? (
                                  <div className="space-y-4">
                                    <div className="flex flex-wrap justify-between items-center gap-2 border-b border-white/10 pb-3">
                                      <div className="space-y-0.5">
                                        <span className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-wider block">BOARD PRACTICE QUIZ</span>
                                        <span className="text-[11px] text-slate-300 font-bold">QUESTION {quizCurrentIdx + 1} OF {quizQuestions.length}</span>
                                      </div>

                                      {/* Voice Mode Toggle Trigger Widget */}
                                      <div className="flex items-center gap-2">
                                        {isVoiceQuizActive && (
                                          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-mono rounded-lg animate-pulse font-bold">
                                            <span className="w-2 h-2 rounded-full bg-red-500"></span>
                                            {isListeningForVoice ? 'LISTENING...' : 'SPEAKING...'}
                                          </div>
                                        )}
                                        <button
                                          onClick={toggleVoiceQuizMode}
                                          className={`px-3 py-1.5 text-[11px] font-bold rounded-xl transition flex items-center gap-1.5 cursor-pointer ${
                                            isVoiceQuizActive
                                              ? 'bg-red-600 hover:bg-red-700 text-white shadow-md shadow-red-500/10'
                                              : 'bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300'
                                          }`}
                                        >
                                          🎤 {isVoiceQuizActive ? 'Mute Voice Tutor' : 'Voice Quiz Mode'}
                                        </button>
                                      </div>
                                    </div>

                                    {isVoiceQuizActive && voiceLog && (
                                      <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-[11px] text-sky-400 flex items-center gap-2 font-medium">
                                        <span className="animate-bounce">🎙️</span>
                                        <span>{voiceLog}</span>
                                      </div>
                                    )}

                                    {quizQuestions[quizCurrentIdx] && (
                                      <div className="space-y-3">
                                        <p className="text-xs sm:text-sm font-bold text-slate-100 leading-snug">
                                          {quizQuestions[quizCurrentIdx].question}
                                        </p>

                                        <div className="space-y-2">
                                          {quizQuestions[quizCurrentIdx].options.map((opt: string, idx: number) => (
                                            <button
                                              key={idx}
                                              onClick={() => {
                                                setQuizAnswers((prev) => {
                                                  const copy = [...prev];
                                                  copy[quizCurrentIdx] = idx;
                                                  return copy;
                                                });
                                              }}
                                              className={`w-full text-left p-3.5 rounded-xl text-xs transition border font-medium ${
                                                quizAnswers[quizCurrentIdx] === idx
                                                  ? 'bg-blue-600/30 border-blue-500 text-white font-bold'
                                                  : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                                              }`}
                                            >
                                              <span className="font-mono text-[10px] font-bold mr-2 text-slate-500">
                                                {String.fromCharCode(65 + idx)}.
                                              </span>
                                              {opt}
                                            </button>
                                          ))}
                                        </div>

                                        <div className="flex justify-between items-center pt-2">
                                          <button
                                            disabled={quizCurrentIdx === 0}
                                            onClick={() => setQuizCurrentIdx((p) => p - 1)}
                                            className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold transition disabled:opacity-30 disabled:hover:bg-white/5 cursor-pointer"
                                          >
                                            Previous
                                          </button>
                                          
                                          {quizCurrentIdx === quizQuestions.length - 1 ? (
                                            <button
                                              disabled={quizAnswers.includes(-1)}
                                              onClick={submitQuiz}
                                              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs shadow-lg transition disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                                            >
                                              Finish & Submit Answers
                                            </button>
                                          ) : (
                                            <button
                                              disabled={quizAnswers[quizCurrentIdx] === -1}
                                              onClick={() => setQuizCurrentIdx((p) => p + 1)}
                                              className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-bold transition disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                                            >
                                              Next Question
                                            </button>
                                          )}
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                ) : (
                                  <div className="space-y-6">
                                    {/* Score Board */}
                                    <div className="p-5 bg-white/5 border border-white/10 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
                                      <div className="space-y-1">
                                        <span className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-wider block">
                                          Practice Assessment Summary
                                        </span>
                                        <h4 className="font-display text-lg font-bold text-white">
                                          Score: <span className="text-yellow-400">{quizScore} / {quizQuestions.length}</span> ({(quizScore / quizQuestions.length) * 100}%)
                                        </h4>
                                        <p className="text-[10px] text-slate-400">
                                          You earned <span className="text-emerald-400 font-bold">+{quizScore * 40} XP</span> for this study run!
                                        </p>
                                      </div>
                                      
                                      <button
                                        onClick={() => startQuiz(activeTopic.originalLesson.selfAssessment.mcqs)}
                                        className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-bold transition cursor-pointer"
                                      >
                                        Shuffle & Retake Quiz 🔄
                                      </button>
                                    </div>

                                    {/* Revision Advice */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                      <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl space-y-1 text-xs text-yellow-400">
                                        <span className="font-bold block text-[10px] uppercase tracking-wider">
                                          Recommended Revision Focus
                                        </span>
                                        {quizScore === quizQuestions.length ? (
                                          <p className="text-slate-300">Perfect score! You have solid mastery over {activeTopic.name}. Proceed to other chapter lessons!</p>
                                        ) : (
                                          <p className="text-slate-300">
                                            We suggest revising {activeTopic.name} clinical laboratory guidelines, specific parameters, and common mistake markers to patch remaining knowledge gaps.
                                          </p>
                                        )}
                                      </div>

                                      {revisionReminders.find((r) => r.topicId === activeTopic.id) && (
                                        <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl space-y-1 text-xs text-blue-400">
                                          <span className="font-bold block text-[10px] uppercase tracking-wider">
                                            ⏰ Active Recall Schedule
                                          </span>
                                          {(() => {
                                            const activeTopicReminder = revisionReminders.find((r) => r.topicId === activeTopic.id);
                                            return activeTopicReminder ? (
                                              <p className="text-slate-300">
                                                Next review is on <span className="text-blue-300 font-bold">{new Date(activeTopicReminder.nextRevisionDate).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span> (set for every {activeTopicReminder.intervalDays} days).
                                              </p>
                                            ) : null;
                                          })()}
                                        </div>
                                      )}
                                    </div>

                                    {/* Detailed Review */}
                                    <div className="space-y-4">
                                      <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider block">
                                        Detailed Answer Explanations
                                      </span>

                                      {quizQuestions.map((q, idx) => {
                                        const userAnswer = quizAnswers[idx];
                                        const isCorrect = userAnswer === q.correctAnswerIndex;
                                        return (
                                          <div key={idx} className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-3 text-xs">
                                            <div className="flex justify-between items-start">
                                              <p className="font-bold text-slate-200">
                                                {idx + 1}. {q.question}
                                              </p>
                                              <span className={`px-2 py-0.5 text-[9px] font-bold rounded ${
                                                isCorrect ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                                              }`}>
                                                {isCorrect ? 'Correct' : 'Incorrect'}
                                              </span>
                                            </div>

                                            {/* Shuffled Options Rationale */}
                                            <div className="space-y-2 pl-2">
                                              {q.options.map((opt: string, oIdx: number) => {
                                                const isUserChoice = userAnswer === oIdx;
                                                const isCorrectChoice = q.correctAnswerIndex === oIdx;
                                                return (
                                                  <div key={oIdx} className="space-y-1">
                                                    <div className={`p-2.5 rounded-xl border flex justify-between items-center ${
                                                      isCorrectChoice ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' :
                                                      isUserChoice ? 'bg-rose-500/10 border-rose-500/30 text-rose-400' :
                                                      'bg-white/5 border-transparent text-slate-300'
                                                    }`}>
                                                      <span>{opt}</span>
                                                      {isCorrectChoice && <span className="text-[9px] font-bold">Correct Option</span>}
                                                      {isUserChoice && !isCorrectChoice && <span className="text-[9px] font-bold">Your Selection</span>}
                                                    </div>
                                                    
                                                    {/* Explanations */}
                                                    {q.explanations && q.explanations[oIdx] && (
                                                      <p className="text-[10px] text-slate-400 dark:text-slate-400 pl-3 italic leading-relaxed">
                                                        - {q.explanations[oIdx]}
                                                      </p>
                                                    )}
                                                  </div>
                                                );
                                              })}
                                            </div>
                                          </div>
                                        );
                                      })}
                                    </div>
                                  </div>
                                )}
                              </div>
                            )}

                            {/* Short / Long essay questions */}
                            {activeTopic.originalLesson.selfAssessment.shortAnswer && (
                              <div className="p-5 bg-slate-50 dark:bg-slate-800 rounded-2xl space-y-4 text-xs">
                                <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-black block">
                                  Subjective Practice Questions
                                </span>

                                <div className="space-y-3">
                                  {activeTopic.originalLesson.selfAssessment.shortAnswer.map((sq: any, i: number) => (
                                    <div key={i} className="space-y-1.5 p-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl">
                                      <p className="font-bold text-slate-800 dark:text-white">Q: {sq.question}</p>
                                      <p className="text-slate-500 dark:text-slate-400 font-medium">
                                        <strong>Model Answer:</strong> {sq.sampleAnswer}
                                      </p>
                                    </div>
                                  ))}

                                  {activeTopic.originalLesson.selfAssessment.longAnswer && (
                                    <div className="space-y-1.5 p-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl">
                                      <p className="font-bold text-slate-800 dark:text-white">Q: {activeTopic.originalLesson.selfAssessment.longAnswer.question}</p>
                                      <p className="text-slate-500 dark:text-slate-400 font-medium">
                                        <strong>Model Answer:</strong> {activeTopic.originalLesson.selfAssessment.longAnswer.sampleAnswer}
                                      </p>
                                    </div>
                                  )}
                                </div>
                              </div>
                            )}

                            {/* Flashcards Player */}
                            {activeTopic.originalLesson.learningTools?.flashcards && activeTopic.originalLesson.learningTools.flashcards.length > 0 && (
                              <div className="p-5 bg-slate-50 dark:bg-slate-800 rounded-2xl space-y-4 text-xs">
                                <div className="flex justify-between items-center border-b border-slate-200/50 dark:border-slate-750 pb-2">
                                  <span className="text-[10px] font-mono uppercase tracking-widest text-indigo-500 font-black">
                                    Interactive Flashcard Desk
                                  </span>
                                  <span className="text-[10px] text-slate-400 font-mono font-bold">
                                    {currentFlashcardIdx + 1} of {activeTopic.originalLesson.learningTools.flashcards.length}
                                  </span>
                                </div>

                                <div 
                                  onClick={() => setIsFlashcardFlipped(!isFlashcardFlipped)}
                                  className="h-28 w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-2xl p-4 flex flex-col justify-between items-center text-center cursor-pointer select-none shadow-sm hover:border-indigo-400 dark:hover:border-indigo-900/60 transition-all duration-200"
                                >
                                  <span className="text-[8px] font-mono uppercase font-black text-slate-300 dark:text-slate-600 block">
                                    {isFlashcardFlipped ? "Answer Card" : "Concept Card"}
                                  </span>
                                  
                                  <p className={`font-bold leading-relaxed px-4 ${isFlashcardFlipped ? "text-indigo-600 dark:text-sky-400 text-xs" : "text-slate-800 dark:text-white text-xs"}`}>
                                    {isFlashcardFlipped 
                                      ? activeTopic.originalLesson.learningTools.flashcards[currentFlashcardIdx].back 
                                      : activeTopic.originalLesson.learningTools.flashcards[currentFlashcardIdx].front
                                    }
                                  </p>

                                  <span className="text-[8px] font-bold text-slate-400 hover:text-indigo-500 transition uppercase tracking-wider block">
                                    Click To Flip Card 🔄
                                  </span>
                                </div>

                                <div className="flex justify-between items-center gap-4">
                                  <button
                                    disabled={currentFlashcardIdx === 0}
                                    onClick={() => {
                                      setCurrentFlashcardIdx(p => p - 1);
                                      setIsFlashcardFlipped(false);
                                    }}
                                    className="px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-lg font-bold text-[10px] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-850 transition disabled:opacity-40 disabled:pointer-events-none"
                                  >
                                    Previous Card
                                  </button>
                                  <button
                                    disabled={currentFlashcardIdx === activeTopic.originalLesson.learningTools.flashcards.length - 1}
                                    onClick={() => {
                                      setCurrentFlashcardIdx(p => p + 1);
                                      setIsFlashcardFlipped(false);
                                    }}
                                    className="px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-lg font-bold text-[10px] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-850 transition disabled:opacity-40 disabled:pointer-events-none"
                                  >
                                    Next Card
                                  </button>
                                </div>
                              </div>
                            )}

                            {/* Syllabus Revision Checklist */}
                            {activeTopic.originalLesson.learningTools?.revisionChecklist && activeTopic.originalLesson.learningTools.revisionChecklist.length > 0 && (
                              <div className="p-5 bg-indigo-500/5 dark:bg-indigo-500/10 border border-indigo-500/20 rounded-2xl space-y-4 text-xs">
                                <span className="text-[10px] font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400 font-black block">
                                  Syllabus Revision Checklist
                                </span>
                                
                                <div className="space-y-2">
                                  {activeTopic.originalLesson.learningTools.revisionChecklist.map((taskObj: any, index: number) => {
                                    const taskId = `task_${activeTopic.id}_${index}`;
                                    const isChecked = !!checkedRevisionTasks[taskId];
                                    return (
                                      <label 
                                        key={index} 
                                        className="flex items-start gap-3 p-2 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-xl cursor-pointer hover:bg-indigo-50/20 dark:hover:bg-indigo-950/20 transition-all duration-150 select-none"
                                      >
                                        <input
                                          type="checkbox"
                                          checked={isChecked}
                                          onChange={() => {
                                            const updated = {
                                              ...checkedRevisionTasks,
                                              [taskId]: !isChecked
                                            };
                                            setCheckedRevisionTasks(updated);
                                            localStorage.setItem(`topic_revision_tasks_${selectedTopicId}`, JSON.stringify(updated));
                                            if (!isChecked) {
                                              triggerNotification('Task Cleared! ✅', 'Excellent progress on your board exam syllabus prep.');
                                            }
                                          }}
                                          className="mt-0.5 w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500 cursor-pointer"
                                        />
                                        <span className={`font-medium ${isChecked ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-700 dark:text-slate-200'}`}>
                                          {taskObj.task}
                                        </span>
                                      </label>
                                    );
                                  })}
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                      </div>
                    </div>
                  </div>

                  {/* Right Column: Interactive Study Tools & Notes */}
                  <div className="lg:col-span-4 space-y-6">
                    
                    {/* POMODORO FOCUS TIMER */}
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-4">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block">
                        Focus Stopwatch
                      </span>
                      
                      <div className="text-center py-2 space-y-1">
                        <div className="font-mono text-3xl font-black text-slate-800 dark:text-white tracking-tight">
                          {Math.floor(useApp().timerSeconds / 60).toString().padStart(2, '0')}:
                          {(useApp().timerSeconds % 60).toString().padStart(2, '0')}
                        </div>
                        <span className="text-[10px] font-mono bg-blue-500/10 text-blue-500 px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">
                          {useApp().timerMode === 'focus' ? 'Session Focus' : 'Short Break'}
                        </span>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => useApp().setIsTimerRunning(!useApp().isTimerRunning)}
                          className={`flex-1 py-2 text-xs font-bold rounded-xl transition text-white ${
                            useApp().isTimerRunning ? 'bg-yellow-600 hover:bg-yellow-700' : 'bg-blue-600 hover:bg-blue-700'
                          }`}
                        >
                          {useApp().isTimerRunning ? 'Pause' : 'Focus Now'}
                        </button>
                        <button
                          onClick={useApp().resetTimer}
                          className="px-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 transition"
                        >
                          Reset
                        </button>
                      </div>
                    </div>

                    {/* ACTIVE PERSONAL NOTES PANEL */}
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block">
                          Personal Study Notes
                        </span>
                        <span className="text-[9px] bg-slate-100 dark:bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded uppercase font-bold tracking-wider">
                          Persistent
                        </span>
                      </div>

                      <textarea
                        value={personalNotesText}
                        onChange={(e) => setPersonalNotesText(e.target.value)}
                        placeholder="Draft your own clinical references, board focus highlights, or mnemonics here. Notes are bound to this topic automatically..."
                        className="w-full h-32 p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-xl text-xs focus:outline-none resize-none text-slate-700 dark:text-slate-300 font-medium"
                      />

                      <button
                        onClick={() => savePersonalNotes(activeTopic.id, personalNotesText)}
                        className="w-full py-2.5 bg-slate-800 hover:bg-slate-900 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold rounded-xl text-xs transition cursor-pointer"
                      >
                        Save Personal Notes
                      </button>
                    </div>

                    {/* UTILITY BOX: HIGHLIGHT / PRINT */}
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-3">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block">
                        Study Assistant Utilities
                      </span>

                      <div className="space-y-2">
                        <button
                          onClick={toggleHighlight}
                          className={`w-full py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                            highlightedTextActive
                              ? 'bg-yellow-500/20 text-yellow-600 border border-yellow-500/30'
                              : 'bg-slate-50 hover:bg-slate-100 border border-transparent text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300'
                          }`}
                        >
                          Highlight Active Core Terms
                        </button>

                        <button
                          onClick={() => exportLessonToPDF(activeTopic)}
                          className="w-full py-2.5 bg-blue-500 hover:bg-blue-600 text-white border border-transparent rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                        >
                          Export Clean Offline PDF
                        </button>

                        <button
                          onClick={() => {
                            addXp(25);
                            triggerNotification('Browser Printing 📄', 'Opening print layout. Choose "Save as PDF" to generate the study notes.');
                            setTimeout(() => { window.print(); }, 400);
                          }}
                          className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                        >
                          <Printer size={13} />
                          Print / Save PDF (Media Queries)
                        </button>
                      </div>
                    </div>

                  </div>

                </div>
              ) : (
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
                  
                  {isUpgradingAi ? (
                    <div className="py-16 flex flex-col items-center justify-center text-center space-y-4">
                      <div className="relative w-16 h-16">
                        <div className="absolute inset-0 rounded-full border-4 border-blue-100 dark:border-blue-950" />
                        <div className="absolute inset-0 rounded-full border-4 border-blue-500 border-t-transparent animate-spin" />
                        <Sparkles className="absolute inset-0 m-auto text-blue-500 animate-pulse" size={24} />
                      </div>
                      
                      <div className="space-y-2 max-w-sm">
                        <span className="text-xs font-black text-blue-600 dark:text-blue-400 animate-pulse uppercase tracking-wider block">
                          AI Synthesis Active
                        </span>
                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                          {[
                            'Analyzing topic coordinates...',
                            'Contacting Gemini 3.5 AI Core...',
                            'Generating 12-section medical layout...',
                            'Inverting and randomizing question options...',
                            'Inoculating clinical application indices...',
                            'Synchronizing lesson workspace...'
                          ][upgradeStage]}
                        </p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500">
                          Please do not close this window. Medical content generation may take up to 20 seconds.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      
                      {/* AI Upgrade Banner */}
                      <div className="p-6 bg-gradient-to-br from-blue-500/5 to-indigo-500/5 dark:from-blue-500/10 dark:to-indigo-500/10 rounded-2xl border border-blue-500/20 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
                        <div className="space-y-1">
                          <span className="px-2 py-0.5 bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-bold rounded-md uppercase tracking-wide">
                            ✨ Upgrade Available
                          </span>
                          <h4 className="font-display text-sm font-bold text-slate-800 dark:text-white">
                            Synthesize Full Lesson with Google Gemini AI
                          </h4>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 max-w-lg leading-relaxed">
                            Upgrade this static syllabus topic to generate the complete 12-section study module, interactive process flowcharts, equipment references, and a custom practice quiz.
                          </p>
                        </div>

                        <button
                          onClick={() => upgradeLessonToAi(activeTopic)}
                          className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl text-xs shadow-md transition cursor-pointer shrink-0"
                        >
                          Generate AI Lesson (+200 XP)
                        </button>
                      </div>

                      {/* Fallback Static display */}
                      <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-4">
                        <span className="text-[10px] font-mono font-black text-slate-500 uppercase tracking-widest bg-slate-50 dark:bg-slate-950/40 px-2.5 py-1 rounded">
                          Standard Slide: {activeTopic.name}
                        </span>
                      </div>

                      <div className="space-y-6">
                        <div className="space-y-3">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block">1. Simple Explanation</span>
                          <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-semibold bg-blue-50/40 dark:bg-blue-950/20 p-4 rounded-2xl">
                            {activeTopic.simpleExplanation}
                          </p>
                        </div>

                        <div className="space-y-3">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block">2. Detailed Medical Rationale</span>
                          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                            {activeTopic.detailedExplanation}
                          </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                          <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 space-y-1.5">
                            <span className="text-[9px] uppercase font-mono font-extrabold text-blue-500 block">Real-life Analogy</span>
                            <p className="text-[11px] text-slate-500 leading-relaxed">{activeTopic.realLifeExample}</p>
                          </div>
                          <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 space-y-1.5">
                            <span className="text-[9px] uppercase font-mono font-extrabold text-emerald-500 block">Laboratory Instance</span>
                            <p className="text-[11px] text-slate-500 leading-relaxed">{activeTopic.laboratoryExample}</p>
                          </div>
                          <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 space-y-1.5">
                            <span className="text-[9px] uppercase font-mono font-extrabold text-rose-500 block">Clinical Diagnostic</span>
                            <p className="text-[11px] text-slate-500 leading-relaxed">{activeTopic.clinicalExample}</p>
                          </div>
                        </div>

                        {activeTopic.importantFormulas && (
                          <div className="p-4 bg-blue-50/40 dark:bg-blue-950/10 rounded-2xl border border-blue-100 dark:border-blue-900/60 text-center font-mono text-xs text-blue-600 dark:text-blue-400">
                            <span className="text-[9px] block uppercase font-mono text-slate-400 font-bold mb-1">Standard Mathematical Formula</span>
                            {activeTopic.importantFormulas}
                          </div>
                        )}
                      </div>

                      {/* Footer Controls */}
                      <div className="flex justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-800">
                        <button
                          onClick={() => toggleTopicCompleted(activeTopic.id, activeTopic.name)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                            completedTopicIds.includes(activeTopic.id)
                              ? 'bg-emerald-500 text-white'
                              : 'bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-white'
                          }`}
                        >
                          <CheckCircle2 size={13} />
                          {completedTopicIds.includes(activeTopic.id) ? 'Topic Completed ✓' : 'Mark Completed (+50 XP)'}
                        </button>

                        <button
                          onClick={() => {
                            setSelectedTopicId(null);
                            triggerNotification('Lesson Synced', 'Active progress logged.');
                          }}
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition cursor-pointer"
                        >
                          Close Slide Deck
                        </button>
                      </div>

                    </div>
                  )}

                </div>
              )}

            </div>
          )}

          {/* ============================================== */}
          {/* F. PRACTICAL SECTION DETAILS (Standard Lab structure) */}
          {/* ============================================== */}
          {selectedSubjectId && activeSubject && selectedChapterId && activeChapter && selectedPracticalId && activePractical && (
            <div className="space-y-6">
              
              {/* Back to Chapter details */}
              <button
                onClick={() => setSelectedPracticalId(null)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white transition"
              >
                <RotateCcw size={13} />
                Back to Unit Workspace
              </button>

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-6 shadow-sm">
                <div className="flex justify-between items-start flex-wrap gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-mono font-bold text-indigo-500 uppercase tracking-widest block">Standard Operating Protocol</span>
                    <h3 className="font-display text-lg font-black text-slate-800 dark:text-white">{activePractical.title}</h3>
                  </div>
                  <span className="text-[10px] font-bold px-3 py-1 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 rounded-full border border-indigo-100 dark:border-indigo-900">
                    Syllabus Practical
                  </span>
                </div>

                {/* Practical Body following checklist items exactly */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  
                  {/* Left Column: Core Protocol steps */}
                  <div className="lg:col-span-8 space-y-5">
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">Aim</span>
                      <p className="text-xs text-slate-700 dark:text-slate-200 font-semibold">{activePractical.aim}</p>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">Scientific Principle</span>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed bg-slate-50 dark:bg-slate-800/40 p-3.5 rounded-2xl">{activePractical.principle}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">Apparatus Required</span>
                        <ul className="list-disc pl-4 space-y-1 text-xs text-slate-500">
                          {activePractical.apparatus.map((app, i) => (
                            <li key={i}>{app}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">Reagents Required</span>
                        <ul className="list-disc pl-4 space-y-1 text-xs text-slate-500">
                          {activePractical.reagents.map((re, i) => (
                            <li key={i}>{re}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">Laboratory Procedure Steps</span>
                      <ol className="list-decimal pl-5 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                        {activePractical.procedure.map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ol>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">Expected Observation</span>
                        <p className="text-xs text-slate-500 leading-relaxed">{activePractical.observation}</p>
                      </div>
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">Procedure Result</span>
                        <p className="text-xs text-slate-500 leading-relaxed font-bold">{activePractical.result}</p>
                      </div>
                    </div>

                    {activePractical.calculation && (
                      <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200/60 font-mono text-xs text-slate-600">
                        <span className="text-[9px] block text-slate-400 uppercase font-black mb-1">Standard Calculation Schema</span>
                        {activePractical.calculation}
                      </div>
                    )}

                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">Clinical Diagnostic Interpretation</span>
                      <p className="text-xs text-slate-500 leading-relaxed">{activePractical.interpretation}</p>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">Clinical Significance</span>
                      <p className="text-xs text-slate-500 leading-relaxed italic">{activePractical.clinicalSignificance}</p>
                    </div>
                  </div>

                  {/* Right Column: Lab checklist, media placeholders and Viva */}
                  <div className="lg:col-span-4 space-y-5 bg-slate-50 dark:bg-slate-950/30 p-4 rounded-3xl border border-slate-100 dark:border-slate-800/80">
                    
                    {/* Media Placeholders as requested on practicals */}
                    <div className="space-y-3">
                      <span className="text-[9px] font-mono uppercase tracking-widest text-slate-400 font-bold block">Visual Attachments</span>
                      <div className="h-24 bg-white dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl flex items-center justify-center text-[10px] text-slate-400 italic text-center p-2">
                        {activePractical.diagramPlaceholder}
                      </div>
                      <div className="h-24 bg-white dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl flex items-center justify-center text-[10px] text-slate-400 italic text-center p-2">
                        {activePractical.photoPlaceholder}
                      </div>
                      <div className="h-24 bg-white dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl flex items-center justify-center text-[10px] text-slate-400 italic text-center p-2">
                        {activePractical.videoPlaceholder}
                      </div>
                    </div>

                    <div className="space-y-2 border-t border-slate-200/60 dark:border-slate-800 pt-3">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">Board Marks Distribution</span>
                      <div className="space-y-1 text-[11px] text-slate-500 font-bold">
                        {activePractical.marksDistribution.map((dist, i) => (
                          <div key={i} className="flex justify-between">
                            <span>{dist.item}</span>
                            <span>{dist.marks} marks</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Precautions and Errors */}
                    <div className="space-y-2 border-t border-slate-200/60 dark:border-slate-800 pt-3">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">Safety Precautions</span>
                      <ul className="list-disc pl-4 space-y-1 text-[11px] text-slate-500">
                        {activePractical.precautions.map((prec, i) => (
                          <li key={i}>{prec}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">Common procedure errors</span>
                      <ul className="list-disc pl-4 space-y-1 text-[11px] text-slate-500">
                        {activePractical.commonErrors.map((err, i) => (
                          <li key={i}>{err}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Interactive Viva Questions section */}
                    <div className="space-y-3 border-t border-slate-200/60 dark:border-slate-800 pt-3">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">Viva Voce Questions</span>
                      {activePractical.vivaQuestions.map((viva, i) => (
                        <div key={i} className="p-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-1 text-xs">
                          <p className="font-bold text-slate-800 dark:text-white">Q: {viva.question}</p>
                          <p className="text-slate-500 dark:text-slate-400">{viva.answer}</p>
                        </div>
                      ))}
                    </div>

                  </div>

                </div>

                {/* Simulated Actions */}
                <div className="flex justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => triggerNotification('PDF download successful', `Saved practical manual sheet for ${activePractical.title}`)}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition flex items-center gap-1"
                  >
                    <Download size={13} />
                    Download Practical PDF
                  </button>

                  <button
                    onClick={() => setSelectedPracticalId(null)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-white text-xs font-bold rounded-xl transition"
                  >
                    Back to Workspace
                  </button>
                </div>
              </div>

            </div>
          )}

        </div>
      )}

    </div>
  );
};
