// ============================================================
// DATABASE TABLE DEFINITIONS & TYPESCRIPT INTERFACES
// ManageEngine ServiceDesk Plus Cloud Clone
// ============================================================

// ---- MULTI-TENANCY & RBAC ----

export interface Tenant {
  id: string;
  name: string;
  domain: string;
  plan: 'starter' | 'growth' | 'enterprise';
  createdAt: string;
  settings: TenantSettings;
}

export interface TenantSettings {
  timezone: string;
  dateFormat: string;
  language: string;
  logoUrl?: string;
  primaryColor: string;
}

export interface User {
  id: string;
  tenantId: string;
  email: string;
  firstName: string;
  lastName: string;
  displayName: string;
  role: 'admin' | 'technician' | 'end_user' | 'manager';
  department: string;
  site: string;
  phone?: string;
  avatarUrl?: string;
  isActive: boolean;
  createdAt: string;
  lastLoginAt?: string;
  groups: string[];
}

export interface Role {
  id: string;
  name: string;
  permissions: Permission[];
  description: string;
}

export interface Permission {
  module: string;
  actions: ('create' | 'read' | 'update' | 'delete' | 'assign')[];
}

// ---- INCIDENT MANAGEMENT TABLES ----

/**
 * TABLE: incidents
 * Primary entity for all incident records
 */
export interface Incident {
  id: string;
  displayId: string;           // e.g. INC-1042
  tenantId: string;
  title: string;
  description: string;
  status: IncidentStatus;
  priority: Priority;
  urgency: Urgency;
  impact: Impact;
  category: string;
  subCategory: string;
  item: string;
  requesterId: string;
  requester?: User;
  assignedToId?: string;
  assignedTo?: User;
  assignedGroupId?: string;
  assignedGroup?: TechnicianGroup;
  siteId: string;
  source: TicketSource;
  tags: string[];
  dueByTime?: string;
  firstResponseDue?: string;
  resolvedAt?: string;
  closedAt?: string;
  createdAt: string;
  updatedAt: string;
  slaId?: string;
  sla?: SLA;
  slaStatus: 'within' | 'due_soon' | 'overdue' | 'paused';
  linkedProblems: string[];
  linkedChanges: string[];
  linkedAssets: string[];
  customFields: Record<string, unknown>;
  attachments: Attachment[];
  isParent: boolean;
  parentId?: string;
  childIds: string[];
  mergedIntoId?: string;
  isMerged: boolean;
}

export type IncidentStatus =
  | 'open'
  | 'in_progress'
  | 'pending'
  | 'resolved'
  | 'closed'
  | 'on_hold';

export type Priority = 'critical' | 'high' | 'medium' | 'low';
export type Urgency = 'critical' | 'high' | 'medium' | 'low';
export type Impact = 'extensive' | 'significant' | 'moderate' | 'minor';
export type TicketSource = 'email' | 'portal' | 'phone' | 'chat' | 'api' | 'auto';

/**
 * TABLE: incident_worklogs
 * Time tracking entries per incident
 */
export interface Worklog {
  id: string;
  incidentId: string;
  technicianId: string;
  technician?: User;
  description: string;
  timeSpentMinutes: number;
  isBillable: boolean;
  executedTime: string;
  createdAt: string;
}

/**
 * TABLE: incident_notes
 * Public and private notes on incidents
 */
