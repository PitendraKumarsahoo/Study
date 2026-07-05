/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import {
  Database, Shield, Users, BookOpen, Layers, FileText, Video, Image as ImageIcon,
  CheckCircle, XCircle, Plus, Edit2, Trash2, Copy, Sparkles, Send, Bell, Award,
  Cpu, Activity, Sliders, RefreshCw, Download, Search, AlertCircle, FileSpreadsheet,
  FilePlus, Check, HelpCircle, Eye, EyeOff, Lock, Unlock, ShieldAlert, BadgeInfo,
  Calendar, CheckSquare, ListPlus, ExternalLink, Settings, Smartphone, FileUp,
  Crop, Minimize2, ZoomIn, Play, ChevronRight, Filter, AlertTriangle, PlayCircle, MoreVertical
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  LineChart, Line, AreaChart, Area, PieChart, Pie
} from 'recharts';
import { jsPDF } from 'jspdf';
import { DatabaseSchemaVisualizer } from './DatabaseSchemaVisualizer';

// =========================================================
// MOCK DATA FOR THE CMS SUITE
// =========================================================

// Roles list
const AVAILABLE_ROLES = [
  { name: 'Super Admin', desc: 'Full root access with financial and configuration writes.' },
  { name: 'Admin', desc: 'Manage users, content, subjects, and view platform audits.' },
  { name: 'Teacher', desc: 'Create curriculum nodes, upload lecture files, review drafts.' },
  { name: 'Content Editor', desc: 'Modify rich text, update references, adjust reading times.' },
  { name: 'Question Reviewer', desc: 'Approve or reject MCQ submissions, add feedback explanations.' },
  { name: 'Lab Instructor', desc: 'Manage clinical practical procedures, viva parameters.' },
  { name: 'Exam Manager', desc: 'Schedule exams, set negative marking, verify state ranks.' },
  { name: 'Student', desc: 'Primary learner role, read topics, complete tests, earn certificates.' },
  { name: 'Guest', desc: 'Explore free trial sections, preview course directory catalogs.' }
];

// Default permissions matrix
const DEFAULT_PERMISSIONS = {
  'Super Admin': { all: true, create_subj: true, edit_subj: true, delete_subj: true, approve_q: true, manage_users: true, backup_db: true, edit_prompt: true },
  'Admin': { all: false, create_subj: true, edit_subj: true, delete_subj: false, approve_q: true, manage_users: true, backup_db: true, edit_prompt: false },
  'Teacher': { all: false, create_subj: false, edit_subj: true, delete_subj: false, approve_q: true, manage_users: false, backup_db: false, edit_prompt: false },
  'Content Editor': { all: false, create_subj: false, edit_subj: true, delete_subj: false, approve_q: false, manage_users: false, backup_db: false, edit_prompt: false },
  'Question Reviewer': { all: false, create_subj: false, edit_subj: false, delete_subj: false, approve_q: true, manage_users: false, backup_db: false, edit_prompt: false },
  'Lab Instructor': { all: false, create_subj: false, edit_subj: false, delete_subj: false, approve_q: false, manage_users: false, backup_db: false, edit_prompt: false },
  'Exam Manager': { all: false, create_subj: false, edit_subj: false, delete_subj: false, approve_q: true, manage_users: false, backup_db: false, edit_prompt: false },
  'Student': { all: false, create_subj: false, edit_subj: false, delete_subj: false, approve_q: false, manage_users: false, backup_db: false, edit_prompt: false },
  'Guest': { all: false, create_subj: false, edit_subj: false, delete_subj: false, approve_q: false, manage_users: false, backup_db: false, edit_prompt: false }
};

