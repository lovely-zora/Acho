import type {
  Incident, Asset, User, Notification, SLA, TechnicianGroup,
  SoftwareLicense, PurchaseOrder, Contract, Vendor, Product,
  Worklog, Note, AuditLog, BusinessRule, CannedResponse,
} from '../types';

// ============================================================
// MOCK USERS
// ============================================================
export const mockUsers: User[] = [
  {
    id: 'u1', tenantId: 't1', email: 'alex.morgan@acmecorp.com',
    firstName: 'Alex', lastName: 'Morgan', displayName: 'Alex Morgan',
    role: 'admin', department: 'IT', site: 'HQ', phone: '+1-555-0101',
    avatarUrl: '', isActive: true, createdAt: '2023-01-15T09:00:00Z', groups: ['g1', 'g2'],
    lastLoginAt: '2025-01-10T08:30:00Z',
  },
  {
    id: 'u2', tenantId: 't1', email: 'sarah.kim@acmecorp.com',
    firstName: 'Sarah', lastName: 'Kim', displayName: 'Sarah Kim',
    role: 'technician', department: 'IT', site: 'HQ', phone: '+1-555-0102',
    avatarUrl: '', isActive: true, createdAt: '2023-02-20T09:00:00Z', groups: ['g1'],
    lastLoginAt: '2025-01-10T08:00:00Z',
  },
  {
    id: 'u3', tenantId: 't1', email: 'james.park@acmecorp.com',
    firstName: 'James', lastName: 'Park', displayName: 'James Park',
    role: 'end_user', department: 'Finance', site: 'HQ',
    avatarUrl: '', isActive: true, createdAt: '2023-03-10T09:00:00Z', groups: [],
    lastLoginAt: '2025-01-09T17:00:00Z',
  },
  {
    id: 'u4', tenantId: 't1', email: 'priya.sharma@acmecorp.com',
    firstName: 'Priya', lastName: 'Sharma', displayName: 'Priya Sharma',
    role: 'technician', department: 'IT', site: 'NY Office', phone: '+1-555-0104',
    avatarUrl: '', isActive: true, createdAt: '2023-04-05T09:00:00Z', groups: ['g2'],
    lastLoginAt: '2025-01-10T09:00:00Z',
  },
  {
    id: 'u5', tenantId: 't1', email: 'david.chen@acmecorp.com',
    firstName: 'David', lastName: 'Chen', displayName: 'David Chen',
    role: 'manager', department: 'IT Management', site: 'HQ',
    avatarUrl: '', isActive: true, createdAt: '2023-01-01T09:00:00Z', groups: ['g1', 'g2'],
    lastLoginAt: '2025-01-10T07:45:00Z',
  },
  {
    id: 'u6', tenantId: 't1', email: 'linda.wu@acmecorp.com',
    firstName: 'Linda', lastName: 'Wu', displayName: 'Linda Wu',
    role: 'end_user', department: 'HR', site: 'HQ',
    avatarUrl: '', isActive: true, createdAt: '2023-05-15T09:00:00Z', groups: [],
    lastLoginAt: '2025-01-09T16:00:00Z',
  },
  {
    id: 'u7', tenantId: 't1', email: 'marcus.johnson@acmecorp.com',
    firstName: 'Marcus', lastName: 'Johnson', displayName: 'Marcus Johnson',
    role: 'technician', department: 'IT', site: 'HQ',
    avatarUrl: '', isActive: true, createdAt: '2023-06-01T09:00:00Z', groups: ['g1'],
    lastLoginAt: '2025-01-10T08:15:00Z',
  },
];

// ============================================================
// MOCK TECHNICIAN GROUPS
// ============================================================
export const mockGroups: TechnicianGroup[] = [
  {
    id: 'g1', tenantId: 't1', name: 'Tier 1 Support', description: 'First level helpdesk support',
    memberIds: ['u1', 'u2', 'u7'], leadId: 'u2', siteId: 'site1',
  },
  {
    id: 'g2', tenantId: 't1', name: 'Infrastructure Team', description: 'Network and server administration',
    memberIds: ['u1', 'u4'], leadId: 'u4', siteId: 'site1',
  },
  {
    id: 'g3', tenantId: 't1', name: 'Security Team', description: 'Cybersecurity operations',
    memberIds: ['u1'], leadId: 'u1', siteId: 'site1',
  },
];

// ============================================================
// MOCK SLAs
// ============================================================
export const mockSLAs: SLA[] = [
  {
    id: 'sla1', tenantId: 't1', name: 'Critical SLA', description: 'For critical priority incidents',
    priority: 'critical', responseTimeHours: 1, resolutionTimeHours: 4,
    operationalHours: '24x7', isActive: true,
    escalations: [{ level: 1, notifyBefore: 60, notifyAfterBreach: 30, notifyTo: ['u5'], escalateToId: 'u5' }],
  },
  {
    id: 'sla2', tenantId: 't1', name: 'High Priority SLA', description: 'For high priority incidents',
    priority: 'high', responseTimeHours: 4, resolutionTimeHours: 8,
    operationalHours: 'business', isActive: true,
    escalations: [{ level: 1, notifyBefore: 120, notifyAfterBreach: 60, notifyTo: ['u5'] }],
  },
  {
    id: 'sla3', tenantId: 't1', name: 'Standard SLA', description: 'Default SLA for medium/low priority',
    priority: 'medium', responseTimeHours: 8, resolutionTimeHours: 48,
    operationalHours: 'business', isActive: true,
    escalations: [{ level: 1, notifyBefore: 240, notifyAfterBreach: 120, notifyTo: ['u5'] }],
  },
];

