import { Building2, Globe, Phone, Mail, Plus } from 'lucide-react';
import { useStore } from '../../store/useStore';

export function Vendors() {
  const { vendors } = useStore();
  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div><h1 className="text-lg font-bold text-gray-900">Vendors</h1><p className="text-sm text-gray-500">Vendor and supplier directory</p></div>
          <button className="flex items-center gap-2 bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 font-medium"><Plus size={15} /> Add Vendor</button>
        </div>
      </div>
      <div className="flex-1 overflow-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {vendors.map(vendor => (
            <div key={vendor.id} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3 mb-3">
                <div className="h-12 w-12 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <Building2 size={22} className="text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-semibold text-gray-900 truncate">{vendor.name}</h3>
                  <p className="text-xs text-gray-400">{vendor.description}</p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full ${vendor.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {vendor.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>
              <div className="space-y-1.5 text-sm">
                {vendor.contactName && <div className="flex items-center gap-2 text-gray-600"><span className="text-gray-400">👤</span>{vendor.contactName}</div>}
                {vendor.email && <div className="flex items-center gap-2 text-gray-600"><Mail size={13} className="text-gray-400" />{vendor.email}</div>}
                {vendor.phone && <div className="flex items-center gap-2 text-gray-600"><Phone size={13} className="text-gray-400" />{vendor.phone}</div>}
                {vendor.website && <div className="flex items-center gap-2 text-blue-600 hover:underline cursor-pointer"><Globe size={13} />{vendor.website}</div>}
                {vendor.address && <div className="flex items-center gap-2 text-gray-500 text-xs"><span>📍</span>{vendor.address}</div>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
