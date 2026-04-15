// Main TypeScript interfaces for EHR demo

export type Role = 'admin' | 'doctor' | 'nurse' | 'receptionist' | 'patient';

export interface User {
  id: string;
  name: string;
  role: Role;
  department: string;
  email: string;
}

export interface Department {
  id: string;
  name: string;
  description?: string;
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
  medicalHistory?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  providerId: string;
  department: string;
  dateTime: string;
  status: 'scheduled' | 'checked-in' | 'in-progress' | 'completed' | 'cancelled';
  reason?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Encounter {
  id: string;
  patientId: string;
  appointmentId?: string;
  providerId: string;
  encounterType: string;
  notes?: string;
  diagnoses?: string[];
  status: string;
  createdAt: string;
  updatedAt: string;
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
  status: 'active' | 'completed' | 'discontinued';
  createdAt: string;
  updatedAt: string;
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

export interface InvoiceItem {
  description: string;
  amount: number;
}

export interface Invoice {
  id: string;
  patientId: string;
  encounterId?: string;
  items: InvoiceItem[];
  subtotal: number;
  status: 'paid' | 'pending' | 'overdue';
  payer?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuditLog {
  id: string;
  actorId: string;
  actorRole: Role;
  module: string;
  action: string;
  targetType: string;
  targetId: string;
  timestamp: string;
  metadata?: Record<string, any>;
}

export interface FacilitySettings {
  id: string;
  name: string;
  address: string;
  contactEmail: string;
  theme: 'light' | 'dark';
  notificationPrefs?: Record<string, boolean>;
}
