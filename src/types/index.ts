export type UserRole = 'doctor' | 'admin' | 'management' | 'patient' | 'receptionist';

export type AppointmentStatus = 'upcoming' | 'in-progress' | 'completed' | 'cancelled' | 'no-show';

export type AppointmentType = 'physical' | 'online';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  department?: string;
  specialty?: string;
  dailyQuota?: number;
  phone?: string;
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  email: string;
  phone: string;
  avatar?: string;
  medicalHistory: MedicalRecord[];
  previousVisits: Appointment[];
  uploadedReports: Document[];
}

export interface Appointment {
  id: string;
  appointmentNumber: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  patientGender: 'male' | 'female' | 'other';
  doctorId: string;
  doctorName: string;
  type: AppointmentType;
  date: string;
  time: string;
  status: AppointmentStatus;
  branch: 'Korangi Campus' | 'Saudabad Campus';
  notes?: string;
  department: string;
  specialty: string;
  duration?: number;
}

export interface MedicalRecord {
  id: string;
  date: string;
  diagnosis: string;
  notes: string;
  doctor: string;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  uploadedAt: string;
  url: string;
}

export interface Medicine {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
}

export interface Prescription {
  appointmentId: string;
  medicines: Medicine[];
  diagnosis: string[];
  doctorNotes: string;
  followUpDate?: string;
  createdAt: string;
}

export interface DashboardMetrics {
  todayPhysical: number;
  todayOnline: number;
  completedToday: number;
  pendingQueue: number;
  inProgress: number;
}

export interface SystemMetrics {
  totalAppointments: number;
  totalAppointmentsChange: number;
  completedConsultations: number;
  completionRate: number;
  noShowRate: number;
  noShowTrend: 'up' | 'down' | 'stable';
  averageWaitTime: number;
  activeDoctors: number;
  patientSatisfaction: number;
}

export interface DepartmentPerformance {
  department: string;
  booked: number;
  completed: number;
  cancelled: number;
  noShows: number;
  avgDuration: number;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  action: string;
  user: string;
  details: string;
}
