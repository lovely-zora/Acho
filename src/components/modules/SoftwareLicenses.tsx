import React from 'react';
import { AlertTriangle, CheckCircle, Clock, Package, TrendingUp } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { cn, formatDate, formatCurrency } from '../../utils/helpers';
import { StatusBadge } from '../ui/Badge';

export function SoftwareLicenses() {
  const { licenses, vendors } = useStore();

  const complianceSummary = {
    compliant: licenses.filter(l => l.complianceStatus === 'compliant').length,
    under: licenses.filter(l => l.complianceStatus === 'under_licensed').length,
    expiring: licenses.filter(l => l.complianceStatus === 'expiring_soon').length,
    over: licenses.filter(l => l.complianceStatus === 'over_licensed').length,
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
        <h1 className="text-lg font-bold text-gray-900">Software Asset Management</h1>
        <p className="text-sm text-gray-500 mt-0.5">License compliance tracking and software inventory</p>
      </div>

      <div className="flex-1 overflow-auto p-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Compliant', count: complianceSummary.compliant, icon: <CheckCircle size={20} className="text-green-600" />, color: 'bg-green-50 border-green-200' },
            { label: 'Under Licensed', count: complianceSummary.under, icon: <AlertTriangle size={20} className="text-red-600" />, color: 'bg-red-50 border-red-200' },
            { label: 'Expiring Soon', count: complianceSummary.expiring, icon: <Clock size={20} className="text-yellow-600" />, color: 'bg-yellow-50 border-yellow-200' },
            { label: 'Over Licensed', count: complianceSummary.over, icon: <TrendingUp size={20} className="text-blue-600" />, color: 'bg-blue-50 border-blue-200' },
          ].map(card => (
            <div key={card.label} className={cn('bg-white rounded-xl border p-4', card.color)}>
              <div className="flex items-center justify-between mb-2">{card.icon}<span className="text-2xl font-bold text-gray-900">{card.count}</span></div>
              <div className="text-sm font-medium text-gray-600">{card.label}</div>
            </div>
          ))}
        </div>

        {/* Licenses Table */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-gray-700">License Inventory ({licenses.length})</h2>
          </div>
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {['Software', 'Manufacturer', 'License Type', 'Total / Used / Available', 'Compliance', 'Expiry', 'Cost/Unit'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {licenses.map(lic => {
                const usagePercent = (lic.usedLicenses / lic.totalLicenses) * 100;
                return (
                  <tr key={lic.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <Package size={16} className="text-blue-500" />
                        <div>
                          <div className="text-sm font-medium text-gray-900">{lic.name}</div>
                          {lic.version && <div className="text-xs text-gray-400">v{lic.version}</div>}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-sm text-gray-700">{lic.manufacturer}</td>
                    <td className="px-4 py-3.5">
                      <span className="text-xs bg-gray-100 text-gray-600 rounded-full px-2.5 py-0.5 capitalize">
                        {lic.licenseType.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="text-sm text-gray-700">
                        <span className="font-semibold">{lic.totalLicenses}</span>
                        <span className="text-gray-400"> / </span>
                        <span className={cn('font-semibold', lic.usedLicenses > lic.totalLicenses ? 'text-red-600' : 'text-gray-700')}>{lic.usedLicenses}</span>
                        <span className="text-gray-400"> / </span>
                        <span className={cn('font-semibold', lic.availableLicenses === 0 ? 'text-red-600' : 'text-green-600')}>{lic.availableLicenses}</span>
                      </div>
                      <div className="mt-1 h-1.5 w-32 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={cn('h-full rounded-full', usagePercent > 100 ? 'bg-red-500' : usagePercent > 85 ? 'bg-yellow-500' : 'bg-green-500')}
                          style={{ width: `${Math.min(100, usagePercent)}%` }}
                        />
                      </div>
                    </td>
                    <td className="px-4 py-3.5"><StatusBadge status={lic.complianceStatus} /></td>
                    <td className="px-4 py-3.5">
                      {lic.expiryDate ? (
                        <span className={cn('text-xs font-medium', new Date(lic.expiryDate) < new Date() ? 'text-red-600' : 'text-gray-600')}>
                          {formatDate(lic.expiryDate)}
                        </span>
                      ) : <span className="text-xs text-gray-400">Perpetual</span>}
                    </td>
                    <td className="px-4 py-3.5 text-sm text-gray-700">{lic.cost ? formatCurrency(lic.cost) : '—'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
