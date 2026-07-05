/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { databaseSchemas } from '../data/mockData';
import { Database, Table, Key, ArrowRight, ShieldCheck, Cpu, HardDrive } from 'lucide-react';

export const DatabaseSchemaVisualizer: React.FC = () => {
  const [activePlatform, setActivePlatform] = useState<'all' | 'Postgres' | 'Firestore'>('all');
  const [selectedTable, setSelectedTable] = useState<string>('users');

  const filteredSchemas = databaseSchemas.filter((schema) => {
    if (activePlatform === 'all') return true;
    if (activePlatform === 'Postgres') return schema.platform.includes('Postgres');
    if (activePlatform === 'Firestore') return schema.platform.includes('Firestore');
    return true;
  });

  const activeSchemaDetails = databaseSchemas.find((s) => s.name === selectedTable);

  return (
    <div className="bg-slate-50 dark:bg-slate-950/40 p-6 rounded-3xl border border-slate-200 dark:border-slate-800/80 space-y-6">
      {/* Visualizer Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h4 className="font-display text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <Database className="text-blue-500" size={18} />
            DMLT Master Architecture: Database Schema & Relationships
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            A state-of-the-art visual blueprint of PostgreSQL and Firestore databases configured to handle scale for over 10,000+ students.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex bg-slate-200/60 dark:bg-slate-800/80 p-1 rounded-xl text-xs font-semibold">
          {(['all', 'Postgres', 'Firestore'] as const).map((platform) => (
            <button
              key={platform}
              onClick={() => setActivePlatform(platform)}
              className={`px-3 py-1.5 rounded-lg transition ${
                activePlatform === platform
                  ? 'bg-white dark:bg-slate-900 text-slate-800 dark:text-white shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {platform === 'all' ? 'All Engines' : platform}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Schema ER Diagram Box */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4">
          <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
            Interactive Entity-Relationship Visualizer
          </span>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredSchemas.map((table) => (
              <motion.button
                key={table.name}
                whileHover={{ y: -2 }}
                onClick={() => setSelectedTable(table.name)}
                className={`p-4 rounded-xl text-left border transition relative flex flex-col justify-between ${
                  selectedTable === table.name
                    ? 'border-blue-500 bg-blue-50/20 dark:bg-blue-950/20 shadow-md shadow-blue-500/5'
                    : 'border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {/* Active Indicator Pin */}
                {selectedTable === table.name && (
                  <div className="absolute top-3 right-3 w-2 h-2 bg-blue-500 rounded-full animate-ping" />
                )}

                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <Table size={14} className="text-blue-500" />
                    <span className="font-mono text-xs font-bold text-slate-800 dark:text-slate-200">
                      {table.name}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {table.description}
                  </p>
                </div>

                <div className="mt-4 flex justify-between items-center text-[9px] font-bold">
                  <span
                    className={`px-2 py-0.5 rounded-md ${
                      table.platform.includes('Postgres')
                        ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400'
                        : 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400'
                    }`}
                  >
                    {table.platform}
                  </span>
                  <span className="text-slate-400">{table.columns.length} columns</span>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Connective Line Explanations */}
          <div className="mt-4 p-3 bg-slate-50 dark:bg-slate-950/30 rounded-xl border border-dashed border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 space-y-2">
            <span className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider text-[10px] block">
              Core Database Joins & Integrity
            </span>
            <div className="flex flex-col gap-1 text-[10px] font-mono">
              <div className="flex items-center gap-1.5">
                <span className="text-blue-500">users.id</span>
                <ArrowRight size={10} className="text-slate-400" />
                <span className="text-emerald-500">progress_tracker.student_id</span>
                <span className="text-slate-400">(Cascade sync logs)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-blue-500">subjects.id</span>
                <ArrowRight size={10} className="text-slate-400" />
                <span className="text-emerald-500">progress_tracker.subject_id</span>
                <span className="text-slate-400">(Syllabus indexes)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-blue-500">subjects.id</span>
                <ArrowRight size={10} className="text-slate-400" />
                <span className="text-emerald-500">mcq_questions.subject_id</span>
                <span className="text-slate-400">(Dynamic exam generation)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Table Details Sidebar */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {activeSchemaDetails && (
              <motion.div
                key={activeSchemaDetails.name}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4 h-full"
              >
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-mono text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1">
                      <Table size={14} className="text-blue-500" />
                      {activeSchemaDetails.name}
                    </span>
                    <span className="text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded">
                      SQL Schema
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {activeSchemaDetails.description}
                  </p>
                </div>

                <div className="space-y-2 overflow-y-auto max-h-[220px] pr-1">
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                    Attributes / Fields
                  </span>

                  {activeSchemaDetails.columns.map((column, idx) => (
                    <div
                      key={idx}
                      className="p-2 bg-slate-50 dark:bg-slate-950/40 rounded-lg flex justify-between items-center border border-slate-100/50 dark:border-slate-800/40 text-[11px]"
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          {column.isPrimaryKey && (
                            <Key size={10} className="text-amber-500" />
                          )}
                          {column.isForeignKey && (
                            <Key size={10} className="text-blue-400 rotate-90" />
                          )}
                          <span className="font-mono font-bold text-slate-700 dark:text-slate-300">
                            {column.name}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500">
                          {column.description}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] text-blue-500 bg-blue-50 dark:bg-blue-950/30 px-1.5 py-0.5 rounded">
                        {column.type}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Scalability Proof Specs */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2 text-[11px]">
                  <span className="font-bold text-slate-700 dark:text-slate-300 block">
                    Scalability Configuration
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    <div className="p-2 bg-slate-50 dark:bg-slate-950/20 rounded-lg flex items-center gap-1.5">
                      <ShieldCheck size={12} className="text-emerald-500" />
                      <div>
                        <span className="font-bold block text-slate-700 dark:text-slate-300">Auth Rules</span>
                        <span className="text-slate-400">JWT Token Security</span>
                      </div>
                    </div>
                    <div className="p-2 bg-slate-50 dark:bg-slate-950/20 rounded-lg flex items-center gap-1.5">
                      <Cpu size={12} className="text-blue-500" />
                      <div>
                        <span className="font-bold block text-slate-700 dark:text-slate-300">Caching</span>
                        <span className="text-slate-400">Redis In-Memory</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
