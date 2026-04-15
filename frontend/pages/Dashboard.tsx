

import React, { useEffect, useState } from 'react';
import { getCollection } from '../lib/storage';
import DonutChart from '../components/DonutChart';
import BarChart from '../components/BarChart';

const metricIcons = {
  patients: (
    <svg className="w-7 h-7 text-navy" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="7" r="4"/><path d="M5.5 21a7.5 7.5 0 0 1 13 0"/></svg>
  ),
  appointments: (
    <svg className="w-7 h-7 text-clinical" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="4"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
  ),
  reports: (
    <svg className="w-7 h-7 text-warning" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 9h6M9 13h6M9 17h6"/></svg>
  ),
  prescriptions: (
    <svg className="w-7 h-7 text-success" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h8"/></svg>
  ),
  invoices: (
    <svg className="w-7 h-7 text-critical" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h8"/></svg>
  ),
};

const StatCard = ({ label, value, icon, trend, color }: { label: string; value: number | string; icon: React.ReactNode; trend?: string; color: string }) => (
  <div className="card flex flex-row items-center gap-4 border-l-8" style={{ borderColor: color }}>
    <div className="bg-background rounded-xl p-3 flex items-center justify-center shadow" style={{ minWidth: 48 }}>
      {icon}
    </div>
    <div className="flex-1">
      <div className="text-2xl font-bold text-slate-900">{value}</div>
      <div className="text-sm font-medium text-slate-500 flex items-center gap-2">
        {label}
        {trend && <span className="ml-2 text-success font-semibold">{trend}</span>}
      </div>
    </div>
  </div>
);


const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({
    patients: 0,
    appointmentsToday: 0,
    pendingReports: 0,
    activePrescriptions: 0,
    unpaidInvoices: 0,
  });
  const [donutData, setDonutData] = useState([]);
  const [barData, setBarData] = useState([]);
  const [activity, setActivity] = useState([]);

  useEffect(() => {
    // Always return arrays from getCollection
    const patients = getCollection('ehr_patients') || [];
    const appointments = getCollection('ehr_appointments') || [];
    const prescriptions = getCollection('ehr_prescriptions') || [];
    const invoices = getCollection('ehr_invoices') || [];
    const auditLogs = getCollection('ehr_audit_logs') || [];

    setStats({
      patients: patients.length,
      appointmentsToday: appointments.filter((a:any) => {
        const today = new Date().toISOString().slice(0,10);
        return a.dateTime && a.dateTime.slice(0,10) === today;
      }).length,
      pendingReports: auditLogs.filter((l:any) => l.module === 'documents' && l.action === 'upload').length,
      activePrescriptions: prescriptions.filter((p:any) => p.status === 'active').length,
      unpaidInvoices: invoices.filter((i:any) => i.status === 'unpaid').length,
    });

    // Donut chart: Appointments by department
    const deptMap: Record<string, number> = {};
    appointments.forEach((a:any) => {
      if (a.department) deptMap[a.department] = (deptMap[a.department] || 0) + 1;
    });
    setDonutData(Object.entries(deptMap).map(([label, value], i) => ({
      label,
      value,
      color: ['#2563EB','#10B981','#F59E0B','#64748B','#E11D48'][i%5],
    })));

    // Bar chart: Patient intake per day (last 7 days)
    const dayMap: Record<string, number> = {};
    patients.forEach((p:any) => {
      if (p.dob) {
        const d = new Date(p.dob).toLocaleDateString('en-US',{weekday:'short'});
        dayMap[d] = (dayMap[d]||0)+1;
      }
    });
    setBarData(Object.entries(dayMap).map(([label, value], i) => ({
      label,
      value,
      color: '#2563EB',
    })));

    // Activity: last 5 audit logs
    setActivity(auditLogs.slice(-5).reverse().map((l:any) => ({
      time: new Date(l.timestamp).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}),
      desc: `${l.action.charAt(0).toUpperCase()+l.action.slice(1)} ${l.targetType} ${l.targetId}`
    })));
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-slate-900">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard label="Total Patients" value={stats.patients} icon={metricIcons.patients} color="#2563EB" trend="+5%" />
        <StatCard label="Today's Appointments" value={stats.appointmentsToday} icon={metricIcons.appointments} color="#10B981" trend="+2" />
        <StatCard label="Pending Reports" value={stats.pendingReports} icon={metricIcons.reports} color="#F59E0B" />
        <StatCard label="Active Prescriptions" value={stats.activePrescriptions} icon={metricIcons.prescriptions} color="#10B981" />
        <StatCard label="Unpaid Invoices" value={stats.unpaidInvoices} icon={metricIcons.invoices} color="#E11D48" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="card">
          <h2 className="text-lg font-semibold mb-4 text-slate-900">Appointments by Department</h2>
          <DonutChart data={donutData} />
          <div className="flex flex-wrap gap-3 mt-4">
            {donutData.map((d, i) => (
              <span key={i} className="pill" style={{ background: d.color, color: '#fff' }}>{d.label}</span>
            ))}
          </div>
        </div>
        <div className="card">
          <h2 className="text-lg font-semibold mb-4 text-slate-900">Patient Intake over the Week</h2>
          <BarChart data={barData} />
        </div>
      </div>
      <div className="card">
        <h2 className="text-lg font-semibold mb-4 text-slate-900">Recent Activity</h2>
        <ol className="relative border-l-2 border-clinical pl-6">
          {activity.map((a, i) => (
            <li key={i} className="mb-6">
              <div className="absolute -left-3.5 w-6 h-6 bg-clinical rounded-full flex items-center justify-center shadow">
                <span className="w-2 h-2 bg-white rounded-full block"></span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-slate-500">{a.time}</span>
                <span className="text-slate-900 font-medium">{a.desc}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default Dashboard;
