import React, { useEffect, useState } from 'react';
import { getCollection } from '../lib/storage';

import { AuditLog } from '../types/models';

const AuditLogsRedesigned: React.FC = () => {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<AuditLog|null>(null);
  const [filter, setFilter] = useState({ actor: '', module: '', action: '' });

  useEffect(() => {
    setLoading(true);
    setLogs(getCollection<AuditLog>('ehr_audit_logs'));
    setLoading(false);
    const interval = setInterval(() => {
      setLogs(getCollection<AuditLog>('ehr_audit_logs'));
    }, 2000);
    const handler = () => setLogs(getCollection<AuditLog>('ehr_audit_logs'));
    window.addEventListener('ehr-demo-seeded', handler);
    return () => {
      clearInterval(interval);
      window.removeEventListener('ehr-demo-seeded', handler);
    };
  }, []);

  const filtered = Array.isArray(logs)
    ? logs.filter(log =>
        (filter.actor ? log.actorId.toLowerCase().includes(filter.actor.toLowerCase()) : true) &&
        (filter.module ? log.module.toLowerCase().includes(filter.module.toLowerCase()) : true) &&
        (filter.action ? log.action.toLowerCase().includes(filter.action.toLowerCase()) : true) &&
        (search ? (
          log.actorId.toLowerCase().includes(search.toLowerCase()) ||
          log.module.toLowerCase().includes(search.toLowerCase()) ||
          log.action.toLowerCase().includes(search.toLowerCase()) ||
          log.targetType.toLowerCase().includes(search.toLowerCase()) ||
          log.targetId.toLowerCase().includes(search.toLowerCase())
        ) : true)
      )
    : [];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <h1 className="text-3xl font-bold text-navy flex items-center gap-2">Audit Logs
          <span className="ml-2 px-3 py-1 bg-success text-white rounded-pill text-xs font-semibold flex items-center gap-1">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4"/></svg>
            System Encrypted
          </span>
        </h1>
      </div>
      <div className="flex gap-2 mb-4">
        <input className="border border-border rounded-lg px-3 py-2 bg-gray-50" placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)} />
        <input className="border border-border rounded-lg px-3 py-2 bg-gray-50" placeholder="Filter by Actor" value={filter.actor} onChange={e=>setFilter(f=>({...f,actor:e.target.value}))} />
        <input className="border border-border rounded-lg px-3 py-2 bg-gray-50" placeholder="Filter by Module" value={filter.module} onChange={e=>setFilter(f=>({...f,module:e.target.value}))} />
        <input className="border border-border rounded-lg px-3 py-2 bg-gray-50" placeholder="Filter by Action" value={filter.action} onChange={e=>setFilter(f=>({...f,action:e.target.value}))} />
      </div>
      {loading && <div>Loading...</div>}
      {error && <div className="text-red-500">{error}</div>}
      <div className="bg-white rounded-2xl shadow-lg border border-border overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-background">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-slate-700">Timestamp</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-700">Actor</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-700">Role</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-700">Module</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-700">Action</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-700">Target</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-700">Details</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(log => (
              <tr key={log.id} className={`transition-all duration-150 ${selected?.id===log.id?'bg-blue-50 border-l-4 border-clinical':''}`}> 
                <td className="px-4 py-2 font-mono text-xs text-slate-900 cursor-pointer" onClick={()=>setSelected(log)}>{new Date(log.timestamp).toLocaleString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' })}</td>
                <td className="px-4 py-2 font-mono text-xs text-navy cursor-pointer" onClick={()=>setSelected(log)}>{log.actorId}</td>
                <td className="px-4 py-2 text-xs text-slate-700 cursor-pointer" onClick={()=>setSelected(log)}>{log.actorRole}</td>
                <td className="px-4 py-2 text-xs text-slate-700 cursor-pointer" onClick={()=>setSelected(log)}>{log.module}</td>
                <td className="px-4 py-2 text-xs cursor-pointer" onClick={()=>setSelected(log)}>
                  <span className={`pill font-mono ${log.action==='DELETE'?'bg-critical text-white':log.action==='UPDATE'?'bg-warning text-white':'bg-success text-white'}`}>{log.action}</span>
                </td>
                <td className="px-4 py-2 font-mono text-xs text-slate-700 cursor-pointer" onClick={()=>setSelected(log)}>{log.targetType} <span className="text-neutral">{log.targetId}</span></td>
                <td className="px-4 py-2 text-xs cursor-pointer" onClick={()=>setSelected(log)}>{log.metadata ? <span className="pill bg-navy text-white">View</span> : ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selected && (
        <div className="mt-8 card border-2 border-navy bg-background max-w-2xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <span className="pill bg-navy text-white font-mono">Action ID: {selected.id}</span>
            <span className="pill bg-success text-white font-mono">{selected.actorRole}</span>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-2">
            <div><b>Timestamp:</b> <span className="font-mono text-xs">{new Date(selected.timestamp).toLocaleString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span></div>
            <div><b>Actor:</b> <span className="font-mono text-xs">{selected.actorId}</span></div>
            <div><b>Module:</b> {selected.module}</div>
            <div><b>Action:</b> <span className={`pill font-mono ${selected.action==='DELETE'?'bg-critical text-white':selected.action==='UPDATE'?'bg-warning text-white':'bg-success text-white'}`}>{selected.action}</span></div>
            <div><b>Target:</b> <span className="font-mono text-xs">{selected.targetType} {selected.targetId}</span></div>
          </div>
          <div className="mb-2"><b>Metadata:</b> <pre className="bg-gray-100 p-2 rounded overflow-x-auto font-mono text-xs">{JSON.stringify(selected.metadata, null, 2)}</pre></div>
          <button className="mt-2 px-4 py-2 bg-navy text-white rounded-pill font-semibold shadow" onClick={()=>setSelected(null)}>Close</button>
        </div>
      )}
    </div>
  );
};

export default AuditLogsRedesigned;
