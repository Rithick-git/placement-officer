import React, { useEffect, useState, useCallback } from 'react';
import {
  LayoutDashboard,
  Building2,
  GitFork,
  Users,
  GraduationCap,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {
  fetchDashboardStats,
  fetchDrives,
  fetchStudents,
  fetchApplications,
  fetchInterviews,
  createDrive,
  createStudent,
  updateApplicationStatus,
  scheduleInterview,
} from './api/client';
import type {
  DashboardStats,
  CompanyDrive,
  StudentProfile,
  Application,
  InterviewSchedule,
  ApplicationStatus,
  CreateDrivePayload,
  CreateStudentPayload,
  ScheduleInterviewPayload,
} from './types';

// Tab & Modal Components
import { OverviewTab } from './components/OverviewTab';
import { CompanyDrivesTab } from './components/CompanyDrivesTab';
import { CandidatePipelineTab } from './components/CandidatePipelineTab';
import { StudentDirectoryTab } from './components/StudentDirectoryTab';
import { EligibleStudentsModal } from './components/EligibleStudentsModal';
import { AddDriveModal } from './components/AddDriveModal';
import { AddStudentModal } from './components/AddStudentModal';
import { ScheduleInterviewModal } from './components/ScheduleInterviewModal';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'drives' | 'pipeline' | 'students'>('overview');
  
  // Data State
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [drives, setDrives] = useState<CompanyDrive[]>([]);
  const [students, setStudents] = useState<StudentProfile[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [interviews, setInterviews] = useState<InterviewSchedule[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [backendOnline, setBackendOnline] = useState<boolean | null>(null);

  // Modal States
  const [isAddDriveOpen, setIsAddDriveOpen] = useState(false);
  const [isAddStudentOpen, setIsAddStudentOpen] = useState(false);
  const [eligibleDrive, setEligibleDrive] = useState<CompanyDrive | null>(null);
  const [schedulingApp, setSchedulingApp] = useState<Application | null>(null);
  const [pipelineDriveFilter, setPipelineDriveFilter] = useState<string | null>(null);

  // Notification Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const loadAllData = useCallback(async (isSilent = false) => {
    if (!isSilent) setLoading(true);
    setRefreshing(true);
    try {
      const [statsRes, drivesRes, studentsRes, appsRes, interviewsRes] = await Promise.all([
        fetchDashboardStats(),
        fetchDrives(),
        fetchStudents(),
        fetchApplications(),
        fetchInterviews(),
      ]);

      setStats(statsRes);
      setDrives(drivesRes);
      setStudents(studentsRes);
      setApplications(appsRes);
      setInterviews(interviewsRes);
      setBackendOnline(true);
    } catch (err) {
      console.error('Failed to load placement data', err);
      setBackendOnline(false);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  // Handlers
  const handleCreateDrive = async (payload: CreateDrivePayload) => {
    await createDrive(payload);
    showToast(`Recruitment drive for ${payload.company_name} created successfully!`);
    loadAllData(true);
  };

  const handleCreateStudent = async (payload: CreateStudentPayload) => {
    await createStudent(payload);
    showToast(`Student ${payload.full_name} (${payload.roll_number}) registered!`);
    loadAllData(true);
  };

  const handleUpdateApplicationStatus = async (appId: string, status: ApplicationStatus) => {
    await updateApplicationStatus(appId, status);
    showToast(`Candidate status updated to "${status}"`);
    loadAllData(true);
  };

  const handleScheduleInterview = async (payload: ScheduleInterviewPayload) => {
    await scheduleInterview(payload);
    // Also move application to 'Interview Scheduled' if not already
    await updateApplicationStatus(payload.application, 'Interview Scheduled');
    showToast(`Interview scheduled successfully! Meeting link generated.`);
    loadAllData(true);
  };

  const handleOpenPipelineForDrive = (driveId: string) => {
    setPipelineDriveFilter(driveId);
    setActiveTab('pipeline');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 bg-emerald-600/90 text-white text-xs font-semibold rounded-xl shadow-2xl backdrop-blur-md border border-emerald-400/30 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-slate-900/85 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-indigo-600/25">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base tracking-tight text-white">
                  Placement Officer
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-mono">
                  v2.4 Live
                </span>
              </div>
              <p className="text-[11px] text-slate-400">Automated Campus Recruitment & Eligibility Suite</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-950/70 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === 'overview'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Overview</span>
            </button>

            <button
              onClick={() => setActiveTab('drives')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === 'drives'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Company Drives</span>
              {drives.length > 0 && (
                <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-slate-800 text-slate-300">
                  {drives.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('pipeline')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === 'pipeline'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <GitFork className="w-4 h-4" />
              <span>Candidate Pipeline</span>
              {applications.length > 0 && (
                <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-slate-800 text-slate-300">
                  {applications.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('students')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === 'students'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Student Directory</span>
              {students.length > 0 && (
                <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-slate-800 text-slate-300">
                  {students.length}
                </span>
              )}
            </button>
          </nav>

          {/* Right Status & Refresh */}
          <div className="flex items-center gap-3">
            {/* Backend Status indicator */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-900 border border-slate-800">
              <span
                className={`w-2 h-2 rounded-full ${
                  backendOnline === true
                    ? 'bg-emerald-400 shadow-sm shadow-emerald-400 animate-pulse'
                    : backendOnline === false
                    ? 'bg-rose-500'
                    : 'bg-amber-400'
                }`}
              />
              <span className="text-slate-400">
                {backendOnline === true
                  ? 'API :8000'
                  : backendOnline === false
                  ? 'API Offline'
                  : 'Connecting'}
              </span>
            </div>

            <button
              onClick={() => loadAllData(true)}
              disabled={refreshing}
              className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl transition border border-slate-700 disabled:opacity-50"
              title="Refresh Data"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin text-indigo-400' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile Tab Strip */}
        <div className="flex md:hidden border-t border-slate-800 bg-slate-900/95 overflow-x-auto px-2 py-1.5">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-1 text-xs font-medium rounded-lg shrink-0 ${
              activeTab === 'overview' ? 'bg-indigo-600 text-white' : 'text-slate-400'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('drives')}
            className={`px-3 py-1 text-xs font-medium rounded-lg shrink-0 ${
              activeTab === 'drives' ? 'bg-indigo-600 text-white' : 'text-slate-400'
            }`}
          >
            Drives ({drives.length})
          </button>
          <button
            onClick={() => setActiveTab('pipeline')}
            className={`px-3 py-1 text-xs font-medium rounded-lg shrink-0 ${
              activeTab === 'pipeline' ? 'bg-indigo-600 text-white' : 'text-slate-400'
            }`}
          >
            Pipeline ({applications.length})
          </button>
          <button
            onClick={() => setActiveTab('students')}
            className={`px-3 py-1 text-xs font-medium rounded-lg shrink-0 ${
              activeTab === 'students' ? 'bg-indigo-600 text-white' : 'text-slate-400'
            }`}
          >
            Students ({students.length})
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {loading ? (
          <div className="py-24 text-center">
            <div className="inline-block w-10 h-10 border-3 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4" />
            <h3 className="text-base font-semibold text-white">Connecting to Placement Officer API...</h3>
            <p className="text-xs text-slate-400 mt-1">Retrieving drives, student records, and scheduling queues</p>
          </div>
        ) : backendOnline === false ? (
          <div className="p-8 bg-rose-950/30 border border-rose-800/50 rounded-2xl text-center space-y-3">
            <AlertCircle className="w-12 h-12 text-rose-400 mx-auto" />
            <h3 className="text-lg font-bold text-white">Cannot Connect to Django REST Backend</h3>
            <p className="text-sm text-slate-300 max-w-md mx-auto">
              Please ensure your Django backend is running at <code className="bg-slate-900 px-2 py-0.5 rounded text-rose-300">http://localhost:8000/api/</code>
            </p>
            <button
              onClick={() => loadAllData()}
              className="mt-2 px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-semibold shadow-lg transition"
            >
              Retry Connection
            </button>
          </div>
        ) : (
          <>
            {activeTab === 'overview' && (
              <OverviewTab
                stats={stats}
                drives={drives}
                interviews={interviews}
                applications={applications}
                onOpenAddDrive={() => setIsAddDriveOpen(true)}
                onOpenAddStudent={() => setIsAddStudentOpen(true)}
                onNavigateTab={setActiveTab}
                onSelectDriveForEligibility={(d) => setEligibleDrive(d)}
              />
            )}

            {activeTab === 'drives' && (
              <CompanyDrivesTab
                drives={drives}
                onOpenAddDrive={() => setIsAddDriveOpen(true)}
                onSelectDriveForEligibility={(d) => setEligibleDrive(d)}
                onSelectDriveForPipeline={handleOpenPipelineForDrive}
              />
            )}

            {activeTab === 'pipeline' && (
              <CandidatePipelineTab
                applications={applications}
                drives={drives}
                selectedDriveId={pipelineDriveFilter}
                onSelectDriveId={setPipelineDriveFilter}
                onUpdateStatus={handleUpdateApplicationStatus}
                onOpenScheduleModal={(app) => setSchedulingApp(app)}
              />
            )}

            {activeTab === 'students' && (
              <StudentDirectoryTab
                students={students}
                onOpenAddStudent={() => setIsAddStudentOpen(true)}
              />
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-400">Placement Officer</span>
            <span>• Automated Campus Recruitment Management System</span>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <span>Django 6 + MongoDB</span>
            <span>• React + Vite + Tailwind CSS</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AddDriveModal
        isOpen={isAddDriveOpen}
        onClose={() => setIsAddDriveOpen(false)}
        onSubmit={handleCreateDrive}
      />

      <AddStudentModal
        isOpen={isAddStudentOpen}
        onClose={() => setIsAddStudentOpen(false)}
        onSubmit={handleCreateStudent}
      />

      <EligibleStudentsModal
        drive={eligibleDrive}
        isOpen={!!eligibleDrive}
        onClose={() => setEligibleDrive(null)}
        onApplicationCreated={() => loadAllData(true)}
      />

      <ScheduleInterviewModal
        application={schedulingApp}
        isOpen={!!schedulingApp}
        onClose={() => setSchedulingApp(null)}
        onSubmit={handleScheduleInterview}
      />
    </div>
  );
};

export default App;
