import React, { useState, useMemo } from 'react';
import {
  Search, Filter, Plus, List, LayoutGrid, Calendar as CalIcon,
  ChevronDown, SortAsc, Download, RefreshCw, ArrowUpDown,
  Ticket, Clock, User, Tag, MoreHorizontal, CheckCircle,
  AlertTriangle,
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import { cn, formatRelativeTime, formatDateTime } from '../../utils/helpers';
import { PriorityBadge, StatusBadge, SLABadge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';
import type { Incident, IncidentStatus, Priority } from '../../types';

const STATUS_OPTIONS: { value: string; label: string }[] = [
  { value: 'all', label: 'All Statuses' },
  { value: 'open', label: 'Open' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'pending', label: 'Pending' },
  { value: 'on_hold', label: 'On Hold' },
  { value: 'resolved', label: 'Resolved' },
  { value: 'closed', label: 'Closed' },
];

const PRIORITY_OPTIONS = [
  { value: 'all', label: 'All Priorities' },
  { value: 'critical', label: 'Critical' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
];

const SOURCE_ICONS: Record<string, React.ReactNode> = {
  email: <span title="Email" className="text-blue-400">✉</span>,
  portal: <span title="Portal" className="text-green-400">🌐</span>,
  phone: <span title="Phone" className="text-orange-400">📞</span>,
  chat: <span title="Chat" className="text-purple-400">💬</span>,
  api: <span title="API" className="text-gray-400">⚙</span>,
  auto: <span title="Auto" className="text-teal-400">⚡</span>,
};

function KanbanColumn({ title, status, incidents, onSelect, color }: {
  title: string; status: string; incidents: Incident[];
  onSelect: (id: string) => void; color: string;
}) {
  return (
    <div className="flex-shrink-0 w-72">
      <div className={cn('flex items-center justify-between mb-3 px-3 py-2 rounded-lg', color)}>
        <span className="text-sm font-semibold">{title}</span>
        <span className="text-xs font-bold bg-white/50 rounded-full px-2 py-0.5">{incidents.length}</span>
      </div>
      <div className="space-y-2 min-h-[200px]">
        {incidents.map(inc => (
          <button
            key={inc.id}
            onClick={() => onSelect(inc.id)}
            className="w-full text-left bg-white border border-gray-200 rounded-lg p-3 hover:shadow-md transition-all hover:border-blue-300 group"
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <span className="text-xs text-gray-400 font-mono">{inc.displayId}</span>
              <PriorityBadge priority={inc.priority} />
            </div>
            <p className="text-sm font-medium text-gray-800 line-clamp-2 mb-2">{inc.title}</p>
            <div className="flex items-center justify-between">
              <SLABadge status={inc.slaStatus} />
              <span className="text-xs text-gray-400">{formatRelativeTime(inc.updatedAt)}</span>
            </div>
            {inc.assignedToId && (
              <div className="mt-2 pt-2 border-t border-gray-100 flex items-center gap-1.5">
                <div className="h-5 w-5 rounded-full bg-blue-500 flex items-center justify-center text-[9px] text-white font-bold">
                  {inc.assignedToId === 'u2' ? 'SK' : inc.assignedToId === 'u4' ? 'PS' : 'MJ'}
                </div>
                <span className="text-xs text-gray-500">
                  {inc.assignedToId === 'u2' ? 'Sarah Kim' : inc.assignedToId === 'u4' ? 'Priya Sharma' : 'Marcus Johnson'}
                </span>
              </div>
            )}
          </button>
        ))}
        {incidents.length === 0 && (
          <div className="flex items-center justify-center h-24 border-2 border-dashed border-gray-200 rounded-lg text-sm text-gray-300">
            No tickets
          </div>
        )}
      </div>
    </div>
  );
}

export function IncidentList() {
  const { incidents, selectIncident, setActiveModule, incidentFilter, setIncidentFilter, users } = useStore();
  const [searchQ, setSearchQ] = useState('');
  const [sortBy, setSortBy] = useState<'createdAt' | 'priority' | 'dueByTime'>('createdAt');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const PRIORITY_ORDER: Record<string, number> = { critical: 0, high: 1, medium: 2, low: 3 };

  const filtered = useMemo(() => {
    let list = [...incidents];
    if (incidentFilter.status !== 'all') list = list.filter(i => i.status === incidentFilter.status);
    if (incidentFilter.priority !== 'all') list = list.filter(i => i.priority === incidentFilter.priority);
    if (searchQ) {
      const q = searchQ.toLowerCase();
      list = list.filter(i =>
        i.title.toLowerCase().includes(q) ||
        i.displayId.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q)
      );
    }
    list.sort((a, b) => {
      let diff = 0;
      if (sortBy === 'createdAt') diff = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      else if (sortBy === 'priority') diff = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
      else if (sortBy === 'dueByTime') {
        const aT = a.dueByTime ? new Date(a.dueByTime).getTime() : Infinity;
        const bT = b.dueByTime ? new Date(b.dueByTime).getTime() : Infinity;
        diff = aT - bT;
      }
      return sortDir === 'desc' ? -diff : diff;
    });
    return list;
  }, [incidents, incidentFilter, searchQ, sortBy, sortDir]);

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const toggleSort = (field: typeof sortBy) => {
    if (sortBy === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortBy(field); setSortDir('desc'); }
  };

  const getAssignee = (id?: string) => id ? users.find(u => u.id === id) : undefined;

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Toolbar */}
      <div className="bg-white border-b border-gray-200 px-6 py-3 flex-shrink-0">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            {/* Search */}
            <div className="relative flex-1 max-w-sm">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                value={searchQ}
                onChange={e => setSearchQ(e.target.value)}
                placeholder="Search by ID, title, category..."
                className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
              />
            </div>

            {/* Status Filter */}
            <select
              value={incidentFilter.status}
              onChange={e => setIncidentFilter({ status: e.target.value })}
              className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {STATUS_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>

            {/* Priority Filter */}
            <select
              value={incidentFilter.priority}
              onChange={e => setIncidentFilter({ priority: e.target.value })}
              className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {PRIORITY_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>

            <span className="text-xs text-gray-400 font-medium flex-shrink-0">
              {filtered.length} incidents
            </span>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {/* View toggles */}
            <div className="flex rounded-lg border border-gray-200 overflow-hidden">
              {(['list', 'kanban'] as const).map(v => (
                <button
                  key={v}
                  onClick={() => setIncidentFilter({ view: v })}
                  className={cn(
                    'px-3 py-1.5 text-xs font-medium transition-colors',
                    incidentFilter.view === v ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'
                  )}
                >
                  {v === 'list' ? <List size={14} /> : <LayoutGrid size={14} />}
                </button>
              ))}
            </div>

            <button
              onClick={() => setActiveModule('new_incident')}
              className="flex items-center gap-1.5 bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <Plus size={15} /> New Incident
            </button>
          </div>
        </div>

        {/* Bulk actions */}
        {selectedIds.size > 0 && (
          <div className="flex items-center gap-3 mt-3 pt-3 border-t border-gray-100">
            <span className="text-sm text-gray-600 font-medium">{selectedIds.size} selected</span>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">Assign</button>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">Change Priority</button>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">Change Status</button>
            <button className="text-sm text-red-500 hover:text-red-600 font-medium">Delete</button>
          </div>
        )}
      </div>

      {/* Content */}
      {incidentFilter.view === 'kanban' ? (
        <div className="flex-1 overflow-auto p-6">
          <div className="flex gap-4 min-w-max">
            {[
              { status: 'open', title: 'Open', color: 'bg-blue-50 text-blue-700' },
              { status: 'in_progress', title: 'In Progress', color: 'bg-purple-50 text-purple-700' },
              { status: 'pending', title: 'Pending', color: 'bg-yellow-50 text-yellow-700' },
              { status: 'on_hold', title: 'On Hold', color: 'bg-gray-100 text-gray-600' },
              { status: 'resolved', title: 'Resolved', color: 'bg-green-50 text-green-700' },
            ].map(col => (
              <KanbanColumn
                key={col.status}
                title={col.title}
                status={col.status}
                color={col.color}
                incidents={filtered.filter(i => i.status === col.status)}
                onSelect={selectIncident}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-auto">
          {/* Table Header */}
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200 sticky top-0 z-10">
              <tr>
                <th className="pl-6 pr-3 py-3 text-left">
                  <input type="checkbox" className="rounded border-gray-300"
                    onChange={(e) => {
                      if (e.target.checked) setSelectedIds(new Set(filtered.map(i => i.id)));
                      else setSelectedIds(new Set());
                    }}
                  />
                </th>
                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  <button onClick={() => toggleSort('priority')} className="flex items-center gap-1 hover:text-gray-700">
                    ID / Priority <ArrowUpDown size={11} />
                  </button>
                </th>
                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Title</th>
                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">SLA</th>
                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Assigned To</th>
                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  <button onClick={() => toggleSort('createdAt')} className="flex items-center gap-1 hover:text-gray-700">
                    Created <ArrowUpDown size={11} />
                  </button>
                </th>
                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  <button onClick={() => toggleSort('dueByTime')} className="flex items-center gap-1 hover:text-gray-700">
                    Due By <ArrowUpDown size={11} />
                  </button>
                </th>
                <th className="px-3 py-3" />
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {filtered.map((incident) => {
                const assignee = getAssignee(incident.assignedToId);
                return (
                  <tr
                    key={incident.id}
                    className={cn(
                      'hover:bg-blue-50/30 transition-colors cursor-pointer group',
                      selectedIds.has(incident.id) && 'bg-blue-50'
                    )}
                    onClick={() => selectIncident(incident.id)}
                  >
                    <td className="pl-6 pr-3 py-3.5" onClick={e => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={selectedIds.has(incident.id)}
                        onChange={() => toggleSelect(incident.id)}
                        className="rounded border-gray-300"
                      />
                    </td>
                    <td className="px-3 py-3.5">
                      <div className="flex flex-col gap-1">
                        <span className="text-xs text-gray-400 font-mono">{incident.displayId}</span>
                        <PriorityBadge priority={incident.priority} />
                      </div>
                    </td>
                    <td className="px-3 py-3.5 max-w-xs">
                      <div>
                        <div className="text-sm font-medium text-gray-900 line-clamp-1 group-hover:text-blue-700">
                          {incident.title}
                        </div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-xs text-gray-400">{SOURCE_ICONS[incident.source]}</span>
                          {incident.tags.slice(0, 2).map(t => (
                            <span key={t} className="text-xs bg-gray-100 text-gray-500 rounded px-1.5 py-0.5">{t}</span>
                          ))}
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3.5">
                      <StatusBadge status={incident.status} />
                    </td>
                    <td className="px-3 py-3.5">
                      <SLABadge status={incident.slaStatus} />
                    </td>
                    <td className="px-3 py-3.5">
                      <div className="text-sm text-gray-700">{incident.category}</div>
                      {incident.subCategory && <div className="text-xs text-gray-400">{incident.subCategory}</div>}
                    </td>
                    <td className="px-3 py-3.5">
                      {assignee ? (
                        <div className="flex items-center gap-2">
                          <Avatar name={assignee.displayName} id={assignee.id} size="xs" />
                          <span className="text-sm text-gray-700 truncate max-w-[100px]">{assignee.firstName}</span>
                        </div>
                      ) : (
                        <span className="text-xs text-gray-400 italic">Unassigned</span>
                      )}
                    </td>
                    <td className="px-3 py-3.5">
                      <span className="text-xs text-gray-500">{formatRelativeTime(incident.createdAt)}</span>
                    </td>
                    <td className="px-3 py-3.5">
                      <span className={cn('text-xs', incident.slaStatus === 'overdue' ? 'text-red-600 font-medium' : 'text-gray-500')}>
                        {incident.dueByTime ? formatDateTime(incident.dueByTime) : '—'}
                      </span>
                    </td>
                    <td className="px-3 py-3.5" onClick={e => e.stopPropagation()}>
                      <button className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-gray-600 transition-all">
                        <MoreHorizontal size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={10} className="py-16 text-center">
                    <Ticket size={32} className="mx-auto text-gray-200 mb-3" />
                    <p className="text-gray-400 font-medium">No incidents found</p>
                    <p className="text-gray-300 text-sm mt-1">Try adjusting your filters</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
