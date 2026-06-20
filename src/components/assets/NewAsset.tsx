import React, { useState } from 'react';
import { ArrowLeft, Save, AlertCircle } from 'lucide-react';
import { useStore } from '../../store/useStore';
import type { AssetType, AssetCategory } from '../../types';

export function NewAsset() {
  const { setActiveModule, createAsset, selectAsset, users } = useStore();
  const [form, setForm] = useState({
    name: '', assetTag: '', serialNumber: '', type: 'workstation' as AssetType,
    category: 'hardware' as AssetCategory, assignedUserId: '',
    purchaseCost: '', warrantyExpiryDate: '', ipAddress: '', osName: '',
    cpuModel: '', ramGB: '', diskGB: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = 'Asset name is required';
    if (!form.assetTag.trim()) errs.assetTag = 'Asset tag is required';
    return errs;
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    const asset = createAsset({
      name: form.name,
      assetTag: form.assetTag,
      serialNumber: form.serialNumber || undefined,
      type: form.type,
      category: form.category,
      assignedUserId: form.assignedUserId || undefined,
      purchaseCost: form.purchaseCost ? parseFloat(form.purchaseCost) : undefined,
      warrantyExpiryDate: form.warrantyExpiryDate || undefined,
      ipAddress: form.ipAddress || undefined,
      osName: form.osName || undefined,
      cpuModel: form.cpuModel || undefined,
      ramGB: form.ramGB ? parseInt(form.ramGB) : undefined,
      diskGB: form.diskGB ? parseInt(form.diskGB) : undefined,
    });
    setSubmitted(true);
    setTimeout(() => selectAsset(asset.id), 700);
  };

  if (submitted) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Asset Created!</h2>
          <p className="text-gray-500">Redirecting to asset detail...</p>
        </div>
      </div>
    );
  }

  const techUsers = users;
  const f = (field: string, value: string) => {
    setForm(p => ({ ...p, [field]: value }));
    if (errors[field]) setErrors(p => { const n = { ...p }; delete n[field]; return n; });
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setActiveModule('assets')} className="text-gray-400 hover:text-gray-600"><ArrowLeft size={20} /></button>
            <div>
              <h1 className="text-lg font-bold text-gray-900">New Asset</h1>
              <p className="text-xs text-gray-400">Add a new asset to the inventory</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setActiveModule('assets')} className="text-sm border border-gray-200 rounded-lg px-4 py-2 hover:bg-gray-50">Cancel</button>
            <button onClick={handleSubmit} className="flex items-center gap-2 bg-blue-600 text-white text-sm px-5 py-2 rounded-lg hover:bg-blue-700 font-medium">
              <Save size={15} /> Create Asset
            </button>
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-5">
            {/* Basic Info */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">Basic Information</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Asset Name *', field: 'name', placeholder: 'e.g., Dell XPS 15 - John Doe' },
                  { label: 'Asset Tag *', field: 'assetTag', placeholder: 'e.g., LAP-001' },
                  { label: 'Serial Number', field: 'serialNumber', placeholder: 'Manufacturer serial number' },
                  { label: 'IP Address', field: 'ipAddress', placeholder: 'e.g., 192.168.1.100' },
                ].map(({ label, field, placeholder }) => (
                  <div key={field}>
                    <label className="block text-xs text-gray-500 mb-1.5">{label}</label>
                    <input
                      type="text"
                      value={(form as Record<string, string>)[field]}
                      onChange={e => f(field, e.target.value)}
                      placeholder={placeholder}
                      className={`w-full text-sm border rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors[field] ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-gray-50'}`}
                    />
                    {errors[field] && <p className="mt-1 text-xs text-red-500 flex items-center gap-1"><AlertCircle size={11} />{errors[field]}</p>}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5">Asset Type</label>
                  <select value={form.type} onChange={e => f('type', e.target.value)}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50">
                    {['workstation', 'server', 'laptop', 'mobile', 'printer', 'switch', 'router', 'software', 'other'].map(t => (
                      <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5">Category</label>
                  <select value={form.category} onChange={e => f('category', e.target.value)}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50">
                    {['hardware', 'software', 'network', 'peripheral', 'consumable'].map(c => (
                      <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
            {/* System Info */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">System Specifications</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Operating System', field: 'osName', placeholder: 'e.g., Windows 11 Pro' },
                  { label: 'CPU Model', field: 'cpuModel', placeholder: 'e.g., Intel Core i7-13700H' },
                  { label: 'RAM (GB)', field: 'ramGB', placeholder: 'e.g., 16' },
                  { label: 'Storage (GB)', field: 'diskGB', placeholder: 'e.g., 512' },
                ].map(({ label, field, placeholder }) => (
                  <div key={field}>
                    <label className="block text-xs text-gray-500 mb-1.5">{label}</label>
                    <input type="text" value={(form as Record<string, string>)[field]} onChange={e => f(field, e.target.value)}
                      placeholder={placeholder}
                      className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50" />
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Sidebar */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Assign To</label>
              <select value={form.assignedUserId} onChange={e => f('assignedUserId', e.target.value)}
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Unassigned</option>
                {techUsers.map(u => <option key={u.id} value={u.id}>{u.displayName}</option>)}
              </select>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Financial</h4>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5">Purchase Cost ($)</label>
                  <input type="number" value={form.purchaseCost} onChange={e => f('purchaseCost', e.target.value)}
                    placeholder="0.00" className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5">Warranty Expiry</label>
                  <input type="date" value={form.warrantyExpiryDate} onChange={e => f('warrantyExpiryDate', e.target.value)}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
