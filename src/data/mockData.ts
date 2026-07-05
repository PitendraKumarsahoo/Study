/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  UserProfile,
  Subject,
  Chapter,
  MCQ,
  Flashcard,
  PracticalLab,
  Diagram,
  LeaderboardEntry,
  Achievement,
  Note,
  DailyTask,
  CurrentAffair,
  PreviousYearQuestion,
  TableMetadata
} from '../types';

export const mockUserProfile: UserProfile = {
  id: 'student_101',
  email: 'kumarpitendra9@gmail.com',
  name: 'Pitendra Kumar',
  role: 'student',
  photoUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200',
  currentYear: 'first_year',
  streakDays: 14,
  totalXp: 3850,
  studyGoalMinutes: 60,
  studyTimeMinutes: 42,
  studyPoints: 120,
  weakSubjects: ['Clinical Biochemistry', 'Cytology'],
  strongSubjects: ['Hematology', 'Clinical Pathology', 'Bacteriology'],
  completedChaptersCount: 18,
  collegeName: 'SCB Medical College, Cuttack'
};

export const mockSubjects: Subject[] = [
  // First Year
  {
    id: 'sub_anat_phys',
    code: 'DMLT-101',
    name: 'Anatomy & Physiology',
    year: 1,
    description: 'Study of human body structures, organs, cell structures, circulatory system, and cellular physiology.',
    totalChapters: 12,
    completedChapters: 6,
    iconName: 'HeartPulse',
    colorTheme: 'rose',
    practicalLabsCount: 5
  },
  {
    id: 'sub_hematology',
    code: 'DMLT-102',
    name: 'Hematology & Blood Banking',
    year: 1,
    description: 'Analysis of blood cells, coagulation profiles, anemias, and safe blood transfusion laboratory protocols.',
    totalChapters: 15,
    completedChapters: 11,
    iconName: 'Droplet',
    colorTheme: 'red',
    practicalLabsCount: 12
  },
  {
    id: 'sub_clin_path',
    code: 'DMLT-103',
    name: 'Clinical Pathology',
    year: 1,
    description: 'Routine examination of urine, semen, CSF, sputum, and other bodily fluids.',
    totalChapters: 10,
    completedChapters: 8,
    iconName: 'TestTube',
    colorTheme: 'blue',
    practicalLabsCount: 8
  },
  {
    id: 'sub_biochem_1',
    code: 'DMLT-104',
    name: 'Clinical Biochemistry I',
    year: 1,
    description: 'Fundamentals of chemistry, laboratory instrumentation, liver and kidney function tests.',
    totalChapters: 14,
    completedChapters: 4,
    iconName: 'FlaskConical',
    colorTheme: 'emerald',
    practicalLabsCount: 10
  },
  // Second Year
  {
    id: 'sub_microbiology',
    code: 'DMLT-201',
    name: 'Medical Microbiology',
    year: 2,
    description: 'Bacteriology, virology, parasitology, mycology, and culture media preparation techniques.',
    totalChapters: 18,
    completedChapters: 0,
    iconName: 'Dna',
    colorTheme: 'purple',
    practicalLabsCount: 15
  },
  {
    id: 'sub_serology',
    code: 'DMLT-202',
    name: 'Serology & Immunology',
    year: 2,
    description: 'Antigen-antibody reactions, ELISA, Widal test, VDRL, and immunological disorders.',
    totalChapters: 10,
    completedChapters: 0,
    iconName: 'ShieldAlert',
    colorTheme: 'amber',
    practicalLabsCount: 6
  },
  {
    id: 'sub_histopath',
    code: 'DMLT-203',
    name: 'Histopathology Techniques',
    year: 2,
    description: 'Tissue processing, microtomy sectioning, tissue mounting, and routine H&E staining.',
    totalChapters: 12,
    completedChapters: 0,
    iconName: 'Layers',
    colorTheme: 'cyan',
    practicalLabsCount: 8
  },
  {
    id: 'sub_cytology',
    code: 'DMLT-204',
    name: 'Clinical Cytology',
    year: 2,
    description: 'Exfoliative cytology, FNAC procedures, Pap smear examinations, and cancer cell detection.',
    totalChapters: 8,
    completedChapters: 0,
    iconName: 'Eye',
    colorTheme: 'indigo',
    practicalLabsCount: 4
  }
];

