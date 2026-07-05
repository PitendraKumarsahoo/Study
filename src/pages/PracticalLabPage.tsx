/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import {
  Microscope, Sliders, BookOpen, AlertTriangle, Play, HelpCircle,
  FileText, Check, Download, Printer, Bookmark, Trash2, ArrowLeft,
  ChevronRight, Save, Upload, Sparkles, Award, ShieldAlert, Layers,
  Compass, RefreshCw, CheckCircle, CheckCircle2, Search, SlidersHorizontal, Plus
} from 'lucide-react';

interface Experiment {
  id: string;
  code: string;
  subjectId: string;
  subjectName: string;
  title: string;
  objective: string;
  introduction: string;
  principle: string;
  clinicalImportance: string;
  labApplication: string;
  materials: {
    apparatus: string[];
    glassware: string[];
    instruments: string[];
    reagents: string[];
  };
  samples: {
    requirements: string;
    patientPrep: string;
    collection: string;
    storage: string;
  };
  procedure: {
    step: number;
    text: string;
    purpose: string;
    safety: string;
    time: string;
  }[];
  observations: {
    normalRange: string;
    abnormalRange: string;
    interpretation: string;
    correlation: string;
    columns: string[];
    rows: Record<string, string>[];
  };
  errors: {
    title: string;
    description: string;
    troubleshoot: string;
  }[];
  safety: {
    precautions: string[];
    ppe: string[];
    wasteBinColor: 'Yellow' | 'Red' | 'Blue' | 'Black' | 'Green';
    wasteDesc: string;
  };
  memory: {
    mnemonic: string;
    mnemonicMeaning: string;
    trick: string;
    summary: string;
  };
  viva: {
    question: string;
    answer: string;
    difficulty: 'Basic' | 'Intermediate' | 'Advanced';
  }[];
  assessment: {
    mcqs: {
      question: string;
      options: string[];
      correctAnswerIndex: number;
      explanation: string;
    }[];
    shortQuestions: string[];
    longQuestions: string[];
    caseStudy: {
      scenario: string;
      questions: string[];
      guideline: string;
    };
  };
  microscopeSlideUrl?: string; // high res medical photo
  microscopeCells?: { name: string; x: number; y: number; desc: string }[];
}

