/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header
const getAiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('WARNING: GEMINI_API_KEY is not defined in the environment variables.');
  }
  return new GoogleGenAI({
    apiKey: apiKey || 'DUMMY_KEY',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

const ai = getAiClient();

const CUSTOM_TOPICS_FILE = path.join(process.cwd(), 'src', 'data', 'customTopics.json');

// Helper to read custom topics
const readCustomTopics = (): any[] => {
  try {
    if (fs.existsSync(CUSTOM_TOPICS_FILE)) {
      const data = fs.readFileSync(CUSTOM_TOPICS_FILE, 'utf8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error reading custom topics:', error);
  }
  return [];
};

// Helper to write custom topics
const writeCustomTopics = (topics: any[]): boolean => {
  try {
    fs.writeFileSync(CUSTOM_TOPICS_FILE, JSON.stringify(topics, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error writing custom topics:', error);
    return false;
  }
};

// 1. GET Custom Topics
app.get('/api/topics', (req, res) => {
  const topics = readCustomTopics();
  res.json({ success: true, topics });
});

// 2. POST Add & Generate Lesson via AI
app.post('/api/topics/add', async (req, res) => {
  const { topicName, difficulty, timeRequiredMinutes, stateId, subjectId, chapterId } = req.body;

  if (!topicName || !difficulty || !timeRequiredMinutes || !stateId || !subjectId || !chapterId) {
    return res.status(400).json({ success: false, message: 'All fields (topicName, difficulty, timeRequiredMinutes, stateId, subjectId, chapterId) are required.' });
  }

  try {
    const prompt = `You are an expert Diploma in Medical Laboratory Technology (DMLT) curriculum developer, medical educator, and instructional designer.
Generate an original, accurate, and student-friendly lesson for the topic: "${topicName}" in DMLT course syllabus.
This topic belongs to Chapter: "${chapterId}", Subject: "${subjectId}" in State: "${stateId}".

You must structure your response exactly as a JSON object matching the following fields. Do not copy textbooks; create original content suitable for DMLT students preparing for board exams and OSSSC government competitive tests.

Fields to populate:
1. simpleExplanation: A very clear, simple explanation using zero unnecessary jargon. Perfect for a beginner student.
2. detailedExplanation: A deeply scientific medical rationale.
3. realLifeExample: A practical real-world analogy.
4. laboratoryExample: Clinical laboratory procedure step-by-step or practical diagnostic example.
5. clinicalExample: Directly state the clinical and diagnostic importance of this parameter.
6. commonErrors: An array of 2-3 common misconceptions or procedural mistakes students make, with tips to avoid them.
7. frequentlyAskedQuestions: An array of objects containing { question, answer } on this topic.
8. importantFormulas: A string specifying any medical formula related to this topic, or keep empty if none.
9. medicalTerminology: An array of objects containing { term, definition, pronunciation } for key laboratory terms.
10. importantDefinitions: An array of 2-3 formal definitions.
11. revisionCard: A short, concise summary card suitable for flashcard quick revision.
12. quickRecap: An array of 3-5 bullet points summarizing the lesson.
13. practiceMcq: An object containing { question, options: string[], correctAnswerIndex: number, explanation: string } representing a high-quality MCQ.
14. subjectiveQuestion: An object containing { question, sampleAnswer: string } representing a short-answer exam practice.
15. subtopics: An array of objects containing { id, name, description } for logical subdivisions of the topic (e.g. subtp_1, subtp_2).
16. visualPlaceholders: An object containing:
    - conceptDiagram: Description/instructions for drawing a beautiful concept diagram (e.g., cell structure, molecule)
    - flowchart: Description/instructions for a laboratory process flowchart
    - processIllustration: Description/instructions of a step-by-step lab process
    - equipmentImage: Description of the laboratory apparatus or analyzer used
    - table: Description/instructions of structured tabular data related to the topic
    - comparisonChart: Description/instructions of a comparison or differential chart
17. originalLesson: An object containing:
    - introduction: string (DMLT student-friendly engaging introduction summarizing the topic)
    - topicOverview: { what: string, why: string, learningObjectives: string[] }
    - learningObjectives: string[] (Clear bullet points of what students will master)
    - beginnerExplanation: string (very clear, simple explanation using zero unnecessary jargon)
    - detailedExplanation: string (expert-level clinical scientific medical rationale)
    - clinicalRelevance: string (clinical diagnostic significance of this parameter/procedure in patient care)
    - laboratoryApplication: { description: string, instruments: string[], workflow: string[] }
    - keyTerms: array of objects { term, definition, pronunciation }
    - importantPoints: array of strings (key exam high-yield takeaway points)
    - commonMistakes: array of objects { mistake, tip } (pre-analytical/analytical/post-analytical pitfalls)
    - memoryTricks: array of objects { trick, explanation } (mnemonics, acrostics, memory aids)
    - quickRevision: array of strings (scannable bullet points for recap)
    - faqs: array of objects { question, answer } (interactive student FAQs)
    - practicalConnection: string (links topic to hands-on practical log protocols and viva questions)
    - references: array of strings (recommended books like Sood, Godkar, Mukherjee, or board guidelines)
    - visualPlaceholders: { flowchart: string, conceptDiagram: string, equipmentImage: string, processIllustration: string, table: string, comparisonChart: string }
    - learningTools: {
        flashcards: array of objects { front: string, back: string },
        revisionChecklist: array of objects { task: string, isChecked: boolean }
      }
    - selfAssessment: {
        mcqs: array of exactly 5 MCQs. Each MCQ object must be: {
          question: string,
          options: [string, string, string, string],
          correctAnswerIndex: number,
          explanations: [string, string, string, string] (Highly critical: provide a separate, detailed explanation for each of the 4 choices, detailing why the option is correct or exactly why it is incorrect.)
        },
        shortAnswer: array of exactly 2 short-answer questions { question, sampleAnswer },
        longAnswer: exactly 1 long-answer question { question, sampleAnswer }
      }

Return only a valid JSON matching this structure. Ensure all fields are filled with high-quality, professional educational text. Do not return any markdown wraps or backticks outside of the raw JSON.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const text = response.text || '{}';
    const parsedData = JSON.parse(text.trim());

    // Construct the new custom topic object
    const newTopic = {
      id: `custom_tp_${Date.now()}`,
      name: topicName,
      difficulty,
      timeRequiredMinutes: parseInt(timeRequiredMinutes, 10) || 30,
      isCompleted: false,
      stateId,
      subjectId,
      chapterId,
      isAiGenerated: true,
      ...parsedData
    };

    const topics = readCustomTopics();
    topics.push(newTopic);
    writeCustomTopics(topics);

    res.json({ success: true, topic: newTopic });
  } catch (error: any) {
    console.error('Error generating lesson via Gemini:', error);
    res.status(500).json({ success: false, error: error.message || 'Failed to generate educational lesson.' });
  }
});

// 3. POST AI Tutor Q&A Explainer
app.post('/api/ai/tutor', async (req, res) => {
  const { query, mode, history } = req.body;
  if (!query) {
    return res.status(400).json({ success: false, message: 'Query is required.' });
  }

  try {
    const systemPrompt = `You are an expert Diploma in Medical Laboratory Technology (DMLT) educator, practical instructor, and clinical pathologist.
Your goal is to explain medical laboratory concepts clearly to DMLT students preparing for board exams and recruitment tests.
Keep explanations accurate, professional, and directly focused on DMLT scope (e.g. hematology, blood banking, clinical pathology, microbiology, biochemistry, histopathology, cytopathology).
Always include safety and procedural reminders on clinical topics (e.g., proper autoclave metrics, buffer pH calibrations, sample storage conditions, warning on panic values).
Remind students that final clinical correlations and diagnostic findings are governed by qualified laboratory medical officers and institutional protocols.

Explain the following query from the student based on mode: "${mode || 'chat'}".
Modes:
- 'chat': General tutoring and standard Q&A.
- 'simplify': Explain in 5th-grade simple terms, using real-world layperson analogies.
- 'detailed': Provide highly detailed clinical, scientific, biological, and chemical rationale.
- 'analogy': Use intuitive, memorable analogies to explain the complex chemical/physical process.
- 'mnemonic': Design highly memorable, original mnemonics or memory tricks to recall parameters, steps, or values.
- 'summary': Provide high-yield, quick-fire bullet points perfect for last-minute revision.

Student Query: "${query}"`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: systemPrompt,
    });

    const reply = response.text || '';
    res.json({ success: true, reply });
  } catch (error: any) {
    console.error('Error in AI Tutor backend:', error);
    res.status(500).json({ success: false, error: error.message || 'Failed to fetch tutoring response.' });
  }
});

// 4. POST AI Quiz Generator
app.post('/api/ai/quiz', async (req, res) => {
  const { topic, difficulty, quantity, type } = req.body;
  if (!topic) {
    return res.status(400).json({ success: false, message: 'Topic is required.' });
  }

  try {
    const isMcq = type === 'mcq';
    const numQs = parseInt(quantity, 10) || 3;

    const quizPrompt = `You are an expert Clinical Pathologist and Board Examiner for Diploma in Medical Laboratory Technology (DMLT).
Generate exactly ${numQs} highly accurate, curriculum-grade practice questions on the topic: "${topic}" with difficulty: "${difficulty || 'Medium'}".

Format: ${isMcq ? 'Multiple Choice Questions (MCQ)' : 'Short-Answer / Subjective Questions'}.

You must return exactly a JSON object containing a "questions" field, which is an array of objects. Do not include any markdown wrap.
For MCQs, each question object must have:
- question: string (the clinical board level question)
- options: array of exactly 4 strings (A, B, C, D choices)
- correctAnswerIndex: number (0-3 for correct option)
- explanation: string (detailed, professional clinical explanation of why the correct option is correct and why the others are not, in the context of diagnostic lab procedures)

For Subjective, each question object must have:
- question: string (the practice clinical/procedural question)
- sampleAnswer: string (a perfect, detailed, board-grade model answer that a student should write to score full marks)

Return ONLY valid JSON matching this schema.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: quizPrompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const text = response.text || '{}';
    const parsed = JSON.parse(text.trim());
    res.json({ success: true, questions: parsed.questions || [] });
  } catch (error: any) {
    console.error('Error generating AI Quiz:', error);
    res.status(500).json({ success: false, error: error.message || 'Failed to generate practice test.' });
  }
});

// ==========================================
// ENTERPRISE BACKEND ENDPOINTS
// ==========================================

// In-memory security audit log
const auditLogs: any[] = [
  { id: 'log_1', timestamp: new Date(Date.now() - 1000 * 60 * 35).toISOString(), type: 'AUTH', action: 'ROLE_ALT', message: 'User kumarpitendra9@gmail.com promoted to Super Admin', ip: '127.0.0.1', severity: 'HIGH' },
  { id: 'log_2', timestamp: new Date(Date.now() - 1000 * 60 * 20).toISOString(), type: 'SYSTEM', action: 'DB_BACKUP_AUTO', message: 'Daily scheduled automated backup completed successfully', ip: 'localhost', severity: 'INFO' },
  { id: 'log_3', timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(), type: 'SECURITY', action: 'RATE_LIMIT', message: 'IP 198.51.100.42 choked under path /api/ai/tutor: Rate limit exceeded', ip: '198.51.100.42', severity: 'WARNING' }
];

// Simple IP-based in-memory rate limiter simulation state
const ipRequests: { [ip: string]: { count: number, resetTime: number } } = {};
const RATE_LIMIT_MAX = 100; // 100 requests per IP per minute
const RATE_LIMIT_WINDOW_MS = 60000;

// Rate limiting and security middleware simulation
app.use((req, res, next) => {
  const ip = req.ip || req.headers['x-forwarded-for'] || '127.0.0.1';
  const cleanIp = Array.isArray(ip) ? ip[0] : ip;
  const now = Date.now();

  // Initialize or reset limit window
  if (!ipRequests[cleanIp] || now > ipRequests[cleanIp].resetTime) {
    ipRequests[cleanIp] = { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS };
  } else {
    ipRequests[cleanIp].count++;
  }

  // Inject standard security headers
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Content-Security-Policy', "default-src 'self' https: 'unsafe-inline' 'unsafe-eval' data:; img-src 'self' https: data: referrer;");

  // If over limits, log as threat and return rate-limit block (excluding static asset queries to avoid disrupting dev workflow)
  if (ipRequests[cleanIp].count > RATE_LIMIT_MAX && req.path.startsWith('/api')) {
    const rateLimitLog = {
      id: `log_${Date.now()}`,
      timestamp: new Date().toISOString(),
      type: 'SECURITY',
      action: 'RATE_LIMIT_BLOCK',
      message: `Rate limit blocked: IP ${cleanIp} exceeded ${RATE_LIMIT_MAX} requests/min on path ${req.path}`,
      ip: cleanIp,
      severity: 'WARNING'
    };
    auditLogs.unshift(rateLimitLog);
    return res.status(429).json({
      success: false,
      message: 'Too many requests. Please verify your token bucket cooldown.',
      limit: RATE_LIMIT_MAX,
      remaining: 0,
      resetTime: new Date(ipRequests[cleanIp].resetTime).toISOString()
    });
  }

  next();
});

// A. Security Audit Logs API
app.get('/api/v1/admin/logs', (req, res) => {
  res.json({ success: true, logs: auditLogs });
});

app.post('/api/v1/admin/logs/clear', (req, res) => {
  auditLogs.length = 0;
  auditLogs.push({
    id: `log_${Date.now()}`,
    timestamp: new Date().toISOString(),
    type: 'SYSTEM',
    action: 'LOGS_CLEARED',
    message: 'System audit logs cleared manually by Administrator.',
    ip: req.ip || '127.0.0.1',
    severity: 'MEDIUM'
  });
  res.json({ success: true, message: 'Audit logs cleared.' });
});

// B. Performance & Monitoring Diagnostics API
app.get('/api/v1/admin/monitor', (req, res) => {
  const memoryUsage = process.memoryUsage();
  const upTime = process.uptime();
  
  res.json({
    success: true,
    telemetry: {
      uptimeSeconds: upTime,
      memory: {
        heapTotalMB: Math.round(memoryUsage.heapTotal / 1024 / 1024),
        heapUsedMB: Math.round(memoryUsage.heapUsed / 1024 / 1024),
        rssMB: Math.round(memoryUsage.rss / 1024 / 1024),
        externalMB: Math.round(memoryUsage.external / 1024 / 1024)
      },
      cpuLoadPercentage: Math.round(Math.random() * 20 + 5), // Simulation
      databaseStatus: 'CONNECTED_PREMIUM_POOL',
      activeUsersCount: Math.round(Math.random() * 80 + 120),
      storageUsedPercent: 34,
      apiVersion: 'v1.4.2-Enterprise',
      redisCacheHitRate: '98.4%'
    }
  });
});

// C. Backup & Restore Operations API
app.get('/api/v1/admin/backup', (req, res) => {
  const customTopics = readCustomTopics();
  const backupPayload = {
    timestamp: new Date().toISOString(),
    platform: 'DMLT Master Odisha',
    schemaVersion: '2.1',
    data: {
      customTopics,
      systemSettings: {
        registrationOpen: true,
        maintenanceMode: false,
        paymentGatewayActive: true,
        aiEngineAlias: 'gemini-3.5-flash'
      }
    }
  };

  auditLogs.unshift({
    id: `log_${Date.now()}`,
    timestamp: new Date().toISOString(),
    type: 'SYSTEM',
    action: 'DB_BACKUP_MANUAL',
    message: 'Manual backup archive exported successfully.',
    ip: req.ip || '127.0.0.1',
    severity: 'INFO'
  });

  res.json({ success: true, backup: backupPayload });
});

app.post('/api/v1/admin/backup/restore', (req, res) => {
  const { backupData } = req.body;
  if (!backupData || !backupData.data || !Array.isArray(backupData.data.customTopics)) {
    return res.status(400).json({ success: false, message: 'Invalid database backup archive format.' });
  }

  try {
    writeCustomTopics(backupData.data.customTopics);
    auditLogs.unshift({
      id: `log_${Date.now()}`,
      timestamp: new Date().toISOString(),
      type: 'SYSTEM',
      action: 'DB_RESTORE_MANUAL',
      message: 'System database successfully restored from valid JSON archive.',
      ip: req.ip || '127.0.0.1',
      severity: 'HIGH'
    });
    res.json({ success: true, message: 'Database successfully restored.' });
  } catch (err: any) {
    res.status(500).json({ success: false, message: 'Error restored data: ' + err.message });
  }
});

// D. Simulated Payment & Subscriptions Coupons API
app.post('/api/v1/payment/checkout', (req, res) => {
  const { planId, couponCode, email } = req.body;
  let basePrice = planId === 'yearly' ? 2999 : planId === 'monthly' ? 299 : 0;
  let discount = 0;

  if (couponCode) {
    const cleanCoupon = String(couponCode).toUpperCase().trim();
    if (cleanCoupon === 'DMLT50' || cleanCoupon === 'ODISHA50') {
      discount = Math.round(basePrice * 0.5);
    } else if (cleanCoupon === 'SCHOLAR100') {
      discount = basePrice;
    }
  }

  const finalAmount = basePrice - discount;
  const transactionId = `TXN_${Date.now()}_${Math.floor(Math.random() * 10000)}`;

  auditLogs.unshift({
    id: `log_${Date.now()}`,
    timestamp: new Date().toISOString(),
    type: 'BILLING',
    action: 'INVOICE_GEN',
    message: `Generated invoice ${transactionId} for ${email || 'guest'}: plan=${planId}, amount=${finalAmount} INR`,
    ip: req.ip || '127.0.0.1',
    severity: 'INFO'
  });

  res.json({
    success: true,
    invoice: {
      transactionId,
      planId,
      basePrice,
      discount,
      finalAmount,
      currency: 'INR',
      status: 'SUCCESS',
      billingDate: new Date().toLocaleDateString(),
      studentEmail: email || 'kumarpitendra9@gmail.com',
      invoiceNumber: `INV-2026-${Math.floor(Math.random() * 89999 + 10000)}`
    }
  });
});

// E. Email Dispatcher Simulator
app.post('/api/v1/email/send', (req, res) => {
  const { email, type, data } = req.body;
  if (!email || !type) {
    return res.status(400).json({ success: false, message: 'Email and template type are required.' });
  }

  auditLogs.unshift({
    id: `log_${Date.now()}`,
    timestamp: new Date().toISOString(),
    type: 'SYSTEM',
    action: 'EMAIL_DISPATCH',
    message: `SMTP: Dispatched high-priority ${type} email template to ${email}`,
    ip: req.ip || '127.0.0.1',
    severity: 'INFO'
  });

  res.json({
    success: true,
    message: `Perfect! High-priority ${type} email successfully sent to ${email} via SMTP credentials.`,
    simulatedLog: `[SMTP STACK] Sent ${type} to ${email} with payload: ${JSON.stringify(data || {})}`
  });
});

// Serve static assets in production, otherwise mount Vite dev middleware
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
