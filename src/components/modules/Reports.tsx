import React from 'react';
import { BarChart3, Download, Calendar, RefreshCw } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { useStore } from '../../store/useStore';

const MONTHLY_DATA = [
  { month: 'Aug', incidents: 45, resolved: 40, assets: 3 },
  { month: 'Sep', incidents: 52, resolved: 48, assets: 5 },
  { month: 'Oct', incidents: 38, resolved: 35, assets: 2 },
  { month: 'Nov', incidents: 61, resolved: 55, assets: 8 },
  { month: 'Dec', incidents: 43, resolved: 43, assets: 1 },
  { month: 'Jan', incidents: 29, resolved: 21, assets: 7 },
];

const SLA_TREND = [
  { month: 'Aug', rate: 94 }, { month: 'Sep', rate: 91 }, { month: 'Oct', rate: 96 },
  { month: 'Nov', rate: 88 }, { month: 'Dec', rate: 92 }, { month: 'Jan', rate: 85 },
];

const REPORTS = [
  { name: 'Incident Summary Report', category: 'Incidents', lastRun: '2025-01-10', schedule: 'Daily' },
  { name: 'SLA Compliance Report', category: 'SLA', lastRun: '2025-01-09', schedule: 'Weekly' },
  { name: 'Technician Performance', category: 'Performance', lastRun: '2025-01-07', schedule: 'Monthly' },
  { name: 'Asset Inventory Report', category: 'Assets', lastRun: '2025-01-08', schedule: 'Weekly' },
  { name: 'License Compliance', category: 'Software', lastRun: '2025-01-05', schedule: 'Monthly' },
  { name: 'Contract Expiry Alert', category: 'Contracts', lastRun: '2025-01-10', schedule: 'Daily' },
];

export function Reports() {
  const { incidents, assets } = useStore();

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900">Reports & Analytics</h1>
            <p className="text-sm text-gray-500">BI-style reporting with scheduled delivery</p>
          </div>
          <button className="flex items-center gap-2 bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 font-medium">
            <BarChart3 size={15} /> Create Report
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-6">
        {/* Charts */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 mb-4">Monthly Incident Volume</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={MONTHLY_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Bar dataKey="incidents" name="Created" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="resolved" name="Resolved" fill="#22c55e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 mb-4">SLA Compliance Trend</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={SLA_TREND}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis domain={[70, 100]} tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Line type="monotone" dataKey="rate" name="Compliance %" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Saved Reports */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Saved Reports</h2>
            <span className="text-xs text-gray-400">{REPORTS.length} reports</span>
          </div>
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {['Report Name', 'Category', 'Last Run', 'Schedule', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {REPORTS.map(report => (
                <tr key={report.name} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <BarChart3 size={15} className="text-blue-500" />
                      <span className="text-sm font-medium text-gray-800">{report.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="text-xs bg-blue-50 text-blue-700 rounded-full px-2.5 py-0.5">{report.category}</span>
                  </td>
                  <td className="px-4 py-3.5 text-sm text-gray-600">{report.lastRun}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1.5 text-xs text-gray-600">
                      <Calendar size={12} className="text-gray-400" />
                      {report.schedule}
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <button className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1"><RefreshCw size={12} />Run</button>
                      <button className="text-xs text-gray-500 hover:text-gray-700 flex items-center gap-1"><Download size={12} />Export</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
