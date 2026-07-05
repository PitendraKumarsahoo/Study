/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ExamDetails {
  id: string;
  title: string;
  code: string;
  category: string; // e.g. "Odisha Govt", "National Govt", "Medical College"
  recruitingOrg: string;
  overview: string;
  eligibility: string;
  qualification: string;
  ageLimit: string;
  ageRelaxation: string;
  reservationRules: string;
  vacancies: string;
  selectionProcess: string;
  syllabus: string[];
  examPattern: {
    section: string;
    questions: number;
    marks: number;
  }[];
  markingScheme: string;
  negativeMarking: string;
  duration: string;
  languages: string[];
  salary: string;
  jobProfile: string;
  postingLocations: string;
  promotionOpps: string;
  importantDates: { event: string; date: string }[];
  notificationLink: string;
  websiteLink: string;
}

export interface RoadmapPlan {
  id: string;
  examId: string;
  title: string;
  timeline: {
    phase: string;
    duration: string;
    focus: string;
    tasks: string[];
  }[];
}

export interface ExamQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  subjectId: string;
  subjectName: string;
  topic: string;
  learningObjective: string;
  explanation: string;
  incorrectRationales: string[];
  relatedLesson: string;
}

export interface CareerGuidanceItem {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  scope: string;
  opportunities: string[];
  eligibility: string;
  colleges: string[];
}

export interface ResumeTemplate {
  name: string;
  title: string;
  contact: string;
  summary: string;
  education: { degree: string; school: string; year: string; gpa: string }[];
  experience: { role: string; organization: string; period: string; bullets: string[] }[];
  skills: string[];
  certifications: string[];
}

