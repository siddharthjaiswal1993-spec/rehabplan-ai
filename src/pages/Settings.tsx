import { useState } from 'react';
import { CheckCircle2, Building2, User, FileText, Shield } from 'lucide-react';
import { mockClinic, mockClinician } from '@/services/mockData';

export default function Settings() {
  const [saved, setSaved] = useState(false);
  const [clinic, setClinic] = useState({ ...mockClinic });
  const [clinician, setClinician] = useState({ ...mockClinician });

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-500 text-sm mt-1">Manage clinic profile, clinician details, and plan defaults.</p>
      </div>

      <div className="space-y-6">
        {/* Clinic Profile */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-5">
            <Building2 className="w-4 h-4 text-teal-600" />
            <h2 className="font-semibold text-slate-800">Clinic Profile</h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Clinic Name</label>
              <input value={clinic.name} onChange={e => setClinic(p => ({ ...p, name: e.target.value }))}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Address</label>
              <input value={clinic.address} onChange={e => setClinic(p => ({ ...p, address: e.target.value }))}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
              <input value={clinic.email} onChange={e => setClinic(p => ({ ...p, email: e.target.value }))}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone</label>
              <input value={clinic.phone} onChange={e => setClinic(p => ({ ...p, phone: e.target.value }))}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>
          </div>
        </div>

        {/* Clinician Profile */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-5">
            <User className="w-4 h-4 text-teal-600" />
            <h2 className="font-semibold text-slate-800">Clinician Profile</h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name</label>
              <input value={clinician.name} onChange={e => setClinician(p => ({ ...p, name: e.target.value }))}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
              <input value={clinician.email} onChange={e => setClinician(p => ({ ...p, email: e.target.value }))}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Qualification</label>
              <input value={clinician.qualification} onChange={e => setClinician(p => ({ ...p, qualification: e.target.value }))}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">License Number</label>
              <input value={clinician.licenseNumber} onChange={e => setClinician(p => ({ ...p, licenseNumber: e.target.value }))}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Specialization</label>
              <input value={clinician.specialization} onChange={e => setClinician(p => ({ ...p, specialization: e.target.value }))}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>
          </div>
        </div>

        {/* Plan Templates */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-4 h-4 text-teal-600" />
            <h2 className="font-semibold text-slate-800">Plan Templates</h2>
          </div>
          <div className="space-y-3">
            {['6-Month Rehab Plan', 'Physio Rx', 'Gym / Trainer Plan'].map(template => (
              <div key={template} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                <span className="text-sm text-slate-700 font-medium">{template}</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-teal-600 bg-teal-50 border border-teal-100 px-2 py-0.5 rounded">Active</span>
                  <button className="text-xs text-slate-500 hover:text-slate-700 border border-slate-200 px-2 py-1 rounded">Edit</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Default Disclaimer */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-4 h-4 text-teal-600" />
            <h2 className="font-semibold text-slate-800">Default Plan Disclaimer</h2>
          </div>
          <textarea
            value={clinic.defaultDisclaimer}
            onChange={e => setClinic(p => ({ ...p, defaultDisclaimer: e.target.value }))}
            rows={4}
            className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
          />
          <p className="text-xs text-slate-400 mt-2">This disclaimer is appended to every plan before delivery.</p>
        </div>

        {/* Save */}
        <div className="flex items-center gap-3">
          <button onClick={handleSave}
            className="inline-flex items-center gap-2 bg-teal-600 text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-teal-700 transition-colors">
            {saved ? <CheckCircle2 className="w-4 h-4" /> : null}
            {saved ? 'Saved!' : 'Save Changes'}
          </button>
          <p className="text-xs text-slate-400">(Mock: changes are not persisted)</p>
        </div>
      </div>
    </div>
  );
}
