import React, { useState } from 'react';
import {
  ArrowLeft, Edit3, Server, Laptop, Monitor, Printer, Network, Package,
  AlertTriangle, CheckCircle, Cpu, HardDrive, Wifi, Calendar,
  DollarSign, Tag, User, MapPin, RefreshCw, Link2, Shield,
  Download, Trash2, MoreHorizontal,
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import { cn, formatDate, formatDateTime, formatCurrency, ASSET_STATUS_CONFIG, daysUntil } from '../../utils/helpers';
import { StatusBadge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';
import type { AssetType } from '../../types';

type Tab = 'overview' | 'software' | 'relationships' | 'incidents' | 'financial';

const TYPE_ICONS: Record<AssetType, React.ReactNode> = {
  workstation: <Monitor size={24} className="text-blue-500" />,
  server: <Server size={24} className="text-purple-500" />,
  laptop: <Laptop size={24} className="text-green-500" />,
  mobile: <Package size={24} className="text-orange-500" />,
  printer: <Printer size={24} className="text-gray-500" />,
  switch: <Network size={24} className="text-teal-500" />,
  router: <Network size={24} className="text-indigo-500" />,
  software: <Package size={24} className="text-pink-500" />,
  other: <Package size={24} className="text-gray-400" />,
};

const LIFECYCLE_STAGES = ['procurement', 'deployment', 'in_use', 'maintenance', 'end_of_life', 'disposed'];

export function AssetDetail() {
  const { selectedAssetId, assets, setActiveModule, updateAsset, users, incidents } = useStore();
  const [activeTab, setActiveTab] = useState<Tab>('overview');

  const asset = assets.find(a => a.id === selectedAssetId);

  if (!asset) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400">
        <div className="text-center">
          <Package size={40} className="mx-auto mb-3 text-gray-300" />
          <p>Asset not found</p>
        </div>
      </div>
    );
  }

  const assignedUser = users.find(u => u.id === asset.assignedUserId);
  const warrantyDays = asset.warrantyExpiryDate ? daysUntil(asset.warrantyExpiryDate) : null;
  const linkedIncidents = incidents.filter(i => i.linkedAssets.includes(asset.id));

  const currentLifecycleIndex = LIFECYCLE_STAGES.indexOf(asset.lifecycleStage);

  const TABS: { id: Tab; label: string; count?: number }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'software', label: 'Software', count: asset.softwareInstalled.length },
    { id: 'relationships', label: 'Relationships', count: asset.relationships.length },
    { id: 'incidents', label: 'Incidents', count: linkedIncidents.length },
    { id: 'financial', label: 'Financial' },
  ];

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
        <div className="flex items-start gap-4">
          <button onClick={() => setActiveModule('assets')} className="text-gray-400 hover:text-gray-600 mt-1">
            <ArrowLeft size={18} />
          </button>
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <div className="h-14 w-14 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center flex-shrink-0">
              {TYPE_ICONS[asset.type]}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-1 flex-wrap">
                <span className="text-sm font-mono text-blue-600 font-semibold">{asset.displayId}</span>
                <StatusBadge status={asset.status} />
                <span className="text-xs bg-gray-100 text-gray-600 rounded-full px-2.5 py-0.5 capitalize">{asset.lifecycleStage?.replace('_', ' ')}</span>
                {warrantyDays !== null && warrantyDays <= 90 && (
                  <span className={cn('text-xs rounded-full px-2.5 py-0.5 font-medium',
                    warrantyDays < 0 ? 'bg-red-100 text-red-700' :
                    warrantyDays <= 30 ? 'bg-orange-100 text-orange-700' : 'bg-yellow-100 text-yellow-700'
                  )}>
                    {warrantyDays < 0 ? '⚠ Warranty Expired' : `⚠ Warranty: ${warrantyDays}d left`}
                  </span>
                )}
              </div>
              <h1 className="text-lg font-bold text-gray-900">{asset.name}</h1>
              <div className="flex items-center gap-4 text-xs text-gray-400 mt-0.5">
                <span>Tag: <span className="font-mono text-gray-600">{asset.assetTag}</span></span>
                {asset.serialNumber && <span>S/N: <span className="font-mono text-gray-600">{asset.serialNumber}</span></span>}
                <span>Discovered via: <span className="capitalize text-gray-600">{asset.discoveryMethod}</span></span>
                {asset.lastScannedAt && <span>Last scan: {formatDateTime(asset.lastScannedAt)}</span>}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <select
              value={asset.status}
              onChange={e => updateAsset(asset.id, { status: e.target.value as typeof asset.status })}
              className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
            >
              {Object.entries(ASSET_STATUS_CONFIG).map(([k, v]) => (
                <option key={k} value={k}>{v.label}</option>
              ))}
            </select>
            <button className="text-gray-500 border border-gray-200 rounded-lg p-2 hover:bg-gray-50">
              <MoreHorizontal size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Lifecycle Progress Bar */}
      <div className="bg-white border-b border-gray-200 px-6 py-3 flex-shrink-0">
        <div className="flex items-center justify-between text-xs text-gray-400 mb-1.5">
          <span className="font-medium text-gray-600">Lifecycle Stage</span>
          <button
            onClick={() => {
              const nextIndex = Math.min(currentLifecycleIndex + 1, LIFECYCLE_STAGES.length - 1);
              updateAsset(asset.id, { lifecycleStage: LIFECYCLE_STAGES[nextIndex] as typeof asset.lifecycleStage });
            }}
            className="text-blue-600 hover:text-blue-700 font-medium text-xs"
            disabled={currentLifecycleIndex === LIFECYCLE_STAGES.length - 1}
          >
            Advance Stage →
          </button>
        </div>
        <div className="flex items-center gap-0">
          {LIFECYCLE_STAGES.map((stage, i) => (
            <React.Fragment key={stage}>
              <div
                className={cn(
                  'flex items-center justify-center text-[10px] font-medium px-2 py-1 rounded cursor-pointer transition-all',
                  i <= currentLifecycleIndex
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-400'
                )}
                onClick={() => updateAsset(asset.id, { lifecycleStage: stage as typeof asset.lifecycleStage })}
              >
                {stage.replace('_', ' ')}
              </div>
              {i < LIFECYCLE_STAGES.length - 1 && (
                <div className={cn('h-0.5 flex-1', i < currentLifecycleIndex ? 'bg-blue-600' : 'bg-gray-200')} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-hidden flex">
        {/* Main */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Tabs */}
          <div className="bg-white border-b border-gray-200 px-6 flex-shrink-0">
            <div className="flex gap-0">
              {TABS.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors',
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  )}
                >
                  {tab.label}
                  {tab.count !== undefined && tab.count > 0 && (
                    <span className="bg-gray-100 text-gray-600 text-xs rounded-full px-1.5 py-0.5">
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <div className="space-y-4">
                {/* System Info */}
                {(asset.cpuModel || asset.ramGB || asset.diskGB || asset.osName) && (
                  <div className="bg-white rounded-xl border border-gray-200 p-5">
                    <h3 className="text-sm font-semibold text-gray-700 mb-4">System Information</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {asset.osName && (
                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                          <Shield size={18} className="text-blue-500 flex-shrink-0" />
                          <div>
                            <div className="text-xs text-gray-400">Operating System</div>
                            <div className="text-sm font-medium text-gray-800">{asset.osName}</div>
                            {asset.osVersion && <div className="text-xs text-gray-500">Version {asset.osVersion}</div>}
                          </div>
                        </div>
                      )}
                      {asset.cpuModel && (
                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                          <Cpu size={18} className="text-purple-500 flex-shrink-0" />
                          <div>
                            <div className="text-xs text-gray-400">Processor</div>
                            <div className="text-sm font-medium text-gray-800">{asset.cpuModel}</div>
                            {asset.cpuCores && <div className="text-xs text-gray-500">{asset.cpuCores} Cores</div>}
                          </div>
                        </div>
                      )}
                      {asset.ramGB && (
                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                          <HardDrive size={18} className="text-green-500 flex-shrink-0" />
                          <div>
                            <div className="text-xs text-gray-400">Memory</div>
                            <div className="text-sm font-medium text-gray-800">{asset.ramGB} GB RAM</div>
                          </div>
                        </div>
                      )}
                      {asset.diskGB && (
                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                          <HardDrive size={18} className="text-orange-500 flex-shrink-0" />
                          <div>
                            <div className="text-xs text-gray-400">Storage</div>
                            <div className="text-sm font-medium text-gray-800">{asset.diskGB} GB</div>
                          </div>
                        </div>
                      )}
                    </div>
                    {(asset.ipAddress || asset.macAddress) && (
                      <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-6">
                        {asset.ipAddress && (
                          <div className="flex items-center gap-2 text-sm">
                            <Wifi size={14} className="text-gray-400" />
                            <span className="text-gray-500">IP:</span>
                            <span className="font-mono font-medium text-gray-800">{asset.ipAddress}</span>
                          </div>
                        )}
                        {asset.macAddress && (
                          <div className="flex items-center gap-2 text-sm">
                            <span className="text-gray-500">MAC:</span>
                            <span className="font-mono text-gray-700">{asset.macAddress}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* SOFTWARE TAB */}
            {activeTab === 'software' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500">{asset.softwareInstalled.length} software items installed</div>
                </div>
                {asset.softwareInstalled.length > 0 ? (
                  <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Software</th>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Version</th>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Publisher</th>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Installed</th>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Managed</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {asset.softwareInstalled.map(sw => (
                          <tr key={sw.id} className="hover:bg-gray-50">
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                <Package size={14} className="text-gray-400" />
                                <span className="text-sm font-medium text-gray-800">{sw.softwareName}</span>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-xs font-mono text-gray-600">{sw.version || '—'}</td>
                            <td className="px-4 py-3 text-sm text-gray-600">{sw.publisher || '—'}</td>
                            <td className="px-4 py-3 text-xs text-gray-500">{formatDate(sw.installedOn)}</td>
                            <td className="px-4 py-3">
                              {sw.isManaged
                                ? <span className="text-xs bg-green-100 text-green-700 rounded-full px-2 py-0.5">Managed</span>
                                : <span className="text-xs bg-gray-100 text-gray-500 rounded-full px-2 py-0.5">Unmanaged</span>
                              }
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="text-center py-12 text-gray-400">
                    <Package size={32} className="mx-auto mb-2 opacity-30" />
                    <p className="text-sm">No software installation data available</p>
                  </div>
                )}
              </div>
            )}

            {/* RELATIONSHIPS / CMDB TAB */}
            {activeTab === 'relationships' && (
              <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-700">
                  <strong>CMDB View:</strong> Relationship mapping shows how this CI depends on and connects to other Configuration Items.
                </div>
                {asset.relationships.length > 0 ? (
                  <div className="space-y-2">
                    {asset.relationships.map(rel => {
                      const targetAsset = assets.find(a => a.id === rel.targetAssetId);
                      return (
                        <div key={rel.id}
                          className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-4"
                        >
                          <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gray-50 border border-gray-200">
                            {targetAsset ? TYPE_ICONS[targetAsset.type] : <Package size={18} />}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium text-gray-800">{targetAsset?.name || rel.targetAssetId}</span>
                              {targetAsset && <StatusBadge status={targetAsset.status} />}
                            </div>
                            <div className="text-xs text-gray-400 mt-0.5">{targetAsset?.displayId}</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Link2 size={14} className="text-gray-400" />
                            <span className={cn('text-xs font-medium px-2.5 py-1 rounded-full border',
                              rel.relationshipType === 'depends_on' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                              rel.relationshipType === 'connects_to' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                              'bg-gray-50 text-gray-600 border-gray-200'
                            )}>
                              {rel.relationshipType.replace('_', ' ')}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12 text-gray-400">
                    <Link2 size={32} className="mx-auto mb-2 opacity-30" />
                    <p className="text-sm">No relationships defined</p>
                    <button className="mt-3 text-xs text-blue-600 hover:text-blue-700 font-medium">+ Add Relationship</button>
                  </div>
                )}
              </div>
            )}

            {/* INCIDENTS TAB */}
            {activeTab === 'incidents' && (
              <div className="space-y-3">
                {linkedIncidents.length > 0 ? (
                  linkedIncidents.map(inc => (
                    <div key={inc.id} className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-4">
                      <div>
                        <div className="text-xs font-mono text-blue-600 font-semibold">{inc.displayId}</div>
                        <div className="text-sm font-medium text-gray-800">{inc.title}</div>
                        <div className="flex items-center gap-2 mt-1">
                          <StatusBadge status={inc.status} />
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12 text-gray-400">
                    <AlertTriangle size={32} className="mx-auto mb-2 opacity-30" />
                    <p className="text-sm">No incidents linked to this asset</p>
                  </div>
                )}
              </div>
            )}

            {/* FINANCIAL TAB */}
            {activeTab === 'financial' && (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Purchase Cost', value: formatCurrency(asset.purchaseCost), icon: <DollarSign size={18} className="text-green-600" />, color: 'bg-green-50' },
                    { label: 'Current Value', value: formatCurrency(asset.currentValue), icon: <DollarSign size={18} className="text-blue-600" />, color: 'bg-blue-50' },
                    { label: 'Depreciation Rate', value: asset.depreciationRate ? `${asset.depreciationRate}%/yr` : '—', icon: <DollarSign size={18} className="text-orange-600" />, color: 'bg-orange-50' },
                  ].map(card => (
                    <div key={card.label} className="bg-white rounded-xl border border-gray-200 p-4">
                      <div className={cn('h-10 w-10 rounded-xl flex items-center justify-center mb-3', card.color)}>
                        {card.icon}
                      </div>
                      <div className="text-2xl font-bold text-gray-900">{card.value}</div>
                      <div className="text-xs text-gray-500 mt-1">{card.label}</div>
                    </div>
                  ))}
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-5">
                  <h3 className="text-sm font-semibold text-gray-700 mb-4">Procurement Details</h3>
                  <div className="grid grid-cols-2 gap-y-3 text-sm">
                    {[
                      { label: 'Acquisition Type', value: asset.acquisitionType },
                      { label: 'Purchase Date', value: formatDate(asset.purchaseDate) },
                      { label: 'Warranty Expiry', value: formatDate(asset.warrantyExpiryDate) },
                      { label: 'Warranty Status', value: warrantyDays !== null ? (warrantyDays < 0 ? 'Expired' : `${warrantyDays} days remaining`) : '—' },
                    ].map(({ label, value }) => (
                      <div key={label}>
                        <div className="text-xs text-gray-400 mb-0.5">{label}</div>
                        <div className="font-medium text-gray-800 capitalize">{value || '—'}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel */}
        <div className="w-72 bg-white border-l border-gray-200 overflow-y-auto flex-shrink-0 p-5 space-y-5">
          {/* Assignment */}
          <div>
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Assignment</h4>
            <div>
              <label className="text-xs text-gray-500 block mb-1.5">Assigned User</label>
              <select
                value={asset.assignedUserId || ''}
                onChange={e => updateAsset(asset.id, { assignedUserId: e.target.value || undefined })}
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
              >
                <option value="">Unassigned</option>
                {users.map(u => <option key={u.id} value={u.id}>{u.displayName}</option>)}
              </select>
            </div>
            {assignedUser && (
              <div className="mt-3 flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <Avatar name={assignedUser.displayName} id={assignedUser.id} size="sm" />
                <div>
                  <div className="text-sm font-semibold text-gray-900">{assignedUser.displayName}</div>
                  <div className="text-xs text-gray-500">{assignedUser.department}</div>
                </div>
              </div>
            )}
          </div>

          {/* Status & State */}
          <div>
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Status</h4>
            <div className="space-y-2">
              <div>
                <label className="text-xs text-gray-500 block mb-1.5">Asset Status</label>
                <select
                  value={asset.status}
                  onChange={e => updateAsset(asset.id, { status: e.target.value as typeof asset.status })}
                  className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
                >
                  {Object.entries(ASSET_STATUS_CONFIG).map(([k, v]) => (
                    <option key={k} value={k}>{v.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Asset Info */}
          <div>
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Asset Information</h4>
            <div className="space-y-2.5 text-xs">
              {[
                { label: 'Category', value: asset.category },
                { label: 'Type', value: asset.type },
                { label: 'Discovery', value: asset.discoveryMethod },
                { label: 'Created', value: formatDate(asset.createdAt) },
                { label: 'Last Updated', value: formatDate(asset.updatedAt) },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between">
                  <span className="text-gray-400">{label}</span>
                  <span className="text-gray-700 font-medium capitalize">{value || '—'}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
