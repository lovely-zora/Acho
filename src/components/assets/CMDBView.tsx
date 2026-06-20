import React, { useState } from 'react';
import { Network, Server, Laptop, Monitor, Printer, Package, ArrowRight, ChevronRight, Info } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { cn } from '../../utils/helpers';
import { StatusBadge } from '../ui/Badge';
import type { AssetType } from '../../types';

const TYPE_ICONS: Record<AssetType, React.ReactNode> = {
  workstation: <Monitor size={16} className="text-blue-500" />,
  server: <Server size={16} className="text-purple-500" />,
  laptop: <Laptop size={16} className="text-green-500" />,
  mobile: <Package size={16} className="text-orange-500" />,
  printer: <Printer size={16} className="text-gray-500" />,
  switch: <Network size={16} className="text-teal-500" />,
  router: <Network size={16} className="text-indigo-500" />,
  software: <Package size={16} className="text-pink-500" />,
  other: <Package size={16} className="text-gray-400" />,
};

const REL_COLORS: Record<string, string> = {
  depends_on: 'bg-orange-50 text-orange-700 border-orange-200',
  connects_to: 'bg-blue-50 text-blue-700 border-blue-200',
  hosts: 'bg-purple-50 text-purple-700 border-purple-200',
  runs_on: 'bg-green-50 text-green-700 border-green-200',
  is_part_of: 'bg-gray-50 text-gray-700 border-gray-200',
  used_by: 'bg-teal-50 text-teal-700 border-teal-200',
};

