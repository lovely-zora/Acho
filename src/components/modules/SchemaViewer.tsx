import { Database, Table2, Key, Link2, Info } from 'lucide-react';
import { cn } from '../../utils/helpers';

const INCIDENT_TABLES = [
  {
    name: 'incidents',
    description: 'Core incident records — Primary entity for all support tickets',
    color: 'border-blue-300 bg-blue-50',
    headerColor: 'bg-blue-600',
    fields: [
      { name: 'id', type: 'UUID', pk: true, desc: 'Primary key' },
      { name: 'display_id', type: 'VARCHAR(20)', desc: 'Human-readable ID (e.g. INC-1001)', unique: true },
      { name: 'tenant_id', type: 'UUID', fk: true, desc: '→ tenants.id (multi-tenancy)' },
      { name: 'title', type: 'VARCHAR(500)', desc: 'Brief summary' },
      { name: 'description', type: 'TEXT', desc: 'Full incident description' },
      { name: 'status', type: 'ENUM', desc: 'open|in_progress|pending|resolved|closed|on_hold' },
      { name: 'priority', type: 'ENUM', desc: 'critical|high|medium|low' },
      { name: 'urgency', type: 'ENUM', desc: 'critical|high|medium|low' },
      { name: 'impact', type: 'ENUM', desc: 'extensive|significant|moderate|minor' },
      { name: 'category_id', type: 'UUID', fk: true, desc: '→ categories.id' },
      { name: 'requester_id', type: 'UUID', fk: true, desc: '→ users.id' },
      { name: 'assigned_to_id', type: 'UUID', fk: true, desc: '→ users.id (technician)' },
      { name: 'assigned_group_id', type: 'UUID', fk: true, desc: '→ technician_groups.id' },
      { name: 'site_id', type: 'UUID', fk: true, desc: '→ sites.id' },
      { name: 'source', type: 'ENUM', desc: 'email|portal|phone|chat|api|auto' },
      { name: 'sla_id', type: 'UUID', fk: true, desc: '→ sla_policies.id' },
      { name: 'sla_status', type: 'ENUM', desc: 'within|due_soon|overdue|paused' },
      { name: 'due_by_time', type: 'TIMESTAMPTZ', desc: 'Resolution deadline' },
      { name: 'first_response_due', type: 'TIMESTAMPTZ', desc: 'First response deadline' },
      { name: 'resolved_at', type: 'TIMESTAMPTZ', desc: 'Resolution timestamp' },
      { name: 'closed_at', type: 'TIMESTAMPTZ', desc: 'Closure timestamp' },
      { name: 'tags', type: 'TEXT[]', desc: 'Searchable tags array' },
      { name: 'custom_fields', type: 'JSONB', desc: 'Dynamic custom field values' },
      { name: 'is_parent', type: 'BOOLEAN', desc: 'Master incident flag' },
      { name: 'parent_id', type: 'UUID', fk: true, desc: '→ incidents.id (self-ref)' },
      { name: 'merged_into_id', type: 'UUID', fk: true, desc: '→ incidents.id (merged)' },
      { name: 'created_at', type: 'TIMESTAMPTZ', desc: 'Record creation time' },
      { name: 'updated_at', type: 'TIMESTAMPTZ', desc: 'Last modification time' },
    ],
  },
  {
    name: 'incident_worklogs',
    description: 'Time tracking and billable hours per incident',
    color: 'border-purple-300 bg-purple-50',
    headerColor: 'bg-purple-600',
    fields: [
      { name: 'id', type: 'UUID', pk: true, desc: 'Primary key' },
      { name: 'incident_id', type: 'UUID', fk: true, desc: '→ incidents.id' },
      { name: 'technician_id', type: 'UUID', fk: true, desc: '→ users.id' },
      { name: 'description', type: 'TEXT', desc: 'Work performed description' },
      { name: 'time_spent_minutes', type: 'INTEGER', desc: 'Duration in minutes' },
      { name: 'is_billable', type: 'BOOLEAN', desc: 'Billing flag' },
      { name: 'executed_time', type: 'TIMESTAMPTZ', desc: 'When work was performed' },
      { name: 'created_at', type: 'TIMESTAMPTZ', desc: 'Log entry creation' },
    ],
  },
  {
    name: 'incident_notes',
    description: 'Public/private note threads on incidents',
    color: 'border-green-300 bg-green-50',
    headerColor: 'bg-green-600',
    fields: [
      { name: 'id', type: 'UUID', pk: true, desc: 'Primary key' },
      { name: 'incident_id', type: 'UUID', fk: true, desc: '→ incidents.id' },
      { name: 'author_id', type: 'UUID', fk: true, desc: '→ users.id' },
      { name: 'content', type: 'TEXT', desc: 'Note body (supports markdown)' },
      { name: 'is_public', type: 'BOOLEAN', desc: 'Visible to requester' },
      { name: 'created_at', type: 'TIMESTAMPTZ', desc: 'Creation timestamp' },
    ],
  },
  {
    name: 'sla_policies',
    description: 'SLA definitions with response/resolution targets',
    color: 'border-orange-300 bg-orange-50',
    headerColor: 'bg-orange-600',
    fields: [
      { name: 'id', type: 'UUID', pk: true, desc: 'Primary key' },
      { name: 'tenant_id', type: 'UUID', fk: true, desc: '→ tenants.id' },
      { name: 'name', type: 'VARCHAR(255)', desc: 'SLA policy name' },
      { name: 'priority', type: 'ENUM', desc: 'Applicable priority level' },
      { name: 'response_time_hours', type: 'DECIMAL', desc: 'First response target hours' },
      { name: 'resolution_time_hours', type: 'DECIMAL', desc: 'Resolution target hours' },
      { name: 'operational_hours', type: 'ENUM', desc: 'business|24x7' },
      { name: 'escalations', type: 'JSONB', desc: 'Escalation rules array' },
      { name: 'is_active', type: 'BOOLEAN', desc: 'Policy enabled flag' },
    ],
  },
  {
    name: 'business_rules',
    description: 'Automated routing and field assignment rules',
    color: 'border-teal-300 bg-teal-50',
    headerColor: 'bg-teal-600',
    fields: [
      { name: 'id', type: 'UUID', pk: true, desc: 'Primary key' },
      { name: 'tenant_id', type: 'UUID', fk: true, desc: '→ tenants.id' },
      { name: 'name', type: 'VARCHAR(255)', desc: 'Rule name' },
      { name: 'trigger', type: 'ENUM', desc: 'on_create|on_update|on_time_elapsed' },
      { name: 'is_active', type: 'BOOLEAN', desc: 'Rule enabled' },
      { name: 'order', type: 'INTEGER', desc: 'Processing priority order' },
      { name: 'conditions', type: 'JSONB', desc: '[{field, operator, value}] array' },
      { name: 'actions', type: 'JSONB', desc: '[{type, value}] array' },
    ],
  },
];