// ============================================================
// MOCK INCIDENTS
// ============================================================
export const mockIncidents: Incident[] = [
  {
    id: 'i1001', displayId: 'INC-1001', tenantId: 't1',
    title: 'Email server not responding - Production down',
    description: 'The primary email server (mail.acmecorp.com) is completely unresponsive. All outgoing and incoming emails are failing. Business-critical communications are impacted. Users across all departments are affected.',
    status: 'open', priority: 'critical', urgency: 'critical', impact: 'extensive',
    category: 'Email', subCategory: 'Email Server', item: 'Exchange Server',
    requesterId: 'u3', assignedToId: 'u2', assignedGroupId: 'g2',
    siteId: 'site1', source: 'phone', tags: ['email', 'production', 'outage'],
    dueByTime: '2025-01-10T12:00:00Z', firstResponseDue: '2025-01-10T09:00:00Z',
    slaId: 'sla1', slaStatus: 'overdue',
    linkedProblems: [], linkedChanges: [], linkedAssets: ['a1001'],
    customFields: {}, attachments: [], isParent: false, childIds: [], isMerged: false,
    createdAt: '2025-01-10T08:00:00Z', updatedAt: '2025-01-10T08:45:00Z',
    lifecycleStage: undefined,
  } as unknown as Incident,
  {
    id: 'i1002', displayId: 'INC-1002', tenantId: 't1',
    title: 'Laptop keyboard not working - Finance Manager',
    description: 'Keyboard completely stopped working on my laptop (Dell XPS 15). USB keyboard works fine as workaround. This is affecting my daily work.',
    status: 'in_progress', priority: 'medium', urgency: 'medium', impact: 'minor',
    category: 'Hardware', subCategory: 'Laptop', item: 'Keyboard',
    requesterId: 'u6', assignedToId: 'u7', assignedGroupId: 'g1',
    siteId: 'site1', source: 'portal', tags: ['hardware', 'laptop'],
    dueByTime: '2025-01-12T17:00:00Z', firstResponseDue: '2025-01-10T14:00:00Z',
    slaId: 'sla3', slaStatus: 'within',
    linkedProblems: [], linkedChanges: [], linkedAssets: ['a2001'],
    customFields: {}, attachments: [], isParent: false, childIds: [], isMerged: false,
    createdAt: '2025-01-10T09:30:00Z', updatedAt: '2025-01-10T10:00:00Z',
    lifecycleStage: undefined,
  } as unknown as Incident,
  {
    id: 'i1003', displayId: 'INC-1003', tenantId: 't1',
    title: 'VPN connection dropping intermittently',
    description: 'Remote users are experiencing VPN drops every 30-45 minutes. This is affecting the entire remote workforce productivity. Cisco AnyConnect logs show authentication timeout errors.',
    status: 'pending', priority: 'high', urgency: 'high', impact: 'significant',
    category: 'Network', subCategory: 'VPN', item: 'Cisco AnyConnect',
    requesterId: 'u3', assignedToId: 'u4', assignedGroupId: 'g2',
    siteId: 'site1', source: 'email', tags: ['vpn', 'network', 'remote'],
    dueByTime: '2025-01-10T18:00:00Z', firstResponseDue: '2025-01-10T10:00:00Z',
    slaId: 'sla2', slaStatus: 'due_soon',
    linkedProblems: ['p001'], linkedChanges: [], linkedAssets: ['a3001'],
    customFields: {}, attachments: [], isParent: false, childIds: [], isMerged: false,
    createdAt: '2025-01-10T07:00:00Z', updatedAt: '2025-01-10T09:00:00Z',
    lifecycleStage: undefined,
  } as unknown as Incident,
  {
    id: 'i1004', displayId: 'INC-1004', tenantId: 't1',
    title: 'Microsoft Teams login failure after password reset',
    description: 'Cannot sign into MS Teams after IT-enforced password reset. Getting error: "We ran into a problem. Sign out and try again."',
    status: 'resolved', priority: 'medium', urgency: 'medium', impact: 'minor',
    category: 'Software', subCategory: 'Microsoft 365', item: 'Teams',
    requesterId: 'u6', assignedToId: 'u2', assignedGroupId: 'g1',
    siteId: 'site1', source: 'portal', tags: ['teams', 'microsoft365', 'login'],
    dueByTime: '2025-01-09T17:00:00Z', firstResponseDue: '2025-01-09T10:00:00Z',
    resolvedAt: '2025-01-09T15:30:00Z',
    slaId: 'sla3', slaStatus: 'within',
    linkedProblems: [], linkedChanges: [], linkedAssets: [],
    customFields: {}, attachments: [], isParent: false, childIds: [], isMerged: false,
    createdAt: '2025-01-09T09:00:00Z', updatedAt: '2025-01-09T15:30:00Z',
    lifecycleStage: undefined,
  } as unknown as Incident,
  {
    id: 'i1005', displayId: 'INC-1005', tenantId: 't1',
    title: 'Printer in Floor 3 jamming continuously',
    description: 'The HP LaserJet Pro M404dn on Floor 3 is jamming every 5-10 pages. Multiple people have tried clearing it. Please send a technician.',
    status: 'open', priority: 'low', urgency: 'low', impact: 'minor',
    category: 'Hardware', subCategory: 'Printer', item: 'HP LaserJet',
    requesterId: 'u3', assignedToId: 'u7', assignedGroupId: 'g1',
    siteId: 'site1', source: 'portal', tags: ['printer', 'hardware'],
    dueByTime: '2025-01-14T17:00:00Z', firstResponseDue: '2025-01-11T12:00:00Z',
    slaId: 'sla3', slaStatus: 'within',
    linkedProblems: [], linkedChanges: [], linkedAssets: ['a4001'],
    customFields: {}, attachments: [], isParent: false, childIds: [], isMerged: false,
    createdAt: '2025-01-10T11:00:00Z', updatedAt: '2025-01-10T11:00:00Z',
    lifecycleStage: undefined,
  } as unknown as Incident,
  {
    id: 'i1006', displayId: 'INC-1006', tenantId: 't1',
    title: 'Database server high CPU - 98% utilization',
    description: 'Production DB server showing 98% CPU utilization for past 2 hours. SQL queries are timing out. ERP system performance severely impacted.',
    status: 'in_progress', priority: 'critical', urgency: 'critical', impact: 'extensive',
    category: 'Database', subCategory: 'SQL Server', item: 'Production DB',
    requesterId: 'u5', assignedToId: 'u4', assignedGroupId: 'g2',
    siteId: 'site1', source: 'api', tags: ['database', 'performance', 'critical'],
    dueByTime: '2025-01-10T13:00:00Z', firstResponseDue: '2025-01-10T09:30:00Z',
    slaId: 'sla1', slaStatus: 'overdue',
    linkedProblems: [], linkedChanges: ['c001'], linkedAssets: ['a1002'],
    customFields: {}, attachments: [], isParent: false, childIds: [], isMerged: false,
    createdAt: '2025-01-10T07:30:00Z', updatedAt: '2025-01-10T10:30:00Z',
    lifecycleStage: undefined,
  } as unknown as Incident,
  {
    id: 'i1007', displayId: 'INC-1007', tenantId: 't1',
    title: 'New employee workstation setup request',
    description: 'New hire starting Monday needs workstation setup: Windows 11, MS Office, Slack, and corporate email configured.',
    status: 'open', priority: 'low', urgency: 'low', impact: 'minor',
    category: 'Hardware', subCategory: 'Workstation', item: 'New Setup',
    requesterId: 'u5', assignedToId: 'u7', assignedGroupId: 'g1',
    siteId: 'site1', source: 'email', tags: ['onboarding', 'new-hire', 'setup'],
    dueByTime: '2025-01-13T09:00:00Z', firstResponseDue: '2025-01-11T09:00:00Z',
    slaId: 'sla3', slaStatus: 'within',
    linkedProblems: [], linkedChanges: [], linkedAssets: [],
    customFields: {}, attachments: [], isParent: false, childIds: [], isMerged: false,
    createdAt: '2025-01-10T10:00:00Z', updatedAt: '2025-01-10T10:00:00Z',
    lifecycleStage: undefined,
  } as unknown as Incident,
  {
    id: 'i1008', displayId: 'INC-1008', tenantId: 't1',
    title: 'SSL Certificate expiring in 3 days',
    description: 'SSL certificate for acmecorp.com expires January 13, 2025. Renewal needed urgently to avoid browser warnings.',
    status: 'in_progress', priority: 'high', urgency: 'critical', impact: 'significant',
    category: 'Security', subCategory: 'Certificates', item: 'SSL/TLS',
    requesterId: 'u1', assignedToId: 'u4', assignedGroupId: 'g2',
    siteId: 'site1', source: 'api', tags: ['ssl', 'security', 'certificate'],
    dueByTime: '2025-01-13T00:00:00Z', firstResponseDue: '2025-01-10T12:00:00Z',
    slaId: 'sla2', slaStatus: 'due_soon',
    linkedProblems: [], linkedChanges: [], linkedAssets: [],
    customFields: {}, attachments: [], isParent: false, childIds: [], isMerged: false,
    createdAt: '2025-01-10T06:00:00Z', updatedAt: '2025-01-10T08:00:00Z',
    lifecycleStage: undefined,
  } as unknown as Incident,
  {
    id: 'i1009', displayId: 'INC-1009', tenantId: 't1',
    title: 'SharePoint access denied for Marketing team',
    description: 'Entire Marketing department lost access to SharePoint document library after yesterday\'s Active Directory group policy update.',
    status: 'closed', priority: 'high', urgency: 'high', impact: 'significant',
    category: 'Software', subCategory: 'SharePoint', item: 'Access Control',
    requesterId: 'u6', assignedToId: 'u2', assignedGroupId: 'g1',
    siteId: 'site1', source: 'email', tags: ['sharepoint', 'access', 'permissions'],
    dueByTime: '2025-01-09T18:00:00Z', firstResponseDue: '2025-01-09T10:00:00Z',
    resolvedAt: '2025-01-09T14:00:00Z', closedAt: '2025-01-09T16:00:00Z',
    slaId: 'sla2', slaStatus: 'within',
    linkedProblems: [], linkedChanges: [], linkedAssets: [],
    customFields: {}, attachments: [], isParent: false, childIds: [], isMerged: false,
    createdAt: '2025-01-09T08:00:00Z', updatedAt: '2025-01-09T16:00:00Z',
    lifecycleStage: undefined,
  } as unknown as Incident,
  {
    id: 'i1010', displayId: 'INC-1010', tenantId: 't1',
    title: 'Zoom meetings lagging - Video quality poor',
    description: 'Video meetings on Zoom are experiencing severe lag and poor video quality. Audio frequently cuts out. Tested on multiple machines and networks.',
    status: 'on_hold', priority: 'medium', urgency: 'medium', impact: 'moderate',
    category: 'Network', subCategory: 'Bandwidth', item: 'Video Conferencing',
    requesterId: 'u3', assignedToId: 'u4', assignedGroupId: 'g2',
    siteId: 'site1', source: 'chat', tags: ['zoom', 'network', 'video'],
    dueByTime: '2025-01-11T17:00:00Z', firstResponseDue: '2025-01-10T14:00:00Z',
    slaId: 'sla3', slaStatus: 'paused',
    linkedProblems: ['p001'], linkedChanges: [], linkedAssets: [],
    customFields: {}, attachments: [], isParent: false, childIds: [], isMerged: false,
    createdAt: '2025-01-10T10:30:00Z', updatedAt: '2025-01-10T11:00:00Z',
    lifecycleStage: undefined,
  } as unknown as Incident,
];