export interface Note {
  id: string;
  incidentId: string;
  authorId: string;
  author?: User;
  content: string;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

/**
 * TABLE: sla_policies
 * SLA definitions with response and resolution times
 */
export interface SLA {
  id: string;
  tenantId: string;
  name: string;
  description: string;
  priority: Priority;
  responseTimeHours: number;
  resolutionTimeHours: number;
  operationalHours: 'business' | '24x7';
  escalations: SLAEscalation[];
  isActive: boolean;
}

export interface SLAEscalation {
  level: number;
  notifyBefore: number; // minutes before breach
  notifyAfterBreach: number;
  notifyTo: string[];
  escalateToId?: string;
}

/**
 * TABLE: business_rules
 * Automated routing and field setting rules
 */
export interface BusinessRule {
  id: string;
  tenantId: string;
  name: string;
  description: string;
  trigger: 'on_create' | 'on_update' | 'on_time_elapsed';
  isActive: boolean;
  order: number;
  conditions: RuleCondition[];
  actions: RuleAction[];
  createdAt: string;
}

export interface RuleCondition {
  field: string;
  operator: 'equals' | 'contains' | 'starts_with' | 'in' | 'not_equals';
  value: string | string[];
}

export interface RuleAction {
  type: 'assign_to' | 'set_priority' | 'set_category' | 'send_notification' | 'set_sla' | 'set_group' | 'assign_group';
  value: string;
}

/**
 * TABLE: categories
 * Hierarchical category/subcategory/item tree
 */
export interface Category {
  id: string;
  tenantId: string;
  name: string;
  parentId?: string;
  level: 'category' | 'subcategory' | 'item';
  icon?: string;
  isActive: boolean;
}

/**
 * TABLE: technician_groups
 * Groups of technicians for assignment
 */
export interface TechnicianGroup {
  id: string;
  tenantId: string;
  name: string;
  description: string;
  memberIds: string[];
  members?: User[];
  leadId?: string;
  siteId?: string;
}

/**
 * TABLE: canned_responses
 * Pre-defined response templates
 */
export interface CannedResponse {
  id: string;
  tenantId: string;
  name: string;
  content: string;
  category: string;
  createdById: string;
  isGlobal: boolean;
}

/**
 * TABLE: attachments
 * File attachments for any entity
 */
export interface Attachment {
  id: string;
  entityId: string;
  entityType: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  url: string;
  uploadedById: string;
  uploadedAt: string;
}

/**
 * TABLE: audit_logs
 * Immutable change history for all records
 */
export interface AuditLog {
  id: string;
  tenantId: string;
  entityId: string;
  entityType: string;
  action: 'created' | 'updated' | 'deleted' | 'assigned' | 'status_changed';
  changedById: string;
  changedBy?: User;
  changes: FieldChange[];
  timestamp: string;
  ipAddress?: string;
}

export interface FieldChange {
  field: string;
  oldValue: unknown;
  newValue: unknown;
}

// ---- ASSET MANAGEMENT TABLES ----

/**
 * TABLE: assets
 * Core asset inventory record
 */
export interface Asset {
  id: string;
  displayId: string;            // e.g. AST-2047
  tenantId: string;
  name: string;
  assetTag: string;
  serialNumber?: string;
  barcode?: string;
  type: AssetType;
  status: AssetStatus;
  state: AssetState;
  category: AssetCategory;
  productId?: string;
  product?: Product;
  vendorId?: string;
  vendor?: Vendor;
  siteId: string;
  locationId?: string;
  location?: Location;
  departmentId?: string;
  assignedUserId?: string;
  assignedUser?: User;
  purchaseDate?: string;
  warrantyExpiryDate?: string;
  expiryDate?: string;
  purchaseCost?: number;
  currentValue?: number;
  depreciationRate?: number;
  acquisitionType: 'purchased' | 'leased' | 'rented' | 'donated';
  discoveryMethod: 'agent' | 'agentless' | 'manual' | 'import';
  lastScannedAt?: string;
  ipAddress?: string;
  macAddress?: string;
  osName?: string;
  osVersion?: string;
  osServicePack?: string;
  cpuModel?: string;
  cpuCores?: number;
  ramGB?: number;
  diskGB?: number;
  customFields: Record<string, unknown>;
  attachments: Attachment[];
  relationships: AssetRelationship[];
  softwareInstalled: InstalledSoftware[];
  createdAt: string;
  updatedAt: string;
  lifecycleStage: LifecycleStage;
}

export type AssetType = 'workstation' | 'server' | 'laptop' | 'mobile' | 'printer' | 'switch' | 'router' | 'software' | 'other';
export type AssetStatus = 'in_use' | 'available' | 'in_repair' | 'retired' | 'stolen' | 'disposed' | 'in_store';
export type AssetState = 'active' | 'inactive';
export type AssetCategory = 'hardware' | 'software' | 'network' | 'peripheral' | 'consumable';
export type LifecycleStage = 'procurement' | 'deployment' | 'in_use' | 'maintenance' | 'end_of_life' | 'disposed';

/**
 * TABLE: asset_relationships (CMDB)
 * Maps dependencies between CIs
 */
export interface AssetRelationship {
  id: string;
  sourceAssetId: string;
  targetAssetId: string;
  targetAsset?: Asset;
  relationshipType: 'depends_on' | 'used_by' | 'hosts' | 'connects_to' | 'runs_on' | 'is_part_of';
  description?: string;
}

/**
 * TABLE: products
 * Product catalog for assets
 */
export interface Product {
  id: string;
  tenantId: string;
  name: string;
  type: AssetType;
  manufacturer: string;
  partNumber?: string;
  description?: string;
  vendorId?: string;
}

/**
 * TABLE: vendors
 * Vendor/supplier records
 */
export interface Vendor {
  id: string;
  tenantId: string;
  name: string;
  contactName?: string;
  email?: string;
  phone?: string;
  website?: string;
  address?: string;
  description?: string;
  isActive: boolean;
}

/**
 * TABLE: software_licenses
 * Software license tracking
 */
export interface SoftwareLicense {
  id: string;
  tenantId: string;
  name: string;
  manufacturer: string;
  version?: string;
  licenseType: 'per_seat' | 'site' | 'concurrent' | 'subscription' | 'oem' | 'freeware';
  totalLicenses: number;
  usedLicenses: number;
  availableLicenses: number;
  expiryDate?: string;
  purchaseDate?: string;
  cost?: number;
  complianceStatus: 'compliant' | 'over_licensed' | 'under_licensed' | 'expiring_soon' | 'expired';
  purchaseOrderId?: string;
  vendorId?: string;
  vendor?: Vendor;
  notes?: string;
}

/**
 * TABLE: installed_software
 * Software found on assets during discovery
 */
export interface InstalledSoftware {
  id: string;
  assetId: string;
  softwareName: string;
  version?: string;
  publisher?: string;
  installedOn: string;
  licenseId?: string;
  isManaged: boolean;
}

/**
 * TABLE: locations
 * Physical locations/rooms
 */
export interface Location {
  id: string;
  tenantId: string;
  name: string;
  siteId: string;
  building?: string;
  floor?: string;
  room?: string;
  parentId?: string;
}

/**
 * TABLE: sites
 * Physical office sites
 */
export interface Site {
  id: string;
  tenantId: string;
  name: string;
  city?: string;
  country?: string;
  timezone: string;
}

/**
 * TABLE: purchase_orders
 * PO management for asset procurement
 */
export interface PurchaseOrder {
  id: string;
  tenantId: string;
  poNumber: string;
  vendorId: string;
  vendor?: Vendor;
  status: 'draft' | 'pending_approval' | 'approved' | 'ordered' | 'received' | 'cancelled';
  orderDate: string;
  expectedDelivery?: string;
  receivedDate?: string;
  totalCost: number;
  currency: string;
  lineItems: POLineItem[];
  approvedById?: string;
  notes?: string;
  createdAt: string;
}

export interface POLineItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitCost: number;
  totalCost: number;
}

