/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { X, Mail, Lock, Chrome, ShieldAlert, KeyRound, User, School, BookOpen, Check } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    authStep,
    setAuthStep,
    setUser,
    triggerNotification
  } = useApp();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [college, setCollege] = useState('SCB Medical College, Cuttack');
  const [currentYear, setCurrentYear] = useState<'first_year' | 'second_year'>('first_year');
  const [otpCodes, setOtpCodes] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);

  if (!isAuthModalOpen) return null;

  const handleClose = () => {
    setIsAuthModalOpen(false);
    setAuthStep('login');
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      triggerNotification('Error', 'Please enter a valid email address.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setAuthStep('otp');
      triggerNotification('OTP Sent 📲', 'A 6-digit verification code was sent to your email & mobile.');
    }, 1200);
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const joinedOtp = otpCodes.join('');
    if (joinedOtp.length < 6) {
      triggerNotification('Incomplete Code', 'Please fill in all 6 OTP digits.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setAuthStep('profile_setup');
      triggerNotification('OTP Verified! Key Accepted', 'Set up your student profile to synchronize progress.');
    }, 1200);
  };

  const handleProfileSetup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      triggerNotification('Required', 'Please input your full name.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setUser({
        id: `user_${Math.random().toString(36).substr(2, 9)}`,
        email: email || 'student.odisha@dmlt.edu',
        name: name,
        role: 'student',
        photoUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200',
        currentYear: currentYear,
        streakDays: 1,
        totalXp: 100,
        studyGoalMinutes: 60,
        studyTimeMinutes: 0,
        weakSubjects: [],
        strongSubjects: [],
        completedChaptersCount: 0,
        collegeName: college
      });
      setIsAuthModalOpen(false);
      triggerNotification('Welcome to DMLT Master Odisha! 🎉', 'Your academic progress is now actively synchronized.');
    }, 1500);
  };

  const handleGoogleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setUser({
        id: 'google_user_301',
        email: 'kumarpitendra9@gmail.com',
        name: 'Pitendra Kumar',
        role: 'student',
        photoUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200',
        currentYear: 'first_year',
        streakDays: 14,
        totalXp: 3850,
        studyGoalMinutes: 60,
        studyTimeMinutes: 42,
        weakSubjects: ['Clinical Biochemistry'],
        strongSubjects: ['Hematology', 'Clinical Pathology'],
        completedChaptersCount: 18,
        collegeName: 'SCB Medical College, Cuttack'
      });
      setIsAuthModalOpen(false);
      triggerNotification('Google Login Successful 🌐', 'Welcome back, Pitendra!');
    }, 1000);
  };

  const handleOtpChange = (index: number, val: string) => {
    if (isNaN(Number(val))) return;
    const nextCodes = [...otpCodes];
    nextCodes[index] = val.substring(val.length - 1);
    setOtpCodes(nextCodes);

    // Auto-focus next field
    if (val && index < 5) {
      const nextEl = document.getElementById(`otp-${index + 1}`);
      nextEl?.focus();
    }
  };

  const collegesInOdisha = [
    'SCB Medical College, Cuttack',
    'MKCG Medical College, Berhampur',
    'VIMSAR, Burla, Sambalpur',
    'AIIMS, Bhubaneswar',
    'Fakir Mohan Medical College, Balasore',
    'SLN Medical College, Koraput',
    'PRM Medical College, Baripada',
    'Government Medical College, Keonjhar',
    'Hi-Tech Medical College & Hospital, Bhubaneswar',
    'Hi-Tech Medical College & Hospital, Rourkela'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-md overflow-hidden bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800"
      >
        {/* Glow Header */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-blue-600 via-sky-500 to-emerald-500" />
        
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <X size={18} />
        </button>

        <div className="p-8">
          <AnimatePresence mode="wait">
            {/* STEP 1: LOGIN */}
            {authStep === 'login' && (
              <motion.div
                key="login-step"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-6"
              >
                <div className="text-center space-y-2">
                  <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    DMLT Master Odisha
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Sign in to track progress, unlock badges, and prepare for Odisha government posts.
                  </p>
                </div>

                <form onSubmit={handleEmailSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                      Academic Email
                    </label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3 top-3.5 text-slate-400" />
                      <input
                        type="email"
                        required
                        placeholder="yourname@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() => setAuthStep('forgot')}
                        className="text-xs font-medium text-blue-500 hover:underline"
                      >
                        Forgot?
                      </button>
                    </div>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3 top-3.5 text-slate-400" />
                      <input
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-lg shadow-blue-500/20 active:scale-[0.98] transition flex justify-center items-center gap-2"
                  >
                    {loading ? (
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      'Sign In with Security PIN'
                    )}
                  </button>
                </form>

                <div className="relative flex py-2 items-center">
                  <div className="flex-grow border-t border-slate-200 dark:border-slate-800" />
                  <span className="flex-shrink mx-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Or Connect Instantly
                  </span>
                  <div className="flex-grow border-t border-slate-200 dark:border-slate-800" />
                </div>

                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  className="w-full py-3.5 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium rounded-xl border border-slate-200 dark:border-slate-700 transition flex justify-center items-center gap-2"
                >
                  <Chrome size={18} className="text-red-500" />
                  Connect with Google Student Account
                </button>
              </motion.div>
            )}

            {/* STEP 2: OTP VERIFICATION */}
            {authStep === 'otp' && (
              <motion.div
                key="otp-step"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="space-y-6"
              >
                <div className="text-center space-y-2">
                  <div className="inline-flex p-3 bg-blue-50 dark:bg-blue-950/40 rounded-2xl text-blue-500 mb-2">
                    <KeyRound size={24} />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    OTP Verification
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    We sent a mock validation code to your device. Fill the digits to verify:
                  </p>
                </div>

                <form onSubmit={handleOtpSubmit} className="space-y-6">
                  <div className="flex justify-between gap-2 max-w-xs mx-auto">
                    {otpCodes.map((digit, index) => (
                      <input
                        key={index}
                        id={`otp-${index}`}
                        type="text"
                        maxLength={1}
                        required
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        className="w-12 h-12 text-center text-lg font-bold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                      />
                    ))}
                  </div>

                  <div className="space-y-3">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-lg shadow-blue-500/20 active:scale-[0.98] transition flex justify-center items-center gap-2"
                    >
                      {loading ? (
                        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        'Verify Security OTP'
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setOtpCodes(['1', '2', '3', '4', '5', '6']);
                        triggerNotification('Hint Used 💡', 'Code pre-filled for rapid evaluation! Click verify.');
                      }}
                      className="w-full py-2 text-xs font-semibold text-emerald-500 hover:underline text-center"
                    >
                      Demo Hint: Pre-fill standard OTP Code (123456)
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* STEP 3: FORGOT PASSWORD */}
            {authStep === 'forgot' && (
              <motion.div
                key="forgot-step"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="space-y-6"
              >
                <div className="text-center space-y-2">
                  <div className="inline-flex p-3 bg-amber-50 dark:bg-amber-950/40 rounded-2xl text-amber-500 mb-2">
                    <ShieldAlert size={24} />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    Reset Student Credentials
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Input your email address below. We will send a secure pin to override your current passcode.
                  </p>
                </div>

                <form onSubmit={handleEmailSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                      Student Registered Email
                    </label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3 top-3.5 text-slate-400" />
                      <input
                        type="email"
                        required
                        placeholder="yourname@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-lg transition"
                  >
                    Request Password Pin
                  </button>
                </form>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => setAuthStep('login')}
                    className="text-xs font-medium text-slate-500 dark:text-slate-400 hover:underline"
                  >
                    Return to Login
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: PROFILE SETUP */}
            {authStep === 'profile_setup' && (
              <motion.div
                key="profile-step"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="text-center space-y-1">
                  <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    Set Up Student Profile
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Finalize your details to match Odisha clinical standards and board guidelines.
                  </p>
                </div>

                <form onSubmit={handleProfileSetup} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                      Full Name
                    </label>
                    <div className="relative">
                      <User size={16} className="absolute left-3 top-3.5 text-slate-400" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Pitendra Kumar"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                      Odisha DMLT Medical College
                    </label>
                    <div className="relative">
                      <School size={16} className="absolute left-3 top-3.5 text-slate-400" />
                      <select
                        value={college}
                        onChange={(e) => setCollege(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition appearance-none"
                      >
                        {collegesInOdisha.map((c, i) => (
                          <option key={i} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
                      Enrollment Year Group
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setCurrentYear('first_year')}
                        className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 transition text-left ${
                          currentYear === 'first_year'
                            ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400'
                            : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        <BookOpen size={18} />
                        <span className="text-xs font-bold">1st Year Syllabus</span>
                        <span className="text-[10px] opacity-80">General & Blood Bank</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setCurrentYear('second_year')}
                        className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 transition text-left ${
                          currentYear === 'second_year'
                            ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400'
                            : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        <School size={18} />
                        <span className="text-xs font-bold">2nd Year Syllabus</span>
                        <span className="text-[10px] opacity-80">Micro & Cytopathology</span>
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl shadow-lg shadow-emerald-500/20 active:scale-[0.98] transition flex justify-center items-center gap-2"
                  >
                    {loading ? (
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Check size={18} />
                        Complete Enrollment Setup
                      </>
                    )}
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};
