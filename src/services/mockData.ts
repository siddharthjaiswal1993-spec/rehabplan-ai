import type { Clinic, Clinician, Patient, PatientCase, Intake, RehabPlan, AuditLog } from '@/types';

export const mockClinic: Clinic = {
  id: 'clinic-1',
  name: 'MotionCare Rehab Clinic',
  address: '12 MG Road, Indiranagar, Bangalore 560038',
  email: 'admin@motioncare.in',
  phone: '+91 80 4112 3344',
  defaultDisclaimer: 'This rehab plan is a clinical decision-support document. It does not replace in-person assessment, diagnosis, or licensed clinical judgment. All plans are reviewed and signed by a licensed physiotherapist before delivery to the patient.',
};

export const mockClinician: Clinician = {
  id: 'clin-1',
  name: 'Dr. Priya Sharma',
  email: 'priya.sharma@motioncare.in',
  qualification: 'MPT, Sports Rehabilitation',
  licenseNumber: 'PT-IN-10245',
  specialization: 'Sports Rehab & Musculoskeletal Physiotherapy',
  clinicId: 'clinic-1',
};

export const mockPatients: Patient[] = [
  { id: 'pat-1', name: 'Siddharth Jaiswal', email: 'siddharth@email.com', phone: '+91 98765 43210', age: 32, gender: 'Male', height: '178 cm', weight: '76 kg', occupation: 'Product Manager', activityLevel: 'Moderately active' },
  { id: 'pat-2', name: 'Anita Desai', email: 'anita.desai@email.com', phone: '+91 87654 32109', age: 41, gender: 'Female', height: '162 cm', weight: '64 kg', occupation: 'Software Engineer', activityLevel: 'Lightly active' },
  { id: 'pat-3', name: 'Vikram Singh', email: 'vikram.singh@email.com', phone: '+91 76543 21098', age: 28, gender: 'Male', height: '182 cm', weight: '84 kg', occupation: 'Athlete / Personal Trainer', activityLevel: 'Very active' },
  { id: 'pat-4', name: 'Rohan Mehta', email: 'rohan.mehta@email.com', phone: '+91 65432 10987', age: 36, gender: 'Male', height: '175 cm', weight: '79 kg', occupation: 'Business Analyst', activityLevel: 'Lightly active' },
  { id: 'pat-5', name: 'Meera Iyer', email: 'meera.iyer@email.com', phone: '+91 54321 09876', age: 52, gender: 'Female', height: '158 cm', weight: '59 kg', occupation: 'Teacher', activityLevel: 'Sedentary' },
];

export const mockCases: PatientCase[] = [
  { id: 'case-1', patientId: 'pat-1', clinicianId: 'clin-1', planType: '6-Month Rehab Plan', bodyRegion: 'Shoulder', status: 'Intake completed', riskLevel: 'Medium', createdAt: '2025-06-01T09:00:00Z', updatedAt: '2025-06-03T14:30:00Z', notes: 'Right shoulder instability with concomitant knee and ankle concerns. Keen to return to gym training.', intakeShareId: 'intake-sid-001' },
  { id: 'case-2', patientId: 'pat-2', clinicianId: 'clin-1', planType: 'Physio Rx', bodyRegion: 'Back', status: 'Awaiting review', riskLevel: 'Low', createdAt: '2025-06-02T10:00:00Z', updatedAt: '2025-06-04T11:15:00Z', notes: 'Chronic lower back pain. Office worker. No red flags. Previous physio 2 years ago.', intakeShareId: 'intake-anita-002' },
  { id: 'case-3', patientId: 'pat-3', clinicianId: 'clin-1', planType: 'Gym / Trainer Plan', bodyRegion: 'Knee', status: 'Signed', riskLevel: 'Low', createdAt: '2025-05-20T08:00:00Z', updatedAt: '2025-05-28T16:45:00Z', notes: 'Post-ACL reconstruction. 6 months post-op. Cleared for gym-based rehab.', intakeShareId: 'intake-vikram-003' },
  { id: 'case-4', patientId: 'pat-4', clinicianId: 'clin-1', planType: '6-Month Rehab Plan', bodyRegion: 'Neck', status: 'Red flag review', riskLevel: 'High', createdAt: '2025-06-05T09:30:00Z', updatedAt: '2025-06-05T15:00:00Z', notes: 'Neck and shoulder pain with tingling down left arm. Red flag screening positive. Urgent clinical review required.', intakeShareId: 'intake-rohan-004' },
  { id: 'case-5', patientId: 'pat-5', clinicianId: 'clin-1', planType: 'Physio Rx', bodyRegion: 'Ankle', status: 'Signed', riskLevel: 'Medium', createdAt: '2025-05-25T11:00:00Z', updatedAt: '2025-06-01T10:30:00Z', notes: 'Post-operative ankle rehab. 8 weeks post ORIF. Goals: walking, stairs, and return to daily activities.', intakeShareId: 'intake-meera-005' },
];

