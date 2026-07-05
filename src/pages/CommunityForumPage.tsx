/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageSquare, Search, Plus, ThumbsUp, Send, User, ChevronRight, CheckCircle,
  HelpCircle, ShieldCheck, Tag, FileText, ArrowLeft, RefreshCw, Compass
} from 'lucide-react';

interface Reply {
  id: string;
  author: string;
  badge: string;
  content: string;
  date: string;
  upvotes: number;
}

interface ForumQuestion {
  id: string;
  title: string;
  content: string;
  category: string;
  topic: string;
  author: string;
  badge: string;
  avatarColor: string;
  date: string;
  upvotes: number;
  replies: Reply[];
  hasUpvoted?: boolean;
}

const CATEGORIES = [
  'All Channels',
  'Clinical Hematology',
  'Clinical Biochemistry',
  'Microbiology & Pathology',
  'Histopathology',
  'Govt Exams Prep'
];

const DEFAULT_QUESTIONS: ForumQuestion[] = [
  {
    id: 'q1',
    title: 'What is the correct angle for a peripheral blood smear spreader?',
    content: 'I am trying to prepare blood smears for Leishman staining on the bench, but they are either too thick or don\'t have a feathered edge. Is a 45 degree angle optimal, or should it be lower for anemic blood samples?',
    category: 'Clinical Hematology',
    topic: 'Peripheral Blood Smear (Leishman Stain)',
    author: 'Alekha Tripathy',
    badge: 'Year 1 Scholar',
    avatarColor: 'bg-purple-500',
    date: '2 hours ago',
    upvotes: 14,
    replies: [
      {
        id: 'r1',
        author: 'Dr. Minati Mohanty',
        badge: 'Professor, SCB Cuttack',
        content: 'Excellent question! A 30 to 45 degree angle is indeed standard. However, for anemic blood (low hematocrit), you must increase the angle slightly or push the spreader faster to achieve a proper thickness with a distinct feathered edge. For polycythemic blood, do the opposite: decrease the angle or slow down your sweep.',
        date: '1 hour ago',
        upvotes: 8
      }
    ]
  },
  {
    id: 'q2',
    title: 'Why does Benedict\'s test sometimes show a green precipitate instead of brick-red?',
    content: 'We heated a diabetic urine sample with Benedict\'s quantitative reagent and got a greenish-yellow suspension. Does this still count as positive, or is it a clinical laboratory error?',
    category: 'Clinical Biochemistry',
    topic: 'Urine Sugar (Benedict\'s Test)',
    author: 'Subhasmita Patra',
    badge: 'Year 2 Student',
    avatarColor: 'bg-emerald-500',
    date: 'Yesterday',
    upvotes: 9,
    replies: [
      {
        id: 'r2',
        author: 'Debendra Nath',
        badge: 'Senior Lab Technician',
        content: 'Greenish-yellow is a trace positive (approximately 0.5g% to 1g% of reducing sugar). A brick-red precipitate only occurs with heavy glycosuria (above 2g%). It is completely correct and indicative of low concentration reducing substance, not an error! Always report green as (+1) trace.',
        date: '18 hours ago',
        upvotes: 5
      }
    ]
  },
  {
    id: 'q3',
    title: 'OSSSC Recruitment Exam: Important syllabus areas for Microbiology?',
    content: 'Are there specific topics in Bacteriology and Parasitology that are frequently asked in the OSSSC recruitment test? I want to prioritize my revision notes.',
    category: 'Govt Exams Prep',
    topic: 'OSSSC Exam Syllabus',
    author: 'Sujit Kumar',
    badge: 'OSSSC Aspirant',
    avatarColor: 'bg-amber-500',
    date: '3 days ago',
    upvotes: 21,
    replies: [
      {
        id: 'r3',
        author: 'Satya Prakash',
        badge: 'OSSSC 2024 Rank 12',
        content: 'Concentrate heavily on sterilization methods (Autoclave temperature/pressure and Hot Air Oven parameters are asked every single year), culture media classification (selective vs differential like MacConkey agar), and lifecycle of Plasmodium vivax. Don\'t skip Gram staining controls!',
        date: '2 days ago',
        upvotes: 11
      }
    ]
  }
];

