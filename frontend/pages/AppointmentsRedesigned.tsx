import React, { useEffect, useState } from 'react';
import { getCollection, insertRecord, updateRecord, deleteRecord } from '../lib/storage';

import { Appointment } from '../types/models';

const AppointmentForm: React.FC<{
  appointment?: Appointment;
  onSave: (a: Partial<Appointment>) => void;
  onCancel: () => void;
}> = ({ appointment, onSave, onCancel }) => {
  const [form, setForm] = useState<Partial<Appointment>>(appointment || {});
  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-2xl border border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <svg className="w-6 h-6 text-clinical" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4"/></svg>
            {appointment ? 'Edit' : 'Add'} Appointment
          </h2>
          <span className="text-xs bg-navy text-white px-3 py-1 rounded-pill font-semibold flex items-center gap-1">Step 1 of 2</span>
        </div>
        <div className="mb-6">
          <div className="font-semibold text-slate-700 mb-2">Appointment Details</div>
          <div className="grid grid-cols-2 gap-4">
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="Patient ID" value={form.patientId||''} onChange={e=>setForm(f=>({...f,patientId:e.target.value}))} />
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="Provider ID" value={form.providerId||''} onChange={e=>setForm(f=>({...f,providerId:e.target.value}))} />
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="Department" value={form.department||''} onChange={e=>setForm(f=>({...f,department:e.target.value}))} />
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" type="datetime-local" placeholder="Date/Time" value={form.dateTime||''} onChange={e=>setForm(f=>({...f,dateTime:e.target.value}))} />
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="Status" value={form.status||''} onChange={e=>setForm(f=>({...f,status:e.target.value}))} />
          </div>
          <textarea className="bg-gray-100 border border-border rounded-lg px-3 py-2 mt-2 focus:border-clinical focus:bg-white transition w-full" placeholder="Reason" value={form.reason||''} onChange={e=>setForm(f=>({...f,reason:e.target.value}))} />
        </div>
        <div className="flex gap-2 mt-4 justify-end">
          <button className="px-4 py-2 bg-gray-200 rounded-lg font-semibold" onClick={onCancel}>Cancel</button>
          <button className="px-4 py-2 bg-clinical text-white rounded-lg font-semibold flex items-center gap-2 shadow" onClick={()=>onSave(form)}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4"/></svg>
            Securely Save Record
          </button>
        </div>
      </div>
    </div>
  );
};

