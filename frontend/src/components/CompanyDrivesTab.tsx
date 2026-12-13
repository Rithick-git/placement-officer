import React, { useState } from 'react';
import {
  Building2,
  Briefcase,
  IndianRupee,
  GraduationCap,
  Calendar,
  Users,
  Search,
  Plus,
  ArrowRight,
  Filter,
  CheckCircle,
  XCircle,
  Sparkles,
} from 'lucide-react';
import type { CompanyDrive } from '../types';

interface CompanyDrivesTabProps {
  drives: CompanyDrive[];
  onOpenAddDrive: () => void;
  onSelectDriveForEligibility: (drive: CompanyDrive) => void;
  onSelectDriveForPipeline: (driveId: string) => void;
}

export const CompanyDrivesTab: React.FC<CompanyDrivesTabProps> = ({
  drives,
  onOpenAddDrive,
  onSelectDriveForEligibility,
  onSelectDriveForPipeline,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Closed'>('All');

  const filteredDrives = drives.filter((drive) => {
    const matchesSearch =
      drive.company_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      drive.job_role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || drive.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header & Controls Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Building2 className="w-5 h-5 text-indigo-400" />
            Recruitment Drives & Eligibility
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Manage company criteria and launch 1-click automated eligibility checks
          </p>
        </div>

        <button
          onClick={onOpenAddDrive}
          className="self-start sm:self-auto px-4 py-2 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white rounded-xl text-xs font-semibold shadow-lg shadow-indigo-600/30 transition flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Placement Drive</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-md">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search company or job role..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-500 hidden sm:block" />
          <span className="text-xs text-slate-400 hidden sm:inline">Status:</span>
          {(['All', 'Active', 'Closed'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                statusFilter === status
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Drives Grid */}
      {filteredDrives.length === 0 ? (
        <div className="py-16 text-center text-slate-500 bg-slate-900/50 rounded-2xl border border-slate-800">
          <Building2 className="w-12 h-12 mx-auto mb-3 text-slate-600" />
          <h3 className="text-sm font-semibold text-slate-300">No recruitment drives found</h3>
          <p className="text-xs text-slate-500 mt-1">Try modifying your search or add a new placement drive.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredDrives.map((drive) => {
            const departments = Array.isArray(drive.allowed_departments)
              ? drive.allowed_departments
              : [drive.allowed_departments];

            const isClosed = drive.status === 'Closed';

            return (
              <div
                key={drive.id}
                className="bg-slate-900/80 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 shadow-xl flex flex-col justify-between transition group hover:shadow-2xl"
              >
                <div>
                  {/* Company & Status */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-extrabold text-white text-base shadow-md">
                        {drive.company_name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-base leading-tight">
                          {drive.company_name}
                        </h3>
                        <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                          <Briefcase className="w-3 h-3 text-slate-500" />
                          {drive.job_role}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold flex items-center gap-1 ${
                        isClosed
                          ? 'bg-slate-800 text-slate-400 border border-slate-700'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      }`}
                    >
                      {isClosed ? <XCircle className="w-3 h-3" /> : <CheckCircle className="w-3 h-3" />}
                      {drive.status}
                    </span>
                  </div>

                  {/* Package & Key Metrics */}
                  <div className="grid grid-cols-2 gap-2 my-3 p-2.5 bg-slate-950/60 rounded-xl border border-slate-800/80 text-xs">
                    <div>
                      <span className="text-slate-500 block text-[11px]">CTC Package</span>
                      <span className="text-sm font-bold text-emerald-400 flex items-center gap-0.5">
                        <IndianRupee className="w-3.5 h-3.5" />
                        {drive.package_lpa} LPA
                      </span>
                    </div>

                    <div>
                      <span className="text-slate-500 block text-[11px]">Min CGPA Cutoff</span>
                      <span className="text-sm font-bold text-amber-300 flex items-center gap-0.5">
                        <GraduationCap className="w-3.5 h-3.5" />
                        {drive.min_cgpa.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Eligibility Details */}
                  <div className="space-y-2 text-xs text-slate-300">
                    <div className="flex items-center justify-between text-slate-400">
                      <span>Max Backlogs Allowed:</span>
                      <span className="text-white font-medium">≤ {drive.max_backlogs}</span>
                    </div>

                    <div className="flex items-center justify-between text-slate-400">
                      <span>Deadline:</span>
                      <span className="text-white font-medium flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-indigo-400" />
                        {drive.deadline}
                      </span>
                    </div>

                    <div className="pt-1">
                      <span className="text-[11px] text-slate-500 block mb-1">Eligible Branches:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {departments.map((dept) => (
                          <span
                            key={dept}
                            className="px-2 py-0.5 rounded text-[11px] font-semibold bg-indigo-500/15 text-indigo-300 border border-indigo-500/20"
                          >
                            {dept}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="mt-5 pt-4 border-t border-slate-800 space-y-2">
                  {/* Automated Eligibility Drawer Button */}
                  <button
                    onClick={() => onSelectDriveForEligibility(drive)}
                    className="w-full py-2 px-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl text-xs font-semibold shadow-md shadow-emerald-700/20 transition flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>View Eligible Students</span>
                    {drive.eligible_count !== undefined && (
                      <span className="ml-1 px-1.5 py-0.2 bg-white/20 rounded text-[10px] font-bold">
                        {drive.eligible_count}
                      </span>
                    )}
                  </button>

                  {/* Pipeline Jump Button */}
                  <button
                    onClick={() => onSelectDriveForPipeline(drive.id)}
                    className="w-full py-2 px-3 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl text-xs font-medium transition flex items-center justify-center gap-1.5 border border-slate-700"
                  >
                    <Users className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Review Candidates Pipeline</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
