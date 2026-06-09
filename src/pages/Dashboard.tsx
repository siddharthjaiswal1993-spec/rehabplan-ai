import { Link } from 'react-router-dom';
import { Users, ClipboardCheck, FileSignature, Clock, AlertTriangle, Plus, ChevronRight } from 'lucide-react';
import { MetricCard } from '@/components/common/MetricCard';
import { StatusBadge } from '@/components/common/StatusBadge';
import { RiskBadge } from '@/components/common/RiskBadge';
import { mockCases, mockPatients } from '@/services/mockData';
import { formatDate } from '@/lib/utils';

export default function Dashboard() {
  const casesWithPatients = mockCases.map(c => ({
    ...c,
    patient: mockPatients.find(p => p.id === c.patientId),
  }));

  const redFlagCases = mockCases.filter(c => c.status === 'Red flag review').length;
  const awaitingReview = mockCases.filter(c => c.status === 'Awaiting review').length;
  const intakeCompleted = mockCases.filter(c => c.status === 'Intake completed').length;
  const signed = mockCases.filter(c => c.status === 'Signed').length;

  function getAction(status: string, caseId: string) {
    switch (status) {
      case 'Intake completed': return { label: 'Generate Draft', to: `/cases/${caseId}/generate` };
      case 'Awaiting review': return { label: 'Open Editor', to: `/cases/${caseId}/editor` };
      case 'Draft generated': return { label: 'Review Draft', to: `/cases/${caseId}/editor` };
      case 'Signed': return { label: 'View Plan', to: `/cases/${caseId}/pdf` };
      case 'Red flag review': return { label: 'Urgent Review', to: `/cases/${caseId}` };
      default: return { label: 'View Case', to: `/cases/${caseId}` };
    }
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Good morning, Dr. Priya Sharma</h1>
          <p className="text-slate-500 text-sm mt-1">MotionCare Rehab Clinic · Monday, 9 Jun 2025</p>
        </div>
        <Link to="/patients/new" className="inline-flex items-center gap-2 bg-teal-600 text-white text-sm font-medium px-4 py-2.5 rounded-lg hover:bg-teal-700 transition-colors">
          <Plus className="w-4 h-4" />
          New Patient
        </Link>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        <MetricCard title="Awaiting Review" value={awaitingReview} subtitle="Plans ready for clinician review" icon={ClipboardCheck} />
        <MetricCard title="Intakes Completed" value={intakeCompleted} subtitle="Ready to generate draft" icon={Users} />
        <MetricCard title="Signed This Month" value={signed} subtitle="Delivered to patients" icon={FileSignature} />
        <MetricCard title="Avg Review Time" value="~5 min" subtitle="Draft to signed" icon={Clock} iconColor="text-blue-600" />
        <MetricCard title="Red Flag Cases" value={redFlagCases} subtitle="Require urgent review" icon={AlertTriangle} alert={true} />
      </div>

      {/* Red flag alert */}
      {redFlagCases > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-semibold text-red-800">
              {redFlagCases} case{redFlagCases > 1 ? 's' : ''} require urgent clinical review
            </p>
            <p className="text-sm text-red-600 mt-0.5">
              Red flag symptoms were reported during patient intake. These cases must be reviewed before any plan can be generated.
            </p>
          </div>
        </div>
      )}

      {/* Patient Queue */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-semibold text-slate-800">Patient Queue</h2>
          <span className="text-xs text-slate-400">{mockCases.length} cases</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="text-left px-6 py-3 text-xs font-medium text-slate-400 uppercase tracking-wide">Patient</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-slate-400 uppercase tracking-wide">Plan Type</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-slate-400 uppercase tracking-wide">Body Region</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-slate-400 uppercase tracking-wide">Status</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-slate-400 uppercase tracking-wide">Risk</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-slate-400 uppercase tracking-wide">Last Updated</th>
                <th className="text-left px-6 py-3 text-xs font-medium text-slate-400 uppercase tracking-wide">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {casesWithPatients.map(c => {
                const action = getAction(c.status, c.id);
                return (
                  <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-medium text-slate-800">{c.patient?.name}</p>
                        <p className="text-xs text-slate-400">{c.patient?.age}y · {c.patient?.gender}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-slate-600">{c.planType}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-slate-600">{c.bodyRegion}</span>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={c.status} />
                    </td>
                    <td className="px-6 py-4">
                      <RiskBadge risk={c.riskLevel} />
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-slate-500">{formatDate(c.updatedAt)}</span>
                    </td>
                    <td className="px-6 py-4">
                      <Link
                        to={action.to}
                        className={`inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors ${
                          c.status === 'Red flag review'
                            ? 'bg-red-600 text-white hover:bg-red-700'
                            : 'bg-teal-50 text-teal-700 hover:bg-teal-100'
                        }`}
                      >
                        {action.label}
                        <ChevronRight className="w-3 h-3" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Links */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link to="/intake/case-1" className="bg-white border border-slate-200 rounded-xl p-4 hover:border-teal-200 transition-colors">
          <p className="text-sm font-medium text-slate-700 mb-1">Patient Intake Form</p>
          <p className="text-xs text-slate-400">Preview the 6-step patient intake form (Case 1)</p>
        </Link>
        <Link to="/portal/portal-vikram-abc123" className="bg-white border border-slate-200 rounded-xl p-4 hover:border-teal-200 transition-colors">
          <p className="text-sm font-medium text-slate-700 mb-1">Patient Portal</p>
          <p className="text-xs text-slate-400">View Vikram Singh's signed plan portal</p>
        </Link>
        <Link to="/trainer/trainer-vikram-xyz789" className="bg-white border border-slate-200 rounded-xl p-4 hover:border-teal-200 transition-colors">
          <p className="text-sm font-medium text-slate-700 mb-1">Trainer View</p>
          <p className="text-xs text-slate-400">View the trainer-facing plan for Vikram Singh</p>
        </Link>
      </div>
    </div>
  );
}