export const mockIntakes: Record<string, Intake> = {
  'case-1': {
    id: 'int-1', caseId: 'case-1',
    symptoms: ['Right shoulder clicking', 'Instability with overhead movements', 'Knee discomfort on stairs', 'Ankle stiffness in the morning'],
    painScoreNow: 4, painScoreWorst: 7, painScoreBest: 1,
    painTypes: ['Instability', 'Clicking', 'Stiffness'],
    aggravatingMovements: 'Overhead pressing, external rotation, squatting below parallel, lateral ankle loading',
    relievingFactors: 'Rest, ice, avoiding overhead work',
    medicalHistory: 'Right shoulder partial labral tear (MRI confirmed, 2023). Mild patellofemoral syndrome left knee. Recurrent right ankle sprains x3.',
    functionalLimitations: ['Overhead movement', 'Squatting', 'Running', 'Sports limitations'],
    primaryGoal: 'Return to gym training safely with full shoulder and lower limb function',
    secondaryGoals: 'Build baseline strength, improve ankle stability, reduce shoulder clicking',
    targetTimeline: '6 months',
    daysPerWeek: 4, minutesPerSession: 60,
    hasGymAccess: true, trainerSupport: true,
    redFlags: [
      { id: 'rf-1', label: 'Numbness or tingling', flagged: false },
      { id: 'rf-2', label: 'Sudden weakness', flagged: false },
      { id: 'rf-3', label: 'Loss of bladder or bowel control', flagged: false },
      { id: 'rf-4', label: 'Fever', flagged: false },
      { id: 'rf-5', label: 'Unexplained weight loss', flagged: false },
      { id: 'rf-6', label: 'Severe night pain', flagged: false },
    ],
    submittedAt: '2025-06-03T14:00:00Z',
  },
  'case-2': {
    id: 'int-2', caseId: 'case-2',
    symptoms: ['Lower back ache', 'Stiffness after sitting', 'Pain with bending forward'],
    painScoreNow: 3, painScoreWorst: 6, painScoreBest: 1,
    painTypes: ['Aching', 'Stiffness', 'Dull'],
    aggravatingMovements: 'Prolonged sitting, bending, lifting from floor',
    relievingFactors: 'Walking, heat, stretching',
    medicalHistory: 'No surgery. Previous physiotherapy 2 years ago with partial improvement. No neurological signs.',
    functionalLimitations: ['Sitting', 'Bending', 'Lifting', 'Long commutes'],
    primaryGoal: 'Return to pain-free work and daily activities',
    secondaryGoals: 'Improve core strength and posture',
    targetTimeline: '8 weeks',
    daysPerWeek: 5, minutesPerSession: 35,
    hasGymAccess: false, trainerSupport: false,
    redFlags: [
      { id: 'rf-1', label: 'Numbness or tingling', flagged: false },
      { id: 'rf-2', label: 'Sudden weakness', flagged: false },
      { id: 'rf-3', label: 'Loss of bladder or bowel control', flagged: false },
      { id: 'rf-4', label: 'Fever', flagged: false },
      { id: 'rf-5', label: 'Unexplained weight loss', flagged: false },
    ],
    submittedAt: '2025-06-04T11:00:00Z',
  },
  'case-3': {
    id: 'int-3', caseId: 'case-3',
    symptoms: ['Right knee stiffness', 'Quad weakness', 'Difficulty with stairs'],
    painScoreNow: 2, painScoreWorst: 4, painScoreBest: 0,
    painTypes: ['Stiffness', 'Weakness'],
    aggravatingMovements: 'Deep squats, running, pivoting',
    relievingFactors: 'Warm-up, gentle movement',
    medicalHistory: 'ACL reconstruction right knee 6 months ago. Cleared by orthopaedic surgeon for gym-based rehab.',
    functionalLimitations: ['Running', 'Squatting', 'Pivoting', 'Sport'],
    primaryGoal: 'Return to full athletic training and sport',
    secondaryGoals: 'Rebuild leg strength symmetry, regain confidence in knee',
    targetTimeline: '4-5 months',
    daysPerWeek: 4, minutesPerSession: 60,
    hasGymAccess: true, trainerSupport: true,
    redFlags: [
      { id: 'rf-1', label: 'Numbness or tingling', flagged: false },
      { id: 'rf-2', label: 'Sudden weakness', flagged: false },
      { id: 'rf-3', label: 'Giving way of the knee', flagged: false },
      { id: 'rf-4', label: 'Significant swelling', flagged: false },
    ],
    submittedAt: '2025-05-22T10:00:00Z',
  },
  'case-4': {
    id: 'int-4', caseId: 'case-4',
    symptoms: ['Neck pain radiating to shoulder', 'Tingling in left arm and hand', 'Weakness in grip', 'Morning stiffness'],
    painScoreNow: 6, painScoreWorst: 9, painScoreBest: 3,
    painTypes: ['Radiating', 'Sharp', 'Weakness'],
    aggravatingMovements: 'Looking down at screen, turning head left, lifting arm overhead',
    relievingFactors: 'Lying down, heat, gentle neck movement',
    medicalHistory: 'No previous surgery. Office worker for 10 years. Previous neck pain episodes. No imaging yet.',
    functionalLimitations: ['Sitting', 'Work limitations', 'Sleeping discomfort', 'Lifting', 'Overhead movement'],
    primaryGoal: 'Reduce pain and return to normal office work and workouts',
    secondaryGoals: 'Eliminate tingling, improve neck mobility',
    targetTimeline: '3-4 months',
    daysPerWeek: 3, minutesPerSession: 30,
    hasGymAccess: false, trainerSupport: false,
    redFlags: [
      { id: 'rf-1', label: 'Numbness or tingling', flagged: true },
      { id: 'rf-2', label: 'Sudden weakness', flagged: true },
      { id: 'rf-3', label: 'Loss of bladder or bowel control', flagged: false },
      { id: 'rf-4', label: 'Fever', flagged: false },
      { id: 'rf-5', label: 'Unexplained weight loss', flagged: false },
    ],
    submittedAt: '2025-06-05T14:30:00Z',
  },
  'case-5': {
    id: 'int-5', caseId: 'case-5',
    symptoms: ['Ankle swelling', 'Stiffness', 'Pain with weight bearing', 'Difficulty walking'],
    painScoreNow: 3, painScoreWorst: 7, painScoreBest: 1,
    painTypes: ['Aching', 'Stiffness', 'Sharp on loading'],
    aggravatingMovements: 'Walking on uneven ground, stairs, prolonged standing',
    relievingFactors: 'Elevation, ice, rest',
    medicalHistory: 'ORIF left ankle 8 weeks ago following fracture. Cleared for weight-bearing rehab by surgeon.',
    functionalLimitations: ['Walking', 'Stairs', 'Standing', 'Daily activities'],
    primaryGoal: 'Return to full walking and daily activities without pain',
    secondaryGoals: 'Restore ankle range of motion and strength',
    targetTimeline: '3 months',
    daysPerWeek: 4, minutesPerSession: 40,
    hasGymAccess: false, trainerSupport: false,
    redFlags: [
      { id: 'rf-1', label: 'Numbness or tingling in foot', flagged: false },
      { id: 'rf-2', label: 'Sudden increase in swelling', flagged: false },
      { id: 'rf-3', label: 'Skin colour changes', flagged: false },
      { id: 'rf-4', label: 'Fever or signs of infection', flagged: false },
    ],
    submittedAt: '2025-05-27T10:00:00Z',
  },
};

