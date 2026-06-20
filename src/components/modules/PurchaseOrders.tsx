import React from 'react';
import { ShoppingCart, CheckCircle, Clock, Package } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { cn, formatDate, formatCurrency } from '../../utils/helpers';
import { StatusBadge } from '../ui/Badge';

export function PurchaseOrders() {
  const { purchaseOrders, vendors } = useStore();

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900">Purchase Orders</h1>
            <p className="text-sm text-gray-500 mt-0.5">Manage procurement requests and orders</p>
          </div>
          <button className="flex items-center gap-2 bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 font-medium">
            <ShoppingCart size={15} /> New PO
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-auto p-6">
        {/* Summary */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total POs', value: purchaseOrders.length, color: 'text-gray-700 bg-gray-50' },
            { label: 'Pending Approval', value: purchaseOrders.filter(p => p.status === 'pending_approval').length, color: 'text-yellow-700 bg-yellow-50' },
            { label: 'Approved', value: purchaseOrders.filter(p => p.status === 'approved').length, color: 'text-green-700 bg-green-50' },
            { label: 'Total Value', value: formatCurrency(purchaseOrders.reduce((a, p) => a + p.totalCost, 0)), color: 'text-blue-700 bg-blue-50' },
          ].map(s => (
            <div key={s.label} className={cn('rounded-xl p-4 border', s.color === 'text-gray-700 bg-gray-50' ? 'border-gray-200' : 'border-transparent')}>
              <div className={cn('text-2xl font-bold', s.color.split(' ')[0])}>{s.value}</div>
              <div className="text-sm text-gray-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {['PO Number', 'Vendor', 'Status', 'Order Date', 'Expected Delivery', 'Items', 'Total Cost'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {purchaseOrders.map(po => {
                const vendor = vendors.find(v => v.id === po.vendorId);
                return (
                  <tr key={po.id} className="hover:bg-gray-50 cursor-pointer">
                    <td className="px-4 py-3.5">
                      <div className="text-sm font-semibold text-blue-600">{po.poNumber}</div>
                      <div className="text-xs text-gray-400">{formatDate(po.createdAt)}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="text-sm font-medium text-gray-800">{vendor?.name}</div>
                      <div className="text-xs text-gray-400">{vendor?.contactName}</div>
                    </td>
                    <td className="px-4 py-3.5"><StatusBadge status={po.status} /></td>
                    <td className="px-4 py-3.5 text-sm text-gray-600">{formatDate(po.orderDate)}</td>
                    <td className="px-4 py-3.5 text-sm text-gray-600">{po.expectedDelivery ? formatDate(po.expectedDelivery) : '—'}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex flex-col gap-0.5">
                        {po.lineItems.map(item => (
                          <div key={item.id} className="text-xs text-gray-600">
                            {item.quantity}x {item.productName}
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="text-sm font-bold text-gray-900">{formatCurrency(po.totalCost)}</div>
                      <div className="text-xs text-gray-400">{po.currency}</div>
                    </td>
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
