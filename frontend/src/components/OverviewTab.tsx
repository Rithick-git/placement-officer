import React from 'react';
import {
  Building2,
  Users,
  Clock,
  CalendarCheck2,
  ArrowUpRight,
  Video,
  Plus,
} from 'lucide-react';
import type { DashboardStats, CompanyDrive, InterviewSchedule, Application } from '../types';

interface OverviewTabProps {
  stats: DashboardStats | null;
  drives: CompanyDrive[];
  interviews: InterviewSchedule[];
  applications: Application[];
  onOpenAddDrive: () => void;
  onOpenAddStudent: () => void;
  onNavigateTab: (tab: 'drives' | 'pipeline' | 'students') => void;
  onSelectDriveForEligibility: (drive: CompanyDrive) => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  stats,
  drives,
  interviews,
  applications,
  onOpenAddDrive,
  onOpenAddStudent,
  onNavigateTab,
  onSelectDriveForEligibility,
}) => {
  const activeDrives = drives.filter((d) => d.status === 'Active');
  const selectedCount = applications.filter((a) => a.status === 'Selected').length;

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-900/70 via-slate-900 to-purple-900/60 p-6 md:p-8 border border-indigo-500/20 shadow-xl">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Placement Season 2026-27 Active
              </span>
              <span className="text-xs text-slate-400">• Automated Screening Engine Live</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Campus Placement Command Center
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-2xl">
              Eliminate spreadsheet delays with automated CGPA eligibility verification, stage-by-stage candidate pipeline tracking, and synchronized interview slots.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenAddDrive}
              className="px-4 py-2.5 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white rounded-xl text-xs font-semibold shadow-lg shadow-indigo-600/30 transition flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Post New Drive</span>
            </button>
            <button
              onClick={onOpenAddStudent}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold border border-slate-700 transition flex items-center gap-2"
            >
              <Plus className="w-4 h-4 text-blue-400" />
              <span>Register Student</span>
            </button>
          </div>
        </div>

        {/* Ambient background glow */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Active Drives */}
        <div
          onClick={() => onNavigateTab('drives')}
          className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/50 transition cursor-pointer group shadow-lg"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Active Recruitment Drives</span>
            <div className="p-2.5 bg-indigo-500/10 text-indigo-400 rounded-xl group-hover:scale-110 transition">
              <Building2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white">
              {stats?.active_drives ?? activeDrives.length}
            </span>
            <span className="text-xs text-emerald-400 font-semibold flex items-center">
              Active Drives
            </span>
          </div>
          <div className="mt-3 text-xs text-slate-500 flex items-center justify-between">
            <span>{drives.length} total companies</span>
            <span className="text-indigo-400 flex items-center gap-0.5 group-hover:underline">
              View Drives <ArrowUpRight className="w-3 h-3" />
            </span>
          </div>
        </div>

        {/* Card 2: Total Registered Students */}
        <div
          onClick={() => onNavigateTab('students')}
          className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-blue-500/50 transition cursor-pointer group shadow-lg"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Total Registered Students</span>
            <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-xl group-hover:scale-110 transition">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white">
              {stats?.total_students ?? 0}
            </span>
            <span className="text-xs text-blue-400 font-semibold">Eligible Pool</span>
          </div>
          <div className="mt-3 text-xs text-slate-500 flex items-center justify-between">
            <span>Verified credentials</span>
            <span className="text-blue-400 flex items-center gap-0.5 group-hover:underline">
              Student Directory <ArrowUpRight className="w-3 h-3" />
            </span>
          </div>
        </div>

        {/* Card 3: Pending Eligibility Checks */}
        <div
          onClick={() => onNavigateTab('pipeline')}
          className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/50 transition cursor-pointer group shadow-lg"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Pending Eligibility Checks</span>
            <div className="p-2.5 bg-amber-500/10 text-amber-400 rounded-xl group-hover:scale-110 transition">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white">
              {stats?.pending_checks ?? 0}
            </span>
            <span className="text-xs text-amber-400 font-semibold">In Review</span>
          </div>
          <div className="mt-3 text-xs text-slate-500 flex items-center justify-between">
            <span>{stats?.total_applications ?? applications.length} applications total</span>
            <span className="text-amber-400 flex items-center gap-0.5 group-hover:underline">
              Pipeline <ArrowUpRight className="w-3 h-3" />
            </span>
          </div>
        </div>

        {/* Card 4: Upcoming Interviews */}
        <div
          onClick={() => onNavigateTab('pipeline')}
          className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-purple-500/50 transition cursor-pointer group shadow-lg"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">Upcoming Interview Slots</span>
            <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-xl group-hover:scale-110 transition">
              <CalendarCheck2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white">
              {stats?.upcoming_interviews ?? interviews.length}
            </span>
            <span className="text-xs text-purple-400 font-semibold">Scheduled</span>
          </div>
          <div className="mt-3 text-xs text-slate-500 flex items-center justify-between">
            <span>{selectedCount} Offers Extended</span>
            <span className="text-purple-400 flex items-center gap-0.5 group-hover:underline">
              Manage Slots <ArrowUpRight className="w-3 h-3" />
            </span>
          </div>
        </div>
      </div>

      {/* Two Column Layout: Recent Drives & Upcoming Interviews */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Drives Snapshot */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <Building2 className="w-5 h-5 text-indigo-400" />
                <h3 className="font-bold text-white text-base">Active Recruitment Drives</h3>
              </div>
              <button
                onClick={() => onNavigateTab('drives')}
                className="text-xs text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1"
              >
                View all ({drives.length}) <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {activeDrives.slice(0, 4).map((drive) => (
                <div
                  key={drive.id}
                  className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/50 hover:bg-slate-800 transition flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold text-sm">
                      {drive.company_name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">{drive.company_name}</h4>
                      <p className="text-xs text-slate-400">{drive.job_role}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {drive.package_lpa} LPA
                    </span>
                    <button
                      onClick={() => onSelectDriveForEligibility(drive)}
                      className="px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-medium transition shadow-sm"
                    >
                      Check Eligibility
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/80 text-xs text-slate-400 flex items-center justify-between">
            <span>Automated departmental filtering active</span>
            <span className="text-slate-300 font-medium">{activeDrives.length} active drives</span>
          </div>
        </div>

        {/* Upcoming Interviews Schedule */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <CalendarCheck2 className="w-5 h-5 text-purple-400" />
                <h3 className="font-bold text-white text-base">Next Upcoming Interviews</h3>
              </div>
              <button
                onClick={() => onNavigateTab('pipeline')}
                className="text-xs text-purple-400 hover:text-purple-300 font-medium flex items-center gap-1"
              >
                Open Pipeline <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {interviews.length === 0 ? (
                <div className="py-12 text-center text-slate-500">
                  <Clock className="w-8 h-8 mx-auto mb-2 text-slate-600" />
                  <p className="text-sm">No interviews scheduled yet.</p>
                </div>
              ) : (
                interviews.slice(0, 4).map((iv) => {
                  const date = new Date(iv.scheduled_time);
                  return (
                    <div
                      key={iv.id}
                      className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/50 hover:bg-slate-800 transition flex items-center justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-semibold text-white">
                            {iv.candidate_name || 'Candidate'}
                          </h4>
                          <span className="text-xs text-purple-300 bg-purple-500/20 px-2 py-0.5 rounded font-mono">
                            {iv.roll_number}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {iv.round_name} • <span className="text-indigo-300">{iv.company_name}</span>
                        </p>
                      </div>

                      <div className="text-right flex flex-col items-end gap-1.5">
                        <span className="text-xs text-slate-300 font-medium flex items-center gap-1">
                          <Clock className="w-3 h-3 text-purple-400" />
                          {date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}{' '}
                          {date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        {iv.venue_or_link.startsWith('http') ? (
                          <a
                            href={iv.venue_or_link}
                            target="_blank"
                            rel="noreferrer"
                            className="px-2.5 py-1 bg-purple-600/30 hover:bg-purple-600 text-purple-200 hover:text-white rounded text-[11px] font-medium transition flex items-center gap-1 border border-purple-500/30"
                          >
                            <Video className="w-3 h-3" />
                            <span>Join</span>
                          </a>
                        ) : (
                          <span className="text-[11px] text-slate-400">{iv.venue_or_link}</span>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/80 text-xs text-slate-400 flex items-center justify-between">
            <span>Video & venue coordination</span>
            <span className="text-slate-300 font-medium">{interviews.length} slots booked</span>
          </div>
        </div>
      </div>
    </div>
  );
};
