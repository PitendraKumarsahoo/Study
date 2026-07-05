/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles, Calendar, BookOpen, Download, Bookmark, Plus, CheckCircle, Search, Info
} from 'lucide-react';

interface CurrentAffairsManagerProps {
  triggerNotification: (title: string, message: string) => void;
  addXp: (xp: number) => void;
}

interface NewsItem {
  id: string;
  title: string;
  category: 'Daily Updates' | 'Weekly Updates' | 'Monthly Capsules' | 'Medical News' | 'Health Policies' | 'Lab Tech Updates' | 'Science & Tech' | 'Govt Health Schemes';
  description: string;
  date: string;
  bookmarked: boolean;
}

export const CurrentAffairsManager: React.FC<CurrentAffairsManagerProps> = ({
  triggerNotification,
  addXp
}) => {
  const [activeTab, setActiveTab] = useState<'All' | 'Updates' | 'Medical' | 'Policies' | 'Bookmarks'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [articles, setArticles] = useState<NewsItem[]>([
    {
      id: 'ca_1',
      title: 'Odisha cabinet approves BSKY healthcare expansion to remote district sub-centers',
      category: 'Govt Health Schemes',
      description: 'Under Biju Swasthya Kalyan Yojana, state government expands free pathology labs at sub-divisional levels, creating massive direct technician openings.',
      date: '2026-07-03',
      bookmarked: false
    },
    {
      id: 'ca_2',
      title: 'WHO issues diagnostic update on molecular detection of antimicrobial resistance',
      category: 'Lab Tech Updates',
      description: 'New standard biosafety directives release recommendations concerning carbapenemase-producing Enterobacteriaceae identification parameters.',
      date: '2026-06-30',
      bookmarked: true
    },
    {
      id: 'ca_3',
      title: 'National Health Mission allocates infrastructure funds for 200 state laboratory clinics',
      category: 'Health Policies',
      description: 'The central government approved infrastructure subsidies to renovate district bacteriology sections matching safety grade-II cabinets.',
      date: '2026-06-25',
      bookmarked: false
    },
    {
      id: 'ca_4',
      title: 'Daily Capsule: Differential counting automation threshold modifications',
      category: 'Daily Updates',
      description: 'Automated laser impedance counters introduce high accuracy gates standardizing eosinophilic classifications during respiratory flare-up seasons.',
      date: '2026-07-04',
      bookmarked: false
    }
  ]);

  const handleToggleBookmark = (id: string) => {
    setArticles(articles.map(art => {
      if (art.id === id) {
        const nextState = !art.bookmarked;
        triggerNotification(
          nextState ? 'Bookmark Saved 🔖' : 'Bookmark Removed 🗑️',
          nextState ? 'Added to your Bookmarks ledger.' : 'Removed from saved list.'
        );
        return { ...art, bookmarked: nextState };
      }
      return art;
    }));
  };

  const filteredArticles = articles.filter(art => {
    // category mapping
    if (activeTab === 'Updates' && art.category !== 'Daily Updates' && art.category !== 'Weekly Updates' && art.category !== 'Monthly Capsules') return false;
    if (activeTab === 'Medical' && art.category !== 'Medical News' && art.category !== 'Lab Tech Updates' && art.category !== 'Science & Tech') return false;
    if (activeTab === 'Policies' && art.category !== 'Health Policies' && art.category !== 'Govt Health Schemes') return false;
    if (activeTab === 'Bookmarks' && !art.bookmarked) return false;

    return art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
           art.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
           art.category.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="space-y-6">
      {/* Category tab switches */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Quick Toggles */}
        <div className="flex flex-wrap bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200/40 dark:border-slate-800/60">
          {(['All', 'Updates', 'Medical', 'Policies', 'Bookmarks'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${
                activeTab === tab
                  ? 'bg-white dark:bg-slate-800 text-slate-800 dark:text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
              }`}
            >
              {tab === 'All' && 'All News'}
              {tab === 'Updates' && 'Daily & Monthly Capsules'}
              {tab === 'Medical' && 'Med News & Lab Tech'}
              {tab === 'Policies' && 'Health Schemes'}
              {tab === 'Bookmarks' && 'Saved (Bookmarks)'}
            </button>
          ))}
        </div>

        {/* Search bar */}
        <div className="relative w-full md:w-64">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
            <Search size={14} />
          </span>
          <input
            type="text"
            placeholder="Search current affairs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none"
          />
        </div>
      </div>

      {/* Articles Stream */}
      <div className="space-y-4">
        {filteredArticles.map((art) => (
          <div
            key={art.id}
            className="p-5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-3"
          >
            <div className="flex justify-between items-start">
              <span className="text-[9px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-2.5 py-0.5 rounded uppercase">
                {art.category}
              </span>
              <span className="text-[10px] text-slate-400 font-bold font-mono">{art.date}</span>
            </div>

            <h4 className="font-display font-bold text-sm text-slate-800 dark:text-white leading-snug">
              {art.title}
            </h4>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {art.description}
            </p>

            <div className="pt-3 border-t border-slate-50 dark:border-slate-900 flex justify-between items-center text-xs">
              <span className="text-slate-400 text-[10px]">Source: SCB pathology / Odisha Health Gazette</span>

              <div className="flex gap-2">
                <button
                  onClick={() => handleToggleBookmark(art.id)}
                  className={`p-1.5 rounded-lg border transition ${
                    art.bookmarked
                      ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 text-amber-500'
                      : 'border-slate-200 dark:border-slate-850 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-400'
                  }`}
                >
                  <Bookmark size={12} />
                </button>

                <button
                  onClick={() => {
                    addXp(15);
                    triggerNotification('Capsule Downloaded 📂', `Saving offline copy of article: ${art.title}`);
                  }}
                  className="p-1.5 bg-blue-50 dark:bg-blue-950/40 border border-blue-150 text-blue-600 dark:text-blue-400 rounded-lg text-[10px] font-bold hover:bg-blue-100 transition flex items-center gap-1"
                >
                  <Download size={12} /> Save Capsule
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredArticles.length === 0 && (
          <div className="py-12 text-center bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800">
            <p className="text-xs text-slate-400">No articles matching your selection or search query.</p>
          </div>
        )}
      </div>
    </div>
  );
};