export const mockChapters: Chapter[] = [
  // Hematology
  {
    id: 'ch_hem_1',
    subjectId: 'sub_hematology',
    name: 'Introduction to Hematology & Blood Cells',
    order: 1,
    description: 'Definition, cellular components of blood, plasma, RBCs, WBCs, platelets, and functional overviews.',
    isCompleted: true,
    studyMinutes: 120,
    isBookmarked: false,
    difficulty: 'Easy'
  },
  {
    id: 'ch_hem_2',
    subjectId: 'sub_hematology',
    name: 'Hemoglobin Estimation Methods',
    order: 2,
    description: 'Sahli\'s acid hematin method, Cyanmethemoglobin (HiCN) standard method, and visual color comparisons.',
    isCompleted: true,
    studyMinutes: 150,
    isBookmarked: true,
    difficulty: 'Medium'
  },
  {
    id: 'ch_hem_3',
    subjectId: 'sub_hematology',
    name: 'WBC Total & Differential Counting',
    order: 3,
    description: 'Hemocytometer usage, Turk\'s fluid formulation, blood smear preparation, Leishman staining, and differential counts.',
    isCompleted: true,
    studyMinutes: 210,
    isBookmarked: false,
    difficulty: 'Hard'
  },
  {
    id: 'ch_hem_4',
    subjectId: 'sub_hematology',
    name: 'Erythrocyte Sedimentation Rate (ESR)',
    order: 4,
    description: 'Westergren\'s and Wintrobe\'s methods, factors affecting sedimentation, and clinical diagnostic relevance.',
    isCompleted: false,
    studyMinutes: 45,
    isBookmarked: false,
    difficulty: 'Easy'
  },
  {
    id: 'ch_hem_5',
    subjectId: 'sub_hematology',
    name: 'Anemias: Classification & Diagnosis',
    order: 5,
    description: 'Morphological and etiological classification. Iron deficiency, megaloblastic anemia, and sickle cell anemia diagnostics.',
    isCompleted: false,
    studyMinutes: 15,
    isBookmarked: true,
    difficulty: 'Hard'
  },
  
  // Clinical Pathology
  {
    id: 'ch_cp_1',
    subjectId: 'sub_clin_path',
    name: 'Routine Urinalysis: Physical Exam',
    order: 1,
    description: 'Urine volume, color, transparency, specific gravity, odor, and pH testing.',
    isCompleted: true,
    studyMinutes: 90,
    isBookmarked: false,
    difficulty: 'Easy'
  },
  {
    id: 'ch_cp_2',
    subjectId: 'sub_clin_path',
    name: 'Routine Urinalysis: Chemical Exam',
    order: 2,
    description: 'Detection of proteins (sulfosalicylic acid), glucose (Benedict\'s test), ketones, bile salts, and blood.',
    isCompleted: true,
    studyMinutes: 180,
    isBookmarked: true,
    difficulty: 'Medium'
  }
];

export const mockMCQs: MCQ[] = [
  {
    id: 'mcq_1',
    subjectId: 'sub_hematology',
    chapterId: 'ch_hem_2',
    question: 'Which of the following forms of hemoglobin is measured directly in the Cyanmethemoglobin (HiCN) method?',
    options: [
      'Oxyhemoglobin',
      'Carboxyhemoglobin',
      'Methemoglobin',
      'All forms except Sulfhemoglobin'
    ],
    correctAnswerIndex: 3,
    explanation: 'The cyanmethemoglobin method converts all hemoglobin forms (oxyhemoglobin, carboxyhemoglobin, methemoglobin, reduced hemoglobin) into cyanmethemoglobin, except sulfhemoglobin.',
    category: 'academic',
    difficulty: 'Medium'
  },
  {
    id: 'mcq_2',
    subjectId: 'sub_hematology',
    chapterId: 'ch_hem_3',
    question: 'What is the composition of Turk\'s fluid used in Total Leukocyte Count (TLC)?',
    options: [
      'Glacial acetic acid, Gentian violet, and Distilled water',
      'Sodium carbonate, Formalin, and Distilled water',
      'Hydrochloric acid, Methylene blue, and Saline',
      'Sodium chloride, Eosin, and Methanol'
    ],
    correctAnswerIndex: 0,
    explanation: 'Turk\'s fluid contains glacial acetic acid (to lyse RBCs), gentian violet (to stain WBC nuclei), and distilled water (solvent).',
    category: 'govt_exam',
    difficulty: 'Medium'
  },
  {
    id: 'mcq_3',
    subjectId: 'sub_hematology',
    chapterId: 'ch_hem_5',
    question: 'Target cells (Codocytes) are characteristically found in the peripheral blood smears of which disease state?',
    options: [
      'Thalassemia',
      'Iron Deficiency Anemia',
      'Post-splenectomy states',
      'All of the above'
    ],
    correctAnswerIndex: 3,
    explanation: 'Target cells (codocytes) arise from excessive cell membrane relative to intracellular hemoglobin. They are found in hemoglobinopathies like Thalassemia, Liver disease, Iron deficiency anemia, and after a splenectomy.',
    category: 'govt_exam',
    difficulty: 'Hard'
  },
  {
    id: 'mcq_4',
    subjectId: 'sub_clin_path',
    chapterId: 'ch_cp_2',
    question: 'Benedict\'s reagent is used to detect reducing sugars in urine. Which of the following is NOT a reducing sugar?',
    options: [
      'Glucose',
      'Lactose',
      'Sucrose',
      'Fructose'
    ],
    correctAnswerIndex: 2,
    explanation: 'Sucrose is a non-reducing disaccharide and does not reduce Benedict\'s reagent, whereas glucose, lactose, and fructose are reducing sugars.',
    category: 'academic',
    difficulty: 'Easy'
  }
];

