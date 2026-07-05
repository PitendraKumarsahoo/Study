/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'admin';
  photoUrl: string;
  currentYear: 'first_year' | 'second_year';
  streakDays: number;
  totalXp: number;
  studyGoalMinutes: number;
  studyTimeMinutes: number;
  studyPoints: number;
  weakSubjects: string[];
  strongSubjects: string[];
  completedChaptersCount: number;
  collegeName: string;
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  year: 1 | 2;
  description: string;
  totalChapters: number;
  completedChapters: number;
  iconName: string;
  colorTheme: string; // e.g., blue, emerald, amber
  practicalLabsCount: number;
}

export interface Chapter {
  id: string;
  subjectId: string;
  name: string;
  order: number;
  description: string;
  isCompleted: boolean;
  studyMinutes: number;
  isBookmarked: boolean;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface MCQ {
  id: string;
  subjectId: string;
  chapterId: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  category: 'academic' | 'govt_exam';
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface Flashcard {
  id: string;
  subjectId: string;
  front: string;
  back: string;
  boxNumber: number; // For Leitner spacing simulation
  isEasy: boolean;
}

export interface PracticalLab {
  id: string;
  subjectId: string;
  title: string;
  objective: string;
  apparatus: string[];
  procedure: string[];
  observations: string;
  clinicalSignificance: string;
  videoUrlPlaceholder?: string;
}

export interface Diagram {
  id: string;
  title: string;
  imageUrl: string;
  category: string;
  labels: { text: string; x: number; y: number }[];
  explanation: string;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  avatar: string;
  college: string;
  xp: number;
  activeStreak: number;
  isCurrentUser?: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconName: string;
  xpAward: number;
  unlockedAt?: string;
}

export interface Note {
  id: string;
  subjectId: string;
  chapterId: string;
  title: string;
  type: 'PDF' | 'Scribble' | 'Summary';
  fileSize: string;
  downloadUrl: string;
  readCount: number;
}

export interface DailyTask {
  id: string;
  title: string;
  isCompleted: boolean;
  category: 'revision' | 'mcq' | 'lab' | 'reading';
}

export interface CurrentAffair {
  id: string;
  title: string;
  description: string;
  date: string;
  relevance: string; // e.g. "Laboratory Science News"
}

export interface PreviousYearQuestion {
  id: string;
  year: number;
  examName: string; // e.g. "OSSSC DMLT Exam"
  subject: string;
  totalQuestions: number;
  solved: boolean;
}

// Metadata structure for explaining the relational / Firebase database architecture
export interface ColumnMetadata {
  name: string;
  type: string;
  description: string;
  isPrimaryKey?: boolean;
  isForeignKey?: boolean;
}

export interface TableMetadata {
  name: string;
  description: string;
  platform: 'Postgres (Cloud SQL)' | 'Firestore (NoSQL)';
  columns: ColumnMetadata[];
  relationships?: string[];
}

export type QuestionType =
  | 'single_mcq'
  | 'multi_mcq'
  | 'true_false'
  | 'match_following'
  | 'fill_blanks'
  | 'assertion_reason'
  | 'image_based'
  | 'case_study'
  | 'lab_scenario'
  | 'practical_procedure'
  | 'instrument_id'
  | 'report_interpretation'
  | 'subjective_short'
  | 'subjective_long';

export type QuestionDifficulty =
  | 'Easy'
  | 'Medium'
  | 'Hard'
  | 'Govt Exam'
  | 'Clinical'
  | 'Practical';

export interface Question {
  id: string;
  type: QuestionType;
  question: string;
  image?: string; // For instrument / image identification
  options?: string[]; // For single_mcq, multi_mcq, true_false, assertion_reason
  correctAnswerIndex?: number; // For single_mcq, true_false, assertion_reason
  correctAnswerIndices?: number[]; // For multi_mcq
  matchLeft?: string[]; // For match_following (left column)
  matchRight?: string[]; // For match_following (right column - randomized)
  matchCorrectMap?: Record<number, number>; // Left Index -> Right Index (original correct pairs)
  correctFillInTheBlanks?: string[]; // Allowed text entries (case insensitive, trimmed)
  explanation: string;
  optionExplanations?: string[]; // Rationale for each option
  difficulty: QuestionDifficulty;
  topic?: string;
  chapter?: string;
  subject?: string;
  semester?: 'Semester 1' | 'Semester 2' | 'Semester 3' | 'Semester 4';
  year?: 1 | 2;
  tags?: string[];
  marks: number;
  negativeMarks: number;
  estimatedTimeSeconds: number;
  learningObjective?: string;
  referenceTopic?: string;
  referenceNotes?: string;
  status: 'Draft' | 'Approved';
  createdDate: string;
  modifiedDate: string;

  // Previous year questions metadata
  examName?: string;
  examYear?: number;
  examAuthority?: string;
  questionNumber?: number;
  source?: string;
}

export interface TestAttempt {
  id: string;
  testType: string; // 'topic' | 'chapter' | 'subject' | 'semester' | 'grand' | 'govt' | 'adaptive' | 'revision' | 'daily' | 'weekly' | 'monthly' | 'custom'
  testName: string;
  date: string;
  questions: Question[];
  userAnswers: Record<string, any>; // questionId -> userAnswer (index, indices, text, matched dictionary, subjective answer)
  score: number;
  maxScore: number;
  timeTakenSeconds: number;
  accuracy: number;
  correctCount: number;
  incorrectCount: number;
  skippedCount: number;
  percentile: number;
  rank: number;
}

