import { mockAuditLogs } from '@/services/mockData';
import { formatDateTime } from '@/lib/utils';
import { Shield, User, Cpu } from 'lucide-react';

const actionColors: Record<string, string> = {
  'Intake link created': 'text-blue-700 bg-blue-50',
  'Patient intake submitted': 'text-teal-700 bg-teal-50',
  'AI draft generated': 'text-purple-700 bg-purple-50',
  'Plan signed': 'text-green-700 bg-green-50',
  'Patient portal link created': 'text-indigo-700 bg-indigo-50',
};

export default function AuditLog() {
  const logs = [...mockAuditLogs].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  return (
    <div className="p-8">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <Shield className="w-5 h-5 text-teal-600" />
          <h1 className="text-2xl font-bold text-slate-900">Audit Log</h1>
        </div>
        <p className="text-slate-500 text-sm">Complete record of all clinical actions taken in this system. Read-only.</p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex items-start gap-2">
        <Shield className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
        <p className="text-sm text-amber-700">
          All events are immutable and timestamped. This log supports clinical accountability and compliance review.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <span className="font-semibold text-slate-800">All Activity</span>
          <span className="text-xs text-slate-400">{logs.length} events</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="text-left px-6 py-3 text-xs font-medium text-slate-400 uppercase tracking-wide">Timestamp</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-slate-400 uppercase tracking-wide">User</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-slate-400 uppercase tracking-wide">Action</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-slate-400 uppercase tracking-wide">Patient</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-slate-400 uppercase tracking-wide">Version</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-slate-400 uppercase tracking-wide">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {logs.map(log => (
                <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="text-xs text-slate-500 font-mono">{formatDateTime(log.timestamp)}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5">
                      {log.userId === 'system'
                        ? <Cpu className="w-3.5 h-3.5 text-slate-400" />
                        : <User className="w-3.5 h-3.5 text-teal-600" />
                      }
                      <span className="text-sm text-slate-700">{log.userName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${actionColors[log.action] ?? 'text-slate-700 bg-slate-100'}`}>
                      {log.action}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-600">{log.patientName ?? '—'}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs text-slate-500 font-mono">{log.version ?? '—'}</span>
                  </td>
                  <td className="px-6 py-4 max-w-xs">
                    <span className="text-xs text-slate-500 leading-relaxed">{log.details}</span>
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
