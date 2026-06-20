import React, { useState } from 'react';
import {
  ArrowLeft, Edit3, Link2, Paperclip, Clock, MessageSquare,
  FileText, ChevronDown, ChevronRight, CheckCircle, XCircle,
  AlertTriangle, MoreHorizontal, Send, Tag, User, Zap, History,
  Copy, Printer, Trash2, GitMerge, Plus, Timer, DollarSign,
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import { cn, formatDateTime, formatRelativeTime, calcSLAPercentage } from '../../utils/helpers';
import { PriorityBadge, StatusBadge, SLABadge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';
import type { IncidentStatus, Priority } from '../../types';

type Tab = 'details' | 'worklogs' | 'notes' | 'history' | 'linked';

const STATUS_TRANSITIONS: Record<IncidentStatus, IncidentStatus[]> = {
  open: ['in_progress', 'pending', 'on_hold'],
  in_progress: ['pending', 'resolved', 'on_hold'],
  pending: ['open', 'in_progress', 'resolved'],
  on_hold: ['open', 'in_progress'],
  resolved: ['closed', 'open'],
  closed: ['open'],
};

export function IncidentDetail() {
  const {
    selectedIncidentId, incidents, setActiveModule, updateIncident,
    worklogs, notes, auditLogs, users, slas, groups, addWorklog, addNote,
    cannedResponses, currentUserId,
  } = useStore();

  const incident = incidents.find(i => i.id === selectedIncidentId);
  const [activeTab, setActiveTab] = useState<Tab>('details');
  const [noteText, setNoteText] = useState('');
  const [notePublic, setNotePublic] = useState(true);
  const [worklogDesc, setWorklogDesc] = useState('');
  const [worklogTime, setWorklogTime] = useState(30);
  const [worklogBillable, setWorklogBillable] = useState(false);
  const [showCannedMenu, setShowCannedMenu] = useState(false);
  const [editingField, setEditingField] = useState<string | null>(null);

  if (!incident) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400">
        <div className="text-center">
          <AlertTriangle size={40} className="mx-auto mb-3 text-gray-300" />
          <p>Incident not found</p>
        </div>
      </div>
    );
  }

  const incidentNotes = notes.filter(n => n.incidentId === incident.id);
  const incidentWorklogs = worklogs.filter(w => w.incidentId === incident.id);
  const incidentAuditLogs = auditLogs.filter(a => a.entityId === incident.id);
  const requester = users.find(u => u.id === incident.requesterId);
  const assignee = users.find(u => u.id === incident.assignedToId);
  const group = groups.find(g => g.id === incident.assignedGroupId);
  const sla = slas.find(s => s.id === incident.slaId);
  const totalWorkTime = incidentWorklogs.reduce((acc, w) => acc + w.timeSpentMinutes, 0);

  const slaPercent = incident.dueByTime
    ? calcSLAPercentage(incident.createdAt, incident.dueByTime)
    : 0;

  const handleStatusChange = (status: IncidentStatus) => {
    updateIncident(incident.id, { status });
  };

  const handleAddNote = () => {
    if (!noteText.trim()) return;
    addNote({ incidentId: incident.id, content: noteText, isPublic: notePublic, authorId: currentUserId });
    setNoteText('');
  };

  const handleAddWorklog = () => {
    if (!worklogDesc.trim()) return;
    addWorklog({
      incidentId: incident.id, description: worklogDesc,
      timeSpentMinutes: worklogTime, isBillable: worklogBillable,
      technicianId: currentUserId,
    });
    setWorklogDesc('');
    setWorklogTime(30);
  };

  const TABS: { id: Tab; label: string; count?: number }[] = [
    { id: 'details', label: 'Details' },
    { id: 'notes', label: 'Notes', count: incidentNotes.length },
    { id: 'worklogs', label: 'Time Log', count: incidentWorklogs.length },
    { id: 'linked', label: 'Linked Items' },
    { id: 'history', label: 'History', count: incidentAuditLogs.length },
  ];

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
        <div className="flex items-start gap-4">
          <button
            onClick={() => setActiveModule('incidents')}
            className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mt-0.5 flex-shrink-0"
          >
            <ArrowLeft size={16} />
          </button>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-1.5 flex-wrap">
              <span className="text-sm font-mono text-blue-600 font-semibold">{incident.displayId}</span>
              <PriorityBadge priority={incident.priority} />
              <StatusBadge status={incident.status} />
              <SLABadge status={incident.slaStatus} />
            </div>
            <h1 className="text-lg font-bold text-gray-900 leading-tight">{incident.title}</h1>
            <div className="flex items-center gap-4 mt-1.5 text-xs text-gray-400">
              <span>Created {formatRelativeTime(incident.createdAt)}</span>
              <span>•</span>
              <span>Last updated {formatRelativeTime(incident.updatedAt)}</span>
              <span>•</span>
              <span>Source: <span className="capitalize">{incident.source}</span></span>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            {/* Status Actions */}
            <div className="flex items-center gap-1">
              {STATUS_TRANSITIONS[incident.status]?.map(nextStatus => (
                <button
                  key={nextStatus}
                  onClick={() => handleStatusChange(nextStatus)}
                  className={cn(
                    'text-xs px-3 py-1.5 rounded-lg font-medium border transition-colors',
                    nextStatus === 'resolved' ? 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100' :
                    nextStatus === 'closed' ? 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100' :
                    'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100'
                  )}
                >
                  {nextStatus === 'in_progress' ? 'Start Work' :
                   nextStatus === 'resolved' ? '✓ Resolve' :
                   nextStatus === 'closed' ? 'Close' :
                   nextStatus === 'pending' ? 'Set Pending' :
                   nextStatus.replace('_', ' ')}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-1.5 text-sm text-gray-600 border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-50">
              <MoreHorizontal size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* SLA Bar */}
      {incident.dueByTime && (
        <div className={cn('px-6 py-2 text-xs flex items-center gap-3 flex-shrink-0',
          incident.slaStatus === 'overdue' ? 'bg-red-50 border-b border-red-100' :
          incident.slaStatus === 'due_soon' ? 'bg-yellow-50 border-b border-yellow-100' :
          'bg-green-50 border-b border-green-100'
        )}>
          <span className={cn('font-semibold',
            incident.slaStatus === 'overdue' ? 'text-red-700' :
            incident.slaStatus === 'due_soon' ? 'text-yellow-700' : 'text-green-700'
          )}>
            {sla?.name || 'SLA Policy'}
          </span>
          <div className="flex-1 h-2 bg-white/80 rounded-full overflow-hidden border border-gray-200">
            <div
              className={cn('h-full rounded-full transition-all duration-500',
                incident.slaStatus === 'overdue' ? 'bg-red-500' :
                incident.slaStatus === 'due_soon' ? 'bg-yellow-500' : 'bg-green-500'
              )}
              style={{ width: `${Math.min(100, slaPercent)}%` }}
            />
          </div>
          <span className={cn(incident.slaStatus === 'overdue' ? 'text-red-700' : 'text-gray-600')}>
            Due: {formatDateTime(incident.dueByTime)}
          </span>
        </div>
      )}

      {/* Body */}
      <div className="flex-1 overflow-hidden flex gap-0">
        {/* Main Panel */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Tabs */}
          <div className="bg-white border-b border-gray-200 px-6 flex-shrink-0">
            <div className="flex gap-0">
              {TABS.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors',
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-200'
                  )}
                >
                  {tab.label}
                  {tab.count !== undefined && tab.count > 0 && (
                    <span className="bg-gray-100 text-gray-600 text-xs rounded-full px-1.5 py-0.5 font-semibold">
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {/* DETAILS TAB */}
            {activeTab === 'details' && (
              <div className="space-y-4">
                {/* Description */}
                <div className="bg-white rounded-xl border border-gray-200 p-5">
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">Description</h3>
                  <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">{incident.description}</p>
                </div>

                {/* Tags */}
                {incident.tags.length > 0 && (
                  <div className="bg-white rounded-xl border border-gray-200 p-4">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Tag size={14} className="text-gray-400" />
                      {incident.tags.map(tag => (
                        <span key={tag} className="bg-blue-50 text-blue-700 border border-blue-200 rounded-full px-2.5 py-0.5 text-xs font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Time Summary */}
                {totalWorkTime > 0 && (
                  <div className="bg-white rounded-xl border border-gray-200 p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Timer size={15} className="text-blue-500" />
                        <span className="font-medium">Total Time Logged:</span>
                        <span className="font-bold text-gray-900">
                          {Math.floor(totalWorkTime / 60)}h {totalWorkTime % 60}m
                        </span>
                      </div>
                      <button
                        onClick={() => setActiveTab('worklogs')}
                        className="text-xs text-blue-600 hover:text-blue-700"
                      >
                        View worklogs →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* NOTES TAB */}
            {activeTab === 'notes' && (
              <div className="space-y-4">
                {/* Add Note */}
                <div className="bg-white rounded-xl border border-gray-200 p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-sm font-semibold text-gray-700">Add Note</span>
                    <div className="flex items-center gap-2 ml-auto">
                      <button
                        onClick={() => setShowCannedMenu(!showCannedMenu)}
                        className="text-xs text-blue-600 border border-blue-200 rounded px-2 py-1 hover:bg-blue-50"
                      >
                        Canned Response
                      </button>
                      <label className="flex items-center gap-1.5 text-xs text-gray-500 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notePublic}
                          onChange={e => setNotePublic(e.target.checked)}
                          className="rounded"
                        />
                        Public (visible to requester)
                      </label>
                    </div>
                  </div>
                  {showCannedMenu && (
                    <div className="mb-3 border border-gray-100 rounded-lg overflow-hidden">
                      {cannedResponses.map(cr => (
                        <button
                          key={cr.id}
                          onClick={() => { setNoteText(cr.content); setShowCannedMenu(false); }}
                          className="w-full text-left px-3 py-2 text-xs hover:bg-gray-50 border-b border-gray-50 last:border-0"
                        >
                          <div className="font-medium text-gray-700">{cr.name}</div>
                          <div className="text-gray-400 truncate">{cr.content.slice(0, 60)}...</div>
                        </button>
                      ))}
                    </div>
                  )}
                  <textarea
                    value={noteText}
                    onChange={e => setNoteText(e.target.value)}
                    placeholder={notePublic ? "Add a public note visible to the requester..." : "Add a private internal note..."}
                    rows={4}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <div className="flex justify-end mt-2">
                    <button
                      onClick={handleAddNote}
                      disabled={!noteText.trim()}
                      className="flex items-center gap-2 bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed font-medium transition-colors"
                    >
                      <Send size={14} /> Add Note
                    </button>
                  </div>
                </div>

                {/* Notes list */}
                {incidentNotes.map(note => {
                  const author = users.find(u => u.id === note.authorId);
                  return (
                    <div key={note.id} className={cn('bg-white rounded-xl border p-4',
                      note.isPublic ? 'border-green-200 bg-green-50/20' : 'border-gray-200'
                    )}>
                      <div className="flex items-center gap-3 mb-3">
                        <Avatar name={author?.displayName || 'Unknown'} id={note.authorId} size="xs" />
                        <div>
                          <span className="text-sm font-semibold text-gray-800">{author?.displayName}</span>
                          <span className="text-xs text-gray-400 ml-2">{formatRelativeTime(note.createdAt)}</span>
                        </div>
                        <span className={cn('ml-auto text-xs px-2 py-0.5 rounded-full',
                          note.isPublic ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                        )}>
                          {note.isPublic ? 'Public' : 'Private'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{note.content}</p>
                    </div>
                  );
                })}
                {incidentNotes.length === 0 && (
                  <div className="text-center py-8 text-gray-400">
                    <MessageSquare size={32} className="mx-auto mb-2 opacity-30" />
                    <p className="text-sm">No notes yet. Add the first note above.</p>
                  </div>
                )}
              </div>
            )}

            {/* WORKLOGS TAB */}
            {activeTab === 'worklogs' && (
              <div className="space-y-4">
                {/* Add Worklog */}
                <div className="bg-white rounded-xl border border-gray-200 p-4">
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">Log Time</h3>
                  <textarea
                    value={worklogDesc}
                    onChange={e => setWorklogDesc(e.target.value)}
                    placeholder="Describe what work was done..."
                    rows={3}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
                  />
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Timer size={15} className="text-gray-400" />
                      <span className="text-sm text-gray-600">Time spent:</span>
                      <input
                        type="number"
                        value={worklogTime}
                        onChange={e => setWorklogTime(parseInt(e.target.value) || 0)}
                        className="w-20 text-sm border border-gray-200 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        min={0}
                      />
                      <span className="text-sm text-gray-500">minutes</span>
                    </div>
                    <label className="flex items-center gap-1.5 text-sm text-gray-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={worklogBillable}
                        onChange={e => setWorklogBillable(e.target.checked)}
                        className="rounded"
                      />
                      <DollarSign size={13} /> Billable
                    </label>
                    <button
                      onClick={handleAddWorklog}
                      disabled={!worklogDesc.trim()}
                      className="ml-auto flex items-center gap-2 bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-40 font-medium transition-colors"
                    >
                      <Plus size={14} /> Log Time
                    </button>
                  </div>
                </div>

                {/* Total summary */}
                <div className="bg-blue-50 rounded-xl border border-blue-200 p-4 flex items-center gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-700">{Math.floor(totalWorkTime / 60)}h {totalWorkTime % 60}m</div>
                    <div className="text-xs text-blue-600">Total Time</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-700">{incidentWorklogs.filter(w => w.isBillable).length}</div>
                    <div className="text-xs text-green-600">Billable Entries</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-700">{incidentWorklogs.length}</div>
                    <div className="text-xs text-gray-500">Log Entries</div>
                  </div>
                </div>

                {/* Worklogs */}
                {incidentWorklogs.map(wl => {
                  const tech = users.find(u => u.id === wl.technicianId);
                  return (
                    <div key={wl.id} className="bg-white rounded-xl border border-gray-200 p-4">
                      <div className="flex items-center gap-3 mb-2">
                        <Avatar name={tech?.displayName || 'Unknown'} id={wl.technicianId} size="xs" />
                        <span className="text-sm font-semibold text-gray-800">{tech?.displayName}</span>
                        <span className="text-xs text-gray-400">{formatRelativeTime(wl.executedTime)}</span>
                        <div className="ml-auto flex items-center gap-2">
                          <span className="text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200 rounded-full px-2.5 py-0.5">
                            {Math.floor(wl.timeSpentMinutes / 60)}h {wl.timeSpentMinutes % 60}m
                          </span>
                          {wl.isBillable && (
                            <span className="text-xs text-green-700 bg-green-50 border border-green-200 rounded-full px-2.5 py-0.5">Billable</span>
                          )}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">{wl.description}</p>
                    </div>
                  );
                })}
                {incidentWorklogs.length === 0 && (
                  <div className="text-center py-8 text-gray-400">
                    <Clock size={32} className="mx-auto mb-2 opacity-30" />
                    <p className="text-sm">No time logged yet.</p>
                  </div>
                )}
              </div>
            )}

            {/* LINKED ITEMS TAB */}
            {activeTab === 'linked' && (
              <div className="space-y-4">
                <div className="bg-white rounded-xl border border-gray-200 p-5">
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">Linked Problems</h3>
                  {incident.linkedProblems.length > 0 ? (
                    incident.linkedProblems.map(id => (
                      <div key={id} className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg">
                        <AlertTriangle size={15} className="text-orange-500" />
                        <span className="text-sm font-mono text-gray-600">{id}</span>
                        <span className="text-sm text-gray-500">VPN Connectivity Issues - Root Cause Investigation</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-400">No linked problems</p>
                  )}
                  <button className="mt-3 text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                    <Plus size={12} /> Link Problem
                  </button>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-5">
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">Linked Changes</h3>
                  {incident.linkedChanges.length > 0 ? (
                    incident.linkedChanges.map(id => (
                      <div key={id} className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg">
                        <FileText size={15} className="text-blue-500" />
                        <span className="text-sm font-mono text-gray-600">{id}</span>
                        <span className="text-sm text-gray-500">Database Server CPU Optimization</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-400">No linked changes</p>
                  )}
                  <button className="mt-3 text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                    <Plus size={12} /> Link Change
                  </button>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-5">
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">Linked Assets</h3>
                  {incident.linkedAssets.length > 0 ? (
                    incident.linkedAssets.map(id => {
                      const asset = useStore.getState().assets.find(a => a.id === id);
                      return asset ? (
                        <div key={id} className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg">
                          <span className="text-lg">💻</span>
                          <div>
                            <div className="text-sm font-medium text-gray-700">{asset.name}</div>
                            <div className="text-xs text-gray-400">{asset.displayId} · {asset.type}</div>
                          </div>
                        </div>
                      ) : null;
                    })
                  ) : (
                    <p className="text-sm text-gray-400">No linked assets</p>
                  )}
                </div>
              </div>
            )}

            {/* HISTORY TAB */}
            {activeTab === 'history' && (
              <div className="space-y-2">
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200" />
                  {incidentAuditLogs.map((log, i) => {
                    const actor = users.find(u => u.id === log.changedById);
                    return (
                      <div key={log.id} className="relative flex gap-4 pb-4">
                        <div className="h-8 w-8 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center flex-shrink-0 z-10">
                          <History size={12} className="text-gray-400" />
                        </div>
                        <div className="flex-1 bg-white rounded-xl border border-gray-200 p-3">
                          <div className="flex items-center gap-2 text-xs">
                            <span className="font-semibold text-gray-800">{actor?.displayName || 'System'}</span>
                            <span className="text-gray-400 capitalize">{log.action.replace('_', ' ')}</span>
                            <span className="text-gray-400 ml-auto">{formatRelativeTime(log.timestamp)}</span>
                          </div>
                          {log.changes.map((change, ci) => (
                            <div key={ci} className="mt-1.5 text-xs text-gray-500">
                              <span className="font-medium">{change.field}:</span>{' '}
                              <span className="line-through text-red-400">{String(change.oldValue || '—')}</span>
                              {' → '}
                              <span className="text-green-600 font-medium">{String(change.newValue)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                  {/* Created event */}
                  <div className="relative flex gap-4">
                    <div className="h-8 w-8 rounded-full bg-blue-50 border-2 border-blue-200 flex items-center justify-center flex-shrink-0 z-10">
                      <Plus size={12} className="text-blue-500" />
                    </div>
                    <div className="flex-1 bg-blue-50 rounded-xl border border-blue-200 p-3">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-semibold text-gray-800">Incident Created</span>
                        <span className="text-gray-400">via {incident.source}</span>
                        <span className="text-gray-400 ml-auto">{formatDateTime(incident.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Properties Panel */}
        <div className="w-72 bg-white border-l border-gray-200 overflow-y-auto flex-shrink-0 p-5 space-y-5">
          {/* Assignment */}
          <div>
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Assignment</h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-gray-500 block mb-1.5">Assigned To</label>
                <select
                  value={incident.assignedToId || ''}
                  onChange={e => updateIncident(incident.id, { assignedToId: e.target.value || undefined })}
                  className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
                >
                  <option value="">Unassigned</option>
                  {useStore.getState().users.filter(u => u.role !== 'end_user').map(u => (
                    <option key={u.id} value={u.id}>{u.displayName}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1.5">Group</label>
                <select
                  value={incident.assignedGroupId || ''}
                  onChange={e => updateIncident(incident.id, { assignedGroupId: e.target.value || undefined })}
                  className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
                >
                  <option value="">No Group</option>
                  {useStore.getState().groups.map(g => (
                    <option key={g.id} value={g.id}>{g.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Priority & Impact */}
          <div>
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Classification</h4>
            <div className="space-y-3">
              {[
                { label: 'Priority', field: 'priority', opts: ['critical', 'high', 'medium', 'low'] },
                { label: 'Urgency', field: 'urgency', opts: ['critical', 'high', 'medium', 'low'] },
                { label: 'Impact', field: 'impact', opts: ['extensive', 'significant', 'moderate', 'minor'] },
              ].map(({ label, field, opts }) => (
                <div key={field}>
                  <label className="text-xs text-gray-500 block mb-1.5">{label}</label>
                  <select
                    value={(incident as unknown as Record<string, string>)[field]}
                    onChange={e => updateIncident(incident.id, { [field]: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
                  >
                    {opts.map(o => <option key={o} value={o}>{o.charAt(0).toUpperCase() + o.slice(1)}</option>)}
                  </select>
                </div>
              ))}
            </div>
          </div>

          {/* Category */}
          <div>
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Categorization</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Category</span>
                <span className="font-medium text-gray-800">{incident.category}</span>
              </div>
              {incident.subCategory && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Sub-Category</span>
                  <span className="font-medium text-gray-800">{incident.subCategory}</span>
                </div>
              )}
              {incident.item && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Item</span>
                  <span className="font-medium text-gray-800">{incident.item}</span>
                </div>
              )}
            </div>
          </div>

          {/* Requester Info */}
          <div>
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Requester</h4>
            {requester && (
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <Avatar name={requester.displayName} id={requester.id} size="md" />
                <div>
                  <div className="text-sm font-semibold text-gray-900">{requester.displayName}</div>
                  <div className="text-xs text-gray-500">{requester.email}</div>
                  <div className="text-xs text-gray-400">{requester.department}</div>
                </div>
              </div>
            )}
          </div>

          {/* Dates */}
          <div>
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Timeline</h4>
            <div className="space-y-2 text-xs">
              {[
                { label: 'Created', value: formatDateTime(incident.createdAt) },
                { label: 'Updated', value: formatDateTime(incident.updatedAt) },
                { label: 'Due By', value: incident.dueByTime ? formatDateTime(incident.dueByTime) : '—' },
                { label: 'Resolved', value: incident.resolvedAt ? formatDateTime(incident.resolvedAt) : '—' },
                { label: 'Closed', value: incident.closedAt ? formatDateTime(incident.closedAt) : '—' },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between">
                  <span className="text-gray-400">{label}</span>
                  <span className="text-gray-700 font-medium text-right max-w-[160px]">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