// ============================================================
// MOCK VENDORS
// ============================================================
export const mockVendors: Vendor[] = [
  {
    id: 'v1', tenantId: 't1', name: 'Dell Technologies', contactName: 'Robert Hayes',
    email: 'rhayes@dell.com', phone: '+1-800-624-9897', website: 'https://dell.com',
    address: 'One Dell Way, Round Rock, TX', description: 'Primary hardware vendor', isActive: true,
  },
  {
    id: 'v2', tenantId: 't1', name: 'Microsoft Corporation', contactName: 'Jennifer Walsh',
    email: 'jwalsh@microsoft.com', phone: '+1-800-642-7676', website: 'https://microsoft.com',
    address: 'One Microsoft Way, Redmond, WA', description: 'Software and cloud services', isActive: true,
  },
  {
    id: 'v3', tenantId: 't1', name: 'Cisco Systems', contactName: 'Tom Bradley',
    email: 'tbradley@cisco.com', phone: '+1-800-553-6387', website: 'https://cisco.com',
    address: '170 W Tasman Dr, San Jose, CA', description: 'Networking equipment', isActive: true,
  },
  {
    id: 'v4', tenantId: 't1', name: 'HP Inc.', contactName: 'Susan Miller',
    email: 'smiller@hp.com', phone: '+1-800-474-6836', website: 'https://hp.com',
    address: '1501 Page Mill Rd, Palo Alto, CA', description: 'Printers and peripherals', isActive: true,
  },
];

