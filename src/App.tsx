import React from 'react';
import { useStore } from './store/useStore';
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { Dashboard } from './components/dashboard/Dashboard';
import { IncidentList } from './components/incidents/IncidentList';
import { IncidentDetail } from './components/incidents/IncidentDetail';
import { NewIncident } from './components/incidents/NewIncident';
import { AssetList } from './components/assets/AssetList';
import { AssetDetail } from './components/assets/AssetDetail';
import { NewAsset } from './components/assets/NewAsset';
import { CMDBView } from './components/assets/CMDBView';
import { SoftwareLicenses } from './components/modules/SoftwareLicenses';
import { PurchaseOrders } from './components/modules/PurchaseOrders';
import { Contracts } from './components/modules/Contracts';
import { Vendors } from './components/modules/Vendors';
import { SLAPolicies } from './components/modules/SLAPolicies';
import { BusinessRules } from './components/modules/BusinessRules';
import { Reports } from './components/modules/Reports';
import { SchemaViewer } from './components/modules/SchemaViewer';
import { AdminUsers } from './components/modules/AdminUsers';

function AdminSettings() {
  return (
    <div className="flex-1 p-6 bg-gray-50">
      <div className="max-w-2xl">
        <h1 className="text-xl font-bold text-gray-900 mb-4">System Settings</h1>
        <div className="grid gap-4">
          {['General', 'Email Configuration', 'Security & Authentication', 'Integrations', 'Notifications', 'Customization'].map(section => (
            <div key={section} className="bg-white rounded-xl border border-gray-200 p-5 flex items-center justify-between hover:shadow-md transition-shadow cursor-pointer group">
              <div>
                <div className="font-semibold text-gray-900 group-hover:text-blue-700">{section}</div>
                <div className="text-sm text-gray-400 mt-0.5">Configure {section.toLowerCase()} settings</div>
              </div>
              <div className="text-gray-300 group-hover:text-blue-500 text-lg">›</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CannedResponses() {
  const { cannedResponses } = useStore();
  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div><h1 className="text-lg font-bold text-gray-900">Canned Responses</h1><p className="text-sm text-gray-500">Pre-defined response templates for faster ticket resolution</p></div>
          <button className="flex items-center gap-2 bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 font-medium">+ New Response</button>
        </div>
      </div>
      <div className="flex-1 overflow-auto p-6">
        <div className="space-y-3">
          {cannedResponses.map(cr => (
            <div key={cr.id} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-semibold text-gray-900">{cr.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs bg-blue-50 text-blue-700 rounded-full px-2.5 py-0.5">{cr.category}</span>
                    {cr.isGlobal && <span className="text-xs bg-green-50 text-green-700 rounded-full px-2.5 py-0.5">Global</span>}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="text-xs text-blue-600 border border-blue-200 rounded-lg px-3 py-1.5 hover:bg-blue-50">Edit</button>
                  <button className="text-xs text-gray-500 border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-50">Delete</button>
                </div>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 rounded-lg p-3 font-mono whitespace-pre-line">
                {cr.content.slice(0, 200)}{cr.content.length > 200 ? '...' : ''}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ModuleContent() {
  const { activeModule } = useStore();

  switch (activeModule) {
    case 'dashboard': return <Dashboard />;
    case 'incidents': return <IncidentList />;
    case 'incident_detail': return <IncidentDetail />;
    case 'new_incident': return <NewIncident />;
    case 'assets': return <AssetList />;
    case 'asset_detail': return <AssetDetail />;
    case 'new_asset': return <NewAsset />;
    case 'cmdb': return <CMDBView />;
    case 'software_licenses': return <SoftwareLicenses />;
    case 'purchase_orders': return <PurchaseOrders />;
    case 'contracts': return <Contracts />;
    case 'vendors': return <Vendors />;
    case 'sla': return <SLAPolicies />;
    case 'business_rules': return <BusinessRules />;
    case 'canned_responses': return <CannedResponses />;
    case 'reports': return <Reports />;
    case 'schema_viewer': return <SchemaViewer />;
    case 'admin_users': return <AdminUsers />;
    case 'admin_settings': return <AdminSettings />;
    default: return <Dashboard />;
  }
}

export default function App() {
  const { searchOpen, notificationsOpen, setSearchOpen, setNotificationsOpen } = useStore();

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 font-sans">
      {/* Overlay for dropdowns */}
      {(searchOpen || notificationsOpen) && (
        <div
          className="fixed inset-0 z-20"
          onClick={() => { setSearchOpen(false); setNotificationsOpen(false); }}
        />
      )}

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-hidden flex flex-col">
          <ModuleContent />
        </main>
      </div>
    </div>
  );
}