// Full comprehensive mock data covering DMLT curriculum requirements
const mockExperiments: Experiment[] = [
  {
    id: 'exp_leishman',
    code: 'HEM-PR-01',
    subjectId: 'sub_hematology',
    subjectName: 'Hematology & Blood Banking',
    title: 'Preparation & Staining of Peripheral Blood Smear (Leishman\'s Stain)',
    objective: 'To prepare a high-quality wedge peripheral blood smear, stain it using Romanowsky-based Leishman\'s stain, and examine leukocyte and erythrocyte morphology under oil immersion.',
    introduction: 'The peripheral blood smear (PBS) is a fundamental clinical laboratory tool that provides a visual snapshot of circulating blood cells. Staining is mandatory because unstained cells are translucent under light microscopy.',
    principle: 'Leishman\'s stain is a Romanowsky-type stain containing absolute methyl alcohol, methylene blue (basic dye), and eosin (acidic dye). Methanol acts as a cell fixative. Methylene blue stains acidic cell components (nuclei, granules) dark purple/blue. Eosin stains basic cell components (hemoglobin, eosinophilic granules) pink/orange.',
    clinicalImportance: 'Essential for differential leukocyte count (DLC), diagnosing specific anemias (microcytic, macrocytic, hemolytic), identifying blood parasites (Plasmodium vivax, Microfilaria), and diagnosing leukemias.',
    labApplication: 'Performed on daily hematology benches, oncology wards, and emergency diagnostic laboratories.',
    materials: {
      apparatus: ['Clean grease-free slide spreaders', 'Staining rack', 'Pasteur pipette', 'Rubber teat', 'Lint-free lens paper'],
      glassware: ['Pre-cleaned glass slides (75x25mm)', 'Coplin jar (optional)', 'Graduated cylinder'],
      instruments: ['Compound Light Microscope with 100x oil immersion objective'],
      reagents: ['Leishman Stain Powder dissolved in absolute, acetone-free Methanol (0.15% w/v)', 'Phosphate Buffer solution (pH 6.8)', 'Cedarwood oil or liquid paraffin']
    },
    samples: {
      requirements: 'EDTA anticoagulated whole blood (ideally smeared within 2 hours of draw) or fresh capillary blood.',
      patientPrep: 'No fast required. Swab heel or fingertip with 70% isopropyl alcohol for capillary draws.',
      collection: 'Standard skin puncture (capillary) or venipuncture into purple-top EDTA tubes.',
      storage: 'Smear must be fixed within 4 hours. Unstained fixed slides can be stored at room temp for up to 48 hours.'
    },
    procedure: [
      {
        step: 1,
        text: 'Place a small drop of EDTA blood about 1 cm from the frosted end of a clean slide.',
        purpose: 'Establishes a uniform reservoir of sample for the spreading sweep.',
        safety: 'Wear powder-free nitrile gloves to prevent biological fluid contact.',
        time: '30 seconds'
      },
      {
        step: 2,
        text: 'Place the edge of a spreader slide in front of the blood drop at an angle of 30° to 45°, and draw it back until it touches the drop.',
        purpose: 'Allows capillary action to spread the blood drop evenly along the contact line of the spreader.',
        safety: 'Handle glass slides with care to avoid cuts from chipped edges.',
        time: '20 seconds'
      },
      {
        step: 3,
        text: 'Push the spreader forward smoothly and rapidly to create a thin wedge blood smear.',
        purpose: 'Forms a smear with a distinct head, body, and feathered edge containing monolayered cells.',
        safety: 'Ensure a smooth glide; jerky motions create transverse ridges of cell clusters.',
        time: '15 seconds'
      },
      {
        step: 4,
        text: 'Allow the smear to air dry completely. Do not blow or heat.',
        purpose: 'Dehydration stabilizes cell membranes before solvent fixation.',
        safety: 'Avoid direct inhalation of dried aerosol particulates.',
        time: '2 minutes'
      },
      {
        step: 5,
        text: 'Place slide on a staining rack and flood with Leishman stain. Leave for 2 minutes.',
        purpose: 'Allows acetone-free methanol in the stain to fix the cells to the glass slide and prevent lysis.',
        safety: 'Methanol is highly volatile and flammable. Perform away from open flames.',
        time: '2 minutes'
      },
      {
        step: 6,
        text: 'Add double the volume of phosphate buffer (pH 6.8) and gently blow to mix until a metallic greenish scum forms on top. Leave for 8 minutes.',
        purpose: 'Dilution ionizes the dye molecules. The pH 6.8 buffer triggers optimal staining of cell components.',
        safety: 'Wear protective goggles; do not splash ionized dye solution.',
        time: '8 minutes'
      },
      {
        step: 7,
        text: 'Wash the slide gently under a stream of running tap water or buffer. Wipe the back of the slide and dry.',
        purpose: 'Removes excess free dye from the smear and clears the background.',
        safety: 'Direct strong water jet on the feathered edge will wash away the blood smear.',
        time: '1 minute'
      }
    ],
    observations: {
      normalRange: 'Erythrocytes: Red-pink, central pallor 1/3. Neutrophils: 40-75%. Lymphocytes: 20-40%. Eosinophils: 1-6%. Monocytes: 2-10%. Basophils: 0-1%.',
      abnormalRange: 'Leukocytosis (Infections), Microcytic Hypochromic (Iron deficiency), Macrocytic (Vit B12 deficiency), Ring forms (Malaria).',
      interpretation: 'Healthy slide exhibits balanced erythrocyte indices and standard leukocyte differential percentage without toxic granulations.',
      correlation: 'Elevated neutrophils correlate with bacterial pyogenic infections; elevated eosinophils suggest active allergic or helminthic parasite loads.',
      columns: ['Cell Type', 'Nucleus Morphology', 'Cytoplasm Staining', 'Granule Color'],
      rows: [
        { 'Cell Type': 'Erythrocyte (RBC)', 'Nucleus Morphology': 'Anucleate (Empty)', 'Cytoplasm Staining': 'Orange-Pink', 'Granule Color': 'None' },
        { 'Cell Type': 'Neutrophil', 'Nucleus Morphology': '2-5 lobes, purple', 'Cytoplasm Staining': 'Pale Pink', 'Granule Color': 'Fine Violet-Pink' },
        { 'Cell Type': 'Eosinophil', 'Nucleus Morphology': 'Bilobed (Spectacle)', 'Cytoplasm Staining': 'Pale Blue', 'Granule Color': 'Coarse Orange-Red' },
        { 'Cell Type': 'Lymphocyte', 'Nucleus Morphology': 'Single large, deep blue', 'Cytoplasm Staining': 'Sky Blue rim', 'Granule Color': 'Generally none' }
      ]
    },
    errors: [
      {
        title: 'Water or Moisture in Methanol Stain',
        description: 'Methanol absorbs environmental humidity over time, leading to cell crenation, bubble rings, and stain precipitation.',
        troubleshoot: 'Keep stain bottles tightly stoppered. Use fresh absolute anhydrous methanol for preparation.'
      },
      {
        title: 'Smear too thick or short',
        description: 'Caused by high spreading angle (>45°), spreading too rapidly, or using too large a blood drop.',
        troubleshoot: 'Reduce angle to 30° for high hematocrit samples; use a small drop (~4mm diameter).'
      }
    ],
    safety: {
      precautions: [
        'Treat all blood specimens as potentially infectious (HBV, HIV, HCV risk).',
        'Wash hands immediately if biological contact occurs.'
      ],
      ppe: ['Laboratory coat', 'Nitrile gloves', 'Chemical safety goggles'],
      wasteBinColor: 'Yellow',
      wasteDesc: 'Biohazard infectious waste: contaminated swabs, lancets go into puncture-proof Yellow containers; slides are autoclaved or placed in disinfectant jars.'
    },
    memory: {
      mnemonic: 'N-L-M-E-B (Never Let Monkeys Eat Bananas)',
      mnemonicMeaning: 'Normal frequency hierarchy of Leukocytes in blood: Neutrophils > Lymphocytes > Monocytes > Eosinophils > Basophils.',
      trick: 'Acid stains Acidophiles (Eosin stains orange-red granules). Basic stains Basophiles (Methylene blue stains dark blue/purple nuclei).',
      summary: 'Wedge blood drop -> spread at 45° -> air dry -> Leishman fix (2m) -> Dilute buffer (8m) -> Rinse & dry.'
    },
    viva: [
      {
        question: 'Why is absolute methanol used in Leishman stain instead of methylated spirit?',
        answer: 'Absolute methanol is water-free and prevents red blood cell lysis. Methylated spirit contains water and trace denaturants which destroy cellular morphology.',
        difficulty: 'Basic'
      },
      {
        question: 'What is the exact purpose of the pH 6.8 buffer during Leishman staining?',
        answer: 'The pH of 6.8 is the critical neutral point of Romanowsky dyes. Below 6.6, cells stain excessively pink (acidic). Above 7.2, cells stain excessively blue-gray (basic). The pH 6.8 ensures balanced dye dissociation.',
        difficulty: 'Advanced'
      },
      {
        question: 'What causes "smudge cells" or basket cells on a stained smear?',
        answer: 'Smudge cells are ruptured leukocytes. They are artifactual when smear tension is high, but clinically significant in Chronic Lymphocytic Leukemia (CLL) due to increased fragile lymphocytes.',
        difficulty: 'Intermediate'
      }
    ],
    assessment: {
      mcqs: [
        {
          question: 'Which chemical acts as the cell-anchoring fixative in Leishman stain solution?',
          options: ['Formaldehyde', 'Absolute Methanol (Acetone-Free)', 'Glacial Acetic Acid', 'Ethanol'],
          correctAnswerIndex: 1,
          explanation: 'Absolute acetone-free methanol is the fixative component in Romanowsky stains, precipitating proteins rapidly to lock cell structure before buffer hydration.'
        },
        {
          question: 'If the phosphate buffer utilized is highly acidic (pH 6.0), what will be the visual outcome of the stained slide?',
          options: ['Cells will appear extremely blue-green', 'Cells will appear pale or abnormally bright red-pink', 'Cells will lyse and dissolve completely', 'Leukocyte nuclei will stain jet black'],
          correctAnswerIndex: 1,
          explanation: 'Acidic pH shifts Romanowsky dyes towards basic eosin uptake, resulting in bright red/pink erythrocytes and very faint pale leukocyte nuclei.'
        },
        {
          question: 'What is the characteristic nuclear lobe count of a normal mature Neutrophil?',
          options: ['1 lobe', '2 lobes', '2 to 5 lobes', 'More than 8 lobes'],
          correctAnswerIndex: 2,
          explanation: 'Mature segmented neutrophils typically exhibit a nucleus with 2 to 5 lobes connected by thin nuclear filaments.'
        }
      ],
      shortQuestions: [
        'Define capillary action in the context of smear preparation.',
        'List three common errors that lead to stain precipitation on glass slides.',
        'Contrast the wedge blood smear method with the coverslip method.'
      ],
      longQuestions: [
        'Explain the biochemical principle of Romanowsky stains, discussing the molecular interaction of methylene blue, azure, and eosin with cellular structures.',
        'Detail the step-by-step procedure of blood smear staining, indicating critical parameters, troubleshooting protocols for pH variation, and slide-reading patterns.'
      ],
      caseStudy: {
        scenario: 'A 45-year-old female presenting with severe fatigue and pallor has a complete blood count (CBC) showing Hemoglobin 7.2 g/dL. On Leishman-stained blood smear, the red blood cells appear small, with an expanded zone of central pallor exceeding half the cell diameter.',
        questions: [
          'What morphological terms describe the erythrocytes seen on this smear?',
          'What is the most likely clinical diagnosis for this patient?',
          'Name one additional biochemical test to confirm this diagnosis.'
        ],
        guideline: 'RBCs are Microcytic and Hypochromic, indicative of Iron Deficiency Anemia. Confirm with Serum Ferritin or Total Iron Binding Capacity (TIBC).'
      }
    },
    microscopeSlideUrl: 'https://images.unsplash.com/photo-1579154261294-887e3594e151?auto=format&fit=crop&q=80&w=1200',
    microscopeCells: [
      { name: 'Erythrocytes (RBCs)', x: 30, y: 40, desc: 'Biconcave disk-like cells without nucleus, staining reddish-pink.' },
      { name: 'Segmented Neutrophil', x: 50, y: 50, desc: 'Multi-lobed dark purple nucleus with light pink cytoplasm and fine granules.' },
      { name: 'Platelets (Thrombocytes)', x: 75, y: 35, desc: 'Small, blue-purple anucleate cytoplasmic fragments often clustered in grids.' },
      { name: 'Small Lymphocyte', x: 25, y: 65, desc: 'Spherical, dark purple condensed nucleus filling almost the entire light-blue cytoplasm.' }
    ]
  },
  {
    id: 'exp_urine_chem',
    code: 'PATH-PR-02',
    subjectId: 'sub_clin_path',
    subjectName: 'Clinical Pathology',
    title: 'Qualitative Detection of Reducing Sugars in Urine (Benedict\'s Test)',
    objective: 'To detect and semi-quantitatively estimate reducing sugars (such as glucose) in urine specimens utilizing Benedict\'s qualitative reagent.',
    introduction: 'Qualitative urinalysis is a pivotal clinical tool. Benedict\'s test remains the benchmark chemical method to check for glycosuria in resource-limited clinics and academic labs.',
    principle: 'On heating Benedict\'s reagent (cupric sulfate, sodium citrate, sodium carbonate) with urine, reducing sugars reduce blue cupric sulfate (Cu2+) to yellow/red insoluble cuprous oxide (Cu+), causing a distinct visual color change representing the sugar concentration.',
    clinicalImportance: 'Crucial screening method for Diabetes Mellitus, renal glycosuria, and genetic metabolic disorders like galactosemia in infants.',
    labApplication: 'Used as an inexpensive confirmatory backup or educational test in clinical pathology laboratory suites.',
    materials: {
      apparatus: ['Test tube holders', 'Bunsen burner or spirit lamp', 'Graduated pipettes', 'Boiling water bath', 'Test tube stand'],
      glassware: ['Borosilicate test tubes', 'Beakers', 'Reagent bottles'],
      instruments: ['Analytical weighing balance (for reagent prep)'],
      reagents: ['Benedict\'s Qualitative Reagent (comprising Cupric Sulfate, Trisodium Citrate, and Sodium Carbonate dissolved in distilled water)']
    },
    samples: {
      requirements: 'Freshly voided random or 2-hour postprandial urine sample.',
      patientPrep: 'No specific restrictions; ensure clean catch voiding.',
      collection: 'Clean sterile urine collection cup.',
      storage: 'Must be analyzed within 1 hour. If delayed, preserve sample at 2-8°C to prevent bacterial utilization of glucose.'
    },
    procedure: [
      {
        step: 1,
        text: 'Take exactly 5.0 mL of Benedict\'s qualitative reagent in a clean borosilicate test tube.',
        purpose: 'Ensures standard stoichiometric reagent volume for chemical reduction.',
        safety: 'Handle chemical reagent carefully. Benedict\'s reagent is alkaline and can irritate skin.',
        time: '30 seconds'
      },
      {
        step: 2,
        text: 'Add exactly 8 drops (or 0.5 mL) of well-mixed urine specimen to the tube.',
        purpose: 'Provides proper ratio of glucose reducing agents to the copper reagent.',
        safety: 'Dispose of sample transfer pipettes biohazardously.',
        time: '20 seconds'
      },
      {
        step: 3,
        text: 'Mix the contents thoroughly by gentle tapping.',
        purpose: 'Creates a homogeneous liquid phase for consistent heat transfer.',
        safety: 'Avoid splashing biological mix onto eyes.',
        time: '10 seconds'
      },
      {
        step: 4,
        text: 'Heat the test tube over a Bunsen burner flame or keep in a boiling water bath for exactly 3 minutes.',
        purpose: 'Boiling supplies the activation energy required for the redox reaction to proceed.',
        safety: 'Never point the open mouth of a heated test tube towards yourself or others. Boil gently to prevent spurting.',
        time: '3 minutes'
      },
      {
        step: 5,
        text: 'Allow the tube to cool in a stand. Observe the color change and precipitate formation.',
        purpose: 'Enables the cuprous oxide precipitate to stabilize, yielding clear visual color profiles.',
        safety: 'Hot glass tubes cause severe contact burns. Handle with test tube holder.',
        time: '5 minutes'
      }
    ],
    observations: {
      normalRange: 'Normal urine contains no detectable reducing sugars (blue, negative).',
      abnormalRange: 'Green (+), Yellow (++), Orange (+++), Brick-red (++++).',
      interpretation: 'Transition from blue to green represents trace levels (~0.5 g/dL); brick-red signifies heavy clinical glycosuria (>2.0 g/dL).',
      correlation: 'Persistent glycosuria with blood glucose >180 mg/dL (renal threshold) correlates strongly with untreated Diabetes Mellitus.',
      columns: ['Color Observed', 'Precipitate Profile', 'Approximate sugar conc.', 'Clinical Grading'],
      rows: [
        { 'Color Observed': 'Clear Blue', 'Precipitate Profile': 'No precipitate', 'Approximate sugar conc.': 'Nil / Absent', 'Clinical Grading': 'Negative (Normal)' },
        { 'Color Observed': 'Greenish-Blue', 'Precipitate Profile': 'Faint green precipitate', 'Approximate sugar conc.': '< 0.5 g/dL', 'Clinical Grading': 'Trace (±)' },
        { 'Color Observed': 'Yellow-Green', 'Precipitate Profile': 'Yellow sediment', 'Approximate sugar conc.': '0.5 to 1.0 g/dL', 'Clinical Grading': 'One Plus (1+)' },
        { 'Color Observed': 'Orange-Brown', 'Precipitate Profile': 'Dense orange precipitate', 'Approximate sugar conc.': '1.0 to 2.0 g/dL', 'Clinical Grading': 'Two Plus (2+)' },
        { 'Color Observed': 'Brick-Red', 'Precipitate Profile': 'Heavy red precipitate', 'Approximate sugar conc.': '> 2.0 g/dL', 'Clinical Grading': 'Three Plus / Four Plus' }
      ]
    },
    errors: [
      {
        title: 'Excessive urine volume added',
        description: 'Adding too much urine dilutes the cupric sulfate, yielding false positive green reactions due to creatinine or uric acid action.',
        troubleshoot: 'Do not exceed 8-10 drops of urine per 5 mL of Benedict\'s reagent.'
      },
      {
        title: 'Non-glucose reducing substances',
        description: 'Benedict\'s test is non-specific. Fructose, lactose, galactose, pentose, or drug metabolites like salicylates can trigger false positives.',
        troubleshoot: 'Perform Glucose Oxidase strip test (specific for glucose) to differentiate glucose from other reducing sugars.'
      }
    ],
    safety: {
      precautions: [
        'Always boil test tubes utilizing a test tube holder.',
        'Neutralize and dispose of used chemical reagents properly according to board protocol.'
      ],
      ppe: ['Safety coat', 'Latex gloves', 'Heat resistant gloves'],
      wasteBinColor: 'Yellow',
      wasteDesc: 'Biohazard urine waste and tube rinse go into Yellow chemical waste neutralizing jars.'
    },
    memory: {
      mnemonic: 'B-G-Y-O-R (Blue Grass Yields Orange Roses)',
      mnemonicMeaning: 'Benedict\'s color spectrum gradient: Blue (Neg) -> Green (1+) -> Yellow (2+) -> Orange (3+) -> Red (4+).',
      trick: 'Sodium Carbonate creates the mandatory alkaline medium. Sodium Citrate acts as a chelating stabilizer to keep copper from self-precipitating.',
      summary: '5mL Benedict + 8 drops Urine -> Mix -> Boil 3 mins -> Cool -> Read Color Precipitate.'
    },
    viva: [
      {
        question: 'What is the exact function of sodium citrate in Benedict\'s reagent?',
        answer: 'Sodium citrate acts as a chelating agent. It binds with cupric ions to prevent them from precipitating as cupric hydroxide in the highly alkaline carbonate environment.',
        difficulty: 'Intermediate'
      },
      {
        question: 'Why does a baby with galactosemia test positive with Benedict\'s test but negative with a dipstick?',
        answer: 'Benedict\'s test detects all reducing sugars including galactose. Urine reagent dipsticks utilize the specific glucose oxidase enzyme, which reacts only with glucose and ignores galactose.',
        difficulty: 'Advanced'
      },
      {
        question: 'What is the "renal threshold" for glucose, and what is its clinical significance?',
        answer: 'The renal threshold is the blood glucose level (~180 mg/dL) at which the kidney nephrons can no longer reabsorb glucose, causing it to spill into the urine (glycosuria).',
        difficulty: 'Basic'
      }
    ],
    assessment: {
      mcqs: [
        {
          question: 'Which compound acts as the chelating stabilizer in Benedict\'s reagent?',
          options: ['Cupric Sulfate', 'Sodium Citrate', 'Sodium Carbonate', 'Copper Oxide'],
          correctAnswerIndex: 1,
          explanation: 'Trisodium citrate acts as a complexing ligand to chelate copper ions, preventing spontaneous hydroxide precipitation in alkaline storage.'
        },
        {
          question: 'Which of the following urine components can cause a false-positive reaction in Benedict\'s test?',
          options: ['Urea', 'Creatinine & Vitamin C (Ascorbic Acid)', 'Sodium Chloride', 'Albumin protein'],
          correctAnswerIndex: 1,
          explanation: 'Large amounts of reducing agents like vitamin C (ascorbic acid), uric acid, or creatinine can reduce Benedict\'s reagent, mimicking glucose traces.'
        },
        {
          question: 'If a urine Benedict\'s test cools and shows a heavy brick-red precipitate, what is the approximate concentration of reducing sugar?',
          options: ['Less than 0.1 g/dL', 'Exactly 0.5 g/dL', 'Approximately 1.0 g/dL', 'Greater than 2.0 g/dL'],
          correctAnswerIndex: 3,
          explanation: 'A dense brick-red precipitate represents high-grade glycosuria, containing more than 2.0 grams of reducing sugar per deciliter.'
        }
      ],
      shortQuestions: [
        'Differentiate between qualitative and quantitative urinary sugar estimations.',
        'Explain why Benedict\'s test is non-specific for glucose.',
        'Define clean-catch midstream urine specimen collection.'
      ],
      longQuestions: [
        'Describe the detailed biochemical reaction mechanism of Benedict\'s test, the specific role of each chemical component in the reagent, and clinical significance in neonatal galactosemia screening.',
        'Design a diagnostic protocol to troubleshoot a suspected false-positive Benedict\'s test in a pregnancy urinalysis, utilizing alternative specific enzyme strip methods.'
      ],
      caseStudy: {
        scenario: 'A 2-week-old infant is brought to the SCB pediatric clinic presenting with vomiting, jaundice, and cataract development. Benedict\'s test on urine shows a yellow-orange precipitate, but the glucose strip test is completely negative.',
        questions: [
          'Explain the discrepancy between the Benedict\'s test and the dipstick result.',
          'What is the most likely metabolic enzyme disorder?',
          'What immediate dietary intervention is required?'
        ],
        guideline: 'Galactosemia. Galactose is a reducing sugar (Benedict positive) but is ignored by glucose-specific dipsticks. Needs immediate lactose-free formula feeding.'
      }
    },
    microscopeSlideUrl: 'https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?auto=format&fit=crop&q=80&w=1200'
  }
];

