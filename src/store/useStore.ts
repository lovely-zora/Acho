import { create } from 'zustand';
import type {
  Incident, Asset, User, Notification, SLA, TechnicianGroup,
  SoftwareLicense, PurchaseOrder, Contract, Vendor, Product,
  Worklog, Note, AuditLog, BusinessRule, CannedResponse,
} from '../types';
import { mockIncidents, mockAssets, mockUsers, mockNotifications, mockSLAs,
  mockGroups, mockLicenses, mockPOs, mockContracts, mockVendors,
  mockProducts, mockWorklogs, mockNotes, mockAuditLogs,
  mockBusinessRules, mockCannedResponses } from '../data/mockData';

type ActiveModule =
  | 'dashboard'
  | 'incidents'
  | 'incident_detail'
  | 'new_incident'
  | 'assets'
  | 'asset_detail'
  | 'new_asset'
  | 'cmdb'
  | 'software_licenses'
  | 'purchase_orders'
  | 'contracts'
  | 'vendors'
  | 'sla'
  | 'business_rules'
  | 'canned_responses'
  | 'reports'
  | 'admin_users'
  | 'admin_settings'
  | 'schema_viewer';

interface AppState {
  // Navigation
  activeModule: ActiveModule;
  selectedIncidentId: string | null;
  selectedAssetId: string | null;
  sidebarCollapsed: boolean;
  darkMode: boolean;
  currentUserId: string;

  // Data
  incidents: Incident[];
  assets: Asset[];
  users: User[];
  notifications: Notification[];
  slas: SLA[];
  groups: TechnicianGroup[];
  licenses: SoftwareLicense[];
  purchaseOrders: PurchaseOrder[];
  contracts: Contract[];
  vendors: Vendor[];
  products: Product[];
  worklogs: Worklog[];
  notes: Note[];
  auditLogs: AuditLog[];
  businessRules: BusinessRule[];
  cannedResponses: CannedResponse[];

  // UI State
  searchQuery: string;
  searchOpen: boolean;
  notificationsOpen: boolean;
  incidentFilter: {
    status: string;
    priority: string;
    assignee: string;
    view: 'list' | 'kanban' | 'calendar';
  };
  assetFilter: {
    type: string;
    status: string;
    category: string;
    view: 'list' | 'grid';
  };

  // Actions
  setActiveModule: (module: ActiveModule) => void;
  selectIncident: (id: string) => void;
  selectAsset: (id: string) => void;
  toggleSidebar: () => void;
  toggleDarkMode: () => void;
  setSearchQuery: (q: string) => void;
  setSearchOpen: (open: boolean) => void;
  setNotificationsOpen: (open: boolean) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // Incident CRUD
  createIncident: (incident: Partial<Incident>) => Incident;
  updateIncident: (id: string, updates: Partial<Incident>) => void;
  deleteIncident: (id: string) => void;
  addWorklog: (log: Partial<Worklog>) => void;
  addNote: (note: Partial<Note>) => void;
  setIncidentFilter: (filter: Partial<AppState['incidentFilter']>) => void;

  // Asset CRUD
  createAsset: (asset: Partial<Asset>) => Asset;
  updateAsset: (id: string, updates: Partial<Asset>) => void;
  deleteAsset: (id: string) => void;
  setAssetFilter: (filter: Partial<AppState['assetFilter']>) => void;
}

let incidentCounter = 1100;
let assetCounter = 3000;