export const mockGovtExams: ExamDetails[] = [
  {
    id: 'osssc_dmlt',
    title: 'OSSSC Laboratory Technician Recruitment',
    code: 'OSSSC-LT-2026',
    category: 'Odisha Govt Recruitment',
    recruitingOrg: 'Odisha Sub-Ordinate Staff Selection Commission (OSSSC)',
    overview: 'State-wide direct recruitment for permanent Group-C Laboratory Technician vacancies under the Directorate of Health Services, Odisha.',
    eligibility: 'Must be a citizen of India, of good character, sound health, and registered with the Odisha Medical Laboratory Technologist Council (OMLTC).',
    qualification: 'Passed +2 Science Examination under CHSE Odisha or equivalent, and passed Diploma in Medical Laboratory Technology (DMLT) from AICTE-approved Government Medical Colleges of Odisha or recognized private institutions.',
    ageLimit: '21 to 38 years as of the recruitment year advertisement.',
    ageRelaxation: '5 years for SC/ST/SEBC and Women candidates; 10 years for Persons with Disabilities (PwD).',
    reservationRules: 'Strictly as per Odisha Government Reservation Rules (ST, SC, SEBC, Sports, Ex-servicemen, PwD).',
    vacancies: '854 Vacancies (Tentative)',
    selectionProcess: 'Single-stage Written Examination (100 Marks MCQ) followed by document verification of OMLTC status. No interview.',
    syllabus: [
      'Clinical Pathology & Urinalysis',
      'Clinical Biochemistry & Enzymes',
      'Hematology, Blood Smears & Anemia Profiles',
      'Blood Banking, Serology & Transfusion Protocols',
      'Medical Microbiology, Bacteriology & Culture Media',
      'Parasitology, Helminths & Blood Parasites',
      'Immunology, Antigen-Antibody Tests & Elisa',
      'Histopathology, Tissue Processing & Staining',
      'General English, Odia Grammar & Arithmetic'
    ],
    examPattern: [
      { section: 'Domain Subjects (DMLT Curriculum)', questions: 70, marks: 70 },
      { section: 'Basic Arithmetic (Class 10th Standard)', questions: 15, marks: 15 },
      { section: 'General English & Odia Language', questions: 15, marks: 15 }
    ],
    markingScheme: '1 Mark for each correct answer.',
    negativeMarking: '0.25 Marks deducted for each incorrect response.',
    duration: '2 Hours (120 Minutes)',
    languages: ['English', 'Odia'],
    salary: 'Rs. 25,500 - Rs. 81,100 (Pay Matrix Level-7, Cell-1 of ORSP Rules 2017)',
    jobProfile: 'Collection, preservation and chemical/microscopical processing of diagnostic patient specimens; managing autoclave and biochemistry automation lines.',
    postingLocations: 'Odisha District Headquarters Hospitals (DHH), Sub-Divisional Hospitals (SDH), Community Health Centres (CHC), and Primary Health Centres (PHC).',
    promotionOpps: 'Laboratory Technician -> Senior Laboratory Technician -> Technical Assistant -> Chief Laboratory Technologist.',
    importantDates: [
      { event: 'Official Notification Release', date: 'TBA (Pending Board Clearance)' },
      { event: 'Online Application Window Open', date: 'August 15, 2026' },
      { event: 'Written Exam Date', date: 'November 22, 2026' }
    ],
    notificationLink: 'https://www.osssc.gov.in',
    websiteLink: 'https://www.osssc.gov.in'
  },
  {
    id: 'aiims_mlt',
    title: 'AIIMS Medical Laboratory Technologist',
    code: 'AIIMS-MLT-2026',
    category: 'AIIMS Recruitment',
    recruitingOrg: 'All India Institute of Medical Sciences (AIIMS - Delhi, Bhubaneswar, etc.)',
    overview: 'Elite central government recruitment for highly technical laboratory officer positions inside top research medical institutes of India.',
    eligibility: 'Open to Indian Nationals holding appropriate MLT degrees and clinical lab experience.',
    qualification: 'Bachelor\'s Degree in Medical Laboratory Technology (BMLT / B.Sc. MLT) from a recognized University/Institution with 2 years of clinical laboratory experience in a 100-bedded hospital.',
    ageLimit: '18 to 30 years.',
    ageRelaxation: '5 years for SC/ST; 3 years for OBC; 10 years for PwD as per Central Civil Service norms.',
    reservationRules: 'Central Government reservation mandates (SC, ST, OBC-NCL, EWS, PwD, Ex-servicemen).',
    vacancies: '45 Vacancies (AIIMS Bhubaneswar & Kalyani)',
    selectionProcess: 'Computer Based Test (CBT) followed by Skills Test (Qualifying nature only).',
    syllabus: [
      'Advanced Molecular Diagnostics & Polymerase Chain Reaction (PCR)',
      'Automated Immunoassay Systems & Flow Cytometry',
      'Histocompatibility & HLA Typing',
      'High-Resolution Electrophoresis & HPLC',
      'Quality Control, Westgard Rules & Lab Audits',
      'Research Methodology & Bio-statistics',
      'Quantitative Aptitude, Logical Reasoning, GK & Computer Applications'
    ],
    examPattern: [
      { section: 'Technical Subject Knowledge', questions: 80, marks: 80 },
      { section: 'General Aptitude, Intelligence & QA', questions: 20, marks: 20 }
    ],
    markingScheme: '1 Mark for each correct answer.',
    negativeMarking: '0.33 Marks deducted for each incorrect response.',
    duration: '1.5 Hours (90 Minutes)',
    languages: ['English', 'Hindi'],
    salary: 'Pay Level-6 (Rs. 35,400 - Rs. 1,12,400) under the 7th CPC plus Central Allowances.',
    jobProfile: 'Operate sophisticated lab instrumentation; manage tissue-typing benches, run flow-cytometry arrays, compile molecular PCR reports, and coordinate lab audits.',
    postingLocations: 'AIIMS campuses (Delhi, Bhubaneswar, Patna, Rishikesh, Bhopal, Jodhpur, Raipur).',
    promotionOpps: 'MLT -> Technical Officer -> Senior Technical Officer -> Chief Technical Officer.',
    importantDates: [
      { event: 'Online Registration Commences', date: 'July 20, 2026' },
      { event: 'Last Date of Application', date: 'August 25, 2026' },
      { event: 'Computer Based Test', date: 'September 27, 2026' }
    ],
    notificationLink: 'https://www.aiimsexams.ac.in',
    websiteLink: 'https://www.aiimsexams.ac.in'
  },
  {
    id: 'esic_lt',
    title: 'ESIC Lab Technician Recruitment',
    code: 'ESIC-LT-2026',
    category: 'Hospital Recruitment',
    recruitingOrg: 'Employees\' State Insurance Corporation (ESIC)',
    overview: 'Central social security hospital postings offering outstanding job security, fixed regular hours, and standard urban postings.',
    eligibility: 'Citizen of India holding valid DMLT or B.Sc MLT degrees.',
    qualification: 'Senior Secondary (+2 Science) with Diploma in Medical Laboratory Technology (DMLT) from an institution recognized by the State Government or Central Government, and one year of professional lab experience.',
    ageLimit: 'Up to 32 years.',
    ageRelaxation: 'Relaxable for employees of ESIC, SC, ST, OBC and ex-servicemen as per rules.',
    reservationRules: 'Central Government ESIC standards.',
    vacancies: '112 Vacancies (All India multi-zone)',
    selectionProcess: 'Online CBT Written Examination. No interview round.',
    syllabus: [
      'Clinical Pathology & Parasitology',
      'Clinical Biochemistry & Metabolic Profiles',
      'Bacteriology, Virology & Mycology',
      'Blood Bank Practices & Coagulation Studies',
      'General Intelligence, Arithmetic & English Grammar'
    ],
    examPattern: [
      { section: 'Technical Subject Core', questions: 50, marks: 100 },
      { section: 'General Intelligence', questions: 25, marks: 25 },
      { section: 'Arithmetic Ability', questions: 25, marks: 25 }
    ],
    markingScheme: '2 Marks for each technical question, 1 Mark for non-technical.',
    negativeMarking: '0.25 of allocated question marks deducted for errors.',
    duration: '2 Hours (120 Minutes)',
    languages: ['English', 'Hindi'],
    salary: 'Pay Level-5 (Rs. 29,200 - Rs. 92,300) with HRA, DA, and medical benefits.',
    jobProfile: 'Testing blood, serum, urine and tissue samples in ESIC Model Hospitals to serve insured industrial workers and their families.',
    postingLocations: 'ESIC Model Hospitals and clinics across Indian industrial zones (including Bhubaneswar, Rourkela).',
    promotionOpps: 'Lab Technician -> Senior Assistant -> Lab Superintendent -> Technical Superintendent.',
    importantDates: [
      { event: 'Ad release', date: 'September 1, 2026' },
      { event: 'CBT Exam Date', date: 'December 13, 2026' }
    ],
    notificationLink: 'https://www.esic.gov.in',
    websiteLink: 'https://www.esic.gov.in'
  }
];