// ============================================================
// MOCK PRODUCTS
// ============================================================
export const mockProducts: Product[] = [
  { id: 'p1', tenantId: 't1', name: 'Dell XPS 15 9530', type: 'laptop', manufacturer: 'Dell', partNumber: 'XPS-15-9530', vendorId: 'v1' },
  { id: 'p2', tenantId: 't1', name: 'Dell PowerEdge R750', type: 'server', manufacturer: 'Dell', partNumber: 'PE-R750', vendorId: 'v1' },
  { id: 'p3', tenantId: 't1', name: 'Cisco Catalyst 9300', type: 'switch', manufacturer: 'Cisco', partNumber: 'C9300-48P', vendorId: 'v3' },
  { id: 'p4', tenantId: 't1', name: 'HP LaserJet Pro M404dn', type: 'printer', manufacturer: 'HP', partNumber: 'W1A53A', vendorId: 'v4' },
  { id: 'p5', tenantId: 't1', name: 'Dell OptiPlex 7090', type: 'workstation', manufacturer: 'Dell', partNumber: 'OPX-7090', vendorId: 'v1' },
];

// ============================================================
// MOCK ASSETS
// ============================================================
export const mockAssets: Asset[] = [
  {
    id: 'a1001', displayId: 'AST-1001', tenantId: 't1',
    name: 'Exchange Server - PROD01', assetTag: 'SRV-001', serialNumber: 'DL7X9K23P',
    type: 'server', status: 'in_use', state: 'active', category: 'hardware',
    productId: 'p2', product: { id: 'p2', tenantId: 't1', name: 'Dell PowerEdge R750', type: 'server', manufacturer: 'Dell', partNumber: 'PE-R750', vendorId: 'v1' },
    vendorId: 'v1', siteId: 'site1', locationId: 'loc1',
    assignedUserId: undefined, purchaseDate: '2022-03-15', warrantyExpiryDate: '2025-03-15',
    purchaseCost: 12500, currentValue: 8000, depreciationRate: 15,
    acquisitionType: 'purchased', discoveryMethod: 'agent',
    lastScannedAt: '2025-01-10T06:00:00Z', ipAddress: '10.0.1.10',
    macAddress: 'A4:BB:6D:E2:11:02', osName: 'Windows Server 2022', osVersion: '21H2',
    cpuModel: 'Intel Xeon Silver 4310', cpuCores: 24, ramGB: 128, diskGB: 4096,
    lifecycleStage: 'in_use', customFields: {}, attachments: [],
    relationships: [{ id: 'r1', sourceAssetId: 'a1001', targetAssetId: 'a3001', relationshipType: 'depends_on' }],
    softwareInstalled: [
      { id: 'si1', assetId: 'a1001', softwareName: 'Microsoft Exchange Server 2019', version: '15.2.1258', publisher: 'Microsoft', installedOn: '2022-03-20', isManaged: true },
      { id: 'si2', assetId: 'a1001', softwareName: 'Windows Defender', version: '4.18.23', publisher: 'Microsoft', installedOn: '2022-03-15', isManaged: true },
    ],
    createdAt: '2022-03-15T10:00:00Z', updatedAt: '2025-01-10T06:00:00Z',
  },
  {
    id: 'a1002', displayId: 'AST-1002', tenantId: 't1',
    name: 'Production DB Server - DBPROD01', assetTag: 'SRV-002', serialNumber: 'DL8X2K45Q',
    type: 'server', status: 'in_use', state: 'active', category: 'hardware',
    productId: 'p2', vendorId: 'v1', siteId: 'site1', locationId: 'loc1',
    purchaseDate: '2021-11-01', warrantyExpiryDate: '2024-11-01',
    purchaseCost: 18000, currentValue: 9000, depreciationRate: 20,
    acquisitionType: 'purchased', discoveryMethod: 'agent',
    lastScannedAt: '2025-01-10T06:00:00Z', ipAddress: '10.0.1.11',
    macAddress: 'A4:BB:6D:E2:11:03', osName: 'Windows Server 2019', osVersion: '1809',
    cpuModel: 'Intel Xeon Gold 6230', cpuCores: 40, ramGB: 256, diskGB: 8192,
    lifecycleStage: 'in_use', customFields: {}, attachments: [], relationships: [],
    softwareInstalled: [
      { id: 'si3', assetId: 'a1002', softwareName: 'Microsoft SQL Server 2019', version: '15.0.4261', publisher: 'Microsoft', installedOn: '2021-11-05', isManaged: true },
    ],
    createdAt: '2021-11-01T10:00:00Z', updatedAt: '2025-01-10T06:00:00Z',
  },
  {
    id: 'a2001', displayId: 'AST-2001', tenantId: 't1',
    name: 'Dell XPS 15 - James Park', assetTag: 'LAP-042', serialNumber: 'DX15G23P042',
    type: 'laptop', status: 'in_use', state: 'active', category: 'hardware',
    productId: 'p1', vendorId: 'v1', siteId: 'site1', locationId: 'loc2',
    assignedUserId: 'u3', purchaseDate: '2023-06-10', warrantyExpiryDate: '2026-06-10',
    purchaseCost: 1800, currentValue: 1200, depreciationRate: 20,
    acquisitionType: 'purchased', discoveryMethod: 'agent',
    lastScannedAt: '2025-01-10T07:00:00Z', ipAddress: '192.168.1.45',
    osName: 'Windows 11 Pro', osVersion: '23H2',
    cpuModel: 'Intel Core i7-13700H', cpuCores: 14, ramGB: 32, diskGB: 512,
    lifecycleStage: 'in_use', customFields: {}, attachments: [], relationships: [],
    softwareInstalled: [
      { id: 'si4', assetId: 'a2001', softwareName: 'Microsoft Office 365', version: '16.0.17231', publisher: 'Microsoft', installedOn: '2023-06-12', isManaged: true },
      { id: 'si5', assetId: 'a2001', softwareName: 'Slack', version: '4.35.126', publisher: 'Slack Technologies', installedOn: '2023-06-12', isManaged: false },
      { id: 'si6', assetId: 'a2001', softwareName: 'Zoom', version: '5.16.10', publisher: 'Zoom Video Communications', installedOn: '2023-06-12', isManaged: false },
    ],
    createdAt: '2023-06-10T10:00:00Z', updatedAt: '2025-01-10T07:00:00Z',
  },
  {
    id: 'a2002', displayId: 'AST-2002', tenantId: 't1',
    name: 'Dell XPS 15 - Sarah Kim', assetTag: 'LAP-043', serialNumber: 'DX15G23P043',
    type: 'laptop', status: 'in_use', state: 'active', category: 'hardware',
    productId: 'p1', vendorId: 'v1', siteId: 'site1', locationId: 'loc2',
    assignedUserId: 'u2', purchaseDate: '2023-06-10', warrantyExpiryDate: '2026-06-10',
    purchaseCost: 1800, currentValue: 1200, depreciationRate: 20,
    acquisitionType: 'purchased', discoveryMethod: 'agent',
    lastScannedAt: '2025-01-10T08:00:00Z', ipAddress: '192.168.1.46',
    osName: 'Windows 11 Pro', osVersion: '23H2',
    cpuModel: 'Intel Core i7-13700H', cpuCores: 14, ramGB: 32, diskGB: 512,
    lifecycleStage: 'in_use', customFields: {}, attachments: [], relationships: [],
    softwareInstalled: [],
    createdAt: '2023-06-10T10:00:00Z', updatedAt: '2025-01-10T08:00:00Z',
  },
  {
    id: 'a3001', displayId: 'AST-3001', tenantId: 't1',
    name: 'Cisco Catalyst 9300 - Core Switch', assetTag: 'NET-001', serialNumber: 'FCW2329G0TK',
    type: 'switch', status: 'in_use', state: 'active', category: 'network',
    productId: 'p3', vendorId: 'v3', siteId: 'site1', locationId: 'loc1',
    purchaseDate: '2022-01-15', warrantyExpiryDate: '2027-01-15',
    purchaseCost: 8500, currentValue: 6000, depreciationRate: 10,
    acquisitionType: 'purchased', discoveryMethod: 'agentless',
    lastScannedAt: '2025-01-10T06:30:00Z', ipAddress: '10.0.0.1',
    macAddress: '00:1A:2B:3C:4D:5E',
    lifecycleStage: 'in_use', customFields: {}, attachments: [],
    relationships: [
      { id: 'r2', sourceAssetId: 'a3001', targetAssetId: 'a1001', relationshipType: 'connects_to' },
      { id: 'r3', sourceAssetId: 'a3001', targetAssetId: 'a1002', relationshipType: 'connects_to' },
    ],
    softwareInstalled: [],
    createdAt: '2022-01-15T10:00:00Z', updatedAt: '2025-01-10T06:30:00Z',
  },
  {
    id: 'a4001', displayId: 'AST-4001', tenantId: 't1',
    name: 'HP LaserJet Pro M404dn - Floor 3', assetTag: 'PRN-007', serialNumber: 'VNC3J12345',
    type: 'printer', status: 'in_repair', state: 'inactive', category: 'peripheral',
    productId: 'p4', vendorId: 'v4', siteId: 'site1', locationId: 'loc3',
    purchaseDate: '2021-09-20', warrantyExpiryDate: '2024-09-20',
    purchaseCost: 350, currentValue: 100, depreciationRate: 25,
    acquisitionType: 'purchased', discoveryMethod: 'manual',
    lastScannedAt: '2025-01-09T10:00:00Z', ipAddress: '192.168.1.100',
    lifecycleStage: 'maintenance', customFields: {}, attachments: [], relationships: [],
    softwareInstalled: [],
    createdAt: '2021-09-20T10:00:00Z', updatedAt: '2025-01-10T09:00:00Z',
  },
  {
    id: 'a5001', displayId: 'AST-5001', tenantId: 't1',
    name: 'Dell OptiPlex 7090 - Spare', assetTag: 'WRK-025', serialNumber: 'DO7090X025',
    type: 'workstation', status: 'available', state: 'active', category: 'hardware',
    productId: 'p5', vendorId: 'v1', siteId: 'site1', locationId: 'loc2',
    purchaseDate: '2024-01-10', warrantyExpiryDate: '2027-01-10',
    purchaseCost: 950, currentValue: 850, depreciationRate: 15,
    acquisitionType: 'purchased', discoveryMethod: 'manual',
    lastScannedAt: '2025-01-08T10:00:00Z', ipAddress: undefined,
    osName: 'Windows 11 Pro', osVersion: '23H2',
    cpuModel: 'Intel Core i5-11500', cpuCores: 6, ramGB: 16, diskGB: 256,
    lifecycleStage: 'in_use', customFields: {}, attachments: [], relationships: [],
    softwareInstalled: [],
    createdAt: '2024-01-10T10:00:00Z', updatedAt: '2025-01-08T10:00:00Z',
  },
];

