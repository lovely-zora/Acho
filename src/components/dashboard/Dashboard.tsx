import React from 'react';
import {
  Ticket, Package, TrendingUp, TrendingDown, AlertTriangle,
  CheckCircle2, Clock, Users, BarChart3, Activity, Zap,
  ArrowRight, RefreshCw,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend, AreaChart, Area,
} from 'recharts';
import { useStore } from '../../store/useStore';
import { cn, formatRelativeTime, PRIORITY_CONFIG } from '../../utils/helpers';
import { PriorityBadge, StatusBadge, SLABadge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';

const INCIDENT_TREND_DATA = [
  { day: 'Mon', open: 12, resolved: 8, new: 15 },
  { day: 'Tue', open: 15, resolved: 12, new: 18 },
  { day: 'Wed', open: 18, resolved: 14, new: 11 },
  { day: 'Thu', open: 10, resolved: 16, new: 9 },
  { day: 'Fri', open: 14, resolved: 11, new: 13 },
  { day: 'Sat', open: 7, resolved: 9, new: 5 },
  { day: 'Sun', open: 5, resolved: 7, new: 4 },
];

const PRIORITY_PIE_DATA = [
  { name: 'Critical', value: 3, color: '#ef4444' },
  { name: 'High', value: 8, color: '#f97316' },
  { name: 'Medium', value: 15, color: '#eab308' },
  { name: 'Low', value: 12, color: '#3b82f6' },
];

const CATEGORY_DATA = [
  { name: 'Hardware', count: 12, resolved: 9 },
  { name: 'Software', count: 18, resolved: 14 },
  { name: 'Network', count: 8, resolved: 5 },
  { name: 'Email', count: 6, resolved: 6 },
  { name: 'Security', count: 4, resolved: 3 },
  { name: 'Database', count: 3, resolved: 2 },
];

const SLA_AREA_DATA = [
  { time: '00:00', compliance: 94 },
  { time: '04:00', compliance: 91 },
  { time: '08:00', compliance: 87 },
  { time: '10:00', compliance: 82 },
  { time: '12:00', compliance: 89 },
  { time: '14:00', compliance: 92 },
  { time: '16:00', compliance: 88 },
  { time: 'Now', compliance: 85 },
];

function KPICard({ title, value, subtitle, icon, trend, trendVal, color }: {
  title: string; value: string | number; subtitle?: string;
  icon: React.ReactNode; trend?: 'up' | 'down'; trendVal?: string; color: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
          {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
        </div>
        <div className={cn('flex h-12 w-12 items-center justify-center rounded-xl', color)}>
          {icon}
        </div>
      </div>
      {trendVal && (
        <div className={cn('flex items-center gap-1 mt-3 text-xs font-medium',
          trend === 'up' ? 'text-red-600' : 'text-green-600'
        )}>
          {trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {trendVal}
        </div>
      )}
    </div>
  );
}

export function Dashboard() {
  const { incidents, assets, setActiveModule, selectIncident, users } = useStore();

  const openIncidents = incidents.filter(i => i.status === 'open' || i.status === 'in_progress');
  const overdueIncidents = incidents.filter(i => i.slaStatus === 'overdue');
  const criticalIncidents = incidents.filter(i => i.priority === 'critical' && i.status !== 'closed' && i.status !== 'resolved');
  const resolvedToday = incidents.filter(i => i.resolvedAt &&
    new Date(i.resolvedAt).toDateString() === new Date().toDateString()
  );

  const activeAssets = assets.filter(a => a.status === 'in_use');
  const inRepairAssets = assets.filter(a => a.status === 'in_repair');

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">IT Service Desk Dashboard</h1>
          <p className="text-sm text-gray-500 mt-0.5">ACME Corporation — Real-time overview</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-xs text-green-600 bg-green-50 border border-green-200 rounded-full px-3 py-1">
            <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            Live
          </span>
          <button className="flex items-center gap-1.5 text-xs text-gray-500 border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-50 transition-colors">
            <RefreshCw size={12} />
            Refresh
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KPICard
          title="Open Incidents"
          value={openIncidents.length}
          subtitle="Requires attention"
          icon={<Ticket size={22} className="text-blue-600" />}
          color="bg-blue-50"
          trend="down"
          trendVal="3 fewer than yesterday"
        />
        <KPICard
          title="SLA Breaches"
          value={overdueIncidents.length}
          subtitle="Overdue resolution"
          icon={<AlertTriangle size={22} className="text-red-600" />}
          color="bg-red-50"
          trend="up"
          trendVal={`${overdueIncidents.length} incidents overdue`}
        />
        <KPICard
          title="Critical Alerts"
          value={criticalIncidents.length}
          subtitle="P1 active incidents"
          icon={<Zap size={22} className="text-orange-600" />}
          color="bg-orange-50"
          trend="up"
          trendVal="Immediate action required"
        />
        <KPICard
          title="Assets Managed"
          value={assets.length}
          subtitle={`${activeAssets.length} in use, ${inRepairAssets.length} in repair`}
          icon={<Package size={22} className="text-green-600" />}
          color="bg-green-50"
          trend="down"
          trendVal="All systems monitored"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {/* Incident Trend */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-gray-900">Incident Volume — Last 7 Days</h3>
              <p className="text-xs text-gray-400 mt-0.5">New vs. Resolved tickets</p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-blue-500" />New</span>
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-green-500" />Resolved</span>
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-orange-400" />Open</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={INCIDENT_TREND_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e5e7eb' }} />
              <Bar dataKey="new" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="resolved" fill="#22c55e" radius={[4, 4, 0, 0]} />
              <Bar dataKey="open" fill="#fb923c" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Priority Distribution */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-900 mb-1">Priority Distribution</h3>
          <p className="text-xs text-gray-400 mb-4">Active incidents by priority</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={PRIORITY_PIE_DATA} cx="50%" cy="50%" innerRadius={45} outerRadius={70}
                dataKey="value" paddingAngle={3}>
                {PRIORITY_PIE_DATA.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-1 mt-2">
            {PRIORITY_PIE_DATA.map(p => (
              <div key={p.name} className="flex items-center gap-1.5 text-xs text-gray-600">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: p.color }} />
                {p.name}: <strong>{p.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Second Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {/* SLA Compliance */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-gray-900">SLA Compliance</h3>
              <p className="text-xs text-gray-400">Today's performance</p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold text-green-600">85%</span>
              <p className="text-xs text-gray-400">vs 92% target</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={120}>
            <AreaChart data={SLA_AREA_DATA}>
              <defs>
                <linearGradient id="slaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="time" tick={{ fontSize: 10 }} />
              <YAxis domain={[70, 100]} tick={{ fontSize: 10 }} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Area type="monotone" dataKey="compliance" stroke="#22c55e" fill="url(#slaGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-green-50 p-2">
              <div className="text-lg font-bold text-green-700">24</div>
              <div className="text-xs text-green-600">Within SLA</div>
            </div>
            <div className="rounded-lg bg-yellow-50 p-2">
              <div className="text-lg font-bold text-yellow-700">3</div>
              <div className="text-xs text-yellow-600">Due Soon</div>
            </div>
            <div className="rounded-lg bg-red-50 p-2">
              <div className="text-lg font-bold text-red-700">2</div>
              <div className="text-xs text-red-600">Overdue</div>
            </div>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-900 mb-1">Incidents by Category</h3>
          <p className="text-xs text-gray-400 mb-4">This month's breakdown</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={CATEGORY_DATA} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis type="number" tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={65} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Bar dataKey="count" name="Total" fill="#dbeafe" radius={[0, 4, 4, 0]} />
              <Bar dataKey="resolved" name="Resolved" fill="#3b82f6" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Row: Recent Incidents + Technician Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent Critical Incidents */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Active Critical & High Incidents</h3>
            <button
              onClick={() => setActiveModule('incidents')}
              className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 font-medium"
            >
              View all <ArrowRight size={12} />
            </button>
          </div>
          <div className="space-y-2">
            {incidents.filter(i => (i.priority === 'critical' || i.priority === 'high') && i.status !== 'closed').slice(0, 5).map(incident => (
              <button
                key={incident.id}
                onClick={() => selectIncident(incident.id)}
                className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-100 text-left"
              >
                <PriorityBadge priority={incident.priority} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400 font-mono">{incident.displayId}</span>
                    <SLABadge status={incident.slaStatus} />
                  </div>
                  <div className="text-sm font-medium text-gray-800 truncate mt-0.5">{incident.title}</div>
                </div>
                <div className="flex flex-col items-end gap-1 flex-shrink-0">
                  <StatusBadge status={incident.status} />
                  <span className="text-xs text-gray-400">{formatRelativeTime(incident.createdAt)}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Technician Workload */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Technician Workload</h3>
            <Users size={16} className="text-gray-400" />
          </div>
          <div className="space-y-3">
            {users.filter(u => u.role === 'technician' || u.role === 'admin').map(tech => {
              const assigned = incidents.filter(i => i.assignedToId === tech.id && i.status !== 'closed' && i.status !== 'resolved');
              const critical = assigned.filter(i => i.priority === 'critical').length;
              return (
                <div key={tech.id} className="flex items-center gap-3">
                  <Avatar name={tech.displayName} id={tech.id} size="sm" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-800 truncate">{tech.firstName} {tech.lastName}</span>
                      <span className="text-xs font-bold text-gray-700">{assigned.length}</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full rounded-full bg-gray-100">
                      <div
                        className={cn('h-full rounded-full transition-all',
                          assigned.length > 5 ? 'bg-red-500' : assigned.length > 3 ? 'bg-yellow-500' : 'bg-green-500'
                        )}
                        style={{ width: `${Math.min(100, (assigned.length / 8) * 100)}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between mt-0.5">
                      <span className="text-xs text-gray-400">{tech.department}</span>
                      {critical > 0 && <span className="text-xs text-red-500 font-medium">{critical} critical</span>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Asset Stats */}
          <div className="mt-5 pt-4 border-t border-gray-100">
            <h4 className="text-sm font-semibold text-gray-700 mb-3">Asset Overview</h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'In Use', count: activeAssets.length, color: 'text-green-600 bg-green-50' },
                { label: 'In Repair', count: inRepairAssets.length, color: 'text-orange-600 bg-orange-50' },
                { label: 'Available', count: assets.filter(a => a.status === 'available').length, color: 'text-blue-600 bg-blue-50' },
                { label: 'Total Assets', count: assets.length, color: 'text-gray-700 bg-gray-50' },
              ].map(stat => (
                <div key={stat.label} className={cn('rounded-lg p-2.5 text-center', stat.color)}>
                  <div className="text-lg font-bold">{stat.count}</div>
                  <div className="text-xs font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
