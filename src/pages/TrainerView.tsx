import { useParams } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, Dumbbell, Calendar, Phone, Activity } from 'lucide-react';
import { getPlanByShareId, getCaseByShareId, mockPatients, mockClinician, mockClinic } from '@/services/mockData';
import { formatDate } from '@/lib/utils';

export default function TrainerView() {
  const { shareId } = useParams<{ shareId: string }>();
  const plan = shareId ? getPlanByShareId(shareId) : undefined;
  const patientCase = shareId ? getCaseByShareId(shareId) : undefined;
  const patient = patientCase ? mockPatients.find(p => p.id === patientCase.patientId) : undefined;

  if (!plan || !patientCase || !patient) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="max-w-md text-center">
          <h2 className="text-lg font-semibold text-slate-700 mb-2">Trainer Plan Not Found</h2>
          <p className="text-slate-500 text-sm">
            This link may be expired or incorrect. Please ask the treating clinician for the correct trainer link.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-slate-900 text-white">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-teal-500 rounded-lg flex items-center justify-center">
              <Activity className="w-3.5 h-3.5 text-white" />
            </div>
            <div>
              <span className="text-sm font-semibold">RehabPlan AI · Trainer View</span>
              <p className="text-xs text-slate-400">{mockClinic.name}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-400">Signed by</p>
            <p className="text-xs font-medium">{mockClinician.name}</p>
          </div>
        </div>
      </div>

      {/* Signed Banner */}
      <div className="bg-green-50 border-b border-green-200">
        <div className="max-w-3xl mx-auto px-6 py-3 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-green-600" />
          <p className="text-sm text-green-700">
            This plan was reviewed and signed by <strong>{plan.signedBy ?? mockClinician.name}</strong>
            {plan.signedAt ? ` on ${formatDate(plan.signedAt)}` : ''}. Follow it exactly as written.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-8 space-y-6">
        {/* Patient Context */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <p className="text-xs text-slate-400 uppercase tracking-wide font-medium mb-3">Patient Context</p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-slate-500 mb-0.5">Patient</p>
              <p className="text-sm font-semibold text-slate-800">{patient.name}</p>
              <p className="text-xs text-slate-500">{patient.age} years · {patient.gender}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 mb-0.5">Injury / Region</p>
              <p className="text-sm font-semibold text-slate-800">{patientCase.bodyRegion}</p>
              <p className="text-xs text-slate-500">{patientCase.planType}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 mb-0.5">Treating Clinician</p>
              <p className="text-sm text-slate-700">{mockClinician.name}</p>
              <p className="text-xs text-slate-500">{mockClinician.qualification}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 mb-0.5">Patient Goal</p>
              <p className="text-sm text-slate-700 leading-relaxed">{plan.rehabGoals[0]}</p>
            </div>
          </div>
        </div>

        {/* DO NOT List */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-6">
          <h2 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            DO NOT — Read Before Training
          </h2>
          <ul className="space-y-2">
            {plan.keyRestrictions.map((r, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-800 font-medium">
                <span className="w-5 h-5 bg-red-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">✕</span>
                {r}
              </li>
            ))}
          </ul>
        </div>

        {/* Trainer Notes */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h2 className="font-bold text-slate-800 mb-2">Clinician Notes for Trainer</h2>
          <p className="text-sm text-slate-700 leading-relaxed">{plan.trainerNotes}</p>
        </div>

        {/* Weekly Training Split */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="w-4 h-4 text-teal-600" />
            <h2 className="font-bold text-slate-800">Weekly Training Split</h2>
          </div>
          <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">{plan.weeklySchedule}</p>
        </div>

        {/* Exercise Table — Phase by Phase */}
        {plan.phases.map(phase => (
          phase.exercises.length > 0 && (
            <div key={phase.phase} className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Dumbbell className="w-4 h-4 text-teal-600" />
                <h2 className="font-bold text-slate-800">Phase {phase.phase}: {phase.name}</h2>
                <span className="text-xs text-slate-400 ml-auto">{phase.duration}</span>
              </div>
              <p className="text-sm text-slate-500 mb-4">{phase.focus}</p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="text-left px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wide">Exercise</th>
                      <th className="text-left px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wide">Purpose</th>
                      <th className="text-center px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wide">Sets</th>
                      <th className="text-center px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wide">Reps</th>
                      <th className="text-center px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wide">Rest</th>
                      <th className="text-left px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wide">Equipment</th>
                      <th className="text-left px-3 py-2 text-xs font-semibold text-red-400 uppercase tracking-wide">Stop If</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {phase.exercises.map(ex => (
                      <tr key={ex.id} className="hover:bg-slate-50">
                        <td className="px-3 py-3">
                          <p className="font-semibold text-slate-800">{ex.name}</p>
                          {ex.tempo && <p className="text-xs text-slate-400">Tempo: {ex.tempo}</p>}
                        </td>
                        <td className="px-3 py-3 text-slate-600 text-xs">{ex.purpose}</td>
                        <td className="px-3 py-3 text-center font-semibold text-slate-700">{ex.sets}</td>
                        <td className="px-3 py-3 text-center font-semibold text-slate-700">{ex.reps}</td>
                        <td className="px-3 py-3 text-center text-slate-600">{ex.rest}</td>
                        <td className="px-3 py-3 text-slate-600 text-xs">{ex.equipment}</td>
                        <td className="px-3 py-3 text-red-600 text-xs">{ex.stopIf}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-3 bg-slate-50 rounded-lg p-3">
                <p className="text-xs text-slate-500">
                  <strong>Progress to Phase {phase.phase + 1} when:</strong> {phase.progressionCriteria}
                </p>
              </div>
            </div>
          )
        ))}

        {/* Pain Rules */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
          <h2 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            Pain Rules — Trainer Must Enforce
          </h2>
          <ul className="space-y-2">
            {plan.painRules.map((rule, i) => (
              <li key={i} className="flex items-start gap-2 text-sm font-medium text-slate-800">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-500 mt-0.5 flex-shrink-0" />
                {rule}
              </li>
            ))}
          </ul>
        </div>

        {/* When to Stop and Refer */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-6">
          <h2 className="font-bold text-slate-800 mb-3">When to Stop and Refer Back to Clinician</h2>
          <ul className="space-y-2">
            {[
              'Patient reports pain above 4/10 during or after exercise',
              'Increased swelling or heat in the joint after training',
              'Patient reports giving-way, locking, or instability',
              'Pain does not return to baseline within 24 hours of session',
              'Any new symptoms: tingling, numbness, sudden weakness',
              'Patient is distressed or unwilling to continue',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                <span className="w-4 h-4 bg-red-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">{i + 1}</span>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-4 bg-red-100 rounded-lg p-3 flex items-center gap-2">
            <Phone className="w-4 h-4 text-red-700" />
            <p className="text-sm font-semibold text-red-700">Contact {mockClinic.name}: {mockClinic.phone}</p>
          </div>
        </div>

        {/* Follow-Up */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="font-semibold text-slate-800 mb-2">Follow-Up Schedule</h2>
          <p className="text-sm text-slate-700">{plan.followUpSchedule}</p>
        </div>

        {/* Disclaimer */}
        <div className="bg-slate-100 rounded-xl p-4">
          <p className="text-xs text-slate-500 leading-relaxed">{plan.disclaimer}</p>
        </div>
      </div>
    </div>
  );
}
