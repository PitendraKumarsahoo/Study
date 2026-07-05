/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Folder, FolderOpen, BookOpen, Download, HelpCircle, ChevronRight, CheckCircle, Search, Info
} from 'lucide-react';

interface SubjectPrepListProps {
  onStartSubjectPractice: (subjectName: string) => void;
  triggerNotification: (title: string, message: string) => void;
  addXp: (xp: number) => void;
}

interface SubjectItem {
  id: string;
  name: string;
  category: 'Medical Lab Science' | 'General & Non-Technical';
  weightage: string;
  topics: string[];
  keyFact: string;
  sampleSummary: string;
}

export const SubjectPrepList: React.FC<SubjectPrepListProps> = ({
  onStartSubjectPractice,
  triggerNotification,
  addXp
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Medical' | 'General'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSubjectId, setExpandedSubjectId] = useState<string | null>(null);

  const subjects: SubjectItem[] = [
    // MEDICAL LAB SCIENCE
    {
      id: 'med_bio',
      name: 'Biology',
      category: 'Medical Lab Science',
      weightage: 'High (8-10 Qs)',
      topics: ['Cellular Structure & Organelles', 'Mitosis & Meiosis', 'Human Anatomy Systems', 'Tissues Classification'],
      keyFact: 'Fundamental foundation for understanding cellular staining patterns and histopathology preparations.',
      sampleSummary: 'The cell is the structural and functional unit of life. Cell membrane consists of a lipid bilayer with floating proteins (fluid mosaic model). Mitochondria is the powerhouse generating ATP via aerobic respiration.'
    },
    {
      id: 'med_micro',
      name: 'Microbiology',
      category: 'Medical Lab Science',
      weightage: 'Critical (15-20 Qs)',
      topics: ['Bacterial Staining (Gram, Acid-Fast)', 'Culture Media Preparation', 'Sterilization & Autoclaving Protocols', 'Systemic Bacteriology'],
      keyFact: 'Focus heavily on autoclaving parameters (121°C at 15 lbs for 15-20 mins) and selective culture medias.',
      sampleSummary: 'Autoclaving works on moist heat sterilization denaturing bacterial proteins. Selective media like MacConkey agar inhibits Gram-positive organisms via bile salts and crystal violet.'
    },
    {
      id: 'med_path',
      name: 'Pathology',
      category: 'Medical Lab Science',
      weightage: 'High (12-15 Qs)',
      topics: ['Cell Injury & Inflammatory Responses', 'Neoplasia & Benign Tumors', 'Urine Chemical Assays', 'Cerebrospinal Fluid Analysis'],
      keyFact: 'Understand urine chemical markers such as protein (sulfosalicylic acid test) and ketone bodies (Rothera\'s test).',
      sampleSummary: 'Acute inflammation is characterized by vascular changes, fluid exudation, and neutrophilic infiltration. Urine ketones are dominated by acetoacetic acid and beta-hydroxybutyric acid.'
    },
    {
      id: 'med_biochem',
      name: 'Biochemistry',
      category: 'Medical Lab Science',
      weightage: 'Critical (12-15 Qs)',
      topics: ['Enzymology (ALP, SGOT, SGPT)', 'Liver Function Tests (LFT)', 'Renal Function Tests (RFT)', 'Spectrophotometry Calibration'],
      keyFact: 'Study Jaffe\'s reaction for Serum Creatinine calculation and Westgard Quality Control rules.',
      sampleSummary: 'Jaffe\'s method utilizes alkaline picrate to produce a red-orange complex. Direct bilirubin is conjugated with glucuronic acid making it highly water-soluble.'
    },
    {
      id: 'med_hemat',
      name: 'Hematology',
      category: 'Medical Lab Science',
      weightage: 'Critical (15-18 Qs)',
      topics: ['Hemoglobin Estimation (Sahli & HiCN)', 'RBC/WBC Pipettes & Diluting Fluids', 'Anemia Classification', 'Coagulation Factors & PT/APTT'],
      keyFact: 'Cyanmethemoglobin (HiCN) is the gold standard measuring all hemoglobin forms except sulfhemoglobin.',
      sampleSummary: 'Turk\'s fluid contains 3% glacial acetic acid to lyse erythrocytes and gentian violet to stain leukocytes. PT measures the extrinsic pathway and is sensitive to Factor VII.'
    },
    {
      id: 'med_clinpath',
      name: 'Clinical Pathology',
      category: 'Medical Lab Science',
      weightage: 'High (10-12 Qs)',
      topics: ['Semen Analysis (Count & Motility)', 'Stool Examination for Ova & Parasites', 'Sputum Sputum collection & ZN smear', 'Body Fluids physical and cytological profiles'],
      keyFact: 'Semen liquefaction must take place within 30 minutes at room temperature before microscopic examination.',
      sampleSummary: 'Normal semen pH is alkaline (7.2 - 8.0). Stool physical properties like clay color indicates biliary obstruction, whereas black tarry stool suggests upper GI bleeding (melena).'
    },
    {
      id: 'med_bb',
      name: 'Blood Banking',
      category: 'Medical Lab Science',
      weightage: 'Critical (10-12 Qs)',
      topics: ['ABO & Rh Grouping forward/reverse anomalies', 'Coombs Test (Direct & Indirect)', 'Blood Bag Preservatives (CPDA-1, SAGM)', 'Transfusion Reaction investigation'],
      keyFact: 'CPDA-1 preserves whole blood for up to 35 days at 2-6°C. SAGM extends shelf life to 42 days.',
      sampleSummary: 'Direct Coombs test detects antibodies bound directly to red cell membranes in vivo. Indirect Coombs test detects circulating free serum antibodies in vitro.'
    },
    {
      id: 'med_immuno',
      name: 'Immunology',
      category: 'Medical Lab Science',
      weightage: 'Medium (8-10 Qs)',
      topics: ['Antigen-Antibody Interactions', 'ELISA methodology & types', 'Widal Test for Typhoid diagnosis', 'VDRL & RPR Syphilis agglutination'],
      keyFact: 'Widal test is a slide and tube agglutination test checking for O and H antibodies of Salmonella enterica.',
      sampleSummary: 'Widal O antigen titers > 1:160 indicate active typhoid infection. ELISA uses antibody-conjugated enzyme assays with substrates turning color indicating concentration.'
    },
    {
      id: 'med_parasit',
      name: 'Parasitology',
      category: 'Medical Lab Science',
      weightage: 'Medium (8-10 Qs)',
      topics: ['Life Cycle of Plasmodium (Malaria)', 'Entamoeba histolytica morphology', 'Wuchereria bancrofti (Filaria) thick smear', 'Stool Concentration Methods (Ether/Salt)'],
      keyFact: 'Collect blood for Filaria peripheral smears between 10 PM and 2 AM due to nocturnal periodicity.',
      sampleSummary: 'Plasmodium falciparum shows characteristic banana-shaped gametocytes in peripheral blood. Entamoeba histolytica cysts possess 1-4 nuclei with distinct chromatoid bars.'
    },
    {
      id: 'med_histo',
      name: 'Histopathology',
      category: 'Medical Lab Science',
      weightage: 'High (10-12 Qs)',
      topics: ['Tissue Fixation & Decalcification', 'Paraffin Wax Embedding (Dehydration/Clearing)', 'Microtome Knife Angles & Honing/Stropping', 'Hematoxylin & Eosin Staining schedule'],
      keyFact: '10% Neutral Buffered Formalin is the universal fixative. Microtome sections cut at 3-5 microns.',
      sampleSummary: 'Dehydration removes water via ascending alcohol concentrations. Clearing utilizes xylene as an intermediate solvent. Hematoxylin stains nuclei blue, while Eosin stains cytoplasm pink.'
    },
    {
      id: 'med_inst',
      name: 'Instrumentation',
      category: 'Medical Lab Science',
      weightage: 'Medium (6-8 Qs)',
      topics: ['Centrifuges and RPM math', 'Microscope optics & Oil Immersion', 'pH Meters Calibration', 'Automated Cell Counters (Impedance principle)'],
      keyFact: 'Calibration of pH meters utilizes standardized buffer solutions at pH 4.0, 7.0, and 9.2.',
      sampleSummary: 'Oil immersion lenses have a refractive index identical to glass (1.515), preventing light dispersion. Automated cell counters utilize electrical impedance to count cell pulses.'
    },
    {
      id: 'med_safety',
      name: 'Laboratory Safety',
      category: 'Medical Lab Science',
      weightage: 'Medium (5-7 Qs)',
      topics: ['Biomedical Waste Color Coding', 'Chemical Spills Management', 'Personal Protective Equipment (PPE)', 'First Aid for Acid/Alkali burns'],
      keyFact: 'Yellow bag is for infectious anatomical wastes. Red bag is for recyclable plastic tubing & syringes.',
      sampleSummary: 'BMW Guidelines state: Yellow bag is incinerated. Red bag undergoes autoclaving/microwaving. Blue boxes handle sharp glass vials, while translucent white boxes contain metal needles.'
    },
    {
      id: 'med_qc',
      name: 'Quality Control',
      category: 'Medical Lab Science',
      weightage: 'High (5-8 Qs)',
      topics: ['Internal & External Quality Assurance (EQAS)', 'Levey-Jennings Charts & Standard Deviation', 'Westgard Rules violation triage', 'Laboratory Audits accreditation (NABL)'],
      keyFact: 'NABL accreditation operates under the global ISO 15189 standard specifically for medical labs.',
      sampleSummary: 'Westgard Rule 1_2s is a warning flag. Rule 1_3s indicates a random error, whereas Rule 2_2s indicates systemic calibration shifts requiring troubleshooting.'
    },

    // GENERAL & NON-TECHNICAL
    {
      id: 'gen_comp',
      name: 'Computer Basics',
      category: 'General & Non-Technical',
      weightage: 'Medium (5 Qs)',
      topics: ['Hardware & Software Foundations', 'Operating Systems (Windows & Linux)', 'MS Office Suite (Word, Excel shortcuts)', 'Laboratory Information Management Systems (LIMS)'],
      keyFact: 'LIMS integrations track barcoded specimens, reducing human transcription errors.',
      sampleSummary: 'RAM is volatile primary memory. MS Excel represents a spreadsheet powerhouse where cells utilize formulas. Keyboard shortcut Ctrl+C copies while Ctrl+V pastes.'
    },
    {
      id: 'gen_eng',
      name: 'General English',
      category: 'General & Non-Technical',
      weightage: 'High (10 Qs)',
      topics: ['Active & Passive Voice', 'Direct & Indirect Speech', 'Prepositions & Conjunctions', 'Synonyms & Common Spelling errors'],
      keyFact: 'Strong mastery of medical terminologies and suffixes (e.g. -itis for inflammation, -osis for condition) is vital.',
      sampleSummary: 'Prepositions link nouns to pronouns. Example of passive voice: "A blood smear was prepared by the technician." Correct spelling: "Leukemia", "Platelet", "Centrifugation".'
    },
    {
      id: 'gen_reason',
      name: 'Reasoning',
      category: 'General & Non-Technical',
      weightage: 'Medium (5-10 Qs)',
      topics: ['Number & Letter Series', 'Coding-Decoding', 'Blood Relations charts', 'Syllogisms & Logical flows'],
      keyFact: 'Systematic practice of patterns reduces cognitive latency during the actual test environment.',
      sampleSummary: 'Syllogisms use deductive reasoning: "All cells are microscopic. All microscopic entities are tiny. Therefore, all cells are tiny."'
    },
    {
      id: 'gen_quant',
      name: 'Quantitative Aptitude',
      category: 'General & Non-Technical',
      weightage: 'High (10-15 Qs)',
      topics: ['Simplifications & Percentages', 'Profit, Loss & Discount formulas', 'Averages & Ratio Proportion', 'Time, Speed & Work variables'],
      keyFact: 'Formulas must be memorized to perform rapid calculations within the 120-minute exam window.',
      sampleSummary: 'Profit Percentage = (Profit / Cost Price) * 100. Average is the sum of quantities divided by the total number of items.'
    },
    {
      id: 'gen_awareness',
      name: 'General Awareness',
      category: 'General & Non-Technical',
      weightage: 'Medium (5-8 Qs)',
      topics: ['Indian Constitution basics', 'Famous scientific inventions & discoveries', 'National Parks & Wildlife sanctuaries', 'Economic planning & Five-Year plans'],
      keyFact: 'Penicillin was discovered by Alexander Fleming in 1928, revolutionizing bacterial infectious disease treatment.',
      sampleSummary: 'The Constitution of India was adopted on Nov 26, 1949 and came into force on Jan 26, 1950. Fundamental rights are enshrined in Part III.'
    },
    {
      id: 'gen_ca',
      name: 'Current Affairs',
      category: 'General & Non-Technical',
      weightage: 'High (8-10 Qs)',
      topics: ['Major national sports events', 'Bilateral scientific research treaties', 'New vaccine authorizations', 'Union Cabinet portfolios'],
      keyFact: 'Track WHO notifications and state health budgets continuously.',
      sampleSummary: 'Keep track of daily medical releases and global disease eradication timelines through specialized health modules.'
    },
    {
      id: 'gen_odisha_gk',
      name: 'Odisha General Knowledge',
      category: 'General & Non-Technical',
      weightage: 'High (10-12 Qs)',
      topics: ['History of Odisha & Maurya Empire contact', 'Geography: Mahanadi River & Chilika Lake', 'Art & Culture: Konark Temple & Jagannath Ratha Yatra', 'Odisha Government healthcare initiatives (Niramaya/Biju Swasthya Kalyan)'],
      keyFact: 'Biju Swasthya Kalyan Yojana (BSKY) provides universal cashless health insurance coverage across Odisha.',
      sampleSummary: 'Odisha (formerly Kalinga) was the site of the Kalinga War in 261 BC which converted Ashoka to Buddhism. Mahanadi is the largest river of Odisha. BSKY covers up to Rs. 5 Lakhs for males and Rs. 10 Lakhs for female family members.'
    }
  ];

  const filteredSubjects = subjects.filter(sub => {
    // category filter
    if (selectedCategory === 'Medical' && sub.category !== 'Medical Lab Science') return false;
    if (selectedCategory === 'General' && sub.category !== 'General & Non-Technical') return false;
    // search query filter
    return sub.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
           sub.topics.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
  });

  const toggleExpandSubject = (id: string) => {
    if (expandedSubjectId === id) {
      setExpandedSubjectId(null);
    } else {
      setExpandedSubjectId(id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Filters and search layout */}
      <div className="flex flex-col md:flex-row justify-between gap-4">
        
        {/* Search Input */}
        <div className="relative flex-grow max-w-md">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
            <Search size={16} />
          </span>
          <input
            type="text"
            placeholder="Search preparation subjects & topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 transition shadow-sm"
          />
        </div>

        {/* Category Toggles */}
        <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-xl w-max border border-slate-200/40 dark:border-slate-800/60">
          {(['All', 'Medical', 'General'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition ${
                selectedCategory === cat
                  ? 'bg-white dark:bg-slate-800 text-slate-800 dark:text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
              }`}
            >
              {cat === 'All' && 'All Subjects'}
              {cat === 'Medical' && 'Lab Science (13)'}
              {cat === 'General' && 'Non-Technical (7)'}
            </button>
          ))}
        </div>
      </div>

      {/* Grid folder list */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredSubjects.map((sub) => {
          const isExpanded = expandedSubjectId === sub.id;
          return (
            <div
              key={sub.id}
              className={`bg-white dark:bg-slate-950 border rounded-3xl transition-all ${
                isExpanded
                  ? 'border-blue-500 shadow-md ring-1 ring-blue-500/25 col-span-full'
                  : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-750 hover:shadow'
              }`}
            >
              {/* Header card area */}
              <div
                onClick={() => toggleExpandSubject(sub.id)}
                className="p-5 flex items-start gap-4 cursor-pointer"
              >
                <div className={`p-3 rounded-2xl transition-colors ${
                  isExpanded ? 'bg-blue-500 text-white' : 'bg-blue-50 dark:bg-slate-900 text-blue-600 dark:text-blue-400'
                }`}>
                  {isExpanded ? <FolderOpen size={20} /> : <Folder size={20} />}
                </div>

                <div className="flex-grow space-y-1">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">{sub.category}</span>
                    <span className="text-[10px] bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold px-2 py-0.5 rounded-full">
                      {sub.weightage}
                    </span>
                  </div>

                  <h4 className="font-display font-bold text-sm text-slate-800 dark:text-white leading-snug">
                    {sub.name}
                  </h4>
                  
                  <p className="text-[11px] text-slate-400 line-clamp-1">
                    Topics: {sub.topics.join(' • ')}
                  </p>
                </div>
              </div>

              {/* Collapsible content pane */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden border-t border-slate-100 dark:border-slate-800"
                  >
                    <div className="p-6 space-y-5 text-xs">
                      {/* Fact warning box */}
                      <div className="p-4 bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30 rounded-2xl flex items-start gap-2.5">
                        <Info size={16} className="text-amber-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <span className="font-bold text-amber-800 dark:text-amber-400 block text-[10px] uppercase">HOD Pro Tip</span>
                          <p className="text-slate-600 dark:text-slate-300 text-[11px] mt-0.5 leading-relaxed">{sub.keyFact}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Syllabus breakdown */}
                        <div className="space-y-3">
                          <h5 className="font-bold text-slate-800 dark:text-white uppercase tracking-wider text-[10px]">Curriculum Syllabus Chapters</h5>
                          <div className="space-y-2">
                            {sub.topics.map((t, idx) => (
                              <div key={idx} className="flex items-center gap-2 py-1.5 px-2.5 bg-slate-50 dark:bg-slate-900 rounded-xl">
                                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                                <span className="text-slate-700 dark:text-slate-200 font-medium">{t}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Summary Notes Sheet preview */}
                        <div className="space-y-3">
                          <h5 className="font-bold text-slate-800 dark:text-white uppercase tracking-wider text-[10px]">High-Yield Summary preview</h5>
                          <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                            <p className="text-slate-600 dark:text-slate-400 italic leading-relaxed">
                              "{sub.sampleSummary}"
                            </p>
                          </div>

                          <div className="flex gap-3 pt-2">
                            <button
                              onClick={() => {
                                onStartSubjectPractice(sub.name);
                                triggerNotification('Launching Topic Practice 🎯', `Loading clinical questions matching ${sub.name}.`);
                              }}
                              className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition flex items-center justify-center gap-1"
                            >
                              Practice Drill <HelpCircle size={14} />
                            </button>
                            
                            <button
                              onClick={() => {
                                addXp(30);
                                triggerNotification('Saved to Downloads 📂', `PDF summary notes for ${sub.name} compiled & saved.`);
                              }}
                              className="py-2.5 px-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold rounded-xl text-xs transition flex items-center gap-1"
                            >
                              Download Notes <Download size={14} />
                            </button>
                          </div>
                        </div>
                      </div>

                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};
