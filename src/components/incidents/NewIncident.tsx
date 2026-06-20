import React, { useState } from 'react';
import { ArrowLeft, Save, X, AlertCircle, Plus, Paperclip } from 'lucide-react';
import { useStore } from '../../store/useStore';
import type { Priority, Urgency, Impact, TicketSource } from '../../types';

const IMPACT_URGENCY_MATRIX: Record<string, Record<string, Priority>> = {
  extensive: { critical: 'critical', high: 'critical', medium: 'high', low: 'high' },
  significant: { critical: 'critical', high: 'high', medium: 'high', low: 'medium' },
  moderate: { critical: 'high', high: 'medium', medium: 'medium', low: 'low' },
  minor: { critical: 'medium', high: 'medium', medium: 'low', low: 'low' },
};

const CATEGORIES = [
  { value: 'Hardware', subs: ['Laptop', 'Workstation', 'Printer', 'Server', 'Peripheral', 'Monitor'] },
  { value: 'Software', subs: ['Microsoft 365', 'Operating System', 'Business Application', 'Antivirus', 'ERP'] },
  { value: 'Network', subs: ['Internet', 'VPN', 'WiFi', 'LAN', 'Firewall', 'Bandwidth'] },
  { value: 'Email', subs: ['Email Server', 'Outlook', 'Spam', 'Distribution Lists', 'Shared Mailbox'] },
  { value: 'Security', subs: ['Access Control', 'Certificates', 'Malware', 'Password Reset', 'Phishing'] },
  { value: 'Database', subs: ['SQL Server', 'Performance', 'Backup', 'Corruption', 'Access'] },
  { value: 'General', subs: ['Other', 'Request', 'Information'] },
];

