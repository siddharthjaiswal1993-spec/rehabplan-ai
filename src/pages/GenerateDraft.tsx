import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Zap, CheckCircle2, AlertTriangle, Loader2, Shield } from 'lucide-react';
import { getCaseWithDetails } from '@/services/mockData';
import { generateRehabPlan } from '@/services/aiDraftService';
import { StatusBadge } from '@/components/common/StatusBadge';

export default function GenerateDraft() {
  const { caseId } = useParams<{ caseId: string }>();
  const navigate = useNavigate();
  const data = caseId ? getCaseWithDetails(caseId) : null;
  const [generating, setGenerating] = useState(false);

  if (!data || !data.patientCase || !data.patient) {
    return <div className="p-8"><p className="text-slate-500">Case not found.</p></div>;
  }

  const { patientCase, patient, intake } = data;
  const flaggedItems = intake?.redFlags.filter(f => f.flagged) ?? [];

  const intakeChecks = [
    { label: 'Patient demographics', done: true },
    { label: 'Symptom description', done: !!intake?.symptoms.length },
    { label: 'Pain scores recorded', done: intake?.painScoreNow !== undefined },
    { label: 'Medical history provided', done: !!intake?.medicalHistory },
    { label: 'Functional limitations noted', done: !!intake?.functionalLimitations.length },
    { label: 'Goals defined', done: !!intake?.primaryGoal },
    { label: 'Equipment & availability', done: intake?.daysPerWeek !== undefined },
    { label: 'Red flag screening completed', done: !!intake?.redFlags.length },
  ];

  const completeness = Math.round((intakeChecks.filter(c => c.done).length / intakeChecks.length) * 100);

  async function handleGenerate() {
    if (!intake) return;
    setGenerating(true);
    try {
      await generateRehabPlan(patientCase, intake);
      navigate(`/cases/${caseId}/editor`);
    } catch {
      setGenerating(false);
    }
  }

  if (generating) {
    return (
      <div className="p-8 flex items-center justify-center min-h-screen">
        <div className="max-w-md w-full text-center">
          <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-5">
            <Loader2 className="w-8 h-8 text-teal-600 animate-spin" />
          </div>
          <h2 className="text-xl font-bold text-slate-800 mb-2">Drafting Rehab Plan</h2>
          <p className="text-slate-500 mb-6">Analysing intake data and generating a structured rehabilitation plan for clinical review...</p>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-left">
            <div className="flex items-start gap-2">
              <Shield className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-amber-700">
                <strong>This AI draft will not be shared with the patient</strong> until reviewed, edited, and signed by a licensed clinician.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <Link to={`/cases/${caseId}`} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 mb-6">
        <ArrowLeft className="w-4 h-4" />
        Back to Case
      </Link>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Generate AI Draft</h1>
        <p className="text-slate-500 text-sm mt-1">Review the intake summary before generating the AI rehab plan draft.</p>
      </div>

      {/* AI Disclaimer */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex items-start gap-3">
        <Shield className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-sm font-semibold text-amber-800">Clinician review required before delivery</p>
          <p className="text-sm text-amber-700 mt-1">
            This AI draft is a clinical decision-support document. It will not be shared with the patient until you have reviewed, edited, and signed it. You remain fully responsible for the final plan.
          </p>
        </div>
      </div>

      {/* Red Flag Warning */}
      {flaggedItems.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-bold text-red-800">Red Flags Detected — Clinical Review Required</p>
            <ul className="mt-2 space-y-1">
              {flaggedItems.map(f => (
                <li key={f.id} className="text-sm text-red-700">· {f.label}</li>
              ))}
            </ul>
            <p className="text-sm text-red-600 mt-2">You may generate a draft, but these red flags must be addressed before the plan is delivered to the patient.</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-5 mb-6">
        {/* Patient Summary */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="font-semibold text-slate-800 mb-3">Patient Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Name</span>
              <span className="text-slate-700 font-medium">{patient.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Age / Gender</span>
              <span className="text-slate-700">{patient.age}y · {patient.gender}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Plan Type</span>
              <span className="text-slate-700">{patientCase.planType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Body Region</span>
              <span className="text-slate-700">{patientCase.bodyRegion}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Status</span>
              <StatusBadge status={patientCase.status} />
            </div>
            {intake && (
              <>
                <div className="flex justify-between">
                  <span className="text-slate-500">Current Pain</span>
                  <span className="text-slate-700">{intake.painScoreNow}/10</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Sessions</span>
                  <span className="text-slate-700">{intake.daysPerWeek}x/wk · {intake.minutesPerSession}min</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Intake Completeness */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-slate-800">Intake Completeness</h3>
            <span className={`text-lg font-bold ${completeness >= 80 ? 'text-teal-600' : 'text-amber-600'}`}>{completeness}%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2 mb-4">
            <div className={`h-2 rounded-full transition-all ${completeness >= 80 ? 'bg-teal-500' : 'bg-amber-500'}`} style={{ width: `${completeness}%` }} />
          </div>
          <div className="space-y-1.5">
            {intakeChecks.map(check => (
              <div key={check.label} className="flex items-center gap-2">
                {check.done
                  ? <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 flex-shrink-0" />
                  : <div className="w-3.5 h-3.5 border-2 border-slate-200 rounded-full flex-shrink-0" />
                }
                <span className={`text-xs ${check.done ? 'text-slate-700' : 'text-slate-400'}`}>{check.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Confidence */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 mb-6">
        <h3 className="font-semibold text-slate-800 mb-2">Expected AI Confidence</h3>
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <div className="flex justify-between text-sm mb-1.5">
              <span className="text-slate-500">Based on intake data quality</span>
              <span className="font-semibold text-teal-700">~{completeness >= 80 ? '80-88' : '65-75'}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2">
              <div className="h-2 rounded-full bg-teal-500" style={{ width: `${completeness >= 80 ? 85 : 70}%` }} />
            </div>
          </div>
        </div>
        <p className="text-xs text-slate-400 mt-2">
          Confidence reflects completeness of intake data. All AI output requires clinical review regardless of confidence score.
        </p>
      </div>

      {/* Generate Button */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 text-center">
        <Zap className="w-8 h-8 text-teal-600 mx-auto mb-3" />
        <h3 className="font-semibold text-slate-800 mb-1">Ready to Generate</h3>
        <p className="text-sm text-slate-500 mb-5">
          The AI will generate a {patientCase.planType} for {patient.name}'s {patientCase.bodyRegion} injury. You will review and edit it before sign-off.
        </p>
        {!intake ? (
          <div className="text-sm text-amber-600 bg-amber-50 border border-amber-200 rounded-lg p-3 mb-4">
            Intake data is missing. Please ask the patient to complete the intake form first.
          </div>
        ) : null}
        <button
          onClick={handleGenerate}
          disabled={!intake || generating}
          className="inline-flex items-center gap-2 bg-teal-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-teal-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Zap className="w-4 h-4" />
          Generate AI Draft
        </button>
        <p className="text-xs text-slate-400 mt-3">Takes approximately 2–5 seconds</p>
      </div>
    </div>
  );
}
