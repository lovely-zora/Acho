import { Clock, Plus, CheckCircle, AlertTriangle } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { cn } from '../../utils/helpers';

export function SLAPolicies() {
  const { slas } = useStore();
  const PRIORITY_CONFIG = {
    critical: { label: 'Critical', color: 'bg-red-50 text-red-700 border-red-200' },
    high: { label: 'High', color: 'bg-orange-50 text-orange-700 border-orange-200' },
    medium: { label: 'Medium', color: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
    low: { label: 'Low', color: 'bg-blue-50 text-blue-700 border-blue-200' },
  };
  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div><h1 className="text-lg font-bold text-gray-900">SLA Policies</h1><p className="text-sm text-gray-500">Define service level agreements and escalation rules</p></div>
          <button className="flex items-center gap-2 bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700"><Plus size={15} />New SLA</button>
        </div>
      </div>
      <div className="flex-1 overflow-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Total SLAs', value: slas.length, icon: <Clock size={20} className="text-blue-600" />, color: 'bg-blue-50' },
            { label: 'Active', value: slas.filter(s => s.isActive).length, icon: <CheckCircle size={20} className="text-green-600" />, color: 'bg-green-50' },
            { label: 'Inactive', value: slas.filter(s => !s.isActive).length, icon: <AlertTriangle size={20} className="text-gray-600" />, color: 'bg-gray-50' },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-3">
              <div className={cn('h-10 w-10 rounded-xl flex items-center justify-center', s.color)}>{s.icon}</div>
              <div><div className="text-2xl font-bold text-gray-900">{s.value}</div><div className="text-sm text-gray-500">{s.label}</div></div>
            </div>
          ))}
        </div>
        <div className="space-y-4">
          {slas.map(sla => {
            const cfg = PRIORITY_CONFIG[sla.priority as keyof typeof PRIORITY_CONFIG] || { label: sla.priority, color: 'bg-gray-100 text-gray-600 border-gray-200' };
            return (
              <div key={sla.id} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-base font-semibold text-gray-900">{sla.name}</h3>
                      <span className={cn('text-xs px-2.5 py-0.5 rounded-full border font-medium', cfg.color)}>{cfg.label}</span>
                      <span className={cn('text-xs px-2 py-0.5 rounded-full', sla.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500')}>
                        {sla.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">{sla.description}</p>
                  </div>
                  <button className="text-sm text-blue-600 hover:text-blue-700 font-medium border border-blue-200 rounded-lg px-3 py-1.5">Edit</button>
                </div>
                <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-gray-100">
                  <div className="text-center p-3 bg-blue-50 rounded-xl">
                    <div className="text-xl font-bold text-blue-700">{sla.responseTimeHours}h</div>
                    <div className="text-xs text-blue-600">First Response</div>
                  </div>
                  <div className="text-center p-3 bg-green-50 rounded-xl">
                    <div className="text-xl font-bold text-green-700">{sla.resolutionTimeHours}h</div>
                    <div className="text-xs text-green-600">Resolution Time</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-xl">
                    <div className="text-sm font-bold text-gray-700 capitalize">{sla.operationalHours.replace('_', ' ')}</div>
                    <div className="text-xs text-gray-500">Operational Hours</div>
                  </div>
                </div>
                {sla.escalations.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-gray-100">
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Escalation Rules</div>
                    {sla.escalations.map((esc, i) => (
                      <div key={i} className="flex items-center gap-3 text-xs text-gray-600 py-1.5">
                        <span className="bg-orange-100 text-orange-700 rounded-full px-2 py-0.5">Level {esc.level}</span>
                        <span>Alert {esc.notifyBefore}min before breach</span>
                        <span>·</span>
                        <span>Re-alert {esc.notifyAfterBreach}min after breach</span>
                      </div>
                    ))}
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
