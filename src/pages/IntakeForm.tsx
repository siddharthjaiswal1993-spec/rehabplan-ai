import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, ChevronRight, ChevronLeft, Activity } from 'lucide-react';

const STEPS = ['Basic Info', 'Injury Details', 'Medical History', 'Functional Limitations', 'Goals', 'Equipment & Availability'];

const SYMPTOM_OPTIONS = ['Pain', 'Swelling', 'Stiffness', 'Instability', 'Clicking / Cracking', 'Numbness or tingling', 'Weakness', 'Limited movement', 'Morning stiffness', 'Night pain'];
const PAIN_TYPES = ['Aching', 'Sharp', 'Burning', 'Stabbing', 'Dull', 'Radiating', 'Instability', 'Clicking', 'Stiffness'];
const LIMITATION_OPTIONS = ['Walking', 'Stairs', 'Sitting', 'Standing', 'Bending', 'Lifting', 'Running', 'Overhead movement', 'Squatting', 'Work limitations', 'Sleep', 'Sports / Exercise', 'Daily activities'];
const RED_FLAGS = [
  'Numbness or tingling in arms or legs',
  'Sudden unexplained weakness',
  'Loss of bladder or bowel control',
  'Severe or worsening night pain',
  'Unexplained weight loss',
  'Fever or chills',
];

interface FormData {
  // Step 1
  name: string; age: string; gender: string; occupation: string; activityLevel: string;
  // Step 2
  symptoms: string[]; painScoreNow: number; painScoreWorst: number; painScoreBest: number;
  painTypes: string[]; aggravating: string; relieving: string;
  // Step 3
  medicalHistory: string; surgeries: string; medications: string;
  // Step 4
  limitations: string[];
  // Step 5
  primaryGoal: string; secondaryGoals: string; timeline: string;
  // Step 6
  daysPerWeek: number; minutesPerSession: number; hasGym: boolean; trainerSupport: boolean;
  redFlags: boolean[];
}

