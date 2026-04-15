import React, { useEffect, useState } from 'react';
import { getCollection, insertRecord, updateRecord, deleteRecord } from '../lib/storage';

import { Encounter } from '../types/models';

const EncounterForm: React.FC<{
  encounter?: Encounter;
  onSave: (e: Partial<Encounter>) => void;
  onCancel: () => void;
}> = ({ encounter, onSave, onCancel }) => {
  const [form, setForm] = useState<Partial<Encounter>>(encounter || {});
  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-2xl border border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <svg className="w-6 h-6 text-clinical" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4"/></svg>
            {encounter ? 'Edit' : 'Add'} Encounter
          </h2>
          <span className="text-xs bg-navy text-white px-3 py-1 rounded-pill font-semibold flex items-center gap-1">Step 1 of 2</span>
        </div>
        <div className="mb-6">
          <div className="font-semibold text-slate-700 mb-2">Encounter Details</div>
          <div className="grid grid-cols-2 gap-4">
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="Patient ID" value={form.patientId||''} onChange={e=>setForm(f=>({...f,patientId:e.target.value}))} />
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="Appointment ID" value={form.appointmentId||''} onChange={e=>setForm(f=>({...f,appointmentId:e.target.value}))} />
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="Provider ID" value={form.providerId||''} onChange={e=>setForm(f=>({...f,providerId:e.target.value}))} />
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="Type" value={form.encounterType||''} onChange={e=>setForm(f=>({...f,encounterType:e.target.value}))} />
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="Status" value={form.status||''} onChange={e=>setForm(f=>({...f,status:e.target.value}))} />
          </div>
          <textarea className="bg-gray-100 border border-border rounded-lg px-3 py-2 mt-2 focus:border-clinical focus:bg-white transition w-full" placeholder="Diagnoses (comma separated)" value={form.diagnoses?.join(',')||''} onChange={e=>setForm(f=>({...f,diagnoses:e.target.value.split(',').map(d=>d.trim())}))} />
          <textarea className="bg-gray-100 border border-border rounded-lg px-3 py-2 mt-2 focus:border-clinical focus:bg-white transition w-full" placeholder="Notes" value={form.notes||''} onChange={e=>setForm(f=>({...f,notes:e.target.value}))} />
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

const EncountersRedesigned: React.FC = () => {
  const [encounters, setEncounters] = useState<Encounter[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [searchChips, setSearchChips] = useState<{ type: string; value: string }[]>([]);
  const [searchInput, setSearchInput] = useState('');
  const [selected, setSelected] = useState<Encounter|null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editEncounter, setEditEncounter] = useState<Encounter|null>(null);

  useEffect(() => {
    setLoading(true);
    setEncounters(getCollection<Encounter>('ehr_encounters'));
    setLoading(false);
    const handler = () => setEncounters(getCollection<Encounter>('ehr_encounters'));
    window.addEventListener('ehr-demo-seeded', handler);
    return () => window.removeEventListener('ehr-demo-seeded', handler);
  }, []);

  // Helper to refresh encounters from storage
  const refreshEncounters = () => {
    setEncounters(getCollection<Encounter>('ehr_encounters'));
  };

  // Advanced search: filter by chips (Patient, Provider, Type, Status)
  const filtered = Array.isArray(encounters)
    ? encounters.filter(e => {
        return searchChips.every(chip => {
          if (chip.type === 'Patient') return e.patientId.toLowerCase().includes(chip.value.toLowerCase());
          if (chip.type === 'Provider') return e.providerId.toLowerCase().includes(chip.value.toLowerCase());
          if (chip.type === 'Type') return e.encounterType.toLowerCase().includes(chip.value.toLowerCase());
          if (chip.type === 'Status') return e.status.toLowerCase().includes(chip.value.toLowerCase());
          return true;
        });
      })
    : [];

  const handleSave = (data: Partial<Encounter>) => {
    if (editEncounter) {
      updateRecord<Encounter>('ehr_encounters', editEncounter.id, data);
    } else {
      insertRecord<Encounter>('ehr_encounters', data as Omit<Encounter, 'id' | 'createdAt' | 'updatedAt'>);
    }
    setShowForm(false);
    setEditEncounter(null);
    refreshEncounters();
  };

  const handleDelete = (id: string) => {
    deleteRecord<Encounter>('ehr_encounters', id);
    setSelected(null);
    refreshEncounters();
  };

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* Left: Encounter List & Search */}
      <div className="flex-1 p-8 overflow-y-auto bg-background">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-slate-900">Encounters</h1>
          <button className="bg-clinical text-white px-5 py-2 rounded-lg font-semibold shadow flex items-center gap-2" onClick={()=>{setShowForm(true);setEditEncounter(null);}}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4"/></svg>
            Add Encounter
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
              <option>Type</option>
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
          {filtered.map(enc => (
            <div key={enc.id} className={`card cursor-pointer flex flex-col gap-2 border-2 transition-all duration-150 ${selected?.id===enc.id?'border-clinical shadow-lg':'border-border hover:border-clinical'}`} onClick={()=>setSelected(enc)}>
              <div className="flex items-center gap-3 mb-1">
                <div className="w-12 h-12 rounded-full bg-navy flex items-center justify-center text-white font-bold text-xl shadow">{enc.patientId[0]}</div>
                <div>
                  <div className="font-bold text-lg text-slate-900">{enc.patientId}</div>
                  <div className="text-xs text-slate-500">Provider: {enc.providerId}</div>
                </div>
                <span className="pill ml-auto bg-neutral text-white">{enc.encounterType}</span>
              </div>
              <div className="flex flex-wrap gap-2 text-xs text-slate-500">
                <span className={`pill ${enc.status==='Open'?'bg-success':enc.status==='Closed'?'bg-clinical':enc.status==='Cancelled'?'bg-critical':'bg-warning'} text-white`}>{enc.status}</span>
                {enc.diagnoses && enc.diagnoses.length>0 && <span className="pill bg-warning text-white">Diagnosed</span>}
              </div>
              <div className="text-sm text-slate-500">{enc.notes?.slice(0,40)||'No notes'}{enc.notes && enc.notes.length>40?'...':''}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Right: Slide-out Encounter Details */}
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
              <div><b>Appointment ID:</b> {selected.appointmentId}</div>
              <div><b>Type:</b> {selected.encounterType}</div>
              <div><b>Status:</b> <span className={`pill ${selected.status==='Open'?'bg-success':selected.status==='Closed'?'bg-clinical':selected.status==='Cancelled'?'bg-critical':'bg-warning'} text-white`}>{selected.status}</span></div>
            </div>
            <div className="mb-2"><b>Diagnoses:</b> {selected.diagnoses?.join(', ')||'None'}</div>
            <div className="mb-2"><b>Notes:</b> {selected.notes||'None'}</div>
            <div className="flex gap-2 mt-auto">
              <button className="bg-clinical text-white px-4 py-2 rounded font-semibold" onClick={()=>{setEditEncounter(selected);setShowForm(true);}}>Edit</button>
              <button className="bg-critical text-white px-4 py-2 rounded font-semibold" onClick={()=>handleDelete(selected.id)}>Delete</button>
            </div>
          </div>
        )}
      </div>
      {/* Modal Form */}
      {showForm && (
        <EncounterForm encounter={editEncounter||undefined} onSave={handleSave} onCancel={()=>{setShowForm(false);setEditEncounter(null);}} />
      )}
    </div>
  );
};

export default EncountersRedesigned;