export const CommunityForumPage: React.FC = () => {
  const { currentPage, user, addXp, triggerNotification } = useApp();

  const [questions, setQuestions] = useState<ForumQuestion[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All Channels');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeQuestionId, setActiveQuestionId] = useState<string | null>(null);

  // Ask Question Form States
  const [isAskModalOpen, setIsAskModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newCategory, setNewCategory] = useState('Clinical Hematology');
  const [newTopic, setNewTopic] = useState('');

  // Submit Reply State
  const [replyText, setReplyText] = useState('');

  // Sync / Load from LocalStorage
  useEffect(() => {
    const cached = localStorage.getItem('dmlt_forum_questions');
    if (cached) {
      try {
        setQuestions(JSON.parse(cached));
      } catch (e) {
        setQuestions(DEFAULT_QUESTIONS);
      }
    } else {
      setQuestions(DEFAULT_QUESTIONS);
      localStorage.setItem('dmlt_forum_questions', JSON.stringify(DEFAULT_QUESTIONS));
    }
  }, []);

  const saveToStorage = (updatedList: ForumQuestion[]) => {
    setQuestions(updatedList);
    localStorage.setItem('dmlt_forum_questions', JSON.stringify(updatedList));
  };

  if (currentPage !== 'community_forum') {
    return null;
  }

  // Filter questions
  const filteredQuestions = questions.filter(q => {
    const matchesCategory = selectedCategory === 'All Channels' || q.category === selectedCategory;
    const matchesSearch = q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          q.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          q.topic.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Handle Ask Question
  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim() || !newTopic.trim()) {
      triggerNotification('Validation Error', 'Please fill in all the required question details.');
      return;
    }

    const newQ: ForumQuestion = {
      id: `q_${Date.now()}`,
      title: newTitle,
      content: newContent,
      category: newCategory,
      topic: newTopic,
      author: user?.name || 'Anonymous Peer',
      badge: user?.collegeName ? `${user.collegeName} Scholar` : 'DMLT Scholar',
      avatarColor: 'bg-blue-600',
      date: 'Just now',
      upvotes: 1,
      replies: []
    };

    const updated = [newQ, ...questions];
    saveToStorage(updated);
    addXp(50);
    triggerNotification('Question Posted! 💬', 'Received +50 XP for community knowledge sharing.');
    
    // Reset Form
    setNewTitle('');
    setNewContent('');
    setNewTopic('');
    setIsAskModalOpen(false);
  };

  // Handle Upvote
  const handleUpvote = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = questions.map(q => {
      if (q.id === id) {
        const hasUpvoted = !q.hasUpvoted;
        return {
          ...q,
          upvotes: hasUpvoted ? q.upvotes + 1 : q.upvotes - 1,
          hasUpvoted
        };
      }
      return q;
    });
    saveToStorage(updated);
    addXp(5);
  };

  // Handle Submit Reply
  const handleReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || !activeQuestionId) return;

    const newReply: Reply = {
      id: `r_${Date.now()}`,
      author: user?.name || 'Anonymous Scholar',
      badge: user?.collegeName ? `${user.collegeName} Scholar` : 'Verified Tech Student',
      content: replyText,
      date: 'Just now',
      upvotes: 0
    };

    const updated = questions.map(q => {
      if (q.id === activeQuestionId) {
        return {
          ...q,
          replies: [...q.replies, newReply]
        };
      }
      return q;
    });

    saveToStorage(updated);
    setReplyText('');
    addXp(15);
    triggerNotification('Answer Submitted! 🎓', 'Earned +15 XP for answering a peer question.');
  };

  const activeQuestion = questions.find(q => q.id === activeQuestionId);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="space-y-6 pb-24"
    >
      {/* 1. Header Hero Panel */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white p-6 sm:p-8 border border-slate-800">
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl" />
        <div className="max-w-3xl space-y-3 relative z-10">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-blue-500/20 text-blue-300 text-[10px] font-bold rounded-full border border-blue-500/30 uppercase tracking-widest font-mono">
            Peer Knowledge Exchange
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-black tracking-tight leading-tight">
            Odisha DMLT Community Forum
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed max-w-xl">
            Ask specific clinical lab procedure questions, resolve board exam ambiguities, and collaborate with pathology scholars across government medical colleges in Odisha.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Channels & Search & Listing */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Active Detail View */}
          {activeQuestionId && activeQuestion ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xl space-y-6 relative">
              <button
                onClick={() => {
                  setActiveQuestionId(null);
                  setReplyText('');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white transition cursor-pointer"
              >
                <ArrowLeft size={13} />
                Back to All Discussions
              </button>

              <div className="space-y-4">
                <div className="flex justify-between items-start gap-4">
                  <div className="space-y-2">
                    <span className="px-2.5 py-0.5 bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-sky-300 text-[10px] font-bold rounded-md block w-max">
                      {activeQuestion.category}
                    </span>
                    <h3 className="font-display text-lg font-extrabold text-slate-900 dark:text-white leading-tight">
                      {activeQuestion.title}
                    </h3>
                  </div>

                  <button
                    onClick={(e) => handleUpvote(activeQuestion.id, e)}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                      activeQuestion.hasUpvoted
                        ? 'bg-blue-500/10 border-blue-400 text-blue-600 dark:text-sky-400'
                        : 'bg-slate-50 border-slate-200 text-slate-500 dark:bg-slate-800 dark:border-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <ThumbsUp size={12} className={activeQuestion.hasUpvoted ? 'fill-current' : ''} />
                    <span>{activeQuestion.upvotes}</span>
                  </button>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                  <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-500 font-bold">
                    {activeQuestion.author[0]}
                  </div>
                  <div>
                    <span className="font-bold text-slate-600 dark:text-slate-300">{activeQuestion.author}</span>
                    <span className="mx-1.5">•</span>
                    <span className="text-[10px] font-mono text-slate-400">{activeQuestion.badge}</span>
                    <span className="mx-1.5">•</span>
                    <span>{activeQuestion.date}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl">
                  {activeQuestion.content}
                </p>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500/5 text-blue-600 dark:text-sky-400 text-[10px] font-bold rounded-full border border-blue-500/10">
                  <Tag size={10} />
                  <span>Topic Reference: <strong>{activeQuestion.topic}</strong></span>
                </div>
              </div>

              {/* Replies Thread */}
              <div className="border-t border-slate-100 dark:border-slate-800 pt-6 space-y-4">
                <h4 className="font-display font-black text-xs text-slate-900 dark:text-white uppercase tracking-wider">
                  Discussion Thread ({activeQuestion.replies.length} responses)
                </h4>

                <div className="space-y-4">
                  {activeQuestion.replies.map(rep => (
                    <div key={rep.id} className="p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/80 rounded-2xl space-y-2">
                      <div className="flex justify-between items-center text-[11px]">
                        <div className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-200">
                          <User size={10} className="text-blue-500" />
                          <span>{rep.author}</span>
                          <span className="px-1.5 py-0.5 bg-blue-500/10 text-blue-600 text-[9px] rounded font-mono font-bold">
                            {rep.badge}
                          </span>
                        </div>
                        <span className="text-slate-400 font-medium font-mono text-[10px]">{rep.date}</span>
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                        {rep.content}
                      </p>
                    </div>
                  ))}

                  {activeQuestion.replies.length === 0 && (
                    <div className="py-8 text-center text-slate-400 dark:text-slate-500 text-xs font-semibold">
                      <MessageSquare className="mx-auto text-slate-300 dark:text-slate-700 mb-2" size={24} />
                      No answers yet. Share your laboratory training experience below!
                    </div>
                  )}
                </div>
              </div>

              {/* Add Answer Form */}
              <form onSubmit={handleReplySubmit} className="border-t border-slate-100 dark:border-slate-800 pt-6 space-y-3">
                <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                  Write Your Answer / Explanation
                </label>
                <textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Share clinical advice, diagnostic tips, or exam facts related to this question. Keep it professional..."
                  className="w-full p-4 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-2xl text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-700 dark:text-slate-300 font-medium h-24 resize-none"
                  required
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-blue-500/10 transition-all cursor-pointer"
                >
                  <Send size={12} />
                  Submit Answer (+15 XP)
                </button>
              </form>
            </div>
          ) : (
            // standard listing
            <div className="space-y-4">
              
              {/* Category selector / slider */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-1.5 flex gap-1 overflow-x-auto whitespace-nowrap scrollbar-none">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      addXp(2);
                    }}
                    className={`px-3 py-1.5 text-xs font-bold rounded-xl transition cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search & Ask Actions */}
              <div className="flex gap-3">
                <div className="relative flex-grow">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Search questions in ${selectedCategory === 'All Channels' ? 'all categories' : selectedCategory}...`}
                    className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-700 dark:text-slate-300 font-medium shadow-sm transition"
                  />
                </div>

                <button
                  onClick={() => setIsAskModalOpen(true)}
                  className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-blue-500/10 transition-all cursor-pointer whitespace-nowrap"
                >
                  <Plus size={14} />
                  Ask Question
                </button>
              </div>

              {/* Discussions list */}
              <div className="space-y-4">
                {filteredQuestions.map(q => (
                  <div
                    key={q.id}
                    onClick={() => setActiveQuestionId(q.id)}
                    className="bg-white hover:bg-slate-50/50 dark:bg-slate-900 dark:hover:bg-slate-800/30 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm hover:shadow-md transition duration-200 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-2.5 flex-grow max-w-xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2 py-0.5 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-sky-400 text-[9px] font-black rounded-md">
                          {q.category}
                        </span>
                        <span className="text-[10px] text-slate-400 font-semibold font-mono">
                          Topic Ref: {q.topic}
                        </span>
                      </div>

                      <h4 className="font-display font-bold text-sm text-slate-800 dark:text-white leading-snug">
                        {q.title}
                      </h4>

                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                        {q.content}
                      </p>

                      <div className="flex items-center gap-2 text-[10px] text-slate-400 font-semibold">
                        <span className="text-slate-600 dark:text-slate-300">{q.author}</span>
                        <span>•</span>
                        <span>{q.badge}</span>
                        <span>•</span>
                        <span>{q.date}</span>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 shrink-0 pt-3 sm:pt-0 border-t sm:border-0 border-slate-100 dark:border-slate-800">
                      <button
                        onClick={(e) => handleUpvote(q.id, e)}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                          q.hasUpvoted
                            ? 'bg-blue-500/10 border-blue-400 text-blue-600 dark:text-sky-400'
                            : 'bg-slate-50 border-slate-200 text-slate-500 dark:bg-slate-800 dark:border-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <ThumbsUp size={11} className={q.hasUpvoted ? 'fill-current' : ''} />
                        <span>{q.upvotes}</span>
                      </button>

                      <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                        <MessageSquare size={11} />
                        {q.replies.length} replies
                      </span>
                    </div>
                  </div>
                ))}

                {filteredQuestions.length === 0 && (
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center text-slate-400 dark:text-slate-500 font-semibold">
                    <HelpCircle className="mx-auto text-slate-300 dark:text-slate-700 mb-3" size={32} />
                    No discussions found matching "{searchQuery}" under {selectedCategory}.
                    <p className="text-[11px] font-medium text-slate-400 mt-1">Be the first to ask a laboratory question on this topic!</p>
                  </div>
                )}
              </div>
            </div>
          )}

        </div>

        {/* Right Column: Guidelines & OSSSC Rules */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-4">
            <h4 className="font-display font-black text-xs text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="text-emerald-500" size={15} />
              Professional Guidelines
            </h4>
            
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
              Maintain academic excellence and scientific accuracy across all conversations:
            </p>

            <ul className="space-y-3 text-[11px] font-semibold text-slate-700 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle size={12} className="text-emerald-500 mt-0.5 shrink-0" />
                <span>Reference standard textbook parameters (e.g., Godkar, Mukherjee, or Ochei).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={12} className="text-emerald-500 mt-0.5 shrink-0" />
                <span>Verify clinical units (e.g., g/dL, mg/dL, or cells/cu.mm).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={12} className="text-emerald-500 mt-0.5 shrink-0" />
                <span>Include quality control standards (Levey-Jennings charts, controls).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={12} className="text-emerald-500 mt-0.5 shrink-0" />
                <span>Be supportive and assist underclassmen with complex manual protocols.</span>
              </li>
            </ul>
          </div>

          <div className="bg-blue-50/50 dark:bg-blue-950/10 border border-blue-100 dark:border-blue-900/40 rounded-3xl p-5 space-y-3">
            <h5 className="font-display font-black text-xs text-blue-800 dark:text-sky-300 uppercase tracking-wider flex items-center gap-1.5">
              <Compass className="animate-spin-slow" size={14} />
              Study Circle Activity
            </h5>
            <p className="text-[11px] text-blue-700 dark:text-sky-400 font-medium leading-relaxed">
              Contributing helpful explanations or answering peer doubts awards <strong>+15 XP</strong> to your academic standing and elevates your position on the Odisha scholars leaderboard.
            </p>
          </div>
        </div>
      </div>

      {/* Ask Question Modal */}
      <AnimatePresence>
        {isAskModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 max-w-lg w-full shadow-2xl space-y-4"
            >
              <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800">
                <h4 className="font-display font-extrabold text-sm text-slate-900 dark:text-white">
                  Ask a Clinical / Academic Question
                </h4>
                <button
                  onClick={() => setIsAskModalOpen(false)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-white font-bold text-xs p-1"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleAskSubmit} className="space-y-4 text-xs font-semibold">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-slate-400 block uppercase">
                    Discussion Channel / Category
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
                  >
                    <option value="Clinical Hematology">Clinical Hematology</option>
                    <option value="Clinical Biochemistry">Clinical Biochemistry</option>
                    <option value="Microbiology & Pathology">Microbiology & Pathology</option>
                    <option value="Histopathology">Histopathology</option>
                    <option value="Govt Exams Prep">Govt Exams Prep</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-slate-400 block uppercase">
                    Specific Lab Procedure or Exam Topic
                  </label>
                  <input
                    type="text"
                    value={newTopic}
                    onChange={(e) => setNewTopic(e.target.value)}
                    placeholder="e.g. Gram Staining controls, Autoclave cycle, OSSSC Hematology MCQ"
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-800 dark:text-slate-200"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-slate-400 block uppercase">
                    Question Title
                  </label>
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Briefly summarize your laboratory or syllabus inquiry..."
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-800 dark:text-slate-200"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-slate-400 block uppercase">
                    Question Details
                  </label>
                  <textarea
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    placeholder="Provide full clinical context, what parameters you are testing, what your textbook states, or specific problem you are facing..."
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl h-28 resize-none text-slate-800 dark:text-slate-200"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl shadow-lg shadow-blue-500/10 transition cursor-pointer"
                >
                  Post Discussion Topic (+50 XP)
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
