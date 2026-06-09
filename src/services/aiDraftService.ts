import type { RehabPlan, PatientCase, Intake } from '@/types';
import { mockClinic } from './mockData';

export async function generateRehabPlan(patientCase: PatientCase, intake: Intake): Promise<RehabPlan> {
  // Simulate AI processing delay
  await new Promise(resolve => setTimeout(resolve, 2500));

  const baseId = `plan-${patientCase.id}-${Date.now()}`;

  if (patientCase.planType === '6-Month Rehab Plan') {
    return {
      id: baseId,
      caseId: patientCase.id,
      planType: patientCase.planType,
      status: 'draft',
      clinicalSummary: `Patient presents with ${patientCase.bodyRegion} involvement. Key complaints include ${intake.symptoms.slice(0, 2).join(' and ')}. Pain currently ${intake.painScoreNow}/10 (worst: ${intake.painScoreWorst}/10). Functional limitations include ${intake.functionalLimitations.slice(0, 3).join(', ')}. Primary goal: ${intake.primaryGoal}.`,
      rehabGoals: [intake.primaryGoal, intake.secondaryGoals, `Complete structured 6-month rehabilitation programme`],
      keyRestrictions: [`Avoid high-impact activities in Phase 1 and 2`, `Do not push through pain above 4/10`, `Progress only when phase criteria are met`],
      redFlagNotes: intake.redFlags.filter(f => f.flagged).map(f => `⚠ ${f.label} — requires clinical review before progression`),
      phases: [
        { phase: 1, name: 'Pain Control and Mobility', duration: 'Weeks 1-4', focus: 'Reduce pain, restore range of movement, activate key muscle groups', exercises: [], progressionCriteria: 'Pain ≤3/10 and improved range of movement' },
        { phase: 2, name: 'Stability and Motor Control', duration: 'Weeks 5-8', focus: 'Neuromuscular re-education, joint stability, proprioception', exercises: [], progressionCriteria: 'Single-leg stability and pain-free through range' },
        { phase: 3, name: 'Strength Foundation', duration: 'Weeks 9-14', focus: 'Progressive strengthening, bilateral to unilateral loading', exercises: [], progressionCriteria: 'Symmetrical strength within 10% limb-to-limb' },
        { phase: 4, name: 'Progressive Loading', duration: 'Weeks 15-20', focus: 'Sport-specific loading, increase intensity and volume', exercises: [], progressionCriteria: 'Completion of performance benchmarks' },
        { phase: 5, name: 'Return to Gym / Sport', duration: 'Weeks 21-24', focus: 'Sport-specific drills, return-to-training protocol', exercises: [], progressionCriteria: 'Clinician clearance and confidence ≥8/10' },
        { phase: 6, name: 'Maintenance and Prevention', duration: 'Ongoing', focus: 'Long-term injury prevention and performance maintenance', exercises: [], progressionCriteria: 'Ongoing with annual review' },
      ],
      weeklySchedule: `${intake.daysPerWeek} sessions/week, ${intake.minutesPerSession} minutes each. Spread sessions evenly with at least one rest day between training days.`,
      painRules: ['Stop exercise if pain exceeds 4/10', 'Post-session pain should resolve within 24 hours', 'Any increase in symptoms lasting >48 hours requires clinical review'],
      progressionCriteria: 'Each phase progression requires: pain-free movement, completion of prescribed sessions, and clinician or self-assessment confirmation.',
      regressionCriteria: 'Return to previous phase if pain flares, swelling occurs, or functional markers regress.',
      followUpSchedule: 'Monthly clinician review recommended. Urgent review if red flag symptoms appear.',
      patientInstructions: 'Follow your plan as prescribed. Log your pain scores after each session. Contact your clinician if symptoms worsen or you have concerns.',
      trainerNotes: intake.trainerSupport ? `Trainer-supported plan. Trainer should follow phase progressions and apply pain rules strictly. Do not advance load faster than the phase timeline indicates.` : 'No trainer support indicated.',
      disclaimer: mockClinic.defaultDisclaimer,
      version: 'v1.0-draft',
      aiConfidence: 78,
    };
  }

  // Physio Rx / Gym Trainer Plan
  return {
    id: baseId,
    caseId: patientCase.id,
    planType: patientCase.planType,
    status: 'draft',
    clinicalSummary: `Physiotherapy prescription for ${patientCase.bodyRegion} presentation. Current pain: ${intake.painScoreNow}/10. Functional impact: ${intake.functionalLimitations.slice(0, 2).join(', ')}. Therapeutic exercise programme prescribed.`,
    rehabGoals: [intake.primaryGoal, `Reduce pain to ≤2/10 within 6 weeks`, `Restore full functional capacity`],
    keyRestrictions: [`Avoid heavy loading in early treatment`, `Warm up before exercises`, `Stop if pain worsens`],
    redFlagNotes: intake.redFlags.filter(f => f.flagged).map(f => `⚠ ${f.label}`),
    phases: [
      { phase: 1, name: 'Therapeutic Exercise Phase', duration: `${intake.daysPerWeek}x per week for 6-8 weeks`, focus: 'Pain reduction, mobility, targeted strengthening', exercises: [], progressionCriteria: 'Pain reduced by 3+ points and function improved' },
    ],
    weeklySchedule: `${intake.daysPerWeek} sessions/week, ${intake.minutesPerSession} min each.`,
    painRules: ['Stop if pain exceeds 5/10', 'Consult clinician if symptoms change significantly'],
    progressionCriteria: 'Guided by clinician review at 2-week intervals.',
    regressionCriteria: 'Reduce load or range if symptoms flare.',
    followUpSchedule: 'Review at 2 weeks, 4 weeks, and 8 weeks.',
    patientInstructions: 'Perform exercises as prescribed. Contact clinic if you have concerns.',
    trainerNotes: 'N/A',
    disclaimer: mockClinic.defaultDisclaimer,
    version: 'v1.0-draft',
    aiConfidence: 80,
  };
}