export const examRoadmaps: RoadmapPlan[] = [
  {
    id: 'plan_30',
    examId: 'osssc_dmlt',
    title: '30-Day Express Revision Plan',
    timeline: [
      {
        phase: 'Week 1: High-Yield Hematology & Biochemistry',
        duration: 'Days 1-7',
        focus: 'Blood cells, stains, Hb estimation, enzymes, and liver panel.',
        tasks: [
          'Revise Leishman and Giemsa smear staining protocols.',
          'Memorize Turk\'s fluid, Hayem\'s fluid, and Drabkin\'s reagent formulas.',
          'Practice 200 MCQ questions on erythrocyte sedimentation rate (ESR) and anemias.',
          'Solve clinical pathology urine chemical analysis methods (Benedict\'s & Rothera\'s).'
        ]
      },
      {
        phase: 'Week 2: Medical Microbiology & Blood Banking',
        duration: 'Days 8-14',
        focus: 'Gram staining, culture media, blood group typing, cross-matching, and Coombs test.',
        tasks: [
          'Study selective and differential culture media (MacConkey, Blood Agar, LJ Medium).',
          'Revise ABO and Rh blood typing forward & reverse grouping errors.',
          'Practice Blood transfusion reaction pathways and donor selection protocols.',
          'Take 3 sub-subject mock tests.'
        ]
      },
      {
        phase: 'Week 3: General Aptitude & Language Focus',
        duration: 'Days 15-21',
        focus: 'Odisha Class 10 Math, English spelling & punctuation, Odia essay metrics.',
        tasks: [
          'Review basic arithmetic: Percentages, Profit & Loss, Simple Interest, Averages.',
          'Practice general English grammar: Prepositions, Voice changes, Direct & Indirect speech.',
          'Revise Odisha General Knowledge: Geography, Rivers, History, and Government schemes.',
          'Complete 2 mixed non-technical speed quizzes.'
        ]
      },
      {
        phase: 'Week 4: Full-Length Mocks & Performance Analysis',
        duration: 'Days 22-30',
        focus: 'Time management, negative-marking reduction, and weak-topic revision.',
        tasks: [
          'Attempt 5 full-length exam-style simulated mock tests.',
          'Analyze weak topics using the diagnostic dashboard.',
          'Review bookmarked difficult questions.',
          'Read high-yield revision flashcards for biochemical formulas.'
        ]
      }
    ]
  },
  {
    id: 'plan_90',
    examId: 'osssc_dmlt',
    title: '90-Day Comprehensive Success Roadmap',
    timeline: [
      {
        phase: 'Month 1: Technical Foundations (Year 1 Curriculum)',
        duration: 'Days 1-30',
        focus: 'Anatomy, Physiology, Hematology basics, and General Chemistry.',
        tasks: [
          'Daily study of cellular physiology and bone marrow hematopoiesis.',
          'Create reference sheets for anticoagulant mechanisms (EDTA, Citrate, Heparin, Fluoride).',
          'Practice 500 MCQs on Year 1 DMLT core syllabus.',
          'Take weekly topic-wise diagnostic self-tests.'
        ]
      },
      {
        phase: 'Month 2: Specializations (Year 2 Curriculum)',
        duration: 'Days 31-60',
        focus: 'Systemic Microbiology, Serology, Histopathology, and Instrumentation.',
        tasks: [
          'Study detailed life-cycle maps of Entamoeba histolytica, Plasmodium, and Wuchereria bancrofti.',
          'Revise tissue microtomy, fixatives (10% Formalin, Bouin\'s), and H&E staining process.',
          'Practice ELISA, Widal, and VDRL testing pathways.',
          'Conduct mock microtomy simulations and error troubleshooting.'
        ]
      },
      {
        phase: 'Month 3: Full Syllabus Consolidation & Speed Optimization',
        duration: 'Days 61-90',
        focus: 'Speed drills, negative marking strategies, and daily general aptitudes.',
        tasks: [
          'Solve past 5 years Odisha Government recruitment papers.',
          'Conduct daily morning quizzes on English and Odia syntax.',
          'Take weekly competitive statewide grand mock tests.',
          'Polish high-volume laboratory safety and biomedical waste categories.'
        ]
      }
    ]
  }
];