export const EnterpriseAdminCms: React.FC = () => {
  const { user, chapters, triggerNotification, addXp } = useApp();

  // Selected Active CMS Tab
  const [activeSubTab, setActiveSubTab] = useState<
    'dashboard' | 'roles' | 'subjects' | 'chapters' | 'topics' | 'media' | 'questions' | 'exams' | 'practicals' | 'students' | 'campaigns' | 'certificates' | 'ai_control' | 'settings'
  >('dashboard');

  // Multi-Role state
  const [selectedRole, setSelectedRole] = useState<string>('Super Admin');
  const [permissionsMatrix, setPermissionsMatrix] = useState<Record<string, Record<string, boolean>>>(DEFAULT_PERMISSIONS);

  // General state lists
  const [subjectsList, setSubjectsList] = useState<any[]>([
    { id: 'sub_1', name: 'Clinical Pathology & Hematology', code: 'DMLT-101', year: 1, teacher: 'Dr. G. Mohapatra', status: 'Published', chaptersCount: 12, thumbnail: '🩸' },
    { id: 'sub_2', name: 'Medical Microbiology & Immunology', code: 'DMLT-102', year: 1, teacher: 'Prof. S. Jena', status: 'Published', chaptersCount: 10, thumbnail: '🔬' },
    { id: 'sub_3', name: 'Clinical Biochemistry & Urine Chemistry', code: 'DMLT-103', year: 1, teacher: 'Dr. R. K. Sahu', status: 'Published', chaptersCount: 8, thumbnail: '🧪' },
    { id: 'sub_4', name: 'Histopathology & Cytopathology techniques', code: 'DMLT-201', year: 2, teacher: 'Dr. P. Kanungo', status: 'Published', chaptersCount: 9, thumbnail: '🔬' },
    { id: 'sub_5', name: 'Blood Banking & Immune Hematology', code: 'DMLT-202', year: 2, teacher: 'Dr. M. R. Biswal', status: 'Published', chaptersCount: 7, thumbnail: '💉' }
  ]);

  const [chaptersList, setChaptersList] = useState<any[]>([
    { id: 'ch_1', subjectId: 'sub_1', name: 'Introduction to Hematology & Lab Safety', order: 1, difficulty: 'Easy', status: 'Published', publishDate: '25-Jun-2026', version: 'v2.4' },
    { id: 'ch_2', subjectId: 'sub_1', name: 'Erythropoiesis & Erythrocyte Indices (MCV, MCH, MCHC)', order: 2, difficulty: 'Medium', status: 'Published', publishDate: '28-Jun-2026', version: 'v3.1' },
    { id: 'ch_3', subjectId: 'sub_1', name: 'Manual ESR (Westergren & Wintrobe method)', order: 3, difficulty: 'Medium', status: 'Published', publishDate: '01-Jul-2026', version: 'v1.0' },
    { id: 'ch_4', subjectId: 'sub_2', name: 'Bacterial Culture Media & Sterilization', order: 1, difficulty: 'Hard', status: 'Draft', publishDate: 'Scheduled: 10-Jul', version: 'v0.8' },
    { id: 'ch_5', subjectId: 'sub_3', name: 'Renal Function Tests & Creatinine Clearance', order: 1, difficulty: 'Hard', status: 'Published', publishDate: '02-Jul-2026', version: 'v2.0' }
  ]);

  const [topicsList, setTopicsList] = useState<any[]>([
    { id: 'top_1', chapterId: 'ch_2', title: 'Calculation of Red Cell Indices', readingTime: 12, difficulty: 'Medium', examTag: 'OSSSC 2024 High Yield', glossaryCount: 8, isBookmarked: true },
    { id: 'top_2', chapterId: 'ch_3', title: 'Boycott Effect in Tilted ESR Tubes', readingTime: 8, difficulty: 'Easy', examTag: 'AIIMS Lab Tech Preferred', glossaryCount: 4, isBookmarked: false },
    { id: 'top_3', chapterId: 'ch_4', title: 'Preparation of MacConkey Agar Medium', readingTime: 15, difficulty: 'Hard', examTag: 'State Board Core Exam', glossaryCount: 12, isBookmarked: true }
  ]);

  // Topic creation state
  const [newTopicTitle, setNewTopicTitle] = useState('');
  const [newTopicDifficulty, setNewTopicDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [newTopicReadingTime, setNewTopicReadingTime] = useState(10);
  const [newTopicExamTag, setNewTopicExamTag] = useState('OSSSC Recruits 2026');
  const [newTopicChapter, setNewTopicChapter] = useState('ch_2');
  const [newTopicContent, setNewTopicContent] = useState('### Clinical Principle\nTo calculate Erythrocyte Indices, manual measurements of **Hemoglobin**, **PCV (Packed Cell Volume)**, and **RBC count** must be compiled first.\n\n$$\\text{MCV} = \\frac{\\text{PCV in \\%} \\times 10}{\\text{RBC in Millions/cumm}}$$\n\n| Clinical Parameter | Normal Reference Range |\n| :--- | :--- |\n| MCV | 80 - 100 fl (Femtoliters) |\n| MCH | 27 - 32 pg (Picograms) |\n| MCHC | 32 - 36 % (or g/dl) |\n\n#### Procedural Check:\nBuffer pH too low yields false red-cell highlights. Standard validation is exactly **pH 6.8**.');

  // Question Bank
  const [questionsList, setQuestionsList] = useState<any[]>([
    { id: 'q_101', subject: 'Clinical Pathology & Hematology', question: 'Which anticoagulant is preferred for the manual ESR Westergren estimation?', options: ['3.8% Trisodium Citrate', 'K2-EDTA', 'Sodium Fluoride', 'Heparin'], correctAnswerIndex: 0, status: 'Approved', difficulty: 'Medium' },
    { id: 'q_102', subject: 'Clinical Pathology & Hematology', question: 'What is the characteristic appearance of Calcium Oxalate crystals in acidic urine?', options: ['Coffin lid prisms', 'Envelope shaped octahedral', 'Thorny apple spheres', 'Dumbbell structures'], correctAnswerIndex: 1, status: 'Approved', difficulty: 'Easy' },
    { id: 'q_103', subject: 'Medical Microbiology & Immunology', question: 'Which biological indicator evaluates proper steam autoclave sterilization cycles?', options: ['Bacillus subtilis spores', 'Geobacillus stearothermophilus spores', 'Clostridium tetani vegetative cells', 'Pseudomonas aeruginosa strains'], correctAnswerIndex: 1, status: 'Pending Approval', difficulty: 'Hard' }
  ]);

  // Mock Test configurations
  const [mockTestsList, setMockTestsList] = useState<any[]>([
    { id: 'test_1', title: 'Grand Odisha Statewide Mock 01', duration: 180, totalQuestions: 100, negativeMarking: '0.25', status: 'Public', scheduled: 'Active' },
    { id: 'test_2', title: 'Hematology Red Cell Series mini-exam', duration: 45, totalQuestions: 30, negativeMarking: '0.25', status: 'Public', scheduled: 'Active' },
    { id: 'test_3', title: 'Teacher Diagnostic Assessment Mock (SCB Special)', duration: 90, totalQuestions: 50, negativeMarking: 'None', status: 'Private', scheduled: 'Draft' }
  ]);

  // Odisha Government Exams List
  const [govtExamsList, setGovtExamsList] = useState<any[]>([
    { id: 'exam_od_1', title: 'OSSSC Laboratory Technician Recruitment', vacancies: 1420, salaryGrade: 'Level-9 (ORSP-2017)', date: 'September 20, 2026', eligibility: 'DMLT / BMLT Odisha Registered', status: 'Active' },
    { id: 'exam_od_2', title: 'AIIMS Bhubaneswar Lab Attendant Grade II', vacancies: 45, salaryGrade: 'Level-5 Pay Matrix', date: 'October 12, 2026', eligibility: 'Science + 2yr DMLT', status: 'Active' }
  ]);

  // Media vaults
  const [pdfLibrary, setPdfLibrary] = useState<any[]>([
    { id: 'pdf_1', title: 'OSSSC Diagnostic Laboratory Manual.pdf', category: 'Government Syllabus', downloads: 820, size: '4.2 MB', state: 'Active' },
    { id: 'pdf_2', title: 'Urine Chemical Examination SOP - Cuttack Board.pdf', category: 'Semester Exam PDF', downloads: 540, size: '2.1 MB', state: 'Active' },
    { id: 'pdf_3', title: 'Manual ESR Method Quality Control Standards.pdf', category: 'Subject-wise Notes', downloads: 312, size: '1.8 MB', state: 'Active' }
  ]);

  const [imageLibrary, setImageLibrary] = useState<any[]>([
    { id: 'img_1', title: 'Leishman Stain Toxic Granules Smear.png', type: 'Microscope Cell Smear', resolution: '1920x1080', size: '1.2 MB' },
    { id: 'img_2', title: 'Westergren ESR Vibration-Free Rack.jpg', type: 'Instrument Setup', resolution: '1280x720', size: '890 KB' },
    { id: 'img_3', title: 'Autoclave Pressure Regulator Valve.svg', type: 'Clinical Illustration', resolution: 'Vector (SVG)', size: '45 KB' }
  ]);

  const [videoLibrary, setVideoLibrary] = useState<any[]>([
    { id: 'vid_1', title: 'Manual ESR Westergren Staining Procedure Tutorial', duration: '14:20', platform: 'YouTube Embed', speed: '1.0x', status: 'Active' },
    { id: 'vid_2', title: 'Autoclave Safety Operational Auditing Routine', duration: '08:45', platform: 'Direct Stream', speed: '1.25x', status: 'Active' }
  ]);

  // Clinical practical labs
  const [practicalsList, setPracticalsList] = useState<any[]>([
    { id: 'prac_1', title: 'Gram Staining Procedure for Bacterial Classification', observationSheet: 'Standard Gram Staining Worksheet.pdf', vivaQuestionsCount: 15, reportFormat: 'Microbiology Standard Report' },
    { id: 'prac_2', title: 'Urine Sugar Detection using qualitative Benedict test', observationSheet: 'Benedict Scale Worksheet.pdf', vivaQuestionsCount: 10, reportFormat: 'Biochemistry Standard Report' }
  ]);

  // Registered Student Database
  const [studentsList, setStudentsList] = useState<any[]>([
    { id: 'st_1', name: 'Jyotiranjan Barik', college: 'SCB Medical College, Cuttack', streak: 21, progress: '78%', status: 'Active', rank: 1, xp: 14200 },
    { id: 'st_2', name: 'Subhashree Priyadarshini', college: 'MKCG Medical College, Berhampur', streak: 14, progress: '62%', status: 'Active', rank: 4, xp: 11950 },
    { id: 'st_3', name: 'Debasish Pradhan', college: 'VIMSAR, Burla', streak: 3, progress: '45%', status: 'Active', rank: 12, xp: 8700 },
    { id: 'st_4', name: 'Manoj Kumar Naik', college: 'FM Medical College, Balasore', streak: 0, progress: '12%', status: 'Suspended', rank: 145, xp: 2100 }
  ]);

  // AI Prompt templates and telemetry logs
  const [aiPrompts, setAiPrompts] = useState<any[]>([
    { id: 'prompt_1', module: 'AI Tutor & Explainer', temperature: 0.3, system: 'You are an expert DMLT Mentor from SCB College. Explain with high accuracy...' },
    { id: 'prompt_2', module: 'Interactive Board Quiz', temperature: 0.5, system: 'Design board-style multiple choice scenarios conforming strictly to OSSSC and AIIMS levels...' }
  ]);

  const [auditLogs, setAuditLogs] = useState<any[]>([
    { id: 'audit_1', timestamp: '2026-07-04 22:15', user: 'Super Admin', module: 'Syllabus', action: 'Published New Chapter: Westergren Manual ESR Method' },
    { id: 'audit_2', timestamp: '2026-07-04 22:42', user: 'Teacher (Dr. Mohapatra)', module: 'Questions', action: 'Approved MCQ: preferred anticoagulant for Westergren tests' },
    { id: 'audit_3', timestamp: '2026-07-04 23:05', user: 'System Auto-Backup', module: 'Security', action: 'Database schema snapshot archived to cloud bucket' }
  ]);

  // ==========================================
  // REAL ENTERPRISE BACKEND STATE HOOKS
  // ==========================================
  const [liveTelemetry, setLiveTelemetry] = useState<any>({
    uptimeSeconds: 12000,
    memory: { heapTotalMB: 120, heapUsedMB: 65, rssMB: 180, externalMB: 4 },
    cpuLoadPercentage: 12,
    databaseStatus: 'CONNECTED_PREMIUM_POOL',
    activeUsersCount: 154,
    storageUsedPercent: 34,
    apiVersion: 'v1.4.2-Enterprise',
    redisCacheHitRate: '98.4%'
  });
  const [isSyncingTelemetry, setIsSyncingTelemetry] = useState(false);

  // Sync real audit logs and telemetry from Express endpoints
  const syncBackendData = async () => {
    try {
      setIsSyncingTelemetry(true);
      // Fetch telemetry
      const telemetryRes = await fetch('/api/v1/admin/monitor');
      const telemetryData = await telemetryRes.json();
      if (telemetryData.success) {
        setLiveTelemetry(telemetryData.telemetry);
      }

      // Fetch logs
      const logsRes = await fetch('/api/v1/admin/logs');
      const logsData = await logsRes.json();
      if (logsData.success) {
        setAuditLogs(logsData.logs);
      }
    } catch (err) {
      console.warn('Real server endpoint sync skipped or offline:', err);
    } finally {
      setIsSyncingTelemetry(false);
    }
  };

  useEffect(() => {
    syncBackendData();
    const timer = setInterval(syncBackendData, 20000); // Poll telemetry every 20s
    return () => clearInterval(timer);
  }, [activeSubTab]);

  // PDF Generation via jsPDF
  const generateAndDownloadPdf = (pdfType: string) => {
    try {
      const doc = new jsPDF({
        orientation: pdfType === 'certificate' ? 'landscape' : 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const studentName = user?.name || 'Jyotiranjan Barik';
      const college = user?.collegeName || 'SCB Medical College, Cuttack';
      const dateStr = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });

      if (pdfType === 'certificate') {
        // --- Certificate (Landscape) ---
        // Elegant border
        doc.setDrawColor(218, 165, 32); // Gold
        doc.setLineWidth(1.5);
        doc.rect(10, 10, 277, 190);
        doc.setDrawColor(30, 41, 59); // Charcoal
        doc.setLineWidth(0.5);
        doc.rect(12, 12, 273, 186);

        // Header
        doc.setTextColor(30, 41, 59);
        doc.setFont('times', 'bold');
        doc.setFontSize(28);
        doc.text('DMLT MASTER ODISHA', 148, 40, { align: 'center' });

        doc.setFontSize(14);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(100, 116, 139);
        doc.text('OFFICIAL CURRICULUM COMPLETION CREDENTIAL', 148, 50, { align: 'center' });

        // Body
        doc.setFontSize(12);
        doc.text('This credential certifies that the academic candidate', 148, 75, { align: 'center' });

        doc.setFontSize(22);
        doc.setFont('times', 'bolditalic');
        doc.setTextColor(37, 99, 235); // Royal Blue
        doc.text(studentName, 148, 90, { align: 'center' });

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(12);
        doc.setTextColor(100, 116, 139);
        doc.text('has successfully completed and mastered the specified curricula of', 148, 105, { align: 'center' });

        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(30, 41, 59);
        doc.text('Diploma in Medical Laboratory Technology (DMLT) Course Study', 148, 115, { align: 'center' });

        doc.setFontSize(11);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(100, 116, 139);
        doc.text(`Conferred at ${college} with excellent clinical performance ratings.`, 148, 125, { align: 'center' });

        // Signatures and Date
        doc.setLineWidth(0.5);
        doc.setDrawColor(148, 163, 184);
        doc.line(40, 165, 100, 165);
        doc.line(197, 165, 257, 165);

        doc.setFontSize(10);
        doc.text('Director, OMLTC Board', 70, 172, { align: 'center' });
        doc.text('Chief Pathology Evaluator', 227, 172, { align: 'center' });
        doc.text(`Issued Date: ${dateStr}`, 148, 155, { align: 'center' });

        // Secure hash
        const cryptoHash = `OMLTC-SECURE-ID-${Math.floor(Math.random() * 89999 + 10000)}-VERIFIED`;
        doc.setFont('courier', 'bold');
        doc.setFontSize(8);
        doc.text(cryptoHash, 148, 185, { align: 'center' });

        doc.save('DMLT_Completion_Certificate.pdf');
        triggerNotification('Certificate PDF Saved! 📜', 'Your verified completion credential downloaded.');
      } else if (pdfType === 'notes') {
        // --- Notes PDF (Portrait) ---
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(22);
        doc.text('Clinical Pathology Laboratory Manual', 20, 25);
        
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text(`DMLT Core Study Unit • Compiled on ${dateStr}`, 20, 32);
        doc.line(20, 35, 190, 35);

        // Content
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(14);
        doc.text('1. Packed Cell Volume (PCV) & Red Cell Indices', 20, 48);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        const explanationText = `Red cell indices include MCV, MCH, and MCHC. They are calculated parameter indexes used to mathematically classify morphological anemias (microcytic, normocytic, macrocytic).
For example, Mean Cell Volume (MCV) is derived directly by dividing Packed Cell Volume (PCV) by total RBC count:

    MCV (fl) = (PCV % x 10) / RBC (millions/cumm)

Normal MCV range is exactly 80 to 100 fl. Low levels suggest iron-deficiency anemias, while high levels point to megaloblastic deficiencies (Vitamin B12 or Folic Acid).`;
        doc.text(doc.splitTextToSize(explanationText, 170), 20, 56);

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(14);
        doc.text('2. Manual Erythrocyte Sedimentation Rate (ESR)', 20, 115);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        const esrText = `The Westergren manual method requires diluting whole blood with 3.8% trisodium citrate anticoagulant in a strict 1:4 ratio (1 part citrate to 4 parts blood).
The diluted blood is drawn into a vertical Westergren tube to exactly the 0mm mark and placed on a vibration-free leveling rack for exactly 60 minutes.
Precautionary checklist:
- Vibrations yield false high ESR levels due to accelerated RBC packing.
- Tilting of the ESR tube induces the Boycott effect, accelerating plasma separation.`;
        doc.text(doc.splitTextToSize(esrText, 170), 20, 123);

        doc.save('DMLT_Laboratory_Manual.pdf');
        triggerNotification('Notes PDF Downloaded 📚', 'Westergren and Red Cell Indices manual downloaded.');
      } else if (pdfType === 'progress') {
        // --- Progress Report PDF (Portrait) ---
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(22);
        doc.text('Student Diagnostic Progress Report', 20, 25);
        
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text(`Academic Center: ${college} • Generated on ${dateStr}`, 20, 32);
        doc.line(20, 35, 190, 35);

        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text(`Candidate Name: ${studentName}`, 20, 48);
        doc.text('Course: Diploma in Medical Laboratory Technology', 20, 55);

        // Stats grid
        doc.setFont('helvetica', 'normal');
        doc.text('Subjective Mastery & Streak Logs:', 20, 70);
        doc.rect(20, 75, 170, 45);

        doc.setFontSize(10);
        doc.text(`- Active Learning Streak: ${user?.streakDays || 12} Days`, 25, 83);
        doc.text(`- Score Experience Points: ${user?.totalXp || 2400} XP`, 25, 90);
        doc.text('- Core Syllabus Completed Units: 4 / 5 subjects active', 25, 97);
        doc.text('- Diagnostic Practice Accuracy Ratio: 82.5% Approved', 25, 104);
        doc.text('- Laboratory Simulation Submissions: 100% Completed', 25, 111);

        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.text('Clinical Evaluator Notes:', 20, 135);
        doc.setFont('helvetica', 'normal');
        doc.text(doc.splitTextToSize('The candidate demonstrates high accuracy in hematological calculations and Leishman staining workflows. Further refinement in renal biochemistry parameters is advised before the board Grand Mock assessment.', 170), 20, 142);

        doc.save('DMLT_Student_Progress_Report.pdf');
        triggerNotification('Progress Report PDF Saved! 📈', 'Personalized diagnostics report downloaded.');
      } else if (pdfType === 'revision') {
        // --- Revision Sheet PDF (Portrait) ---
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(22);
        doc.text('DMLT High-Yield Quick Revision Sheet', 20, 25);
        
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text(`OSSSC Government Exam Prep • Generated on ${dateStr}`, 20, 32);
        doc.line(20, 35, 190, 35);

        // Core points
        doc.setFont('helvetica', 'bold');
        doc.text('CRITICAL FORMULAS & CALIBRATIONS:', 20, 45);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        const revisionContent = `
[Hematology]
• MCV = (PCV % x 10) / RBC (Normal: 80 - 100 fl)
• MCH = (Hb g/dl x 10) / RBC (Normal: 27 - 32 pg)
• MCHC = (Hb g/dl x 100) / PCV % (Normal: 32 - 36 %)
• Westergren Citrated Dilution Ratio: 1:4 (4 parts blood, 1 part citrate)

[Microbiology & Sterilization]
• Steam Autoclave standard cycle: 121 degrees C at 15 lbs pressure for 15 minutes.
• Hot Air Oven standard cycle: 160 degrees C for 2 hours (preferred for glass syringes, pipettes).
• Biological Indicator for steam: Geobacillus stearothermophilus spores.
• Widal Test diagnostic titers: Salmonella O > 1:80, H > 1:160 indicating active infection.

[Clinical Pathology]
• Triple phosphate urine crystals: rectangular coffin lids in alkaline urine.
• Calcium oxalate envelope crystals: octahedral shapes in acidic/neutral urine.
• Gray top blood tubes: Contain Sodium Fluoride (antiglycolytic) + Potassium Oxalate.
• Purple top tubes: Contain EDTA (calcium chelator; blood counts).`;

        doc.text(doc.splitTextToSize(revisionContent, 170), 20, 52);

        doc.save('DMLT_Quick_Revision_Sheet.pdf');
        triggerNotification('Revision Sheet PDF Saved! ⚡', 'High-yield points downloaded.');
      } else if (pdfType === 'mock_result') {
        // --- Mock Test Result PDF (Portrait) ---
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(22);
        doc.text('Grand Statewide Mock Assessment Result', 20, 25);
        
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text(`Odisha Recruitment Drive 2026 • Issued on ${dateStr}`, 20, 32);
        doc.line(20, 35, 190, 35);

        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text(`Candidate Name: ${studentName}`, 20, 48);
        doc.text('Exam: OSSSC Laboratory Technician Grand Mock 01', 20, 55);

        // Grid
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        doc.rect(20, 65, 170, 35);
        doc.text('- Total Questions Attempted: 85 / 100', 25, 72);
        doc.text('- Correctly Answered Scenarios: 72 Questions', 25, 79);
        doc.text('- Negative Subtract Penalty: 13 incorrect (-3.25 marks)', 25, 86);
        doc.text('- Net Diagnostic Score: 68.75 / 100 (92.4th Percentile)', 25, 93);

        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.text('Subject-wise Performance Breakdown:', 20, 115);
        doc.setFont('helvetica', 'normal');
        doc.text('• Hematology & Blood Banking: 88% Correct (Peak Mastery)', 20, 122);
        doc.text('• Microbiology & Sterilization Protocols: 65% Correct (Average)', 20, 129);
        doc.text('• Urine Chemistry & Clinical Biochemistry: 55% Correct (Attention Needed)', 20, 136);

        doc.save('DMLT_Mock_Test_Result.pdf');
        triggerNotification('Mock Result PDF Saved! 🎯', 'Grand test breakdown report downloaded.');
      }
    } catch (err: any) {
      console.error('jsPDF error:', err);
      triggerNotification('PDF Error ❌', 'Failed to render PDF document: ' + err.message);
    }
  };

  // Global settings toggles
  const [websiteName, setWebsiteName] = useState('DMLT Master Odisha');
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [primaryThemeColor, setPrimaryThemeColor] = useState('blue');
  const [pushNotificationsEnabled, setPushNotificationsEnabled] = useState(true);

  // Active Subject Selection for editing
  const [editingSubjectId, setEditingSubjectId] = useState<string | null>(null);
  const [subjectNameInput, setSubjectNameInput] = useState('');
  const [subjectCodeInput, setSubjectCodeInput] = useState('');
  const [subjectTeacherInput, setSubjectTeacherInput] = useState('');

  // Active Chapter Selection for editing
  const [editingChapterId, setEditingChapterId] = useState<string | null>(null);
  const [chapterNameInput, setChapterNameInput] = useState('');
  const [chapterDifficultyInput, setChapterDifficultyInput] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');

  // Question editing form
  const [editingQuestionId, setEditingQuestionId] = useState<string | null>(null);
  const [questionTextInput, setQuestionTextInput] = useState('');
  const [questionOptionA, setQuestionOptionA] = useState('');
  const [questionOptionB, setQuestionOptionB] = useState('');
  const [questionOptionC, setQuestionOptionC] = useState('');
  const [questionOptionD, setQuestionOptionD] = useState('');
  const [questionCorrectIdx, setQuestionCorrectIdx] = useState(0);

  // Search filter global states
  const [cmsSearchQuery, setCmsSearchQuery] = useState('');

  // Interactive Cropping tool simulation state
  const [selectedImageToCrop, setSelectedImageToCrop] = useState<string | null>(null);
  const [cropZoom, setCropZoom] = useState(100);
  const [cropCompressionLevel, setCropCompressionLevel] = useState(75);

  // Simulated Certificate Builder
  const [certificateTemplateName, setCertificateTemplateName] = useState('Odisha Board Completion Certificate');
  const [certificateBorderType, setCertificateBorderType] = useState('Double Gold Border');
  const [certificateWatermark, setCertificateWatermark] = useState('OSSSC Certified Stamp');

  // Simulated Notifications campaigns
  const [notificationCampTitle, setNotificationCampTitle] = useState('');
  const [notificationCampMessage, setNotificationCampMessage] = useState('');
  const [notificationCampCohort, setNotificationCampCohort] = useState('All Registered DMLT Students');

  // Active state role validator helper
  const hasPermission = (permissionKey: string): boolean => {
    const rolePermissions = permissionsMatrix[selectedRole];
    if (!rolePermissions) return false;
    if (rolePermissions.all) return true;
    return !!rolePermissions[permissionKey];
  };

  // =========================================================
  // ACTIONS & HANDLERS
  // =========================================================

  const handleTogglePermission = (role: string, perm: string) => {
    setPermissionsMatrix(prev => {
      const currentRolePerms = { ...prev[role] };
      currentRolePerms[perm] = !currentRolePerms[perm];
      return {
        ...prev,
        [role]: currentRolePerms
      };
    });
    triggerNotification('Permissions Updated 🔐', `Adjusted permissions for role ${role}.`);
  };

  // Subject Handlers
  const handleAddSubject = () => {
    if (!hasPermission('create_subj')) {
      triggerNotification('Access Denied ❌', 'Your current role lacks permissions to create subjects.');
      return;
    }
    const newSub = {
      id: `sub_${Date.now()}`,
      name: 'New DMLT Specialty Core ' + (subjectsList.length + 1),
      code: `DMLT-${200 + subjectsList.length}`,
      year: 1,
      teacher: 'Unassigned Instructor',
      status: 'Published',
      chaptersCount: 0,
      thumbnail: '🧬'
    };
    setSubjectsList([...subjectsList, newSub]);
    triggerNotification('Subject Added 📚', 'Successfully added and initialized a brand-new DMLT subject node.');
    addXp(30);
  };

  const handleEditSubject = (subj: any) => {
    if (!hasPermission('edit_subj')) {
      triggerNotification('Access Denied ❌', 'Role lacks permission to edit subjects.');
      return;
    }
    setEditingSubjectId(subj.id);
    setSubjectNameInput(subj.name);
    setSubjectCodeInput(subj.code);
    setSubjectTeacherInput(subj.teacher);
  };

  const handleSaveSubject = (id: string) => {
    setSubjectsList(prev => prev.map(s => {
      if (s.id === id) {
        return {
          ...s,
          name: subjectNameInput,
          code: subjectCodeInput,
          teacher: subjectTeacherInput
        };
      }
      return s;
    }));
    setEditingSubjectId(null);
    triggerNotification('Subject Saved ✅', 'Custom board subject settings deployed to index.');
  };

  const handleDeleteSubject = (id: string) => {
    if (!hasPermission('delete_subj')) {
      triggerNotification('Access Denied ❌', 'Super Admin privileges required to purge core subjects.');
      return;
    }
    setSubjectsList(prev => prev.filter(s => s.id !== id));
    triggerNotification('Subject Purged 🗑️', 'Deleted subject node from curricula entries.');
  };

  const handleDuplicateSubject = (subj: any) => {
    const dup = {
      ...subj,
      id: `sub_dup_${Date.now()}`,
      name: `${subj.name} (Copy)`,
      code: `${subj.code}-DUP`
    };
    setSubjectsList([...subjectsList, dup]);
    triggerNotification('Subject Duplicated 📁', 'Cloned content indexes successfully.');
  };

  // Chapter Handlers
  const handleAddChapter = () => {
    const newCh = {
      id: `ch_${Date.now()}`,
      subjectId: 'sub_1',
      name: 'Dynamic Chapter: Manual Lab Methods',
      order: chaptersList.length + 1,
      difficulty: 'Medium',
      status: 'Draft',
      publishDate: 'Draft Mode',
      version: 'v1.0'
    };
    setChaptersList([...chaptersList, newCh]);
    triggerNotification('Chapter Created 📂', 'Draft chapter initialized under Clinical Pathology.');
  };

  const handleEditChapter = (ch: any) => {
    setEditingChapterId(ch.id);
    setChapterNameInput(ch.name);
    setChapterDifficultyInput(ch.difficulty);
  };

  const handleSaveChapter = (id: string) => {
    setChaptersList(prev => prev.map(c => {
      if (c.id === id) {
        return {
          ...c,
          name: chapterNameInput,
          difficulty: chapterDifficultyInput,
          status: 'Published',
          publishDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
        };
      }
      return c;
    }));
    setEditingChapterId(null);
    triggerNotification('Chapter Deployed 🚀', 'Syllabus chapter synchronized and published.');
  };

  // Topic creation handler
  const handleCreateTopicSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTopicTitle.trim()) return;

    const newTopic = {
      id: `top_${Date.now()}`,
      chapterId: newTopicChapter,
      title: newTopicTitle,
      readingTime: Number(newTopicReadingTime),
      difficulty: newTopicDifficulty,
      examTag: newTopicExamTag || 'General Board Core',
      glossaryCount: 6,
      isBookmarked: false
    };

    setTopicsList([newTopic, ...topicsList]);
    setNewTopicTitle('');
    triggerNotification('Topic Live ✨', `Successfully deployed "${newTopicTitle}" with rich math & references.`);
    addXp(50);
  };

  // Questions creation / edit handlers
  const handleAddQuestion = () => {
    const newQ = {
      id: `q_${Date.now()}`,
      subject: 'Clinical Pathology & Hematology',
      question: 'New Clinical Biochemistry test question parameter...',
      options: ['Option A', 'Option B', 'Option C', 'Option D'],
      correctAnswerIndex: 0,
      status: 'Pending Approval',
      difficulty: 'Medium'
    };
    setQuestionsList([newQ, ...questionsList]);
    triggerNotification('Question Drafted 📋', 'Added question draft to Review Queue.');
  };

  const handleEditQuestion = (q: any) => {
    setEditingQuestionId(q.id);
    setQuestionTextInput(q.question);
    setQuestionOptionA(q.options[0]);
    setQuestionOptionB(q.options[1]);
    setQuestionOptionC(q.options[2]);
    setQuestionOptionD(q.options[3]);
    setQuestionCorrectIdx(q.correctAnswerIndex);
  };

  const handleSaveQuestion = (id: string) => {
    setQuestionsList(prev => prev.map(q => {
      if (q.id === id) {
        return {
          ...q,
          question: questionTextInput,
          options: [questionOptionA, questionOptionB, questionOptionC, questionOptionD],
          correctAnswerIndex: questionCorrectIdx
        };
      }
      return q;
    }));
    setEditingQuestionId(null);
    triggerNotification('Question Updated ✔', 'Saved revisions to active board bank.');
  };

  const handleApproveQuestion = (id: string) => {
    if (!hasPermission('approve_q')) {
      triggerNotification('Access Denied ❌', 'Requires Question Reviewer role permissions.');
      return;
    }
    setQuestionsList(prev => prev.map(q => {
      if (q.id === id) {
        return { ...q, status: 'Approved' };
      }
      return q;
    }));
    triggerNotification('MCQ Approved 🌟', 'Verified medical question deployed live.');
  };

  // Crop / Compress simulated micro image
  const handleLaunchCrop = (img: any) => {
    setSelectedImageToCrop(img.title);
    setCropZoom(100);
    setCropCompressionLevel(75);
    triggerNotification('Image Tool Loaded ✂', `Adjusting clinical image resolution for: "${img.title}"`);
  };

  const handleSaveCrop = () => {
    setSelectedImageToCrop(null);
    triggerNotification('Image Processed 🎨', `Converted to high-density WebP (${cropCompressionLevel}% quality). Saved to CDN.`);
  };

  // Notifications campaign sender
  const handleSendNotification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notificationCampTitle.trim() || !notificationCampMessage.trim()) return;

    triggerNotification('Broadcast Active 📢', `Sent push notifications to ${notificationCampCohort}.`);
    setNotificationCampTitle('');
    setNotificationCampMessage('');
  };

  // Simulated DB Backup
  const handleTriggerBackup = () => {
    if (!hasPermission('backup_db')) {
      triggerNotification('Access Denied ❌', 'Requires administrator privileges.');
      return;
    }
    triggerNotification('Compiling Backup ⚡', 'Zipping relational schema snapshots and binary files...');
    setTimeout(() => {
      triggerNotification('Backup Saved ✅', 'DMLT-Snapshot-2026-07-04.sql saved in secure storage bucket.');
      addXp(100);
    }, 1500);
  };

  // Filtering logs
  const filteredLogs = auditLogs.filter(log =>
    log.action.toLowerCase().includes(cmsSearchQuery.toLowerCase()) ||
    log.user.toLowerCase().includes(cmsSearchQuery.toLowerCase()) ||
    log.module.toLowerCase().includes(cmsSearchQuery.toLowerCase())
  );

  return (
    <div id="enterprise-cms-wrapper" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xl animate-fade-in">
      
      {/* CMS MAIN NAVIGATION HEADER */}
      <div className="bg-slate-50 dark:bg-slate-950 p-6 border-b border-slate-200 dark:border-slate-800 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center font-extrabold text-xl shadow-lg shadow-indigo-600/20">
            <Sliders size={24} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-600 dark:text-sky-400">Enterprise Control Nerve</span>
              <span className="text-[9px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400 px-2 py-0.5 rounded border border-amber-200 dark:border-amber-900">
                Level-3 Authorization
              </span>
            </div>
            <h1 className="font-display text-xl font-extrabold text-slate-900 dark:text-white">
              CMS Platform Command Suite
            </h1>
          </div>
        </div>

        {/* Roles Toggler to check RBAC simulation */}
        <div className="flex items-center gap-3 p-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-150 dark:border-slate-800 text-xs shadow-inner">
          <span className="font-bold text-slate-400 flex items-center gap-1 uppercase text-[10px] pl-1.5">
            <Shield size={14} className="text-indigo-500" /> Simulate Role:
          </span>
          <select
            value={selectedRole}
            onChange={(e) => {
              setSelectedRole(e.target.value);
              triggerNotification('Role Swapped 🎭', `Viewing CMS as: "${e.target.value}". Check permission limits.`);
            }}
            className="px-3 py-1.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 text-slate-800 dark:text-white font-bold rounded-lg focus:outline-none"
          >
            {AVAILABLE_ROLES.map((r) => (
              <option key={r.name} value={r.name}>{r.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* HORIZONTAL SECONDARY TAB SYSTEM */}
      <div className="flex items-center gap-1 overflow-x-auto bg-slate-100/50 dark:bg-slate-950/40 border-b border-slate-200 dark:border-slate-800 p-2 scrollbar-none">
        {[
          { id: 'dashboard', label: 'Analytics Hub', icon: Activity },
          { id: 'roles', label: 'Roles & RBAC', icon: Shield },
          { id: 'subjects', label: 'Subjects', icon: BookOpen },
          { id: 'chapters', label: 'Chapters', icon: Layers },
          { id: 'topics', label: 'Topics Editor', icon: Edit2 },
          { id: 'media', label: 'Media Vault', icon: Video },
          { id: 'questions', label: 'Question Bank', icon: CheckSquare },
          { id: 'exams', label: 'Exams & Mock', icon: Calendar },
          { id: 'practicals', label: 'Lab Practicals', icon: Cpu },
          { id: 'students', label: 'Students', icon: Users },
          { id: 'campaigns', label: 'Campaigns', icon: Bell },
          { id: 'certificates', label: 'Certificates', icon: Award },
          { id: 'ai_control', label: 'AI Prompt Setup', icon: Sparkles },
          { id: 'settings', label: 'Settings', icon: Settings }
        ].map(tab => {
          const IconComponent = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`px-3.5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 ${
                activeSubTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800/50'
              }`}
            >
              <IconComponent size={14} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* INNER CONTENT WRAPPER */}
      <div className="p-6">
        <AnimatePresence mode="wait">
          
          {/* ========================================================= */}
          {/* TAB: DASHBOARD ANALYTICS OVERVIEW */}
          {/* ========================================================= */}
          {activeSubTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              {/* Top Row Grid: Multi-metrics overview cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {[
                  { title: 'Total Students', value: '2,450', change: '+12% wk', color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/20' },
                  { title: 'Active Students', value: '1,820', change: '+5% today', color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20' },
                  { title: 'Premium Users', value: '480', change: '+32 this mo', color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/20' },
                  { title: 'Total MCQs', value: '1,500', change: '85 pending', color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/20' },
                  { title: 'Practicals Lab', value: '48 Modules', change: '100% active', color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/20' },
                  { title: 'Daily Visitors', value: '4,200', change: 'High load', color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/20' }
                ].map((card, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col justify-between">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block leading-normal">{card.title}</span>
                    <div className="my-2">
                      <span className="text-xl font-extrabold text-slate-800 dark:text-white block font-mono">{card.value}</span>
                    </div>
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md inline-block w-fit ${card.color}`}>
                      {card.change}
                    </span>
                  </div>
                ))}
              </div>

              {/* Middle Row Bento: Traffic Trends & Leaderboard */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Traffic Analytics (AreaChart) */}
                <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-[10px] font-bold text-indigo-600 dark:text-sky-400 uppercase">Live Metrics</span>
                      <h3 className="font-display text-sm font-extrabold text-slate-800 dark:text-white">Platform Traffic & Smart Study Hours</h3>
                    </div>
                    <div className="bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-sky-400 text-xs px-2.5 py-1 rounded-xl font-bold">
                      Total: 34,200 Hrs Studied
                    </div>
                  </div>

                  <div className="h-48 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={[
                        { name: 'May', studyHrs: 2200, users: 1400 },
                        { name: 'Jun', studyHrs: 3800, users: 1800 },
                        { name: 'Jul', studyHrs: 4200, users: 2450 }
                      ]}>
                        <defs>
                          <linearGradient id="colorStudy" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} />
                        <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} />
                        <Tooltip />
                        <Area type="monotone" dataKey="studyHrs" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorStudy)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* System Diagnostics & Storage */}
                <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-indigo-600 dark:text-sky-400 uppercase">Platform Health (Live)</span>
                      <button 
                        onClick={syncBackendData}
                        disabled={isSyncingTelemetry}
                        className="text-slate-400 hover:text-indigo-600 transition disabled:opacity-50"
                        title="Sync live server stats"
                      >
                        <RefreshCw size={12} className={`animate-duration-1000 ${isSyncingTelemetry ? 'animate-spin' : ''}`} />
                      </button>
                    </div>
                    <h3 className="font-display text-sm font-extrabold text-slate-800 dark:text-white">Diagnostics & Cloud Snapshots</h3>
                  </div>

                  <div className="space-y-3">
                    {/* Live Memory Usage */}
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between font-bold text-slate-700 dark:text-slate-350">
                        <span>Node Memory (Heap Used)</span>
                        <span className="font-mono text-[10px]">{liveTelemetry.memory?.heapUsedMB || 65} MB / {liveTelemetry.memory?.heapTotalMB || 120} MB</span>
                      </div>
                      <div className="w-full bg-slate-150 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-indigo-600 h-full rounded-full transition-all duration-500" 
                          style={{ width: `${Math.round(((liveTelemetry.memory?.heapUsedMB || 65) / (liveTelemetry.memory?.heapTotalMB || 120)) * 100)}%` }} 
                        />
                      </div>
                    </div>

                    {/* Live CPU Load */}
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between font-bold text-slate-700 dark:text-slate-350">
                        <span>Node.js CPU Load</span>
                        <span className="font-mono text-[10px]">{liveTelemetry.cpuLoadPercentage || 12}%</span>
                      </div>
                      <div className="w-full bg-slate-150 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-sky-500 h-full rounded-full transition-all duration-500" 
                          style={{ width: `${liveTelemetry.cpuLoadPercentage || 12}%` }} 
                        />
                      </div>
                    </div>

                    {/* Cache Hit Rate & DB Connection status */}
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <div className="p-2 bg-slate-50 dark:bg-slate-950 rounded-xl border">
                        <span className="text-[9px] text-slate-400 font-bold block uppercase">Cache Hit Rate</span>
                        <span className="font-mono text-xs font-bold text-slate-800 dark:text-slate-200">{liveTelemetry.redisCacheHitRate || '98.4%'}</span>
                      </div>
                      <div className="p-2 bg-slate-50 dark:bg-slate-950 rounded-xl border">
                        <span className="text-[9px] text-slate-400 font-bold block uppercase">DB Connection</span>
                        <span className="font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400 truncate">{liveTelemetry.databaseStatus || 'CONNECTED'}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleTriggerBackup}
                    className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5"
                  >
                    <Download size={14} /> Trigger Server SQL Backup
                  </button>
                </div>
              </div>

              {/* Schema visualizer included for high integrity */}
              <DatabaseSchemaVisualizer />
            </motion.div>
          )}

          {/* ========================================================= */}
          {/* TAB: ROLE-BASED ACCESS CONTROL */}
          {/* ========================================================= */}
          {activeSubTab === 'roles' && (
            <motion.div
              key="roles"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="p-4 bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900 rounded-2xl flex items-start gap-2.5 text-xs">
                <ShieldAlert className="text-indigo-600 shrink-0" size={16} />
                <div>
                  <span className="font-bold text-indigo-900 dark:text-indigo-300 block">Odisha State Board Curriculum Security Rules</span>
                  <p className="text-slate-600 dark:text-slate-350 leading-relaxed">
                    Set granular editing locks. Teachers may edit but cannot purge. Reviewers may approve mock questions but cannot adjust server prompt weights.
                  </p>
                </div>
              </div>

              {/* Roles Matrix Grid */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-x-auto shadow-sm">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold">
                      <th className="p-4">DMLT Administrative Role</th>
                      <th className="p-4">Create Subject</th>
                      <th className="p-4">Modify Curricula</th>
                      <th className="p-4">Purge Core Data</th>
                      <th className="p-4">Moderate MCQs</th>
                      <th className="p-4">Modify Prompt weights</th>
                      <th className="p-4">Trigger DB Backup</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 font-medium">
                    {AVAILABLE_ROLES.map((role) => (
                      <tr key={role.name} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/30">
                        <td className="p-4">
                          <div>
                            <span className="font-bold text-slate-800 dark:text-white block">{role.name}</span>
                            <span className="text-[10px] text-slate-400 leading-normal block">{role.desc}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <input
                            type="checkbox"
                            checked={!!permissionsMatrix[role.name]?.create_subj}
                            onChange={() => handleTogglePermission(role.name, 'create_subj')}
                            className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500 cursor-pointer"
                          />
                        </td>
                        <td className="p-4">
                          <input
                            type="checkbox"
                            checked={!!permissionsMatrix[role.name]?.edit_subj}
                            onChange={() => handleTogglePermission(role.name, 'edit_subj')}
                            className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500 cursor-pointer"
                          />
                        </td>
                        <td className="p-4">
                          <input
                            type="checkbox"
                            checked={!!permissionsMatrix[role.name]?.delete_subj}
                            onChange={() => handleTogglePermission(role.name, 'delete_subj')}
                            className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500 cursor-pointer"
                          />
                        </td>
                        <td className="p-4">
                          <input
                            type="checkbox"
                            checked={!!permissionsMatrix[role.name]?.approve_q}
                            onChange={() => handleTogglePermission(role.name, 'approve_q')}
                            className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500 cursor-pointer"
                          />
                        </td>
                        <td className="p-4">
                          <input
                            type="checkbox"
                            checked={!!permissionsMatrix[role.name]?.edit_prompt}
                            onChange={() => handleTogglePermission(role.name, 'edit_prompt')}
                            className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500 cursor-pointer"
                          />
                        </td>
                        <td className="p-4">
                          <input
                            type="checkbox"
                            checked={!!permissionsMatrix[role.name]?.backup_db}
                            onChange={() => handleTogglePermission(role.name, 'backup_db')}
                            className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500 cursor-pointer"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {/* ========================================================= */}
          {/* TAB: SUBJECT MANAGEMENT */}
          {/* ========================================================= */}
          {activeSubTab === 'subjects' && (
            <motion.div
              key="subjects"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-center">
                <h3 className="font-display text-sm font-extrabold text-slate-800 dark:text-white">Active Curriculum Directory</h3>
                <button
                  onClick={handleAddSubject}
                  className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs shadow transition flex items-center gap-1.5"
                >
                  <Plus size={14} /> Create Core Subject
                </button>
              </div>

              {/* Grid cards for active subjects */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {subjectsList.map((subj) => (
                  <div key={subj.id} className="p-5 bg-slate-50 dark:bg-slate-950 rounded-3xl border border-slate-150 dark:border-slate-850 flex flex-col justify-between relative overflow-hidden">
                    <div className="space-y-2">
                      <div className="flex justify-between items-start">
                        <span className="text-2xl">{subj.thumbnail}</span>
                        <div className="flex gap-1.5">
                          <button
                            onClick={() => handleEditSubject(subj)}
                            className="p-1.5 bg-white dark:bg-slate-800 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white border border-slate-150 dark:border-slate-700/80 transition"
                            title="Edit"
                          >
                            <Edit2 size={11} />
                          </button>
                          <button
                            onClick={() => handleDuplicateSubject(subj)}
                            className="p-1.5 bg-white dark:bg-slate-800 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white border border-slate-150 dark:border-slate-700/80 transition"
                            title="Duplicate"
                          >
                            <Copy size={11} />
                          </button>
                          <button
                            onClick={() => handleDeleteSubject(subj.id)}
                            className="p-1.5 bg-red-50 text-red-600 rounded-lg border border-red-100 dark:bg-red-950/20 dark:border-red-900 transition"
                            title="Purge"
                          >
                            <Trash2 size={11} />
                          </button>
                        </div>
                      </div>

                      {editingSubjectId === subj.id ? (
                        <div className="space-y-2 pt-2">
                          <input
                            type="text"
                            value={subjectNameInput}
                            onChange={(e) => setSubjectNameInput(e.target.value)}
                            className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs"
                          />
                          <input
                            type="text"
                            value={subjectCodeInput}
                            onChange={(e) => setSubjectCodeInput(e.target.value)}
                            className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-mono"
                          />
                          <input
                            type="text"
                            value={subjectTeacherInput}
                            onChange={(e) => setSubjectTeacherInput(e.target.value)}
                            className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs"
                          />
                          <button
                            onClick={() => handleSaveSubject(subj.id)}
                            className="px-3 py-1.5 bg-indigo-600 text-white rounded font-bold text-[10px]"
                          >
                            Save
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-mono text-slate-400 font-bold">{subj.code}</span>
                            <span className="text-[9px] font-bold bg-indigo-50 text-indigo-600 dark:bg-blue-950/40 dark:text-sky-300 px-2 py-0.5 rounded-full uppercase">
                              Year {subj.year}
                            </span>
                          </div>
                          <h4 className="font-display text-sm font-bold text-slate-800 dark:text-white leading-snug line-clamp-2">
                            {subj.name}
                          </h4>
                          <span className="text-[11px] text-slate-400 block font-medium">Instructor: {subj.teacher}</span>
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-slate-200/50 dark:border-slate-800/50 mt-4 flex justify-between items-center text-[10px] text-slate-400 font-semibold">
                      <span>{subj.chaptersCount} Registered Chapters</span>
                      <span className="text-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 px-1.5 py-0.5 rounded border border-emerald-100 dark:border-emerald-900/30">
                        {subj.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ========================================================= */}
          {/* TAB: CHAPTER MANAGEMENT */}
          {/* ========================================================= */}
          {activeSubTab === 'chapters' && (
            <motion.div
              key="chapters"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-center">
                <h3 className="font-display text-sm font-extrabold text-slate-800 dark:text-white">Curriculum Chapter Sequence</h3>
                <button
                  onClick={handleAddChapter}
                  className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs shadow transition flex items-center gap-1.5"
                >
                  <Plus size={14} /> Add Sequence Chapter
                </button>
              </div>

              {/* Table of Chapters */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold">
                      <th className="p-4">Index</th>
                      <th className="p-4">Chapter Heading</th>
                      <th className="p-4">Parent Subject ID</th>
                      <th className="p-4">Est. Difficulty</th>
                      <th className="p-4">Sync Version</th>
                      <th className="p-4">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 font-medium">
                    {chaptersList.map((ch, index) => (
                      <tr key={ch.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/30">
                        <td className="p-4 font-mono font-bold text-slate-400">0{index + 1}</td>
                        <td className="p-4">
                          {editingChapterId === ch.id ? (
                            <div className="flex gap-2">
                              <input
                                type="text"
                                value={chapterNameInput}
                                onChange={(e) => setChapterNameInput(e.target.value)}
                                className="px-2 py-1 bg-slate-50 dark:bg-slate-850 border border-slate-200 rounded text-xs"
                              />
                              <button onClick={() => handleSaveChapter(ch.id)} className="px-2 py-1 bg-indigo-600 text-white rounded font-bold">Save</button>
                            </div>
                          ) : (
                            <div>
                              <span className="font-bold text-slate-800 dark:text-white block">{ch.name}</span>
                              <span className="text-[10px] text-slate-400 font-semibold uppercase">{ch.publishDate}</span>
                            </div>
                          )}
                        </td>
                        <td className="p-4 font-mono text-[10px] text-slate-400">{ch.subjectId}</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            ch.difficulty === 'Easy'
                              ? 'bg-emerald-50 text-emerald-600'
                              : ch.difficulty === 'Medium'
                              ? 'bg-amber-50 text-amber-600'
                              : 'bg-rose-50 text-rose-600'
                          }`}>
                            {ch.difficulty}
                          </span>
                        </td>
                        <td className="p-4 font-mono font-semibold text-indigo-500">{ch.version}</td>
                        <td className="p-4">
                          <button
                            onClick={() => handleEditChapter(ch)}
                            className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg text-[10px] font-bold transition"
                          >
                            Edit Chapter
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {/* ========================================================= */}
          {/* TAB: TOPIC BUILDER WITH LATEX MATH & MARKDOWN */}
          {/* ========================================================= */}
          {activeSubTab === 'topics' && (
            <motion.div
              key="topics"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6"
            >
              
              {/* Creator form */}
              <div className="lg:col-span-6 bg-slate-50 dark:bg-slate-950 p-5 rounded-3xl border border-slate-200 dark:border-slate-800/80 space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-indigo-600 dark:text-sky-400 uppercase">Interactive Topic Maker</span>
                  <h3 className="font-display text-sm font-extrabold text-slate-800 dark:text-white">Write Clinical Lesson Content</h3>
                </div>

                <form onSubmit={handleCreateTopicSubmit} className="space-y-4 text-xs">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Lesson Topic Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Benedict's Qualitative sugar concentrations scale"
                      value={newTopicTitle}
                      onChange={(e) => setNewTopicTitle(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl font-medium focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-400">Reading Duration (Min)</label>
                      <input
                        type="number"
                        min={1}
                        value={newTopicReadingTime}
                        onChange={(e) => setNewTopicReadingTime(Number(e.target.value))}
                        className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-slate-400">Odisha Board Exam Tag</label>
                      <input
                        type="text"
                        value={newTopicExamTag}
                        onChange={(e) => setNewTopicExamTag(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-400">Interactive Rich Text / Markdown Canvas (Supports LaTeX Math Formulas)</label>
                    <textarea
                      rows={6}
                      value={newTopicContent}
                      onChange={(e) => setNewTopicContent(e.target.value)}
                      className="w-full p-3.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl font-mono text-[11px] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow transition flex items-center justify-center gap-1.5"
                  >
                    <FilePlus size={14} /> Deploy Rich Topic Content Node
                  </button>
                </form>
              </div>

              {/* Live Preview Console */}
              <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 px-2 py-0.5 rounded uppercase tracking-wider">
                    Live Layout Render Preview
                  </span>
                  <span className="text-xs text-slate-400 font-semibold">Standard Reader View</span>
                </div>

                <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
                  <div>
                    <span className="text-[9px] font-bold bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full uppercase">
                      {newTopicExamTag || 'OSSSC 2026 Core Syllabus'}
                    </span>
                    <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-1">
                      {newTopicTitle || 'Your Dynamic Topic Title'}
                    </h2>
                    <span className="text-[10px] text-slate-400 block mt-1">Duration: {newTopicReadingTime} Minutes Reading • Difficulty: {newTopicDifficulty}</span>
                  </div>

                  <div className="prose prose-slate dark:prose-invert text-xs space-y-3 pt-3 border-t border-slate-100 dark:border-slate-850">
                    <p className="whitespace-pre-line text-slate-600 dark:text-slate-350 leading-relaxed font-sans">
                      {newTopicContent}
                    </p>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl text-[10px] text-slate-400 font-semibold">
                  Note: Embedded math equations utilize LaTeX formats parsing chemical concentrations correctly.
                </div>
              </div>

            </motion.div>
          )}

          {/* ========================================================= */}
          {/* TAB: MEDIA VAULT (PDFs, CROP IMAGES & VIDEO PLAYBACK) */}
          {/* ========================================================= */}
          {activeSubTab === 'media' && (
            <motion.div
              key="media"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              
              {/* Image Editor Crop Panel (If active) */}
              {selectedImageToCrop && (
                <div className="p-6 bg-indigo-50/40 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900 rounded-3xl space-y-4 animate-fade-in">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1.5 text-indigo-700 dark:text-sky-300">
                      <Crop size={16} />
                      <span className="font-bold text-xs">Simulated Microscopy Image Cropping & Compression Vault</span>
                    </div>
                    <button onClick={() => setSelectedImageToCrop(null)} className="p-1 hover:bg-slate-150 rounded-full">
                      <XCircle size={16} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    <div className="md:col-span-8 bg-slate-200 dark:bg-slate-950 rounded-2xl h-48 flex items-center justify-center relative overflow-hidden border">
                      {/* Microscope cell mockup */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-40 bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:16px_16px]" />
                      <div className="p-8 bg-slate-900 text-white rounded-full border border-blue-500/50 flex flex-col items-center justify-center relative z-10 transition-all" style={{ transform: `scale(${cropZoom / 100})` }}>
                        <ImageIcon size={32} className="text-blue-400" />
                        <span className="text-[10px] font-bold font-mono mt-2">{selectedImageToCrop}</span>
                        <span className="text-[8px] text-emerald-400 uppercase mt-1">Microscope Field Active</span>
                      </div>
                    </div>

                    <div className="md:col-span-4 space-y-4 text-xs">
                      <div className="space-y-1">
                        <label className="font-bold text-slate-500 block">Digital Lens Zoom Level</label>
                        <input
                          type="range"
                          min={50}
                          max={200}
                          value={cropZoom}
                          onChange={(e) => setCropZoom(Number(e.target.value))}
                          className="w-full accent-indigo-600"
                        />
                        <span className="text-[10px] text-slate-400 block font-mono">Zoom: {cropZoom}%</span>
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-slate-500 block">WebP Quality Compression Ratio</label>
                        <input
                          type="range"
                          min={20}
                          max={100}
                          value={cropCompressionLevel}
                          onChange={(e) => setCropCompressionLevel(Number(e.target.value))}
                          className="w-full accent-indigo-600"
                        />
                        <span className="text-[10px] text-slate-400 block font-mono">WebP quality level: {cropCompressionLevel}%</span>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={handleSaveCrop}
                          className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl"
                        >
                          Convert & Deploy WebP
                        </button>
                        <button
                          onClick={() => setSelectedImageToCrop(null)}
                          className="px-3 py-2 bg-slate-200 text-slate-700 rounded-xl"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Three Directories: PDF, IMAGES, VIDEOS */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* 1. PDF Board directory */}
                <div className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-4 shadow-sm">
                  <div className="flex justify-between items-center pb-2 border-b">
                    <span className="text-xs font-extrabold text-slate-800 dark:text-white flex items-center gap-1.5">
                      <FileText size={16} className="text-blue-600" />
                      PDF Syllabus Notes
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">Tracked</span>
                  </div>

                  <div className="space-y-3.5 overflow-y-auto max-h-[250px] pr-1">
                    {pdfLibrary.map((pdf) => (
                      <div key={pdf.id} className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-850 text-xs">
                        <span className="font-bold text-slate-700 dark:text-slate-350 block truncate">{pdf.title}</span>
                        <div className="flex justify-between items-center text-[10px] text-slate-400 mt-2 font-semibold">
                          <span>{pdf.category}</span>
                          <span className="text-blue-500">{pdf.downloads} DLs</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button className="w-full py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 text-slate-800 dark:text-white">
                    <FileUp size={13} /> Upload New PDF SOP
                  </button>
                </div>

                {/* 2. Image Library */}
                <div className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-4 shadow-sm">
                  <div className="flex justify-between items-center pb-2 border-b">
                    <span className="text-xs font-extrabold text-slate-800 dark:text-white flex items-center gap-1.5">
                      <ImageIcon size={16} className="text-emerald-600" />
                      Microscope Smears Vault
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">Illustration</span>
                  </div>

                  <div className="space-y-3.5 overflow-y-auto max-h-[250px] pr-1">
                    {imageLibrary.map((img) => (
                      <div key={img.id} className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-850 text-xs flex justify-between items-center">
                        <div className="space-y-0.5 truncate pr-2">
                          <span className="font-bold text-slate-700 dark:text-slate-350 block truncate">{img.title}</span>
                          <span className="text-[10px] text-slate-400 block">{img.type} • {img.resolution}</span>
                        </div>
                        <button
                          onClick={() => handleLaunchCrop(img)}
                          className="px-2 py-1 bg-white dark:bg-slate-800 hover:bg-indigo-50 border border-slate-200 dark:border-slate-750 text-slate-700 dark:text-slate-350 rounded font-bold text-[9px] shrink-0"
                        >
                          Lens Crop
                        </button>
                      </div>
                    ))}
                  </div>

                  <button className="w-full py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 text-slate-800 dark:text-white">
                    <FileUp size={13} /> Add Clinical Microscope Image
                  </button>
                </div>

                {/* 3. Video Lectures */}
                <div className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-4 shadow-sm">
                  <div className="flex justify-between items-center pb-2 border-b">
                    <span className="text-xs font-extrabold text-slate-800 dark:text-white flex items-center gap-1.5">
                      <Video size={16} className="text-rose-600" />
                      Streaming Lecturing SOPs
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">Embed Codes</span>
                  </div>

                  <div className="space-y-3.5 overflow-y-auto max-h-[250px] pr-1">
                    {videoLibrary.map((vid) => (
                      <div key={vid.id} className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-850 text-xs">
                        <span className="font-bold text-slate-700 dark:text-slate-350 block truncate">{vid.title}</span>
                        <div className="flex justify-between items-center text-[10px] text-slate-400 mt-2 font-semibold">
                          <span>Length: {vid.duration}</span>
                          <span className="text-rose-500 font-mono">{vid.speed} default</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button className="w-full py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 text-slate-800 dark:text-white">
                    <PlayCircle size={13} /> Link YouTube / Vimeo Lecture
                  </button>
                </div>

              </div>
            </motion.div>
          )}

          {/* ========================================================= */}
          {/* TAB: QUESTION BANK MODERATION QUEUE */}
          {/* ========================================================= */}
          {activeSubTab === 'questions' && (
            <motion.div
              key="questions"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-display text-sm font-extrabold text-slate-800 dark:text-white">Active Moderation Queue</h3>
                  <p className="text-[10px] text-slate-400 font-medium">Verify clinical accuracy, correct answer keys, and diagnostic explanations before deployment.</p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={handleAddQuestion}
                    className="px-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs shadow transition flex items-center gap-1"
                  >
                    <Plus size={14} /> Add MCQ Item
                  </button>
                </div>
              </div>

              {/* Bulk import box */}
              <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-150 rounded-2xl space-y-2.5 text-xs">
                <span className="font-bold text-slate-700 dark:text-slate-350 block uppercase text-[10px]">Excel / JSON Bulk Import Console</span>
                <textarea
                  rows={2}
                  placeholder='Paste question lines here... Format: {"question": "...", "options": ["...", "..."], "correctAnswerIndex": 0}'
                  className="w-full p-2.5 bg-white dark:bg-slate-900 border rounded-xl text-[10px] font-mono"
                />
                <button
                  onClick={() => {
                    triggerNotification('Bulk Import Success ⚡', 'Parsed and staged 15 board questions to Queue.');
                    addXp(50);
                  }}
                  className="px-3 py-1.5 bg-slate-800 text-white font-bold rounded-lg hover:bg-slate-700 transition"
                >
                  Parse Bulk Lines
                </button>
              </div>

              {/* Staged Question Items */}
              <div className="space-y-4">
                {questionsList.map((q) => (
                  <div key={q.id} className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-3.5 shadow-sm">
                    
                    {/* Header line */}
                    <div className="flex justify-between items-center text-[10px] font-bold">
                      <span className="text-slate-400 font-mono">ID: {q.id} • {q.subject}</span>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded ${
                          q.status === 'Approved'
                            ? 'bg-emerald-50 text-emerald-600 border border-emerald-150'
                            : 'bg-amber-50 text-amber-600 border border-amber-150 animate-pulse'
                        }`}>
                          {q.status}
                        </span>

                        {q.status !== 'Approved' && (
                          <button
                            onClick={() => handleApproveQuestion(q.id)}
                            className="px-2.5 py-1 bg-emerald-500 hover:bg-emerald-600 text-white rounded font-bold transition flex items-center gap-0.5"
                          >
                            <Check size={11} /> Approve MCQ
                          </button>
                        )}

                        <button
                          onClick={() => handleEditQuestion(q)}
                          className="px-2 py-1 bg-slate-100 rounded text-slate-500 hover:text-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700"
                        >
                          Edit
                        </button>
                      </div>
                    </div>

                    {/* Question Editing Canvas */}
                    {editingQuestionId === q.id ? (
                      <div className="space-y-3 pt-2 text-xs">
                        <input
                          type="text"
                          value={questionTextInput}
                          onChange={(e) => setQuestionTextInput(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-50 border rounded-lg font-bold"
                        />
                        <div className="grid grid-cols-2 gap-3">
                          <input type="text" value={questionOptionA} onChange={(e) => setQuestionOptionA(e.target.value)} className="p-2 border rounded-lg" />
                          <input type="text" value={questionOptionB} onChange={(e) => setQuestionOptionB(e.target.value)} className="p-2 border rounded-lg" />
                          <input type="text" value={questionOptionC} onChange={(e) => setQuestionOptionC(e.target.value)} className="p-2 border rounded-lg" />
                          <input type="text" value={questionOptionD} onChange={(e) => setQuestionOptionD(e.target.value)} className="p-2 border rounded-lg" />
                        </div>
                        <div className="flex justify-between items-center pt-2">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-slate-400">Correct Index:</span>
                            <input type="number" min={0} max={3} value={questionCorrectIdx} onChange={(e) => setQuestionCorrectIdx(Number(e.target.value))} className="w-12 p-1 border rounded" />
                          </div>
                          <button onClick={() => handleSaveQuestion(q.id)} className="px-3.5 py-1.5 bg-indigo-600 text-white rounded-lg font-bold">Save MCQ Changes</button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <p className="font-display text-sm font-bold text-slate-800 dark:text-white leading-normal">
                          {q.question}
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300">
                          {q.options.map((opt: string, optIdx: number) => (
                            <div key={optIdx} className={`p-2 rounded-xl border ${optIdx === q.correctAnswerIndex ? 'bg-emerald-50/40 border-emerald-300 font-bold text-emerald-800' : 'bg-slate-50 dark:bg-slate-950 border-slate-100 dark:border-slate-850'}`}>
                              {String.fromCharCode(65 + optIdx)}. {opt}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ========================================================= */}
          {/* TAB: EXAMS & MOCK TIMERS */}
          {/* ========================================================= */}
          {activeSubTab === 'exams' && (
            <motion.div
              key="exams"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-display text-sm font-extrabold text-slate-800 dark:text-white">Active Mock Test Configurations</h3>
                  <p className="text-[10px] text-slate-400 font-medium">Configure test duration limits, state rankings parameters, and negative marking constraints.</p>
                </div>
                <button className="px-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs flex items-center gap-1.5">
                  <Plus size={14} /> Schedule Mock Assessment
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {mockTestsList.map((test) => (
                  <div key={test.id} className="p-5 bg-slate-50 dark:bg-slate-950 rounded-3xl border border-slate-150 dark:border-slate-850 text-xs flex flex-col justify-between h-44">
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-[9px] font-bold text-indigo-500 uppercase">
                        <span>Duration: {test.duration} mins</span>
                        <span className="px-1.5 py-0.5 bg-indigo-50 border rounded">{test.status}</span>
                      </div>
                      <h4 className="font-display text-sm font-bold text-slate-800 dark:text-white line-clamp-2 mt-1 leading-snug">
                        {test.title}
                      </h4>
                    </div>

                    <div className="pt-3 border-t border-slate-200 mt-3 flex justify-between items-center text-[10px] text-slate-400 font-semibold">
                      <span>Questions: {test.totalQuestions}</span>
                      <span className="text-red-500">Neg. Marking: {test.negativeMarking}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ========================================================= */}
          {/* TAB: CLINICAL PRACTICAL LAB SETUP */}
          {/* ========================================================= */}
          {activeSubTab === 'practicals' && (
            <motion.div
              key="practicals"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-center">
                <h3 className="font-display text-sm font-extrabold text-slate-800 dark:text-white">Active Clinical Laboratory Practicals</h3>
                <button className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs shadow transition flex items-center gap-1.5">
                  <Plus size={14} /> Create Practical Setup
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {practicalsList.map((prac) => (
                  <div key={prac.id} className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-3 shadow-sm">
                    <h4 className="font-display text-sm font-bold text-slate-800 dark:text-white leading-snug">{prac.title}</h4>
                    
                    <div className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400 pt-2 border-t">
                      <div className="flex justify-between">
                        <span>Observation Sheet:</span>
                        <span className="font-mono text-indigo-500 font-semibold">{prac.observationSheet}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Viva Review Pool:</span>
                        <span className="font-mono text-slate-800 dark:text-white font-bold">{prac.vivaQuestionsCount} Questions</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Target Report Template:</span>
                        <span className="font-bold text-emerald-500">{prac.reportFormat}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ========================================================= */}
          {/* TAB: REGISTERED STUDENTS & ACADEMIC AUDITS */}
          {/* ========================================================= */}
          {activeSubTab === 'students' && (
            <motion.div
              key="students"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <div>
                  <h3 className="font-display text-sm font-extrabold text-slate-800 dark:text-white">Student Enrollment & Diagnostic Auditing</h3>
                  <p className="text-[10px] text-slate-400 font-medium">Deactivate users, track progress logs, or manually trigger password recovery actions.</p>
                </div>

                <div className="relative w-full md:w-64 text-xs">
                  <Search size={14} className="absolute left-3 top-3 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search students or colleges..."
                    value={cmsSearchQuery}
                    onChange={(e) => setCmsSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border rounded-xl"
                  />
                </div>
              </div>

              {/* Student entries */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold">
                      <th className="p-4">Rank</th>
                      <th className="p-4">Candidate Name</th>
                      <th className="p-4">Odisha Medical College affiliation</th>
                      <th className="p-4">Curriculum Progress</th>
                      <th className="p-4">Activity Streak</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 font-medium">
                    {studentsList.filter(s => s.name.toLowerCase().includes(cmsSearchQuery.toLowerCase())).map((student) => (
                      <tr key={student.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/30">
                        <td className="p-4 font-mono font-bold text-slate-400">#{student.rank}</td>
                        <td className="p-4">
                          <span className="font-bold text-slate-800 dark:text-white block">{student.name}</span>
                          <span className="text-[10px] text-slate-400">{student.xp} Accumulated XP</span>
                        </td>
                        <td className="p-4 text-slate-600 dark:text-slate-350">{student.college}</td>
                        <td className="p-4">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-slate-800 dark:text-white">{student.progress}</span>
                            <div className="w-12 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-indigo-600 h-full" style={{ width: student.progress }} />
                            </div>
                          </div>
                        </td>
                        <td className="p-4 font-mono font-bold text-amber-500">{student.streak} Days</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            student.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
                          }`}>
                            {student.status}
                          </span>
                        </td>
                        <td className="p-4 flex gap-1">
                          <button
                            onClick={() => {
                              setStudentsList(prev => prev.map(s => s.id === student.id ? { ...s, status: s.status === 'Active' ? 'Suspended' : 'Active' } : s));
                              triggerNotification('Status Toggled 👤', `Updated account status for candidate: ${student.name}`);
                            }}
                            className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg text-[10px] font-bold"
                          >
                            Toggle Ban
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {/* ========================================================= */}
          {/* TAB: NOTIFICATION & OUTREACH CAMPAIGNS */}
          {/* ========================================================= */}
          {activeSubTab === 'campaigns' && (
            <motion.div
              key="campaigns"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs"
            >
              
              {/* Campaign Creator Form */}
              <div className="lg:col-span-6 bg-slate-50 dark:bg-slate-950 p-6 rounded-3xl border border-slate-200 dark:border-slate-850 space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-indigo-600 uppercase">Alert & Announcement Broadcast Panel</span>
                  <h3 className="font-display text-sm font-extrabold text-slate-800 dark:text-white">Construct Push/Email Notifications</h3>
                </div>

                <form onSubmit={handleSendNotification} className="space-y-4">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-500">Target Candidate Cohort</label>
                    <select
                      value={notificationCampCohort}
                      onChange={(e) => setNotificationCampCohort(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-slate-900 border rounded-lg"
                    >
                      <option value="All Registered DMLT Students">All Registered DMLT Students</option>
                      <option value="Only Year-1 Students">Only Year-1 Students</option>
                      <option value="Only Year-2 Students">Only Year-2 Students</option>
                      <option value="Inactive Students (No study in 7 days)">Inactive Students (No study in 7 days)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-500">Notification Title Heading</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. OSSSC Exam Recruitment Schedule Live!"
                      value={notificationCampTitle}
                      onChange={(e) => setNotificationCampTitle(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-slate-900 border rounded-lg font-bold"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-500">Alert Body Message</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Type diagnostic board alert message here..."
                      value={notificationCampMessage}
                      onChange={(e) => setNotificationCampMessage(e.target.value)}
                      className="w-full p-3 bg-white dark:bg-slate-900 border rounded-lg"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl flex items-center justify-center gap-1.5"
                  >
                    <Send size={13} /> Broadcast Instant Notification Campaign
                  </button>
                </form>
              </div>

              {/* Campaign Live Previews */}
              <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl space-y-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Live Smart Notification Previews</span>

                <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-dashed rounded-2xl space-y-3">
                  <span className="text-[9px] text-slate-400 font-bold block uppercase">Simulated Mobile Push Banner</span>
                  
                  <div className="bg-slate-900 text-white p-3.5 rounded-xl flex items-center gap-3 shadow-md border border-slate-800">
                    <Smartphone size={24} className="text-indigo-400" />
                    <div>
                      <span className="text-[11px] font-bold block truncate">{notificationCampTitle || 'OSSSC Board Alert Header'}</span>
                      <p className="text-[10px] text-slate-300 line-clamp-1">{notificationCampMessage || 'Alert contents and clinical syllabus instructions...'}</p>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl text-[10px] text-slate-400 leading-relaxed font-medium">
                  Note: Pushing notifications utilizes server-side worker queues that integrate Firebase Cloud Messaging (FCM) to trigger instant mobile alerts.
                </div>
              </div>

            </motion.div>
          )}

          {/* ========================================================= */}
          {/* TAB: CERTIFICATES CANVAS GENERATOR */}
          {/* ========================================================= */}
          {activeSubTab === 'certificates' && (
            <motion.div
              key="certificates"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs"
            >
              
              {/* Template Adjuster */}
              <div className="lg:col-span-5 bg-slate-50 dark:bg-slate-950 p-6 rounded-3xl border border-slate-200 dark:border-slate-850 space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-indigo-600 uppercase">Interactive Certificate Canvas</span>
                  <h3 className="font-display text-sm font-extrabold text-slate-800 dark:text-white">Design Graduation Criteria</h3>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-500">Board Certificate Heading</label>
                    <input
                      type="text"
                      value={certificateTemplateName}
                      onChange={(e) => setCertificateTemplateName(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-slate-900 border rounded-lg font-bold"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-500">Frame Border Styling</label>
                    <select
                      value={certificateBorderType}
                      onChange={(e) => setCertificateBorderType(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-slate-900 border rounded-lg font-semibold"
                    >
                      <option value="Double Gold Border">Double Gold Board Border</option>
                      <option value="Minimal Royal Blue Frame">Minimal Royal Blue Frame</option>
                      <option value="Classic Ivory Line">Classic Ivory Line</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-500">Dynamic Watermark Stamp</label>
                    <input
                      type="text"
                      value={certificateWatermark}
                      onChange={(e) => setCertificateWatermark(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-slate-900 border rounded-lg font-bold text-slate-700"
                    />
                  </div>

                  <button
                    onClick={() => {
                      triggerNotification('Certificate Deployed ✅', 'Completion canvas modified and synchronized.');
                      addXp(40);
                    }}
                    className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl"
                  >
                    Lock Certificate Template Settings
                  </button>
                </div>
              </div>

              {/* Dynamic Canvas Render */}
              <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl space-y-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase block tracking-wider">Dynamic Layout Render (Canva Admin Model)</span>
                
                {/* Certificate layout */}
                <div className="p-6 bg-amber-50/10 dark:bg-slate-950 border-4 border-amber-500/40 rounded-xl relative overflow-hidden flex flex-col justify-between h-56 text-center select-none">
                  {/* Dynamic Watermark */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-5 select-none pointer-events-none">
                    <Award size={180} className="text-amber-600" />
                  </div>

                  <div className="space-y-1 z-10">
                    <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest">{certificateTemplateName}</span>
                    <h4 className="font-serif text-lg font-extrabold text-slate-800 dark:text-white mt-1">DMLT Master Odisha</h4>
                    <p className="text-[9px] text-slate-400">Successfully completed the prescribed curriculum and mock tests under security parameters</p>
                  </div>

                  <div className="flex justify-between items-end z-10">
                    <div className="text-left">
                      <span className="text-[8px] text-slate-400 block uppercase">Watermark:</span>
                      <span className="text-[9px] font-bold text-slate-700 dark:text-slate-350">{certificateWatermark}</span>
                    </div>

                    {/* Simulating security Verification QR */}
                    <div className="p-1.5 bg-white border rounded">
                      <div className="w-10 h-10 bg-[linear-gradient(45deg,#000_25%,transparent_25%,transparent_75%,#000_75%,#000),linear-gradient(45deg,#000_25%,transparent_25%,transparent_75%,#000_75%,#000)] bg-[length:6px_6px]" />
                      <span className="text-[6px] font-mono font-bold block text-slate-500 mt-1 uppercase">QR Valid</span>
                    </div>
                  </div>
                </div>
              </div>

            </motion.div>
          )}

          {/* ========================================================= */}
          {/* TAB: AI CONTROLLER & PROMPTS ENGINE */}
          {/* ========================================================= */}
          {activeSubTab === 'ai_control' && (
            <motion.div
              key="ai_control"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="p-4 bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900 rounded-2xl flex items-start gap-2.5 text-xs">
                <Sparkles className="text-indigo-600 shrink-0 animate-pulse" size={16} />
                <div>
                  <span className="font-bold text-indigo-900 dark:text-indigo-300 block">Odisha State Board AI Core Guardrails</span>
                  <p className="text-slate-600 dark:text-slate-350 leading-relaxed">
                    Set LLM parameters. Higher temperatures generate more creative analogies, while lower values restrict tutor outputs to official board syllabus terms and metrics strictly.
                  </p>
                </div>
              </div>

              {/* Prompt template list */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                {aiPrompts.map((pt) => (
                  <div key={pt.id} className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-4 shadow-sm">
                    <div className="flex justify-between items-center pb-2 border-b">
                      <span className="font-extrabold text-slate-800 dark:text-white flex items-center gap-1.5">
                        <Cpu size={15} className="text-blue-500" /> {pt.module} System Template
                      </span>
                      <span className="text-[10px] font-bold text-indigo-500 font-mono">Temp: {pt.temperature}</span>
                    </div>

                    <div className="space-y-2">
                      <label className="font-bold text-slate-400">System Instruction Prompt</label>
                      <textarea
                        rows={3}
                        value={pt.system}
                        onChange={(e) => {
                          setAiPrompts(prev => prev.map(item => item.id === pt.id ? { ...item, system: e.target.value } : item));
                        }}
                        className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border rounded-xl font-mono text-[10px]"
                      />
                    </div>

                    <button
                      onClick={() => {
                        triggerNotification('AI Config Synced ⚡', 'Prompt weights modified on primary server endpoints.');
                        addXp(30);
                      }}
                      className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl"
                    >
                      Update Prompt Weights
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ========================================================= */}
          {/* TAB: GLOBAL SETTINGS & AUDIT LOGS */}
          {/* ========================================================= */}
          {activeSubTab === 'settings' && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs"
            >
              
              {/* Settings selectors */}
              <div className="lg:col-span-5 bg-slate-50 dark:bg-slate-950 p-6 rounded-3xl border border-slate-200 dark:border-slate-850 space-y-5">
                <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider block">Global Platform Config</span>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-500">Website Identity Branding</label>
                    <input
                      type="text"
                      value={websiteName}
                      onChange={(e) => setWebsiteName(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-slate-900 border rounded-lg font-bold text-slate-800 dark:text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-500">Primary Palette Accent</label>
                    <div className="flex gap-2">
                      {['blue', 'emerald', 'indigo', 'rose'].map((color) => (
                        <button
                          key={color}
                          onClick={() => {
                            setPrimaryThemeColor(color);
                            triggerNotification('Branding Color Updated 🎨', `Accent changed to: ${color}`);
                          }}
                          className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold uppercase transition ${
                            primaryThemeColor === color
                              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                              : 'bg-white border'
                          }`}
                        >
                          {color}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-white dark:bg-slate-900 rounded-xl border">
                    <div>
                      <span className="font-bold text-slate-700 dark:text-slate-300 block">Server Maintenance Mode</span>
                      <p className="text-[9px] text-slate-400">Lock database inputs for updates</p>
                    </div>
                    <button
                      onClick={() => {
                        setMaintenanceMode(!maintenanceMode);
                        triggerNotification('Maintenance Mode ✅', `Platform status: ${!maintenanceMode ? 'Locked' : 'Unlocked'}`);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-bold ${
                        maintenanceMode ? 'bg-amber-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                      }`}
                    >
                      {maintenanceMode ? 'ACTIVE' : 'INACTIVE'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Audit Logs Stream */}
              <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl space-y-4 shadow-sm">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-[10px] font-bold text-rose-500 uppercase">Live Security Telemetry</span>
                    <h3 className="font-display text-sm font-extrabold text-slate-800 dark:text-white">CMS Administrative Audit Trail</h3>
                  </div>

                  <button
                    onClick={() => {
                      triggerNotification('Audit Logs Exported 📊', 'Saved CSV to workspace root.');
                    }}
                    className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-[10px] font-bold text-slate-800 dark:text-white rounded-lg flex items-center gap-1"
                  >
                    <FileSpreadsheet size={12} /> Export CSV
                  </button>
                </div>

                <div className="space-y-2.5 overflow-y-auto max-h-[220px] pr-1">
                  {filteredLogs.map((log) => (
                    <div key={log.id} className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-850 text-xs flex justify-between items-start gap-4">
                      <div className="space-y-0.5">
                        <span className="font-bold text-slate-700 dark:text-slate-350 block leading-normal">{log.action}</span>
                        <p className="text-[10px] text-slate-400">Actor: <span className="text-indigo-500 font-semibold">{log.user}</span> • Module: {log.module}</p>
                      </div>
                      <span className="text-[9px] font-mono text-slate-400 font-semibold shrink-0">{log.timestamp}</span>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
};
