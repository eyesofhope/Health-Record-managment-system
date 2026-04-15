import React, { useEffect, useState } from 'react';
import { useRole } from '../lib/RoleContext';



const Topbar: React.FC = () => {
  const { role, setRole } = useRole();
  return (
    <header className="h-16 bg-white border-b border-border flex items-center px-8 justify-between shadow-sm z-10">
      {/* Global Search Bar */}
      <div className="flex-1 flex justify-center">
        <div className="relative w-full max-w-lg">
          <input
            type="text"
            placeholder="Search patients, MRN, or records..."
            className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-100 border border-border focus:outline-none focus:ring-2 focus:ring-clinical text-slate-900 placeholder-slate-400 font-medium shadow-sm"
          />
          <span className="absolute left-3 top-2.5 text-slate-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
          </span>
        </div>
      </div>
      {/* Right: Profile & Session */}
      <div className="flex items-center gap-6 ml-8">
        {/* Session Timeout - Live Countdown */}
        <SessionTimeout initialMinutes={14} initialSeconds={59} />
        {/* Profile Dropdown */}
        <div className="relative">
          <select
            value={role}
            onChange={e => setRole(e.target.value as any)}
            className="border-none bg-gray-100 rounded-lg px-3 py-1 text-slate-900 font-medium focus:outline-none shadow"
          >
            <option value="admin">Admin</option>
            <option value="doctor">Doctor</option>
            <option value="nurse">Nurse</option>
            <option value="receptionist">Receptionist</option>
            <option value="patient">Patient</option>
          </select>
        </div>
      </div>
    </header>
  );
};

// SessionTimeout component
const SessionTimeout: React.FC<{ initialMinutes: number; initialSeconds: number }> = ({ initialMinutes, initialSeconds }) => {
  const [time, setTime] = useState(initialMinutes * 60 + initialSeconds);
  useEffect(() => {
    if (time <= 0) return;
    const interval = setInterval(() => setTime(t => t > 0 ? t - 1 : 0), 1000);
    return () => clearInterval(interval);
  }, [time]);
  const mins = Math.floor(time / 60);
  const secs = time % 60;
  return (
    <div className="flex items-center gap-1 bg-navy text-white px-3 py-1 rounded-pill font-semibold text-sm shadow">
      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
      Session Timeout: <span className="ml-1">{mins.toString().padStart(2, '0')}:{secs.toString().padStart(2, '0')}</span>
    </div>
  );
};

export default Topbar;
