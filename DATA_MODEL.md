# Data Model — RehabPlan AI

## TypeScript Interfaces

### Clinic

```typescript
interface Clinic {
  id: string;              // Unique clinic identifier
  name: string;            // Display name of the clinic
  logoUrl?: string;        // Optional logo URL for branded PDFs
  address: string;         // Full mailing address
  email: string;           // Primary contact email
  phone: string;           // Primary contact phone number
  defaultDisclaimer: string; // Appended to all patient-facing plans
}
```

### Clinician

```typescript
interface Clinician {
  id: string;              // Unique clinician identifier
  name: string;            // Full name with title (e.g. Dr. Priya Sharma)
  email: string;           // Login and contact email
  qualification: string;   // Primary qualification (e.g. MPT, BPT)
  licenseNumber: string;   // Professional registration number
  specialization: string;  // Clinical specialization area
  clinicId: string;        // Foreign key to Clinic
  signatureUrl?: string;   // Optional uploaded signature image for PDF
}
```

### Patient

```typescript
interface Patient {
  id: string;              // Unique patient identifier
  name: string;            // Full name
  email: string;           // Contact email (used for portal delivery)
  phone: string;           // Contact phone number
  age: number;             // Age in years
  gender: string;          // Gender identity (free text)
  height?: string;         // Optional height (string allows "178 cm")
  weight?: string;         // Optional weight (string allows "76 kg")
  occupation?: string;     // Job title or work type (affects activity demands)
  activityLevel?: string;  // Self-reported activity level
}
```

### PatientCase

```typescript
interface PatientCase {
  id: string;              // Unique case identifier
  patientId: string;       // Foreign key to Patient
  clinicianId: string;     // Foreign key to Clinician
  planType: PlanType;      // '6-Month Rehab Plan' | 'Physio Rx' | 'Gym / Trainer Plan'
  bodyRegion: BodyRegion;  // Primary anatomical region
  status: CaseStatus;      // Current workflow status
  riskLevel: RiskLevel;    // 'Low' | 'Medium' | 'High'
  createdAt: string;       // ISO 8601 timestamp
  updatedAt: string;       // ISO 8601 timestamp
  notes?: string;          // Clinician-entered case notes
  intakeShareId?: string;  // Token for patient intake URL
}
```

**Status transitions:**
`Intake sent` → `Intake completed` → `Draft generated` → `Awaiting review` → `Signed`  
OR: Any status → `Red flag review` (when red flags are detected)

### RedFlagItem

```typescript
interface RedFlagItem {
  id: string;      // Unique flag identifier
  label: string;   // Human-readable flag description
  flagged: boolean; // Whether patient checked this item
}
```

### Intake

```typescript
interface Intake {
  id: string;                   // Unique intake identifier
  caseId: string;               // Foreign key to PatientCase
  symptoms: string[];           // Selected symptom tags
  painScoreNow: number;         // Current pain score 0-10
  painScoreWorst: number;       // Worst pain score 0-10
  painScoreBest: number;        // Best pain score 0-10
  painTypes: string[];          // Selected pain quality tags
  aggravatingMovements: string; // Free text: what makes it worse
  relievingFactors: string;     // Free text: what makes it better
  medicalHistory: string;       // Free text: relevant medical background
  functionalLimitations: string[]; // Selected limitation tags
  primaryGoal: string;          // Free text: main rehab goal
  secondaryGoals: string;       // Free text: supporting goals
  targetTimeline: string;       // Selected timeline string
  daysPerWeek: number;          // Training frequency (2-6)
  minutesPerSession: number;    // Session duration (20-90)
  hasGymAccess: boolean;        // Whether patient has gym access
  trainerSupport: boolean;      // Whether patient has a trainer
  redFlags: RedFlagItem[];      // Array of all red flag screening results
  submittedAt: string;          // ISO 8601 timestamp
}
```

### Exercise

```typescript
interface Exercise {
  id: string;          // Unique exercise identifier
  name: string;        // Exercise name
  purpose: string;     // Clinical rationale
  sets: string;        // Prescription (string allows "3" or "2-3")
  reps: string;        // Prescription (string allows "10-12" or "30s hold")
  holdTime?: string;   // Optional isometric hold duration
  tempo?: string;      // Optional movement tempo (e.g. "3-1-2")
  rest: string;        // Rest period between sets
  equipment: string;   // Required equipment
  regression: string;  // Easier modification
  progression: string; // Harder advancement
  stopIf: string;      // Stop criterion for this exercise
}
```

### PlanPhase

```typescript
interface PlanPhase {
  phase: number;               // Phase number (1, 2, 3...)
  name: string;                // Phase name
  duration: string;            // Duration string (e.g. "Weeks 1-4")
  focus: string;               // Phase clinical focus summary
  exercises: Exercise[];       // Exercises for this phase
  progressionCriteria: string; // Criteria to advance to next phase
}
```

### RehabPlan