export function NewIncident() {
  const { setActiveModule, createIncident, selectIncident, users, groups } = useStore();
  const [form, setForm] = useState({
    title: '',
    description: '',
    urgency: 'medium' as Urgency,
    impact: 'moderate' as Impact,
    category: 'General',
    subCategory: 'Other',
    item: '',
    requesterId: 'u3',
    assignedToId: '',
    assignedGroupId: '',
    source: 'portal' as TicketSource,
    tags: [] as string[],
    tagInput: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const autoPriority = IMPACT_URGENCY_MATRIX[form.impact]?.[form.urgency] || 'medium';

  const handleChange = (field: string, value: string) => {
    setForm(prev => {
      const next = { ...prev, [field]: value };
      if (field === 'category') next.subCategory = CATEGORIES.find(c => c.value === value)?.subs[0] || '';
      return next;
    });
    if (errors[field]) setErrors(prev => { const n = { ...prev }; delete n[field]; return n; });
  };

  const addTag = () => {
    if (form.tagInput.trim() && !form.tags.includes(form.tagInput.trim())) {
      setForm(prev => ({ ...prev, tags: [...prev.tags, prev.tagInput.trim()], tagInput: '' }));
    }
  };

  const removeTag = (tag: string) => setForm(prev => ({ ...prev, tags: prev.tags.filter(t => t !== tag) }));

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    if (!form.description.trim()) errs.description = 'Description is required';
    if (form.title.length > 200) errs.title = 'Title cannot exceed 200 characters';
    return errs;
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    const incident = createIncident({
      title: form.title,
      description: form.description,
      urgency: form.urgency,
      impact: form.impact,
      priority: autoPriority,
      category: form.category,
      subCategory: form.subCategory,
      item: form.item,
      requesterId: form.requesterId,
      assignedToId: form.assignedToId || undefined,
      assignedGroupId: form.assignedGroupId || undefined,
      source: form.source,
      tags: form.tags,
    });
    setSubmitted(true);
    setTimeout(() => selectIncident(incident.id), 800);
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
          <h2 className="text-xl font-bold text-gray-900 mb-2">Incident Created Successfully!</h2>
          <p className="text-gray-500 text-sm">Redirecting to incident detail...</p>
        </div>
      </div>
    );
  }

  const subcats = CATEGORIES.find(c => c.value === form.category)?.subs || [];
  const technicians = users.filter(u => u.role !== 'end_user');

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setActiveModule('incidents')} className="text-gray-400 hover:text-gray-600">
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-lg font-bold text-gray-900">New Incident</h1>
              <p className="text-xs text-gray-400">Create a new incident report</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setActiveModule('incidents')} className="text-sm text-gray-600 border border-gray-200 rounded-lg px-4 py-2 hover:bg-gray-50">
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 bg-blue-600 text-white text-sm px-5 py-2 rounded-lg hover:bg-blue-700 font-medium transition-colors"
            >
              <Save size={15} /> Create Incident
            </button>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="col-span-2 space-y-5">
            {/* Title */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={form.title}
                onChange={e => handleChange('title', e.target.value)}
                placeholder="Brief summary of the issue..."
                className={`w-full text-sm border rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.title ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-gray-50'
                }`}
              />
              {errors.title && (
                <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.title}
                </p>
              )}
            </div>

            {/* Description */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                value={form.description}
                onChange={e => handleChange('description', e.target.value)}
                placeholder="Provide a detailed description of the issue, including steps to reproduce, error messages, and any relevant context..."
                rows={6}
                className={`w-full text-sm border rounded-lg px-3 py-2.5 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.description ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-gray-50'
                }`}
              />
              {errors.description && (
                <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.description}
                </p>
              )}
            </div>

            {/* Impact / Urgency / Priority Matrix */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">Priority Matrix</h3>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5">Impact</label>
                  <select
                    value={form.impact}
                    onChange={e => handleChange('impact', e.target.value)}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="extensive">Extensive — Multiple departments</option>
                    <option value="significant">Significant — Single department</option>
                    <option value="moderate">Moderate — Single team</option>
                    <option value="minor">Minor — Single user</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5">Urgency</label>
                  <select
                    value={form.urgency}
                    onChange={e => handleChange('urgency', e.target.value)}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="critical">Critical — Business stopped</option>
                    <option value="high">High — Severely impacted</option>
                    <option value="medium">Medium — Workaround exists</option>
                    <option value="low">Low — Minor inconvenience</option>
                  </select>
                </div>
                <div className="flex flex-col justify-end">
                  <label className="block text-xs text-gray-500 mb-1.5">Calculated Priority</label>
                  <div className={`w-full text-sm border-2 rounded-lg px-3 py-2 font-bold text-center ${
                    autoPriority === 'critical' ? 'border-red-300 bg-red-50 text-red-700' :
                    autoPriority === 'high' ? 'border-orange-300 bg-orange-50 text-orange-700' :
                    autoPriority === 'medium' ? 'border-yellow-300 bg-yellow-50 text-yellow-700' :
                    'border-blue-200 bg-blue-50 text-blue-700'
                  }`}>
                    {autoPriority.toUpperCase()}
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-3">
                Priority is automatically calculated based on Impact × Urgency matrix following ITIL best practices.
              </p>
            </div>

            {/* Category */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-4">Categorization</h3>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5">Category</label>
                  <select
                    value={form.category}
                    onChange={e => handleChange('category', e.target.value)}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.value}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5">Sub-Category</label>
                  <select
                    value={form.subCategory}
                    onChange={e => handleChange('subCategory', e.target.value)}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {subcats.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5">Item</label>
                  <input
                    type="text"
                    value={form.item}
                    onChange={e => handleChange('item', e.target.value)}
                    placeholder="Specific item..."
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Tags */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Tags</h3>
              <div className="flex items-center gap-2 mb-3">
                <input
                  type="text"
                  value={form.tagInput}
                  onChange={e => setForm(p => ({ ...p, tagInput: e.target.value }))}
                  onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addTag(); } }}
                  placeholder="Add tag and press Enter..."
                  className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button onClick={addTag} className="text-sm bg-gray-100 text-gray-600 px-3 py-2 rounded-lg hover:bg-gray-200">
                  <Plus size={15} />
                </button>
              </div>
              {form.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {form.tags.map(tag => (
                    <span key={tag} className="flex items-center gap-1.5 bg-blue-50 text-blue-700 border border-blue-200 rounded-full px-2.5 py-0.5 text-xs font-medium">
                      {tag}
                      <button onClick={() => removeTag(tag)} className="hover:text-red-500 transition-colors">
                        <X size={10} />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Source */}
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Source</label>
              <select
                value={form.source}
                onChange={e => handleChange('source', e.target.value)}
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="portal">Self-Service Portal</option>
                <option value="email">Email</option>
                <option value="phone">Phone</option>
                <option value="chat">Chat</option>
                <option value="api">API</option>
              </select>
            </div>

            {/* Requester */}
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Requester</label>
              <select
                value={form.requesterId}
                onChange={e => handleChange('requesterId', e.target.value)}
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {users.map(u => <option key={u.id} value={u.id}>{u.displayName} ({u.department})</option>)}
              </select>
            </div>

            {/* Assignment */}
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Assignment</label>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Assign To</label>
                  <select
                    value={form.assignedToId}
                    onChange={e => handleChange('assignedToId', e.target.value)}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Auto-assign (Business Rules)</option>
                    {technicians.map(u => <option key={u.id} value={u.id}>{u.displayName}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Group</label>
                  <select
                    value={form.assignedGroupId}
                    onChange={e => handleChange('assignedGroupId', e.target.value)}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">No Group</option>
                    {useStore.getState().groups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* Priority Preview */}
            <div className={`bg-white rounded-xl border-2 p-4 ${
              autoPriority === 'critical' ? 'border-red-300' :
              autoPriority === 'high' ? 'border-orange-300' :
              autoPriority === 'medium' ? 'border-yellow-300' : 'border-blue-300'
            }`}>
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Priority Preview</h4>
              <div className={`text-center py-3 rounded-lg font-bold text-2xl ${
                autoPriority === 'critical' ? 'bg-red-50 text-red-700' :
                autoPriority === 'high' ? 'bg-orange-50 text-orange-700' :
                autoPriority === 'medium' ? 'bg-yellow-50 text-yellow-700' :
                'bg-blue-50 text-blue-700'
              }`}>
                {autoPriority.toUpperCase()}
              </div>
              <div className="mt-3 space-y-1 text-xs text-gray-500">
                <div className="flex justify-between">
                  <span>Impact:</span><span className="font-medium capitalize">{form.impact}</span>
                </div>
                <div className="flex justify-between">
                  <span>Urgency:</span><span className="font-medium capitalize">{form.urgency}</span>
                </div>
              </div>
            </div>

            {/* Attachment placeholder */}
            <div className="bg-white rounded-xl border border-dashed border-gray-300 p-4 text-center cursor-pointer hover:bg-gray-50 transition-colors">
              <Paperclip size={20} className="text-gray-300 mx-auto mb-2" />
              <p className="text-xs text-gray-400">Drop files to attach</p>
              <p className="text-xs text-gray-300 mt-0.5">or click to browse</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