export default function IntakeForm() {
  const { caseId } = useParams<{ caseId: string }>();
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormData>({
    name: '', age: '', gender: '', occupation: '', activityLevel: '',
    symptoms: [], painScoreNow: 3, painScoreWorst: 6, painScoreBest: 1,
    painTypes: [], aggravating: '', relieving: '',
    medicalHistory: '', surgeries: '', medications: '',
    limitations: [],
    primaryGoal: '', secondaryGoals: '', timeline: '',
    daysPerWeek: 3, minutesPerSession: 30, hasGym: false, trainerSupport: false,
    redFlags: RED_FLAGS.map(() => false),
  });

  const flaggedCount = form.redFlags.filter(Boolean).length;

  function toggleMulti(field: 'symptoms' | 'painTypes' | 'limitations', val: string) {
    setForm(prev => ({
      ...prev,
      [field]: prev[field].includes(val) ? prev[field].filter(v => v !== val) : [...prev[field], val],
    }));
  }

  function toggleRedFlag(i: number) {
    setForm(prev => {
      const updated = [...prev.redFlags];
      updated[i] = !updated[i];
      return { ...prev, redFlags: updated };
    });
  }

  function next() { if (step < STEPS.length - 1) setStep(s => s + 1); }
  function back() { if (step > 0) setStep(s => s - 1); }

  if (submitted) {
    const hasFlagged = form.redFlags.some(Boolean);
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="max-w-lg w-full bg-white rounded-2xl border border-slate-200 p-8 text-center">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${hasFlagged ? 'bg-amber-50' : 'bg-teal-50'}`}>
            {hasFlagged ? <AlertTriangle className="w-8 h-8 text-amber-600" /> : <CheckCircle2 className="w-8 h-8 text-teal-600" />}
          </div>
          <h2 className="text-xl font-bold text-slate-800 mb-3">Intake Submitted</h2>
          {hasFlagged ? (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4 text-left">
              <p className="text-sm font-medium text-amber-800 mb-1">Important: Some symptoms you reported require urgent review.</p>
              <p className="text-sm text-amber-700">Your clinician has been notified and will contact you shortly. Please do not wait for your plan — seek medical attention if you are in significant pain or have worsening symptoms.</p>
            </div>
          ) : null}
          <p className="text-slate-500 text-sm leading-relaxed">
            Your intake has been submitted. Your clinician will review your information and share a signed plan after clinical review. You will receive it by email or via your patient portal link.
          </p>
          <p className="text-xs text-slate-400 mt-4">Case reference: #{caseId}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-teal-600 rounded-lg flex items-center justify-center">
              <Activity className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-sm font-semibold text-slate-800">RehabPlan AI — Patient Intake</span>
          </div>
          <span className="text-xs text-slate-400">Step {step + 1} of {STEPS.length}</span>
        </div>
      </div>

      {/* Progress */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-2xl mx-auto px-6 py-3">
          <div className="flex items-center gap-2 mb-2">
            {STEPS.map((s, i) => (
              <div key={s} className={`h-1.5 flex-1 rounded-full transition-colors ${i <= step ? 'bg-teal-500' : 'bg-slate-200'}`} />
            ))}
          </div>
          <p className="text-xs text-slate-500 font-medium">{STEPS[step]}</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-8">
        {/* Step 0: Basic Info */}
        {step === 0 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-xl font-bold text-slate-800 mb-1">Basic Information</h2>
              <p className="text-slate-500 text-sm">This helps your clinician understand your background and lifestyle.</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Your Full Name</label>
                <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" placeholder="Full name" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Age</label>
                  <input value={form.age} onChange={e => setForm(p => ({ ...p, age: e.target.value }))} type="number"
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" placeholder="32" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Gender</label>
                  <select value={form.gender} onChange={e => setForm(p => ({ ...p, gender: e.target.value }))}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm">
                    <option value="">Select</option>
                    <option>Male</option><option>Female</option><option>Non-binary</option><option>Prefer not to say</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Occupation</label>
                <input value={form.occupation} onChange={e => setForm(p => ({ ...p, occupation: e.target.value }))}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" placeholder="e.g. Office worker, teacher, athlete" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">How active are you normally?</label>
                <select value={form.activityLevel} onChange={e => setForm(p => ({ ...p, activityLevel: e.target.value }))}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm">
                  <option value="">Select</option>
                  <option>Sedentary — mostly sitting, little exercise</option>
                  <option>Lightly active — light exercise 1-3 days/week</option>
                  <option>Moderately active — exercise 3-5 days/week</option>
                  <option>Very active — hard exercise 5+ days/week</option>
                  <option>Elite / Athlete — daily intense training</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 1: Injury Details */}
        {step === 1 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-xl font-bold text-slate-800 mb-1">Injury & Symptom Details</h2>
              <p className="text-slate-500 text-sm">Tell us about your current symptoms and how they affect you.</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">What symptoms are you experiencing? (select all that apply)</label>
                <div className="flex flex-wrap gap-2">
                  {SYMPTOM_OPTIONS.map(s => (
                    <button key={s} type="button" onClick={() => toggleMulti('symptoms', s)}
                      className={`px-3 py-1.5 rounded-lg text-sm border transition-colors ${form.symptoms.includes(s) ? 'bg-teal-50 border-teal-400 text-teal-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Current pain score (right now): <strong>{form.painScoreNow}/10</strong></label>
                <input type="range" min="0" max="10" value={form.painScoreNow} onChange={e => setForm(p => ({ ...p, painScoreNow: +e.target.value }))}
                  className="w-full" />
                <div className="flex justify-between text-xs text-slate-400 mt-1"><span>0 — No pain</span><span>10 — Worst imaginable</span></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Worst pain: <strong>{form.painScoreWorst}/10</strong></label>
                  <input type="range" min="0" max="10" value={form.painScoreWorst} onChange={e => setForm(p => ({ ...p, painScoreWorst: +e.target.value }))} className="w-full" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Best pain: <strong>{form.painScoreBest}/10</strong></label>
                  <input type="range" min="0" max="10" value={form.painScoreBest} onChange={e => setForm(p => ({ ...p, painScoreBest: +e.target.value }))} className="w-full" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Type of pain</label>
                <div className="flex flex-wrap gap-2">
                  {PAIN_TYPES.map(t => (
                    <button key={t} type="button" onClick={() => toggleMulti('painTypes', t)}
                      className={`px-3 py-1.5 rounded-lg text-sm border transition-colors ${form.painTypes.includes(t) ? 'bg-teal-50 border-teal-400 text-teal-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">What makes it worse?</label>
                <textarea value={form.aggravating} onChange={e => setForm(p => ({ ...p, aggravating: e.target.value }))} rows={2}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm resize-none" placeholder="e.g. Lifting, sitting for long periods, overhead movement" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">What makes it better?</label>
                <textarea value={form.relieving} onChange={e => setForm(p => ({ ...p, relieving: e.target.value }))} rows={2}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm resize-none" placeholder="e.g. Rest, heat, gentle movement" />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Medical History */}
        {step === 2 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-xl font-bold text-slate-800 mb-1">Medical History</h2>
              <p className="text-slate-500 text-sm">Help your clinician understand your health background.</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Relevant medical history</label>
                <textarea value={form.medicalHistory} onChange={e => setForm(p => ({ ...p, medicalHistory: e.target.value }))} rows={3}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm resize-none"
                  placeholder="e.g. Previous injuries, chronic conditions, arthritis, diabetes, heart conditions..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Previous surgeries related to this area</label>
                <textarea value={form.surgeries} onChange={e => setForm(p => ({ ...p, surgeries: e.target.value }))} rows={2}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm resize-none"
                  placeholder="e.g. ACL reconstruction (2023), rotator cuff repair (2021), or None" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Current medications (relevant to musculoskeletal health)</label>
                <textarea value={form.medications} onChange={e => setForm(p => ({ ...p, medications: e.target.value }))} rows={2}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm resize-none"
                  placeholder="e.g. Anti-inflammatories, steroids, blood thinners, or None" />
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Functional Limitations */}
        {step === 3 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-xl font-bold text-slate-800 mb-1">Functional Limitations</h2>
              <p className="text-slate-500 text-sm">What activities or movements are affected by your condition?</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <label className="block text-sm font-medium text-slate-700 mb-3">Select all that apply</label>
              <div className="flex flex-wrap gap-2">
                {LIMITATION_OPTIONS.map(l => (
                  <button key={l} type="button" onClick={() => toggleMulti('limitations', l)}
                    className={`px-3 py-2 rounded-lg text-sm border transition-colors ${form.limitations.includes(l) ? 'bg-teal-50 border-teal-400 text-teal-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
                    {l}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Goals */}
        {step === 4 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-xl font-bold text-slate-800 mb-1">Your Rehabilitation Goals</h2>
              <p className="text-slate-500 text-sm">Setting clear goals helps your clinician design the right plan for you.</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">What is your main goal from this rehab programme? *</label>
                <textarea value={form.primaryGoal} onChange={e => setForm(p => ({ ...p, primaryGoal: e.target.value }))} rows={2}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm resize-none"
                  placeholder="e.g. Return to running without pain, get back to gym training, return to work full-time" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Any secondary goals?</label>
                <textarea value={form.secondaryGoals} onChange={e => setForm(p => ({ ...p, secondaryGoals: e.target.value }))} rows={2}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm resize-none"
                  placeholder="e.g. Improve overall strength, reduce pain medication, better sleep" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Ideal timeline to achieve your goal</label>
                <select value={form.timeline} onChange={e => setForm(p => ({ ...p, timeline: e.target.value }))}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm">
                  <option value="">Select timeline</option>
                  <option>4-6 weeks</option><option>2-3 months</option><option>3-6 months</option><option>6-12 months</option><option>Ongoing</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 5: Equipment & Red Flags */}
        {step === 5 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-xl font-bold text-slate-800 mb-1">Equipment & Availability</h2>
              <p className="text-slate-500 text-sm">This helps us design a plan that fits your schedule and resources.</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Sessions per week</label>
                  <select value={form.daysPerWeek} onChange={e => setForm(p => ({ ...p, daysPerWeek: +e.target.value }))}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm">
                    {[2,3,4,5,6].map(n => <option key={n} value={n}>{n} days/week</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Minutes per session</label>
                  <select value={form.minutesPerSession} onChange={e => setForm(p => ({ ...p, minutesPerSession: +e.target.value }))}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm">
                    {[20,30,45,60,90].map(n => <option key={n} value={n}>{n} minutes</option>)}
                  </select>
                </div>
              </div>
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" checked={form.hasGym} onChange={e => setForm(p => ({ ...p, hasGym: e.target.checked }))}
                    className="w-4 h-4 rounded border-slate-300 text-teal-600" />
                  <span className="text-sm text-slate-700">I have access to a gym</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" checked={form.trainerSupport} onChange={e => setForm(p => ({ ...p, trainerSupport: e.target.checked }))}
                    className="w-4 h-4 rounded border-slate-300 text-teal-600" />
                  <span className="text-sm text-slate-700">I have a personal trainer or gym coach</span>
                </label>
              </div>
            </div>

            {/* Red Flag Screening */}
            <div className="bg-white rounded-xl border border-amber-200 p-6">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <h3 className="font-semibold text-slate-800">Important Health Screening</h3>
              </div>
              <p className="text-sm text-slate-500 mb-4">
                Please answer honestly. These questions help your clinician identify any symptoms that need urgent medical review.
              </p>
              <p className="text-sm font-medium text-slate-700 mb-3">Are you currently experiencing any of the following?</p>
              <div className="space-y-3">
                {RED_FLAGS.map((flag, i) => (
                  <label key={i} className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" checked={form.redFlags[i]} onChange={() => toggleRedFlag(i)}
                      className="w-4 h-4 rounded border-slate-300 text-red-600" />
                    <span className="text-sm text-slate-700">{flag}</span>
                  </label>
                ))}
              </div>
              {flaggedCount > 0 && (
                <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-3">
                  <p className="text-sm text-red-700 font-medium">
                    You have flagged {flaggedCount} symptom{flaggedCount > 1 ? 's' : ''} that require urgent clinical review.
                  </p>
                  <p className="text-xs text-red-600 mt-1">
                    Your clinician will be notified immediately. Please contact your clinic or seek emergency care if symptoms are severe.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          <button type="button" onClick={back} disabled={step === 0}
            className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-800 disabled:opacity-40 disabled:cursor-not-allowed px-4 py-2 border border-slate-200 rounded-lg">
            <ChevronLeft className="w-4 h-4" />
            Back
          </button>

          {step < STEPS.length - 1 ? (
            <button type="button" onClick={next}
              className="inline-flex items-center gap-2 bg-teal-600 text-white text-sm font-medium px-6 py-2 rounded-lg hover:bg-teal-700 transition-colors">
              Continue
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button type="button" onClick={() => setSubmitted(true)}
              className="inline-flex items-center gap-2 bg-teal-600 text-white text-sm font-medium px-6 py-2 rounded-lg hover:bg-teal-700 transition-colors">
              Submit Intake
              <CheckCircle2 className="w-4 h-4" />
            </button>
          )}
        </div>

        <p className="text-xs text-slate-400 text-center mt-4">
          Your information is private and will only be shared with your treating clinician at {' '}
          <span className="font-medium">MotionCare Rehab Clinic</span>.
        </p>
      </div>
    </div>
  );
}
