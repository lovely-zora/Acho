import { Zap, Plus, CheckCircle, XCircle, ChevronRight } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { cn, formatDate } from '../../utils/helpers';

export function BusinessRules() {
  const { businessRules } = useStore();

  const ACTION_COLORS: Record<string, string> = {
    assign_to: 'bg-blue-50 text-blue-700',
    assign_group: 'bg-blue-50 text-blue-700',
    set_priority: 'bg-orange-50 text-orange-700',
    set_sla: 'bg-purple-50 text-purple-700',
    send_notification: 'bg-green-50 text-green-700',
    set_category: 'bg-gray-50 text-gray-700',
    set_group: 'bg-teal-50 text-teal-700',
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900">Business Rules Engine</h1>
            <p className="text-sm text-gray-500">Automated routing and field assignment rules</p>
          </div>
          <button className="flex items-center gap-2 bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 font-medium">
            <Plus size={15} /> New Rule
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-auto p-6">
        <div className="flex items-center gap-3 mb-4 p-3 bg-blue-50 border border-blue-200 rounded-xl text-sm text-blue-700">
          <Zap size={16} />
          <span>Rules are processed in order. Drag to reorder. All conditions within a rule must match (AND logic).</span>
        </div>
        <div className="space-y-3">
          {businessRules.map((rule, idx) => (
            <div key={rule.id} className={cn('bg-white rounded-xl border p-5 hover:shadow-md transition-shadow', rule.isActive ? 'border-gray-200' : 'border-dashed border-gray-200 opacity-70')}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-sm font-bold text-gray-500 flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-semibold text-gray-900">{rule.name}</h3>
                      {rule.isActive
                        ? <span className="text-xs bg-green-100 text-green-700 rounded-full px-2 py-0.5 flex items-center gap-1"><CheckCircle size={10} />Active</span>
                        : <span className="text-xs bg-gray-100 text-gray-500 rounded-full px-2 py-0.5 flex items-center gap-1"><XCircle size={10} />Inactive</span>
                      }
                      <span className="text-xs bg-blue-50 text-blue-700 rounded-full px-2 py-0.5 capitalize">{rule.trigger.replace('_', ' ')}</span>
                    </div>
                    <p className="text-sm text-gray-500 mb-3">{rule.description}</p>

                    <div className="grid grid-cols-2 gap-4">
                      {/* Conditions */}
                      <div>
                        <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">IF (Conditions)</div>
                        <div className="space-y-1.5">
                          {rule.conditions.map((cond, ci) => (
                            <div key={ci} className="flex items-center gap-2 text-xs bg-gray-50 rounded-lg px-3 py-1.5">
                              {ci > 0 && <span className="text-orange-500 font-semibold">AND</span>}
                              <span className="font-mono text-gray-600">{cond.field}</span>
                              <span className="text-gray-400">{cond.operator}</span>
                              <span className="font-medium text-gray-800">
                                {Array.isArray(cond.value) ? cond.value.join(', ') : String(cond.value)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                      {/* Actions */}
                      <div>
                        <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">THEN (Actions)</div>
                        <div className="space-y-1.5">
                          {rule.actions.map((action, ai) => (
                            <div key={ai} className={cn('flex items-center gap-2 text-xs rounded-lg px-3 py-1.5', ACTION_COLORS[action.type] || 'bg-gray-50 text-gray-700')}>
                              <ChevronRight size={12} />
                              <span className="capitalize font-medium">{action.type.replace('_', ' ')}</span>
                              <span>→</span>
                              <span className="font-mono">{action.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button className="text-xs text-blue-600 border border-blue-200 rounded-lg px-3 py-1.5 hover:bg-blue-50">Edit</button>
                  <button className="text-xs text-gray-500 border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-50">
                    {rule.isActive ? 'Disable' : 'Enable'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