export const examQuestionsDatabase: ExamQuestion[] = [
  {
    id: 'eq_1',
    question: 'In blood banking, which additive is utilized to preserve whole blood at 2-6°C for up to 35 days?',
    options: [
      'Acid Citrate Dextrose (ACD)',
      'Citrate Phosphate Dextrose Adenine-1 (CPDA-1)',
      'Sodium Polyanethol Sulfonate (SPS)',
      'EDTA Tri-potassium salt'
    ],
    correctAnswerIndex: 1,
    difficulty: 'Medium',
    subjectId: 'sub_blood_bank',
    subjectName: 'Blood Banking',
    topic: 'Blood Preservation & Storage',
    learningObjective: 'Understand the biochemical additives in blood bags and their respective storage life durations.',
    explanation: 'CPDA-1 (Citrate Phosphate Dextrose Adenine-1) preserves whole blood or packed red cells for 35 days. Citrate prevents clotting; phosphate acts as a buffer; dextrose is a substrate for RBC glycolysis; and adenine helps maintain high ATP levels during cold storage.',
    incorrectRationales: [
      'ACD (Acid Citrate Dextrose) only preserves blood for 21 days as it lacks adenine to boost ATP levels.',
      'SPS (Sodium Polyanethol Sulfonate) is a blood culture broth anticoagulant, not a donor storage preservative.',
      'EDTA induces platelet swelling and is unsuitable for blood bag transfusion preservation due to toxicity in massive transfusions.'
    ],
    relatedLesson: 'Blood preservation chemicals'
  },
  {
    id: 'eq_2',
    question: 'Which of the following elements is the primary staining constituent of the Ziehl-Neelsen (ZN) acid-fast technique?',
    options: [
      'Crystal Violet',
      'Carbol Fuchsin',
      'Methylene Blue',
      'Malachite Green'
    ],
    correctAnswerIndex: 1,
    difficulty: 'Easy',
    subjectId: 'sub_microbiology',
    subjectName: 'Microbiology',
    topic: 'Mycobacteriology & Acid Fast Staining',
    learningObjective: 'Recall the reagents utilized in staining Mycobacterium tuberculosis.',
    explanation: 'Carbol Fuchsin, heated in contact with the smear, binds specifically to the lipid-rich mycolic acid layer of Mycobacterium cell walls. It resists decolorization by acid-alcohol, earning the name "Acid-Fast".',
    incorrectRationales: [
      'Crystal Violet is the primary stain in Gram staining, not acid-fast staining.',
      'Methylene Blue is the traditional counterstain in ZN staining, turning non-acid-fast cells sky-blue.',
      'Malachite green is a selective dye in Lowenstein-Jensen culture medium and is the counterstain in Kinyoun cold acid-fast staining.'
    ],
    relatedLesson: 'ZN staining principles'
  },
  {
    id: 'eq_3',
    question: 'What is the characteristic "double zone of hemolysis" on blood agar displayed by?',
    options: [
      'Streptococcus pyogenes',
      'Clostridium perfringens',
      'Staphylococcus aureus',
      'Streptococcus pneumoniae'
    ],
    correctAnswerIndex: 1,
    difficulty: 'Hard',
    subjectId: 'sub_microbiology',
    subjectName: 'Microbiology',
    topic: 'Anaerobic Bacteriology',
    learningObjective: 'Identify hemolytic patterns of anaerobic pathogenic bacteria on blood agar media.',
    explanation: 'Clostridium perfringens produces a double zone of hemolysis on blood agar. The inner zone of complete hemolysis is due to theta toxin, while the outer zone of incomplete hemolysis is due to alpha toxin (lecithinase).',
    incorrectRationales: [
      'Streptococcus pyogenes exhibits a single, sharp zone of beta (complete) hemolysis.',
      'Staphylococcus aureus exhibits a single golden zone of beta-hemolysis via alpha-hemolysin.',
      'Streptococcus pneumoniae shows alpha (partial, greenish) hemolysis with a characteristic indented center (draughtsman colonies).'
    ],
    relatedLesson: 'Anaerobic culturing and hemolysis'
  },
  {
    id: 'eq_4',
    question: 'An elevated Serum Alkaline Phosphatase (ALP) paired with highly elevated direct bilirubin is clinically diagnostic for:',
    options: [
      'Acute Myocardial Infarction',
      'Obstructive Jaundice (Biliary Obstruction)',
      'Hemolytic Anemia',
      'Renal Glomerular Failure'
    ],
    correctAnswerIndex: 1,
    difficulty: 'Medium',
    subjectId: 'sub_biochemistry',
    subjectName: 'Biochemistry',
    topic: 'Liver Function Tests (LFT)',
    learningObjective: 'Interpret enzymatic deviations in liver function diagnostics.',
    explanation: 'Alkaline Phosphatase (ALP) is heavily concentrated in the biliary canaliculi. When bile flow is obstructed (obstructive jaundice/gallstones), ALP synthesis increases and spills into blood, along with conjugated (direct) bilirubin which cannot be excreted.',
    incorrectRationales: [
      'Acute Myocardial Infarction triggers elevations in CK-MB, Troponins, and AST, not ALP or Bilirubin.',
      'Hemolytic Anemia raises indirect (unconjugated) bilirubin due to excess heme breakdown; ALP remains normal.',
      'Renal Glomerular Failure triggers elevation of Blood Urea Nitrogen (BUN) and Serum Creatinine, not biliary enzymes.'
    ],
    relatedLesson: 'Enzymatic markers of biliary tracts'
  }
];

