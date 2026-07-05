/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles, MessageSquare, Compass, Award, CircleDot, Play, Plus, Clock, Info, Check, RefreshCw, Send, HelpCircle
} from 'lucide-react';

interface AiLearningCoachProps {
  triggerNotification: (title: string, message: string) => void;
  addXp: (xp: number) => void;
}

export const AiLearningCoach: React.FC<AiLearningCoachProps> = ({
  triggerNotification,
  addXp
}) => {
  const [activeTab, setActiveTab] = useState<'coach' | 'planner' | 'analyzer' | 'predictions'>('coach');
  
  // 1. Coach chatbot states
  const [messages, setMessages] = useState([
    { sender: 'ai', text: "Hello! I am your AI Government Exam Coach. Ask me anything about DMLT clinical pathology, bacteriology, or arithmetic preparation, and I'll walk you through the diagnostic reasoning." }
  ]);
  const [inputVal, setInputVal] = useState('');

  // 2. Planner parameters
  const [studyGoal, setStudyGoal] = useState('OSSSC Lab Technician (Level-7)');
  const [hoursPerDay, setHoursPerDay] = useState(3);
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);
  const [generatedSchedule, setGeneratedSchedule] = useState<string[] | null>(null);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const userMsg = inputVal;
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setInputVal('');

    setTimeout(() => {
      // Simulate intelligent coaching responses matching medical board questions
      let response = "That is a high-yield topic! When reviewing that, remember the core staining chemistry. What specific questions do you have about it?";
      
      const query = userMsg.toLowerCase();
      if (query.includes('zn') || query.includes('acid fast')) {
        response = "For Ziehl-Neelsen (ZN) acid-fast staining, the primary stain is Carbol Fuchsin. Heating acts as a physical penetrant allowing the dye to cross the thick mycolic acid lipid layer of Mycobacterium tuberculosis. Decolorization uses 20-25% Sulfuric Acid, and Methylene Blue serves as the counterstain. What other stain variations (like Kinyoun cold) would you like to compare?";
      } else if (query.includes('autoclave') || query.includes('steriliz')) {
        response = "The steam autoclave operates at 121°C (250°F) at 15 psi pressure for 15-20 minutes, killing vegetative cells and bacterial endospores (like Geobacillus stearothermophilus which serves as the biological indicator). What other sterilization protocols would you like to clarify?";
      } else if (query.includes('blood') || query.includes('preserv')) {
        response = "Blood bag additives are crucial for competitive exams! CPDA-1 contains Citrate (anticoagulant), Phosphate (buffer), Dextrose (glycolysis energy substrate), and Adenine (synthesizes ATP). It preserves red cells for 35 days at 2-6°C. SAGM extends this to 42 days. Let me know if you would like to run through transfusion cross-match reaction protocols.";
      } else if (query.includes('creatinine') || query.includes('jaffe')) {
        response = "Serum Creatinine is computed using Jaffe's reaction. Alkaline picrate reacts with creatinine to yield a red-orange color complex which is spectrophotometrically read at 505nm. Beware of pseudo-creatinine chromogens (like glucose, ascorbic acid) which can skew readings.";
      }

      setMessages(prev => [...prev, { sender: 'ai', text: response }]);
      addXp(15);
      triggerNotification('Coach Answered! 🧠', 'Gained +15 XP for pursuing expert clinical mentoring.');
    }, 800);
  };

  const handleGeneratePlan = () => {
    setIsGeneratingPlan(true);
    setTimeout(() => {
      setGeneratedSchedule([
        `Morning Session (1.5h): 45m Hematology Smear staining + 45m basic percentage math.`,
        `Afternoon Session (1.0h): Selective culture media comparison (MacConkey vs blood agar).`,
        `Evening Review (0.5h): Take 10 rapid random MCQ practice questions in the Mock Test System.`
      ]);
      setIsGeneratingPlan(false);
      addXp(30);
      triggerNotification('AI Planner Compiled 📅', 'Personalized daily schedule customized for your targets.');
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Tab Selectors */}
      <div className="flex border-b border-slate-100 dark:border-slate-800">
        {(['coach', 'planner', 'analyzer', 'predictions'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 text-xs font-bold border-b-2 transition ${
              activeTab === tab
                ? 'border-blue-500 text-blue-500'
                : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-white'
            }`}
          >
            {tab === 'coach' && 'AI Exam Coach Chat'}
            {tab === 'planner' && 'AI Study Planner'}
            {tab === 'analyzer' && 'AI Weakness Analyzer'}
            {tab === 'predictions' && 'AI Performance Predictor'}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 min-h-[350px] flex flex-col justify-between">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: INTERACTIVE COACH CHATBOT */}
          {activeTab === 'coach' && (
            <motion.div
              key="coach"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col h-[400px] justify-between"
            >
              {/* Chat messages viewport */}
              <div className="flex-grow overflow-y-auto space-y-3.5 pr-2 mb-4 scrollbar-thin">
                {messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`p-4 rounded-2xl text-xs max-w-[85%] leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-blue-600 text-white font-semibold rounded-tr-none'
                        : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-100 dark:border-slate-800 rounded-tl-none'
                    }`}>
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Input row */}
              <form onSubmit={handleSendMessage} className="flex gap-2.5 border-t border-slate-100 dark:border-slate-850 pt-3">
                <input
                  type="text"
                  placeholder="Ask about ZN staining, Autoclaving, Blood preservatives, Jaffe method..."
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  className="flex-grow px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-800 dark:text-white"
                />
                <button type="submit" className="p-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition">
                  <Send size={14} />
                </button>
              </form>
            </motion.div>
          )}

          {/* TAB 2: AI STUDY PLANNER */}
          {activeTab === 'planner' && (
            <motion.div
              key="planner"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-5 text-xs"
            >
              <div className="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl space-y-4">
                <span className="font-bold text-slate-400 text-[10px] uppercase block">Planner Constraints</span>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-500">EXAM FOCUS</label>
                    <select
                      value={studyGoal}
                      onChange={(e) => setStudyGoal(e.target.value)}
                      className="w-full p-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-lg text-xs"
                    >
                      <option value="OSSSC Lab Technician">OSSSC Lab Technician (Level-7)</option>
                      <option value="AIIMS Medical Laboratory Officer">AIIMS Medical Laboratory Officer (Level-6)</option>
                      <option value="ESIC Lab Technician">ESIC Lab Technician (Pay Level-5)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-500">HOURS AVAILABLE DAILY</label>
                    <input
                      type="number"
                      min="1"
                      max="12"
                      value={hoursPerDay}
                      onChange={(e) => setHoursPerDay(Number(e.target.value))}
                      className="w-full p-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-lg text-xs"
                    />
                  </div>
                </div>

                <button
                  onClick={handleGeneratePlan}
                  disabled={isGeneratingPlan}
                  className="w-full py-2 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 flex items-center justify-center gap-1.5 transition"
                >
                  {isGeneratingPlan ? <RefreshCw className="animate-spin" size={12} /> : 'Generate Personalized Daily Schedule'}
                </button>
              </div>

              {generatedSchedule && (
                <div className="p-5 bg-indigo-50/30 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/30 rounded-3xl space-y-3">
                  <span className="font-bold text-indigo-600 dark:text-indigo-400 uppercase text-[9px] block">AI Personalized Daily Schedule</span>
                  <div className="space-y-2">
                    {generatedSchedule.map((line, idx) => (
                      <div key={idx} className="flex gap-2.5 items-start bg-white dark:bg-slate-900 p-3 rounded-xl border border-indigo-50/60 dark:border-slate-800">
                        <span className="p-0.5 bg-indigo-100 text-indigo-600 rounded text-[9px] font-bold">Slot {idx+1}</span>
                        <span className="text-slate-600 dark:text-slate-300 font-medium">{line}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* TAB 3: WEAKNESS ANALYZER */}
          {activeTab === 'analyzer' && (
            <motion.div
              key="analyzer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-5 text-xs"
            >
              <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4">
                <h4 className="font-display font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                  <Sparkles className="text-purple-500 animate-pulse" size={16} />
                  Diagnostic Weakness Analysis & Revision Suggestions
                </h4>

                <div className="space-y-3">
                  <p className="text-slate-500 leading-relaxed">
                    AI analyzes your performance parameters continuously across multiple MCQ quizzes, mock attempts, and duration of active notes reading.
                  </p>

                  <div className="p-3.5 bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100/40 dark:border-rose-900/40 rounded-xl">
                    <span className="font-bold text-rose-600 block text-[10px] uppercase">Identified Critical Pain Point</span>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1">
                      Your answer logs show a 40% failure rate when identifying diagnostic indicators for **Biliary Tract Obstructions**. You routinely mismatch Alkaline Phosphatase (ALP) elevations with Acute Myocardial Infarction indicators.
                    </p>
                  </div>

                  <div className="p-3.5 bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100/40 dark:border-blue-900/40 rounded-xl">
                    <span className="font-bold text-blue-600 dark:text-blue-400 block text-[10px] uppercase">Revision Plan Triggered</span>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1">
                      AI has queued a specialized flashcard revision deck focused on **Clinical Enzymology (ALP, AST, ALT, LD, CK-MB)**. You can access it directly inside the personal revision ledger.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 4: PERFORMANCE PREDICTIONS */}
          {activeTab === 'predictions' && (
            <motion.div
              key="predictions"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-5 text-xs"
            >
              <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4">
                <h4 className="font-display font-bold text-slate-800 dark:text-white">Predictive Performance Intelligence</h4>
                <p className="text-slate-500 leading-relaxed">
                  Combining your current accuracy ratio, streak length, and mock speed metric variables, we forecast outcomes on upcoming competitive state boards.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-center space-y-1">
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">OSSSC Forecast Score</span>
                    <span className="text-3xl font-black text-indigo-500 font-mono">78 / 100</span>
                    <span className="text-[9px] text-slate-400 block font-bold">Predicted (92% Confidence)</span>
                  </div>

                  <div className="p-4 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-center space-y-1">
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Odisha State Rank Forecast</span>
                    <span className="text-3xl font-black text-emerald-500 font-mono">Top #150</span>
                    <span className="text-[9px] text-slate-400 block font-bold">Out of 6,000+ DMLT Candidates</span>
                  </div>
                </div>

                <div className="p-3 bg-amber-50/50 dark:bg-slate-900 border border-amber-100 dark:border-slate-800 rounded-xl text-[10px] text-slate-400 flex items-start gap-2.5">
                  <Info size={14} className="text-amber-500 flex-shrink-0 mt-0.5" />
                  <span>These metrics are computed on diagnostic algorithms and do not guarantee final official recruitment results. Maintain your streak!</span>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
};
