// Central localStorage CRUD and helpers for EHR demo
import { uuidv4 } from './uuid';

export type StorageKey =
  | 'ehr_users'
  | 'ehr_patients'
  | 'ehr_appointments'
  | 'ehr_encounters'
  | 'ehr_observations'
  | 'ehr_prescriptions'
  | 'ehr_documents'
  | 'ehr_invoices'
  | 'ehr_audit_logs'
  | 'ehr_settings'
  | 'ehr_ui_preferences';

export function getCollection<T>(key: StorageKey): T[] {
  const raw = localStorage.getItem(key);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as T[];
  } catch {
    return [];
  }
}

export function setCollection<T>(key: StorageKey, data: T[]): void {
  localStorage.setItem(key, JSON.stringify(data));
}

export function insertRecord<T extends { id: string; createdAt: string; updatedAt: string }>(key: StorageKey, record: Omit<T, 'id' | 'createdAt' | 'updatedAt'>): T {
  const now = new Date().toISOString();
  const newRecord = { ...record, id: uuidv4(), createdAt: now, updatedAt: now } as T;
  const data = getCollection<T>(key);
  data.push(newRecord);
  setCollection(key, data);
  return newRecord;
}

export function updateRecord<T extends { id: string; updatedAt: string }>(key: StorageKey, id: string, updates: Partial<T>): T | null {
  const data = getCollection<T>(key);
  const idx = data.findIndex(r => r.id === id);
  if (idx === -1) return null;
  data[idx] = { ...data[idx], ...updates, updatedAt: new Date().toISOString() };
  setCollection(key, data);
  return data[idx];
}

export function deleteRecord<T extends { id: string }>(key: StorageKey, id: string): boolean {
  const data = getCollection<T>(key);
  const newData = data.filter(r => r.id !== id);
  setCollection(key, newData);
  return data.length !== newData.length;
}

export function appendAuditLog(event: any) {
  const logs = getCollection<any>('ehr_audit_logs');
  logs.push({ ...event, id: uuidv4(), timestamp: new Date().toISOString() });
  setCollection('ehr_audit_logs', logs);
}

export function resetAllDemoData() {
  [
    'ehr_users',
    'ehr_patients',
    'ehr_appointments',
    'ehr_encounters',
    'ehr_observations',
    'ehr_prescriptions',
    'ehr_documents',
    'ehr_invoices',
    'ehr_audit_logs',
    'ehr_settings',
    'ehr_ui_preferences',
  ].forEach(key => localStorage.removeItem(key));
}

export function exportDemoData(): string {
  const data: Record<string, any> = {};
  [
    'ehr_users',
    'ehr_patients',
    'ehr_appointments',
    'ehr_encounters',
    'ehr_observations',
    'ehr_prescriptions',
    'ehr_documents',
    'ehr_invoices',
    'ehr_audit_logs',
    'ehr_settings',
    'ehr_ui_preferences',
  ].forEach(key => {
    data[key] = getCollection<any>(key as StorageKey);
  });
  return JSON.stringify(data, null, 2);
}

export function importDemoData(json: string) {
  try {
    const data = JSON.parse(json);
    Object.entries(data).forEach(([key, value]) => {
      setCollection(key as StorageKey, value);
    });
  } catch {}
}
