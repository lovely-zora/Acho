import React, { useState } from 'react';
import {
  Bell, Search, Sun, Moon, Plus, X, ChevronDown,
  Ticket, Package, AlertTriangle, CheckCircle, Clock,
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import { cn, formatRelativeTime } from '../../utils/helpers';

const BREADCRUMB_MAP: Record<string, string[]> = {
  dashboard: ['Home'],
  incidents: ['Service Desk', 'Incidents'],
  incident_detail: ['Service Desk', 'Incidents', 'Detail'],
  new_incident: ['Service Desk', 'Incidents', 'New Incident'],
  assets: ['Asset Management', 'Assets'],
  asset_detail: ['Asset Management', 'Assets', 'Detail'],
  new_asset: ['Asset Management', 'Assets', 'New Asset'],
  cmdb: ['Asset Management', 'CMDB'],
  software_licenses: ['Asset Management', 'Software Licenses'],
  purchase_orders: ['Asset Management', 'Purchase Orders'],
  contracts: ['Asset Management', 'Contracts'],
  vendors: ['Asset Management', 'Vendors'],
  sla: ['Service Desk', 'SLA Policies'],
  business_rules: ['Service Desk', 'Business Rules'],
  canned_responses: ['Service Desk', 'Canned Responses'],
  reports: ['Analytics', 'Reports'],
  admin_users: ['Administration', 'Users & Groups'],
  admin_settings: ['Administration', 'Settings'],
  schema_viewer: ['Service Desk', 'Schema Viewer'],
};

const NOTIFICATION_ICONS: Record<string, React.ReactNode> = {
  sla_breach: <AlertTriangle size={16} className="text-red-500" />,
  assignment: <Ticket size={16} className="text-blue-500" />,
  comment: <Ticket size={16} className="text-purple-500" />,
  status_change: <CheckCircle size={16} className="text-green-500" />,
  approval: <Clock size={16} className="text-yellow-500" />,
  system: <Bell size={16} className="text-gray-500" />,
};

export function TopBar() {
  const {
    activeModule, darkMode, toggleDarkMode, notifications, searchOpen,
    setSearchOpen, searchQuery, setSearchQuery, notificationsOpen,
    setNotificationsOpen, markAllNotificationsRead, markNotificationRead,
    setActiveModule, selectIncident,
    incidents, assets,
  } = useStore();

  const unreadCount = notifications.filter(n => !n.isRead).length;
  const breadcrumbs = BREADCRUMB_MAP[activeModule] || [activeModule];

  const [quickCreateOpen, setQuickCreateOpen] = useState(false);

  // Search results
  const searchResults = searchQuery.length > 1
    ? [
        ...incidents.filter(i =>
          i.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          i.displayId.toLowerCase().includes(searchQuery.toLowerCase())
        ).slice(0, 4).map(i => ({ type: 'incident' as const, id: i.id, displayId: i.displayId, title: i.title })),
        ...assets.filter(a =>
          a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.displayId.toLowerCase().includes(searchQuery.toLowerCase())
        ).slice(0, 3).map(a => ({ type: 'asset' as const, id: a.id, displayId: a.displayId, title: a.name })),
      ]
    : [];

  return (
    <header className="flex h-14 items-center justify-between border-b border-gray-200 bg-white px-6 gap-4 flex-shrink-0 relative z-30">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-1 text-sm text-gray-500 min-w-0">
        {breadcrumbs.map((crumb, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span className="text-gray-300">/</span>}
            <span className={cn(
              i === breadcrumbs.length - 1 ? 'text-gray-900 font-semibold' : 'text-gray-500'
            )}>{crumb}</span>
          </React.Fragment>
        ))}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2 flex-shrink-0">
        {/* Global Search */}
        <div className="relative">
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm text-gray-500 hover:bg-gray-100 transition-colors w-52"
          >
            <Search size={14} />
            <span>Search incidents, assets...</span>
            <kbd className="ml-auto text-xs bg-gray-200 text-gray-500 px-1.5 py-0.5 rounded font-mono">⌘K</kbd>
          </button>
          {searchOpen && (
            <div className="absolute right-0 top-full mt-1 w-96 rounded-xl border border-gray-200 bg-white shadow-2xl z-50">
              <div className="flex items-center gap-2 p-3 border-b border-gray-100">
                <Search size={16} className="text-gray-400 flex-shrink-0" />
                <input
                  autoFocus
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search incidents, assets, users..."
                  className="flex-1 text-sm outline-none text-gray-900 placeholder-gray-400"
                />
                <button onClick={() => { setSearchOpen(false); setSearchQuery(''); }}>
                  <X size={14} className="text-gray-400 hover:text-gray-600" />
                </button>
              </div>
              {searchResults.length > 0 ? (
                <div className="py-2 max-h-80 overflow-y-auto">
                  {searchResults.map(r => (
                    <button
                      key={r.id}
                      onClick={() => {
                        if (r.type === 'incident') { selectIncident(r.id); }
                        else { useStore.getState().selectAsset(r.id); }
                        setSearchOpen(false); setSearchQuery('');
                      }}
                      className="flex items-center gap-3 w-full px-4 py-2.5 hover:bg-gray-50 text-left transition-colors"
                    >
                      {r.type === 'incident'
                        ? <Ticket size={16} className="text-blue-500 flex-shrink-0" />
                        : <Package size={16} className="text-green-500 flex-shrink-0" />
                      }
                      <div className="min-w-0">
                        <div className="text-xs text-gray-400">{r.displayId}</div>
                        <div className="text-sm text-gray-900 truncate font-medium">{r.title}</div>
                      </div>
                    </button>
                  ))}
                </div>
              ) : searchQuery.length > 1 ? (
                <div className="p-8 text-center text-sm text-gray-400">No results found</div>
              ) : (
                <div className="p-4">
                  <div className="text-xs text-gray-400 mb-2 font-medium">Quick Links</div>
                  {[
                    { label: 'All Incidents', module: 'incidents', icon: <Ticket size={14} /> },
                    { label: 'All Assets', module: 'assets', icon: <Package size={14} /> },
                  ].map(link => (
                    <button
                      key={link.module}
                      onClick={() => { setActiveModule(link.module as Parameters<typeof setActiveModule>[0]); setSearchOpen(false); }}
                      className="flex items-center gap-2 w-full p-2 rounded-lg hover:bg-gray-50 text-sm text-gray-700 transition-colors"
                    >
                      <span className="text-gray-400">{link.icon}</span>
                      {link.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Quick Create */}
        <div className="relative">
          <button
            onClick={() => setQuickCreateOpen(!quickCreateOpen)}
            className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
          >
            <Plus size={15} />
            <span>New</span>
            <ChevronDown size={13} />
          </button>
          {quickCreateOpen && (
            <div className="absolute right-0 top-full mt-1 w-48 rounded-xl border border-gray-200 bg-white shadow-xl z-50 py-1">
              <button
                onClick={() => { setActiveModule('new_incident'); setQuickCreateOpen(false); }}
                className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
              >
                <Ticket size={15} className="text-blue-500" /> New Incident
              </button>
              <button
                onClick={() => { setActiveModule('new_asset'); setQuickCreateOpen(false); }}
                className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
              >
                <Package size={15} className="text-green-500" /> New Asset
              </button>
            </div>
          )}
        </div>

        {/* Dark mode toggle */}
        <button
          onClick={toggleDarkMode}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors"
        >
          {darkMode ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors"
          >
            <Bell size={16} />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {notificationsOpen && (
            <div className="absolute right-0 top-full mt-1 w-96 rounded-xl border border-gray-200 bg-white shadow-2xl z-50">
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <h3 className="font-semibold text-gray-900">Notifications</h3>
                <div className="flex items-center gap-2">
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllNotificationsRead}
                      className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Mark all read
                    </button>
                  )}
                  <span className="text-xs text-gray-400">{unreadCount} unread</span>
                </div>
              </div>
              <div className="max-h-96 overflow-y-auto divide-y divide-gray-50">
                {notifications.slice(0, 10).map(n => (
                  <button
                    key={n.id}
                    onClick={() => markNotificationRead(n.id)}
                    className={cn(
                      'flex items-start gap-3 w-full p-4 text-left hover:bg-gray-50 transition-colors',
                      !n.isRead && 'bg-blue-50/50'
                    )}
                  >
                    <div className="mt-0.5 flex-shrink-0">
                      {NOTIFICATION_ICONS[n.type] || <Bell size={16} className="text-gray-400" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className={cn('text-sm font-medium text-gray-900 truncate', !n.isRead && 'text-blue-900')}>
                          {n.title}
                        </span>
                        {!n.isRead && <span className="h-2 w-2 rounded-full bg-blue-500 flex-shrink-0" />}
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{n.message}</p>
                      <p className="text-xs text-gray-400 mt-1">{formatRelativeTime(n.createdAt)}</p>
                    </div>
                  </button>
                ))}
              </div>
              <div className="p-3 border-t border-gray-100 text-center">
                <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
