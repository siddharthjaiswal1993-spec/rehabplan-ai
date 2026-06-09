import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Save, FileText, PenLine, AlertTriangle, CheckCircle2, Shield } from 'lucide-react';
import { getCaseWithDetails } from '@/services/mockData';
import { mockPlans } from '@/services/mockData';
import { generateRehabPlan } from '@/services/aiDraftService';
import type { RehabPlan } from '@/types';

export default function PlanEditor() {
  const { caseId } = useParams<{ caseId: string }>();
  const data = caseId ? getCaseWithDetails(caseId) : null;

  const existingPlan = caseId ? mockPlans[caseId] : undefined;
  const [plan, setPlan] = useState<RehabPlan | null>(existingPlan ?? null);
  const [saved, setSaved] = useState(false);
  const [generatingFallback, setGeneratingFallback] = useState(false);

  if (!data || !data.patientCase || !data.patient) {
    return <div className="p-8"><p className="text-slate-500">Case not found.</p></div>;
  }

  const { patientCase, patient, intake } = data;

  async function ensurePlan() {
    if (!plan && intake) {
      setGeneratingFallback(true);
      const generated = await generateRehabPlan(patientCase, intake);
      setPlan(generated);
      setGeneratingFallback(false);
    }
  }

  if (!plan && !generatingFallback) {
    ensurePlan();
  }

  function updateField(field: keyof RehabPlan, value: string) {
    if (!plan) return;
    setPlan(prev => prev ? { ...prev, [field]: value } : prev);
  }

  function updateArrayField(field: 'rehabGoals' | 'keyRestrictions' | 'painRules' | 'redFlagNotes', index: number, value: string) {
    if (!plan) return;
    setPlan(prev => {
      if (!prev) return prev;
      const arr = [...prev[field]];
      arr[index] = value;
      return { ...prev, [field]: arr };
    });
  }

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  const flaggedItems = intake?.redFlags.filter(f => f.flagged) ?? [];

  if (generatingFallback || !plan) {
    return (
      <div className="p-8 flex items-center justify-center">
        <p className="text-slate-500 animate-pulse">Preparing plan editor...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Bar */}
      <div className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Link to={`/cases/${caseId}`} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Link>
          <span className="text-slate-300">|</span>
          <span className="text-sm font-medium text-slate-700">Plan Editor — {patient.name}</span>
          <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">{plan.version}</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to={`/cases/${caseId}/pdf`} className="inline-flex items-center gap-1.5 text-sm text-slate-600 border border-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-50">
            <FileText className="w-3.5 h-3.5" />
            Preview PDF
          </Link>
          <button onClick={handleSave} className="inline-flex items-center gap-1.5 text-sm text-slate-700 border border-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-50">
            {saved ? <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" /> : <Save className="w-3.5 h-3.5" />}
            {saved ? 'Saved' : 'Save Draft'}
          </button>
          <Link to={`/cases/${caseId}/sign`} className="inline-flex items-center gap-1.5 text-sm text-white bg-teal-600 px-4 py-1.5 rounded-lg hover:bg-teal-700">
            <PenLine className="w-3.5 h-3.5" />
            Sign Plan
          </Link>
        </div>
      </div>

      <div className="flex gap-0">
        {/* Left Panel — Intake Summary */}
        <div className="w-72 bg-white border-r border-slate-200 min-h-screen p-5 flex-shrink-0">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-4">Intake Reference</h3>

          <div className="space-y-4">
            <div>
              <p className="text-xs font-medium text-slate-500 mb-1">Patient</p>
              <p className="text-sm font-semibold text-slate-800">{patient.name}</p>
              <p className="text-xs text-slate-400">{patient.age}y · {patient.gender} · {patientCase.bodyRegion}</p>
            </div>

            {intake && (
              <>
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-1.5">Pain Scores</p>
                  <div className="grid grid-cols-3 gap-1">
                    <div className="bg-slate-50 rounded p-2 text-center">
                      <p className="text-lg font-bold text-slate-700">{intake.painScoreNow}</p>
                      <p className="text-xs text-slate-400">Now</p>
                    </div>
                    <div className="bg-red-50 rounded p-2 text-center">
                      <p className="text-lg font-bold text-red-600">{intake.painScoreWorst}</p>
                      <p className="text-xs text-slate-400">Worst</p>
                    </div>
                    <div className="bg-green-50 rounded p-2 text-center">
                      <p className="text-lg font-bold text-green-600">{intake.painScoreBest}</p>
                      <p className="text-xs text-slate-400">Best</p>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-500 mb-1.5">Symptoms</p>
                  <div className="flex flex-wrap gap-1">
                    {intake.symptoms.map(s => (
                      <span key={s} className="text-xs bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">{s}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-500 mb-1">Primary Goal</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{intake.primaryGoal}</p>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-500 mb-1">Availability</p>
                  <p className="text-xs text-slate-600">{intake.daysPerWeek}x/week · {intake.minutesPerSession}min</p>
                  <p className="text-xs text-slate-500">{intake.hasGymAccess ? 'Gym access' : 'Home-based'} · {intake.trainerSupport ? 'Trainer' : 'No trainer'}</p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Main Panel — Editable Plan */}
        <div className="flex-1 p-6 space-y-5 max-w-3xl">
          {/* Clinical Safety Banner */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-start gap-2">
            <Shield className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-amber-700">
              <strong>AI-generated draft.</strong> Review and edit all sections before signing. This plan is not visible to the patient until signed.
            </p>
          </div>

          {/* Clinical Summary */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <label className="block text-sm font-semibold text-slate-800 mb-2">Clinical Summary</label>
            <textarea
              value={plan.clinicalSummary}
              onChange={e => updateField('clinicalSummary', e.target.value)}
              rows={4}
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
            />
          </div>

          {/* Rehab Goals */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <label className="block text-sm font-semibold text-slate-800 mb-3">Rehabilitation Goals</label>
            <div className="space-y-2">
              {plan.rehabGoals.map((goal, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-xs text-teal-600 font-bold mt-2.5 w-5 flex-shrink-0">{i + 1}.</span>
                  <input
                    value={goal}
                    onChange={e => updateArrayField('rehabGoals', i, e.target.value)}
                    className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Key Restrictions */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <label className="block text-sm font-semibold text-slate-800 mb-3">Key Restrictions</label>
            <div className="space-y-2">
              {plan.keyRestrictions.map((r, i) => (
                <div key={i} className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-500 mt-2.5 flex-shrink-0" />
                  <input
                    value={r}
                    onChange={e => updateArrayField('keyRestrictions', i, e.target.value)}
                    className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Phase Plan */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <label className="block text-sm font-semibold text-slate-800 mb-3">Phase Plan Overview</label>
            <div className="space-y-2">
              {plan.phases.map((phase) => (
                <div key={phase.phase} className="flex items-start gap-3 bg-slate-50 rounded-lg px-3 py-2.5">
                  <span className="text-xs font-bold text-teal-600 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded flex-shrink-0">
                    Phase {phase.phase}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-slate-700">{phase.name}</p>
                    <p className="text-xs text-slate-500">{phase.duration} · {phase.focus}</p>
                  </div>
                </div>
              ))}
            </div>
            {plan.phases.length === 0 && (
              <p className="text-sm text-slate-400 italic">No phases defined yet.</p>
            )}
          </div>

          {/* Weekly Schedule */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <label className="block text-sm font-semibold text-slate-800 mb-2">Weekly Schedule</label>
            <textarea
              value={plan.weeklySchedule}
              onChange={e => updateField('weeklySchedule', e.target.value)}
              rows={4}
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
            />
          </div>

          {/* Pain Rules */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <label className="block text-sm font-semibold text-slate-800 mb-3">Pain Rules</label>
            <div className="space-y-2">
              {plan.painRules.map((rule, i) => (
                <div key={i} className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-500 mt-2.5 flex-shrink-0" />
                  <input
                    value={rule}
                    onChange={e => updateArrayField('painRules', i, e.target.value)}
                    className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Patient Instructions */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <label className="block text-sm font-semibold text-slate-800 mb-2">Patient Instructions</label>
            <textarea
              value={plan.patientInstructions}
              onChange={e => updateField('patientInstructions', e.target.value)}
              rows={3}
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
            />
          </div>

          {/* Trainer Notes */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <label className="block text-sm font-semibold text-slate-800 mb-2">Trainer Notes</label>
            <textarea
              value={plan.trainerNotes}
              onChange={e => updateField('trainerNotes', e.target.value)}
              rows={3}
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
            />
          </div>
        </div>

        {/* Right Panel — Flags & Actions */}
        <div className="w-64 bg-white border-l border-slate-200 min-h-screen p-5 flex-shrink-0">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-4">Plan Status</h3>

          <div className="space-y-4">
            <div>
              <p className="text-xs font-medium text-slate-500 mb-1.5">AI Confidence</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-slate-100 rounded-full h-2">
                  <div className="h-2 rounded-full bg-teal-500" style={{ width: `${plan.aiConfidence}%` }} />
                </div>
                <span className="text-sm font-bold text-teal-700">{plan.aiConfidence}%</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">Clinical review required regardless</p>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-500 mb-1">Version</p>
              <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{plan.version}</span>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-500 mb-1.5">Plan Type</p>
              <p className="text-xs text-slate-700">{plan.planType}</p>
            </div>

            {flaggedItems.length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                <div className="flex items-center gap-1.5 mb-2">
                  <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
                  <p className="text-xs font-semibold text-red-700">Red Flags</p>
                </div>
                <ul className="space-y-1">
                  {flaggedItems.map(f => (
                    <li key={f.id} className="text-xs text-red-600">· {f.label}</li>
                  ))}
                </ul>
              </div>
            )}

            {flaggedItems.length === 0 && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                  <p className="text-xs text-green-700 font-medium">No red flags detected</p>
                </div>
              </div>
            )}

            <div className="pt-3 border-t border-slate-100 space-y-2">
              <button onClick={handleSave} className="w-full text-sm text-slate-700 border border-slate-200 px-3 py-2 rounded-lg hover:bg-slate-50 flex items-center justify-center gap-2">
                {saved ? <CheckCircle2 className="w-4 h-4 text-teal-600" /> : <Save className="w-4 h-4" />}
                {saved ? 'Saved!' : 'Save Draft'}
              </button>
              <Link to={`/cases/${caseId}/pdf`} className="w-full text-sm text-slate-700 border border-slate-200 px-3 py-2 rounded-lg hover:bg-slate-50 flex items-center justify-center gap-2">
                <FileText className="w-4 h-4" />
                Preview PDF
              </Link>
              <Link to={`/cases/${caseId}/sign`} className="w-full text-sm text-white bg-teal-600 px-3 py-2 rounded-lg hover:bg-teal-700 flex items-center justify-center gap-2">
                <PenLine className="w-4 h-4" />
                Sign Plan
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