export const mockFlashcards: Flashcard[] = [
  {
    id: 'fc_1',
    subjectId: 'sub_hematology',
    front: 'What anticoagulant is used for Westergren ESR determination, and in what ratio?',
    back: '3.8% Sodium Citrate is used in a 1:4 ratio (1 part anticoagulant to 4 parts blood).',
    boxNumber: 1,
    isEasy: false
  },
  {
    id: 'fc_2',
    subjectId: 'sub_hematology',
    front: 'What is the primary site of hematopoiesis in human adults?',
    back: 'The Red Bone Marrow (specifically in flat bones like sternum, ribs, and pelvis).',
    boxNumber: 2,
    isEasy: true
  },
  {
    id: 'fc_3',
    subjectId: 'sub_clin_path',
    front: 'What chemical test is utilized specifically to detect bile salts in urine specimens?',
    back: 'Hay\'s Sulfur Flower Test (where sulfur powder sinks to the bottom if bile salts are present due to reduced surface tension).',
    boxNumber: 1,
    isEasy: false
  }
];

export const mockPracticalLabs: PracticalLab[] = [
  {
    id: 'lab_1',
    subjectId: 'sub_hematology',
    title: 'Preparation & Staining of Peripheral Blood Smear',
    objective: 'To prepare a high-quality wedge blood smear and stain it with Leishman\'s stain to examine cellular morphology.',
    apparatus: [
      'Clean grease-free glass slides',
      'Lancet & 70% alcohol swab',
      'Leishman Stain reagent',
      'Phosphate Buffer (pH 6.8)',
      'Microscope with Oil Immersion objective (100x)'
    ],
    procedure: [
      'Place a small drop of EDTA blood near one end of a slide.',
      'Bring a clean spreader slide back at a 30-45 degree angle until it contacts the blood drop.',
      'Allow the blood to spread evenly along the edge of the spreader.',
      'Push the spreader forward smoothly and rapidly to create a thin smear with a feathered edge.',
      'Air-dry the smear completely.',
      'Flood the smear with Leishman stain for 2 minutes to fix the cells (contains methanol).',
      'Add double the volume of phosphate buffer and mix by gentle blowing; leave for 8-10 minutes.',
      'Wash with tap water, wipe the back of the slide, air dry, and view under oil immersion.'
    ],
    observations: 'RBCs appear pinkish-orange. Neutrophils show multi-lobed dark purple nuclei with pink granules. Lymphocytes show large dark blue nuclei occupying most of the cell. Platelets appear as small purple clusters.',
    clinicalSignificance: 'Crucial for identifying anemias, leukemias, parasitic infections (like Malaria and Filaria), and platelet quantitative assessments.'
  }
];

export const mockDiagrams: Diagram[] = [
  {
    id: 'diag_1',
    title: 'Differential Leukocyte (WBC) Morphology',
    imageUrl: 'https://images.unsplash.com/photo-1579154261294-887e3594e151?auto=format&fit=crop&q=80&w=600',
    category: 'Hematology',
    labels: [
      { text: 'Neutrophil (Segmented nucleus, fine pink-violet granules)', x: 15, y: 20 },
      { text: 'Eosinophil (Spectacle-shaped nucleus, coarse bright-orange granules)', x: 75, y: 22 },
      { text: 'Basophil (Coarse dark-blue granules obscuring the nucleus)', x: 20, y: 70 },
      { text: 'Lymphocyte (Single round large nucleus, narrow halo of blue cytoplasm)', x: 70, y: 75 }
    ],
    explanation: 'Leukocytes are classified into granulocytes (neutrophils, eosinophils, basophils) and agranulocytes (lymphocytes, monocytes). Correct identification is primary to DMLT practical examinations.'
  }
];

