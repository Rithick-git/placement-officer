import React, { useState } from 'react';
import {
  Users,
  Search,
  Plus,
  GraduationCap,
  FileText,
  ExternalLink,
  Mail,
  Phone,
  CheckCircle2,
  AlertCircle,
  Briefcase,
} from 'lucide-react';
import type { StudentProfile } from '../types';

interface StudentDirectoryTabProps {
  students: StudentProfile[];
  onOpenAddStudent: () => void;
}

const DEPARTMENTS = ['All', 'CSE', 'IT', 'ECE', 'EEE', 'MECH'];

export const StudentDirectoryTab: React.FC<StudentDirectoryTabProps> = ({
  students,
  onOpenAddStudent,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [minCgpaFilter, setMinCgpaFilter] = useState<number>(0);
  const [backlogFilter, setBacklogFilter] = useState<'all' | 'zero' | 'one'>('all');

  const filteredStudents = students.filter((s) => {
    const matchesSearch =
      s.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.roll_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDept = selectedDept === 'All' || s.department.toUpperCase() === selectedDept.toUpperCase();
    const matchesCgpa = s.cgpa >= minCgpaFilter;
    const matchesBacklog =
      backlogFilter === 'all'
        ? true
        : backlogFilter === 'zero'
        ? s.active_backlogs === 0
        : s.active_backlogs <= 1;

    return matchesSearch && matchesDept && matchesCgpa && matchesBacklog;
  });

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-400" />
            Verified Student Directory
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Centralized academic records, CGPA benchmarks, and candidate resumes
          </p>
        </div>

        <button
          onClick={onOpenAddStudent}
          className="self-start sm:self-auto px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-blue-600/30 transition flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Register New Student</span>
        </button>
      </div>

      {/* Search & Filters Card */}
      <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3 shadow-md">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search by name, roll number, email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Department Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
            <span className="text-xs text-slate-500 mr-1 hidden lg:inline">Branch:</span>
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDept(dept)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                  selectedDept === dept
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        {/* Second Row of Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800/80 text-xs">
          <div className="flex items-center gap-4 flex-wrap">
            {/* CGPA Cutoff */}
            <div className="flex items-center gap-2">
              <span className="text-slate-400">Min CGPA:</span>
              <select
                value={minCgpaFilter}
                onChange={(e) => setMinCgpaFilter(parseFloat(e.target.value))}
                className="px-2 py-1 bg-slate-800 border border-slate-700 rounded text-slate-200 text-xs focus:outline-none"
              >
                <option value="0">All CGPAs</option>
                <option value="7.0">≥ 7.0 CGPA</option>
                <option value="8.0">≥ 8.0 CGPA</option>
                <option value="8.5">≥ 8.5 CGPA</option>
                <option value="9.0">≥ 9.0 CGPA</option>
              </select>
            </div>

            {/* Backlog Filter */}
            <div className="flex items-center gap-2">
              <span className="text-slate-400">Backlogs:</span>
              <select
                value={backlogFilter}
                onChange={(e) => setBacklogFilter(e.target.value as any)}
                className="px-2 py-1 bg-slate-800 border border-slate-700 rounded text-slate-200 text-xs focus:outline-none"
              >
                <option value="all">Any Backlogs</option>
                <option value="zero">Zero Backlogs Only</option>
                <option value="one">Max 1 Backlog</option>
              </select>
            </div>
          </div>

          <div className="text-slate-400">
            Showing <strong className="text-white">{filteredStudents.length}</strong> of{' '}
            <strong className="text-slate-300">{students.length}</strong> candidates
          </div>
        </div>
      </div>

      {/* Students Table / Grid */}
      {filteredStudents.length === 0 ? (
        <div className="py-16 text-center text-slate-500 bg-slate-900/50 rounded-2xl border border-slate-800">
          <Users className="w-12 h-12 mx-auto mb-3 text-slate-600" />
          <h3 className="text-sm font-semibold text-slate-300">No students match filter criteria</h3>
          <p className="text-xs text-slate-500 mt-1">Try resetting filters or registering a new student profile.</p>
        </div>
      ) : (
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-800/60 text-slate-400 uppercase tracking-wider text-[11px] border-b border-slate-800">
                <tr>
                  <th className="px-5 py-3.5">Roll No & Name</th>
                  <th className="px-4 py-3.5">Department</th>
                  <th className="px-4 py-3.5">CGPA</th>
                  <th className="px-4 py-3.5">Active Backlogs</th>
                  <th className="px-4 py-3.5">Contact Details</th>
                  <th className="px-4 py-3.5">Applications</th>
                  <th className="px-5 py-3.5 text-right">Resume Document</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredStudents.map((student) => {
                  const isTopCgpa = student.cgpa >= 8.5;
                  const hasBacklogs = student.active_backlogs > 0;

                  return (
                    <tr
                      key={student.id}
                      className="hover:bg-slate-800/40 transition group"
                    >
                      {/* Roll & Name */}
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center font-bold text-xs shrink-0">
                            {student.full_name.charAt(0)}
                          </div>
                          <div>
                            <span className="font-semibold text-white block text-sm">
                              {student.full_name}
                            </span>
                            <span className="font-mono text-[11px] text-slate-400">
                              {student.roll_number}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Department */}
                      <td className="px-4 py-3.5">
                        <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-indigo-500/15 text-indigo-300 border border-indigo-500/25">
                          {student.department}
                        </span>
                      </td>

                      {/* CGPA */}
                      <td className="px-4 py-3.5 font-bold">
                        <span
                          className={`px-2 py-0.5 rounded text-xs inline-flex items-center gap-1 ${
                            isTopCgpa
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                              : student.cgpa >= 7.5
                              ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                              : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          }`}
                        >
                          <GraduationCap className="w-3 h-3" />
                          {student.cgpa.toFixed(2)}
                        </span>
                      </td>

                      {/* Backlogs */}
                      <td className="px-4 py-3.5">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 ${
                            hasBacklogs
                              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                              : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          }`}
                        >
                          {hasBacklogs ? (
                            <>
                              <AlertCircle className="w-3 h-3" />
                              {student.active_backlogs} Backlog{student.active_backlogs > 1 ? 's' : ''}
                            </>
                          ) : (
                            <>
                              <CheckCircle2 className="w-3 h-3" />
                              Clean (0)
                            </>
                          )}
                        </span>
                      </td>

                      {/* Contact */}
                      <td className="px-4 py-3.5">
                        <div className="space-y-0.5 text-[11px] text-slate-400">
                          <span className="flex items-center gap-1 text-slate-300">
                            <Mail className="w-3 h-3 text-slate-500" />
                            {student.email}
                          </span>
                          <span className="flex items-center gap-1 text-slate-400">
                            <Phone className="w-3 h-3 text-slate-500" />
                            {student.phone}
                          </span>
                        </div>
                      </td>

                      {/* Applications count */}
                      <td className="px-4 py-3.5">
                        <span className="px-2 py-0.5 bg-slate-800 text-slate-300 rounded font-semibold text-[11px] inline-flex items-center gap-1">
                          <Briefcase className="w-3 h-3 text-indigo-400" />
                          {student.applications_count ?? 0}
                        </span>
                      </td>

                      {/* Resume link */}
                      <td className="px-5 py-3.5 text-right">
                        {student.resume_url ? (
                          <a
                            href={student.resume_url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-indigo-400 hover:text-indigo-300 rounded-lg text-xs font-semibold transition border border-slate-700 group-hover:border-indigo-500/40"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>View Resume</span>
                            <ExternalLink className="w-3 h-3 opacity-70" />
                          </a>
                        ) : (
                          <span className="text-slate-500 italic text-[11px]">Not Uploaded</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
