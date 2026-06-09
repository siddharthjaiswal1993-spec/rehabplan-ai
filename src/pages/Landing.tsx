import { Link } from 'react-router-dom';
import { Activity, ClipboardCheck, FileText, PenLine, Share2, Shield, AlertTriangle, CheckCircle2, ArrowRight, Users, Zap } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-slate-100 bg-white sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
              <Activity className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-bold text-slate-800">RehabPlan AI</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/portal/portal-vikram-abc123" className="text-sm text-slate-600 hover:text-slate-800 px-3 py-1.5">
              Patient Portal
            </Link>
            <Link to="/dashboard" className="bg-teal-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors">
              Clinician Login
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-700 bg-teal-50 border border-teal-200 px-3 py-1 rounded-full mb-6">
            <Shield className="w-3 h-3" />
            Clinician-controlled clinical workflow
          </span>
          <h1 className="text-5xl font-bold text-slate-900 leading-tight mb-6">
            AI-drafted rehab plans,<br />
            <span className="text-teal-600">signed by your clinicians.</span>
          </h1>
          <p className="text-xl text-slate-600 mb-8 leading-relaxed">
            RehabPlan AI helps physiotherapists and rehab clinics generate structured, evidence-informed rehabilitation plans in minutes — then review, edit, and sign them before delivery. The AI drafts. You decide.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="inline-flex items-center gap-2 bg-teal-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors">
              View Clinician Dashboard
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/portal/portal-vikram-abc123" className="inline-flex items-center gap-2 border border-slate-200 text-slate-700 font-medium px-6 py-3 rounded-lg hover:bg-slate-50 transition-colors">
              See Patient Portal
            </Link>
          </div>
          <p className="text-xs text-slate-400 mt-4">
            Demo: MotionCare Rehab Clinic · Dr. Priya Sharma, MPT
          </p>
        </div>
      </section>

      {/* Disclaimer Banner */}
      <section className="max-w-6xl mx-auto px-6 mb-16">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-semibold text-amber-800 mb-1">Clinical Accountability Statement</p>
            <p className="text-sm text-amber-700">
              RehabPlan AI is a clinical decision-support tool. All AI-generated drafts are reviewed, edited, and signed by a licensed physiotherapist before being shared with any patient or trainer. No plan is delivered without clinician sign-off. This product does not replace in-person assessment or licensed clinical judgment.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">How it works</h2>
          <p className="text-slate-500 mb-10">A 4-step clinical workflow from patient intake to signed plan delivery.</p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '01', icon: Users, title: 'Patient Intake', desc: 'Clinician creates a case and sends the patient a secure intake link. Patient completes a structured 6-step health questionnaire with red flag screening.' },
              { step: '02', icon: Zap, title: 'AI Draft', desc: 'Clinician reviews intake and triggers AI plan generation. The AI produces a structured rehab plan with phases, exercises, and safety rules — flagged as a draft.' },
              { step: '03', icon: PenLine, title: 'Clinician Review', desc: 'Clinician reviews, edits, and refines every section of the draft. A 6-item sign-off checklist ensures clinical accountability before approval.' },
              { step: '04', icon: Share2, title: 'Signed Delivery', desc: 'Clinician signs the plan. Secure, read-only links are generated for the patient portal and trainer view. Full audit trail maintained.' },
            ].map(({ step, icon: Icon, title, desc }) => (
              <div key={step} className="bg-white rounded-xl border border-slate-100 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-bold text-teal-600 bg-teal-50 px-2 py-1 rounded">{step}</span>
                  <div className="w-8 h-8 bg-teal-50 rounded-lg flex items-center justify-center">
                    <Icon className="w-4 h-4 text-teal-600" />
                  </div>
                </div>
                <h3 className="font-semibold text-slate-800 mb-2">{title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plan Formats */}
      <section className="py-16 max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Three plan formats</h2>
        <p className="text-slate-500 mb-10">Tailored outputs for different clinical contexts and delivery settings.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: ClipboardCheck, title: '6-Month Rehab Plan', desc: 'Comprehensive phased rehabilitation programme for complex or chronic injuries. Includes 6 phases, weekly schedule, progression criteria, and trainer notes.', tags: ['Phases 1-6', 'Phase progressions', 'Trainer-ready'] },
            { icon: FileText, title: 'Physio Rx', desc: 'A focused physiotherapy prescription for acute or sub-acute presentations. Structured therapeutic exercise programme with clinical sign-off.', tags: ['Home-based', 'Exercise list', 'Follow-up plan'] },
            { icon: Users, title: 'Gym / Trainer Plan', desc: 'A gym-ready plan for patients with trainer support. Includes exercise table with sets/reps, equipment, progressions, and trainer-specific safety instructions.', tags: ['Trainer-facing', 'Exercise table', 'Safety rules'] },
          ].map(({ icon: Icon, title, desc, tags }) => (
            <div key={title} className="border border-slate-200 rounded-xl p-6 hover:border-teal-200 transition-colors">
              <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-teal-600" />
              </div>
              <h3 className="font-semibold text-slate-800 mb-2">{title}</h3>
              <p className="text-sm text-slate-500 mb-4 leading-relaxed">{desc}</p>
              <div className="flex flex-wrap gap-2">
                {tags.map(t => (
                  <span key={t} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Clinical Accountability */}
      <section className="bg-slate-900 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-white mb-2">Built for clinical accountability</h2>
          <p className="text-slate-400 mb-10">Every feature is designed around the principle that AI assists — clinicians decide.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: 'Clinician sign-off required', desc: 'No plan is delivered to a patient without a 6-item sign-off checklist and explicit clinician approval.' },
              { icon: AlertTriangle, title: 'Red flag detection', desc: 'Intake forms screen for 5+ red flag symptoms. Flagged cases are surfaced immediately for urgent clinical review.' },
              { icon: CheckCircle2, title: 'Full audit trail', desc: 'Every action — intake submission, draft generation, edit, sign-off — is logged with timestamp, user, and version.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-slate-800 rounded-xl p-6">
                <div className="w-10 h-10 bg-teal-900 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-teal-400" />
                </div>
                <h3 className="font-semibold text-white mb-2">{title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety */}
      <section className="py-16 max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Safety and red flag handling</h2>
        <p className="text-slate-500 mb-8">The platform is designed to escalate, not suppress, clinical risk signals.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-semibold text-slate-700 mb-4">Red flags screened during intake:</h3>
            <ul className="space-y-2">
              {['Numbness or tingling in limbs', 'Sudden unexplained weakness', 'Loss of bladder or bowel control', 'Severe or progressive night pain', 'Unexplained weight loss', 'Fever or signs of systemic illness'].map(flag => (
                <li key={flag} className="flex items-center gap-2 text-sm text-slate-600">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                  {flag}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-slate-700 mb-4">What happens when a red flag is detected:</h3>
            <ol className="space-y-3">
              {[
                'Case is immediately flagged as "Red Flag Review" in the clinician dashboard',
                'AI draft generation is blocked until clinician explicitly reviews the case',
                'Red flag items are prominently displayed in the case detail view',
                'Warning notes are included in any plan generated for the flagged case',
                'Audit log records the flag detection with timestamp and details',
              ].map((step, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                  <span className="w-5 h-5 bg-red-100 text-red-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Target Users */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Built for rehabilitation professionals</h2>
          <p className="text-slate-500 mb-10">Not a consumer fitness app. A clinical workflow tool.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Physiotherapists', 'Rehab Clinics', 'Sports Rehab Professionals', 'PT Gyms with Clinical Oversight'].map(user => (
              <div key={user} className="bg-white border border-slate-100 rounded-xl p-4 text-center">
                <p className="text-sm font-medium text-slate-700">{user}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-teal-600 rounded flex items-center justify-center">
              <Activity className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm font-semibold text-slate-700">RehabPlan AI</span>
          </div>
          <p className="text-xs text-slate-400 text-center max-w-lg">
            This is a prototype. RehabPlan AI is a clinical decision-support tool and does not replace in-person assessment, diagnosis, or licensed clinical judgment. All plans must be reviewed and signed by a qualified clinician before delivery.
          </p>
          <p className="text-xs text-slate-400">© 2025 RehabPlan AI</p>
        </div>
      </footer>
    </div>
  );
}