export const careerGuidanceSyllabus: CareerGuidanceItem[] = [
  {
    id: 'bmlt_degree',
    title: 'Bachelor of Medical Laboratory Technology (BMLT)',
    subtitle: 'Post-Diploma Lateral Entry Path',
    duration: '2 Years (Lateral Entry after DMLT)',
    scope: 'Elevates technician status to Laboratory Officer, eligible for senior research labs, state healthcare management, and AIIMS Grade-I roles.',
    eligibility: 'Must hold a 2-year DMLT with at least 50% marks from a recognized state board.',
    colleges: [
      'SCB Medical College, Cuttack (Odisha)',
      'MKCG Medical College, Berhampur (Odisha)',
      'AIPH University, Bhubaneswar'
    ],
    opportunities: [
      'Senior Clinical Technologist',
      'Laboratory Director (Independent setups under guidelines)',
      'Clinical Research Associate'
    ]
  },
  {
    id: 'pg_histopath',
    title: 'Post-Graduate Certification in Advanced Histotechnology',
    subtitle: 'Technical Skill Masterclass',
    duration: '1 Year Program',
    scope: 'Highly specialized program teaching immunohistochemistry (IHC), electron microscopy sample embedding, and frozen section microtomy.',
    eligibility: 'Pass B.Sc. MLT or registered 2-year DMLT with 2 years active hospital experience.',
    colleges: [
      'National Institute of Health Sciences',
      'PGIMER, Chandigarh',
      'Tata Memorial Hospital, Mumbai'
    ],
    opportunities: [
      'Lead Histotechnologist',
      'Onco-Pathology Slide Specialist',
      'Biomedical Sample Curator'
    ]
  }
];

