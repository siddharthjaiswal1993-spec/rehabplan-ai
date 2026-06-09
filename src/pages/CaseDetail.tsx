import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, AlertTriangle, CheckCircle2, User, Calendar, Target, Dumbbell, Clock } from 'lucide-react';
import { getCaseWithDetails, mockClinician } from '@/services/mockData';
import { StatusBadge } from '@/components/common/StatusBadge';
import { RiskBadge } from '@/components/common/RiskBadge';
import { formatDate, formatDateTime } from '@/lib/utils';

export default function CaseDetail() {
  const { caseId } = useParams<{ caseId: string }>();
  const data = caseId ? getCaseWithDetails(caseId) : null;

  if (!data || !data.patientCase || !data.patient) {
    return (
      <div className="p-8">
        <p className="text-slate-500">Case not found.</p>
        <Link to="/dashboard" className="text-teal-600 text-sm hover:underline mt-2 inline-block">Back to Dashboard</Link>
      </div>
    );
  }

  const { patientCase, patient, intake, plan } = data;
  const isRedFlag = patientCase.status === 'Red flag review' || patientCase.riskLevel === 'High';
  const flaggedItems = intake?.redFlags.filter(f => f.flagged) ?? [];

  function getNextAction() {
    switch (patientCase.status) {
      case 'Intake completed': return { label: 'Generate AI Draft', to: `/cases/${caseId}/generate`, primary: true };
      case 'Awaiting review': return { label: 'Open Plan Editor', to: `/cases/${caseId}/editor`, primary: true };
      case 'Draft generated': return { label: 'Review & Edit Draft', to: `/cases/${caseId}/editor`, primary: true };
      case 'Signed': return { label: 'View Signed Plan', to: `/cases/${caseId}/pdf`, primary: true };
      case 'Red flag review': return { label: 'Review Red Flags', to: `/cases/${caseId}/generate`, primary: false };
      default: return null;
    }
  }

  const nextAction = getNextAction();

  return (
    <div className="p-8">
      <Link to="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 mb-6">
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </Link>

      {/* Red Flag Banner */}
      {isRedFlag && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-bold text-red-800">Red Flag Review Required</p>
            <p className="text-sm text-red-700 mt-1">
              This patient reported symptoms that require urgent clinical assessment before any rehab plan is generated.
            </p>
            {flaggedItems.length > 0 && (
              <ul className="mt-2 space-y-1">
                {flaggedItems.map(f => (
                  <li key={f.id} className="text-sm text-red-600 flex items-center gap-1.5">
                    <AlertTriangle className="w-3 h-3" /> {f.label}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="col-span-1 space-y-4">
          {/* Patient Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-teal-50 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-teal-600" />
              </div>
              <div>
                <p className="font-semibold text-slate-800">{patient.name}</p>
                <p className="text-xs text-slate-400">{patient.age}y · {patient.gender}</p>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Email</span>
                <span className="text-slate-700">{patient.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Phone</span>
                <span className="text-slate-700">{patient.phone}</span>
              </div>
              {patient.occupation && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Occupation</span>
                  <span className="text-slate-700">{patient.occupation}</span>
                </div>
              )}
              {patient.activityLevel && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Activity</span>
                  <span className="text-slate-700">{patient.activityLevel}</span>
                </div>
              )}
            </div>
          </div>

          {/* Case Info */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-700 text-sm mb-3">Case Details</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500">Status</span>
                <StatusBadge status={patientCase.status} />
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500">Risk Level</span>
                <RiskBadge risk={patientCase.riskLevel} />
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-slate-500">Plan Type</span>
                <span className="text-xs text-slate-700">{patientCase.planType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-slate-500">Body Region</span>
                <span className="text-xs text-slate-700">{patientCase.bodyRegion}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-slate-500">Clinician</span>
                <span className="text-xs text-slate-700">{mockClinician.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-slate-500">Created</span>
                <span className="text-xs text-slate-700">{formatDate(patientCase.createdAt)}</span>
              </div>
            </div>
            {patientCase.notes && (
              <div className="mt-3 pt-3 border-t border-slate-100">
                <p className="text-xs text-slate-400 mb-1">Clinician Notes</p>
                <p className="text-xs text-slate-600 leading-relaxed">{patientCase.notes}</p>
              </div>
            )}
          </div>
        </div>

        {/* Main Column */}
        <div className="col-span-2 space-y-4">
          {/* Actions */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-800 mb-4">Case Actions</h3>
            <div className="flex items-center gap-3 flex-wrap">
              {nextAction && (
                <Link to={nextAction.to}
                  className={`inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg transition-colors ${
                    isRedFlag
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : nextAction.primary
                      ? 'bg-teal-600 text-white hover:bg-teal-700'
                      : 'border border-teal-600 text-teal-700 hover:bg-teal-50'
                  }`}>
                  {nextAction.label}
                </Link>
              )}
              {plan && (
                <>
                  <Link to={`/cases/${caseId}/editor`} className="text-sm text-slate-600 border border-slate-200 px-4 py-2 rounded-lg hover:bg-slate-50">
                    Open Editor
                  </Link>
                  <Link to={`/cases/${caseId}/pdf`} className="text-sm text-slate-600 border border-slate-200 px-4 py-2 rounded-lg hover:bg-slate-50">
                    Preview PDF
                  </Link>
                </>
              )}
              <Link to={`/intake/${caseId}`} className="text-sm text-slate-500 border border-slate-200 px-4 py-2 rounded-lg hover:bg-slate-50">
                View Intake Form
              </Link>
            </div>
          </div>

          {/* Intake Summary */}
          {intake ? (
            <>
              <div className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="w-4 h-4 text-teal-600" />
                  <h3 className="font-semibold text-slate-800">Intake Summary</h3>
                  <span className="text-xs text-slate-400 ml-auto">Submitted {formatDateTime(intake.submittedAt)}</span>
                </div>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="bg-slate-50 rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-slate-800">{intake.painScoreNow}/10</p>
                    <p className="text-xs text-slate-500">Current Pain</p>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-red-600">{intake.painScoreWorst}/10</p>
                    <p className="text-xs text-slate-500">Worst Pain</p>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-green-600">{intake.painScoreBest}/10</p>
                    <p className="text-xs text-slate-500">Best Pain</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-medium text-slate-500 mb-1">Symptoms</p>
                    <div className="flex flex-wrap gap-1.5">
                      {intake.symptoms.map(s => (
                        <span key={s} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{s}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500 mb-1">Aggravating Movements</p>
                    <p className="text-sm text-slate-700">{intake.aggravatingMovements}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500 mb-1">Medical History</p>
                    <p className="text-sm text-slate-700">{intake.medicalHistory}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Target className="w-4 h-4 text-teal-600" />
                  <h3 className="font-semibold text-slate-800">Goals & Availability</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-medium text-slate-500 mb-1">Primary Goal</p>
                    <p className="text-sm text-slate-700 font-medium">{intake.primaryGoal}</p>
                  </div>
                  {intake.secondaryGoals && (
                    <div>
                      <p className="text-xs font-medium text-slate-500 mb-1">Secondary Goals</p>
                      <p className="text-sm text-slate-700">{intake.secondaryGoals}</p>
                    </div>
                  )}
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-slate-400" />
                      <span className="text-sm text-slate-600">{intake.daysPerWeek} days/week · {intake.minutesPerSession} min/session</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Dumbbell className="w-4 h-4 text-slate-400" />
                      <span className="text-sm text-slate-600">
                        {intake.hasGymAccess ? 'Gym access' : 'No gym'} · {intake.trainerSupport ? 'Trainer available' : 'No trainer'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-white rounded-xl border border-slate-200 p-5">
              <p className="text-sm text-slate-500">Intake form not yet completed.</p>
              <Link to={`/intake/${caseId}`} className="text-sm text-teal-600 hover:underline mt-2 inline-block">
                View intake form
              </Link>
            </div>
          )}

          {/* Timeline */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-800 mb-4">Case Timeline</h3>
            <ol className="relative border-l border-slate-200 pl-4 space-y-4">
              <li>
                <div className="w-3 h-3 bg-teal-600 rounded-full absolute -left-1.5 mt-0.5" />
                <p className="text-sm font-medium text-slate-700">Case created</p>
                <p className="text-xs text-slate-400">{formatDate(patientCase.createdAt)} · {mockClinician.name}</p>
              </li>
              {intake && (
                <li>
                  <div className={`w-3 h-3 rounded-full absolute -left-1.5 mt-0.5 ${flaggedItems.length > 0 ? 'bg-red-500' : 'bg-teal-600'}`} />
                  <p className="text-sm font-medium text-slate-700">
                    Intake submitted
                    {flaggedItems.length > 0 && <span className="text-red-600 ml-2">— Red flags detected</span>}
                  </p>
                  <p className="text-xs text-slate-400">{formatDateTime(intake.submittedAt)}</p>
                </li>
              )}
              {plan && (
                <li>
                  <div className={`w-3 h-3 rounded-full absolute -left-1.5 mt-0.5 ${plan.status === 'signed' ? 'bg-green-600' : 'bg-purple-500'}`} />
                  <p className="text-sm font-medium text-slate-700">
                    {plan.status === 'signed' ? 'Plan signed and delivered' : 'AI draft generated'}
                  </p>
                  {plan.signedAt && (
                    <p className="text-xs text-slate-400">{formatDateTime(plan.signedAt)} · {plan.signedBy}</p>
                  )}
                </li>
              )}
              {plan?.status !== 'signed' && intake && (
                <li>
                  <div className="w-3 h-3 bg-slate-200 rounded-full absolute -left-1.5 mt-0.5" />
                  <p className="text-sm text-slate-400">Plan review and sign-off pending</p>
                </li>
              )}
            </ol>
          </div>

          {/* Plan Status */}
          {plan && (
            <div className="bg-white rounded-xl border border-slate-200 p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {plan.status === 'signed' ? (
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                  )}
                  <span className="text-sm font-medium text-slate-700">
                    Plan {plan.status === 'signed' ? 'Signed' : 'Draft'} — {plan.version}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">AI Confidence: {plan.aiConfidence}%</span>
                  {plan.status === 'signed' && plan.signedBy && (
                    <span className="text-xs text-green-700 bg-green-50 border border-green-200 px-2 py-0.5 rounded-full">
                      Signed by {plan.signedBy}
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