// ============================================================
// MOCK SOFTWARE LICENSES
// ============================================================
export const mockLicenses: SoftwareLicense[] = [
  {
    id: 'lic1', tenantId: 't1', name: 'Microsoft 365 Business Premium',
    manufacturer: 'Microsoft', version: 'Current', licenseType: 'subscription',
    totalLicenses: 150, usedLicenses: 142, availableLicenses: 8,
    expiryDate: '2025-08-31', purchaseDate: '2024-09-01',
    cost: 22, complianceStatus: 'compliant', vendorId: 'v2',
    notes: 'Annual subscription. Includes Teams, Exchange, SharePoint.',
  },
  {
    id: 'lic2', tenantId: 't1', name: 'Adobe Creative Cloud - All Apps',
    manufacturer: 'Adobe', version: 'CC 2024', licenseType: 'per_seat',
    totalLicenses: 20, usedLicenses: 23, availableLicenses: 0,
    expiryDate: '2025-06-30', purchaseDate: '2024-07-01',
    cost: 55, complianceStatus: 'under_licensed',
    notes: 'ALERT: 3 users over license limit. Requires immediate procurement.',
  },
  {
    id: 'lic3', tenantId: 't1', name: 'Cisco AnyConnect Secure Client',
    manufacturer: 'Cisco', version: '5.x', licenseType: 'concurrent',
    totalLicenses: 100, usedLicenses: 78, availableLicenses: 22,
    expiryDate: '2025-03-15', purchaseDate: '2023-03-15',
    cost: 45, complianceStatus: 'expiring_soon', vendorId: 'v3',
    notes: 'VPN client license. Expiring in 3 months.',
  },
  {
    id: 'lic4', tenantId: 't1', name: 'Windows 11 Pro',
    manufacturer: 'Microsoft', version: '11', licenseType: 'per_seat',
    totalLicenses: 200, usedLicenses: 165, availableLicenses: 35,
    expiryDate: undefined, purchaseDate: '2022-01-01',
    cost: 200, complianceStatus: 'compliant', vendorId: 'v2',
    notes: 'OEM licenses. Perpetual.',
  },
  {
    id: 'lic5', tenantId: 't1', name: 'Slack Business+',
    manufacturer: 'Salesforce', version: 'Current', licenseType: 'per_seat',
    totalLicenses: 100, usedLicenses: 89, availableLicenses: 11,
    expiryDate: '2025-12-31', purchaseDate: '2025-01-01',
    cost: 12.5, complianceStatus: 'compliant',
    notes: 'Team communication platform.',
  },
];

