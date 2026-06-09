export type PlanType = '6-Month Rehab Plan' | 'Physio Rx' | 'Gym / Trainer Plan';
export type BodyRegion = 'Shoulder' | 'Knee' | 'Ankle' | 'Back' | 'Hip' | 'Neck' | 'Elbow / Wrist' | 'Multi-joint' | 'Post-surgery';
export type CaseStatus = 'Intake sent' | 'Intake completed' | 'Draft generated' | 'Awaiting review' | 'Signed' | 'Red flag review';
export type RiskLevel = 'Low' | 'Medium' | 'High';

export interface Clinic {
  id: string;
  name: string;
  logoUrl?: string;
  address: string;
  email: string;
  phone: string;
  defaultDisclaimer: string;
}

export interface Clinician {
  id: string;
  name: string;
  email: string;
  qualification: string;
  licenseNumber: string;
  specialization: string;
  clinicId: string;
  signatureUrl?: string;
}

export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  age: number;
  gender: string;
  height?: string;
  weight?: string;
  occupation?: string;
  activityLevel?: string;
}

export interface PatientCase {
  id: string;
  patientId: string;
  clinicianId: string;
  planType: PlanType;
  bodyRegion: BodyRegion;
  status: CaseStatus;
  riskLevel: RiskLevel;
  createdAt: string;
  updatedAt: string;
  notes?: string;
  intakeShareId?: string;
}

export interface RedFlagItem {
  id: string;
  label: string;
  flagged: boolean;
}

export interface Intake {
  id: string;
  caseId: string;
  symptoms: string[];
  painScoreNow: number;
  painScoreWorst: number;
  painScoreBest: number;
  painTypes: string[];
  aggravatingMovements: string;
  relievingFactors: string;
  medicalHistory: string;
  functionalLimitations: string[];
  primaryGoal: string;
  secondaryGoals: string;
  targetTimeline: string;
  daysPerWeek: number;
  minutesPerSession: number;
  hasGymAccess: boolean;
  trainerSupport: boolean;
  redFlags: RedFlagItem[];
  submittedAt: string;
}

export interface Exercise {
  id: string;
  name: string;
  purpose: string;
  sets: string;
  reps: string;
  holdTime?: string;
  tempo?: string;
  rest: string;
  equipment: string;
  regression: string;
  progression: string;
  stopIf: string;
}

export interface PlanPhase {
  phase: number;
  name: string;
  duration: string;
  focus: string;
  exercises: Exercise[];
  progressionCriteria: string;
}

export interface RehabPlan {
  id: string;
  caseId: string;
  planType: PlanType;
  status: 'draft' | 'edited' | 'signed';
  clinicalSummary: string;
  rehabGoals: string[];
  keyRestrictions: string[];
  redFlagNotes: string[];
  phases: PlanPhase[];
  weeklySchedule: string;
  painRules: string[];
  progressionCriteria: string;
  regressionCriteria: string;
  followUpSchedule: string;
  patientInstructions: string;
  trainerNotes: string;
  disclaimer: string;
  version: string;
  signedAt?: string;
  signedBy?: string;
  patientShareId?: string;
  trainerShareId?: string;
  aiConfidence: number;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  action: string;
  caseId?: string;
  patientName?: string;
  version?: string;
  details: string;
}