export const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, name: 'Ananya Mohanty', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100', college: 'AIIMS, Bhubaneswar', xp: 4920, activeStreak: 32 },
  { rank: 2, name: 'Satyajit Dash', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100', college: 'SCB Medical College, Cuttack', xp: 4500, activeStreak: 24 },
  { rank: 3, name: 'Pitendra Kumar', avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=100', college: 'SCB Medical College, Cuttack', xp: 3850, activeStreak: 14, isCurrentUser: true },
  { rank: 4, name: 'Priyanka Sahoo', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100', college: 'MKCG Medical College, Berhampur', xp: 3620, activeStreak: 11 },
  { rank: 5, name: 'Soumya Ranjan Rout', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100', college: 'VIMSAR, Burla', xp: 3100, activeStreak: 8 },
  { rank: 6, name: 'Debasish Mishra', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=100', college: 'FM Medical College, Balasore', xp: 2950, activeStreak: 5 }
];

export const mockAchievements: Achievement[] = [
  { id: 'ach_1', title: 'Odisha Scholar', description: 'Log in and answer your first 5 questions correctly.', iconName: 'Award', xpAward: 200, unlockedAt: '2026-06-21' },
  { id: 'ach_2', title: 'Habit Machine', description: 'Maintain a 10-day continuous study streak.', iconName: 'Flame', xpAward: 500, unlockedAt: '2026-06-30' },
  { id: 'ach_3', title: 'Hemato King', description: 'Complete all chapters in Hematology with >80% quiz score.', iconName: 'Droplet', xpAward: 800 },
  { id: 'ach_4', title: 'Practical Pioneer', description: 'Complete and review 5 virtual practical laboratory simulations.', iconName: 'Compass', xpAward: 400 }
];

export const mockNotes: Note[] = [
  { id: 'note_1', subjectId: 'sub_hematology', chapterId: 'ch_hem_2', title: 'Sahli vs Cyanmethemoglobin Comparison.pdf', type: 'PDF', fileSize: '2.4 MB', downloadUrl: '#', readCount: 142 },
  { id: 'note_2', subjectId: 'sub_hematology', chapterId: 'ch_hem_3', title: 'Differential Counts Quick Reference Table.png', type: 'Summary', fileSize: '1.1 MB', downloadUrl: '#', readCount: 310 },
  { id: 'note_3', subjectId: 'sub_clin_path', chapterId: 'ch_cp_2', title: 'Benedicts Reaction Mechanics Summary.pdf', type: 'PDF', fileSize: '1.8 MB', downloadUrl: '#', readCount: 95 }
];

export const mockDailyTasks: DailyTask[] = [
  { id: 't_1', title: 'Revise Sahli\'s method source errors', isCompleted: true, category: 'revision' },
  { id: 't_2', title: 'Perform 10 government preparation MCQs', isCompleted: false, category: 'mcq' },
  { id: 't_3', title: 'Review Blood smear staining steps', isCompleted: false, category: 'lab' },
  { id: 't_4', title: 'Read Physical exam chapter of Urinalysis', isCompleted: true, category: 'reading' }
];

export const mockCurrentAffairs: CurrentAffair[] = [
  { id: 'ca_1', title: 'WHO issues new guidelines on safety standards for Clinical Hematology Laboratories', description: 'Updated criteria focus on biosafety cabinet requirements and chemical handling protocols.', date: '2026-07-02', relevance: 'Clinical Standards & Safety' },
  { id: 'ca_2', title: 'Odisha OSSSC publishes updated recruitment calendar for Lab Technicians', description: 'Government notification highlights 800+ vacant technician posts with specialized syllabus updates.', date: '2026-06-28', relevance: 'Govt Job Notifications' },
  { id: 'ca_3', title: 'AI-assisted scanning introduced at SCB Hematology Department for Leukemia triage', description: 'New scanning software cuts smear classification wait time to under 15 minutes, standardizing cellular boundaries.', date: '2026-06-15', relevance: 'Odisha Local MedTech' }
];

export const mockPYQs: PreviousYearQuestion[] = [
  { id: 'pyq_1', year: 2025, examName: 'OSSSC Laboratory Technician Recruitment Paper', subject: 'Mixed DMLT Syllabus', totalQuestions: 100, solved: true },
  { id: 'pyq_2', year: 2024, examName: 'Odisha Directorate of Health Services Exam', subject: 'Microbiology & Serology', totalQuestions: 80, solved: false },
  { id: 'pyq_3', year: 2023, examName: 'OSSSC DMLT Govt Exam Question Bank', subject: 'Hematology & Blood Banking', totalQuestions: 90, solved: false }
];

export const databaseSchemas: TableMetadata[] = [
  {
    name: 'users',
    description: 'Holds registered DMLT students, authentications, streak logs, current year, and aggregate score metadata.',
    platform: 'Postgres (Cloud SQL)',
    columns: [
      { name: 'id', type: 'uuid', description: 'Primary key (Auto UUID)', isPrimaryKey: true },
      { name: 'email', type: 'varchar(255)', description: 'Unique login email' },
      { name: 'name', type: 'varchar(100)', description: 'Student\'s full name' },
      { name: 'photo_url', type: 'text', description: 'Profile picture avatar address' },
      { name: 'current_year', type: 'varchar(20)', description: 'Values: first_year or second_year' },
      { name: 'streak_days', type: 'integer', description: 'Daily login continuous streak count' },
      { name: 'total_xp', type: 'integer', description: 'Total points accumulated for leaderboards' },
      { name: 'college_name', type: 'varchar(255)', description: 'Medical college enrollment name' },
      { name: 'created_at', type: 'timestamp', description: 'Account creation time' }
    ]
  },
  {
    name: 'subjects',
    description: 'Stores standard syllabus course metrics matching state-approved curricula.',
    platform: 'Postgres (Cloud SQL)',
    columns: [
      { name: 'id', type: 'varchar(50)', description: 'Syllabus subject alphanumeric ID', isPrimaryKey: true },
      { name: 'code', type: 'varchar(20)', description: 'Official syllabus index code (e.g., DMLT-102)' },
      { name: 'name', type: 'varchar(100)', description: 'Detailed name of course subject' },
      { name: 'year', type: 'smallint', description: 'Year identifier (1 or 2)' },
      { name: 'description', type: 'text', description: 'Core topics covered summarized' },
      { name: 'total_chapters', type: 'integer', description: 'Count of curriculum chapters' }
    ]
  },
  {
    name: 'progress_tracker',
    description: 'Granular log matching student accomplishments in subjects, chapters, labs, and assignments.',
    platform: 'Firestore (NoSQL)',
    columns: [
      { name: 'student_id', type: 'string', description: 'Foreign key to users table', isForeignKey: true },
      { name: 'subject_id', type: 'string', description: 'Foreign key to subjects', isForeignKey: true },
      { name: 'chapter_id', type: 'string', description: 'Foreign key to chapters', isForeignKey: true },
      { name: 'completed_at', type: 'timestamp', description: 'Completion date and time' },
      { name: 'study_seconds', type: 'integer', description: 'Accurate active study timer duration log' },
      { name: 'quiz_high_score', type: 'integer', description: 'Highest achieved quiz ratio' }
    ],
    relationships: [
      'users.id -> progress_tracker.student_id (One-to-Many)',
      'subjects.id -> progress_tracker.subject_id (One-to-Many)'
    ]
  },
  {
    name: 'mcq_questions',
    description: 'Robust collection of topic practice parameters, detailed answer indicators, and exam definitions.',
    platform: 'Postgres (Cloud SQL)',
    columns: [
      { name: 'id', type: 'uuid', description: 'Question record ID', isPrimaryKey: true },
      { name: 'subject_id', type: 'varchar(50)', description: 'Course subject index link', isForeignKey: true },
      { name: 'chapter_id', type: 'varchar(50)', description: 'Chapter association target index', isForeignKey: true },
      { name: 'question_text', type: 'text', description: 'Core query parameters' },
      { name: 'options_array', type: 'jsonb / text[]', description: '4 multiple choice answer strings' },
      { name: 'correct_index', type: 'smallint', description: 'Index matching the true correct option' },
      { name: 'explanation', type: 'text', description: 'Detailed diagnostic/pathology explanation' },
      { name: 'category', type: 'varchar(50)', description: 'Tags: academic or govt_exam' }
    ]
  }
];