const ASSET_TABLES = [
  {
    name: 'assets',
    description: 'Core asset inventory — hardware, software, network CIs',
    color: 'border-emerald-300 bg-emerald-50',
    headerColor: 'bg-emerald-600',
    fields: [
      { name: 'id', type: 'UUID', pk: true, desc: 'Primary key' },
      { name: 'display_id', type: 'VARCHAR(20)', desc: 'Human-readable ID (e.g. AST-1001)', unique: true },
      { name: 'tenant_id', type: 'UUID', fk: true, desc: '→ tenants.id' },
      { name: 'name', type: 'VARCHAR(500)', desc: 'Asset display name' },
      { name: 'asset_tag', type: 'VARCHAR(100)', desc: 'Physical asset tag', unique: true },
      { name: 'serial_number', type: 'VARCHAR(200)', desc: 'Manufacturer serial number' },
      { name: 'barcode', type: 'VARCHAR(200)', desc: 'Barcode/QR code value' },
      { name: 'type', type: 'ENUM', desc: 'workstation|server|laptop|printer|switch...' },
      { name: 'status', type: 'ENUM', desc: 'in_use|available|in_repair|retired|disposed...' },
      { name: 'category', type: 'ENUM', desc: 'hardware|software|network|peripheral' },
      { name: 'product_id', type: 'UUID', fk: true, desc: '→ products.id' },
      { name: 'vendor_id', type: 'UUID', fk: true, desc: '→ vendors.id' },
      { name: 'site_id', type: 'UUID', fk: true, desc: '→ sites.id' },
      { name: 'location_id', type: 'UUID', fk: true, desc: '→ locations.id' },
      { name: 'assigned_user_id', type: 'UUID', fk: true, desc: '→ users.id' },
      { name: 'purchase_date', type: 'DATE', desc: 'Date of purchase' },
      { name: 'warranty_expiry_date', type: 'DATE', desc: 'Warranty expiration date' },
      { name: 'purchase_cost', type: 'DECIMAL(12,2)', desc: 'Original purchase cost' },
      { name: 'current_value', type: 'DECIMAL(12,2)', desc: 'Depreciated current value' },
      { name: 'depreciation_rate', type: 'DECIMAL(5,2)', desc: 'Annual depreciation %' },
      { name: 'acquisition_type', type: 'ENUM', desc: 'purchased|leased|rented|donated' },
      { name: 'discovery_method', type: 'ENUM', desc: 'agent|agentless|manual|import' },
      { name: 'last_scanned_at', type: 'TIMESTAMPTZ', desc: 'Last network scan' },
      { name: 'ip_address', type: 'INET', desc: 'Network IP address' },
      { name: 'mac_address', type: 'MACADDR', desc: 'Network MAC address' },
      { name: 'os_name', type: 'VARCHAR(200)', desc: 'Operating system name' },
      { name: 'os_version', type: 'VARCHAR(100)', desc: 'OS version/build' },
      { name: 'cpu_model', type: 'VARCHAR(300)', desc: 'Processor model' },
      { name: 'cpu_cores', type: 'SMALLINT', desc: 'Number of CPU cores' },
      { name: 'ram_gb', type: 'INTEGER', desc: 'RAM in gigabytes' },
      { name: 'disk_gb', type: 'INTEGER', desc: 'Total storage in gigabytes' },
      { name: 'lifecycle_stage', type: 'ENUM', desc: 'procurement|deployment|in_use|maintenance|disposed' },
      { name: 'custom_fields', type: 'JSONB', desc: 'Dynamic field values' },
    ],
  },
  {
    name: 'asset_relationships',
    description: 'CMDB CI relationship graph (dependency mapping)',
    color: 'border-cyan-300 bg-cyan-50',
    headerColor: 'bg-cyan-600',
    fields: [
      { name: 'id', type: 'UUID', pk: true, desc: 'Primary key' },
      { name: 'source_asset_id', type: 'UUID', fk: true, desc: '→ assets.id (from)' },
      { name: 'target_asset_id', type: 'UUID', fk: true, desc: '→ assets.id (to)' },
      { name: 'relationship_type', type: 'ENUM', desc: 'depends_on|connects_to|hosts|runs_on|is_part_of|used_by' },
      { name: 'description', type: 'TEXT', desc: 'Relationship notes' },
    ],
  },
  {
    name: 'software_licenses',
    description: 'Software license tracking and compliance management',
    color: 'border-pink-300 bg-pink-50',
    headerColor: 'bg-pink-600',
    fields: [
      { name: 'id', type: 'UUID', pk: true, desc: 'Primary key' },
      { name: 'tenant_id', type: 'UUID', fk: true, desc: '→ tenants.id' },
      { name: 'name', type: 'VARCHAR(500)', desc: 'Software name' },
      { name: 'manufacturer', type: 'VARCHAR(300)', desc: 'Software publisher' },
      { name: 'license_type', type: 'ENUM', desc: 'per_seat|site|concurrent|subscription|oem' },
      { name: 'total_licenses', type: 'INTEGER', desc: 'Total purchased licenses' },
      { name: 'used_licenses', type: 'INTEGER', desc: 'Currently assigned licenses' },
      { name: 'expiry_date', type: 'DATE', desc: 'License expiration date' },
      { name: 'cost', type: 'DECIMAL(12,2)', desc: 'Cost per license unit' },
      { name: 'compliance_status', type: 'ENUM', desc: 'compliant|under_licensed|over_licensed|expiring_soon' },
      { name: 'vendor_id', type: 'UUID', fk: true, desc: '→ vendors.id' },
    ],
  },
  {
    name: 'purchase_orders',
    description: 'IT procurement purchase orders',
    color: 'border-yellow-300 bg-yellow-50',
    headerColor: 'bg-yellow-600',
    fields: [
      { name: 'id', type: 'UUID', pk: true, desc: 'Primary key' },
      { name: 'po_number', type: 'VARCHAR(100)', desc: 'PO reference number', unique: true },
      { name: 'vendor_id', type: 'UUID', fk: true, desc: '→ vendors.id' },
      { name: 'status', type: 'ENUM', desc: 'draft|pending_approval|approved|ordered|received' },
      { name: 'order_date', type: 'DATE', desc: 'Order placement date' },
      { name: 'total_cost', type: 'DECIMAL(14,2)', desc: 'Total order cost' },
      { name: 'currency', type: 'VARCHAR(3)', desc: 'ISO 4217 currency code' },
      { name: 'line_items', type: 'JSONB', desc: '[{productId, qty, unitCost}] array' },
      { name: 'approved_by_id', type: 'UUID', fk: true, desc: '→ users.id' },
    ],
  },
];