export const PracticalLabPage: React.FC = () => {
  const { currentPage, user, addXp, triggerNotification } = useApp();

  // Selected experiment, tab, and other clinical states
  const [selectedExpId, setSelectedExpId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'manual' | 'simulator' | 'anatomy' | 'observations' | 'safety' | 'viva' | 'assessment'>('manual');
  const [searchTerm, setSearchTerm] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');

  // Interactive Simulator States
  const [microscopeFocus, setMicroscopeFocus] = useState<number>(50); // slider 0-100 (50 is sharpest)
  const [microscopeMagnification, setMicroscopeMagnification] = useState<10 | 40 | 100>(10);
  const [selectedCellId, setSelectedCellId] = useState<number | null>(null);

  // Blood Typing interactive state (simulated slide agglutination)
  const [antiA_Agglutinated, setAntiA_Agglutinated] = useState<boolean | null>(null);
  const [antiB_Agglutinated, setAntiB_Agglutinated] = useState<boolean | null>(null);
  const [antiD_Agglutinated, setAntiD_Agglutinated] = useState<boolean | null>(null);

  // Urinary Benedict's simulator state (simulated tube heating)
  const [benedictTubeUrineDrops, setBenedictTubeUrineDrops] = useState<number>(0);
  const [benedictBoilingTime, setBenedictBoilingTime] = useState<number>(0); // in seconds
  const [isBenedictBoiling, setIsBenedictBoiling] = useState<boolean>(false);
  const [benedictColorOutcome, setBenedictColorOutcome] = useState<'blue' | 'green' | 'yellow' | 'brick_red'>('blue');

  // Equipment Anatomy Interactive states
  const [selectedAnatomyEquipment, setSelectedAnatomyEquipment] = useState<'microscope' | 'centrifuge' | 'hemocytometer'>('microscope');
  const [selectedAnatomyPart, setSelectedAnatomyPart] = useState<string>('eyepiece');

  // State for Practical Record Book (saved locally per experiment)
  const [recordBookNotes, setRecordBookNotes] = useState<string>('');
  const [recordBookTableRows, setRecordBookTableRows] = useState<Record<string, string>[]>([]);
  const [recordBookUploadedFile, setRecordBookUploadedFile] = useState<string | null>(null);
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);

  // MCQ assessment states
  const [selectedMcqAnswers, setSelectedMcqAnswers] = useState<Record<number, number>>({});
  const [mcqQuizSubmitted, setMcqQuizSubmitted] = useState<boolean>(false);
  const [mcqScore, setMcqScore] = useState<number>(0);

  // Spaced Repetition Reminders
  const [vivaRevealState, setVivaRevealState] = useState<Record<number, boolean>>({});

  // Admin Control Panel Toggle & States
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState<boolean>(false);
  const [adminExpTitle, setAdminExpTitle] = useState('');
  const [adminExpObjective, setAdminExpObjective] = useState('');
  const [adminExpSubject, setAdminExpSubject] = useState('sub_hematology');
  const [contributedPracticals, setContributedPracticals] = useState<any[]>([]);

  // Waste Disposal Matching Game state
  const [wasteBagItem, setWasteBagItem] = useState<{ name: string; correctBin: string } | null>(null);
  const [selectedWasteBin, setSelectedWasteBin] = useState<string | null>(null);
  const [wasteGameScore, setWasteGameScore] = useState<number>(0);

  const wasteGameItems = [
    { name: 'EDTA blood tubes (contaminated)', correctBin: 'Red' },
    { name: 'Used lancet needles', correctBin: 'Yellow' },
    { name: 'Urine clinical dipsticks', correctBin: 'Yellow' },
    { name: 'Disposable hand gloves', correctBin: 'Red' },
    { name: 'Glass slide (broken, disinfected)', correctBin: 'Blue' },
    { name: 'General office paper wrappers', correctBin: 'Black' }
  ];

  // Draw new waste game item
  const drawWasteItem = () => {
    const idx = Math.floor(Math.random() * wasteGameItems.length);
    setWasteBagItem(wasteGameItems[idx]);
    setSelectedWasteBin(null);
  };

  useEffect(() => {
    if (!wasteBagItem) drawWasteItem();
  }, [wasteBagItem]);

  const handleWasteBinSelect = (bin: string) => {
    if (!wasteBagItem) return;
    setSelectedWasteBin(bin);
    if (bin === wasteBagItem.correctBin) {
      setWasteGameScore(prev => prev + 10);
      addXp(20);
      triggerNotification('Correct Segregation! ♻️', `Safely deposited in the ${bin} bin. +20 XP`);
    } else {
      triggerNotification('Recontamination Alert ⚠️', `Error: ${wasteBagItem.name} should go to ${wasteBagItem.correctBin} bin!`);
    }
    setTimeout(drawWasteItem, 1500);
  };

  // Find selected experiment object
  const activeExp = mockExperiments.find(e => e.id === selectedExpId);

  // Sync state when active experiment changes
  useEffect(() => {
    if (activeExp) {
      const savedNotes = localStorage.getItem(`dmlt_pract_notes_${activeExp.id}`);
      setRecordBookNotes(savedNotes || '');
      setRecordBookTableRows(activeExp.observations.rows);
      setRecordBookUploadedFile(localStorage.getItem(`dmlt_pract_file_${activeExp.id}`));
      setIsBookmarked(localStorage.getItem(`dmlt_pract_bookmark_${activeExp.id}`) === 'true');
      
      // Reset quiz
      setSelectedMcqAnswers({});
      setMcqQuizSubmitted(false);
      setMcqScore(0);
      setVivaRevealState({});
      setActiveTab('manual');
      
      // Reset simulator values
      setMicroscopeFocus(35); // slightly out of focus
      setMicroscopeMagnification(10);
      setSelectedCellId(null);
      setBenedictTubeUrineDrops(0);
      setBenedictBoilingTime(0);
      setIsBenedictBoiling(false);
      setBenedictColorOutcome('blue');
    }
  }, [selectedExpId]);

  // Save student clinical notes
  const handleSaveNotes = () => {
    if (!activeExp) return;
    localStorage.setItem(`dmlt_pract_notes_${activeExp.id}`, recordBookNotes);
    addXp(30);
    triggerNotification('Record Saved 💾', 'Diagnostic lab notes updated in your digital logbook. +30 XP');
  };

  // Toggle bookmark
  const handleToggleBookmark = () => {
    if (!activeExp) return;
    const nextState = !isBookmarked;
    setIsBookmarked(nextState);
    localStorage.setItem(`dmlt_pract_bookmark_${activeExp.id}`, String(nextState));
    triggerNotification(
      nextState ? 'Experiment Bookmarked 🔖' : 'Bookmark Cleared',
      nextState ? 'Saved to your practical revision checklist.' : 'Removed from priority checklist.'
    );
  };

  // Simulated file upload for record book
  const handleFileDropSimulate = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!activeExp || !e.target.files?.[0]) return;
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64data = reader.result as string;
      localStorage.setItem(`dmlt_pract_file_${activeExp.id}`, base64data);
      setRecordBookUploadedFile(base64data);
      addXp(50);
      triggerNotification('Attachment Uploaded 📎', `Stored: ${file.name} inside clinical log file! +50 XP`);
    };
    reader.readAsDataURL(file);
  };

  // Urine Benedict's Heating simulation loops
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isBenedictBoiling) {
      timer = setInterval(() => {
        setBenedictBoilingTime(prev => {
          const next = prev + 1;
          if (next >= 12) {
            setIsBenedictBoiling(false);
            // Compute chemical color outcome based on volume of urine drops added
            if (benedictTubeUrineDrops === 0) {
              setBenedictColorOutcome('blue');
              triggerNotification('Reaction Incomplete ⚗️', 'Boiled blue reagent, but no sample drops were added!');
            } else if (benedictTubeUrineDrops < 3) {
              setBenedictColorOutcome('green');
              addXp(100);
              triggerNotification('Chemical Reaction Complete! 🟢', 'Copper is partially reduced. Result: Trace levels (+)');
            } else if (benedictTubeUrineDrops >= 3 && benedictTubeUrineDrops <= 6) {
              setBenedictColorOutcome('yellow');
              addXp(100);
              triggerNotification('Chemical Reaction Complete! 🟡', 'Copper is reduced. Result: High levels (2+)');
            } else {
              setBenedictColorOutcome('brick_red');
              addXp(150);
              triggerNotification('Heavy Reduction Complete! 🔴', 'Heavy glucose density detected. Result: Critical Glycosuria (4+)');
            }
            return 12;
          }
          return next;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isBenedictBoiling, benedictTubeUrineDrops]);

  // Submit MCQ Quiz
  const handleMcqSubmit = () => {
    if (!activeExp) return;
    let score = 0;
    activeExp.assessment.mcqs.forEach((q, idx) => {
      if (selectedMcqAnswers[idx] === q.correctAnswerIndex) {
        score++;
      }
    });
    setMcqScore(score);
    setMcqQuizSubmitted(true);
    addXp(score * 40);
    triggerNotification('Quiz Graded! 📝', `Scored: ${score}/${activeExp.assessment.mcqs.length}. Earned: +${score * 40} XP`);
  };

  // Mock Admin Experiment Creation
  const handleAdminCreateExp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminExpTitle.trim() || !adminExpObjective.trim()) {
      triggerNotification('Error', 'Please complete title and objective fields.');
      return;
    }
    const newContributed = {
      id: `exp_cont_${Date.now()}`,
      title: adminExpTitle,
      objective: adminExpObjective,
      subjectName: adminExpSubject === 'sub_hematology' ? 'Hematology & Blood Banking' : 'Clinical Pathology',
      status: 'Approved',
      version: '1.0.2',
      contributor: 'Instructor Pitendra Kumar'
    };
    setContributedPracticals([newContributed, ...contributedPracticals]);
    setAdminExpTitle('');
    setAdminExpObjective('');
    addXp(200);
    triggerNotification('Syllabus Updated! 📂', `Practicals database expanded: "${adminExpTitle}" approved.`);
  };

  // Filter experiments based on search & tab selectors
  const filteredExperiments = mockExperiments.filter(e => {
    const matchesSearch = e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          e.objective.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          e.materials.reagents.some(r => r.toLowerCase().includes(searchTerm.toLowerCase())) ||
                          e.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = subjectFilter === 'all' || e.subjectId === subjectFilter;
    return matchesSearch && matchesSubject;
  });

  if (currentPage !== 'practical_lab') {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="space-y-8 pb-24 text-slate-800 dark:text-slate-100"
    >
      {/* 1. TOP TITLE BANNER */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-800 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-lg border border-slate-700 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 text-blue-200 text-xs font-bold rounded-full border border-white/10 uppercase tracking-widest">
              <Microscope size={12} className="animate-pulse" />
              Clinical Lab Simulator Suite
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              DMLT Practical Hub
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl">
              India\'s advanced digital training workspace mapped completely to the Board of Medical Laboratory Technology, Odisha syllabus guidelines.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setIsAdminPanelOpen(!isAdminPanelOpen)}
              className="px-4 py-2.5 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-slate-200 rounded-xl text-xs font-bold flex items-center gap-2 transition"
            >
              <SlidersHorizontal size={14} />
              {isAdminPanelOpen ? 'Close Admin DB' : 'Admin Console'}
            </button>
            {selectedExpId && (
              <button
                onClick={() => setSelectedExpId(null)}
                className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg shadow-blue-500/20 transition-all"
              >
                <ArrowLeft size={14} />
                Dashboard List
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. ADMIN PORTAL TOGGLE WINDOW */}
      <AnimatePresence>
        {isAdminPanelOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-md"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <SlidersHorizontal className="text-blue-500" size={18} />
                  Syllabus Curator & Content Manager
                </h3>
                <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-mono font-bold text-[10px] rounded-md">
                  BOARD ADMIN MODE
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                <form onSubmit={handleAdminCreateExp} className="space-y-4">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Add New Practical Experiment
                  </h4>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-slate-400">Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Total Count of RBC using Hemocytometer"
                      value={adminExpTitle}
                      onChange={(e) => setAdminExpTitle(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-400">Subject Track</label>
                      <select
                        value={adminExpSubject}
                        onChange={(e) => setAdminExpSubject(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none transition"
                      >
                        <option value="sub_hematology">Hematology & Blood Bank</option>
                        <option value="sub_clin_path">Clinical Pathology</option>
                        <option value="sub_microbiology">Microbiology</option>
                        <option value="sub_biochem_1">Biochemistry</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-400">Board Approval</label>
                      <input
                        type="text"
                        disabled
                        value="Automated State Approval"
                        className="w-full px-3 py-2 text-xs bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-400 font-medium"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-slate-400">Clinical Objective</label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Enter clinical aim, specific volumes, reagents to utilize..."
                      value={adminExpObjective}
                      onChange={(e) => setAdminExpObjective(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition"
                  >
                    <Plus size={14} />
                    Approve and Inject to Syllabus
                  </button>
                </form>

                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Recent System Curations & Audit Trails
                  </h4>

                  <div className="bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-slate-100 dark:border-slate-800 p-4 space-y-3 max-h-[300px] overflow-y-auto">
                    {contributedPracticals.length === 0 ? (
                      <div className="text-center py-8 text-xs text-slate-400">
                        No custom experiments curated in this session. Add one utilizing the form.
                      </div>
                    ) : (
                      contributedPracticals.map((cp, idx) => (
                        <div key={idx} className="p-3 bg-white dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-900 flex justify-between items-start">
                          <div>
                            <p className="text-xs font-bold text-slate-800 dark:text-slate-100">{cp.title}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">{cp.subjectName} • v{cp.version}</p>
                            <span className="inline-block px-1.5 py-0.5 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 font-bold text-[9px] mt-1.5 rounded-md">
                              {cp.status}
                            </span>
                          </div>
                          <span className="text-[9px] text-slate-400 font-mono italic">{cp.contributor}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. WORKSPACE SECTIONS OR DASHBOARD GRID */}
      {!selectedExpId ? (
        <div className="space-y-8">
          {/* Bento-style dashboard stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 flex items-center gap-4">
              <div className="p-3 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 rounded-2xl">
                <Microscope size={22} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Practicals</p>
                <h3 className="font-display text-2xl font-black text-slate-800 dark:text-white mt-1">10</h3>
                <p className="text-[9px] text-slate-400 mt-0.5">Syllabus complete</p>
              </div>
            </div>

            <div className="p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 flex items-center gap-4">
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-2xl">
                <Award size={22} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Clinical EXP</p>
                <h3 className="font-display text-2xl font-black text-slate-800 dark:text-white mt-1">{user?.totalXp || 3850}</h3>
                <p className="text-[9px] text-slate-400 mt-0.5">Level 4 Technologist</p>
              </div>
            </div>

            <div className="p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 flex items-center gap-4">
              <div className="p-3 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-2xl">
                <CheckCircle2 size={22} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Completed Labs</p>
                <h3 className="font-display text-2xl font-black text-slate-800 dark:text-white mt-1">2 / 10</h3>
                <p className="text-[9px] text-slate-400 mt-0.5">8 experiments pending</p>
              </div>
            </div>

            <div className="p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 flex items-center gap-4">
              <div className="p-3 bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 rounded-2xl">
                <ShieldAlert size={22} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Viva Readiness</p>
                <h3 className="font-display text-2xl font-black text-slate-800 dark:text-white mt-1">85%</h3>
                <p className="text-[9px] text-slate-400 mt-0.5">High proficiency</p>
              </div>
            </div>
          </div>

          {/* Waste Segregation Mini-Game (Clinical Practice reinforcement) */}
          <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-3xl p-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <ShieldAlert className="text-amber-500 animate-bounce" size={18} />
                  BMWM (Biomedical Waste Management) Segregation Game
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Correctly discard laboratory materials according to state healthcare guidelines. High frequency topic in board examinations!
                </p>
              </div>
              <div className="px-3 py-1 bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 font-bold text-xs rounded-xl border border-amber-100 dark:border-amber-900">
                Score: {wasteGameScore} XP
              </div>
            </div>

            {wasteBagItem && (
              <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-850 flex flex-col sm:flex-row justify-between items-center gap-6">
                <div className="space-y-1.5 text-center sm:text-left">
                  <span className="text-[9px] uppercase tracking-wider font-bold text-slate-400">ITEM TO SEGREGATE</span>
                  <p className="text-base font-bold text-blue-600 dark:text-sky-400">{wasteBagItem.name}</p>
                </div>

                <div className="flex flex-wrap gap-2 justify-center">
                  {['Yellow', 'Red', 'Blue', 'Black'].map(bin => {
                    const colorClass = bin === 'Yellow' ? 'bg-yellow-400 text-yellow-950' :
                                       bin === 'Red' ? 'bg-red-500 text-white' :
                                       bin === 'Blue' ? 'bg-blue-600 text-white' : 'bg-slate-850 text-white';
                    return (
                      <button
                        key={bin}
                        onClick={() => handleWasteBinSelect(bin)}
                        className={`px-4 py-2 text-xs font-black rounded-xl border shadow-sm transition active:scale-95 ${colorClass}`}
                      >
                        {bin} Bin
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Filtering and list section */}
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'all', name: 'All Subjects' },
                  { id: 'sub_hematology', name: 'Hematology' },
                  { id: 'sub_clin_path', name: 'Clinical Pathology' },
                  { id: 'sub_microbiology', name: 'Microbiology' },
                  { id: 'sub_biochem_1', name: 'Biochemistry' }
                ].map(s => (
                  <button
                    key={s.id}
                    onClick={() => setSubjectFilter(s.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                      subjectFilter === s.id
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                        : 'bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {s.name}
                  </button>
                ))}
              </div>

              {/* Search input */}
              <div className="relative w-full md:w-80">
                <Search size={16} className="absolute left-3.5 top-3 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search experiments, reagents, codes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>
            </div>

            {/* Grid display of active experiments */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredExperiments.length === 0 ? (
                <div className="p-12 text-center text-xs text-slate-400 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl col-span-2">
                  No experiments matched your filter terms. Try adjusting filters or search query.
                </div>
              ) : (
                filteredExperiments.map(e => {
                  const savedBookmark = localStorage.getItem(`dmlt_pract_bookmark_${e.id}`) === 'true';
                  const savedNotes = localStorage.getItem(`dmlt_pract_notes_${e.id}`);
                  return (
                    <div
                      key={e.id}
                      className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between items-start gap-4 hover:shadow-md transition duration-300"
                    >
                      <div className="space-y-3.5 w-full">
                        <div className="flex justify-between items-start">
                          <span className="font-mono text-[10px] font-black tracking-wider text-blue-600 dark:text-sky-400 uppercase">
                            {e.code}
                          </span>
                          <div className="flex gap-1.5">
                            {savedBookmark && (
                              <span className="p-1 bg-amber-50 dark:bg-amber-950 text-amber-500 rounded-lg">
                                <Bookmark size={11} className="fill-amber-500" />
                              </span>
                            )}
                            {savedNotes && (
                              <span className="p-1 bg-blue-50 dark:bg-blue-950 text-blue-500 rounded-lg">
                                <FileText size={11} />
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <h4 className="font-display font-bold text-slate-900 dark:text-white text-base leading-tight">
                            {e.title}
                          </h4>
                          <p className="text-[11px] font-semibold text-slate-400">{e.subjectName}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                            {e.objective}
                          </p>
                        </div>
                      </div>

                      <div className="w-full flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px]">
                        <span className="font-semibold text-slate-400">
                          {e.procedure.length} interactive steps
                        </span>
                        <button
                          onClick={() => setSelectedExpId(e.id)}
                          className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl flex items-center gap-1 transition"
                        >
                          Launch Lab Simulation
                          <ChevronRight size={12} />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 4. MAIN EXPERIMENT SELECTED WORKSPACE */}
          {activeExp && (
            <>
              {/* Left Column - Progress, Memory Tools & Quick actions */}
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200 dark:border-slate-800 space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-2.5">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Control Panel</span>
                    <button
                      onClick={handleToggleBookmark}
                      className="p-1.5 text-slate-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/20 rounded-lg transition"
                    >
                      <Bookmark size={15} className={isBookmarked ? 'fill-amber-500 text-amber-500' : ''} />
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-2xl flex items-center gap-3">
                      <div className="p-2 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 rounded-xl">
                        <Compass size={16} />
                      </div>
                      <div>
                        <p className="text-[9px] font-bold text-slate-400 uppercase">SUBJECT TRACK</p>
                        <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{activeExp.subjectName}</p>
                      </div>
                    </div>

                    <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-2xl flex items-center gap-3">
                      <div className="p-2 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-xl">
                        <RefreshCw size={16} className="animate-spin" />
                      </div>
                      <div>
                        <p className="text-[9px] font-bold text-slate-400 uppercase">OFFLINE READY</p>
                        <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Active cached offline copy</p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      window.print();
                      addXp(20);
                      triggerNotification('Document Printed 🖨️', 'Simulated PDF log sheet download triggered.');
                    }}
                    className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition"
                  >
                    <Printer size={13} />
                    Export Laboratory Log PDF
                  </button>
                </div>

                {/* Memory Tools Widget */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200 dark:border-slate-800 space-y-4">
                  <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Sparkles className="text-amber-500" size={15} />
                    Lab Memory Mnemonics
                  </h4>

                  <div className="space-y-3 text-xs">
                    <div className="p-3 bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30 rounded-2xl space-y-1.5">
                      <p className="font-mono text-amber-700 dark:text-amber-400 font-black tracking-wide">
                        {activeExp.memory.mnemonic}
                      </p>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                        {activeExp.memory.mnemonicMeaning}
                      </p>
                    </div>

                    <div className="p-3 bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 rounded-2xl space-y-1">
                      <p className="font-bold text-blue-700 dark:text-blue-400">Professional Trick</p>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                        {activeExp.memory.trick}
                      </p>
                    </div>

                    <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-2xl space-y-1">
                      <p className="font-bold text-slate-700 dark:text-slate-300">One-Minute Revision</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                        {activeExp.memory.summary}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Tabs and Workspace views */}
              <div className="lg:col-span-8 space-y-6">
                {/* Visual Tab Selectors */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-1.5 border border-slate-200 dark:border-slate-800 flex flex-wrap gap-1">
                  {[
                    { id: 'manual', name: 'Study Manual', icon: BookOpen },
                    { id: 'simulator', name: 'Virtual Simulator', icon: Microscope },
                    { id: 'anatomy', name: 'Equipment Anatomy', icon: Layers },
                    { id: 'observations', name: 'Record Book', icon: FileText },
                    { id: 'safety', name: 'Lab Safety', icon: ShieldAlert },
                    { id: 'viva', name: 'Viva Training', icon: HelpCircle },
                    { id: 'assessment', name: 'Self-Assessment', icon: Award }
                  ].map(t => (
                    <button
                      key={t.id}
                      onClick={() => setActiveTab(t.id as any)}
                      className={`flex-1 min-w-[120px] px-3 py-2 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition ${
                        activeTab === t.id
                          ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                          : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      <t.icon size={13} />
                      {t.name}
                    </button>
                  ))}
                </div>

                {/* TAB 1: STUDY MANUAL */}
                {activeTab === 'manual' && (
                  <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-6 leading-relaxed">
                    <div className="space-y-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                      <span className="text-[10px] uppercase tracking-widest font-mono text-blue-600 dark:text-sky-400 font-black">
                        PRACTICAL OBJECTIVE
                      </span>
                      <h3 className="font-display text-lg font-black text-slate-900 dark:text-white">
                        {activeExp.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {activeExp.objective}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                        1. Introduction & Scientific Principle
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {activeExp.introduction}
                      </p>
                      <div className="p-4 bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 rounded-2xl">
                        <p className="text-xs font-bold text-blue-700 dark:text-blue-400 mb-1">Dye Principle:</p>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          {activeExp.principle}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                      <div className="space-y-3">
                        <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                          Clinical Diagnostics utility
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          {activeExp.clinicalImportance}
                        </p>
                      </div>

                      <div className="space-y-3">
                        <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                          Lab Bench application
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          {activeExp.labApplication}
                        </p>
                      </div>
                    </div>

                    {/* Step-by-step procedures detail view */}
                    <div className="space-y-4 pt-6 border-t border-slate-100 dark:border-slate-800">
                      <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                        <Play className="text-blue-600 fill-blue-600" size={14} />
                        Detailed Step-by-Step Laboratory Procedure
                      </h4>

                      <div className="space-y-3">
                        {activeExp.procedure.map((p, idx) => (
                          <div key={idx} className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl flex gap-3.5 items-start">
                            <span className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-xs shrink-0 mt-0.5">
                              {p.step}
                            </span>
                            <div className="space-y-2 text-xs">
                              <p className="font-bold text-slate-800 dark:text-slate-100 leading-normal">{p.text}</p>
                              <div className="flex flex-wrap gap-2 text-[10px] font-medium pt-1">
                                <span className="px-2 py-0.5 bg-blue-500/10 text-blue-600 dark:text-sky-400 rounded-md">
                                  Purpose: {p.purpose}
                                </span>
                                <span className="px-2 py-0.5 bg-rose-500/10 text-rose-600 rounded-md">
                                  Safety: {p.safety}
                                </span>
                                <span className="px-2 py-0.5 bg-slate-200 dark:bg-slate-800 text-slate-500 rounded-md">
                                  Est. Time: {p.time}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 2: VIRTUAL SIMULATOR */}
                {activeTab === 'simulator' && (
                  <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-6">
                    {activeExp.id === 'exp_leishman' && (
                      <div className="space-y-6">
                        <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
                          <h4 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                            <Microscope className="text-blue-600" size={18} />
                            Virtual Microscope Cellular Lens Focusing
                          </h4>
                          <p className="text-xs text-slate-400 mt-1">
                            Adjust coarse/fine knobs and select magnification settings to focus on specific Leishman-stained leukocytes.
                          </p>
                        </div>

                        {/* Interactive Screen stage */}
                        <div className="relative aspect-video rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-800 bg-slate-950">
                          <img
                            src={activeExp.microscopeSlideUrl}
                            alt="Microscope lens capture"
                            referrerPolicy="no-referrer"
                            style={{
                              filter: `blur(${Math.abs(microscopeFocus - 50) / 4}px) contrast(${100 + microscopeMagnification * 0.2}%)`,
                              transform: `scale(${1 + (microscopeMagnification - 10) / 45})`
                            }}
                            className="w-full h-full object-cover select-none transition-all duration-300"
                          />

                          {/* Cellular hotspot coordinate overlays (only visible when in focus) */}
                          {Math.abs(microscopeFocus - 50) < 15 && (
                            <div className="absolute inset-0 z-20 pointer-events-auto">
                              {activeExp.microscopeCells?.map((cell, idx) => (
                                <button
                                  key={idx}
                                  onClick={() => setSelectedCellId(idx)}
                                  className="absolute w-8 h-8 -translate-x-1/2 -translate-y-1/2 border-2 border-dashed border-sky-400 hover:border-solid hover:bg-sky-400/20 rounded-full flex items-center justify-center text-white text-[10px] font-bold shadow-md animate-pulse transition"
                                  style={{ left: `${cell.x}%`, top: `${cell.y}%` }}
                                >
                                  {idx + 1}
                                </button>
                              ))}
                            </div>
                          )}

                          {/* Focus Warning overlay */}
                          {Math.abs(microscopeFocus - 50) >= 15 && (
                            <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center text-white text-xs font-semibold select-none">
                              <span className="px-3 py-1.5 bg-black/60 rounded-xl flex items-center gap-1.5 border border-white/10">
                                <AlertTriangle size={14} className="text-amber-400" />
                                Lens is currently blurry. Adjust Fine Focus Knob below to stabilize cell structure.
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Adjuster controls */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850">
                          <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-400 uppercase flex justify-between">
                              <span>Microscope Focus Dial</span>
                              <span className="font-mono text-blue-600 dark:text-sky-400">Value: {microscopeFocus}</span>
                            </label>
                            <input
                              type="range"
                              min="0"
                              max="100"
                              value={microscopeFocus}
                              onChange={(e) => setMicroscopeFocus(Number(e.target.value))}
                              className="w-full accent-blue-600"
                            />
                            <div className="flex justify-between text-[9px] text-slate-400">
                              <span>Coarse Out</span>
                              <span className="font-bold text-emerald-500">Optimum Focus (50)</span>
                              <span>Coarse In</span>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">
                              Magnification Objective Lens
                            </label>
                            <div className="flex gap-2">
                              {([10, 40, 100] as const).map(mag => (
                                <button
                                  key={mag}
                                  onClick={() => setMicroscopeMagnification(mag)}
                                  className={`flex-1 py-2 text-xs font-black rounded-xl border transition ${
                                    microscopeMagnification === mag
                                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                                  }`}
                                >
                                  {mag}x {mag === 100 ? 'Oil Immersion' : ''}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Hotspot details readout */}
                        {selectedCellId !== null && activeExp.microscopeCells?.[selectedCellId] && (
                          <div className="p-4 bg-sky-50 dark:bg-sky-950/20 border border-sky-100 dark:border-sky-900/40 rounded-2xl space-y-1.5">
                            <h5 className="text-xs font-black text-sky-800 dark:text-sky-400 uppercase tracking-wide">
                              Slide Callout: {activeExp.microscopeCells[selectedCellId].name}
                            </h5>
                            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                              {activeExp.microscopeCells[selectedCellId].desc}
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    {activeExp.id === 'exp_urine_chem' && (
                      <div className="space-y-6">
                        <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
                          <h4 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                            <Sliders className="text-blue-600" size={18} />
                            Urinary Glycosuria Colorimetric Reduction simulation
                          </h4>
                          <p className="text-xs text-slate-400 mt-1">
                            Pipette Urine sample drops into Benedict\'s qualitative reagent, mix, boil, and observe physical color precipitates.
                          </p>
                        </div>

                        {/* Interactive Laboratory bench screen */}
                        <div className="p-6 bg-slate-950 rounded-2xl border border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center">
                          {/* Tube simulation display */}
                          <div className="space-y-3 flex flex-col items-center">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Reaction Well</span>
                            <div className="relative w-14 h-48 rounded-b-full border-4 border-slate-300/40 flex flex-col justify-end overflow-hidden shadow-inner">
                              <div
                                style={{
                                  height: '75%',
                                  backgroundColor: benedictColorOutcome === 'blue' ? '#2563eb' :
                                                   benedictColorOutcome === 'green' ? '#10b981' :
                                                   benedictColorOutcome === 'yellow' ? '#f59e0b' : '#dc2626'
                                }}
                                className="w-full transition-colors duration-1000 relative"
                              >
                                {isBenedictBoiling && (
                                  <div className="absolute inset-0 flex flex-wrap justify-center items-center pointer-events-none opacity-40">
                                    <div className="w-2 h-2 rounded-full bg-white animate-ping" />
                                    <div className="w-1.5 h-1.5 rounded-full bg-white animate-bounce" />
                                  </div>
                                )}
                              </div>
                            </div>
                            <span className="text-[11px] text-slate-300 font-bold">
                              Benedict Tube (5.0 mL)
                            </span>
                          </div>

                          {/* Pippeting buttons and indicators */}
                          <div className="space-y-4">
                            <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl space-y-1.5">
                              <p className="text-[10px] text-slate-400 uppercase font-black tracking-wide">Specimen Pipetted</p>
                              <p className="text-lg font-bold text-white">{benedictTubeUrineDrops} Drops</p>
                              <button
                                disabled={isBenedictBoiling}
                                onClick={() => {
                                  setBenedictTubeUrineDrops(prev => Math.min(prev + 1, 10));
                                  setBenedictColorOutcome('blue');
                                }}
                                className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-800 text-white font-bold rounded-lg text-xs"
                              >
                                Pipette 1 Drop Urine
                              </button>
                            </div>

                            <button
                              disabled={isBenedictBoiling || benedictTubeUrineDrops === 0}
                              onClick={() => {
                                setIsBenedictBoiling(true);
                                setBenedictBoilingTime(0);
                              }}
                              className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-800 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5"
                            >
                              <Play size={12} className="fill-white" />
                              Boil Reagent (3 Mins)
                            </button>
                          </div>

                          {/* Reaction timeline indicator */}
                          <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-center items-center h-full text-slate-300 space-y-3">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">RED-OX PROGRESS</span>
                            {isBenedictBoiling ? (
                              <div className="space-y-2">
                                <p className="text-xs font-bold text-amber-400 animate-pulse">Boiling in progress...</p>
                                <div className="w-24 bg-slate-800 h-2 rounded-full overflow-hidden">
                                  <div style={{ width: `${(benedictBoilingTime / 12) * 100}%` }} className="bg-amber-400 h-full" />
                                </div>
                              </div>
                            ) : (
                              <div className="space-y-1">
                                <p className="text-[11px] text-slate-400 font-medium">Outcome State:</p>
                                <p className="text-sm font-black uppercase text-white tracking-widest">{benedictColorOutcome}</p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* TAB 2.5: EQUIPMENT ANATOMY & OVERLAYS */}
                {activeTab === 'anatomy' && (
                  <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-6">
                    <div className="border-b border-slate-100 dark:border-slate-800 pb-3 flex flex-wrap justify-between items-center gap-2">
                      <div>
                        <h4 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                          <Layers className="text-blue-600" size={18} />
                          Clinical Equipment Interactive Anatomy
                        </h4>
                        <p className="text-xs text-slate-400 mt-1">
                          Select a fundamental DMLT diagnostic tool below to inspect components, click/hover hotspots, and study operating guidelines.
                        </p>
                      </div>

                      <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                        {(['microscope', 'centrifuge', 'hemocytometer'] as const).map(eq => (
                          <button
                            key={eq}
                            onClick={() => {
                              setSelectedAnatomyEquipment(eq);
                              setSelectedAnatomyPart(
                                eq === 'microscope' ? 'eyepiece' :
                                eq === 'centrifuge' ? 'rotor' : 'coverslip'
                              );
                              addXp(5);
                            }}
                            className={`px-3 py-1.5 text-[10px] font-extrabold rounded-lg transition-all cursor-pointer ${
                              selectedAnatomyEquipment === eq
                                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-sky-300 shadow-sm'
                                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
                            }`}
                          >
                            {eq === 'microscope' ? 'Microscope' :
                             eq === 'centrifuge' ? 'Centrifuge' : 'Hemocytometer'}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                      {/* Left: Schematic Layout with Clickable Overlays */}
                      <div className="md:col-span-6 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/60 rounded-2xl p-4 flex flex-col items-center justify-center relative aspect-square shadow-inner overflow-hidden min-h-[340px]">
                        <span className="absolute top-3 left-3 text-[10px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                          Interactive Blueprint View
                        </span>

                        {/* Microscope SVG */}
                        {selectedAnatomyEquipment === 'microscope' && (
                          <svg viewBox="0 0 100 100" className="w-full h-full max-h-[280px]">
                            {/* Base */}
                            <rect x="30" y="86" width="40" height="7" rx="2" fill="#334155" stroke="#1e293b" strokeWidth="1" />
                            {/* Light source */}
                            <circle cx="50" cy="83" r="5" fill="#f59e0b" className="animate-pulse" opacity="0.8" />
                            {/* Arm */}
                            <path d="M 32 86 C 20 70 20 40 40 22 C 45 18 47 13 46 8 L 48 8" fill="none" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
                            {/* Coarse knob */}
                            <circle cx="28" cy="70" r="5" fill="#1e293b" stroke="#334155" strokeWidth="1" />
                            <circle cx="28" cy="70" r="2.5" fill="#64748b" />
                            {/* Fine knob */}
                            <circle cx="33" cy="75" r="3.5" fill="#475569" stroke="#64748b" strokeWidth="1" />
                            {/* Objective Turret */}
                            <ellipse cx="50" cy="35" rx="10" ry="3.5" fill="#1e293b" />
                            {/* Objectives */}
                            <rect x="42" y="38" width="4" height="9" fill="#94a3b8" rx="1" />
                            <rect x="48" y="38" width="4" height="11" fill="#cbd5e1" rx="1" />
                            <rect x="54" y="38" width="4" height="13" fill="#0284c7" rx="1" />
                            {/* Stage */}
                            <rect x="34" y="52" width="32" height="3" rx="1" fill="#1e293b" />
                            {/* Condenser */}
                            <path d="M 46 55 L 54 55 L 52 61 L 48 61 Z" fill="#64748b" />
                            {/* Eyepiece tube */}
                            <rect x="48" y="10" width="4" height="14" fill="#64748b" />
                            {/* Eyepiece */}
                            <rect x="46" y="5" width="8" height="5" rx="1" fill="#0f172a" />

                            {/* Indicator Pointer lines */}
                            <line x1="50" y1="7" x2="38" y2="7" stroke="#38bdf8" strokeWidth="0.5" strokeDasharray="1" />
                            <line x1="50" y1="38" x2="38" y2="38" stroke="#38bdf8" strokeWidth="0.5" strokeDasharray="1" />
                            <line x1="50" y1="53" x2="28" y2="53" stroke="#38bdf8" strokeWidth="0.5" strokeDasharray="1" />
                            <line x1="50" y1="58" x2="32" y2="58" stroke="#38bdf8" strokeWidth="0.5" strokeDasharray="1" />
                          </svg>
                        )}

                        {/* Centrifuge SVG */}
                        {selectedAnatomyEquipment === 'centrifuge' && (
                          <svg viewBox="0 0 100 100" className="w-full h-full max-h-[280px]">
                            {/* Main Housing */}
                            <path d="M 18 84 L 82 84 L 76 38 L 24 38 Z" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
                            <rect x="25" y="84" width="50" height="4" fill="#475569" rx="1" />
                            {/* Lid open indicator */}
                            <ellipse cx="50" cy="38" rx="26" ry="5" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1" />
                            {/* Centrifugal Bowl */}
                            <ellipse cx="50" cy="54" rx="20" ry="12" fill="#1e293b" />
                            {/* Centrifuge Spindle */}
                            <circle cx="50" cy="54" r="3.5" fill="#cbd5e1" />
                            {/* Diagonal buckets */}
                            <line x1="50" y1="54" x2="36" y2="46" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" />
                            <line x1="50" y1="54" x2="64" y2="62" stroke="#e11d48" strokeWidth="4.5" strokeLinecap="round" />
                            {/* Control Area */}
                            <rect x="30" y="72" width="40" height="8" rx="2" fill="#1e293b" />
                            {/* Speed Dial */}
                            <circle cx="38" cy="76" r="2.5" fill="#64748b" />
                            {/* Timer Dial */}
                            <circle cx="62" cy="76" r="2.5" fill="#64748b" />
                          </svg>
                        )}

                        {/* Hemocytometer SVG */}
                        {selectedAnatomyEquipment === 'hemocytometer' && (
                          <svg viewBox="0 0 100 100" className="w-full h-full max-h-[280px]">
                            {/* Glass Plate */}
                            <rect x="15" y="25" width="70" height="50" rx="3" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
                            {/* Left Support Rail */}
                            <rect x="22" y="25" width="10" height="50" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.5" />
                            {/* Right Support Rail */}
                            <rect x="68" y="25" width="10" height="50" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.5" />
                            {/* Central counting platforms */}
                            <rect x="36" y="25" width="28" height="50" fill="#94a3b8" stroke="#475569" strokeWidth="0.5" opacity="0.6" />
                            {/* H-Moat Grooves */}
                            <rect x="33" y="25" width="3" height="50" fill="#475569" opacity="0.3" />
                            <rect x="64" y="25" width="3" height="50" fill="#475569" opacity="0.3" />
                            <rect x="33" y="48" width="34" height="4" fill="#475569" opacity="0.3" />
                            {/* Laser-etched ruling grids */}
                            <rect x="48" y="36" width="4" height="4" fill="none" stroke="#ef4444" strokeWidth="0.4" />
                            <rect x="48" y="60" width="4" height="4" fill="none" stroke="#ef4444" strokeWidth="0.4" />
                          </svg>
                        )}

                        {/* Clickable Hotspot Circles matching coordinates of anatomy items */}
                        {selectedAnatomyEquipment === 'microscope' && [
                          { id: 'eyepiece', x: 50, y: 7, label: '1' },
                          { id: 'objective_lens', x: 50, y: 38, label: '2' },
                          { id: 'stage', x: 50, y: 52, label: '3' },
                          { id: 'condenser', x: 50, y: 61, label: '4' },
                          { id: 'coarse_focus', x: 28, y: 70, label: '5' },
                          { id: 'fine_focus', x: 33, y: 75, label: '6' },
                          { id: 'light_source', x: 50, y: 83, label: '7' }
                        ].map(hot => (
                          <button
                            key={hot.id}
                            onClick={() => {
                              setSelectedAnatomyPart(hot.id);
                              addXp(2);
                            }}
                            className={`absolute w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-black border-2 transition-all cursor-pointer ${
                              selectedAnatomyPart === hot.id
                                ? 'bg-blue-600 border-white text-white scale-110 shadow-lg shadow-blue-500/30'
                                : 'bg-white border-blue-500 text-blue-600 hover:bg-blue-50 dark:bg-slate-800'
                            }`}
                            style={{ left: `${hot.x}%`, top: `${hot.y}%` }}
                          >
                            {hot.label}
                          </button>
                        ))}

                        {selectedAnatomyEquipment === 'centrifuge' && [
                          { id: 'rotor', x: 50, y: 54, label: '1' },
                          { id: 'tube_shield', x: 64, y: 62, label: '2' },
                          { id: 'speed_control', x: 38, y: 76, label: '3' },
                          { id: 'timer', x: 62, y: 76, label: '4' },
                          { id: 'safety_lock', x: 50, y: 38, label: '5' }
                        ].map(hot => (
                          <button
                            key={hot.id}
                            onClick={() => {
                              setSelectedAnatomyPart(hot.id);
                              addXp(2);
                            }}
                            className={`absolute w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-black border-2 transition-all cursor-pointer ${
                              selectedAnatomyPart === hot.id
                                ? 'bg-blue-600 border-white text-white scale-110 shadow-lg shadow-blue-500/30'
                                : 'bg-white border-blue-500 text-blue-600 hover:bg-blue-50 dark:bg-slate-800'
                            }`}
                            style={{ left: `${hot.x}%`, top: `${hot.y}%` }}
                          >
                            {hot.label}
                          </button>
                        ))}

                        {selectedAnatomyEquipment === 'hemocytometer' && [
                          { id: 'coverslip', x: 50, y: 20, label: '1' },
                          { id: 'moat', x: 33, y: 50, label: '2' },
                          { id: 'central_grid', x: 50, y: 48, label: '3' },
                          { id: 'loading_groove', x: 50, y: 78, label: '4' }
                        ].map(hot => (
                          <button
                            key={hot.id}
                            onClick={() => {
                              setSelectedAnatomyPart(hot.id);
                              addXp(2);
                            }}
                            className={`absolute w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-black border-2 transition-all cursor-pointer ${
                              selectedAnatomyPart === hot.id
                                ? 'bg-blue-600 border-white text-white scale-110 shadow-lg shadow-blue-500/30'
                                : 'bg-white border-blue-500 text-blue-600 hover:bg-blue-50 dark:bg-slate-800'
                            }`}
                            style={{ left: `${hot.x}%`, top: `${hot.y}%` }}
                          >
                            {hot.label}
                          </button>
                        ))}
                      </div>

                      {/* Right: Component Inspector Details */}
                      <div className="md:col-span-6 space-y-4">
                        <div className="bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40 rounded-2xl p-4">
                          <span className="text-[9px] font-bold text-blue-500 uppercase tracking-widest font-mono">
                            Current Instrument Overview
                          </span>
                          <h5 className="font-display font-black text-sm text-slate-800 dark:text-white mt-1">
                            {selectedAnatomyEquipment === 'microscope' ? 'Compound Light Microscope (Olympus CX21/CX23 class)' :
                             selectedAnatomyEquipment === 'centrifuge' ? 'Benchtop Clinical Centrifuge (Remi R-8C class)' :
                             'Improved Neubauer Counting Chamber (Rohem class)'}
                          </h5>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                            {selectedAnatomyEquipment === 'microscope' ? 'The absolute cornerstone of the Clinical Pathology and Hematology laboratory. Used for manual counts, morphology verification, parasitology, and urine sediment reviews.' :
                             selectedAnatomyEquipment === 'centrifuge' ? 'Used extensively for specimen pre-analytics. Separates blood into serum/plasma, and concentrates urinary sediments or body fluids through centrifugal force (RCF).' :
                             'A heavy-duty glass grid chamber used for counting circulating cellular components (WBCs, RBCs, Platelets) in blood, CSF, and synovial fluids.'}
                          </p>
                        </div>

                        {/* Anatomy Part details */}
                        <div className="space-y-3">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">
                            Selected component details
                          </span>

                          {(() => {
                            const activePart = (
                              selectedAnatomyEquipment === 'microscope' ? [
                                { id: 'eyepiece', name: 'Ocular Lens / Eyepiece (10x)', desc: 'The optical lens at the top of the microscope that the observer looks through. Typically magnifies the primary image by an additional 10x multiplier.', clinical: 'Enables double magnification when combined with objective lenses.', tip: 'Clean only in gentle circular swipes using optical lens paper. Regular tissues contain abrasive wood fibers that scratch lens coatings.' },
                                { id: 'objective_lens', name: 'Objective Lenses (4x, 10x, 40x, 100x)', desc: 'Primary magnification optics mounted on a revolving nosepiece. Objectives are color-coded: 4x (Red), 10x (Yellow), 40x (Blue), and 100x (White Oil Immersion).', clinical: 'Crucial for clinical hematology smears (DLC) and bacteriological examinations.', tip: 'Always ensure Cedarwood oil matches the glass refractive index precisely at 100x. Wipe off oil immediately with absolute alcohol or xylene after use.' },
                                { id: 'stage', name: 'Mechanical Stage & Spring Clip', desc: 'The sturdy flat platform holding the specimen. Features high-precision transverse and vertical coordinate gears.', clinical: 'Ensures micro-positioning and smooth scanning of clinical smears.', tip: 'Maintain dry. Spilled stains, blood, or oil left on the mechanical tracks can cause rust and slide jams.' },
                                { id: 'condenser', name: 'Substage Condenser & Iris Diaphragm', desc: 'Optical unit below the stage that concentrates light rays. The iris diaphragm restricts or expands the cone angle of light.', clinical: 'Controls numerical aperture (NA), illumination intensity, and specimen image contrast.', tip: 'For stained smears (DLC, Gram stain), keep the condenser raised to its peak with the diaphragm wide open. For unstained wet mounts, lower it and close the iris.' },
                                { id: 'coarse_focus', x: 28, y: 70, name: 'Coarse Focus Adjustment Knob', desc: 'The large outer coaxial dial used for broad initial specimen height tuning.', clinical: 'Quickly locates the specimen focal plane under low-power scanning.', tip: 'Never use coarse adjustment while using the 40x or 100x objectives. Doing so easily cracks cover slips and irreparably chips the expensive objective lenses!' },
                                { id: 'fine_focus', x: 33, y: 75, name: 'Fine Focus Adjustment Knob', desc: 'The small inner coaxial dial used for microscopically subtle height adjustments.', clinical: 'Enables high-power cell detail examinations like nuclear chromatin pattern scoping.', tip: 'Rotate smoothly and sparingly. Avoid cranking if you reach the gear end-stops.' },
                                { id: 'light_source', x: 50, y: 83, name: 'Halogen/LED Light Source', desc: 'Specially engineered high-intensity sub-stage illuminator with adjustable rheostat speed controls.', clinical: 'Supplies uniform light transmission through the specimen.', tip: 'Turn down the voltage dial before flipping the power switch to protect the filament from blowing.' }
                              ] : selectedAnatomyEquipment === 'centrifuge' ? [
                                { id: 'rotor', name: 'Fixed-Angle Spindle Rotor', desc: 'Precision-machined metal rotor head holding tubes at a fixed 45-degree slant relative to the shaft.', clinical: 'Generates up to 3000g of RCF to sediment solid cellular materials.', tip: 'CRITICAL: The rotor must always be symmetrically balanced! Never spin an odd number of tubes without adding a water balance blank opposite.' },
                                { id: 'tube_shield', name: 'Tube Shields & Rubber Cushions', desc: 'Durable composite sleeves or metal cups placed into rotor slots to house standard vacuum or test tubes safely.', clinical: 'Absorbs mechanical stresses to prevent tube breakage at 4000 RPM.', tip: 'Regularly remove rubber bottom cushions to clean accumulated debris or glass shards from broken tubes.' },
                                { id: 'speed_control', name: 'Tachometer / RPM Speed Governor', desc: 'Manual rotary potentiometers or digital feedback controllers limiting peak RPM.', clinical: 'Ensures clinical accuracy. E.g., blood coagulation tests require exact RPM for platelet poor plasma.', tip: 'Calibrate speed manually using a non-contact laser optical tachometer every 6 months.' },
                                { id: 'timer', name: 'Digital Count-Down Timer', desc: 'Automatic timer circuit that cuts motor current after a preset duration.', clinical: 'Secures separation times (standard serum separation is 10 minutes at 3000 RPM).', tip: 'Avoid adjusting the timer dial dynamically while the motor is drawing maximum start-up current.' },
                                { id: 'safety_lock', name: 'Specimen Lid & Safety Interlock', desc: 'A reinforced locking shield lid containing microswitch safety interrupt solenoids.', clinical: 'Prevents aerosol exposure and physical trauma from high-speed spinning parts.', tip: 'Never manually override or pry open the safety lock. Wait for the spindle to come to a absolute standstill before opening.' }
                              ] : [
                                { id: 'coverslip', name: 'Optically Flat Hemocytometer Cover Glass', desc: 'Specialized thick cover glass (0.4mm) with ground edges that rests directly over the counting chamber.', clinical: 'Establishes a precise, non-yielding 0.1 mm chamber depth above grid structures.', tip: 'Do not use standard flimsy coverslips. They sag, modifying the chamber volume and ruining mathematical count accuracy.' },
                                { id: 'moat', name: 'H-Shaped Moat (Drainage Groove)', desc: 'Deep fluid drainage trenches carved directly into the thick glass slide.', clinical: 'Isolates platforms and absorbs overflow of biological specimens.', tip: 'Ensure the moats remain dry and empty during the count. Liquid spillover alters the surface tension and depth.' },
                                { id: 'central_grid', name: 'Improved Neubauer Ruling Grid', desc: 'A micro-etched grid system consisting of 9 large squares (1mm x 1mm each). Center square is further divided into 25 medium squares.', clinical: 'Standard chamber for WBC counts (4 corner squares) and RBC/Platelet counts (center square).', tip: 'The standard counting volume under one large corner square is exactly 0.1 cubic millimeter (0.1 uL).' },
                                { id: 'loading_groove', name: 'V-Notch Specimen Loading Port', desc: 'An angled loading bevel designed to guide pipettes smoothly to the capillary junction.', clinical: 'Allows rapid, air-bubble free fluid introduction under the cover glass.', tip: 'Fill carefully. Touch a micropipette tip to the V-notch and let fluid creep across. Under-filling or over-filling requires cleaning and rebuilding.' }
                              ]
                            ).find(p => p.id === selectedAnatomyPart) || { name: 'Select a Part', desc: 'Click any hotspot on the diagram to see its details.', clinical: '', tip: '' };

                            return (
                              <motion.div
                                key={selectedAnatomyEquipment + selectedAnatomyPart}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3.5"
                              >
                                <div className="flex items-center gap-2">
                                  <span className="w-5 h-5 bg-blue-600 text-white font-black text-xs rounded-full flex items-center justify-center">
                                    ✓
                                  </span>
                                  <h6 className="font-display font-black text-xs text-slate-800 dark:text-white">
                                    {activePart.name}
                                  </h6>
                                </div>

                                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                                  {activePart.desc}
                                </p>

                                {activePart.clinical && (
                                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block font-mono">
                                      Clinical Laboratory Relevance
                                    </span>
                                    <p className="text-[10px] text-slate-600 dark:text-slate-300 font-medium mt-1">
                                      {activePart.clinical}
                                    </p>
                                  </div>
                                )}

                                {activePart.tip && (
                                  <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
                                    <span className="text-[9px] font-black text-yellow-700 dark:text-yellow-400 uppercase tracking-wider block font-mono">
                                      Critical DMLT Operating Instruction
                                    </span>
                                    <p className="text-[10px] text-yellow-800 dark:text-yellow-300 font-semibold mt-1 leading-snug">
                                      {activePart.tip}
                                    </p>
                                  </div>
                                )}
                              </motion.div>
                            );
                          })()}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 3: OBSERVATIONS & RECORD BOOK */}
                {activeTab === 'observations' && (
                  <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-6">
                    <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
                      <h4 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                        <FileText className="text-blue-600" size={18} />
                        Interactive Digital Record Book
                      </h4>
                      <button
                        onClick={handleSaveNotes}
                        className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center gap-1 shadow-md shadow-blue-500/10 transition-all"
                      >
                        <Save size={13} />
                        Save Record Entry
                      </button>
                    </div>

                    {/* Scientific observations tables */}
                    <div className="space-y-3">
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">1. Stated Calibration Ranges</p>
                      <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
                        <table className="w-full text-xs text-left">
                          <thead className="bg-slate-50 dark:bg-slate-950 text-[10px] font-bold uppercase text-slate-500 border-b border-slate-200 dark:border-slate-800">
                            <tr>
                              <th className="px-4 py-3">Metric Type</th>
                              <th className="px-4 py-3">Reference Range (Normal)</th>
                              <th className="px-4 py-3">Abnormal Threshold</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            <tr>
                              <td className="px-4 py-3 font-semibold">Reference Range Values</td>
                              <td className="px-4 py-3 text-emerald-600 dark:text-emerald-400 font-semibold">{activeExp.observations.normalRange}</td>
                              <td className="px-4 py-3 text-rose-600 dark:text-rose-400 font-semibold">{activeExp.observations.abnormalRange}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Interactive observation row data grids */}
                    <div className="space-y-3">
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">2. Experiment Record Rows</p>
                      <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
                        <table className="w-full text-xs text-left">
                          <thead className="bg-slate-50 dark:bg-slate-950 text-[10px] font-bold uppercase text-slate-500 border-b border-slate-200 dark:border-slate-800">
                            <tr>
                              {activeExp.observations.columns.map((c, idx) => (
                                <th key={idx} className="px-4 py-3">{c}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {recordBookTableRows.map((row, idx) => (
                              <tr key={idx}>
                                {activeExp.observations.columns.map((colName, cIdx) => (
                                  <td key={cIdx} className="px-4 py-3 font-medium text-slate-600 dark:text-slate-300">
                                    {row[colName]}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Rich text observation logs & attachments */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wide block">
                          Write Personal Diagnostic Notes
                        </label>
                        <textarea
                          rows={6}
                          value={recordBookNotes}
                          onChange={(e) => setRecordBookNotes(e.target.value)}
                          placeholder="Type personal cell sketches, procedure logs, or clinical observations here..."
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-2xl text-xs text-slate-850 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition leading-relaxed"
                        />
                      </div>

                      {/* Attachment upload slot */}
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wide block">
                          Upload Custom Diagrams / Lab Reports
                        </label>
                        <div className="border-2 border-dashed border-slate-200 dark:border-slate-850 rounded-2xl p-6 text-center flex flex-col justify-center items-center gap-3 bg-slate-50 dark:bg-slate-950/25">
                          <Upload className="text-slate-400" size={24} />
                          <div className="space-y-1">
                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Drag & Drop visual file here</p>
                            <p className="text-[10px] text-slate-400 font-medium">Supports PDF, PNG, JPG logs up to 10MB</p>
                          </div>
                          <label className="px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-[10px] font-bold cursor-pointer hover:bg-slate-50 transition shadow-sm">
                            Browse Local Files
                            <input
                              type="file"
                              accept="image/*,application/pdf"
                              onChange={handleFileDropSimulate}
                              className="hidden"
                            />
                          </label>
                        </div>

                        {recordBookUploadedFile && (
                          <div className="p-3 bg-blue-50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40 rounded-xl flex items-center justify-between">
                            <span className="text-[10px] text-blue-600 dark:text-sky-400 font-bold truncate">Attachment Saved (Offline Storage)</span>
                            <button
                              onClick={() => {
                                localStorage.removeItem(`dmlt_pract_file_${activeExp.id}`);
                                setRecordBookUploadedFile(null);
                                triggerNotification('Cleared Attachment', 'Logbook attachment has been removed.');
                              }}
                              className="p-1 hover:text-rose-500 rounded-lg"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 4: LAB SAFETY */}
                {activeTab === 'safety' && (
                  <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-6">
                    <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
                      <h4 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                        <ShieldAlert className="text-rose-500" size={18} />
                        Biosecurity precautions & Lab Safety Guidelines
                      </h4>
                      <p className="text-xs text-slate-400 mt-1">
                        Review standard diagnostic biosafety precautions to safeguard clinical personnel.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 leading-relaxed">
                      <div className="p-5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850 space-y-3">
                        <h5 className="font-display font-bold text-xs text-slate-800 dark:text-slate-100 uppercase tracking-widest flex items-center gap-1">
                          <CheckCircle className="text-emerald-500" size={14} />
                          PPE Checklist
                        </h5>
                        <ul className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                          {activeExp.safety.ppe.map((item, idx) => (
                            <li key={idx} className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850 space-y-3">
                        <h5 className="font-display font-bold text-xs text-slate-800 dark:text-slate-100 uppercase tracking-widest flex items-center gap-1">
                          <CheckCircle className="text-emerald-500" size={14} />
                          Universal Precautions
                        </h5>
                        <ul className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                          {activeExp.safety.precautions.map((p, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0 mt-1.5" />
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Waste bag bin color-codes highlight */}
                    <div className="p-5 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 rounded-2xl flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xs shrink-0 ${
                        activeExp.safety.wasteBinColor === 'Yellow' ? 'bg-yellow-400 text-yellow-950' :
                        activeExp.safety.wasteBinColor === 'Red' ? 'bg-red-500 text-white' : 'bg-slate-850 text-white'
                      }`}>
                        {activeExp.safety.wasteBinColor} Bin
                      </div>
                      <div className="space-y-1 text-xs">
                        <h5 className="font-bold text-rose-800 dark:text-rose-400">BMWM Biohazard Waste Guideline</h5>
                        <p className="text-slate-600 dark:text-slate-400 leading-normal">{activeExp.safety.wasteDesc}</p>
                      </div>
                    </div>

                    {/* Common Laboratory Errors list */}
                    <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                      <h5 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                        Common Errors, Mistakes & Troubleshooting Tips
                      </h5>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {activeExp.errors.map((err, idx) => (
                          <div key={idx} className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl space-y-2">
                            <h6 className="font-bold text-xs text-rose-600 dark:text-rose-400 uppercase tracking-wide">
                              {err.title}
                            </h6>
                            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                              {err.description}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal italic">
                              <span className="font-bold">Remedy:</span> {err.troubleshoot}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 5: VIVA TRAINING */}
                {activeTab === 'viva' && (
                  <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-6">
                    <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
                      <h4 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                        <HelpCircle className="text-blue-600" size={18} />
                        Interactive Practical Viva Preparation
                      </h4>
                      <p className="text-xs text-slate-400 mt-1">
                        High frequency state board examiners\' viva questions. Test your knowledge by revealing answers.
                      </p>
                    </div>

                    <div className="space-y-4">
                      {activeExp.viva.map((v, idx) => (
                        <div key={idx} className="p-5 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl space-y-3">
                          <div className="flex justify-between items-start">
                            <span className="font-mono text-[9px] uppercase tracking-wider bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-sky-400 font-black px-2 py-0.5 rounded-md">
                              {v.difficulty} Level
                            </span>
                            <span className="text-[10px] text-slate-400 font-bold">VIVA Q{idx + 1}</span>
                          </div>

                          <p className="text-xs font-bold text-slate-900 dark:text-slate-100 leading-normal">
                            {v.question}
                          </p>

                          <div className="space-y-2">
                            {!vivaRevealState[idx] ? (
                              <button
                                onClick={() => setVivaRevealState(prev => ({ ...prev, [idx]: true }))}
                                className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-[10px]"
                              >
                                Reveal Examiner Answer
                              </button>
                            ) : (
                              <motion.div
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl"
                              >
                                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                                  <span className="font-bold text-emerald-600 dark:text-emerald-400">Answer:</span> {v.answer}
                                </p>
                              </motion.div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 6: SELF-ASSESSMENT */}
                {activeTab === 'assessment' && (
                  <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-8">
                    <div className="border-b border-slate-100 dark:border-slate-800 pb-3 flex justify-between items-center">
                      <div>
                        <h4 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                          <Award className="text-blue-600" size={18} />
                          Qualitative Experiment Assessment
                        </h4>
                        <p className="text-xs text-slate-400 mt-1">
                          Solve these custom board and recruitment exam multiple-choice questions to test proficiency.
                        </p>
                      </div>
                      {mcqQuizSubmitted && (
                        <span className="px-3 py-1 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-sky-400 font-black text-xs rounded-xl">
                          Score: {mcqScore} / {activeExp.assessment.mcqs.length}
                        </span>
                      )}
                    </div>

                    {/* MCQ Questions layout */}
                    <div className="space-y-6">
                      {activeExp.assessment.mcqs.map((q, idx) => (
                        <div key={idx} className="space-y-3.5 p-5 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-3xl">
                          <p className="text-xs font-bold text-slate-900 dark:text-slate-100 leading-normal">
                            <span className="font-mono text-blue-600 dark:text-sky-400">Q{idx + 1}.</span> {q.question}
                          </p>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {q.options.map((opt, oIdx) => {
                              const isSelected = selectedMcqAnswers[idx] === oIdx;
                              const isCorrect = q.correctAnswerIndex === oIdx;
                              let btnClass = 'bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-650';
                              if (isSelected) btnClass = 'bg-blue-600 text-white border-blue-600';
                              if (mcqQuizSubmitted) {
                                if (isCorrect) btnClass = 'bg-emerald-500 text-white border-emerald-500';
                                else if (isSelected) btnClass = 'bg-rose-500 text-white border-rose-500';
                              }
                              return (
                                <button
                                  key={oIdx}
                                  disabled={mcqQuizSubmitted}
                                  onClick={() => setSelectedMcqAnswers(prev => ({ ...prev, [idx]: oIdx }))}
                                  className={`px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold text-left transition ${btnClass}`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>

                          {/* Rationale explanation readout */}
                          {mcqQuizSubmitted && (
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="p-3 bg-blue-50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 rounded-xl text-xs text-slate-500 dark:text-slate-400 leading-normal"
                            >
                              <span className="font-bold text-blue-700 dark:text-blue-400">Rationale:</span> {q.explanation}
                            </motion.div>
                          )}
                        </div>
                      ))}
                    </div>

                    {!mcqQuizSubmitted ? (
                      <button
                        onClick={handleMcqSubmit}
                        disabled={Object.keys(selectedMcqAnswers).length < activeExp.assessment.mcqs.length}
                        className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold rounded-2xl text-xs shadow-lg shadow-blue-500/10 transition-all"
                      >
                        Submit MCQ Sheet for Grading
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setSelectedMcqAnswers({});
                          setMcqQuizSubmitted(false);
                          setMcqScore(0);
                        }}
                        className="w-full py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold rounded-2xl text-xs transition"
                      >
                        Retake Practice Assessment
                      </button>
                    )}

                    {/* Short & Long Written practice questions */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-100 dark:border-slate-800">
                      <div className="space-y-3">
                        <h5 className="font-display font-bold text-xs text-slate-800 dark:text-slate-100 uppercase tracking-widest">
                          Short Questions Practice Set
                        </h5>
                        <ul className="space-y-2 list-disc pl-4 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                          {activeExp.assessment.shortQuestions.map((sq, idx) => (
                            <li key={idx}>{sq}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3">
                        <h5 className="font-display font-bold text-xs text-slate-800 dark:text-slate-100 uppercase tracking-widest">
                          Long Essays Practice Set
                        </h5>
                        <ul className="space-y-2 list-disc pl-4 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                          {activeExp.assessment.longQuestions.map((lq, idx) => (
                            <li key={idx}>{lq}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Case Study Block */}
                    <div className="p-5 bg-slate-50 dark:bg-slate-950 rounded-3xl border border-slate-100 dark:border-slate-850 space-y-3.5">
                      <h5 className="font-display font-bold text-xs text-slate-800 dark:text-slate-100 uppercase tracking-widest flex items-center gap-1">
                        <FileText className="text-blue-500" size={14} />
                        Clinical Laboratory Case Scenario Analysis
                      </h5>
                      <p className="text-xs text-slate-600 dark:text-slate-450 leading-relaxed">
                        {activeExp.assessment.caseStudy.scenario}
                      </p>

                      <div className="space-y-2.5">
                        <p className="text-[11px] font-bold text-slate-500">Case Study Questions:</p>
                        <ol className="list-decimal pl-4 text-xs text-slate-500 dark:text-slate-400 space-y-1">
                          {activeExp.assessment.caseStudy.questions.map((q, idx) => (
                            <li key={idx}>{q}</li>
                          ))}
                        </ol>
                      </div>

                      <div className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-500 dark:text-slate-400 leading-normal font-medium">
                        <span className="font-bold text-emerald-600 dark:text-emerald-400">Diagnosis Guideline:</span> {activeExp.assessment.caseStudy.guideline}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </motion.div>
  );
};
