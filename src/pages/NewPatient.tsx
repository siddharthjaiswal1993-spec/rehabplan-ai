import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Copy, CheckCircle2, ArrowLeft, User, Mail, Phone, Calendar, Briefcase, Activity } from 'lucide-react';

type PlanType = '6-Month Rehab Plan' | 'Physio Rx' | 'Gym / Trainer Plan';
type BodyRegion = 'Shoulder' | 'Knee' | 'Ankle' | 'Back' | 'Hip' | 'Neck' | 'Elbow / Wrist' | 'Multi-joint' | 'Post-surgery';

interface FormState {
  name: string;
  email: string;
  phone: string;
  age: string;
  gender: string;
  height: string;
  weight: string;
  occupation: string;
  activityLevel: string;
  planType: PlanType | '';
  bodyRegion: BodyRegion | '';
  clinicianNotes: string;
}

export default function NewPatient() {
  const [form, setForm] = useState<FormState>({
    name: '', email: '', phone: '', age: '', gender: '',
    height: '', weight: '', occupation: '', activityLevel: '',
    planType: '', bodyRegion: '', clinicianNotes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const newCaseId = 'case-6';
  const intakeLink = `${window.location.origin}/intake/${newCaseId}`;

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(intakeLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (submitted) {
    return (
      <div className="p-8 max-w-2xl mx-auto">
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
          <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-teal-600" />
          </div>
          <h2 className="text-xl font-bold text-slate-800 mb-2">Patient Created</h2>
          <p className="text-slate-500 mb-6">
            A new case has been created for <strong>{form.name}</strong>. Send the patient the intake link below to complete their health questionnaire.
          </p>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-4">
            <p className="text-xs text-slate-500 mb-2 font-medium">Patient Intake Link</p>
            <div className="flex items-center gap-2">
              <code className="text-sm text-slate-700 flex-1 text-left break-all">{intakeLink}</code>
              <button
                onClick={handleCopy}
                className="flex-shrink-0 inline-flex items-center gap-1.5 text-xs font-medium text-teal-700 bg-teal-50 px-3 py-1.5 rounded-lg hover:bg-teal-100 transition-colors"
              >
                {copied ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-100 rounded-lg p-3 mb-6 text-left">
            <p className="text-xs text-amber-700">
              The patient will complete a 6-step intake questionnaire including symptom details, medical history, functional limitations, goals, and equipment availability. Red flag screening is included.
            </p>
          </div>

          <div className="flex items-center gap-3 justify-center">
            <Link to="/dashboard" className="text-sm text-slate-600 hover:text-slate-800 px-4 py-2 border border-slate-200 rounded-lg">
              Back to Dashboard
            </Link>
            <Link to={`/intake/${newCaseId}`} className="text-sm font-medium text-white bg-teal-600 px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors">
              Preview Intake Form
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <div className="mb-6">
        <Link to="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 mb-4">
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>
        <h1 className="text-2xl font-bold text-slate-900">New Patient</h1>
        <p className="text-slate-500 text-sm mt-1">Create a case and generate a patient intake link.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Patient Details */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-5">
            <User className="w-4 h-4 text-teal-600" />
            <h2 className="font-semibold text-slate-800">Patient Details</h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name *</label>
              <input name="name" value={form.name} onChange={handleChange} required placeholder="Patient full name"
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                <Mail className="w-3.5 h-3.5 inline mr-1" />Email *
              </label>
              <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="patient@email.com"
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                <Phone className="w-3.5 h-3.5 inline mr-1" />Phone *
              </label>
              <input name="phone" value={form.phone} onChange={handleChange} required placeholder="+91 98765 43210"
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                <Calendar className="w-3.5 h-3.5 inline mr-1" />Age *
              </label>
              <input name="age" type="number" value={form.age} onChange={handleChange} required placeholder="32" min="1" max="120"
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Gender *</label>
              <select name="gender" value={form.gender} onChange={handleChange} required
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option value="">Select gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Non-binary</option>
                <option>Prefer not to say</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Height</label>
              <input name="height" value={form.height} onChange={handleChange} placeholder="e.g. 175 cm"
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Weight</label>
              <input name="weight" value={form.weight} onChange={handleChange} placeholder="e.g. 72 kg"
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                <Briefcase className="w-3.5 h-3.5 inline mr-1" />Occupation
              </label>
              <input name="occupation" value={form.occupation} onChange={handleChange} placeholder="e.g. Office worker"
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                <Activity className="w-3.5 h-3.5 inline mr-1" />Activity Level
              </label>
              <select name="activityLevel" value={form.activityLevel} onChange={handleChange}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option value="">Select activity level</option>
                <option>Sedentary</option>
                <option>Lightly active</option>
                <option>Moderately active</option>
                <option>Very active</option>
                <option>Elite / Athlete</option>
              </select>
            </div>
          </div>
        </div>

        {/* Clinical Details */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="font-semibold text-slate-800 mb-5">Clinical Details</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Plan Type *</label>
              <select name="planType" value={form.planType} onChange={handleChange} required
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option value="">Select plan type</option>
                <option>6-Month Rehab Plan</option>
                <option>Physio Rx</option>
                <option>Gym / Trainer Plan</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Body Region *</label>
              <select name="bodyRegion" value={form.bodyRegion} onChange={handleChange} required
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option value="">Select body region</option>
                <option>Shoulder</option>
                <option>Knee</option>
                <option>Ankle</option>
                <option>Back</option>
                <option>Hip</option>
                <option>Neck</option>
                <option>Elbow / Wrist</option>
                <option>Multi-joint</option>
                <option>Post-surgery</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Clinician Notes</label>
              <textarea name="clinicianNotes" value={form.clinicianNotes} onChange={handleChange}
                placeholder="Initial clinical observations, referral notes, or context for the intake form..."
                rows={3}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none" />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button type="submit" className="bg-teal-600 text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-teal-700 transition-colors">
            Create Patient & Generate Intake Link
          </button>
          <Link to="/dashboard" className="text-sm text-slate-500 hover:text-slate-700 px-4 py-2.5">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
