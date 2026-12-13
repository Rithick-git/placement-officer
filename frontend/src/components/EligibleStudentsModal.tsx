import React, { useEffect, useState } from 'react';
import {
  X,
  GraduationCap,
  FileText,
  UserCheck,
  Search,
  ExternalLink,
  Mail,
  Phone,
  CheckCircle2,
  Clock,
  Sparkles,
  AlertTriangle,
} from 'lucide-react';
import { fetchEligibleStudents, createApplication } from '../api/client';
import type { CompanyDrive, EligibleStudent } from '../types';

interface EligibleStudentsModalProps {
  drive: CompanyDrive | null;
  isOpen: boolean;
  onClose: () => void;
  onApplicationCreated?: () => void;
}

export const EligibleStudentsModal: React.FC<EligibleStudentsModalProps> = ({
  drive,
  isOpen,
  onClose,
  onApplicationCreated,
}) => {
  const [students, setStudents] = useState<EligibleStudent[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [applyingStudentId, setApplyingStudentId] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && drive) {
      loadEligibleStudents();
    }
  }, [isOpen, drive]);

  const loadEligibleStudents = async () => {
    if (!drive) return;
    setLoading(true);
    try {
      const data = await fetchEligibleStudents(drive.id);
      setStudents(data);
    } catch (err) {
      console.error('Failed to load eligible students', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApplyCandidate = async (studentId: string) => {
    if (!drive) return;
    setApplyingStudentId(studentId);
    try {
      await createApplication(studentId, drive.id);
      // update local state
      setStudents((prev) =>
        prev.map((s) => (s.id === studentId ? { ...s, drive_application_status: 'Applied' } : s))
      );
      if (onApplicationCreated) onApplicationCreated();
    } catch (err) {
      console.error('Failed to apply candidate', err);
    } finally {
      setApplyingStudentId(null);
    }
  };

  if (!isOpen || !drive) return null;

  const filteredStudents = students.filter(
    (s) =>
      s.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.roll_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[88vh]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-800 bg-slate-800/40">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
                <UserCheck className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold text-white">Eligible Candidates Engine</h2>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Automated Filter Active
                  </span>
                </div>
                <p className="text-sm text-slate-400 mt-0.5">
                  Showing qualified applicants matching criteria for{' '}
                  <span className="text-indigo-400 font-semibold">{drive.company_name}</span> —{' '}
                  <span className="text-slate-300">{drive.job_role}</span>
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Criteria Banner */}
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80 text-xs">
            <div>
              <span className="text-slate-500 block">Min CGPA</span>
              <span className="font-semibold text-amber-300">≥ {drive.min_cgpa.toFixed(2)}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Max Backlogs</span>
              <span className="font-semibold text-slate-200">≤ {drive.max_backlogs}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Eligible Branches</span>
              <span className="font-semibold text-indigo-300">
                {Array.isArray(drive.allowed_departments)
                  ? drive.allowed_departments.join(', ')
                  : drive.allowed_departments}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block">Package</span>
              <span className="font-semibold text-emerald-400">{drive.package_lpa} LPA</span>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="px-6 py-3 border-b border-slate-800 bg-slate-900/50 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Filter by name, roll, dept..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span>Found</span>
            <span className="px-2 py-0.5 bg-indigo-500/20 text-indigo-300 rounded font-bold">
              {filteredStudents.length}
            </span>
            <span>of {students.length} qualified students</span>
          </div>
        </div>

        {/* Candidate List Body */}
        <div className="p-6 overflow-y-auto space-y-3 flex-1">
          {loading ? (
            <div className="py-16 text-center text-slate-400">
              <div className="inline-block w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mb-3"></div>
              <p className="text-sm">Running automated eligibility checks across database...</p>
            </div>
          ) : filteredStudents.length === 0 ? (
            <div className="py-16 text-center text-slate-500">
              <AlertTriangle className="w-10 h-10 mx-auto mb-2 text-slate-600" />
              <p className="text-sm font-medium">No students match current filter criteria.</p>
              <p className="text-xs text-slate-600 mt-1">Try lowering CGPA cutoffs or expanding allowed departments.</p>
            </div>
          ) : (
            filteredStudents.map((student) => {
              const status = student.drive_application_status || 'Not Applied';
              const isApplied = status !== 'Not Applied';

              return (
                <div
                  key={student.id}
                  className="p-4 bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 rounded-xl transition flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white text-sm shrink-0 shadow-md">
                      {student.full_name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-semibold text-white text-sm">{student.full_name}</h4>
                        <span className="px-2 py-0.5 rounded text-[11px] font-mono font-medium bg-slate-700 text-slate-300">
                          {student.roll_number}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                          {student.department}
                        </span>
                      </div>

                      <div className="flex items-center gap-4 text-xs text-slate-400 mt-1.5 flex-wrap">
                        <span className="flex items-center gap-1 text-slate-300 font-medium">
                          <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
                          CGPA: <strong className="text-emerald-400">{student.cgpa.toFixed(2)}</strong>
                        </span>
                        <span className="text-slate-400">
                          Backlogs:{' '}
                          <span
                            className={
                              student.active_backlogs === 0 ? 'text-emerald-400 font-semibold' : 'text-rose-400 font-semibold'
                            }
                          >
                            {student.active_backlogs}
                          </span>
                        </span>
                        <span className="flex items-center gap-1 text-slate-400">
                          <Mail className="w-3.5 h-3.5 text-slate-500" />
                          {student.email}
                        </span>
                        <span className="flex items-center gap-1 text-slate-400">
                          <Phone className="w-3.5 h-3.5 text-slate-500" />
                          {student.phone}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions & Status */}
                  <div className="flex items-center gap-2.5 self-end md:self-center shrink-0">
                    {/* Resume Link */}
                    {student.resume_url ? (
                      <a
                        href={student.resume_url}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 bg-slate-700/80 hover:bg-slate-700 text-slate-200 hover:text-white rounded-lg text-xs font-medium transition flex items-center gap-1.5 border border-slate-600/60"
                      >
                        <FileText className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Resume</span>
                        <ExternalLink className="w-3 h-3 text-slate-400" />
                      </a>
                    ) : (
                      <span className="text-xs text-slate-500 italic">No resume</span>
                    )}

                    {/* Pipeline Status Tag or Apply Button */}
                    {isApplied ? (
                      <span
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border ${
                          status === 'Selected'
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                            : status === 'Interview Scheduled'
                            ? 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                            : status === 'Shortlisted'
                            ? 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                            : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {status}
                      </span>
                    ) : (
                      <button
                        onClick={() => handleApplyCandidate(student.id)}
                        disabled={applyingStudentId === student.id}
                        className="px-3.5 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-lg text-xs font-semibold shadow-md shadow-emerald-700/20 transition flex items-center gap-1.5 disabled:opacity-50"
                      >
                        <Clock className="w-3.5 h-3.5" />
                        {applyingStudentId === student.id ? 'Adding...' : 'Fast-Track Apply'}
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-900/90 flex items-center justify-between text-xs text-slate-400">
          <span>
            Automated criteria: CGPA ≥ {drive.min_cgpa} • Backlogs ≤ {drive.max_backlogs}
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg font-medium transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
