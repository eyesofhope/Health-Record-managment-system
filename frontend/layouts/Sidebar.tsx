import React from 'react';
import { useRole } from '../lib/RoleContext';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { path: '/dashboard', label: 'Dashboard' },
  { path: '/patients', label: 'Patients' },
  { path: '/appointments', label: 'Appointments' },
  { path: '/encounters', label: 'Encounters' },
  { path: '/prescriptions', label: 'Prescriptions' },
  { path: '/documents', label: 'Documents' },
  { path: '/billing', label: 'Billing' },
  { path: '/audit-logs', label: 'Audit Logs' },
  // Add more nav items as needed
];

const Sidebar: React.FC = () => {
  const location = useLocation();
  const { role } = useRole();

  // Example: restrict nav items for patient role
  const filteredNav = navItems.filter(item => {
    if (role === 'patient') {
      return ['/dashboard', '/documents'].includes(item.path);
    }
    if (role === 'receptionist') {
      return item.path !== '/audit-logs' && item.path !== '/encounters' && item.path !== '/prescriptions';
    }
    if (role === 'nurse') {
      return item.path !== '/billing' && item.path !== '/audit-logs';
    }
    // Admin and doctor see all
    return true;
  });

    return (
      <aside className="w-64 h-full flex flex-col shadow-lg bg-navy text-white rounded-tr-2xl rounded-br-2xl">
        <div className="h-16 flex items-center justify-center font-bold text-2xl border-b border-navy-light tracking-wide bg-navy">Cloud EHR</div>
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {filteredNav.map(item => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`block px-4 py-2 rounded-lg transition-colors duration-150 font-medium text-slate-100 hover:bg-navy-light hover:text-clinical flex items-center ${location.pathname === item.path ? 'border-l-4 border-clinical bg-navy-light text-clinical font-semibold shadow' : ''}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="p-4 border-t border-navy-light flex flex-col gap-2">
          <div className="flex items-center gap-2 justify-center">
            <span className="inline-flex items-center px-2 py-0.5 bg-success text-white text-xs font-semibold rounded-pill shadow-sm">
              <svg className="w-4 h-4 mr-1 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 11c0-1.657 1.343-3 3-3s3 1.343 3 3-1.343 3-3 3-3-1.343-3-3zm0 0V7m0 4v4m0 0c0 1.657-1.343 3-3 3s-3-1.343-3-3 1.343-3 3-3 3 1.343 3 3z"/></svg>
              Secure Connection
            </span>
          </div>
          <div className="text-xs text-slate-400 text-center">© {new Date().getFullYear()} Cloud EHR</div>
        </div>
      </aside>
    );
};

export default Sidebar;