export const mockPlans: Record<string, RehabPlan> = {
  'case-3': {
    id: 'plan-3', caseId: 'case-3',
    planType: 'Gym / Trainer Plan',
    status: 'signed',
    clinicalSummary: 'Vikram Singh, 28M, is 6 months post ACL reconstruction (right knee). He has been cleared for gym-based progressive loading by his orthopaedic surgeon. He is a trained athlete with prior strength training experience. The plan focuses on safe lower-body rehabilitation progression with gym-based exercises under trainer supervision.',
    rehabGoals: ['Full lower-body strength symmetry within 3 months', 'Return to sport-specific training within 4 months', 'Achieve limb symmetry index >90% on key strength tests'],
    keyRestrictions: ['No pivoting or cutting movements until cleared by clinician', 'Avoid deep knee flexion beyond 90° under load for first 4 weeks', 'No impact sports or running drills until 8-month post-op clearance'],
    redFlagNotes: [],
    phases: [
      {
        phase: 1, name: 'Neuromuscular Control and Activation', duration: 'Weeks 1-4',
        focus: 'Re-establish neuromuscular control, build single-leg stability, address quad activation deficit',
        exercises: [
          { id: 'ex-1', name: 'Terminal Knee Extension (TKE) with band', purpose: 'VMO activation and quad control', sets: '3', reps: '15', holdTime: '', tempo: 'Controlled', rest: '60s', equipment: 'Resistance band', regression: 'Reduce band resistance', progression: 'Increase band resistance, slow eccentric', stopIf: 'Sharp knee pain or giving-way sensation' },
          { id: 'ex-2', name: 'Bulgarian Split Squat (bodyweight)', purpose: 'Single-leg loading and hip control', sets: '3', reps: '10 each', holdTime: '', tempo: '3-1-2', rest: '90s', equipment: 'Bench', regression: 'Assisted with TRX or wall', progression: 'Add dumbbells', stopIf: 'Pain above 4/10 in knee' },
          { id: 'ex-3', name: 'Hip Hinge / Romanian Deadlift', purpose: 'Posterior chain loading, hamstring activation', sets: '3', reps: '12', holdTime: '', tempo: '3-1-1', rest: '60s', equipment: 'Dumbbells or barbell', regression: 'Bodyweight or resistance band', progression: 'Increase load, single-leg variant', stopIf: 'Lower back strain or knee discomfort' },
        ],
        progressionCriteria: 'Pain-free single-leg squat to 60° before progressing to Phase 2',
      },
      {
        phase: 2, name: 'Strength and Progressive Loading', duration: 'Weeks 5-10',
        focus: 'Build bilateral and unilateral strength, increase load progressively',
        exercises: [
          { id: 'ex-4', name: 'Goblet Squat', purpose: 'Bilateral squat pattern with load', sets: '4', reps: '10', holdTime: '', tempo: '3-1-2', rest: '90s', equipment: 'Kettlebell or dumbbell', regression: 'Bodyweight squat', progression: 'Barbell back squat', stopIf: 'Knee pain above 3/10 or swelling' },
          { id: 'ex-5', name: 'Step-Up with Knee Drive', purpose: 'Functional unilateral strength', sets: '3', reps: '12 each', holdTime: '', tempo: 'Controlled', rest: '60s', equipment: 'Box or step', regression: 'Lower step height', progression: 'Add dumbbell load', stopIf: 'Giving-way sensation' },
        ],
        progressionCriteria: 'Single-leg squat symmetry within 10% before Phase 3',
      },
      {
        phase: 3, name: 'Sport-Specific Preparation', duration: 'Weeks 11-16',
        focus: 'Power development, agility preparation, return-to-sport readiness',
        exercises: [
          { id: 'ex-6', name: 'Box Jump (bilateral)', purpose: 'Power and landing mechanics', sets: '4', reps: '6', holdTime: '', tempo: 'Explosive', rest: '2min', equipment: 'Plyometric box', regression: 'Step-up then step-down', progression: 'Single-leg landing', stopIf: 'Any knee pain or instability on landing' },
        ],
        progressionCriteria: 'Clinician clearance and 8-month post-op orthopaed review before return to sport',
      },
    ],
    weeklySchedule: 'Day 1: Lower-body rehab focus (gym)\nDay 2: Rest or light mobility\nDay 3: Upper body and core\nDay 4: Lower-body progressive loading\nDay 5: Rest\nDay 6: Optional: Swimming or cycling (low impact)\nDay 7: Rest',
    painRules: ['Stop immediately if pain exceeds 4/10 during any exercise', 'Pain should not increase after session and should return to baseline within 24 hours', 'Swelling or warmth in the knee after training requires rest and clinical review'],
    progressionCriteria: 'Progress to next phase when: current phase exercises are pain-free at prescribed load for 2 consecutive sessions, single-leg stability is maintained throughout, and no post-session swelling.',
    regressionCriteria: 'Return to previous phase if: pain exceeds 4/10 during exercise, post-session swelling occurs, or giving-way sensation is reported.',
    followUpSchedule: 'Clinician review at 4 weeks, 8 weeks, and 12 weeks. Orthopod clearance required at 8 months post-op before return to sport.',
    patientInstructions: 'Follow this plan with your trainer exactly as written. Do not progress load faster than instructed. Contact your clinician if you experience increased pain, swelling, or instability.',
    trainerNotes: 'This patient is post ACL reconstruction. Prioritize control over load. Never push through pain. Stop any exercise if the patient reports giving-way or instability. Notify the clinician if any red flag symptoms emerge.',
    disclaimer: mockClinic.defaultDisclaimer,
    version: 'v1.0',
    signedAt: '2025-05-28T16:00:00Z',
    signedBy: 'Dr. Priya Sharma, MPT | PT-IN-10245',
    patientShareId: 'portal-vikram-abc123',
    trainerShareId: 'trainer-vikram-xyz789',
    aiConfidence: 88,
  },
  'case-2': {
    id: 'plan-2', caseId: 'case-2',
    planType: 'Physio Rx',
    status: 'draft',
    clinicalSummary: 'Anita Desai, 41F, presents with chronic non-specific lower back pain, worsened by prolonged sitting. No neurological signs. Mild deconditioning noted. No red flags identified. Plan focuses on lumbar mobility, core stabilisation, and postural correction.',
    rehabGoals: ['Reduce pain to ≤2/10 with daily activities within 6 weeks', 'Restore full lumbar range of movement', 'Return to pain-free sitting for >2 hours by 8 weeks'],
    keyRestrictions: ['Avoid heavy spinal loading in early phases', 'Avoid high-impact activities until pain resolves', 'Use lumbar support when sitting for >30 minutes'],
    redFlagNotes: [],
    phases: [
      {
        phase: 1, name: 'Pain Reduction and Mobility', duration: 'Weeks 1-2',
        focus: 'Reduce pain, restore lumbar mobility, neuromuscular activation',
        exercises: [
          { id: 'ex-a1', name: 'Cat-Cow (spinal mobilisation)', purpose: 'Lumbar segmental mobility', sets: '2', reps: '10', holdTime: '', tempo: 'Slow and controlled', rest: '30s', equipment: 'Mat', regression: 'Reduced range', progression: 'Add thoracic rotation at end range', stopIf: 'Pain increases beyond starting level' },
          { id: 'ex-a2', name: 'Dead Bug (core activation)', purpose: 'Transverse abdominis activation with limb loading', sets: '3', reps: '8 each side', holdTime: '3s', tempo: 'Slow', rest: '60s', equipment: 'Mat', regression: 'Arms only or legs only variant', progression: 'Full contralateral pattern with resistance', stopIf: 'Lower back lifting off floor or pain' },
          { id: 'ex-a3', name: 'Pelvic Tilt (supine)', purpose: 'Lumbar stabiliser activation', sets: '3', reps: '15', holdTime: '5s', tempo: 'Controlled', rest: '30s', equipment: 'Mat', regression: 'Reduce hold time', progression: 'Add heel slide', stopIf: 'Increased lower back pain' },
        ],
        progressionCriteria: 'Pain ≤3/10 at rest and with lumbar flexion before progressing',
      },
      {
        phase: 2, name: 'Core Stabilisation', duration: 'Weeks 3-5',
        focus: 'Improve core endurance, load tolerance, postural control',
        exercises: [
          { id: 'ex-a4', name: 'Bird Dog', purpose: 'Lumbar stabilisation with limb movement', sets: '3', reps: '10 each side', holdTime: '3s', tempo: 'Slow', rest: '60s', equipment: 'Mat', regression: 'Arm or leg only', progression: 'Add resistance band', stopIf: 'Lower back pain or compensatory movement' },
          { id: 'ex-a5', name: 'Glute Bridge', purpose: 'Posterior chain activation, lumbar decompression', sets: '3', reps: '15', holdTime: '3s', tempo: 'Controlled', rest: '60s', equipment: 'Mat', regression: 'Smaller range', progression: 'Single-leg bridge', stopIf: 'Lower back pain' },
        ],
        progressionCriteria: 'Able to hold plank 30s pain-free and complete all exercises with good form',
      },
    ],
    weeklySchedule: '5 days per week, 30–40 minutes per session. Exercises can be performed at home with minimal equipment.',
    painRules: ['Stop if pain exceeds 5/10 during any movement', 'Post-session soreness should resolve within 24 hours', 'Seek immediate review if pain radiates to the leg or bladder changes occur'],
    progressionCriteria: 'Progress between phases when pain has reduced by at least 2 points and lumbar movement is improved.',
    regressionCriteria: 'Return to previous phase if pain increases significantly or activity causes flare-up persisting beyond 48 hours.',
    followUpSchedule: 'Review at 2 weeks and 4 weeks. Self-discharge when goals are met.',
    patientInstructions: 'Perform your exercises daily as prescribed. Avoid long periods of sitting without breaks. Use the pain rules as your guide.',
    trainerNotes: 'N/A — this is a clinical physiotherapy prescription. No gym trainer involvement required at this stage.',
    disclaimer: mockClinic.defaultDisclaimer,
    version: 'v1.0-draft',
    aiConfidence: 82,
  },
  'case-5': {
    id: 'plan-5', caseId: 'case-5',
    planType: 'Physio Rx',
    status: 'signed',
    clinicalSummary: 'Meera Iyer, 52F, is 8 weeks post ORIF left ankle following a fracture. She has been cleared for weight-bearing physiotherapy. The plan aims to restore range of motion, strength, and functional mobility for return to daily activities.',
    rehabGoals: ['Full weight-bearing walking without aids by 4 weeks', 'Restore ankle dorsiflexion to within 5° of the unaffected side', 'Independent on stairs by 6 weeks'],
    keyRestrictions: ['No running or impact loading until 12 weeks post-op', 'No uneven terrain without supervision until cleared', 'Use walking aid as directed until gait is normalised'],
    redFlagNotes: [],
    phases: [
      {
        phase: 1, name: 'Mobility and Gentle Loading', duration: 'Weeks 8-11 post-op',
        focus: 'Restore ankle range of motion, gentle weight-bearing, reduce swelling',
        exercises: [
          { id: 'ex-b1', name: 'Ankle Alphabet (seated)', purpose: 'Ankle range of motion', sets: '2', reps: '3 sets alphabet', holdTime: '', tempo: 'Slow', rest: '30s', equipment: 'Chair', regression: 'Reduce range', progression: 'Increase speed', stopIf: 'Sharp pain or increased swelling' },
          { id: 'ex-b2', name: 'Seated Calf Raise', purpose: 'Plantar flexion strength', sets: '3', reps: '15', holdTime: '2s', tempo: 'Controlled', rest: '60s', equipment: 'Chair', regression: 'Reduce hold time', progression: 'Standing calf raise', stopIf: 'Pain above 4/10' },
        ],
        progressionCriteria: 'Full pain-free weight bearing and 50% ankle range restored',
      },
    ],
    weeklySchedule: '4 sessions per week, 40 minutes each. Can be done at home or in clinic.',
    painRules: ['Stop if pain exceeds 4/10', 'Increased swelling after exercise requires ice, elevation, and rest', 'Seek urgent review if skin becomes red, hot, or you develop a fever'],
    progressionCriteria: 'Progress when pain-free at current level and range of motion is improving.',
    regressionCriteria: 'Return to previous phase if swelling increases or pain worsens.',
    followUpSchedule: 'Weekly clinic review for first 4 weeks, then fortnightly. Surgeon follow-up at 12 weeks.',
    patientInstructions: 'Elevate your ankle when resting. Ice for 10-15 minutes after exercises if swelling occurs. Follow your exercise programme every day as prescribed.',
    trainerNotes: 'N/A — home-based clinical physiotherapy programme.',
    disclaimer: mockClinic.defaultDisclaimer,
    version: 'v1.0',
    signedAt: '2025-06-01T10:00:00Z',
    signedBy: 'Dr. Priya Sharma, MPT | PT-IN-10245',
    patientShareId: 'portal-meera-def456',
    aiConfidence: 85,
  },
};

