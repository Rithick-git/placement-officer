export interface StudentProfile {
  id: string;
  roll_number: string;
  full_name: string;
  department: string;
  cgpa: number;
  active_backlogs: number;
  resume_url: string;
  email: string;
  phone: string;
  created_at?: string;
  applications_count?: number;
}

export interface CompanyDrive {
  id: string;
  company_name: string;
  job_role: string;
  package_lpa: number;
  min_cgpa: number;
  allowed_departments: string[];
  max_backlogs: number;
  deadline: string;
  status: 'Active' | 'Closed';
  created_at?: string;
  applications_count?: number;
  eligible_count?: number;
}

export type ApplicationStatus = 
  | 'Applied' 
  | 'Shortlisted' 
  | 'Interview Scheduled' 
  | 'Selected' 
  | 'Rejected';

export interface InterviewSchedule {
  id: string;
  application: string;
  round_name: string;
  scheduled_time: string;
  venue_or_link: string;
  feedback?: string;
  created_at?: string;
  candidate_name?: string;
  roll_number?: string;
  department?: string;
  company_name?: string;
  job_role?: string;
}

export interface Application {
  id: string;
  student: string;
  drive: string;
  status: ApplicationStatus;
  applied_at: string;
  student_details?: StudentProfile;
  drive_details?: CompanyDrive;
  interviews?: InterviewSchedule[];
}

export interface EligibleStudent extends StudentProfile {
  drive_application_status?: string;
}

export interface DashboardStats {
  total_students: number;
  active_drives: number;
  total_applications: number;
  pending_checks: number;
  upcoming_interviews: number;
  selected_candidates: number;
}

export interface CreateDrivePayload {
  company_name: string;
  job_role: string;
  package_lpa: number;
  min_cgpa: number;
  allowed_departments: string[];
  max_backlogs: number;
  deadline: string;
  status: 'Active' | 'Closed';
}

export interface ScheduleInterviewPayload {
  application: string;
  round_name: string;
  scheduled_time: string;
  venue_or_link: string;
  feedback?: string;
}

export interface CreateStudentPayload {
  roll_number: string;
  full_name: string;
  department: string;
  cgpa: number;
  active_backlogs: number;
  resume_url: string;
  email: string;
  phone: string;
}
