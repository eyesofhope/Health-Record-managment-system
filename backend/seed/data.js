"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.auditLogs = exports.invoices = exports.documents = exports.prescriptions = exports.observations = exports.encounters = exports.appointments = exports.patients = exports.users = void 0;
exports.users = [
    { id: 'u1', name: 'Alice Admin', role: 'admin', department: 'Admin', email: 'alice@ehr.com' },
    { id: 'u2', name: 'Dr. Bob', role: 'doctor', department: 'Cardiology', email: 'bob@ehr.com' },
    { id: 'u3', name: 'Nina Nurse', role: 'nurse', department: 'General', email: 'nina@ehr.com' },
    { id: 'u4', name: 'Rita Reception', role: 'receptionist', department: 'Front Desk', email: 'rita@ehr.com' },
    { id: 'u5', name: 'Paul Patient', role: 'patient', department: '', email: 'paul@ehr.com' },
];
exports.patients = [
    { id: 'p1', mrn: 'MRN001', name: 'Paul Patient', dob: '1980-01-01', gender: 'male', phone: '1234567890', address: '123 Main St', bloodGroup: 'A+', allergies: ['Penicillin'], insurance: 'HealthCo' },
    { id: 'p2', mrn: 'MRN002', name: 'Jane Doe', dob: '1990-05-15', gender: 'female', phone: '9876543210', address: '456 Elm St', bloodGroup: 'B-', allergies: [], insurance: 'MediCare' },
];
exports.appointments = [
    { id: 'a1', patientId: 'p1', providerId: 'u2', department: 'Cardiology', dateTime: '2026-04-15T09:00:00Z', status: 'scheduled', reason: 'Routine checkup' },
    { id: 'a2', patientId: 'p2', providerId: 'u2', department: 'Cardiology', dateTime: '2026-04-15T10:00:00Z', status: 'checked-in', reason: 'Follow-up' },
];
exports.encounters = [
    { id: 'e1', patientId: 'p1', appointmentId: 'a1', providerId: 'u2', encounterType: 'Consultation', notes: 'Patient in good health.', diagnoses: ['Hypertension'], status: 'closed' },
];
exports.observations = [
    { id: 'o1', encounterId: 'e1', patientId: 'p1', type: 'Blood Pressure', value: '120/80', unit: 'mmHg', recordedBy: 'u3', recordedAt: '2026-04-15T09:10:00Z' },
];
exports.prescriptions = [
    { id: 'pr1', patientId: 'p1', encounterId: 'e1', medicationName: 'Amlodipine', dosage: '5mg', frequency: 'Once daily', duration: '30 days', instructions: 'Take in the morning', status: 'active' },
];
exports.documents = [
    { id: 'd1', patientId: 'p1', encounterId: 'e1', type: 'Lab Report', title: 'Blood Test', fileName: 'blood_test.pdf', uploadedBy: 'u3', uploadedAt: '2026-04-15T09:20:00Z' },
];
exports.invoices = [
    { id: 'inv1', patientId: 'p1', encounterId: 'e1', items: [{ description: 'Consultation', amount: 100 }], subtotal: 100, status: 'unpaid', payer: 'Paul Patient' },
];
exports.auditLogs = [
    { id: 'al1', actorId: 'u2', actorRole: 'doctor', module: 'patients', action: 'view', targetType: 'Patient', targetId: 'p1', timestamp: '2026-04-15T09:00:00Z', metadata: { field: 'demographics' } },
];
