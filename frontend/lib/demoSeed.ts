// Demo data seeding for EHR localStorage demo
import { User, Patient, Appointment, Encounter, Observation, Prescription, Document, Invoice, AuditLog, FacilitySettings } from '../types/models';
import { setCollection, getCollection } from './storage';

const DEMO_VERSION = 'v1';
const SEED_KEY = 'ehr_demo_version';

export function initDemoData() {
  if (localStorage.getItem(SEED_KEY) === DEMO_VERSION) return;
  // Users
  const users: User[] = [
    { id: 'u1', name: 'Alice Admin', role: 'admin', department: 'Admin', email: 'alice@ehr.com' },
    { id: 'u2', name: 'Dr. Bob', role: 'doctor', department: 'Cardiology', email: 'bob@ehr.com' },
    { id: 'u3', name: 'Nina Nurse', role: 'nurse', department: 'General', email: 'nina@ehr.com' },
    { id: 'u4', name: 'Rita Reception', role: 'receptionist', department: 'Front Desk', email: 'rita@ehr.com' },
    { id: 'u5', name: 'Paul Patient', role: 'patient', department: '', email: 'paul@ehr.com' },
    { id: 'u6', name: 'Dr. Lee', role: 'doctor', department: 'Pediatrics', email: 'lee@ehr.com' },
    { id: 'u7', name: 'Dr. Patel', role: 'doctor', department: 'Oncology', email: 'patel@ehr.com' },
    { id: 'u8', name: 'Nurse Sam', role: 'nurse', department: 'Cardiology', email: 'sam@ehr.com' },
  ];
  setCollection('ehr_users', users);
  // Patients
  const patients: Patient[] = [
    { id: 'p1', mrn: 'MRN001', name: 'Aarav Sharma', dob: '1985-03-12', gender: 'male', phone: '9876543210', address: '101 MG Road, Delhi', bloodGroup: 'A+', allergies: ['Penicillin'], insurance: 'ICICI Lombard', medicalHistory: 'Hypertension', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'p2', mrn: 'MRN002', name: 'Priya Verma', dob: '1992-07-24', gender: 'female', phone: '9123456780', address: '202 Brigade Road, Bangalore', bloodGroup: 'O-', allergies: ['Peanuts'], insurance: 'Star Health', medicalHistory: 'Asthma', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'p3', mrn: 'MRN003', name: 'Rahul Patel', dob: '1978-11-02', gender: 'male', phone: '9988776655', address: '303 Park Street, Kolkata', bloodGroup: 'B+', allergies: [], insurance: 'Apollo Munich', medicalHistory: 'Diabetes', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'p4', mrn: 'MRN004', name: 'Sneha Nair', dob: '1988-05-18', gender: 'female', phone: '9001122334', address: '404 Marine Drive, Mumbai', bloodGroup: 'AB-', allergies: ['Latex'], insurance: 'Max Bupa', medicalHistory: '', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'p5', mrn: 'MRN005', name: 'Vikram Singh', dob: '1995-09-30', gender: 'male', phone: '9812345678', address: '505 Anna Salai, Chennai', bloodGroup: 'A-', allergies: [], insurance: 'HDFC Ergo', medicalHistory: 'Migraines', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'p6', mrn: 'MRN006', name: 'Ananya Joshi', dob: '1983-12-11', gender: 'female', phone: '9090909090', address: '606 Law College Road, Pune', bloodGroup: 'O+', allergies: ['Shellfish'], insurance: 'Religare', medicalHistory: '', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'p7', mrn: 'MRN007', name: 'Rohan Gupta', dob: '1975-04-22', gender: 'male', phone: '9321654987', address: '707 Hazratganj, Lucknow', bloodGroup: 'B-', allergies: [], insurance: 'Bajaj Allianz', medicalHistory: 'High cholesterol', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'p8', mrn: 'MRN008', name: 'Isha Kapoor', dob: '1999-08-14', gender: 'female', phone: '9811122233', address: '808 Sector 17, Chandigarh', bloodGroup: 'AB+', allergies: [], insurance: 'SBI Health', medicalHistory: '', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'p9', mrn: 'MRN009', name: 'Siddharth Desai', dob: '1981-06-05', gender: 'male', phone: '9009988776', address: '909 C.G. Road, Ahmedabad', bloodGroup: 'A+', allergies: ['Sulfa drugs'], insurance: 'New India Assurance', medicalHistory: 'Arthritis', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'p10', mrn: 'MRN010', name: 'Meera Reddy', dob: '1993-10-28', gender: 'female', phone: '9845098450', address: '1010 Banjara Hills, Hyderabad', bloodGroup: 'O-', allergies: [], insurance: 'Oriental Insurance', medicalHistory: '', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  ];
  setCollection('ehr_patients', patients);

  // Appointments
  const appointments: Appointment[] = [
    { id: 'a1', patientId: 'p1', providerId: 'u2', department: 'Cardiology', dateTime: new Date(Date.now() + 60 * 60 * 1000).toISOString(), status: 'scheduled', reason: 'Routine checkup', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'a2', patientId: 'p2', providerId: 'u2', department: 'Cardiology', dateTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), status: 'checked-in', reason: 'Follow-up', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'a3', patientId: 'p3', providerId: 'u6', department: 'Pediatrics', dateTime: new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString(), status: 'in-progress', reason: 'Fever', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'a4', patientId: 'p4', providerId: 'u7', department: 'Oncology', dateTime: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(), status: 'completed', reason: 'Chemo follow-up', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'a5', patientId: 'p5', providerId: 'u2', department: 'Cardiology', dateTime: new Date(Date.now() + 5 * 60 * 60 * 1000).toISOString(), status: 'scheduled', reason: 'Heart check', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'a6', patientId: 'p6', providerId: 'u6', department: 'Pediatrics', dateTime: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(), status: 'cancelled', reason: 'Vaccination', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'a7', patientId: 'p7', providerId: 'u7', department: 'Oncology', dateTime: new Date(Date.now() + 7 * 60 * 60 * 1000).toISOString(), status: 'scheduled', reason: 'Consultation', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'a8', patientId: 'p8', providerId: 'u2', department: 'Cardiology', dateTime: new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString(), status: 'scheduled', reason: 'ECG', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'a9', patientId: 'p9', providerId: 'u6', department: 'Pediatrics', dateTime: new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString(), status: 'scheduled', reason: 'Checkup', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'a10', patientId: 'p10', providerId: 'u7', department: 'Oncology', dateTime: new Date(Date.now() + 10 * 60 * 60 * 1000).toISOString(), status: 'scheduled', reason: 'Lab review', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  ];
  setCollection('ehr_appointments', appointments);

  // Encounters
  const encounters: Encounter[] = [
    { id: 'e1', patientId: 'p1', appointmentId: 'a1', providerId: 'u2', encounterType: 'Consultation', notes: 'Patient reports chest pain.', diagnoses: ['Angina'], status: 'completed', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'e2', patientId: 'p2', appointmentId: 'a2', providerId: 'u2', encounterType: 'Follow-up', notes: 'Asthma under control.', diagnoses: ['Asthma'], status: 'completed', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'e3', patientId: 'p3', appointmentId: 'a3', providerId: 'u6', encounterType: 'Acute', notes: 'Fever and cough.', diagnoses: ['Flu'], status: 'completed', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'e4', patientId: 'p4', appointmentId: 'a4', providerId: 'u7', encounterType: 'Chemo', notes: 'Chemo session follow-up.', diagnoses: ['Cancer'], status: 'completed', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'e5', patientId: 'p5', appointmentId: 'a5', providerId: 'u2', encounterType: 'Consultation', notes: 'Heart palpitations.', diagnoses: ['Arrhythmia'], status: 'completed', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  ];
  setCollection('ehr_encounters', encounters);

  // Prescriptions
  const prescriptions: Prescription[] = [
    { id: 'pr1', patientId: 'p1', encounterId: 'e1', medicationName: 'Atenolol', dosage: '50mg', frequency: 'Once daily', duration: '30 days', instructions: 'Take with food', status: 'active', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'pr2', patientId: 'p2', encounterId: 'e2', medicationName: 'Albuterol', dosage: '2 puffs', frequency: 'As needed', duration: '30 days', instructions: 'Inhale as needed', status: 'active', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'pr3', patientId: 'p3', encounterId: 'e3', medicationName: 'Oseltamivir', dosage: '75mg', frequency: 'Twice daily', duration: '5 days', instructions: '', status: 'completed', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'pr4', patientId: 'p4', encounterId: 'e4', medicationName: 'Ondansetron', dosage: '8mg', frequency: 'Every 8 hours', duration: '7 days', instructions: '', status: 'completed', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'pr5', patientId: 'p5', encounterId: 'e5', medicationName: 'Metoprolol', dosage: '25mg', frequency: 'Once daily', duration: '30 days', instructions: '', status: 'active', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  ];
  setCollection('ehr_prescriptions', prescriptions);

  // Documents
  const documents: Document[] = [
    { id: 'd1', patientId: 'p1', encounterId: 'e1', type: 'Lab Report', title: 'CBC Results', fileName: 'cbc_john_smith.pdf', uploadedBy: 'u2', uploadedAt: new Date().toISOString() },
    { id: 'd2', patientId: 'p2', encounterId: 'e2', type: 'Imaging', title: 'Chest X-Ray', fileName: 'xray_emily_johnson.pdf', uploadedBy: 'u2', uploadedAt: new Date().toISOString() },
    { id: 'd3', patientId: 'p3', encounterId: 'e3', type: 'Lab Report', title: 'Flu Test', fileName: 'flu_michael_lee.pdf', uploadedBy: 'u6', uploadedAt: new Date().toISOString() },
    { id: 'd4', patientId: 'p4', encounterId: 'e4', type: 'Imaging', title: 'MRI', fileName: 'mri_sophia_martinez.pdf', uploadedBy: 'u7', uploadedAt: new Date().toISOString() },
    { id: 'd5', patientId: 'p5', encounterId: 'e5', type: 'Lab Report', title: 'ECG', fileName: 'ecg_david_kim.pdf', uploadedBy: 'u2', uploadedAt: new Date().toISOString() },
  ];
  setCollection('ehr_documents', documents);

  // Invoices
  const invoices: Invoice[] = [
    { id: 'inv1', patientId: 'p1', encounterId: 'e1', items: [{ description: 'Consultation', amount: 100 }], subtotal: 100, status: 'paid', payer: 'BlueCross', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'inv2', patientId: 'p2', encounterId: 'e2', items: [{ description: 'Follow-up', amount: 80 }], subtotal: 80, status: 'pending', payer: 'Aetna', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'inv3', patientId: 'p3', encounterId: 'e3', items: [{ description: 'Acute Visit', amount: 120 }], subtotal: 120, status: 'overdue', payer: 'Cigna', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'inv4', patientId: 'p4', encounterId: 'e4', items: [{ description: 'Chemo Session', amount: 500 }], subtotal: 500, status: 'paid', payer: 'UnitedHealth', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    { id: 'inv5', patientId: 'p5', encounterId: 'e5', items: [{ description: 'Heart Check', amount: 150 }], subtotal: 150, status: 'pending', payer: 'BlueShield', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  ];
  setCollection('ehr_invoices', invoices);

  // Audit logs
  const auditLogs: AuditLog[] = [
    { id: 'log1', actorId: 'u2', actorRole: 'doctor', module: 'patients', action: 'CREATE', targetType: 'Patient', targetId: 'p1', timestamp: new Date().toISOString(), metadata: { name: 'John Smith' } },
    { id: 'log2', actorId: 'u2', actorRole: 'doctor', module: 'appointments', action: 'CREATE', targetType: 'Appointment', targetId: 'a1', timestamp: new Date().toISOString(), metadata: { patient: 'John Smith' } },
    { id: 'log3', actorId: 'u6', actorRole: 'doctor', module: 'encounters', action: 'CREATE', targetType: 'Encounter', targetId: 'e3', timestamp: new Date().toISOString(), metadata: { patient: 'Michael Lee' } },
    { id: 'log4', actorId: 'u7', actorRole: 'doctor', module: 'prescriptions', action: 'CREATE', targetType: 'Prescription', targetId: 'pr4', timestamp: new Date().toISOString(), metadata: { patient: 'Sophia Martinez' } },
    { id: 'log5', actorId: 'u2', actorRole: 'doctor', module: 'documents', action: 'UPLOAD', targetType: 'Document', targetId: 'd1', timestamp: new Date().toISOString(), metadata: { title: 'CBC Results' } },
    { id: 'log6', actorId: 'u2', actorRole: 'doctor', module: 'billing', action: 'CREATE', targetType: 'Invoice', targetId: 'inv1', timestamp: new Date().toISOString(), metadata: { patient: 'John Smith' } },
  ];
  setCollection('ehr_audit_logs', auditLogs);
  // Settings
  const settings: FacilitySettings = { id: 's1', name: 'Demo Clinic', address: '1 Demo Way', contactEmail: 'info@ehr.com', theme: 'light' };
  setCollection('ehr_settings', [settings]);
  // UI preferences
  setCollection('ehr_ui_preferences', []);
  // Mark seed version
  localStorage.setItem(SEED_KEY, DEMO_VERSION);
  // Notify listeners that demo data is seeded
  window.dispatchEvent(new Event('ehr-demo-seeded'));
}
