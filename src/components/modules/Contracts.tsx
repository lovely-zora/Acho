import React from 'react';
import { FileCheck, AlertTriangle } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { cn, formatDate, formatCurrency, daysUntil } from '../../utils/helpers';
import { StatusBadge } from '../ui/Badge';

export function Contracts() {
  const { contracts, vendors } = useStore();

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900">Contracts</h1>
            <p className="text-sm text-gray-500 mt-0.5">Vendor contract management with expiry alerts</p>
          </div>
          <button className="flex items-center gap-2 bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 font-medium">
            <FileCheck size={15} /> New Contract
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-auto p-6">
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Active Contracts', count: contracts.filter(c => c.status === 'active').length, color: 'bg-green-50 text-green-700 border-green-200' },
            { label: 'Expiring (90 days)', count: contracts.filter(c => c.status === 'expiring_soon').length, color: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
            { label: 'Total Value', count: formatCurrency(contracts.reduce((a, c) => a + c.value, 0)), color: 'bg-blue-50 text-blue-700 border-blue-200' },
          ].map(s => (
            <div key={s.label} className={cn('rounded-xl border p-4', s.color)}>
              <div className="text-2xl font-bold">{s.count}</div>
              <div className="text-sm font-medium mt-1">{s.label}</div>
            </div>
          ))}
        </div>
        <div className="space-y-3">
          {contracts.map(contract => {
            const vendor = vendors.find(v => v.id === contract.vendorId);
            const daysLeft = daysUntil(contract.endDate);
            return (
              <div key={contract.id} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1.5">
                      <span className="text-xs font-mono text-blue-600 font-semibold">{contract.contractNumber}</span>
                      <StatusBadge status={contract.status} />
                      <span className="text-xs bg-gray-100 text-gray-600 rounded-full px-2.5 py-0.5 capitalize">{contract.type}</span>
                    </div>
                    <h3 className="text-base font-semibold text-gray-900">{contract.name}</h3>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                      <span>Vendor: <strong className="text-gray-700">{vendor?.name}</strong></span>
                      <span>Start: {formatDate(contract.startDate)}</span>
                      <span>End: {formatDate(contract.endDate)}</span>
                    </div>
                    {contract.notes && <p className="text-xs text-gray-400 mt-2">{contract.notes}</p>}
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-xl font-bold text-gray-900">{formatCurrency(contract.value)}</div>
                    <div className="text-xs text-gray-400">{contract.currency}/year</div>
                    {daysLeft !== null && (
                      <div className={cn('mt-2 flex items-center gap-1 text-xs font-medium justify-end',
                        daysLeft < 0 ? 'text-red-600' : daysLeft <= 90 ? 'text-yellow-600' : 'text-green-600'
                      )}>
                        {daysLeft <= 90 && <AlertTriangle size={12} />}
                        {daysLeft < 0 ? 'Expired' : `${daysLeft} days left`}
                      </div>
                    )}
                  </div>
                </div>
                {contract.linkedAssetIds.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <span className="text-xs text-gray-400">{contract.linkedAssetIds.length} assets covered</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
