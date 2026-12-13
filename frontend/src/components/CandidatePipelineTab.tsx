import React, { useState } from 'react';
import {
  Users,
  Calendar,
  Video,
  FileText,
  CheckCircle2,
  XCircle,
  Filter,
  GraduationCap,
} from 'lucide-react';
import type { Application, CompanyDrive, ApplicationStatus } from '../types';

interface CandidatePipelineTabProps {
  applications: Application[];
  drives: CompanyDrive[];
  selectedDriveId: string | null;
  onSelectDriveId: (id: string | null) => void;
  onUpdateStatus: (applicationId: string, newStatus: ApplicationStatus) => Promise<void>;
  onOpenScheduleModal: (application: Application) => void;
}

const STAGES: { key: ApplicationStatus; label: string; color: string; bg: string; border: string }[] = [
  {
    key: 'Applied',
    label: 'Applied',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
  },
  {
    key: 'Shortlisted',
    label: 'Shortlisted',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
  },
  {
    key: 'Interview Scheduled',
    label: 'Interview Scheduled',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/20',
  },
  {
    key: 'Selected',
    label: 'Selected & Offered',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
  },
  {
    key: 'Rejected',
    label: 'Rejected',
    color: 'text-rose-400',
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/20',
  },
];

export const CandidatePipelineTab: React.FC<CandidatePipelineTabProps> = ({
  applications,
  drives,
  selectedDriveId,
  onSelectDriveId,
  onUpdateStatus,
  onOpenScheduleModal,
}) => {
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const filteredApplications = selectedDriveId
    ? applications.filter((app) => app.drive === selectedDriveId || app.drive_details?.id === selectedDriveId)
    : applications;

  const handleAdvanceStatus = async (appId: string, status: ApplicationStatus) => {
    setUpdatingId(appId);
    try {
      await onUpdateStatus(appId, status);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-400" />
            Candidate Progression Pipeline
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Stage-by-stage recruitment tracking from application screening to final selection
          </p>
        </div>

        {/* Drive Selector Filter */}
        <div className="flex items-center gap-3">
          <Filter className="w-4 h-4 text-slate-500 hidden sm:block" />
          <span className="text-xs text-slate-400 hidden sm:inline">Filter Drive:</span>
          <select
            value={selectedDriveId || ''}
            onChange={(e) => onSelectDriveId(e.target.value ? e.target.value : null)}
            className="px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
          >
            <option value="">All Recruitment Drives ({applications.length} candidates)</option>
            {drives.map((d) => (
              <option key={d.id} value={d.id}>
                {d.company_name} — {d.job_role}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Kanban Board Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 overflow-x-auto pb-4">
        {STAGES.map((stage) => {
          const stageApps = filteredApplications.filter((a) => a.status === stage.key);

          return (
            <div
              key={stage.key}
              className="bg-slate-900/60 border border-slate-800 rounded-2xl p-3.5 flex flex-col min-w-[280px] shadow-lg"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${stage.color.replace('text', 'bg')}`} />
                  <span className="text-xs font-bold text-white tracking-wide">{stage.label}</span>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${stage.bg} ${stage.color} border ${stage.border}`}
                >
                  {stageApps.length}
                </span>
              </div>

              {/* Cards List */}
              <div className="space-y-3 flex-1 overflow-y-auto max-h-[70vh]">
                {stageApps.length === 0 ? (
                  <div className="py-8 text-center text-slate-600 text-xs">
                    No candidates in this stage
                  </div>
                ) : (
                  stageApps.map((app) => {
                    const student = app.student_details;
                    const drive = app.drive_details;
                    const latestInterview = app.interviews?.[app.interviews.length - 1];

                    return (
                      <div
                        key={app.id}
                        className="p-3.5 bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 rounded-xl shadow-md transition group space-y-2.5"
                      >
                        {/* Student Info */}
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="text-sm font-semibold text-white">
                              {student?.full_name || 'Candidate'}
                            </h4>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <span className="font-mono text-[11px] text-slate-400">
                                {student?.roll_number}
                              </span>
                              <span className="text-[10px] px-1.5 py-0.2 rounded bg-indigo-500/20 text-indigo-300 font-semibold">
                                {student?.department}
                              </span>
                            </div>
                          </div>

                          {student?.cgpa && (
                            <span className="text-xs font-bold text-emerald-400 flex items-center gap-0.5 shrink-0 bg-slate-900 px-2 py-0.5 rounded border border-slate-700">
                              <GraduationCap className="w-3 h-3 text-amber-400" />
                              {student.cgpa.toFixed(2)}
                            </span>
                          )}
                        </div>

                        {/* Company & Role */}
                        <div className="p-2 bg-slate-900/60 rounded-lg border border-slate-800 text-[11px] text-slate-300 flex items-center justify-between">
                          <span className="font-medium text-slate-200">
                            {drive?.company_name || 'Company'}
                          </span>
                          <span className="text-emerald-400 font-semibold">{drive?.package_lpa} LPA</span>
                        </div>

                        {/* Scheduled Interview details if in Interview stage */}
                        {stage.key === 'Interview Scheduled' && latestInterview && (
                          <div className="p-2 bg-purple-950/40 rounded-lg border border-purple-800/40 text-[11px] space-y-1">
                            <div className="flex items-center justify-between text-purple-300 font-medium">
                              <span>{latestInterview.round_name}</span>
                            </div>
                            <div className="flex items-center justify-between text-slate-400 text-[10px]">
                              <span>
                                {new Date(latestInterview.scheduled_time).toLocaleDateString(undefined, {
                                  month: 'short',
                                  day: 'numeric',
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })}
                              </span>
                              {latestInterview.venue_or_link.startsWith('http') ? (
                                <a
                                  href={latestInterview.venue_or_link}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-purple-400 hover:underline flex items-center gap-0.5"
                                >
                                  <Video className="w-2.5 h-2.5" />
                                  Link
                                </a>
                              ) : (
                                <span className="truncate max-w-[100px]">{latestInterview.venue_or_link}</span>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Resume and Actions Bar */}
                        <div className="pt-2 border-t border-slate-700/60 flex items-center justify-between gap-1.5 flex-wrap">
                          {student?.resume_url ? (
                            <a
                              href={student.resume_url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[11px] text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-medium"
                            >
                              <FileText className="w-3 h-3" />
                              <span>Resume</span>
                            </a>
                          ) : (
                            <span className="text-[10px] text-slate-500 italic">No resume</span>
                          )}

                          {/* Action CTA Buttons based on Stage */}
                          <div className="flex items-center gap-1">
                            {stage.key === 'Applied' && (
                              <>
                                <button
                                  onClick={() => handleAdvanceStatus(app.id, 'Shortlisted')}
                                  disabled={updatingId === app.id}
                                  className="px-2 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded text-[10px] font-semibold transition"
                                >
                                  Shortlist
                                </button>
                                <button
                                  onClick={() => handleAdvanceStatus(app.id, 'Rejected')}
                                  disabled={updatingId === app.id}
                                  className="p-1 text-slate-500 hover:text-rose-400 rounded transition"
                                  title="Reject"
                                >
                                  <XCircle className="w-3.5 h-3.5" />
                                </button>
                              </>
                            )}

                            {stage.key === 'Shortlisted' && (
                              <>
                                <button
                                  onClick={() => onOpenScheduleModal(app)}
                                  className="px-2.5 py-1 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded text-[10px] font-semibold shadow-sm transition flex items-center gap-1"
                                >
                                  <Calendar className="w-3 h-3" />
                                  <span>Schedule</span>
                                </button>
                                <button
                                  onClick={() => handleAdvanceStatus(app.id, 'Rejected')}
                                  disabled={updatingId === app.id}
                                  className="p-1 text-slate-500 hover:text-rose-400 rounded transition"
                                  title="Reject"
                                >
                                  <XCircle className="w-3.5 h-3.5" />
                                </button>
                              </>
                            )}

                            {stage.key === 'Interview Scheduled' && (
                              <>
                                <button
                                  onClick={() => handleAdvanceStatus(app.id, 'Selected')}
                                  disabled={updatingId === app.id}
                                  className="px-2 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-[10px] font-semibold transition flex items-center gap-1"
                                >
                                  <CheckCircle2 className="w-3 h-3" />
                                  <span>Select</span>
                                </button>
                                <button
                                  onClick={() => onOpenScheduleModal(app)}
                                  className="px-2 py-1 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded text-[10px] font-medium transition"
                                  title="Schedule Another Round"
                                >
                                  Next Round
                                </button>
                                <button
                                  onClick={() => handleAdvanceStatus(app.id, 'Rejected')}
                                  disabled={updatingId === app.id}
                                  className="p-1 text-slate-500 hover:text-rose-400 rounded transition"
                                  title="Reject"
                                >
                                  <XCircle className="w-3.5 h-3.5" />
                                </button>
                              </>
                            )}

                            {stage.key === 'Selected' && (
                              <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-0.5">
                                <CheckCircle2 className="w-3 h-3" />
                                Placed
                              </span>
                            )}

                            {stage.key === 'Rejected' && (
                              <button
                                onClick={() => handleAdvanceStatus(app.id, 'Applied')}
                                disabled={updatingId === app.id}
                                className="px-2 py-0.5 text-slate-400 hover:text-white rounded text-[10px] hover:underline"
                              >
                                Reopen
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
