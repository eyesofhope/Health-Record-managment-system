import React, { useEffect } from 'react';
import { initDemoData } from './lib/demoSeed';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './layouts/Sidebar';
import Topbar from './layouts/Topbar';

import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import Appointments from './pages/Appointments';

import Encounters from './pages/Encounters';

import Prescriptions from './pages/Prescriptions';

import Documents from './pages/Documents';

import BillingPage from './pages/Billing';
import AuditLogsPage from './pages/AuditLogs';

const App: React.FC = () => {
  useEffect(() => {
    initDemoData();
  }, []);
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <div className="flex h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Topbar />
          {/* Global notification area */}
          {/* Removed demo environment notification */}
          <main className="flex-1 overflow-auto p-4 bg-gray-50">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/patients" element={<Patients />} />
              <Route path="/appointments" element={<Appointments />} />
              <Route path="/encounters" element={<Encounters />} />
              <Route path="/prescriptions" element={<Prescriptions />} />
              <Route path="/documents" element={<Documents />} />
              <Route path="/billing" element={<BillingPage />} />
              <Route path="/audit-logs" element={<AuditLogsPage />} />
              {/* Add more routes as needed */}
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
};

export default App;