// ============================================================
// MOCK PURCHASE ORDERS
// ============================================================
export const mockPOs: PurchaseOrder[] = [
  {
    id: 'po1', tenantId: 't1', poNumber: 'PO-2025-001', vendorId: 'v1',
    status: 'approved', orderDate: '2025-01-05', expectedDelivery: '2025-01-20',
    totalCost: 15200, currency: 'USD',
    lineItems: [
      { id: 'li1', productId: 'p1', productName: 'Dell XPS 15 9530', quantity: 5, unitCost: 1800, totalCost: 9000 },
      { id: 'li2', productId: 'p5', productName: 'Dell OptiPlex 7090', quantity: 5, unitCost: 950, totalCost: 4750 },
      { id: 'li3', productId: 'p4', productName: 'HP LaserJet Pro M404dn', quantity: 2, unitCost: 350, totalCost: 700 },
    ],
    approvedById: 'u5', notes: 'Q1 hardware refresh procurement', createdAt: '2025-01-05T10:00:00Z',
  },
  {
    id: 'po2', tenantId: 't1', poNumber: 'PO-2025-002', vendorId: 'v3',
    status: 'ordered', orderDate: '2025-01-08', expectedDelivery: '2025-01-25',
    totalCost: 34000, currency: 'USD',
    lineItems: [
      { id: 'li4', productId: 'p3', productName: 'Cisco Catalyst 9300', quantity: 4, unitCost: 8500, totalCost: 34000 },
    ],
    approvedById: 'u5', notes: 'Network infrastructure upgrade', createdAt: '2025-01-08T10:00:00Z',
  },
  {
    id: 'po3', tenantId: 't1', poNumber: 'PO-2025-003', vendorId: 'v2',
    status: 'pending_approval', orderDate: '2025-01-10',
    totalCost: 6600, currency: 'USD',
    lineItems: [
      { id: 'li5', productId: 'p1', productName: 'Microsoft 365 E3 Add-on (30 seats)', quantity: 30, unitCost: 220, totalCost: 6600 },
    ],
    notes: 'Additional M365 licenses for new hires', createdAt: '2025-01-10T09:00:00Z',
  },
];

