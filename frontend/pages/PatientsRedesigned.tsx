import React, { useEffect, useState } from 'react';
import { getCollection, insertRecord, updateRecord, deleteRecord } from '../lib/storage';
import { Patient } from '../types/models';

// ...existing code...

const PatientForm: React.FC<{
  patient?: Patient;
  onSave: (p: Partial<Patient>) => void;
  onCancel: () => void;
}> = ({ patient, onSave, onCancel }) => {
  const [form, setForm] = useState<Partial<Patient>>(patient || {});
  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-2xl border border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <svg className="w-6 h-6 text-clinical" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4"/></svg>
            {patient ? 'Edit' : 'Add'} Patient
          </h2>
          <span className="text-xs bg-navy text-white px-3 py-1 rounded-pill font-semibold flex items-center gap-1">
            Step 1 of 2
          </span>
        </div>
        {/* Demographics Section */}
        <div className="mb-6">
          <div className="font-semibold text-slate-700 mb-2">Demographics</div>
          <div className="grid grid-cols-2 gap-4">
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="MRN" value={form.mrn||''} onChange={e=>setForm(f=>({...f,mrn:e.target.value}))} />
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="Name" value={form.name||''} onChange={e=>setForm(f=>({...f,name:e.target.value}))} />
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="DOB" type="date" value={form.dob||''} onChange={e=>setForm(f=>({...f,dob:e.target.value}))} />
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="Gender" value={form.gender||''} onChange={e=>setForm(f=>({...f,gender:e.target.value}))} />
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="Phone" value={form.phone||''} onChange={e=>setForm(f=>({...f,phone:e.target.value}))} />
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="Blood Group" value={form.bloodGroup||''} onChange={e=>setForm(f=>({...f,bloodGroup:e.target.value}))} />
          </div>
        </div>
        {/* Medical Details Section */}
        <div className="mb-6">
          <div className="font-semibold text-slate-700 mb-2">Medical Details</div>
          <div className="grid grid-cols-2 gap-4">
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="Address" value={form.address||''} onChange={e=>setForm(f=>({...f,address:e.target.value}))} />
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="Insurance" value={form.insurance||''} onChange={e=>setForm(f=>({...f,insurance:e.target.value}))} />
          </div>
          <textarea className="bg-gray-100 border border-border rounded-lg px-3 py-2 mt-2 focus:border-clinical focus:bg-white transition w-full" placeholder="Allergies (comma separated)" value={form.allergies?.join(',')||''} onChange={e=>setForm(f=>({...f,allergies:e.target.value.split(',').map(a=>a.trim())}))} />
          <textarea className="bg-gray-100 border border-border rounded-lg px-3 py-2 mt-2 focus:border-clinical focus:bg-white transition w-full" placeholder="Medical History" value={form.medicalHistory||''} onChange={e=>setForm(f=>({...f,medicalHistory:e.target.value}))} />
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

const PatientsRedesigned: React.FC = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [searchChips, setSearchChips] = useState<{ type: string; value: string }[]>([]);
  const [searchInput, setSearchInput] = useState('');
  const [selected, setSelected] = useState<Patient|null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editPatient, setEditPatient] = useState<Patient|null>(null);

  useEffect(() => {
    setLoading(true);
    setPatients(getCollection<Patient>('ehr_patients'));
    setLoading(false);
  }, []);

  // Advanced search: filter by chips (Name, MRN, Condition)
  const filtered = Array.isArray(patients)
    ? patients.filter(p => {
        return searchChips.every(chip => {
          if (chip.type === 'Name') return p.name.toLowerCase().includes(chip.value.toLowerCase());
          if (chip.type === 'MRN') return p.mrn.toLowerCase().includes(chip.value.toLowerCase());
          if (chip.type === 'Condition') return (p.medicalHistory||'').toLowerCase().includes(chip.value.toLowerCase());
          return true;
        });
      })
    : [];

  const handleSave = (data: Partial<Patient>) => {
    if (editPatient) {
      updateRecord<Patient>('ehr_patients', editPatient.id, data);
    } else {
      insertRecord<Patient>('ehr_patients', data as Omit<Patient, 'id' | 'createdAt' | 'updatedAt'>);
    }
    setShowForm(false);
    setEditPatient(null);
    setPatients(getCollection<Patient>('ehr_patients'));
  };

  const handleDelete = (id: string) => {
    setPatients(ps => ps.filter(p => p.id !== id));
    setSelected(null);
  };

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* Left: Patient List & Search */}
      <div className="flex-1 p-8 overflow-y-auto bg-background">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-slate-900">Patients</h1>
          <button className="bg-clinical text-white px-5 py-2 rounded-lg font-semibold shadow flex items-center gap-2" onClick={()=>{setShowForm(true);setEditPatient(null);}}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4"/></svg>
            Add Patient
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
            <select className="border rounded-l px-2 py-1 bg-gray-50" value={searchInput.split(':')[0]||'Name'} onChange={e=>setSearchInput(e.target.value+':'+(searchInput.split(':')[1]||''))}>
              <option>Name</option>
              <option>MRN</option>
              <option>Condition</option>
            </select>
            <input
              className="border rounded-r px-2 py-1 flex-1 bg-gray-50"
              placeholder="Type to search..."
              value={searchInput.split(':')[1]||''}
              onChange={e=>setSearchInput((searchInput.split(':')[0]||'Name')+':'+e.target.value)}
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
          {filtered.map(patient => (
            <div key={patient.id} className={`card cursor-pointer flex flex-col gap-2 border-2 transition-all duration-150 ${selected?.id===patient.id?'border-clinical shadow-lg':'border-border hover:border-clinical'}`} onClick={()=>setSelected(patient)}>
              <div className="flex items-center gap-3 mb-1">
                <div className="w-12 h-12 rounded-full bg-navy flex items-center justify-center text-white font-bold text-xl shadow">{patient.name[0]}</div>
                <div>
                  <div className="font-bold text-lg text-slate-900">{patient.name}</div>
                  <div className="text-xs text-slate-500">MRN: {patient.mrn}</div>
                </div>
                <span className={`pill ml-auto ${patient.gender==='Male'?'bg-blue-100 text-blue-800':'bg-pink-100 text-pink-800'}`}>{patient.gender}</span>
              </div>
              <div className="flex flex-wrap gap-2 text-xs text-slate-500">
                <span className="pill bg-neutral text-white">{patient.bloodGroup||'N/A'}</span>
                {patient.allergies && patient.allergies.length>0 && <span className="pill bg-warning text-white">Allergies</span>}
                {patient.insurance && <span className="pill bg-success text-white">Insured</span>}
              </div>
              <div className="text-sm text-slate-500">{patient.phone}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Right: Slide-out Patient Details */}
      <div className={`transition-all duration-300 bg-white border-l border-border shadow-lg w-full max-w-md h-full fixed right-0 top-0 z-40 ${selected ? 'translate-x-0' : 'translate-x-full'}`} style={{minWidth:360}}>
        {selected && (
          <div className="p-6 flex flex-col h-full">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-navy flex items-center justify-center text-white font-bold text-2xl shadow">{selected.name[0]}</div>
              <div>
                <div className="font-bold text-xl text-slate-900">{selected.name}</div>
                <div className="text-xs text-slate-500">MRN: {selected.mrn}</div>
              </div>
              <button className="ml-auto text-slate-400 hover:text-slate-900" onClick={()=>setSelected(null)}>&times;</button>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div><b>DOB:</b> {selected.dob}</div>
              <div><b>Gender:</b> {selected.gender}</div>
              <div><b>Phone:</b> {selected.phone}</div>
              <div><b>Address:</b> {selected.address}</div>
              <div><b>Blood Group:</b> {selected.bloodGroup}</div>
              <div><b>Insurance:</b> {selected.insurance}</div>
            </div>
            <div className="mb-2"><b>Allergies:</b> {selected.allergies?.join(', ')||'None'}</div>
            <div className="mb-2"><b>Medical History:</b> {selected.medicalHistory||'None'}</div>
            <div className="flex gap-2 mt-auto">
              <button className="bg-clinical text-white px-4 py-2 rounded font-semibold" onClick={()=>{setEditPatient(selected);setShowForm(true);}}>Edit</button>
              <button className="bg-critical text-white px-4 py-2 rounded font-semibold" onClick={()=>handleDelete(selected.id)}>Delete</button>
            </div>
          </div>
        )}
      </div>
      {/* Modal Form */}
      {showForm && (
        <PatientForm patient={editPatient||undefined} onSave={handleSave} onCancel={()=>{setShowForm(false);setEditPatient(null);}} />
      )}
    </div>
  );
};

export default PatientsRedesigned;
