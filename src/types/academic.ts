/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Subtopic {
  id: string;
  name: string;
  description: string;
}

export interface Topic {
  id: string;
  name: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  timeRequiredMinutes: number;
  isCompleted: boolean;
  
  // Topic page placeholders
  simpleExplanation: string;
  detailedExplanation: string;
  realLifeExample: string;
  laboratoryExample: string;
  clinicalExample: string;
  commonErrors: string[];
  frequentlyAskedQuestions: { question: string; answer: string }[];
  importantFormulas?: string;
  medicalTerminology: { term: string; definition: string }[];
  importantDefinitions: string[];
  flowchartPlaceholder: string;
  diagramPlaceholder: string;
  imagePlaceholder: string;
  animationPlaceholder: string;
  revisionCard: string;
  quickRecap: string[];
  practiceMcq: { question: string; options: string[]; correctAnswerIndex: number; explanation: string };
  subjectiveQuestion: { question: string; sampleAnswer: string };
  subtopics: Subtopic[];
}

export interface Practical {
  id: string;
  title: string;
  aim: string;
  principle: string;
  apparatus: string[];
  reagents: string[];
  procedure: string[];
  observation: string;
  calculation?: string;
  result: string;
  interpretation: string;
  precautions: string[];
  commonErrors: string[];
  clinicalSignificance: string;
  vivaQuestions: { question: string; answer: string }[];
  marksDistribution: { item: string; marks: number }[];
  diagramPlaceholder: string;
  photoPlaceholder: string;
  videoPlaceholder: string;
  pdfPlaceholder: string;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  questions: string[];
  dueDate: string;
  maxMarks: number;
}

export interface ChapterTest {
  id: string;
  title: string;
  timeLimitMinutes: number;
  questions: {
    id: string;
    question: string;
    options: string[];
    correctAnswerIndex: number;
    explanation: string;
  }[];
}

export interface FlashcardItem {
  id: string;
  front: string;
  back: string;
}

export interface AcademicChapter {
  id: string;
  subjectId: string;
  name: string;
  order: number;
  description: string;
  isCompleted: boolean;
  isBookmarked: boolean;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  
  // Chapter page placeholders
  introduction: string;
  learningOutcomes: string[];
  theoryPlaceholder: string;
  importantTerms: { term: string; definition: string }[];
  medicalTerminology: { term: string; definition: string }[];
  laboratoryApplication: string;
  clinicalImportance: string;
  flowchartsPlaceholder: string;
  tablesPlaceholder: string;
  diagramsPlaceholder: string;
  summary: string;
  revisionNotes: string;
  memoryTricks: string[];
  commonMistakes: string[];
  importantPoints: string[];
  govtExamTips: string[];
  previousYearQuestions: { year: number; question: string; examName: string }[];
  subjectiveQuestions: string[];
  practicalRelation: string;
  references: string[];
  pdfDownloadUrl: string;

  // Structural modules
  topics: Topic[];
  practicals: Practical[];
  vivaPrep: { question: string; answer: string }[];
  assignments: Assignment[];
  chapterTest: ChapterTest;
  revisionContent: string;
  flashcards: FlashcardItem[];
}

export interface AcademicSubject {
  id: string;
  code: string;
  name: string;
  year: 1 | 2;
  description: string;
  totalChapters: number;
  completedChapters: number;
  iconName: string;
  colorTheme: string;
  practicalLabsCount: number;
  
  // Subject page details
  overview: string;
  learningObjectives: string[];
  laboratoryImportance: string;
  careerRelevance: string;
  govtExamImportance: string;
  estimatedStudyTimeHours: number;
  difficultyLevel: 'Easy' | 'Medium' | 'Hard';
  chapters: AcademicChapter[];
}

export interface StateCurriculum {
  stateId: string;
  stateName: string;
  subjects: AcademicSubject[];
}
