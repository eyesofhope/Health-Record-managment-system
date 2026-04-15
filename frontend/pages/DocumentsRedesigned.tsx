import React, { useEffect, useState } from 'react';
import { getCollection, insertRecord, updateRecord, deleteRecord } from '../lib/storage';

import { Document } from '../types/models';

const DocumentForm: React.FC<{
  document?: Document;
  onSave: (d: Partial<Document>) => void;
  onCancel: () => void;
}> = ({ document, onSave, onCancel }) => {
  const [form, setForm] = useState<Partial<Document>>(document || {});
  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-2xl border border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <svg className="w-6 h-6 text-clinical" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4"/></svg>
            {document ? 'Edit' : 'Add'} Document
          </h2>
          <span className="text-xs bg-navy text-white px-3 py-1 rounded-pill font-semibold flex items-center gap-1">Step 1 of 2</span>
        </div>
        <div className="mb-6">
          <div className="font-semibold text-slate-700 mb-2">Document Details</div>
          <div className="grid grid-cols-2 gap-4">
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="Patient ID" value={form.patientId||''} onChange={e=>setForm(f=>({...f,patientId:e.target.value}))} />
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="Encounter ID" value={form.encounterId||''} onChange={e=>setForm(f=>({...f,encounterId:e.target.value}))} />
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="Type" value={form.type||''} onChange={e=>setForm(f=>({...f,type:e.target.value}))} />
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="Title" value={form.title||''} onChange={e=>setForm(f=>({...f,title:e.target.value}))} />
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="File Name" value={form.fileName||''} onChange={e=>setForm(f=>({...f,fileName:e.target.value}))} />
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="Uploaded By" value={form.uploadedBy||''} onChange={e=>setForm(f=>({...f,uploadedBy:e.target.value}))} />
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" type="datetime-local" placeholder="Uploaded At" value={form.uploadedAt||''} onChange={e=>setForm(f=>({...f,uploadedAt:e.target.value}))} />
          </div>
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

const DocumentsRedesigned: React.FC = () => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [searchChips, setSearchChips] = useState<{ type: string; value: string }[]>([]);
  const [searchInput, setSearchInput] = useState('');
  const [selected, setSelected] = useState<Document|null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editDocument, setEditDocument] = useState<Document|null>(null);

  useEffect(() => {
    setLoading(true);
    setDocuments(getCollection<Document>('ehr_documents'));
    setLoading(false);
    const handler = () => setDocuments(getCollection<Document>('ehr_documents'));
    window.addEventListener('ehr-demo-seeded', handler);
    return () => window.removeEventListener('ehr-demo-seeded', handler);
  }, []);

  // Helper to refresh documents from storage
  const refreshDocuments = () => {
    setDocuments(getCollection<Document>('ehr_documents'));
  };

  // Advanced search: filter by chips (Patient, Title, Type)
  const filtered = Array.isArray(documents)
    ? documents.filter(d => {
        return searchChips.every(chip => {
          if (chip.type === 'Patient') return d.patientId.toLowerCase().includes(chip.value.toLowerCase());
          if (chip.type === 'Title') return d.title.toLowerCase().includes(chip.value.toLowerCase());
          if (chip.type === 'Type') return d.type.toLowerCase().includes(chip.value.toLowerCase());
          return true;
        });
      })
    : [];

  const handleSave = (data: Partial<Document>) => {
    if (editDocument) {
      updateRecord<Document>('ehr_documents', editDocument.id, data);
    } else {
      insertRecord<Document>('ehr_documents', data as Omit<Document, 'id' | 'createdAt' | 'updatedAt'>);
    }
    setShowForm(false);
    setEditDocument(null);
    refreshDocuments();
  };

  const handleDelete = (id: string) => {
    deleteRecord<Document>('ehr_documents', id);
    setSelected(null);
    refreshDocuments();
  };

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* Left: Document List & Search */}
      <div className="flex-1 p-8 overflow-y-auto bg-background">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-slate-900">Documents</h1>
          <button className="bg-clinical text-white px-5 py-2 rounded-lg font-semibold shadow flex items-center gap-2" onClick={()=>{setShowForm(true);setEditDocument(null);}}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4"/></svg>
            Add Document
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
              <option>Title</option>
              <option>Type</option>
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
          {filtered.map(doc => (
            <div key={doc.id} className={`card cursor-pointer flex flex-col gap-2 border-2 transition-all duration-150 ${selected?.id===doc.id?'border-clinical shadow-lg':'border-border hover:border-clinical'}`} onClick={()=>setSelected(doc)}>
              <div className="flex items-center gap-3 mb-1">
                <div className="w-12 h-12 rounded-full bg-navy flex items-center justify-center text-white font-bold text-xl shadow">{doc.patientId[0]}</div>
                <div>
                  <div className="font-bold text-lg text-slate-900">{doc.title}</div>
                  <div className="text-xs text-slate-500">Type: <span className="pill bg-neutral text-white">{doc.type}</span></div>
                </div>
                <span className="pill ml-auto bg-navy text-white">{doc.fileName}</span>
              </div>
              <div className="flex flex-wrap gap-2 text-xs text-slate-500">
                <span className="pill bg-clinical text-white">{doc.uploadedBy}</span>
                <span className="pill bg-success text-white">{new Date(doc.uploadedAt).toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Right: Slide-out Document Details */}
      <div className={`transition-all duration-300 bg-white border-l border-border shadow-lg w-full max-w-md h-full fixed right-0 top-0 z-40 ${selected ? 'translate-x-0' : 'translate-x-full'}`} style={{minWidth:360}}>
        {selected && (
          <div className="p-6 flex flex-col h-full">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-navy flex items-center justify-center text-white font-bold text-2xl shadow">{selected.patientId[0]}</div>
              <div>
                <div className="font-bold text-xl text-slate-900">{selected.title}</div>
                <div className="text-xs text-slate-500">Type: <span className="pill bg-neutral text-white">{selected.type}</span></div>
              </div>
              <button className="ml-auto text-slate-400 hover:text-slate-900" onClick={()=>setSelected(null)}>&times;</button>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div><b>Encounter ID:</b> {selected.encounterId}</div>
              <div><b>File Name:</b> {selected.fileName}</div>
              <div><b>Uploaded By:</b> {selected.uploadedBy}</div>
              <div><b>Uploaded At:</b> {new Date(selected.uploadedAt).toLocaleString()}</div>
            </div>
            <div className="flex gap-2 mt-auto">
              <button className="bg-clinical text-white px-4 py-2 rounded font-semibold" onClick={()=>{setEditDocument(selected);setShowForm(true);}}>Edit</button>
              <button className="bg-critical text-white px-4 py-2 rounded font-semibold" onClick={()=>handleDelete(selected.id)}>Delete</button>
            </div>
          </div>
        )}
      </div>
      {/* Modal Form */}
      {showForm && (
        <DocumentForm document={editDocument||undefined} onSave={handleSave} onCancel={()=>{setShowForm(false);setEditDocument(null);}} />
      )}
    </div>
  );
};

export default DocumentsRedesigned;