// ============================================================
// MOCK CONTRACTS
// ============================================================
export const mockContracts: Contract[] = [
  {
    id: 'con1', tenantId: 't1', name: 'Dell Hardware Maintenance Agreement',
    contractNumber: 'CNT-2024-001', vendorId: 'v1', type: 'maintenance',
    status: 'active', startDate: '2024-01-01', endDate: '2026-12-31',
    value: 24000, currency: 'USD', renewalNotifyDays: 90,
    linkedAssetIds: ['a1001', 'a1002', 'a2001', 'a2002'], documents: [],
    notes: '3-year ProSupport Plus contract. NBD on-site service.',
    createdAt: '2024-01-01T10:00:00Z',
  },
  {
    id: 'con2', tenantId: 't1', name: 'Cisco SmartNet Service',
    contractNumber: 'CNT-2024-002', vendorId: 'v3', type: 'support',
    status: 'expiring_soon', startDate: '2023-01-15', endDate: '2025-01-15',
    value: 8500, currency: 'USD', renewalNotifyDays: 60,
    linkedAssetIds: ['a3001'], documents: [],
    notes: 'SmartNet total care for core network equipment.',
    createdAt: '2023-01-15T10:00:00Z',
  },
  {
    id: 'con3', tenantId: 't1', name: 'Microsoft Enterprise Agreement',
    contractNumber: 'CNT-2025-001', vendorId: 'v2', type: 'license',
    status: 'active', startDate: '2025-01-01', endDate: '2027-12-31',
    value: 85000, currency: 'USD', renewalNotifyDays: 120,
    linkedAssetIds: [], documents: [],
    notes: 'Enterprise-wide Microsoft 365 and Azure licensing.',
    createdAt: '2025-01-01T10:00:00Z',
  },
];

// ============================================================
// MOCK WORKLOGS
// ============================================================
export const mockWorklogs: Worklog[] = [
  {
    id: 'wl1', incidentId: 'i1001', technicianId: 'u2',
    description: 'Initial investigation: Checked Exchange service status. All services stopped. Attempting restart.',
    timeSpentMinutes: 45, isBillable: false, executedTime: '2025-01-10T08:30:00Z', createdAt: '2025-01-10T09:15:00Z',
  },
  {
    id: 'wl2', incidentId: 'i1001', technicianId: 'u2',
    description: 'Identified corrupt transaction logs. Running eseutil recovery.',
    timeSpentMinutes: 90, isBillable: false, executedTime: '2025-01-10T09:15:00Z', createdAt: '2025-01-10T10:45:00Z',
  },
  {
    id: 'wl3', incidentId: 'i1002', technicianId: 'u7',
    description: 'Contacted user. Confirmed keyboard failure. Ordered replacement keyboard.',
    timeSpentMinutes: 20, isBillable: false, executedTime: '2025-01-10T10:00:00Z', createdAt: '2025-01-10T10:20:00Z',
  },
  {
    id: 'wl4', incidentId: 'i1006', technicianId: 'u4',
    description: 'Analyzed SQL Server wait stats. Identified blocking queries from Report job.',
    timeSpentMinutes: 60, isBillable: false, executedTime: '2025-01-10T08:30:00Z', createdAt: '2025-01-10T09:30:00Z',
  },
];

// ============================================================
// MOCK NOTES
// ============================================================
export const mockNotes: Note[] = [
  {
    id: 'note1', incidentId: 'i1001', authorId: 'u2',
    content: 'Exchange Transport service and Information Store service are both down. Attempting clean restart. Please hold all email communication for now.',
    isPublic: false, createdAt: '2025-01-10T08:30:00Z', updatedAt: '2025-01-10T08:30:00Z',
  },
  {
    id: 'note2', incidentId: 'i1001', authorId: 'u5',
    content: 'Escalating to Microsoft Premier Support. Case number: 2025011089432. ETA for callback: 30 minutes.',
    isPublic: false, createdAt: '2025-01-10T09:00:00Z', updatedAt: '2025-01-10T09:00:00Z',
  },
  {
    id: 'note3', incidentId: 'i1003', authorId: 'u4',
    content: 'VPN concentrator logs show RADIUS authentication timeouts. Checking NPS server health.',
    isPublic: false, createdAt: '2025-01-10T09:30:00Z', updatedAt: '2025-01-10T09:30:00Z',
  },
];

// ============================================================
// MOCK AUDIT LOGS
// ============================================================
export const mockAuditLogs: AuditLog[] = [
  {
    id: 'al1', tenantId: 't1', entityId: 'i1001', entityType: 'incident',
    action: 'created', changedById: 'u3',
    changes: [], timestamp: '2025-01-10T08:00:00Z', ipAddress: '192.168.1.101',
  },
  {
    id: 'al2', tenantId: 't1', entityId: 'i1001', entityType: 'incident',
    action: 'assigned', changedById: 'u1',
    changes: [{ field: 'assignedToId', oldValue: null, newValue: 'u2' }],
    timestamp: '2025-01-10T08:05:00Z', ipAddress: '192.168.1.100',
  },
  {
    id: 'al3', tenantId: 't1', entityId: 'i1001', entityType: 'incident',
    action: 'status_changed', changedById: 'u2',
    changes: [{ field: 'status', oldValue: 'open', newValue: 'in_progress' }],
    timestamp: '2025-01-10T08:30:00Z', ipAddress: '192.168.1.102',
  },
];

