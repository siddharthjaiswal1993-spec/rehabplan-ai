import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Download, Copy, ExternalLink, CheckCircle2, AlertTriangle, Printer } from 'lucide-react';
import { getCaseWithDetails, mockClinic, mockClinician, mockPlans } from '@/services/mockData';
import { formatDate } from '@/lib/utils';

export default function PdfPage() {
  const { caseId } = useParams<{ caseId: string }>();
  const data = caseId ? getCaseWithDetails(caseId) : null;
  const plan = caseId ? mockPlans[caseId] : undefined;
  const [copied, setCopied] = useState(false);

  if (!data || !data.patientCase || !data.patient) {
    return <div className="p-8"><p className="text-slate-500">Case not found.</p></div>;
  }

  const { patientCase, patient } = data;

  async function copyPortalLink() {
    const link = plan?.patientShareId
      ? `${window.location.origin}/portal/${plan.patientShareId}`
      : `${window.location.origin}/portal/portal-${patient.name.split(' ')[0].toLowerCase()}-new`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Action Bar */}
      <div className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between">
        <Link to={`/cases/${caseId}/editor`} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700">
          <ArrowLeft className="w-4 h-4" />
          Back to Editor
        </Link>
        <div className="flex items-center gap-3">
          <button onClick={copyPortalLink}
            className="inline-flex items-center gap-1.5 text-sm text-slate-700 border border-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-50">
            {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied!' : 'Copy Portal Link'}
          </button>
          {plan?.patientShareId && (
            <Link to={`/portal/${plan.patientShareId}`}
              className="inline-flex items-center gap-1.5 text-sm text-slate-700 border border-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-50">
              <ExternalLink className="w-3.5 h-3.5" />
              Open Patient Portal
            </Link>
          )}
          <button onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 text-sm text-white bg-teal-600 px-4 py-1.5 rounded-lg hover:bg-teal-700">
            <Printer className="w-3.5 h-3.5" />
            Print / Download PDF
          </button>
          <button className="inline-flex items-center gap-1.5 text-sm text-white bg-slate-700 px-4 py-1.5 rounded-lg hover:bg-slate-800">
            <Download className="w-3.5 h-3.5" />
            Export PDF
          </button>
        </div>
      </div>

      {/* PDF Preview */}
      <div className="max-w-4xl mx-auto py-8 px-4">
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          {/* Clinic Header */}
          <div className="bg-teal-700 text-white px-10 py-6">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-xl font-bold">{mockClinic.name}</h1>
                <p className="text-teal-200 text-sm mt-1">{mockClinic.address}</p>
                <p className="text-teal-200 text-sm">{mockClinic.email} · {mockClinic.phone}</p>
              </div>
              <div className="text-right">
                <p className="text-teal-100 text-xs">Rehabilitation Plan</p>
                <p className="text-white font-semibold">{plan?.planType ?? patientCase.planType}</p>
                <p className="text-teal-200 text-xs mt-1">{plan?.version ?? 'v1.0'}</p>
              </div>
            </div>
          </div>

          <div className="px-10 py-8">
            {/* Patient & Clinician Info */}
            <div className="grid grid-cols-2 gap-6 mb-8 pb-8 border-b border-slate-100">
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Patient</p>
                <p className="text-lg font-bold text-slate-800">{patient.name}</p>
                <p className="text-sm text-slate-600">{patient.age} years · {patient.gender}</p>
                {patient.occupation && <p className="text-sm text-slate-500">{patient.occupation}</p>}
                <p className="text-sm text-slate-500 mt-1">{patient.email}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Treating Clinician</p>
                <p className="text-lg font-bold text-slate-800">{mockClinician.name}</p>
                <p className="text-sm text-slate-600">{mockClinician.qualification}</p>
                <p className="text-sm text-slate-500">License: {mockClinician.licenseNumber}</p>
                <p className="text-sm text-slate-500">{mockClinician.specialization}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs text-slate-500">Plan Type</p>
                <p className="text-sm font-semibold text-slate-800 mt-0.5">{patientCase.planType}</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs text-slate-500">Body Region</p>
                <p className="text-sm font-semibold text-slate-800 mt-0.5">{patientCase.bodyRegion}</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs text-slate-500">Date</p>
                <p className="text-sm font-semibold text-slate-800 mt-0.5">
                  {plan?.signedAt ? formatDate(plan.signedAt) : formatDate(new Date().toISOString())}
                </p>
              </div>
            </div>

            {plan ? (
              <>
                {/* Clinical Summary */}
                <section className="mb-6">
                  <h2 className="text-base font-bold text-slate-800 mb-2 pb-1 border-b border-slate-100">Clinical Summary</h2>
                  <p className="text-sm text-slate-700 leading-relaxed">{plan.clinicalSummary}</p>
                </section>

                {/* Rehab Goals */}
                <section className="mb-6">
                  <h2 className="text-base font-bold text-slate-800 mb-2 pb-1 border-b border-slate-100">Rehabilitation Goals</h2>
                  <ol className="space-y-1">
                    {plan.rehabGoals.map((goal, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-teal-600 font-bold flex-shrink-0">{i + 1}.</span>
                        {goal}
                      </li>
                    ))}
                  </ol>
                </section>

                {/* Key Restrictions */}
                {plan.keyRestrictions.length > 0 && (
                  <section className="mb-6">
                    <h2 className="text-base font-bold text-slate-800 mb-2 pb-1 border-b border-slate-100">Key Restrictions</h2>
                    <ul className="space-y-1">
                      {plan.keyRestrictions.map((r, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-500 mt-0.5 flex-shrink-0" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {/* Phase Plan */}
                <section className="mb-6">
                  <h2 className="text-base font-bold text-slate-800 mb-3 pb-1 border-b border-slate-100">Phase Plan</h2>
                  <div className="space-y-3">
                    {plan.phases.map(phase => (
                      <div key={phase.phase} className="border border-slate-200 rounded-lg p-4">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-xs font-bold text-teal-700 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded">
                            Phase {phase.phase}
                          </span>
                          <span className="text-sm font-semibold text-slate-800">{phase.name}</span>
                          <span className="text-xs text-slate-400 ml-auto">{phase.duration}</span>
                        </div>
                        <p className="text-sm text-slate-600 mb-2">{phase.focus}</p>
                        {phase.exercises.length > 0 && (
                          <div className="overflow-x-auto mt-3">
                            <table className="w-full text-xs">
                              <thead>
                                <tr className="bg-slate-50">
                                  <th className="text-left px-2 py-1.5 text-slate-500 font-medium">Exercise</th>
                                  <th className="text-left px-2 py-1.5 text-slate-500 font-medium">Sets</th>
                                  <th className="text-left px-2 py-1.5 text-slate-500 font-medium">Reps</th>
                                  <th className="text-left px-2 py-1.5 text-slate-500 font-medium">Rest</th>
                                  <th className="text-left px-2 py-1.5 text-slate-500 font-medium">Equipment</th>
                                  <th className="text-left px-2 py-1.5 text-slate-500 font-medium">Stop If</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100">
                                {phase.exercises.map(ex => (
                                  <tr key={ex.id}>
                                    <td className="px-2 py-2 font-medium text-slate-700">{ex.name}</td>
                                    <td className="px-2 py-2 text-slate-600">{ex.sets}</td>
                                    <td className="px-2 py-2 text-slate-600">{ex.reps}</td>
                                    <td className="px-2 py-2 text-slate-600">{ex.rest}</td>
                                    <td className="px-2 py-2 text-slate-600">{ex.equipment}</td>
                                    <td className="px-2 py-2 text-red-600">{ex.stopIf}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                        <p className="text-xs text-slate-500 mt-2"><strong>Progress to next phase when:</strong> {phase.progressionCriteria}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Weekly Schedule */}
                <section className="mb-6">
                  <h2 className="text-base font-bold text-slate-800 mb-2 pb-1 border-b border-slate-100">Weekly Schedule</h2>
                  <p className="text-sm text-slate-700 whitespace-pre-line">{plan.weeklySchedule}</p>
                </section>

                {/* Pain Rules */}
                <section className="mb-6">
                  <h2 className="text-base font-bold text-slate-800 mb-2 pb-1 border-b border-slate-100">Pain Rules</h2>
                  <ul className="space-y-1">
                    {plan.painRules.map((rule, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                        <AlertTriangle className="w-3.5 h-3.5 text-red-500 mt-0.5 flex-shrink-0" />
                        {rule}
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Patient Instructions */}
                <section className="mb-6">
                  <h2 className="text-base font-bold text-slate-800 mb-2 pb-1 border-b border-slate-100">Patient Instructions</h2>
                  <p className="text-sm text-slate-700 leading-relaxed">{plan.patientInstructions}</p>
                </section>

                {/* Follow-up */}
                <section className="mb-8">
                  <h2 className="text-base font-bold text-slate-800 mb-2 pb-1 border-b border-slate-100">Follow-Up Schedule</h2>
                  <p className="text-sm text-slate-700">{plan.followUpSchedule}</p>
                </section>

                {/* Signature Block */}
                {plan.status === 'signed' && (
                  <div className="border-t border-slate-200 pt-6 mb-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <CheckCircle2 className="w-4 h-4 text-green-600" />
                          <span className="text-sm font-semibold text-green-700">Plan Signed</span>
                        </div>
                        <p className="text-sm text-slate-700 font-medium">{plan.signedBy}</p>
                        <p className="text-xs text-slate-500">{plan.signedAt ? formatDate(plan.signedAt) : ''}</p>
                      </div>
                      <div className="border-b-2 border-slate-400 w-48 h-8 flex items-end justify-end pb-1">
                        <span className="text-slate-400 text-xs italic">Clinician Signature</span>
                      </div>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <p className="text-sm text-amber-700">No signed plan available for this case yet. Generate and sign a plan first.</p>
              </div>
            )}

            {/* Disclaimer */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
              <p className="text-xs text-slate-500 leading-relaxed">
                <strong>Disclaimer:</strong> {mockClinic.defaultDisclaimer}
              </p>
              <p className="text-xs text-slate-400 mt-2">
                Generated by RehabPlan AI · {mockClinic.name} · AI confidence: {plan?.aiConfidence ?? 'N/A'}%
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