function TableCard({ table }: { table: typeof INCIDENT_TABLES[0] }) {
  return (
    <div className={cn('rounded-xl border-2 overflow-hidden', table.color)}>
      <div className={cn('px-4 py-3 text-white', table.headerColor)}>
        <div className="flex items-center gap-2">
          <Database size={16} />
          <span className="font-bold font-mono">{table.name}</span>
          <span className="text-xs opacity-80 ml-auto">{table.fields.length} columns</span>
        </div>
        <p className="text-xs opacity-80 mt-0.5">{table.description}</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead className="bg-white/70 border-b border-gray-200">
            <tr>
              <th className="px-3 py-2 text-left font-semibold text-gray-500">Column</th>
              <th className="px-3 py-2 text-left font-semibold text-gray-500">Type</th>
              <th className="px-3 py-2 text-left font-semibold text-gray-500">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white/50">
            {table.fields.map(field => (
              <tr key={field.name} className="hover:bg-white/80 transition-colors">
                <td className="px-3 py-1.5">
                  <div className="flex items-center gap-1.5">
                    {field.pk && <span title="Primary Key"><Key size={10} className="text-yellow-500" /></span>}
                    {field.fk && <span title="Foreign Key"><Link2 size={10} className="text-blue-500" /></span>}
                    {field.unique && <span className="text-[8px] bg-purple-100 text-purple-700 rounded px-1 font-bold">UQ</span>}
                    <span className={cn('font-mono font-semibold', field.pk ? 'text-yellow-700' : field.fk ? 'text-blue-700' : 'text-gray-800')}>
                      {field.name}
                    </span>
                  </div>
                </td>
                <td className="px-3 py-1.5">
                  <span className="font-mono text-purple-700 bg-purple-50 rounded px-1.5 py-0.5 text-[10px]">{field.type}</span>
                </td>
                <td className="px-3 py-1.5 text-gray-500">{field.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function SchemaViewer() {
  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900">Database Schema Viewer</h1>
            <p className="text-sm text-gray-500 mt-0.5">Complete PostgreSQL table definitions for Incident & Asset Management</p>
          </div>
          <div className="flex items-center gap-2 text-xs bg-gray-50 border border-gray-200 rounded-lg px-3 py-2">
            <Key size={12} className="text-yellow-500" /> PK
            <Link2 size={12} className="text-blue-500 ml-2" /> FK
            <span className="bg-purple-100 text-purple-700 rounded px-1 font-bold ml-2">UQ</span> Unique
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-auto p-6">
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-xl flex items-start gap-3">
          <Info size={18} className="text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-700">
            <strong>Architecture:</strong> Multi-tenant PostgreSQL schema with Row-Level Security (RLS). All tables include <code className="bg-blue-100 rounded px-1">tenant_id</code> for data isolation. Elasticsearch indexes are maintained for full-text search. Redis caches frequently accessed data.
          </div>
        </div>

        <h2 className="text-base font-bold text-gray-800 mb-3 flex items-center gap-2">
          <span className="h-5 w-5 rounded-full bg-blue-600 flex items-center justify-center text-white text-[10px] font-bold">I</span>
          Incident Management Tables
        </h2>
        <div className="grid grid-cols-1 gap-4 mb-8">
          {INCIDENT_TABLES.map(table => <TableCard key={table.name} table={table} />)}
        </div>

        <h2 className="text-base font-bold text-gray-800 mb-3 flex items-center gap-2">
          <span className="h-5 w-5 rounded-full bg-emerald-600 flex items-center justify-center text-white text-[10px] font-bold">A</span>
          Asset Management Tables
        </h2>
        <div className="grid grid-cols-1 gap-4">
          {ASSET_TABLES.map(table => <TableCard key={table.name} table={table} />)}
        </div>
      </div>
    </div>
  );
}
