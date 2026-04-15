import React, { useEffect, useState } from 'react';
import { getCollection, insertRecord, updateRecord, deleteRecord } from '../lib/storage';

import { Invoice } from '../types/models';

const InvoiceForm: React.FC<{
  invoice?: Invoice;
  onSave: (i: Partial<Invoice>) => void;
  onCancel: () => void;
}> = ({ invoice, onSave, onCancel }) => {
  const [form, setForm] = useState<Partial<Invoice>>(invoice || { items: [] });
  const [itemDesc, setItemDesc] = useState('');
  const [itemAmt, setItemAmt] = useState('');
  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-2xl border border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <svg className="w-6 h-6 text-clinical" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4"/></svg>
            {invoice ? 'Edit' : 'Add'} Invoice
          </h2>
          <span className="text-xs bg-navy text-white px-3 py-1 rounded-pill font-semibold flex items-center gap-1">Step 1 of 2</span>
        </div>
        <div className="mb-6">
          <div className="font-semibold text-slate-700 mb-2">Invoice Details</div>
          <div className="grid grid-cols-2 gap-4">
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="Patient ID" value={form.patientId||''} onChange={e=>setForm(f=>({...f,patientId:e.target.value}))} />
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="Encounter ID" value={form.encounterId||''} onChange={e=>setForm(f=>({...f,encounterId:e.target.value}))} />
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="Status" value={form.status||''} onChange={e=>setForm(f=>({...f,status:e.target.value}))} />
            <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 focus:border-clinical focus:bg-white transition" placeholder="Payer" value={form.payer||''} onChange={e=>setForm(f=>({...f,payer:e.target.value}))} />
          </div>
          <div className="mt-2">
            <div className="font-semibold mb-1">Items</div>
            <div className="flex gap-2 mb-2">
              <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 flex-1" placeholder="Description" value={itemDesc} onChange={e=>setItemDesc(e.target.value)} />
              <input className="bg-gray-100 border border-border rounded-lg px-3 py-2 w-24" placeholder="Amount" type="number" value={itemAmt} onChange={e=>setItemAmt(e.target.value)} />
              <button className="bg-clinical text-white px-2 rounded" onClick={()=>{
                if(itemDesc && itemAmt) {
                  setForm(f=>({...f,items:[...(f.items||[]),{description:itemDesc,amount:Number(itemAmt)}]}));
                  setItemDesc(''); setItemAmt('');
                }
              }}>Add</button>
            </div>
            <ul>
              {(form.items||[]).map((item,i)=>(
                <li key={i} className="flex justify-between items-center border-b py-1">
                  <span>{item.description}: ${item.amount}</span>
                  <button className="text-red-600" onClick={()=>setForm(f=>({...f,items:(f.items||[]).filter((_,idx)=>idx!==i)}))}>Remove</button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-2 font-semibold">Subtotal: ${form.items?.reduce((sum,i)=>sum+i.amount,0)||0}</div>
        <div className="flex gap-2 mt-4 justify-end">
          <button className="px-4 py-2 bg-gray-200 rounded-lg font-semibold" onClick={onCancel}>Cancel</button>
          <button className="px-4 py-2 bg-clinical text-white rounded-lg font-semibold flex items-center gap-2 shadow" onClick={()=>onSave({...form,subtotal:form.items?.reduce((sum,i)=>sum+i.amount,0)||0})}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4"/></svg>
            Securely Save Record
          </button>
        </div>
      </div>
    </div>
  );
};

const BillingRedesigned: React.FC = () => {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [searchChips, setSearchChips] = useState<{ type: string; value: string }[]>([]);
  const [searchInput, setSearchInput] = useState('');
  const [selected, setSelected] = useState<Invoice|null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editInvoice, setEditInvoice] = useState<Invoice|null>(null);

  useEffect(() => {
    setLoading(true);
    setInvoices(getCollection<Invoice>('ehr_invoices'));
    setLoading(false);
    const handler = () => setInvoices(getCollection<Invoice>('ehr_invoices'));
    window.addEventListener('ehr-demo-seeded', handler);
    return () => window.removeEventListener('ehr-demo-seeded', handler);
  }, []);

  // Helper to refresh invoices from storage
  const refreshInvoices = () => {
    setInvoices(getCollection<Invoice>('ehr_invoices'));
  };

  // Advanced search: filter by chips (Patient, Invoice, Status, Payer)
  const filtered = Array.isArray(invoices)
    ? invoices.filter(i => {
        return searchChips.every(chip => {
          if (chip.type === 'Patient') return i.patientId.toLowerCase().includes(chip.value.toLowerCase());
          if (chip.type === 'Invoice') return i.id.toLowerCase().includes(chip.value.toLowerCase());
          if (chip.type === 'Status') return i.status.toLowerCase().includes(chip.value.toLowerCase());
          if (chip.type === 'Payer') return (i.payer||'').toLowerCase().includes(chip.value.toLowerCase());
          return true;
        });
      })
    : [];

  const handleSave = (data: Partial<Invoice>) => {
    if (editInvoice) {
      updateRecord<Invoice>('ehr_invoices', editInvoice.id, data);
    } else {
      insertRecord<Invoice>('ehr_invoices', data as Omit<Invoice, 'id' | 'createdAt' | 'updatedAt'>);
    }
    setShowForm(false);
    setEditInvoice(null);
    refreshInvoices();
  };

  const handleDelete = (id: string) => {
    deleteRecord<Invoice>('ehr_invoices', id);
    setSelected(null);
    refreshInvoices();
  };

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* Left: Invoice List & Search */}
      <div className="flex-1 p-8 overflow-y-auto bg-background">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-slate-900">Billing</h1>
          <button className="bg-clinical text-white px-5 py-2 rounded-lg font-semibold shadow flex items-center gap-2" onClick={()=>{setShowForm(true);setEditInvoice(null);}}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4"/></svg>
            Add Invoice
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
              <option>Invoice</option>
              <option>Status</option>
              <option>Payer</option>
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
          {filtered.map(inv => (
            <div key={inv.id} className={`card cursor-pointer flex flex-col gap-2 border-2 transition-all duration-150 ${selected?.id===inv.id?'border-clinical shadow-lg':'border-border hover:border-clinical'}`} onClick={()=>setSelected(inv)}>
              <div className="flex items-center gap-3 mb-1">
                <div className="w-12 h-12 rounded-full bg-navy flex items-center justify-center text-white font-bold text-xl shadow">{inv.patientId[0]}</div>
                <div>
                  <div className="font-bold text-lg text-slate-900">Invoice: {inv.id}</div>
                  <div className="text-xs text-slate-500">Patient: {inv.patientId}</div>
                </div>
                <span className="pill ml-auto bg-neutral text-white">${inv.subtotal}</span>
              </div>
              <div className="flex flex-wrap gap-2 text-xs text-slate-500">
                <span className={`pill ${inv.status==='Paid'?'bg-success':inv.status==='Pending'?'bg-warning':inv.status==='Rejected'?'bg-critical':'bg-clinical'} text-white`}>{inv.status}</span>
                {inv.payer && <span className="pill bg-navy text-white">{inv.payer}</span>}
              </div>
              <div className="text-sm text-slate-500">{inv.items.length} items</div>
            </div>
          ))}
        </div>
      </div>
      {/* Right: Slide-out Invoice Details */}
      <div className={`transition-all duration-300 bg-white border-l border-border shadow-lg w-full max-w-md h-full fixed right-0 top-0 z-40 ${selected ? 'translate-x-0' : 'translate-x-full'}`} style={{minWidth:360}}>
        {selected && (
          <div className="p-6 flex flex-col h-full">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-navy flex items-center justify-center text-white font-bold text-2xl shadow">{selected.patientId[0]}</div>
              <div>
                <div className="font-bold text-xl text-slate-900">Invoice: {selected.id}</div>
                <div className="text-xs text-slate-500">Patient: {selected.patientId}</div>
              </div>
              <button className="ml-auto text-slate-400 hover:text-slate-900" onClick={()=>setSelected(null)}>&times;</button>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div><b>Encounter ID:</b> {selected.encounterId}</div>
              <div><b>Status:</b> <span className={`pill ${selected.status==='Paid'?'bg-success':selected.status==='Pending'?'bg-warning':selected.status==='Rejected'?'bg-critical':'bg-clinical'} text-white`}>{selected.status}</span></div>
              <div><b>Payer:</b> {selected.payer||'N/A'}</div>
              <div><b>Subtotal:</b> ${selected.subtotal}</div>
            </div>
            <div className="mb-2"><b>Items:</b>
              <ul className="list-disc ml-6">
                {selected.items.map((item,i)=>(<li key={i}>{item.description}: ${item.amount}</li>))}
              </ul>
            </div>
            <div className="flex gap-2 mt-auto">
              <button className="bg-clinical text-white px-4 py-2 rounded font-semibold" onClick={()=>{setEditInvoice(selected);setShowForm(true);}}>Edit</button>
              <button className="bg-critical text-white px-4 py-2 rounded font-semibold" onClick={()=>handleDelete(selected.id)}>Delete</button>
            </div>
          </div>
        )}
      </div>
      {/* Modal Form */}
      {showForm && (
        <InvoiceForm invoice={editInvoice||undefined} onSave={handleSave} onCancel={()=>{setShowForm(false);setEditInvoice(null);}} />
      )}
    </div>
  );
};

export default BillingRedesigned;
