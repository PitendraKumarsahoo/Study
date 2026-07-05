/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Award, FileText, Download, Briefcase, Plus, Heart, User, Check, Send, ChevronRight, HelpCircle
} from 'lucide-react';
import { careerGuidanceSyllabus, sampleResume, ResumeTemplate } from '../data/govtExamsData';

interface CareerCornerProps {
  triggerNotification: (title: string, message: string) => void;
  addXp: (xp: number) => void;
}

export const CareerCorner: React.FC<CareerCornerProps> = ({
  triggerNotification,
  addXp
}) => {
  const [activeTab, setActiveTab] = useState<'guidance' | 'resume' | 'interview'>('guidance');
  
  // Interactive Resume Builder states
  const [resume, setResume] = useState<ResumeTemplate>(sampleResume);
  const [editName, setEditName] = useState(sampleResume.name);
  const [editTitle, setEditTitle] = useState(sampleResume.title);
  const [editContact, setEditContact] = useState(sampleResume.contact);
  const [editSummary, setEditSummary] = useState(sampleResume.summary);

  const handleUpdateResume = (e: React.FormEvent) => {
    e.preventDefault();
    setResume({
      ...resume,
      name: editName,
      title: editTitle,
      contact: editContact,
      summary: editSummary
    });
    addXp(30);
    triggerNotification('Resume Compiled! 📄', 'Your laboratory professional profile has been updated and formatted.');
  };

  // Mock Interview states
  const [interviewQuestions] = useState([
    {
      q: "Pathologist Question: What steps do you take if you notice a Leishman blood smear is staining excessively blue (eosinophilic deficit)?",
      a: "Clinical Response: Excessive blue staining typically suggests the buffer solution or distilled water pH is too alkaline (above 6.8), the washing step was insufficient, or the staining duration was too prolonged. Actionable correction: Recalibrate the phosphate buffer pH precisely to 6.8, optimize the washing protocol with fresh buffered water, or slightly reduce staining exposure times."
    },
    {
      q: "Technician Question: How do you identify a 'Direct Coombs Test' vs an 'Indirect Coombs Test' objective during blood bank investigations?",
      a: "Clinical Response: Direct Coombs checks for antibody coatings already attached directly to the patient's red cells in vivo (useful for hemolytic disease of newborns). Indirect Coombs screens for circulating antibodies free in the patient's serum in vitro (useful for donor compatibility screening)."
    },
    {
      q: "HR Panel Question: Tell us about a time you handled a hazardous chemical or blood spill in the laboratory.",
      a: "HR Strategy: Answer using the STAR method (Situation, Task, Action, Result). Highlight exact biosafety steps: Put on appropriate PPE, isolate the zone, cover with absorbent paper towels, saturate with 10% Sodium Hypochlorite (bleach) for 15-20 minutes, discard into biohazard yellow bags, and wash down. Emphasize compliance with WHO biosafety guidelines."
    }
  ]);
  const [activeInterviewIdx, setActiveInterviewIdx] = useState(0);
  const [revealAnswer, setRevealAnswer] = useState(false);

  return (
    <div className="space-y-6">
      {/* Tab Selectors */}
      <div className="flex border-b border-slate-100 dark:border-slate-800">
        {(['guidance', 'resume', 'interview'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 text-xs font-bold border-b-2 transition ${
              activeTab === tab
                ? 'border-blue-500 text-blue-500'
                : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-white'
            }`}
          >
            {tab === 'guidance' && 'Guidance & PG Courses'}
            {tab === 'resume' && 'AI Resume Builder'}
            {tab === 'interview' && 'Lab Mock Interviews'}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 min-h-[350px]">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: PG COURSES & EDUCATION PATHS */}
          {activeTab === 'guidance' && (
            <motion.div
              key="guidance"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6 text-xs"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {careerGuidanceSyllabus.map((item) => (
                  <div
                    key={item.id}
                    className="p-5 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl space-y-3.5 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <span className="p-2 bg-blue-50 dark:bg-slate-800 text-blue-500 rounded-xl w-max block font-mono font-bold">
                        {item.duration}
                      </span>
                      <h4 className="font-display font-bold text-sm text-slate-800 dark:text-white mt-2">
                        {item.title}
                      </h4>
                      <p className="text-slate-400 font-medium italic">{item.subtitle}</p>
                      
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed mt-1">
                        {item.scope}
                      </p>

                      <div className="py-2 space-y-1.5">
                        <span className="font-bold text-slate-400 uppercase text-[9px] block">Top Recruitment Options:</span>
                        {item.opportunities.map((opp, idx) => (
                          <div key={idx} className="flex items-center gap-1.5 text-slate-500">
                            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                            <span>{opp}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100/40 dark:border-slate-800/40 text-[10px] text-slate-400 font-bold">
                      <span>Approved Institutes: {item.colleges.join(', ')}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB 2: RESUME BUILDER EDITOR */}
          {activeTab === 'resume' && (
            <motion.div
              key="resume"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs"
            >
              {/* Form Editor */}
              <div className="p-5 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl space-y-4">
                <span className="font-bold text-slate-400 text-[10px] uppercase block">Edit Resume Bio & Contact Details</span>

                <form onSubmit={handleUpdateResume} className="space-y-3.5">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400">FULL NAME</label>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full p-2.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400">PROFESSIONAL TITLE</label>
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="w-full p-2.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400">CONTACT INFO</label>
                    <input
                      type="text"
                      value={editContact}
                      onChange={(e) => setEditContact(e.target.value)}
                      className="w-full p-2.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400">SUMMARY BIO</label>
                    <textarea
                      value={editSummary}
                      rows={3}
                      onChange={(e) => setEditSummary(e.target.value)}
                      className="w-full p-2.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition"
                  >
                    Format & Compile Resume
                  </button>
                </form>
              </div>

              {/* Live Preview Pane */}
              <div className="p-6 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-3xl space-y-4 font-sans relative">
                <button
                  onClick={() => {
                    addXp(20);
                    triggerNotification('Saved to Downloads 📂', 'Simulated PDF Resume compiled and saved to device.');
                  }}
                  className="absolute top-6 right-6 px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-[10px] font-bold text-blue-500 hover:bg-blue-50 transition flex items-center gap-1"
                >
                  Download PDF <Download size={12} />
                </button>

                {/* Head */}
                <div className="space-y-1 pb-3 border-b border-slate-200 dark:border-slate-800">
                  <h3 className="text-sm font-black text-slate-800 dark:text-white">{resume.name}</h3>
                  <p className="text-[11px] font-bold text-blue-500">{resume.title}</p>
                  <p className="text-[10px] text-slate-400 font-medium">{resume.contact}</p>
                </div>

                {/* Bio */}
                <div className="space-y-1">
                  <span className="font-bold text-slate-400 text-[9px] uppercase tracking-wider block">Professional Summary</span>
                  <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed italic">
                    {resume.summary}
                  </p>
                </div>

                {/* Experience */}
                <div className="space-y-2 pt-2 border-t border-slate-200/50 dark:border-slate-800/50">
                  <span className="font-bold text-slate-400 text-[9px] uppercase tracking-wider block">Clinical Experience</span>
                  {resume.experience.map((exp, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between items-baseline text-[10px]">
                        <span className="font-bold text-slate-800 dark:text-white">{exp.role}</span>
                        <span className="font-mono text-slate-400">{exp.period}</span>
                      </div>
                      <p className="text-[10px] text-slate-400 font-medium">{exp.organization}</p>
                      <div className="space-y-1 pl-1">
                        {exp.bullets.map((b, bIdx) => (
                          <p key={bIdx} className="text-slate-500 dark:text-slate-400 text-[10px] leading-normal">• {b}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Skills & Certifications */}
                <div className="space-y-2 pt-2 border-t border-slate-200/50 dark:border-slate-800/50 text-[10px]">
                  <span className="font-bold text-slate-400 text-[9px] uppercase tracking-wider block">Domain Skills</span>
                  <div className="flex flex-wrap gap-1.5">
                    {resume.skills.map((s, idx) => (
                      <span key={idx} className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded font-medium">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* TAB 3: INTERACTIVE MOCK INTERVIEW BOARDS */}
          {activeTab === 'interview' && (
            <motion.div
              key="interview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-xl mx-auto text-xs space-y-6"
            >
              <div className="p-6 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl space-y-4">
                <div className="flex justify-between items-center text-slate-400">
                  <span className="text-[10px] uppercase font-bold tracking-wider">Clinical Board Questions {activeInterviewIdx + 1}/{interviewQuestions.length}</span>
                  <span className="text-[9px] bg-indigo-50 dark:bg-indigo-950 text-indigo-500 font-bold px-2 py-0.5 rounded-full">Interview Flashcard</span>
                </div>

                {/* Question */}
                <h4 className="font-display font-bold text-slate-800 dark:text-white leading-relaxed">
                  {interviewQuestions[activeInterviewIdx].q}
                </h4>

                {/* Reveal button */}
                <button
                  onClick={() => setRevealAnswer(!revealAnswer)}
                  className="px-4 py-2 bg-blue-500 text-white font-bold rounded-xl text-[10px] hover:bg-blue-600 transition"
                >
                  {revealAnswer ? 'Hide Expert Solution' : 'Reveal Expert Solution & Strategy'}
                </button>

                <AnimatePresence>
                  {revealAnswer && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="p-4 bg-white dark:bg-slate-950 border border-emerald-100 dark:border-slate-800 rounded-2xl text-[11px] leading-relaxed text-slate-600 dark:text-slate-300 font-medium space-y-1 overflow-hidden"
                    >
                      <span className="text-[9px] uppercase font-bold text-emerald-500 block">Expert Pathologist Advice</span>
                      <p>{interviewQuestions[activeInterviewIdx].a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Flip Controls */}
              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-[10px]">Review card before boards</span>
                <button
                  onClick={() => {
                    setActiveInterviewIdx((activeInterviewIdx + 1) % interviewQuestions.length);
                    setRevealAnswer(false);
                  }}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 rounded-xl transition font-bold"
                >
                  Next Interview Question →
                </button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
};
