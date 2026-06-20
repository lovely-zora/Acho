import {
  LayoutDashboard, Ticket, Package, Database, ChevronRight,
  ChevronLeft, Settings, Users, FileText, BarChart3, Cpu,
  ShoppingCart, FileCheck, Building2, Zap, MessagesSquare,
  BookOpen, Shield, Server, Network, HelpCircle,
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import { cn } from '../../utils/helpers';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: number | string;
  children?: NavItem[];
  module?: string;
}

const navSections: { title: string; items: NavItem[] }[] = [
  {
    title: 'Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} />, module: 'dashboard' },
    ],
  },
  {
    title: 'Service Desk',
    items: [
      {
        id: 'incidents', label: 'Incidents', icon: <Ticket size={18} />,
        badge: 7, module: 'incidents',
        children: [
          { id: 'incidents', label: 'All Incidents', icon: <ChevronRight size={14} />, module: 'incidents' },
          { id: 'new_incident', label: 'New Incident', icon: <ChevronRight size={14} />, module: 'new_incident' },
          { id: 'business_rules', label: 'Business Rules', icon: <ChevronRight size={14} />, module: 'business_rules' },
          { id: 'sla', label: 'SLA Policies', icon: <ChevronRight size={14} />, module: 'sla' },
          { id: 'canned_responses', label: 'Canned Responses', icon: <ChevronRight size={14} />, module: 'canned_responses' },
        ],
      },
      { id: 'schema_viewer', label: 'Schema Viewer', icon: <Database size={18} />, module: 'schema_viewer' },
    ],
  },
  {
    title: 'Asset Management',
    items: [
      {
        id: 'assets', label: 'Assets', icon: <Package size={18} />,
        module: 'assets',
        children: [
          { id: 'assets', label: 'All Assets', icon: <ChevronRight size={14} />, module: 'assets' },
          { id: 'new_asset', label: 'New Asset', icon: <ChevronRight size={14} />, module: 'new_asset' },
          { id: 'cmdb', label: 'CMDB', icon: <ChevronRight size={14} />, module: 'cmdb' },
        ],
      },
      { id: 'software_licenses', label: 'Software Licenses', icon: <Cpu size={18} />, module: 'software_licenses' },
      { id: 'purchase_orders', label: 'Purchase Orders', icon: <ShoppingCart size={18} />, module: 'purchase_orders' },
      { id: 'contracts', label: 'Contracts', icon: <FileCheck size={18} />, module: 'contracts' },
      { id: 'vendors', label: 'Vendors', icon: <Building2 size={18} />, module: 'vendors' },
    ],
  },
  {
    title: 'Analytics',
    items: [
      { id: 'reports', label: 'Reports & Analytics', icon: <BarChart3 size={18} />, module: 'reports' },
    ],
  },
  {
    title: 'Administration',
    items: [
      { id: 'admin_users', label: 'Users & Groups', icon: <Users size={18} />, module: 'admin_users' },
      { id: 'admin_settings', label: 'Settings', icon: <Settings size={18} />, module: 'admin_settings' },
    ],
  },
];

export function Sidebar() {
  const { activeModule, setActiveModule, sidebarCollapsed, toggleSidebar } = useStore();
  const [expandedItems, setExpandedItems] = React.useState<Set<string>>(new Set(['incidents', 'assets']));

  const toggleExpand = (id: string) => {
    setExpandedItems(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <aside
      className={cn(
        'flex flex-col bg-[#1e2a3b] text-white transition-all duration-300 flex-shrink-0 relative',
        sidebarCollapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="flex h-14 items-center border-b border-white/10 px-4 gap-3">
        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-400 to-blue-600">
          <Shield size={16} className="text-white" />
        </div>
        {!sidebarCollapsed && (
          <div className="min-w-0">
            <div className="text-sm font-bold text-white truncate">ServiceDesk Plus</div>
            <div className="text-xs text-blue-300 truncate">Cloud Enterprise</div>
          </div>
        )}
      </div>

      {/* Collapse toggle */}
      <button
        onClick={toggleSidebar}
        className="absolute -right-3 top-16 z-50 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white shadow-md hover:bg-blue-700 transition-colors"
      >
        {sidebarCollapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 scrollbar-thin">
        {navSections.map((section) => (
          <div key={section.title} className="mb-4">
            {!sidebarCollapsed && (
              <div className="mb-1 px-4 text-[10px] font-semibold uppercase tracking-wider text-blue-300/70">
                {section.title}
              </div>
            )}
            {section.items.map((item) => {
              const hasChildren = item.children && item.children.length > 0;
              const isExpanded = expandedItems.has(item.id);
              const isActive = item.module === activeModule ||
                (hasChildren && item.children?.some(c => c.module === activeModule));

              return (
                <div key={item.id}>
                  <button
                    onClick={() => {
                      if (hasChildren && !sidebarCollapsed) {
                        toggleExpand(item.id);
                      } else if (item.module) {
                        setActiveModule(item.module as Parameters<typeof setActiveModule>[0]);
                      }
                    }}
                    title={sidebarCollapsed ? item.label : undefined}
                    className={cn(
                      'flex w-full items-center gap-3 px-4 py-2 text-sm transition-colors relative group',
                      isActive
                        ? 'bg-blue-600/30 text-white'
                        : 'text-blue-100/80 hover:bg-white/5 hover:text-white'
                    )}
                  >
                    {isActive && (
                      <span className="absolute left-0 top-0 h-full w-0.5 rounded-r bg-blue-400" />
                    )}
                    <span className={cn('flex-shrink-0', isActive ? 'text-blue-300' : 'text-blue-200/60 group-hover:text-blue-200')}>
                      {item.icon}
                    </span>
                    {!sidebarCollapsed && (
                      <>
                        <span className="flex-1 text-left font-medium">{item.label}</span>
                        {item.badge !== undefined && (
                          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1.5 text-[10px] font-bold text-white">
                            {item.badge}
                          </span>
                        )}
                        {hasChildren && (
                          <ChevronRight
                            size={14}
                            className={cn('text-blue-200/40 transition-transform', isExpanded && 'rotate-90')}
                          />
                        )}
                      </>
                    )}
                    {sidebarCollapsed && item.badge !== undefined && (
                      <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white">
                        {item.badge}
                      </span>
                    )}
                  </button>

                  {/* Children */}
                  {hasChildren && isExpanded && !sidebarCollapsed && (
                    <div className="ml-6 border-l border-white/10 pl-2">
                      {item.children!.map((child) => (
                        <button
                          key={child.id + child.label}
                          onClick={() => child.module && setActiveModule(child.module as Parameters<typeof setActiveModule>[0])}
                          className={cn(
                            'flex w-full items-center gap-2 py-1.5 pl-2 pr-4 text-xs transition-colors',
                            child.module === activeModule
                              ? 'text-white font-medium'
                              : 'text-blue-100/60 hover:text-blue-100'
                          )}
                        >
                          {child.icon}
                          {child.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-white/10 p-3">
        {!sidebarCollapsed ? (
          <div className="flex items-center gap-2 rounded-lg p-2 hover:bg-white/5 transition-colors cursor-pointer">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white flex-shrink-0">
              AM
            </div>
            <div className="min-w-0">
              <div className="text-sm font-medium text-white truncate">Alex Morgan</div>
              <div className="text-xs text-blue-300 truncate">Administrator</div>
            </div>
          </div>
        ) : (
          <div className="flex justify-center">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
              AM
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}

// Need React import for useState
import React from 'react';
