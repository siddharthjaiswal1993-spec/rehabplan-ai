import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Download, Phone, AlertTriangle, Calendar, Dumbbell, ClipboardList, Activity } from 'lucide-react';
import { getPlanByShareId, getCaseByShareId, mockPatients, mockClinician, mockClinic } from '@/services/mockData';
import { formatDate } from '@/lib/utils';

export default function PatientPortal() {
  const { shareId } = useParams<{ shareId: string }>();
  const plan = shareId ? getPlanByShareId(shareId) : undefined;
  const patientCase = shareId ? getCaseByShareId(shareId) : undefined;
  const patient = patientCase ? mockPatients.find(p => p.id === patientCase.patientId) : undefined;

  if (!plan || !patientCase || !patient) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="max-w-md text-center">
          <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <ClipboardList className="w-6 h-6 text-slate-400" />
          </div>
          <h2 className="text-lg font-semibold text-slate-700 mb-2">Plan Not Found</h2>
          <p className="text-slate-500 text-sm">
            This link may be expired or incorrect. Please contact your clinic for the correct link.
          </p>
          <p className="text-sm text-teal-600 mt-3">{mockClinic.phone}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-teal-600 rounded-lg flex items-center justify-center">
              <Activity className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-sm font-semibold text-slate-800">RehabPlan AI · Patient Portal</span>
          </div>
          <span className="text-xs text-slate-400">{mockClinic.name}</span>
        </div>
      </div>

      {/* Signed Banner */}
      <div className="bg-green-50 border-b border-green-200">
        <div className="max-w-3xl mx-auto px-6 py-3 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-green-600" />
          <p className="text-sm text-green-700">
            This plan was reviewed and signed by <strong>{plan.signedBy ?? mockClinician.name}</strong>
            {plan.signedAt && ` on ${formatDate(plan.signedAt)}`}.
            It is your official rehabilitation programme.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-8 space-y-6">
        {/* Patient & Clinician Card */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-slate-400 mb-1">Your Rehab Plan</p>
              <h1 className="text-xl font-bold text-slate-800">{patient.name}</h1>
              <p className="text-slate-500 text-sm">{patientCase.planType} · {patientCase.bodyRegion}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-400">Your Clinician</p>
              <p className="text-sm font-semibold text-slate-700">{mockClinician.name}</p>
              <p className="text-xs text-slate-500">{mockClinician.qualification}</p>
            </div>
          </div>
        </div>

        {/* Clinical Summary */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="font-semibold text-slate-800 mb-3">Your Clinical Summary</h2>
          <p className="text-sm text-slate-700 leading-relaxed">{plan.clinicalSummary}</p>
        </div>

        {/* Goals */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="font-semibold text-slate-800 mb-3">Your Rehabilitation Goals</h2>
          <ol className="space-y-2">
            {plan.rehabGoals.map((goal, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                <span className="w-5 h-5 bg-teal-50 text-teal-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">{i + 1}</span>
                {goal}
              </li>
            ))}
          </ol>
        </div>

        {/* Restrictions */}
        {plan.keyRestrictions.length > 0 && (
          <div className="bg-amber-50 rounded-xl border border-amber-200 p-6">
            <h2 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              Important Restrictions
            </h2>
            <ul className="space-y-2">
              {plan.keyRestrictions.map((r, i) => (
                <li key={i} className="text-sm text-slate-700 flex items-start gap-2">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-500 mt-0.5 flex-shrink-0" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Weekly Schedule */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="w-4 h-4 text-teal-600" />
            <h2 className="font-semibold text-slate-800">Your Weekly Schedule</h2>
          </div>
          <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">{plan.weeklySchedule}</p>
        </div>

        {/* Phase Overview */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-3">
            <Dumbbell className="w-4 h-4 text-teal-600" />
            <h2 className="font-semibold text-slate-800">Your Programme Phases</h2>
          </div>
          <div className="space-y-3">
            {plan.phases.map(phase => (
              <div key={phase.phase} className="flex items-start gap-3">
                <span className="text-xs font-bold text-teal-700 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded flex-shrink-0 mt-0.5">
                  Phase {phase.phase}
                </span>
                <div>
                  <p className="text-sm font-medium text-slate-700">{phase.name}</p>
                  <p className="text-xs text-slate-500">{phase.duration} · {phase.focus}</p>
                  {phase.exercises.length > 0 && (
                    <div className="mt-2 space-y-1">
                      {phase.exercises.map(ex => (
                        <div key={ex.id} className="bg-slate-50 rounded-lg p-2">
                          <p className="text-xs font-medium text-slate-700">{ex.name}</p>
                          <p className="text-xs text-slate-500">{ex.sets} sets × {ex.reps} · {ex.equipment}</p>
                          <p className="text-xs text-red-600 mt-0.5">Stop if: {ex.stopIf}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pain Rules */}
        <div className="bg-red-50 rounded-xl border border-red-200 p-6">
          <h2 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-600" />
            Pain Rules — Read Carefully
          </h2>
          <ul className="space-y-2">
            {plan.painRules.map((rule, i) => (
              <li key={i} className="text-sm text-slate-700 flex items-start gap-2">
                <AlertTriangle className="w-3.5 h-3.5 text-red-500 mt-0.5 flex-shrink-0" />
                {rule}
              </li>
            ))}
          </ul>
        </div>

        {/* Patient Instructions */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="font-semibold text-slate-800 mb-3">Instructions from Your Clinician</h2>
          <p className="text-sm text-slate-700 leading-relaxed">{plan.patientInstructions}</p>
        </div>

        {/* Follow-up */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="w-4 h-4 text-teal-600" />
            <h2 className="font-semibold text-slate-800">Follow-Up Schedule</h2>
          </div>
          <p className="text-sm text-slate-700">{plan.followUpSchedule}</p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="inline-flex items-center gap-2 bg-teal-600 text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-teal-700">
            <Download className="w-4 h-4" />
            Download PDF
          </button>
          <a href={`tel:${mockClinic.phone}`} className="inline-flex items-center gap-2 border border-slate-200 text-slate-700 text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-slate-50">
            <Phone className="w-4 h-4" />
            Contact Clinic
          </a>
          <Link to="/" className="text-sm text-slate-500 hover:text-slate-700">
            About RehabPlan AI
          </Link>
        </div>

        {/* Disclaimer */}
        <div className="bg-slate-100 rounded-xl p-4">
          <p className="text-xs text-slate-500 leading-relaxed">{plan.disclaimer}</p>
        </div>
      </div>
    </div>
  );
}