const AppointmentsRedesigned: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [searchChips, setSearchChips] = useState<{ type: string; value: string }[]>([]);
  const [searchInput, setSearchInput] = useState('');
  const [selected, setSelected] = useState<Appointment|null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editAppointment, setEditAppointment] = useState<Appointment|null>(null);

  useEffect(() => {
    setLoading(true);
    setAppointments(getCollection<Appointment>('ehr_appointments'));
    setLoading(false);
    const handler = () => setAppointments(getCollection<Appointment>('ehr_appointments'));
    window.addEventListener('ehr-demo-seeded', handler);
    return () => window.removeEventListener('ehr-demo-seeded', handler);
  }, []);

  // (removed duplicate getCountdown)
  // Timer state for live countdowns
  // (removed duplicate now/setNow declaration)
  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  // Helper to refresh appointments from storage
  const refreshAppointments = () => {
    setAppointments(getCollection<Appointment>('ehr_appointments'));
  };

  // Advanced search: filter by chips (Patient, Provider, Department, Status)
  const filtered = Array.isArray(appointments)
    ? appointments.filter(a => {
        return searchChips.every(chip => {
          if (chip.type === 'Patient') return a.patientId.toLowerCase().includes(chip.value.toLowerCase());
          if (chip.type === 'Provider') return a.providerId.toLowerCase().includes(chip.value.toLowerCase());
          if (chip.type === 'Department') return a.department.toLowerCase().includes(chip.value.toLowerCase());
          if (chip.type === 'Status') return a.status.toLowerCase().includes(chip.value.toLowerCase());
          return true;
        });
      })
    : [];

  const handleSave = (data: Partial<Appointment>) => {
    if (editAppointment) {
      updateRecord<Appointment>('ehr_appointments', editAppointment.id, data);
    } else {
      insertRecord<Appointment>('ehr_appointments', data as Omit<Appointment, 'id' | 'createdAt' | 'updatedAt'>);
    }
    setShowForm(false);
    setEditAppointment(null);
    refreshAppointments();
  };

  const handleDelete = (id: string) => {
    deleteRecord<Appointment>('ehr_appointments', id);
    setSelected(null);
    refreshAppointments();
  };

  // Countdown helper
  function getCountdown(dateTime: string) {
    const diff = new Date(dateTime).getTime() - Date.now();
    if (diff <= 0) return 'Session ended';
    const mins = Math.floor(diff / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    return `${mins}m ${secs}s`;
  }

  // Timer state for live countdowns
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* Left: Appointment List & Search */}
      <div className="flex-1 p-8 overflow-y-auto bg-background">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-slate-900">Appointments</h1>
          <button className="bg-clinical text-white px-5 py-2 rounded-lg font-semibold shadow flex items-center gap-2" onClick={()=>{setShowForm(true);setEditAppointment(null);}}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4"/></svg>
            Add Appointment
          </button>
        </div>
        {/* Advanced Search with Chips */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2 mb-2">
            {searchChips.map((chip, i) => (
              <span key={i} className="pill bg-navy text-white flex items-center gap-1">
                {chip.type}: {chip.value}
                <button className="ml-1 text-xs" onClick={()=>setSearchChips(chips=>chips.filter((_,j)=>j!==i))}>&times;</button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <select className="border rounded-l px-2 py-1 bg-gray-50" value={searchInput.split(':')[0]||'Patient'} onChange={e=>setSearchInput(e.target.value+':'+(searchInput.split(':')[1]||''))}>
              <option>Patient</option>
              <option>Provider</option>
              <option>Department</option>
              <option>Status</option>
            </select>
            <input
              className="border rounded-r px-2 py-1 flex-1 bg-gray-50"
              placeholder="Type to search..."
              value={searchInput.split(':')[1]||''}
              onChange={e=>setSearchInput((searchInput.split(':')[0]||'Patient')+':'+e.target.value)}
              onKeyDown={e=>{
                if(e.key==='Enter' && searchInput.split(':')[1]){
                  setSearchChips(chips=>[...chips,{type:searchInput.split(':')[0],value:searchInput.split(':')[1]}]);
                  setSearchInput('');
                }
              }}
            />
            <button className="bg-clinical text-white px-3 rounded" onClick={()=>{
              if(searchInput.split(':')[1]){
                setSearchChips(chips=>[...chips,{type:searchInput.split(':')[0],value:searchInput.split(':')[1]}]);
                setSearchInput('');
              }
            }}>Add</button>
          </div>
        </div>
        {loading && <div>Loading...</div>}
        {error && <div className="text-red-500">{error}</div>}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map(app => (
            <div key={app.id} className={`card cursor-pointer flex flex-col gap-2 border-2 transition-all duration-150 ${selected?.id===app.id?'border-clinical shadow-lg':'border-border hover:border-clinical'}`} onClick={()=>setSelected(app)}>
              <div className="flex items-center gap-3 mb-1">
                <div className="w-12 h-12 rounded-full bg-navy flex items-center justify-center text-white font-bold text-xl shadow">{app.patientId[0]}</div>
                <div>
                  <div className="font-bold text-lg text-slate-900">{app.patientId}</div>
                  <div className="text-xs text-slate-500">Provider: {app.providerId}</div>
                </div>
                <span className="pill ml-auto bg-neutral text-white">{app.department}</span>
              </div>
              <div className="flex flex-wrap gap-2 text-xs text-slate-500">
                <span className={`pill ${app.status==='Scheduled'?'bg-success':app.status==='Completed'?'bg-clinical':app.status==='Cancelled'?'bg-critical':'bg-warning'} text-white`}>{app.status}</span>
                {app.reason && <span className="pill bg-warning text-white">{app.reason}</span>}
              </div>
              <div className="text-sm text-slate-500">
                {new Date(app.dateTime).toLocaleString()}<br/>
                <span className="font-mono text-xs text-navy">{getCountdown(app.dateTime)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Right: Slide-out Appointment Details */}
      <div className={`transition-all duration-300 bg-white border-l border-border shadow-lg w-full max-w-md h-full fixed right-0 top-0 z-40 ${selected ? 'translate-x-0' : 'translate-x-full'}`} style={{minWidth:360}}>
        {selected && (
          <div className="p-6 flex flex-col h-full">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-navy flex items-center justify-center text-white font-bold text-2xl shadow">{selected.patientId[0]}</div>
              <div>
                <div className="font-bold text-xl text-slate-900">{selected.patientId}</div>
                <div className="text-xs text-slate-500">Provider: {selected.providerId}</div>
              </div>
              <button className="ml-auto text-slate-400 hover:text-slate-900" onClick={()=>setSelected(null)}>&times;</button>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div><b>Department:</b> {selected.department}</div>
              <div><b>Date/Time:</b> {new Date(selected.dateTime).toLocaleString()}</div>
              <div><b>Status:</b> <span className={`pill ${selected.status==='Scheduled'?'bg-success':selected.status==='Completed'?'bg-clinical':selected.status==='Cancelled'?'bg-critical':'bg-warning'} text-white`}>{selected.status}</span></div>
            </div>
            <div className="mb-2"><b>Reason:</b> {selected.reason||'None'}</div>
            <div className="flex gap-2 mt-auto">
              <button className="bg-clinical text-white px-4 py-2 rounded font-semibold" onClick={()=>{setEditAppointment(selected);setShowForm(true);}}>Edit</button>
              <button className="bg-critical text-white px-4 py-2 rounded font-semibold" onClick={()=>handleDelete(selected.id)}>Delete</button>
            </div>
          </div>
        )}
      </div>
      {/* Modal Form */}
      {showForm && (
        <AppointmentForm appointment={editAppointment||undefined} onSave={handleSave} onCancel={()=>{setShowForm(false);setEditAppointment(null);}} />
      )}
    </div>
  );
};

export default AppointmentsRedesigned;
