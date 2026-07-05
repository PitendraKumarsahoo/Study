/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StateCurriculum } from '../types/academic';

export const mockStatesList = [
  { id: 'odisha', name: 'Odisha (OSSSC Board)', code: 'OD' },
  { id: 'west_bengal', name: 'West Bengal (SMFWB Board)', code: 'WB' },
  { id: 'maharashtra', name: 'Maharashtra (MSBTE Board)', code: 'MH' },
  { id: 'tamil_nadu', name: 'Tamil Nadu (DME Board)', code: 'TN' },
];

export const mockStateCurriculums: Record<string, StateCurriculum> = {
  odisha: {
    stateId: 'odisha',
    stateName: 'Odisha (OSSSC Board)',
    subjects: [
      {
        id: 'sub_hem_bb_od',
        code: 'DMLT-102',
        name: 'Hematology & Blood Banking',
        year: 1,
        description: 'Analysis of blood cells, coagulation profiles, anemias, and blood transfusion protocols.',
        totalChapters: 2,
        completedChapters: 1,
        iconName: 'Droplet',
        colorTheme: 'red',
        practicalLabsCount: 2,
        overview: 'Comprehensive study of hematopoiesis, red and white cells pathologies, platelet aggregates, and safe transfusion procedures.',
        learningObjectives: [
          'Understand blood cells morphometry and lineages.',
          'Differentiate Sahli and Cyanmethemoglobin standards.',
          'Execute manual cell counting utilizing Hemocytometers.'
        ],
        laboratoryImportance: 'Core operational asset for diagnosing anemia, leukemias, and validating matching compatibility.',
        careerRelevance: 'Primary baseline competency for recruitment exams and clinical employment.',
        govtExamImportance: 'Comprises 30% of total state boards and OSSSC recruitment exam indices.',
        estimatedStudyTimeHours: 120,
        difficultyLevel: 'Medium',
        chapters: [
          {
            id: 'ch_hem_1_od',
            subjectId: 'sub_hem_bb_od',
            name: 'Introduction to Hematology & Blood Cells',
            order: 1,
            description: 'Definition, cellular components of blood, plasma, RBCs, WBCs, platelets, and functional overviews.',
            isCompleted: true,
            isBookmarked: false,
            difficulty: 'Easy',
            introduction: 'This chapter details cellular human blood constituents, plasma electrolytes, and bone marrow sites.',
            learningOutcomes: [
              'Distinguish red cells, white cells and thrombocytes.',
              'Explain basic developmental lineage lines.'
            ],
            theoryPlaceholder: '[Placeholder for Detailed Syllabus Theory Module]',
            importantTerms: [
              { term: 'Hematopoiesis', definition: 'Developmental generation of mature blood cells.' }
            ],
            medicalTerminology: [
              { term: 'Leukocytosis', definition: 'Abnormal elevation of total circulating leukocytes.' }
            ],
            laboratoryApplication: 'Interpreting blood indices and thin smears scans manually under microscope.',
            clinicalImportance: 'Preliminary assessment for anemias and septic leukocytosis cascades.',
            flowchartsPlaceholder: '[Flowchart: Cell lineage division paths]',
            tablesPlaceholder: '[Table: Normal physiological ranges across age cohorts]',
            diagramsPlaceholder: '[Diagram: Biconcave erythrocyte and leukocyte types]',
            summary: 'Blood comprises water-rich plasma carrying specialized functional cells manufactured in red marrow.',
            revisionNotes: 'Memorize blood counts: RBC 4.5-5.5 M/uL, WBC 4-11k/uL, Platelets 150-450k/uL.',
            memoryTricks: ['Never Let Monkeys Eat Bananas (WBC order: Neutrophil, Lymphocyte, Monocyte, Eosinophil, Basophil)'],
            commonMistakes: ['Confusing lavender EDTA tubes with blue Sodium Citrate tubes for coagulation profiles.'],
            importantPoints: ['EDTA chelates calcium to prevent in vitro clotting.', 'Methanol is the key fixative in Leishman stains.'],
            govtExamTips: ['OSSSC often queries manual Westergren ESR sodium citrate diluent ratio (1:4 ratio).'],
            previousYearQuestions: [
              { year: 2024, question: 'What is the principal site of adult hematopoiesis?', examName: 'OSSSC DMLT Exam' }
            ],
            subjectiveQuestions: ['Explain the erythrocyte maturation stages with labeled diagrams.'],
            practicalRelation: 'Guides manual smearing and Leishman staining procedures in practical labs.',
            references: ['Textbook of Medical Lab Technology, Sood Ramnik.'],
            pdfDownloadUrl: '#',
            topics: [
              {
                id: 'tp_hem_1_1',
                name: 'Composition & Functions of Blood',
                difficulty: 'Easy',
                timeRequiredMinutes: 30,
                isCompleted: true,
                simpleExplanation: 'Blood is our body fluid carrying oxygen, nutrients, and fighting infections.',
                detailedExplanation: 'Blood constitutes 7-8% of body weight, made of 55% liquid plasma and 45% formed elements (RBC, WBC, Platelets). It regulates pH, fluid volume, and temperature.',
                realLifeExample: 'Like transport trucks delivering oxygen parcels along a closed highway loop.',
                laboratoryExample: 'Centrifugation of EDTA whole blood separates it into plasma, buffy coat, and packed red cells.',
                clinicalExample: 'Dehydration leads to hemoconcentration, showing falsely elevated hematocrit levels.',
                commonErrors: ['Inadequate tube inversion right after blood draw, resulting in microscopic clots.'],
                frequentlyAskedQuestions: [
                  { question: 'What is normal blood pH?', answer: 'Strictly buffered between 7.35 and 7.45.' }
                ],
                importantFormulas: 'Hematocrit (Hct) % = (Packed Cell Volume / Total Blood Volume) x 100',
                medicalTerminology: [
                  { term: 'Hematocrit', definition: 'Volume percentage of RBCs in blood sample.' }
                ],
                importantDefinitions: ['Whole Blood: Liquid plasma and all cellular elements intact.'],
                flowchartPlaceholder: '[Flowchart: Plasma composition breakdown]',
                diagramPlaceholder: '[Diagram: RBC dimensions and biconcave shape]',
                imagePlaceholder: '[Image: Buffy coat layer inside microhematocrit capillary]',
                animationPlaceholder: '[Animation: Gaseous exchange across alveolar membranes]',
                revisionCard: 'Plasma = 55%, Cells = 45%. Normal pH = 7.35 - 7.45. Adult volume ~5L.',
                quickRecap: [
                  'Plasma carries proteins (Albumin, Globulin, Fibrinogen).',
                  'Erythrocytes transport oxygen via hemoglobin.'
                ],
                practiceMcq: {
                  question: 'Which protein maintains intravascular colloidal osmotic pressure?',
                  options: ['Fibrinogen', 'Albumin', 'Globulin', 'Prothrombin'],
                  correctAnswerIndex: 1,
                  explanation: 'Albumin is the most abundant plasma protein, maintaining osmotic pull to keep fluid inside blood vessels.'
                },
                subjectiveQuestion: {
                  question: 'List three main functions of human blood.',
                  sampleAnswer: '1. Transportation: Oxygen and carbon dioxide gas exchange. 2. Regulation: Buffering pH and maintaining core temperature. 3. Protection: WBC immune response and clotting cascade.'
                },
                subtopics: [
                  { id: 'subtp_1_1', name: 'Plasma Electrolytes', description: 'Detailed physiological balance of Na+, K+, Cl- ions.' }
                ]
              }
            ],
            practicals: [
              {
                id: 'pr_hem_1_1',
                title: 'Hemoglobin Estimation by Sahli\'s Method',
                aim: 'Determine hemoglobin concentration in blood utilizing Sahli\'s acid hematin comparator.',
                principle: 'Blood is treated with N/10 HCl, which lyses red cells and converts hemoglobin into brown acid hematin. Dilute with distilled water until it matches the standard comparator blocks.',
                apparatus: ['Sahli comparator box', 'Sahli graduated dilution tube', '20 uL pipette', 'Glass stirrer'],
                reagents: ['N/10 Hydrochloric Acid (HCl)', 'Distilled water'],
                procedure: [
                  'Fill Sahli tube to 2g mark with N/10 HCl.',
                  'Draw exactly 20 uL blood into pipette, wipe outer tip.',
                  'Discharge into tube, rinse pipette, stir.',
                  'Let stand for 10 minutes to complete acid conversion.',
                  'Add distilled water drop-by-drop with stirring until colors match.'
                ],
                observation: 'Gradual change from dark brown to amber matching the visual reference columns.',
                result: 'Hemoglobin concentration measured is 14.5 g/dL.',
                interpretation: 'Normal values: Male 13.5-17.5 g/dL, Female 12-15.5 g/dL. Lower indicates anemia.',
                precautions: [
                  'Wait full 10 minutes. Early matching produces falsely low results.',
                  'Ensure no air bubbles inside the 20uL blood pipette column.'
                ],
                commonErrors: ['Using quantitative Benedict\'s reagent instead of qualitative (unrelated test check).'],
                clinicalSignificance: 'Rapid, bedside screening of severe anemias and assessing donor suitability.',
                vivaQuestions: [
                  { question: 'Why wait 10 minutes?', answer: 'To allow at least 95% of hemoglobin to convert into acid hematin.' }
                ],
                marksDistribution: [
                  { item: 'Principle & Theory', marks: 10 },
                  { item: 'Technical Pipetting Execution', marks: 40 },
                  { item: 'Matching & Accuracy', marks: 20 },
                  { item: 'Viva Voce', marks: 30 }
                ],
                diagramPlaceholder: '[Diagram: Sahli comparator box visual setup]',
                photoPlaceholder: '[Photo: Pipette wipe angle demonstration]',
                videoPlaceholder: '[Video: Virtual walkthrough of color matching]',
                pdfPlaceholder: '[PDF: Printable Sahli protocol log]'
              }
            ],
            vivaPrep: [
              { question: 'What is the standard Sahli unit?', answer: 'g/dL or g% (grams per 100ml of blood).' }
            ],
            assignments: [
              {
                id: 'as_hem_1_1',
                title: 'Hematopoiesis Sites assignment',
                description: 'Write a comparative review on hematopoiesis sites between fetal and adult life.',
                questions: ['List three organ sites active in fetal life hematopoiesis.'],
                dueDate: '2026-07-15',
                maxMarks: 20
              }
            ],
            chapterTest: {
              id: 'ct_hem_1_1',
              title: 'Chapter 1 MCQ Assessment',
              timeLimitMinutes: 15,
              questions: [
                {
                  id: 'ct_q_1_1',
                  question: 'Which chemical fixative is present in Leishman Stain?',
                  options: ['Formalin', 'Methanol', 'Glacial acetic acid', 'Acetone'],
                  correctAnswerIndex: 1,
                  explanation: 'Leishman stain contains absolute methanol which acts as a quick chemical fixative for blood films.'
                }
              ]
            },
            revisionContent: 'Focus on normal WBC ratios, lifespan of RBCs (120 days), and platelet counts.',
            flashcards: [
              { id: 'fc_hem_1_1_f', front: 'What is the lifespan of a mature RBC?', back: 'Approximately 120 days.' }
            ]
          }
        ]
      },
      {
        id: 'sub_clin_path_od',
        code: 'DMLT-103',
        name: 'Clinical Pathology',
        year: 1,
        description: 'Routine examination of urine, semen, CSF, sputum, and other body fluids.',
        totalChapters: 1,
        completedChapters: 0,
        iconName: 'TestTube',
        colorTheme: 'blue',
        practicalLabsCount: 1,
        overview: 'Practical physical, chemical, and microscopical analyses of standard urine, CSF, and seminal fluids.',
        learningObjectives: [
          'Master routine physical urinalysis indices.',
          'Execute Benedict\'s and Sulfosalicylic acid tests.'
        ],
        laboratoryImportance: 'Immediate first-line diagnostics for metabolic and renal disease monitoring.',
        careerRelevance: 'Highly required routine skill in any pathology clinic or hospital stat lab.',
        govtExamImportance: 'Accounts for 20% of practical evaluation sheets in recruitment.',
        estimatedStudyTimeHours: 90,
        difficultyLevel: 'Easy',
        chapters: [
          {
            id: 'ch_cp_1_od',
            subjectId: 'sub_clin_path_od',
            name: 'Urinalysis Physical & Chemical Exam',
            order: 1,
            description: 'Detection of color, pH, specific gravity, proteins, and glucose.',
            isCompleted: false,
            isBookmarked: false,
            difficulty: 'Easy',
            introduction: 'Urinalysis is a classic, highly informative test tracking renal filtering and metabolic status.',
            learningOutcomes: [
              'Conduct volume, color, and density assays.',
              'Assess reducing sugars and proteins accurately.'
            ],
            theoryPlaceholder: '[Detailed Urinalysis Theory Content]',
            importantTerms: [
              { term: 'Glycosuria', definition: 'Presence of reducing sugars in urine.' }
            ],
            medicalTerminology: [
              { term: 'Anuria', definition: 'Urine excretion of less than 100 mL in 24 hours.' }
            ],
            laboratoryApplication: 'Daily screening of glucose in diabetic cohorts and protein levels in nephritis.',
            clinicalImportance: 'Critical baseline diagnostics for UTI, diabetes mellitus, and glomerulonephritis.',
            flowchartsPlaceholder: '[Flowchart: Routine urine processing sequence]',
            tablesPlaceholder: '[Table: Urine colors with corresponding clinical states]',
            diagramsPlaceholder: '[Diagram: Microscopic urine crystals (calcium oxalate, triple phosphate)]',
            summary: 'Urinalysis combines physical inspection, chemical reactions, and centrifugal sediment microscopy.',
            revisionNotes: 'Benedict color scores: Blue (0), Green (Trace, +), Yellow (Moderate, ++), Orange (+++), Brick Red (++++).',
            memoryTricks: ['Benedicts reagent goes from calm Blue sea to hot Brick-Red lava!'],
            commonMistakes: ['Reading strip reaction colors past 60 seconds, which gives false positive scores.'],
            importantPoints: ['Sulfosalicylic acid precipitates urinary proteins.', 'Fresh specimens must be used to preserve cell shapes.'],
            govtExamTips: ['OSSSC often questions Hay\'s sulfur test mechanism for detecting bile salts.'],
            previousYearQuestions: [
              { year: 2023, question: 'Which test detects urinary ketones?', examName: 'OSSSC DMLT Exam' }
            ],
            subjectiveQuestions: ['Explain physical and chemical urine examination methods in detail.'],
            practicalRelation: 'Baseline mandatory clinical test in diagnostic rosters.',
            references: ['Textbook of Medical Lab Technology, Godkar Praful.'],
            pdfDownloadUrl: '#',
            topics: [
              {
                id: 'tp_cp_1_1',
                name: 'Physical Examination of Urine',
                difficulty: 'Easy',
                timeRequiredMinutes: 20,
                isCompleted: false,
                simpleExplanation: 'Looking at urine volume, color, smell, and how clear or cloudy it appears.',
                detailedExplanation: 'Physical analysis measures volume (normal 1-2L/day), pale yellow amber color (urochrome), clear transparency, specific gravity (1.003-1.030) representing density, and pH (normal ~6.0).',
                realLifeExample: 'Observing clarity and intensity of color to gauge if your body needs water.',
                laboratoryExample: 'Reading urine density using a manual refractometer prism scale.',
                clinicalExample: 'A diabetic patient passing pale urine with extremely high density due to dissolved glucose.',
                commonErrors: ['Using urine that sat for hours at room temperature, which raises pH as urea breaks down.'],
                frequentlyAskedQuestions: [
                  { question: 'What pigment gives urine its color?', answer: 'Urochrome.' }
                ],
                importantFormulas: 'Refractometer temp correction: add 0.001 for every 3°C above calibration standard.',
                medicalTerminology: [
                  { term: 'Urochrome', definition: 'End-product pigment of hemoglobin metabolism giving yellow color.' }
                ],
                importantDefinitions: ['Polyuria: Excreting more than 2.5L urine in 24 hours.'],
                flowchartPlaceholder: '[Flowchart: Physical exam triage]',
                diagramPlaceholder: '[Diagram: Urinometer reading technique]',
                imagePlaceholder: '[Image: Fluid color samples representing hematuria vs jaundice]',
                animationPlaceholder: '[Animation: Renal tubule water osmosis]',
                revisionCard: 'Color = Pale yellow. Density = 1.003-1.030. Volume = 1-2L daily.',
                quickRecap: [
                  'Urine color shifts with concentration or drugs.',
                  'Specific gravity indicates renal concentrating capability.'
                ],
                practiceMcq: {
                  question: 'Which condition corresponds to a high specific gravity and highly concentrated urine?',
                  options: ['Dehydration', 'Diabetes Insipidus', 'Glomerulonephritis', 'Excess hydration'],
                  correctAnswerIndex: 0,
                  explanation: 'Dehydration prompts kidneys to reabsorb water, excreting highly concentrated urine with elevated specific gravity.'
                },
                subjectiveQuestion: {
                  question: 'Define specific gravity and list two common methods to determine it.',
                  sampleAnswer: 'Specific gravity measures the density of urine compared to distilled water. It is determined using: 1. Refractometer 2. Urinometer or Reagent test strips.'
                },
                subtopics: [
                  { id: 'subtp_cp_1', name: 'Urinometer temperature offsets', description: 'Applying math compensation offsets for cold climates.' }
                ]
              }
            ],
            practicals: [
              {
                id: 'pr_cp_1_1',
                title: 'Benedict\'s Test for Reducing Sugars',
                aim: 'Detect reducing sugars (glucose) in a given urine specimen.',
                principle: 'On heating urine with Benedict\'s copper reagent, glucose reduces cupric ions (Cu2+) to cuprous oxide (Cu+), forming a colored precipitate corresponding to the amount of reducing sugar present.',
                apparatus: ['Test tubes', 'Test tube holder', 'Bunsen burner', 'Pipette'],
                reagents: ['Benedict\'s Qualitative reagent'],
                procedure: [
                  'Take 5 mL of Benedict\'s reagent in a test tube.',
                  'Add 8 drops (0.5 mL) of urine.',
                  'Mix well and boil over a flame for 2 minutes.',
                  'Cool and observe the color precipitate.'
                ],
                observation: 'Shift from clear blue to green, yellow, or brick-red precipitate.',
                result: 'Brick-red precipitate formed, representing heavy glycosuria (>2 g/dL).',
                interpretation: 'Blue = Nil; Green = + (0.5%); Yellow = ++ (1%); Orange = +++ (1.5%); Brick-Red = ++++ (2%+).',
                precautions: [
                  'Do not add excessive urine, which can produce false positives due to phosphate precipitates.',
                  'Point the boiling test tube away from yourself and others.'
                ],
                commonErrors: ['Using Benedict\'s quantitative reagent which is calibrated for volumetric analysis instead of detection.'],
                clinicalSignificance: 'Rapid preliminary screening for Diabetes Mellitus.',
                vivaQuestions: [
                  { question: 'What is inside Benedict\'s reagent?', answer: 'Copper sulfate, sodium carbonate (alkaline medium), and sodium citrate (stabilizes copper ions).' }
                ],
                marksDistribution: [
                  { item: 'Concept & Setup', marks: 10 },
                  { item: 'Boiling Safety & Precision', marks: 40 },
                  { item: 'Result interpretation matching', marks: 20 },
                  { item: 'Viva responses', marks: 30 }
                ],
                diagramPlaceholder: '[Diagram: Tube colors from blue to red]',
                photoPlaceholder: '[Photo: Proper test tube boiling angle]',
                videoPlaceholder: '[Video: Virtual reaction of copper reduction]',
                pdfPlaceholder: '[PDF: Urinalysis manual sheet]'
              }
            ],
            vivaPrep: [
              { question: 'What is Rothera\'s test used for?', answer: 'To detect ketone bodies using sodium nitroprusside.' }
            ],
            assignments: [
              {
                id: 'as_cp_1_1',
                title: 'Urine Crystals assignment',
                description: 'Draw standard acidic and alkaline urine crystals.',
                questions: ['Sketch Calcium Oxalate envelope crystals.'],
                dueDate: '2026-07-25',
                maxMarks: 10
              }
            ],
            chapterTest: {
              id: 'ct_cp_1_1',
              title: 'Urine chemical assays test',
              timeLimitMinutes: 10,
              questions: [
                {
                  id: 'ct_cp_q_1_1',
                  question: 'Which test identifies urinary bile salts?',
                  options: ['Benedicts test', 'SSA test', 'Hay sulfur test', 'Rotheras test'],
                  correctAnswerIndex: 2,
                  explanation: 'Hay\'s sulfur test utilizes fine sulfur powder, which sinks if bile salts are present because they lower surface tension.'
                }
              ]
            },
            revisionContent: 'Focus on Benedicts reagent colors and specific gravity bounds.',
            flashcards: [
              { id: 'fc_cp_1_1_f', front: 'What crystal is shaped like a coffin lid in alkaline urine?', back: 'Triple Phosphate crystal.' }
            ]
          }
        ]
      }
    ]
  },
  west_bengal: {
    stateId: 'west_bengal',
    stateName: 'West Bengal (SMFWB Board)',
    subjects: [
      {
        id: 'sub_hem_wb',
        code: 'SMFWB-101',
        name: 'Basic Hematology',
        year: 1,
        description: 'SMFWB syllabus covering basic red cell indices, manual blood counts, and hematological metrics.',
        totalChapters: 1,
        completedChapters: 0,
        iconName: 'Droplet',
        colorTheme: 'rose',
        practicalLabsCount: 1,
        overview: 'Core West Bengal curriculum addressing general hematology, blood cells morphometry, and blood indices.',
        learningObjectives: ['Define cell indices calculations.', 'Distinguish cell sizes under SMFWB protocols.'],
        laboratoryImportance: 'Mandatory standard operational protocol in SMFWB certified laboratories.',
        careerRelevance: 'Qualification requirement for West Bengal government technician employment.',
        govtExamImportance: 'Heavily prioritized in SMFWB board evaluations.',
        estimatedStudyTimeHours: 100,
        difficultyLevel: 'Medium',
        chapters: [
          {
            id: 'ch_hem_wb_1',
            subjectId: 'sub_hem_wb',
            name: 'Blood Cell Morphology & Indices',
            order: 1,
            description: 'Red Cell indices (MCV, MCH, MCHC) and mature WBC microscopic outlines.',
            isCompleted: false,
            isBookmarked: false,
            difficulty: 'Medium',
            introduction: 'Understanding erythrocyte indices and cell measurements.',
            learningOutcomes: ['Calculate MCV, MCH, and MCHC', 'Define normal cell size index ranges.'],
            theoryPlaceholder: '[SMFWB Basic Hematology Module Theory Content]',
            importantTerms: [{ term: 'MCV', definition: 'Mean Cell Volume, indicating average size of erythrocyte.' }],
            medicalTerminology: [{ term: 'Microcytosis', definition: 'Abnormally small red blood cells.' }],
            laboratoryApplication: 'Investigating macrocytic and microcytic anemias from calculated values.',
            clinicalImportance: 'Direct differential diagnostics of anemias.',
            flowchartsPlaceholder: '[Flowchart: Index calculation steps]',
            tablesPlaceholder: '[Table: Normal index parameters]',
            diagramsPlaceholder: '[Diagram: Red cell diameter comparisons]',
            summary: 'Erythrocyte indices offer quantifiable morphology measures aiding diagnostic triage.',
            revisionNotes: 'MCV = (Hct% x 10) / RBC count (in millions/uL). Normal range ~80-100 fL.',
            memoryTricks: ['M-C-V represents volume, measured in femtoliters.'],
            commonMistakes: ['Confusing hematocrit percentage units with absolute cells counts during index calculations.'],
            importantPoints: ['MCV measures average red cell volume.', 'MCH measures average hemoglobin mass per cell.'],
            govtExamTips: ['State board frequently asks for calculation formulas of MCHC.'],
            previousYearQuestions: [{ year: 2024, question: 'What is the formula for calculating MCHC?', examName: 'SMFWB Board Examination' }],
            subjectiveQuestions: ['Derive the mathematical formulas for MCV, MCH, and MCHC with their normal ranges.'],
            practicalRelation: 'Corresponds with manual hematocrit centrifugations.',
            references: ['SMFWB Official Syllabus Handbook v1'],
            pdfDownloadUrl: '#',
            topics: [
              {
                id: 'tp_wb_1',
                name: 'Erythrocyte Indices Calculation',
                difficulty: 'Medium',
                timeRequiredMinutes: 30,
                isCompleted: false,
                simpleExplanation: 'Indices are math formulas that tell us the average size of a red cell and how much hemoglobin is inside it.',
                detailedExplanation: 'Erythrocyte indices comprise Mean Cell Volume (MCV, normal 80-100 fL), Mean Cell Hemoglobin (MCH, normal 27-32 pg), and Mean Cell Hemoglobin Concentration (MCHC, normal 32-36 g/dL). They are calculated using hemoglobin, hematocrit, and red cell counts.',
                realLifeExample: 'Measuring the average weight and volume of apples in a delivery crate.',
                laboratoryExample: 'Computing MCHC from automated hemoglobinometer figures.',
                clinicalExample: 'A patient with an MCV of 65 fL is diagnosed with microcytic anemia, likely Iron Deficiency.',
                commonErrors: ['Using incorrect decimals during calculation.'],
                frequentlyAskedQuestions: [{ question: 'What unit measures MCH?', answer: 'Picograms (pg).' }],
                importantFormulas: 'MCH (pg) = (Hb g/dL x 10) / RBC (M/uL)',
                medicalTerminology: [{ term: 'Normocytic', definition: 'Cells having normal cell volume and diameter.' }],
                importantDefinitions: ['fL: Femtoliter, 10^-15 of a Liter.'],
                flowchartPlaceholder: '[Calculation workflow matrix]',
                diagramPlaceholder: '[RBC diameter representation]',
                imagePlaceholder: '[Blood smear showing hypochromic cells]',
                animationPlaceholder: '[Red cell volume swelling mechanics]',
                revisionCard: 'MCV: 80-100 fL. MCH: 27-32 pg. MCHC: 32-36 g/dL.',
                quickRecap: ['Calculate volume first.', 'MCHC is concentration, not absolute weight.', 'Indices guide classification.'],
                practiceMcq: {
                  question: 'Which index is calculated using hematocrit and total red cell counts?',
                  options: ['MCH', 'MCV', 'MCHC', 'PCV'],
                  correctAnswerIndex: 1,
                  explanation: 'MCV measures the average volume of a single erythrocyte and is computed using the formula (Hematocrit % x 10) / RBC count.'
                },
                subjectiveQuestion: {
                  question: 'Derive MCV, MCH, and MCHC formulas and explain their clinical relevance.',
                  sampleAnswer: 'MCV = (Hct x 10)/RBC; MCH = (Hb x 10)/RBC; MCHC = (Hb x 100)/Hct. Clinically, they help classify anemias into microcytic, normocytic, or macrocytic, and normochromic or hypochromic.'
                },
                subtopics: [{ id: 'subtp_wb1', name: 'Hypochromic Indicators', description: 'Assessing light pallor centers in thin smears.' }]
              }
                ],
            practicals: [
              {
                id: 'pr_wb_1',
                title: 'Manual Calculation of Red Cell Indices',
                aim: 'To calculate the MCV, MCH, and MCHC of a patient sample given whole blood parameter values.',
                principle: 'Utilizing standard mathematical models based on primary hematocrit, hemoglobin, and total cell count values to derive quantitative cellular dimensions.',
                apparatus: ['Calculator', 'Patient records ledger'],
                reagents: ['None'],
                procedure: [
                  'Obtain Hemoglobin (e.g. 12 g/dL), Hematocrit (e.g. 36%), and RBC count (e.g. 4.0 Million/uL).',
                  'Calculate MCV: (36 x 10) / 4.0 = 90 fL.',
                  'Calculate MCH: (12 x 10) / 4.0 = 30 pg.',
                  'Calculate MCHC: (12 / 36) x 100 = 33.3 g/dL.',
                  'Compare derived values with clinical standards.'
                ],
                observation: 'Values lie perfectly within standard physiological normal ranges.',
                result: 'Calculated MCV is 90 fL, MCH is 30 pg, MCHC is 33.3 g/dL.',
                interpretation: 'Patient is clinically normocytic and normochromic.',
                precautions: ['Verify the decimal counts of total RBC carefully.'],
                commonErrors: ['Using percentage directly instead of multiplying by factor of 10.'],
                clinicalSignificance: 'Allows immediate manual backup when electronic cell counter calibrations fail.',
                vivaQuestions: [{ question: 'What is the unit of MCHC?', answer: 'g/dL or %.' }],
                marksDistribution: [{ item: 'Accurate formula application', marks: 50 }, { item: 'Calculated accuracy', marks: 50 }],
                diagramPlaceholder: '[Formulas block layout diagram]',
                photoPlaceholder: '[None]',
                videoPlaceholder: '[Video lecture detailing RBC indices calculations]',
                pdfPlaceholder: '[Printable math cheatsheet PDF]'
              }
            ],
            vivaPrep: [{ question: 'What does low MCHC represent?', answer: 'Hypochromia, typical of deficient hemoglobin synthesis.' }],
            assignments: [{ id: 'as_wb_1', title: 'Indices Worksheet', description: 'Solve 10 hematological scenario math questions.', questions: ['Calculate indices for Hb 9, Hct 27, RBC 3.0.'], dueDate: '2026-07-28', maxMarks: 20 }],
            chapterTest: {
              id: 'ct_wb_1',
              title: 'SMFWB Indices Assessment Unit',
              timeLimitMinutes: 10,
              questions: [{ id: 'ct_wb_q1', question: 'MCH is expressed in which of the following units?', options: ['Grams', 'Picograms', 'Femtoliters', 'Milligrams'], correctAnswerIndex: 1, explanation: 'MCH represents the absolute mass of hemoglobin inside a single erythrocyte and is expressed in picograms (pg).' }]
            },
            revisionContent: 'Memorize standard indices equations. Practice manual division with decimal points.',
            flashcards: [{ id: 'fc_wb_1_1', front: 'What is the formula for MCHC?', back: 'MCHC = (Hemoglobin in g/dL x 100) / Hematocrit %.' }]
          }
        ]
      }
    ]
  },
  maharashtra: {
    stateId: 'maharashtra',
    stateName: 'Maharashtra (MSBTE Board)',
    subjects: []
  },
  tamil_nadu: {
    stateId: 'tamil_nadu',
    stateName: 'Tamil Nadu (DME Board)',
    subjects: []
  }
};