```typescript
interface RehabPlan {
  id: string;                   // Unique plan identifier
  caseId: string;               // Foreign key to PatientCase
  planType: PlanType;           // Must match PatientCase.planType
  status: 'draft' | 'edited' | 'signed'; // Plan lifecycle status
  clinicalSummary: string;      // AI-generated, clinician-editable summary
  rehabGoals: string[];         // List of rehabilitation goals
  keyRestrictions: string[];    // Absolute contraindications
  redFlagNotes: string[];       // Notes from intake red flag screening
  phases: PlanPhase[];          // Ordered array of treatment phases
  weeklySchedule: string;       // Formatted weekly training schedule
  painRules: string[];          // Stop/modify criteria for patient
  progressionCriteria: string;  // Overall plan progression description
  regressionCriteria: string;   // Conditions requiring step-back
  followUpSchedule: string;     // Clinician review timeline
  patientInstructions: string;  // Plain-language guidance for patient
  trainerNotes: string;         // Trainer-facing clinical notes
  disclaimer: string;           // Legal/clinical disclaimer text
  version: string;              // Version string (e.g. "v1.0", "v1.0-draft")
  signedAt?: string;            // ISO 8601 sign timestamp (undefined if unsigned)
  signedBy?: string;            // Clinician name + credentials string
  patientShareId?: string;      // Token for patient portal URL
  trainerShareId?: string;      // Token for trainer view URL
  aiConfidence: number;         // AI confidence percentage (0-100)
}
```

### AuditLog

```typescript
interface AuditLog {
  id: string;           // Unique log entry identifier
  timestamp: string;    // ISO 8601 event timestamp
  userId: string;       // Clinician ID or 'system'
  userName: string;     // Display name
  action: string;       // Event type label
  caseId?: string;      // Optional case reference
  patientName?: string; // Optional patient name for display
  version?: string;     // Optional plan version at time of event
  details: string;      // Human-readable event description
}
```

---

## Entity Relationships

```
Clinic (1) ──── (N) Clinician
Clinician (1) ──── (N) PatientCase
Patient (1) ──── (N) PatientCase
PatientCase (1) ──── (1) Intake
PatientCase (1) ──── (0..1) RehabPlan
RehabPlan (1) ──── (N) PlanPhase
PlanPhase (1) ──── (N) Exercise
Intake (1) ──── (N) RedFlagItem
PatientCase/RehabPlan ──── (N) AuditLog
```

---

## Future Supabase Schema (DDL)

```sql
-- Clinics
CREATE TABLE clinics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  address TEXT,
  email TEXT,
  phone TEXT,
  default_disclaimer TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Clinicians
CREATE TABLE clinicians (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_id UUID REFERENCES clinics(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  qualification TEXT,
  license_number TEXT,
  specialization TEXT,
  signature_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Patients
CREATE TABLE patients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_id UUID REFERENCES clinics(id),
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  age INTEGER,
  gender TEXT,
  height TEXT,
  weight TEXT,
  occupation TEXT,
  activity_level TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Patient Cases
CREATE TABLE patient_cases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id UUID REFERENCES patients(id),
  clinician_id UUID REFERENCES clinicians(id),
  plan_type TEXT CHECK (plan_type IN ('6-Month Rehab Plan', 'Physio Rx', 'Gym / Trainer Plan')),
  body_region TEXT,
  status TEXT DEFAULT 'Intake sent',
  risk_level TEXT DEFAULT 'Low',
  notes TEXT,
  intake_share_id TEXT UNIQUE DEFAULT gen_random_uuid()::TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Intakes
CREATE TABLE intakes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id UUID REFERENCES patient_cases(id) ON DELETE CASCADE,
  symptoms JSONB,
  pain_score_now INTEGER,
  pain_score_worst INTEGER,
  pain_score_best INTEGER,
  pain_types JSONB,
  aggravating_movements TEXT,
  relieving_factors TEXT,
  medical_history TEXT,
  functional_limitations JSONB,
  primary_goal TEXT,
  secondary_goals TEXT,
  target_timeline TEXT,
  days_per_week INTEGER,
  minutes_per_session INTEGER,
  has_gym_access BOOLEAN DEFAULT FALSE,
  trainer_support BOOLEAN DEFAULT FALSE,
  red_flags JSONB,
  submitted_at TIMESTAMPTZ DEFAULT NOW()
);

-- Rehab Plans
CREATE TABLE rehab_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id UUID REFERENCES patient_cases(id),
  plan_type TEXT,
  status TEXT DEFAULT 'draft',
  clinical_summary TEXT,
  rehab_goals JSONB,
  key_restrictions JSONB,
  red_flag_notes JSONB,
  phases JSONB,
  weekly_schedule TEXT,
  pain_rules JSONB,
  progression_criteria TEXT,
  regression_criteria TEXT,
  follow_up_schedule TEXT,
  patient_instructions TEXT,
  trainer_notes TEXT,
  disclaimer TEXT,
  version TEXT DEFAULT 'v1.0-draft',
  ai_confidence INTEGER,
  signed_at TIMESTAMPTZ,
  signed_by TEXT,
  patient_share_id TEXT UNIQUE DEFAULT gen_random_uuid()::TEXT,
  trainer_share_id TEXT UNIQUE DEFAULT gen_random_uuid()::TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Audit Logs
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  timestamp TIMESTAMPTZ DEFAULT NOW(),
  user_id TEXT NOT NULL,
  user_name TEXT NOT NULL,
  action TEXT NOT NULL,
  case_id UUID REFERENCES patient_cases(id),
  patient_name TEXT,
  version TEXT,
  details TEXT NOT NULL
);

-- Row-level security: clinicians can only see their own clinic's data
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE patient_cases ENABLE ROW LEVEL SECURITY;
ALTER TABLE intakes ENABLE ROW LEVEL SECURITY;
ALTER TABLE rehab_plans ENABLE ROW LEVEL SECURITY;
```