export const useStore = create<AppState>((set, get) => ({
  // Navigation
  activeModule: 'dashboard',
  selectedIncidentId: null,
  selectedAssetId: null,
  sidebarCollapsed: false,
  darkMode: false,
  currentUserId: 'u1',

  // Data
  incidents: mockIncidents,
  assets: mockAssets,
  users: mockUsers,
  notifications: mockNotifications,
  slas: mockSLAs,
  groups: mockGroups,
  licenses: mockLicenses,
  purchaseOrders: mockPOs,
  contracts: mockContracts,
  vendors: mockVendors,
  products: mockProducts,
  worklogs: mockWorklogs,
  notes: mockNotes,
  auditLogs: mockAuditLogs,
  businessRules: mockBusinessRules,
  cannedResponses: mockCannedResponses,

  // UI State
  searchQuery: '',
  searchOpen: false,
  notificationsOpen: false,
  incidentFilter: { status: 'all', priority: 'all', assignee: 'all', view: 'list' },
  assetFilter: { type: 'all', status: 'all', category: 'all', view: 'list' },

  // Actions
  setActiveModule: (module) => set({ activeModule: module, selectedIncidentId: null, selectedAssetId: null }),
  selectIncident: (id) => set({ selectedIncidentId: id, activeModule: 'incident_detail' }),
  selectAsset: (id) => set({ selectedAssetId: id, activeModule: 'asset_detail' }),
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),
  setSearchQuery: (q) => set({ searchQuery: q }),
  setSearchOpen: (open) => set({ searchOpen: open }),
  setNotificationsOpen: (open) => set({ notificationsOpen: open }),
  markNotificationRead: (id) =>
    set((s) => ({
      notifications: s.notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n)),
    })),
  markAllNotificationsRead: () =>
    set((s) => ({ notifications: s.notifications.map((n) => ({ ...n, isRead: true })) })),

  // Incident CRUD
  createIncident: (data) => {
    incidentCounter++;
    const now = new Date().toISOString();
    const incident: Incident = {
      id: `i${incidentCounter}`,
      displayId: `INC-${incidentCounter}`,
      tenantId: 't1',
      title: data.title || 'Untitled Incident',
      description: data.description || '',
      status: 'open',
      priority: data.priority || 'medium',
      urgency: data.urgency || 'medium',
      impact: data.impact || 'moderate',
      category: data.category || 'General',
      subCategory: data.subCategory || '',
      item: data.item || '',
      requesterId: data.requesterId || 'u3',
      assignedToId: data.assignedToId,
      assignedGroupId: data.assignedGroupId,
      siteId: 'site1',
      source: data.source || 'portal',
      tags: data.tags || [],
      slaStatus: 'within',
      linkedProblems: [],
      linkedChanges: [],
      linkedAssets: [],
      customFields: {},
      attachments: [],
      isParent: false,
      childIds: [],
      isMerged: false,
      createdAt: now,
      updatedAt: now,
      ...data,
    } as Incident;
    set((s) => ({ incidents: [incident, ...s.incidents] }));
    return incident;
  },
  updateIncident: (id, updates) =>
    set((s) => ({
      incidents: s.incidents.map((i) =>
        i.id === id ? { ...i, ...updates, updatedAt: new Date().toISOString() } : i
      ),
    })),
  deleteIncident: (id) =>
    set((s) => ({ incidents: s.incidents.filter((i) => i.id !== id) })),
  addWorklog: (log) => {
    const now = new Date().toISOString();
    const wl: Worklog = {
      id: `wl${Date.now()}`,
      incidentId: log.incidentId || '',
      technicianId: log.technicianId || get().currentUserId,
      description: log.description || '',
      timeSpentMinutes: log.timeSpentMinutes || 30,
      isBillable: log.isBillable || false,
      executedTime: log.executedTime || now,
      createdAt: now,
    };
    set((s) => ({ worklogs: [wl, ...s.worklogs] }));
  },
  addNote: (note) => {
    const now = new Date().toISOString();
    const n: Note = {
      id: `note${Date.now()}`,
      incidentId: note.incidentId || '',
      authorId: note.authorId || get().currentUserId,
      content: note.content || '',
      isPublic: note.isPublic !== undefined ? note.isPublic : true,
      createdAt: now,
      updatedAt: now,
    };
    set((s) => ({ notes: [n, ...s.notes] }));
  },
  setIncidentFilter: (filter) =>
    set((s) => ({ incidentFilter: { ...s.incidentFilter, ...filter } })),

  // Asset CRUD
  createAsset: (data) => {
    assetCounter++;
    const now = new Date().toISOString();
    const asset: Asset = {
      id: `a${assetCounter}`,
      displayId: `AST-${assetCounter}`,
      tenantId: 't1',
      name: data.name || 'New Asset',
      assetTag: data.assetTag || `TAG-${assetCounter}`,
      type: data.type || 'workstation',
      status: 'available',
      state: 'active',
      category: data.category || 'hardware',
      siteId: 'site1',
      acquisitionType: data.acquisitionType || 'purchased',
      discoveryMethod: 'manual',
      lifecycleStage: 'procurement',
      customFields: {},
      attachments: [],
      relationships: [],
      softwareInstalled: [],
      createdAt: now,
      updatedAt: now,
      ...data,
    } as Asset;
    set((s) => ({ assets: [asset, ...s.assets] }));
    return asset;
  },
  updateAsset: (id, updates) =>
    set((s) => ({
      assets: s.assets.map((a) =>
        a.id === id ? { ...a, ...updates, updatedAt: new Date().toISOString() } : a
      ),
    })),
  deleteAsset: (id) =>
    set((s) => ({ assets: s.assets.filter((a) => a.id !== id) })),
  setAssetFilter: (filter) =>
    set((s) => ({ assetFilter: { ...s.assetFilter, ...filter } })),
}));