export const mockAuditLogs: AuditLog[] = [
  { id: 'log-1', timestamp: '2025-06-01T09:05:00Z', userId: 'clin-1', userName: 'Dr. Priya Sharma', action: 'Intake link created', caseId: 'case-1', patientName: 'Siddharth Jaiswal', details: 'Secure intake link generated and sent via email' },
  { id: 'log-2', timestamp: '2025-06-03T14:00:00Z', userId: 'system', userName: 'System', action: 'Patient intake submitted', caseId: 'case-1', patientName: 'Siddharth Jaiswal', details: 'Patient completed all 6 intake steps. No red flags detected.' },
  { id: 'log-3', timestamp: '2025-06-02T10:05:00Z', userId: 'clin-1', userName: 'Dr. Priya Sharma', action: 'Intake link created', caseId: 'case-2', patientName: 'Anita Desai', details: 'Secure intake link generated' },
  { id: 'log-4', timestamp: '2025-06-04T11:00:00Z', userId: 'system', userName: 'System', action: 'Patient intake submitted', caseId: 'case-2', patientName: 'Anita Desai', details: 'Patient completed intake. No red flags.' },
  { id: 'log-5', timestamp: '2025-06-04T11:30:00Z', userId: 'clin-1', userName: 'Dr. Priya Sharma', action: 'AI draft generated', caseId: 'case-2', patientName: 'Anita Desai', version: 'v1.0-draft', details: 'AI generated Physio Rx draft. Confidence: 82%.' },
  { id: 'log-6', timestamp: '2025-05-28T16:00:00Z', userId: 'clin-1', userName: 'Dr. Priya Sharma', action: 'Plan signed', caseId: 'case-3', patientName: 'Vikram Singh', version: 'v1.0', details: 'Plan reviewed, edited, and signed. Patient portal link created.' },
  { id: 'log-7', timestamp: '2025-05-28T16:05:00Z', userId: 'system', userName: 'System', action: 'Patient portal link created', caseId: 'case-3', patientName: 'Vikram Singh', details: 'Share ID: portal-vikram-abc123' },
  { id: 'log-8', timestamp: '2025-06-05T14:45:00Z', userId: 'system', userName: 'System', action: 'Patient intake submitted', caseId: 'case-4', patientName: 'Rohan Mehta', details: 'Red flags detected: Numbness/tingling, Sudden weakness. Case flagged for urgent clinical review.' },
  { id: 'log-9', timestamp: '2025-05-25T11:05:00Z', userId: 'clin-1', userName: 'Dr. Priya Sharma', action: 'Intake link created', caseId: 'case-5', patientName: 'Meera Iyer', details: 'Secure intake link generated and sent via email' },
  { id: 'log-10', timestamp: '2025-05-27T10:00:00Z', userId: 'system', userName: 'System', action: 'Patient intake submitted', caseId: 'case-5', patientName: 'Meera Iyer', details: 'Patient completed intake. No red flags.' },
  { id: 'log-11', timestamp: '2025-06-01T10:00:00Z', userId: 'clin-1', userName: 'Dr. Priya Sharma', action: 'Plan signed', caseId: 'case-5', patientName: 'Meera Iyer', version: 'v1.0', details: 'Physio Rx plan reviewed and signed. Patient portal link created.' },
];

export function getCaseWithDetails(caseId: string) {
  const patientCase = mockCases.find(c => c.id === caseId);
  if (!patientCase) return null;
  const patient = mockPatients.find(p => p.id === patientCase.patientId);
  const intake = mockIntakes[caseId];
  const plan = mockPlans[caseId];
  return { patientCase, patient, intake, plan };
}

export function getPatient(patientId: string) {
  return mockPatients.find(p => p.id === patientId);
}

export function getPlanByShareId(shareId: string) {
  return Object.values(mockPlans).find(p => p.patientShareId === shareId || p.trainerShareId === shareId);
}

export function getCaseByShareId(shareId: string) {
  const plan = getPlanByShareId(shareId);
  if (!plan) return null;
  return mockCases.find(c => c.id === plan.caseId);
}
