// Shared domain interfaces for Cloud-Based E-Health Record Management System (mirrored from backend)
// Keep in sync with backend/shared/types/domain.ts

export type UserRole = 'admin' | 'doctor' | 'nurse' | 'receptionist' | 'patient';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  department?: string;
  email: string;
}

export interface Patient {
  id: string;
  mrn: string;
  name: string;
  dob: string;
  gender: 'male' | 'female' | 'other';
  phone: string;
  address: string;
  bloodGroup?: string;
  allergies?: string[];
  insurance?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  providerId: string;
  department: string;
  dateTime: string;
  status: 'scheduled' | 'checked-in' | 'completed' | 'cancelled';
  reason?: string;
}

export interface Encounter {
  id: string;
  patientId: string;
  appointmentId?: string;
  providerId: string;
  encounterType: string;
  notes?: string;
  diagnoses?: string[];
  status: 'open' | 'closed' | 'in-progress';
}

export interface Observation {
  id: string;
  encounterId: string;
  patientId: string;
  type: string;
  value: string;
  unit?: string;
  recordedBy: string;
  recordedAt: string;
}

export interface Prescription {
  id: string;
  patientId: string;
  encounterId: string;
  medicationName: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
  status: 'active' | 'completed' | 'cancelled';
}

export interface Document {
  id: string;
  patientId: string;
  encounterId?: string;
  type: string;
  title: string;
  fileName: string;
  uploadedBy: string;
  uploadedAt: string;
}

export interface Invoice {
  id: string;
  patientId: string;
  encounterId?: string;
  items: Array<{ description: string; amount: number }>;
  subtotal: number;
  status: 'unpaid' | 'paid' | 'overdue';
  payer?: string;
}

export interface AuditLog {
  id: string;
  actorId: string;
  actorRole: UserRole;
  module: string;
  action: 'view' | 'create' | 'update' | 'delete' | 'download';
  targetType: string;
  targetId: string;
  timestamp: string;
  metadata?: Record<string, any>;
}