/**
 * TABLE: contracts
 * IT contracts with vendors
 */
export interface Contract {
  id: string;
  tenantId: string;
  name: string;
  contractNumber: string;
  vendorId: string;
  vendor?: Vendor;
  type: 'maintenance' | 'support' | 'lease' | 'license' | 'service';
  status: 'active' | 'expired' | 'expiring_soon' | 'cancelled' | 'draft';
  startDate: string;
  endDate: string;
  value: number;
  currency: string;
  renewalNotifyDays: number;
  linkedAssetIds: string[];
  documents: Attachment[];
  notes?: string;
  createdAt: string;
}

// ---- DASHBOARD & ANALYTICS ----

export interface DashboardWidget {
  id: string;
  type: 'count' | 'chart_bar' | 'chart_line' | 'chart_pie' | 'list' | 'gauge';
  title: string;
  module: 'incidents' | 'assets' | 'changes' | 'problems';
  dataKey: string;
  position: { x: number; y: number; w: number; h: number };
}

export interface KPIMetric {
  label: string;
  value: number | string;
  change?: number;
  changeLabel?: string;
  trend: 'up' | 'down' | 'flat';
  color: string;
  icon: string;
}

// ---- NOTIFICATION ----
export interface Notification {
  id: string;
  userId: string;
  type: 'assignment' | 'sla_breach' | 'comment' | 'status_change' | 'approval' | 'system';
  title: string;
  message: string;
  entityId?: string;
  entityType?: string;
  isRead: boolean;
  createdAt: string;
}

// ---- GLOBAL SEARCH ----
export interface SearchResult {
  id: string;
  type: 'incident' | 'asset' | 'user' | 'solution';
  title: string;
  subtitle: string;
  url: string;
}
