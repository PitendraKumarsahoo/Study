/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Calendar, CheckSquare, Compass, Award, CircleDot, Check, Play, Settings, RefreshCw, Layers
} from 'lucide-react';
import { examRoadmaps, RoadmapPlan } from '../data/govtExamsData';

interface PreparationRoadmapProps {
  selectedExamId: string;
  triggerNotification: (title: string, message: string) => void;
  addXp: (xp: number) => void;
}

export const PreparationRoadmap: React.FC<PreparationRoadmapProps> = ({
  selectedExamId,
  triggerNotification,
  addXp
}) => {
  // Find plans for selected exam, default to first if none
  const plans = examRoadmaps.filter(r => r.examId === selectedExamId) || [];
  const defaultPlan = plans[0] || examRoadmaps[0];
  
  const [selectedPlanId, setSelectedPlanId] = useState<string>(defaultPlan?.id);
  const activePlan = examRoadmaps.find(p => p.id === selectedPlanId) || defaultPlan;

  // Track completed tasks across roadmap phases
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({});

  // Daily checklists
  const [dailyChecklist, setDailyChecklist] = useState([
    { id: 'dc1', text: '10 Minutes of Microscopic Cell Smear reviews', done: false },
    { id: 'dc2', text: 'Daily Current Affairs & Medical Gazette Check', done: true },
    { id: 'dc3', text: '5 Arithmetic practice drills', done: false }
  ]);

  // Weekly checklists
  const [weeklyChecklist, setWeeklyChecklist] = useState([
    { id: 'wc1', text: 'Conduct 1 Full-Length Domain Speed Mock', done: false },
    { id: 'wc2', text: 'Review weak-topic biochem markers & enzymes', done: false },
    { id: 'wc3', text: 'Organize folder bookmark notes', done: true }
  ]);

  const [monthlyProgress, setMonthlyProgress] = useState(64); // percentage

  const toggleTask = (taskKey: string) => {
    const isDone = !completedTasks[taskKey];
    setCompletedTasks({ ...completedTasks, [taskKey]: isDone });
    if (isDone) {
      addXp(15);
      triggerNotification('Roadmap Progress Logged! 🏆', '+15 XP granted for completing study tasks.');
    }
  };

  const toggleDaily = (id: string) => {
    setDailyChecklist(dailyChecklist.map(item => {
      if (item.id === id) {
        const nextState = !item.done;
        if (nextState) {
          addXp(10);
          triggerNotification('Daily Habit Tracked! 🌟', '+10 XP. Consistency builds champions.');
        }
        return { ...item, done: nextState };
      }
      return item;
    }));
  };

  const toggleWeekly = (id: string) => {
    setWeeklyChecklist(weeklyChecklist.map(item => {
      if (item.id === id) {
        const nextState = !item.done;
        if (nextState) {
          addXp(25);
          triggerNotification('Weekly Milestone Cleared! 🏅', '+25 XP. You are marching forward.');
        }
        return { ...item, done: nextState };
      }
      return item;
    }));
  };

  return (
    <div className="space-y-6">
      {/* Plan selector tags */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl">
        <div className="space-y-0.5">
          <h4 className="font-display text-sm font-bold text-slate-800 dark:text-white">Structured Study Tracks</h4>
          <p className="text-[10px] text-slate-400">Select an execution schedule suited to your timeline.</p>
        </div>

        <div className="flex gap-2">
          {examRoadmaps.map((plan) => (
            <button
              key={plan.id}
              onClick={() => setSelectedPlanId(plan.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                selectedPlanId === plan.id
                  ? 'bg-blue-600 border-blue-600 text-white shadow-md'
                  : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-700'
              }`}
            >
              {plan.title.replace('Plan', '')}
            </button>
          ))}
        </div>
      </div>

      {/* Main Roadmap Timeline Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* ROADMAP TIMELINE */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800">
            <h4 className="font-display text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-6">
              Timeline Phases
            </h4>

            {activePlan?.timeline ? (
              <div className="relative border-l-2 border-slate-100 dark:border-slate-800 ml-3 space-y-8 pb-4">
                {activePlan.timeline.map((phase, phaseIdx) => (
                  <div key={phaseIdx} className="relative pl-6">
                    {/* Bullet marker */}
                    <span className="absolute -left-[7px] top-1.5 w-3 h-3 bg-blue-500 rounded-full border-2 border-white dark:border-slate-950 shadow" />
                    
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <h5 className="font-bold text-xs text-slate-800 dark:text-white">{phase.phase}</h5>
                        <span className="text-[10px] bg-blue-50 dark:bg-blue-950/40 text-blue-500 px-2 py-0.5 rounded-full font-mono font-bold">
                          {phase.duration}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 font-medium italic">Focus: {phase.focus}</p>

                      {/* Tasks checkbox checklist */}
                      <div className="space-y-1.5 pt-2">
                        {phase.tasks.map((task, taskIdx) => {
                          const taskKey = `${activePlan.id}-${phaseIdx}-${taskIdx}`;
                          const isDone = !!completedTasks[taskKey];
                          return (
                            <div
                              key={taskIdx}
                              onClick={() => toggleTask(taskKey)}
                              className="p-2.5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100/60 dark:border-slate-800/60 hover:bg-slate-100/40 cursor-pointer flex items-center justify-between transition"
                            >
                              <div className="flex items-center gap-2">
                                <span className={`p-0.5 rounded-md border text-white transition ${
                                  isDone ? 'bg-emerald-500 border-emerald-500' : 'border-slate-300 dark:border-slate-700'
                                }`}>
                                  <Check size={10} />
                                </span>
                                <span className={`text-[11px] font-medium leading-normal ${
                                  isDone ? 'line-through text-slate-400' : 'text-slate-700 dark:text-slate-300'
                                }`}>
                                  {task}
                                </span>
                              </div>
                              <span className="text-[9px] font-bold text-slate-400">+15 XP</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400 text-center py-6">No specific roadmap guidelines loaded for this exam.</p>
            )}
          </div>
        </div>

        {/* PERSISTENT CHECKLISTS & MONTHLY STATS */}
        <div className="space-y-6">
          
          {/* Monthly Progress Dial */}
          <div className="p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 space-y-3 text-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Monthly Overall Target</span>
            
            {/* Progress Bar & Value */}
            <div className="py-2">
              <span className="text-4xl font-black text-blue-500 font-mono">{monthlyProgress}%</span>
              <span className="text-xs text-slate-400 block font-bold mt-1">Syllabus Completion</span>
            </div>

            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
              <div className="bg-blue-600 h-full rounded-full transition-all duration-500" style={{ width: `${monthlyProgress}%` }} />
            </div>

            <div className="flex gap-2 justify-center pt-2">
              <button
                onClick={() => {
                  setMonthlyProgress(Math.min(100, monthlyProgress + 5));
                  triggerNotification('Progress Updated 📊', 'Completed curriculum ratio advanced by +5%!');
                }}
                className="px-3 py-1 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 rounded-lg text-[10px] font-bold hover:bg-blue-100 transition"
              >
                + Advance Coverage
              </button>
              <button
                onClick={() => {
                  setMonthlyProgress(40);
                  triggerNotification('Progress Reset 🔄', 'Curriculum ratio reset for active review cycle.');
                }}
                className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-lg text-[10px] hover:bg-slate-200 transition"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Daily Habit Checklist */}
          <div className="p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 space-y-3">
            <h5 className="font-display text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider flex justify-between">
              <span>Daily Checklist</span>
              <span className="text-[9px] text-blue-500 font-bold">Resets at midnight</span>
            </h5>

            <div className="space-y-2">
              {dailyChecklist.map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleDaily(item.id)}
                  className="flex items-center gap-2 p-2.5 bg-slate-50 dark:bg-slate-950/40 rounded-xl cursor-pointer hover:bg-slate-100/40 border border-slate-50 dark:border-slate-800 transition"
                >
                  <span className={`p-0.5 rounded-md border text-white transition ${
                    item.done ? 'bg-emerald-500 border-emerald-500' : 'border-slate-300 dark:border-slate-700'
                  }`}>
                    <Check size={10} />
                  </span>
                  <span className={`text-xs font-semibold ${item.done ? 'line-through text-slate-400 font-medium' : 'text-slate-700 dark:text-slate-300'}`}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly Milestone Checklist */}
          <div className="p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 space-y-3">
            <h5 className="font-display text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider flex justify-between">
              <span>Weekly Milestones</span>
              <span className="text-[9px] text-indigo-500 font-bold">Sunday refresh</span>
            </h5>

            <div className="space-y-2">
              {weeklyChecklist.map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleWeekly(item.id)}
                  className="flex items-center gap-2 p-2.5 bg-slate-50 dark:bg-slate-950/40 rounded-xl cursor-pointer hover:bg-slate-100/40 border border-slate-50 dark:border-slate-800 transition"
                >
                  <span className={`p-0.5 rounded-md border text-white transition ${
                    item.done ? 'bg-indigo-500 border-indigo-500' : 'border-slate-300 dark:border-slate-700'
                  }`}>
                    <Check size={10} />
                  </span>
                  <span className={`text-xs font-semibold ${item.done ? 'line-through text-slate-400 font-medium' : 'text-slate-700 dark:text-slate-300'}`}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