export const sampleResume: ResumeTemplate = {
  name: 'Debashis Mahapatra',
  title: 'Registered Medical Laboratory Technician (DMLT, OMLTC)',
  contact: 'Bhubaneswar, Odisha | debashis.mlt@gmail.com | +91 98765 43210',
  summary: 'Dedicated and certified Medical Laboratory Technician (OMLTC registered) with extensive hands-on training in hematology smear diagnostics, qualitative clinical chemistry, and blood typing. Prepared to deliver meticulous analytical findings in government health facilities.',
  education: [
    { degree: 'Diploma in Medical Laboratory Technology (DMLT)', school: 'SCB Medical College, Cuttack (Approved by Odisha State Board)', year: '2024 - 2026', gpa: '84% (First Class with Honors)' },
    { degree: '+2 Science (CHSE Odisha)', school: 'Buxi Jagabandhu Bidyadhar (BJB) College, Bhubaneswar', year: '2022 - 2024', gpa: '78%' }
  ],
  experience: [
    { role: 'Clinical Intern', organization: 'SCB Medical College Hospital, Cuttack', period: 'Jan 2026 - June 2026', bullets: [
        'Prepared and stained 40+ peripheral blood smears daily using Leishman and Giemsa stains under senior pathologist supervision.',
        'Performed automated biochemistry calibration for Liver and Renal panels on 500+ patient samples daily.',
        'Assisted in donor cross-matching and Rh screening in the blood banking facility during critical trauma cases.'
      ] }
  ],
  skills: ['ABO Blood Grouping & Crossmatching', 'Wedge Smear Preparation', 'Differential Leukocyte Counting (DLC)', 'Urine Chemical Assays', 'Autoclave & Hot Air Oven Safety', 'LIMS Data Entry'],
  certifications: [
    'Odisha Medical Laboratory Technologist Council (OMLTC) Registration - Reg No. OMLTC-2026-48392',
    'Certified Biomedical Waste Management Practitioner - SCB Pathology',
    'DMLT Master Odisha Gold Badge - Advanced Hematology Track'
  ]
};