// ============================================================
// MOCK BUSINESS RULES
// ============================================================
export const mockBusinessRules: BusinessRule[] = [
  {
    id: 'br1', tenantId: 't1', name: 'Auto-assign Critical Network Incidents',
    description: 'Automatically assigns critical network incidents to the Infrastructure team',
    trigger: 'on_create', isActive: true, order: 1,
    conditions: [
      { field: 'priority', operator: 'equals', value: 'critical' },
      { field: 'category', operator: 'equals', value: 'Network' },
    ],
    actions: [
      { type: 'assign_group', value: 'g2' },
      { type: 'set_sla', value: 'sla1' },
      { type: 'send_notification', value: 'u5' },
    ],
    createdAt: '2024-06-01T10:00:00Z',
  },
  {
    id: 'br2', tenantId: 't1', name: 'VIP User Priority Escalation',
    description: 'Escalates priority to High for incidents from management team',
    trigger: 'on_create', isActive: true, order: 2,
    conditions: [
      { field: 'requesterRole', operator: 'in', value: ['manager', 'admin'] },
    ],
    actions: [
      { type: 'set_priority', value: 'high' },
      { type: 'assign_group', value: 'g1' },
    ],
    createdAt: '2024-06-15T10:00:00Z',
  },
  {
    id: 'br3', tenantId: 't1', name: 'Email Category Auto-Routing',
    description: 'Route email-related issues to Tier 1 support group',
    trigger: 'on_create', isActive: false, order: 3,
    conditions: [
      { field: 'category', operator: 'equals', value: 'Email' },
    ],
    actions: [
      { type: 'assign_group', value: 'g1' },
      { type: 'set_sla', value: 'sla2' },
    ],
    createdAt: '2024-07-01T10:00:00Z',
  },
];

// ============================================================
// MOCK CANNED RESPONSES
// ============================================================
export const mockCannedResponses: CannedResponse[] = [
  {
    id: 'cr1', tenantId: 't1', name: 'Ticket Acknowledgement',
    content: 'Thank you for contacting IT Support. We have received your request ({{ticket_id}}) and it has been assigned to our team. We will get back to you within our SLA timeframe. You can track your ticket status at the Self-Service Portal.',
    category: 'Acknowledgements', createdById: 'u1', isGlobal: true,
  },
  {
    id: 'cr2', tenantId: 't1', name: 'Request for More Information',
    content: 'Hello {{requester_name}}, Thank you for your patience. To better assist you, could you please provide the following information:\n\n1. When did this issue first occur?\n2. What steps have you already tried?\n3. Are other users experiencing the same issue?\n\nThis will help us resolve your issue faster.',
    category: 'Information Requests', createdById: 'u1', isGlobal: true,
  },
  {
    id: 'cr3', tenantId: 't1', name: 'Password Reset Instructions',
    content: 'Hi {{requester_name}}, To reset your password, please follow these steps:\n\n1. Visit https://passwordreset.microsoftonline.com\n2. Enter your work email address\n3. Follow the verification steps\n4. Create a new password meeting our complexity requirements\n\nIf you continue to experience issues, please reply to this ticket.',
    category: 'How-To Guides', createdById: 'u2', isGlobal: false,
  },
  {
    id: 'cr4', tenantId: 't1', name: 'Ticket Resolution Confirmation',
    content: 'Hello {{requester_name}}, We are pleased to inform you that your ticket {{ticket_id}} has been resolved. Please verify if the issue has been resolved on your end. If you are satisfied with the resolution, no further action is needed and the ticket will be automatically closed in 48 hours. If the issue persists, please reply to reopen the ticket.',
    category: 'Resolutions', createdById: 'u1', isGlobal: true,
  },
];

// ============================================================
// MOCK NOTIFICATIONS
// ============================================================
export const mockNotifications: Notification[] = [
  {
    id: 'n1', userId: 'u1', type: 'sla_breach',
    title: 'SLA Breach: INC-1001', message: 'Email server incident has breached SLA. Resolution time exceeded by 2 hours.',
    entityId: 'i1001', entityType: 'incident', isRead: false, createdAt: '2025-01-10T10:00:00Z',
  },
  {
    id: 'n2', userId: 'u1', type: 'assignment',
    title: 'New Assignment: INC-1006', message: 'DB Server CPU incident has been assigned to Infrastructure Team.',
    entityId: 'i1006', entityType: 'incident', isRead: false, createdAt: '2025-01-10T09:00:00Z',
  },
  {
    id: 'n3', userId: 'u1', type: 'comment',
    title: 'New Comment on INC-1003', message: 'Sarah Kim added a note: "VPN concentrator logs reviewed."',
    entityId: 'i1003', entityType: 'incident', isRead: true, createdAt: '2025-01-10T09:30:00Z',
  },
  {
    id: 'n4', userId: 'u1', type: 'system',
    title: 'Contract Expiring: Cisco SmartNet',
    message: 'Cisco SmartNet Service contract expires on January 15, 2025. Please initiate renewal.',
    entityId: 'con2', entityType: 'contract', isRead: false, createdAt: '2025-01-10T08:00:00Z',
  },
  {
    id: 'n5', userId: 'u1', type: 'approval',
    title: 'PO Approval Required: PO-2025-003',
    message: 'Purchase Order PO-2025-003 for $6,600 is pending your approval.',
    entityId: 'po3', entityType: 'purchase_order', isRead: false, createdAt: '2025-01-10T09:00:00Z',
  },
  {
    id: 'n6', userId: 'u1', type: 'status_change',
    title: 'INC-1009 Closed',
    message: 'Incident SharePoint access denied has been closed after resolution confirmation.',
    entityId: 'i1009', entityType: 'incident', isRead: true, createdAt: '2025-01-09T16:00:00Z',
  },
];
