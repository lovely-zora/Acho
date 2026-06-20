import React, { useState, useMemo } from 'react';
import {
  Search, Plus, List, LayoutGrid, ArrowUpDown, MoreHorizontal,
  Server, Laptop, Monitor, Printer, Network, Package,
  Shield, AlertTriangle, CheckCircle, Clock,
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import { cn, formatDate, formatCurrency, ASSET_STATUS_CONFIG } from '../../utils/helpers';
import { StatusBadge } from '../ui/Badge';
import type { AssetType, AssetStatus, AssetCategory } from '../../types';

const TYPE_ICONS: Record<AssetType, React.ReactNode> = {
  workstation: <Monitor size={18} className="text-blue-500" />,
  server: <Server size={18} className="text-purple-500" />,
  laptop: <Laptop size={18} className="text-green-500" />,
  mobile: <Package size={18} className="text-orange-500" />,
  printer: <Printer size={18} className="text-gray-500" />,
  switch: <Network size={18} className="text-teal-500" />,
  router: <Network size={18} className="text-indigo-500" />,
  software: <Package size={18} className="text-pink-500" />,
  other: <Package size={18} className="text-gray-400" />,
};

function AssetCard({ asset, onSelect }: { asset: ReturnType<typeof useStore.getState>['assets'][0]; onSelect: () => void }) {
  const daysToWarrantyExpiry = asset.warrantyExpiryDate
    ? Math.ceil((new Date(asset.warrantyExpiryDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    : null;

  return (
    <div
      onClick={onSelect}
      className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all cursor-pointer hover:border-blue-300 group"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div className="h-10 w-10 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center">
            {TYPE_ICONS[asset.type]}
          </div>
          <div>
            <div className="text-xs text-gray-400 font-mono">{asset.displayId}</div>
            <div className="text-sm font-semibold text-gray-800 group-hover:text-blue-700 truncate max-w-[180px]">{asset.name}</div>
          </div>
        </div>
        <StatusBadge status={asset.status} />
      </div>
      <div className="space-y-1.5 text-xs text-gray-500">
        <div className="flex justify-between">
          <span>Asset Tag</span>
          <span className="font-mono text-gray-700 font-medium">{asset.assetTag}</span>
        </div>
        <div className="flex justify-between">
          <span>Type</span>
          <span className="text-gray-700 capitalize">{asset.type}</span>
        </div>
        {asset.ipAddress && (
          <div className="flex justify-between">
            <span>IP Address</span>
            <span className="font-mono text-gray-700">{asset.ipAddress}</span>
          </div>
        )}
        {asset.lastScannedAt && (
          <div className="flex justify-between">
            <span>Last Scanned</span>
            <span className="text-gray-700">{formatDate(asset.lastScannedAt)}</span>
          </div>
        )}
      </div>
      {daysToWarrantyExpiry !== null && daysToWarrantyExpiry <= 90 && (
        <div className={cn('mt-3 flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg',
          daysToWarrantyExpiry < 0 ? 'bg-red-50 text-red-700' :
          daysToWarrantyExpiry <= 30 ? 'bg-orange-50 text-orange-700' : 'bg-yellow-50 text-yellow-700'
        )}>
          <AlertTriangle size={11} />
          {daysToWarrantyExpiry < 0 ? 'Warranty expired' : `Warranty expiring in ${daysToWarrantyExpiry}d`}
        </div>
      )}
    </div>
  );
}

export function AssetList() {
  const { assets, selectAsset, setActiveModule, assetFilter, setAssetFilter } = useStore();
  const [searchQ, setSearchQ] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'createdAt' | 'purchaseCost'>('name');

  const filtered = useMemo(() => {
    let list = [...assets];
    if (assetFilter.type !== 'all') list = list.filter(a => a.type === assetFilter.type);
    if (assetFilter.status !== 'all') list = list.filter(a => a.status === assetFilter.status);
    if (assetFilter.category !== 'all') list = list.filter(a => a.category === assetFilter.category);
    if (searchQ) {
      const q = searchQ.toLowerCase();
      list = list.filter(a =>
        a.name.toLowerCase().includes(q) ||
        a.displayId.toLowerCase().includes(q) ||
        a.assetTag.toLowerCase().includes(q) ||
        (a.serialNumber?.toLowerCase().includes(q)) ||
        (a.ipAddress?.toLowerCase().includes(q))
      );
    }
    list.sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'createdAt') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (sortBy === 'purchaseCost') return (b.purchaseCost || 0) - (a.purchaseCost || 0);
      return 0;
    });
    return list;
  }, [assets, assetFilter, searchQ, sortBy]);

  const summaryStats = useMemo(() => ({
    total: assets.length,
    inUse: assets.filter(a => a.status === 'in_use').length,
    available: assets.filter(a => a.status === 'available').length,
    inRepair: assets.filter(a => a.status === 'in_repair').length,
    totalValue: assets.reduce((acc, a) => acc + (a.purchaseCost || 0), 0),
  }), [assets]);

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Summary Bar */}
      <div className="bg-white border-b border-gray-200 px-6 py-3 flex-shrink-0">
        <div className="flex items-center gap-6">
          {[
            { label: 'Total', value: summaryStats.total, color: 'text-gray-700' },
            { label: 'In Use', value: summaryStats.inUse, color: 'text-green-600' },
            { label: 'Available', value: summaryStats.available, color: 'text-blue-600' },
            { label: 'In Repair', value: summaryStats.inRepair, color: 'text-orange-600' },
          ].map(stat => (
            <div key={stat.label} className="text-sm">
              <span className="text-gray-400">{stat.label}: </span>
              <span className={cn('font-bold', stat.color)}>{stat.value}</span>
            </div>
          ))}
          <div className="ml-auto text-sm">
            <span className="text-gray-400">Total Value: </span>
            <span className="font-bold text-gray-700">{formatCurrency(summaryStats.totalValue)}</span>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white border-b border-gray-200 px-6 py-3 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={searchQ}
              onChange={e => setSearchQ(e.target.value)}
              placeholder="Search by name, tag, IP, serial..."
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
            />
          </div>

          <select
            value={assetFilter.type}
            onChange={e => setAssetFilter({ type: e.target.value })}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Types</option>
            {(['workstation', 'server', 'laptop', 'printer', 'switch', 'router', 'mobile', 'software', 'other'] as AssetType[]).map(t => (
              <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
            ))}
          </select>

          <select
            value={assetFilter.status}
            onChange={e => setAssetFilter({ status: e.target.value })}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Statuses</option>
            {Object.entries(ASSET_STATUS_CONFIG).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>

          <select
            value={assetFilter.category}
            onChange={e => setAssetFilter({ category: e.target.value })}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Categories</option>
            {(['hardware', 'software', 'network', 'peripheral', 'consumable'] as AssetCategory[]).map(c => (
              <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
            ))}
          </select>

          <span className="text-xs text-gray-400 font-medium">{filtered.length} assets</span>

          <div className="ml-auto flex items-center gap-2">
            <div className="flex rounded-lg border border-gray-200 overflow-hidden">
              {(['list', 'grid'] as const).map(v => (
                <button
                  key={v}
                  onClick={() => setAssetFilter({ view: v })}
                  className={cn(
                    'px-3 py-1.5 text-xs font-medium transition-colors',
                    assetFilter.view === v ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'
                  )}
                >
                  {v === 'list' ? <List size={14} /> : <LayoutGrid size={14} />}
                </button>
              ))}
            </div>
            <button
              onClick={() => setActiveModule('new_asset')}
              className="flex items-center gap-1.5 bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <Plus size={15} /> New Asset
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      {assetFilter.view === 'grid' ? (
        <div className="flex-1 overflow-auto p-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filtered.map(asset => (
              <AssetCard key={asset.id} asset={asset} onSelect={() => selectAsset(asset.id)} />
            ))}
            {filtered.length === 0 && (
              <div className="col-span-full py-16 text-center text-gray-400">
                <Package size={40} className="mx-auto mb-3 opacity-30" />
                <p>No assets found</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200 sticky top-0 z-10">
              <tr>
                <th className="pl-6 pr-3 py-3 text-left">
                  <input type="checkbox" className="rounded border-gray-300" />
                </th>
                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  <button onClick={() => setSortBy('name')} className="flex items-center gap-1 hover:text-gray-700">
                    Asset <ArrowUpDown size={11} />
                  </button>
                </th>
                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Type / Category</th>
                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Lifecycle</th>
                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Assigned User</th>
                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">IP Address</th>
                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  <button onClick={() => setSortBy('purchaseCost')} className="flex items-center gap-1 hover:text-gray-700">
                    Cost <ArrowUpDown size={11} />
                  </button>
                </th>
                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Warranty</th>
                <th className="px-3 py-3" />
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {filtered.map(asset => {
                const assignedUser = useStore.getState().users.find(u => u.id === asset.assignedUserId);
                const daysToExpiry = asset.warrantyExpiryDate
                  ? Math.ceil((new Date(asset.warrantyExpiryDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
                  : null;

                return (
                  <tr
                    key={asset.id}
                    onClick={() => selectAsset(asset.id)}
                    className="hover:bg-blue-50/30 transition-colors cursor-pointer group"
                  >
                    <td className="pl-6 pr-3 py-3.5" onClick={e => e.stopPropagation()}>
                      <input type="checkbox" className="rounded border-gray-300" />
                    </td>
                    <td className="px-3 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center flex-shrink-0">
                          {TYPE_ICONS[asset.type]}
                        </div>
                        <div>
                          <div className="text-xs text-gray-400 font-mono">{asset.displayId}</div>
                          <div className="text-sm font-medium text-gray-900 group-hover:text-blue-700">{asset.name}</div>
                          <div className="text-xs text-gray-400 font-mono">{asset.assetTag}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3.5">
                      <div className="text-sm text-gray-700 capitalize">{asset.type}</div>
                      <div className="text-xs text-gray-400 capitalize">{asset.category}</div>
                    </td>
                    <td className="px-3 py-3.5">
                      <StatusBadge status={asset.status} />
                    </td>
                    <td className="px-3 py-3.5">
                      <span className="text-xs text-gray-600 capitalize bg-gray-100 px-2 py-0.5 rounded-full">
                        {asset.lifecycleStage?.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-3 py-3.5">
                      {assignedUser ? (
                        <span className="text-sm text-gray-700">{assignedUser.displayName}</span>
                      ) : (
                        <span className="text-xs text-gray-400 italic">Unassigned</span>
                      )}
                    </td>
                    <td className="px-3 py-3.5">
                      <span className="text-xs font-mono text-gray-600">{asset.ipAddress || '—'}</span>
                    </td>
                    <td className="px-3 py-3.5">
                      <span className="text-sm text-gray-700">{formatCurrency(asset.purchaseCost)}</span>
                    </td>
                    <td className="px-3 py-3.5">
                      {daysToExpiry !== null ? (
                        <span className={cn('text-xs font-medium',
                          daysToExpiry < 0 ? 'text-red-600' :
                          daysToExpiry <= 30 ? 'text-orange-600' :
                          daysToExpiry <= 90 ? 'text-yellow-600' : 'text-gray-600'
                        )}>
                          {daysToExpiry < 0 ? 'Expired' : `${daysToExpiry}d left`}
                        </span>
                      ) : <span className="text-xs text-gray-400">—</span>}
                    </td>
                    <td className="px-3 py-3.5" onClick={e => e.stopPropagation()}>
                      <button className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-gray-600 transition-all">
                        <MoreHorizontal size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={10} className="py-16 text-center">
                    <Package size={32} className="mx-auto text-gray-200 mb-3" />
                    <p className="text-gray-400">No assets found</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
