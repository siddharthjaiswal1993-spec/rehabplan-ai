import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import Landing from '@/pages/Landing';
import Dashboard from '@/pages/Dashboard';
import NewPatient from '@/pages/NewPatient';
import IntakeForm from '@/pages/IntakeForm';
import CaseDetail from '@/pages/CaseDetail';
import GenerateDraft from '@/pages/GenerateDraft';
import PlanEditor from '@/pages/PlanEditor';
import SignOff from '@/pages/SignOff';
import PdfPage from '@/pages/PdfPage';
import PatientPortal from '@/pages/PatientPortal';
import TrainerView from '@/pages/TrainerView';
import Settings from '@/pages/Settings';
import AuditLog from '@/pages/AuditLog';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/portal/:shareId" element={<PatientPortal />} />
        <Route path="/trainer/:shareId" element={<TrainerView />} />
        <Route path="/intake/:caseId" element={<IntakeForm />} />
        <Route element={<AppShell />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/patients/new" element={<NewPatient />} />
          <Route path="/cases/:caseId" element={<CaseDetail />} />
          <Route path="/cases/:caseId/generate" element={<GenerateDraft />} />
          <Route path="/cases/:caseId/editor" element={<PlanEditor />} />
          <Route path="/cases/:caseId/sign" element={<SignOff />} />
          <Route path="/cases/:caseId/pdf" element={<PdfPage />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/audit" element={<AuditLog />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
