import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, PenLine, CheckCircle2, Copy, ExternalLink, Shield } from 'lucide-react';
import { getCaseWithDetails } from '@/services/mockData';
import { mockClinician, mockClinic } from '@/services/mockData';

const CHECKLIST_ITEMS = [
  'I have reviewed the full AI-generated draft plan',
  'I have verified the clinical summary is accurate for this patient',
  'I have confirmed all phase progressions and exercises are appropriate',
  'I have checked all red flag notes and addressed any clinical concerns',
  'I confirm pain rules and patient instructions are appropriate',
  'I take full clinical responsibility for this plan as the signing clinician',
];

export default function SignOff() {
  const { caseId } = useParams<{ caseId: string }>();
  const data = caseId ? getCaseWithDetails(caseId) : null;
  const [checked, setChecked] = useState<boolean[]>(CHECKLIST_ITEMS.map(() => false));
  const [signed, setSigned] = useState(false);
  const [copiedPortal, setCopiedPortal] = useState(false);
  const [copiedTrainer, setCopiedTrainer] = useState(false);

  if (!data || !data.patientCase || !data.patient) {
    return <div className="p-8"><p className="text-slate-500">Case not found.</p></div>;
  }

  const { patient, patientCase } = data;
  const allChecked = checked.every(Boolean);
  const today = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

  const patientPortalLink = `${window.location.origin}/portal/portal-${patient.name.toLowerCase().split(' ')[0]}-new`;
  const trainerLink = `${window.location.origin}/trainer/trainer-${patient.name.toLowerCase().split(' ')[0]}-new`;

  function toggleCheck(i: number) {
    setChecked(prev => {
      const next = [...prev];
      next[i] = !next[i];
      return next;
    });
  }

  async function copyLink(link: string, type: 'portal' | 'trainer') {
    await navigator.clipboard.writeText(link);
    if (type === 'portal') {
      setCopiedPortal(true);
      setTimeout(() => setCopiedPortal(false), 2000);
    } else {
      setCopiedTrainer(true);
      setTimeout(() => setCopiedTrainer(false), 2000);
    }
  }

  if (signed) {
    return (
      <div className="p-8 max-w-2xl mx-auto">
        <div className="bg-white rounded-xl border border-green-200 p-8">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-xl font-bold text-slate-800">Plan Signed and Delivered</h2>
            <p className="text-slate-500 text-sm mt-1">
              The rehab plan for <strong>{patient.name}</strong> has been signed by <strong>{mockClinician.name}</strong>.
            </p>
          </div>

          <div className="space-y-4">
            {/* Patient Portal Link */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
              <p className="text-xs font-medium text-slate-500 mb-2">Patient Portal Link</p>
              <div className="flex items-center gap-2">
                <code className="text-xs text-slate-700 flex-1 break-all">{patientPortalLink}</code>
                <button onClick={() => copyLink(patientPortalLink, 'portal')}
                  className="flex-shrink-0 text-xs text-teal-700 bg-teal-50 px-2 py-1 rounded hover:bg-teal-100">
                  {copiedPortal ? 'Copied!' : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
              <p className="text-xs text-slate-400 mt-1.5">Share this with the patient to access their read-only plan.</p>
            </div>

            {/* Trainer Link */}
            {patientCase.planType !== 'Physio Rx' && (
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <p className="text-xs font-medium text-slate-500 mb-2">Trainer View Link</p>
                <div className="flex items-center gap-2">
                  <code className="text-xs text-slate-700 flex-1 break-all">{trainerLink}</code>
                  <button onClick={() => copyLink(trainerLink, 'trainer')}
                    className="flex-shrink-0 text-xs text-teal-700 bg-teal-50 px-2 py-1 rounded hover:bg-teal-100">
                    {copiedTrainer ? 'Copied!' : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <p className="text-xs text-slate-400 mt-1.5">Share this with the patient's trainer.</p>
              </div>
            )}

            <div className="flex items-center gap-3 pt-2">
              <Link to={`/cases/${caseId}/pdf`}
                className="inline-flex items-center gap-2 bg-teal-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-teal-700">
                <ExternalLink className="w-3.5 h-3.5" />
                View PDF
              </Link>
              <Link to="/dashboard" className="text-sm text-slate-600 border border-slate-200 px-4 py-2 rounded-lg hover:bg-slate-50">
                Back to Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <Link to={`/cases/${caseId}/editor`} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 mb-6">
        <ArrowLeft className="w-4 h-4" />
        Back to Editor
      </Link>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Sign & Approve Plan</h1>
        <p className="text-slate-500 text-sm mt-1">
          Complete the sign-off checklist and add your clinical signature to approve this plan for delivery.
        </p>
      </div>

      {/* Disclaimer */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex items-start gap-3">
        <Shield className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
        <p className="text-sm text-amber-700">
          By signing this plan, you confirm that you have reviewed the AI-generated content, made any necessary clinical edits, and take full professional responsibility for the plan as delivered to the patient.
        </p>
      </div>

      {/* Checklist */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-5">
        <h2 className="font-semibold text-slate-800 mb-4">Sign-Off Checklist</h2>
        <p className="text-sm text-slate-500 mb-5">All 6 items must be confirmed before signing.</p>
        <div className="space-y-3">
          {CHECKLIST_ITEMS.map((item, i) => (
            <label key={i} className="flex items-start gap-3 cursor-pointer group">
              <div
                onClick={() => toggleCheck(i)}
                className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors cursor-pointer ${
                  checked[i] ? 'bg-teal-600 border-teal-600' : 'border-slate-300 hover:border-teal-400'
                }`}
              >
                {checked[i] && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
              </div>
              <span className={`text-sm leading-relaxed ${checked[i] ? 'text-slate-700' : 'text-slate-600'}`}>
                {item}
              </span>
            </label>
          ))}
        </div>
        <div className="mt-4 bg-slate-50 rounded-lg p-3">
          <p className="text-xs text-slate-500">
            {checked.filter(Boolean).length} of {CHECKLIST_ITEMS.length} items confirmed
          </p>
          <div className="w-full bg-slate-200 rounded-full h-1.5 mt-2">
            <div
              className="h-1.5 rounded-full bg-teal-500 transition-all"
              style={{ width: `${(checked.filter(Boolean).length / CHECKLIST_ITEMS.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Signature Block */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-5">
        <h2 className="font-semibold text-slate-800 mb-4">Clinical Signature</h2>
        <div className="border border-slate-200 rounded-lg p-4 bg-slate-50">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-lg font-semibold text-slate-800">{mockClinician.name}</p>
              <p className="text-sm text-slate-600">{mockClinician.qualification}</p>
              <p className="text-sm text-slate-500">License: {mockClinician.licenseNumber}</p>
              <p className="text-sm text-slate-500">{mockClinic.name}</p>
              <p className="text-sm text-slate-500 mt-2">{today}</p>
            </div>
            <div className="w-24 h-12 border-b-2 border-slate-400 flex items-end justify-end pb-1">
              <span className="text-slate-400 text-xs italic">Signature</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sign Button */}
      <button
        onClick={() => setSigned(true)}
        disabled={!allChecked}
        className={`w-full inline-flex items-center justify-center gap-2 font-semibold px-6 py-3.5 rounded-xl transition-all ${
          allChecked
            ? 'bg-teal-600 text-white hover:bg-teal-700 shadow-sm'
            : 'bg-slate-100 text-slate-400 cursor-not-allowed'
        }`}
      >
        <PenLine className="w-5 h-5" />
        {allChecked ? 'Sign and Generate PDF' : `Complete checklist to sign (${checked.filter(Boolean).length}/${CHECKLIST_ITEMS.length})`}
      </button>

      <p className="text-xs text-slate-400 text-center mt-3">
        This action will be logged in the audit trail with timestamp and clinician identity.
      </p>
    </div>
  );
}