export function CMDBView() {
  const { assets, selectAsset } = useStore();
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>('a3001');
  const [filter, setFilter] = useState('all');

  const allRelationships = assets.flatMap(a =>
    a.relationships.map(r => ({ ...r, sourceAsset: a }))
  );

  const selectedAsset = assets.find(a => a.id === selectedAssetId);
  const directRelationships = selectedAsset
    ? allRelationships.filter(r => r.sourceAssetId === selectedAssetId)
    : [];
  const incomingRelationships = selectedAsset
    ? allRelationships.filter(r => r.targetAssetId === selectedAssetId)
    : [];

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900">CMDB — Configuration Management Database</h1>
            <p className="text-sm text-gray-500 mt-0.5">View and manage CI relationships and dependency mapping</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-xs bg-blue-50 text-blue-700 border border-blue-200 rounded-full px-3 py-1.5">
              {assets.length} CIs registered · {allRelationships.length} relationships
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden flex">
        {/* CI List */}
        <div className="w-72 bg-white border-r border-gray-200 flex flex-col flex-shrink-0">
          <div className="p-3 border-b border-gray-100">
            <input placeholder="Search CIs..." className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50" />
          </div>
          <div className="flex-1 overflow-y-auto">
            {assets.map(asset => (
              <button
                key={asset.id}
                onClick={() => setSelectedAssetId(asset.id)}
                className={cn(
                  'flex items-center gap-3 w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors border-b border-gray-50',
                  selectedAssetId === asset.id && 'bg-blue-50 border-l-2 border-l-blue-500'
                )}
              >
                <div className="h-9 w-9 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                  {TYPE_ICONS[asset.type]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-800 truncate">{asset.name}</div>
                  <div className="text-xs text-gray-400">{asset.displayId} · {asset.type}</div>
                </div>
                {asset.relationships.length > 0 && (
                  <span className="text-xs text-blue-600 font-bold flex-shrink-0">{asset.relationships.length}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Dependency View */}
        <div className="flex-1 overflow-auto p-6">
          {selectedAsset ? (
            <div>
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-12 w-12 rounded-xl bg-gray-100 border border-gray-200 flex items-center justify-center">
                    {TYPE_ICONS[selectedAsset.type]}
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">{selectedAsset.name}</h2>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-gray-500">{selectedAsset.displayId}</span>
                      <StatusBadge status={selectedAsset.status} />
                    </div>
                  </div>
                  <button
                    onClick={() => selectAsset(selectedAsset.id)}
                    className="ml-auto text-sm text-blue-600 hover:text-blue-700 font-medium border border-blue-200 rounded-lg px-3 py-1.5 flex items-center gap-1"
                  >
                    View Detail <ChevronRight size={14} />
                  </button>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {[
                    { label: 'Outgoing', count: directRelationships.length, color: 'bg-orange-50 text-orange-700' },
                    { label: 'Incoming', count: incomingRelationships.length, color: 'bg-blue-50 text-blue-700' },
                    { label: 'Software', count: selectedAsset.softwareInstalled.length, color: 'bg-green-50 text-green-700' },
                  ].map(s => (
                    <div key={s.label} className={cn('rounded-xl p-3 text-center', s.color)}>
                      <div className="text-2xl font-bold">{s.count}</div>
                      <div className="text-xs font-medium">{s.label} Relationships</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Visual Dependency Map */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 mb-4">
                <h3 className="text-sm font-semibold text-gray-700 mb-4">Dependency Map</h3>
                <div className="flex items-center justify-center gap-8">
                  {/* Incoming */}
                  {incomingRelationships.length > 0 && (
                    <div className="flex flex-col gap-3">
                      <div className="text-xs text-gray-400 text-center font-medium mb-1">Incoming</div>
                      {incomingRelationships.map(rel => {
                        const src = rel.sourceAsset;
                        return (
                          <div key={rel.id} className="flex items-center gap-2">
                            <div
                              onClick={() => setSelectedAssetId(src.id)}
                              className="bg-gray-50 border border-gray-200 rounded-lg p-3 cursor-pointer hover:border-blue-300 transition-colors min-w-[140px]"
                            >
                              <div className="flex items-center gap-2">
                                {TYPE_ICONS[src.type]}
                                <div className="text-xs font-medium text-gray-700 truncate">{src.name}</div>
                              </div>
                              <div className="text-xs text-gray-400 mt-1">{src.displayId}</div>
                            </div>
                            <ArrowRight size={16} className="text-blue-400 flex-shrink-0" />
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Selected CI */}
                  <div className="flex flex-col items-center">
                    <div className="bg-blue-600 text-white rounded-xl p-4 shadow-lg min-w-[160px] text-center">
                      <div className="flex justify-center mb-2 opacity-80">
                        {TYPE_ICONS[selectedAsset.type]}
                      </div>
                      <div className="text-sm font-bold">{selectedAsset.name}</div>
                      <div className="text-xs opacity-80 mt-0.5">{selectedAsset.displayId}</div>
                      <div className="text-xs opacity-70 mt-1 capitalize">{selectedAsset.type}</div>
                    </div>
                  </div>

                  {/* Outgoing */}
                  {directRelationships.length > 0 && (
                    <div className="flex flex-col gap-3">
                      <div className="text-xs text-gray-400 text-center font-medium mb-1">Outgoing</div>
                      {directRelationships.map(rel => {
                        const target = assets.find(a => a.id === rel.targetAssetId);
                        return (
                          <div key={rel.id} className="flex items-center gap-2">
                            <ArrowRight size={16} className="text-orange-400 flex-shrink-0" />
                            <div>
                              <div
                                onClick={() => target && setSelectedAssetId(target.id)}
                                className="bg-gray-50 border border-gray-200 rounded-lg p-3 cursor-pointer hover:border-orange-300 transition-colors min-w-[140px]"
                              >
                                <div className="flex items-center gap-2">
                                  {target && TYPE_ICONS[target.type]}
                                  <div className="text-xs font-medium text-gray-700 truncate">{target?.name || rel.targetAssetId}</div>
                                </div>
                                <div className="text-xs text-gray-400 mt-1">{target?.displayId}</div>
                              </div>
                              <div className={cn('text-center mt-1 text-xs px-2 py-0.5 rounded-full border inline-block', REL_COLORS[rel.relationshipType])}>
                                {rel.relationshipType.replace('_', ' ')}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
                {directRelationships.length === 0 && incomingRelationships.length === 0 && (
                  <div className="text-center py-4 text-gray-400 text-sm">
                    No relationships defined for this CI
                  </div>
                )}
              </div>

              {/* All CIs Table */}
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="px-5 py-3 border-b border-gray-100 bg-gray-50">
                  <h3 className="text-sm font-semibold text-gray-700">All Configuration Items</h3>
                </div>
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase">CI</th>
                      <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase">Type</th>
                      <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                      <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase">IP</th>
                      <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase">Relationships</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {assets.map(a => (
                      <tr key={a.id} onClick={() => setSelectedAssetId(a.id)}
                        className={cn('hover:bg-gray-50 cursor-pointer transition-colors', a.id === selectedAssetId && 'bg-blue-50')}
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            {TYPE_ICONS[a.type]}
                            <div>
                              <div className="text-sm font-medium text-gray-800">{a.name}</div>
                              <div className="text-xs text-gray-400 font-mono">{a.displayId}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600 capitalize">{a.type}</td>
                        <td className="px-4 py-3"><StatusBadge status={a.status} /></td>
                        <td className="px-4 py-3 text-xs font-mono text-gray-600">{a.ipAddress || '—'}</td>
                        <td className="px-4 py-3">
                          <span className="text-sm font-bold text-blue-600">{a.relationships.length}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">
              <div className="text-center">
                <Network size={40} className="mx-auto mb-3 opacity-30" />
                <p>Select a CI from the list to view its relationships</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
