import { cn } from '../../utils/helpers';

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'outline';
}

export function Badge({ children, className, variant = 'default' }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium',
        variant === 'outline' && 'border border-current bg-transparent',
        className
      )}
    >
      {children}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: string }) {
  const configs: Record<string, { label: string; className: string }> = {
    critical: { label: 'Critical', className: 'bg-red-100 text-red-700 border border-red-200' },
    high: { label: 'High', className: 'bg-orange-100 text-orange-700 border border-orange-200' },
    medium: { label: 'Medium', className: 'bg-yellow-100 text-yellow-700 border border-yellow-200' },
    low: { label: 'Low', className: 'bg-blue-100 text-blue-700 border border-blue-200' },
  };
  const config = configs[priority] || { label: priority, className: 'bg-gray-100 text-gray-700' };
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold', config.className)}>
      <span className={cn('h-1.5 w-1.5 rounded-full',
        priority === 'critical' ? 'bg-red-500' :
        priority === 'high' ? 'bg-orange-500' :
        priority === 'medium' ? 'bg-yellow-500' : 'bg-blue-400'
      )} />
      {config.label}
    </span>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const configs: Record<string, { label: string; className: string }> = {
    open: { label: 'Open', className: 'bg-blue-100 text-blue-700' },
    in_progress: { label: 'In Progress', className: 'bg-purple-100 text-purple-700' },
    pending: { label: 'Pending', className: 'bg-yellow-100 text-yellow-700' },
    resolved: { label: 'Resolved', className: 'bg-green-100 text-green-700' },
    closed: { label: 'Closed', className: 'bg-gray-100 text-gray-600' },
    on_hold: { label: 'On Hold', className: 'bg-slate-200 text-slate-600' },
    // Asset statuses
    in_use: { label: 'In Use', className: 'bg-green-100 text-green-700' },
    available: { label: 'Available', className: 'bg-blue-100 text-blue-700' },
    in_repair: { label: 'In Repair', className: 'bg-orange-100 text-orange-700' },
    retired: { label: 'Retired', className: 'bg-gray-100 text-gray-600' },
    stolen: { label: 'Stolen', className: 'bg-red-100 text-red-700' },
    disposed: { label: 'Disposed', className: 'bg-gray-100 text-gray-500' },
    in_store: { label: 'In Store', className: 'bg-teal-100 text-teal-700' },
    // License compliance
    compliant: { label: 'Compliant', className: 'bg-green-100 text-green-700' },
    over_licensed: { label: 'Over Licensed', className: 'bg-blue-100 text-blue-700' },
    under_licensed: { label: 'Under Licensed', className: 'bg-red-100 text-red-700' },
    expiring_soon: { label: 'Expiring Soon', className: 'bg-yellow-100 text-yellow-700' },
    expired: { label: 'Expired', className: 'bg-red-100 text-red-700' },
    // PO statuses
    draft: { label: 'Draft', className: 'bg-gray-100 text-gray-600' },
    pending_approval: { label: 'Pending Approval', className: 'bg-yellow-100 text-yellow-700' },
    approved: { label: 'Approved', className: 'bg-green-100 text-green-700' },
    ordered: { label: 'Ordered', className: 'bg-blue-100 text-blue-700' },
    received: { label: 'Received', className: 'bg-emerald-100 text-emerald-700' },
    cancelled: { label: 'Cancelled', className: 'bg-red-100 text-red-700' },
    // Contract statuses
    active: { label: 'Active', className: 'bg-green-100 text-green-700' },
  };
  const config = configs[status] || { label: status, className: 'bg-gray-100 text-gray-700' };
  return (
    <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium', config.className)}>
      {config.label}
    </span>
  );
}

export function SLABadge({ status }: { status: string }) {
  const configs: Record<string, { label: string; className: string; dot: string }> = {
    within: { label: 'Within SLA', className: 'bg-green-50 text-green-700 border border-green-200', dot: 'bg-green-500' },
    due_soon: { label: 'Due Soon', className: 'bg-yellow-50 text-yellow-700 border border-yellow-200', dot: 'bg-yellow-500 animate-pulse' },
    overdue: { label: 'Overdue', className: 'bg-red-50 text-red-700 border border-red-200', dot: 'bg-red-500 animate-pulse' },
    paused: { label: 'Paused', className: 'bg-gray-50 text-gray-600 border border-gray-200', dot: 'bg-gray-400' },
  };
  const config = configs[status] || { label: status, className: 'bg-gray-100 text-gray-600 border border-gray-200', dot: 'bg-gray-400' };
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium', config.className)}>
      <span className={cn('h-1.5 w-1.5 rounded-full', config.dot)} />
      {config.label}
    </span>
  );
}
