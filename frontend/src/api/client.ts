import axios from 'axios';
import type {
  StudentProfile,
  CompanyDrive,
  Application,
  InterviewSchedule,
  DashboardStats,
  EligibleStudent,
  CreateDrivePayload,
  ScheduleInterviewPayload,
  CreateStudentPayload,
  ApplicationStatus,
} from '../types';

const API_BASE_URL = 'http://localhost:8000/api/';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Stats API
export const fetchDashboardStats = async (): Promise<DashboardStats> => {
  const response = await apiClient.get<DashboardStats>('stats/');
  return response.data;
};

// Drives API
export const fetchDrives = async (status?: string): Promise<CompanyDrive[]> => {
  const params = status ? { status } : {};
  const response = await apiClient.get<CompanyDrive[]>('drives/', { params });
  return response.data;
};

export const createDrive = async (payload: CreateDrivePayload): Promise<CompanyDrive> => {
  const response = await apiClient.post<CompanyDrive>('drives/', payload);
  return response.data;
};

export const fetchEligibleStudents = async (driveId: string): Promise<EligibleStudent[]> => {
  const response = await apiClient.get<EligibleStudent[]>(`drives/${driveId}/eligible_students/`);
  return response.data;
};

// Students API
export const fetchStudents = async (filters?: {
  search?: string;
  department?: string;
  min_cgpa?: number;
  max_backlogs?: number;
}): Promise<StudentProfile[]> => {
  const response = await apiClient.get<StudentProfile[]>('students/', { params: filters });
  return response.data;
};

export const createStudent = async (payload: CreateStudentPayload): Promise<StudentProfile> => {
  const response = await apiClient.post<StudentProfile>('students/', payload);
  return response.data;
};

// Applications API
export const fetchApplications = async (filters?: {
  drive?: string;
  status?: string;
}): Promise<Application[]> => {
  const response = await apiClient.get<Application[]>('applications/', { params: filters });
  return response.data;
};

export const createApplication = async (studentId: string, driveId: string): Promise<Application> => {
  const response = await apiClient.post<Application>('applications/', {
    student: studentId,
    drive: driveId,
    status: 'Applied',
  });
  return response.data;
};

export const updateApplicationStatus = async (
  applicationId: string,
  status: ApplicationStatus
): Promise<Application> => {
  const response = await apiClient.patch<Application>(`applications/${applicationId}/`, { status });
  return response.data;
};

// Interviews API
export const fetchInterviews = async (applicationId?: string): Promise<InterviewSchedule[]> => {
  const params = applicationId ? { application: applicationId } : {};
  const response = await apiClient.get<InterviewSchedule[]>('interviews/', { params });
  return response.data;
};

export const scheduleInterview = async (
  payload: ScheduleInterviewPayload
): Promise<InterviewSchedule> => {
  const response = await apiClient.post<InterviewSchedule>('interviews/', payload);
  return response.data;
};

export const deleteInterview = async (interviewId: string): Promise<void> => {
  await apiClient.delete(`interviews/${interviewId}/`);
};
