import { Users, Plus, Shield, UserCheck, UserX } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { Avatar } from '../ui/Avatar';
import { cn, formatDate } from '../../utils/helpers';

export function AdminUsers() {
  const { users, groups } = useStore();

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div><h1 className="text-lg font-bold text-gray-900">Users & Groups</h1><p className="text-sm text-gray-500">Manage technicians, end users, and group memberships</p></div>
          <button className="flex items-center gap-2 bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 font-medium"><Plus size={15} />Invite User</button>
        </div>
      </div>
      <div className="flex-1 overflow-auto p-6">
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total Users', count: users.length, icon: <Users size={18} className="text-blue-600" />, color: 'bg-blue-50' },
            { label: 'Admins', count: users.filter(u => u.role === 'admin').length, icon: <Shield size={18} className="text-red-600" />, color: 'bg-red-50' },
            { label: 'Technicians', count: users.filter(u => u.role === 'technician').length, icon: <UserCheck size={18} className="text-green-600" />, color: 'bg-green-50' },
            { label: 'End Users', count: users.filter(u => u.role === 'end_user').length, icon: <UserX size={18} className="text-gray-600" />, color: 'bg-gray-50' },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex items-center gap-3">
                <div className={cn('h-10 w-10 rounded-xl flex items-center justify-center', s.color)}>{s.icon}</div>
                <div><div className="text-2xl font-bold text-gray-900">{s.count}</div><div className="text-sm text-gray-500">{s.label}</div></div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Users Table */}
          <div className="col-span-2 bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-5 py-3 border-b border-gray-100 font-semibold text-gray-700 text-sm">Users ({users.length})</div>
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>{['User', 'Role', 'Department', 'Last Login', 'Status'].map(h => (
                  <th key={h} className="px-4 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {users.map(user => (
                  <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar name={user.displayName} id={user.id} size="sm" />
                        <div>
                          <div className="text-sm font-medium text-gray-900">{user.displayName}</div>
                          <div className="text-xs text-gray-400">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={cn('text-xs px-2.5 py-0.5 rounded-full font-medium capitalize',
                        user.role === 'admin' ? 'bg-red-100 text-red-700' :
                        user.role === 'manager' ? 'bg-purple-100 text-purple-700' :
                        user.role === 'technician' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'
                      )}>{user.role.replace('_', ' ')}</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{user.department}</td>
                    <td className="px-4 py-3 text-xs text-gray-500">{user.lastLoginAt ? formatDate(user.lastLoginAt) : '—'}</td>
                    <td className="px-4 py-3">
                      <span className={cn('text-xs px-2 py-0.5 rounded-full', user.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500')}>
                        {user.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Groups */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-5 py-3 border-b border-gray-100 font-semibold text-gray-700 text-sm">Groups ({groups.length})</div>
            <div className="divide-y divide-gray-100">
              {groups.map(group => (
                <div key={group.id} className="px-4 py-3 hover:bg-gray-50 transition-colors">
                  <div className="font-semibold text-sm text-gray-800">{group.name}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{group.description}</div>
                  <div className="text-xs text-gray-500 mt-1.5">{group.memberIds.length} members</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
