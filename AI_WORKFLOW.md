# AI Workflow Documentation — RehabPlan AI

## Intake-to-Plan Workflow

```
Patient                    Clinician                  System / AI
   |                           |                           |
   |  Receives intake link      |                           |
   |-------------------------> |                           |
   |                           |  Creates case             |
   |                           |-------------------------> |
   |                           |  <-- Intake URL generated  |
   |                           |                           |
   |  Completes 6-step intake  |                           |
   |-------------------------> |                           |
   |  (includes red flag screen)|                          |
   |                           |  <-- Intake submitted      |
   |                           |                           |
   |                           |  Red flags?               |
   |                           |  YES --> Case flagged     |
   |                           |  NO --> Intake completed  |
   |                           |                           |
   |                           |  Reviews intake           |
   |                           |  Triggers AI generation   |
   |                           |-------------------------> |
   |                           |                           |  Analyses intake data
   |                           |                           |  Generates structured plan
   |                           |  <-- Draft plan returned   |
   |                           |                           |
   |                           |  Reviews + edits draft    |
   |                           |  Completes sign-off       |
   |                           |  Signs plan               |
   |                           |-------------------------> |
   |                           |                           |  Generates share IDs
   |                           |                           |  Logs sign-off event
   |  Receives portal link     | <-- Plan signed            |
   |<--------------------------|                           |
   |  Views signed plan        |                           |
```

---

## AI Drafting Logic

### Input Sources

The AI draft uses the following intake data:

| Input | Weight | Used For |
|---|---|---|
| Body region | High | Phase structure, exercise selection focus area |
| Plan type | High | Output format (6-month vs Physio Rx vs Gym Plan) |
| Symptoms | High | Clinical summary, restrictions |
| Pain scores (now/worst/best) | Medium | Severity framing, phase duration |
| Functional limitations | High | Goal framing, phase 1 focus |
| Medical history | High | Restrictions, red flag notes |
| Primary goal | High | Rehab goals section |
| Activity level | Medium | Exercise intensity calibration |
| Days/week + minutes | Medium | Weekly schedule structure |
| Gym access + trainer | Medium | Equipment selection, trainer notes |
| Red flags | Critical | Escalation notes, contraindications |

### Draft Structure Generated

Every draft contains:

1. **Clinical Summary** — Patient demographics + key findings from intake
2. **Rehabilitation Goals** — Primary goal + 2 supporting goals
3. **Key Restrictions** — Absolute contraindications based on condition
4. **Red Flag Notes** — Any flagged symptoms from intake
5. **Phase Plan** — Phase count varies by plan type (see below)
6. **Weekly Schedule** — Based on days/week and session duration from intake
7. **Pain Rules** — Stop criteria and modification triggers
8. **Progression Criteria** — Phase-to-phase advancement gates
9. **Regression Criteria** — Conditions requiring return to prior phase
10. **Follow-Up Schedule** — Default review timeline
11. **Patient Instructions** — Plain language guidance
12. **Trainer Notes** — Trainer-specific safety and escalation notes
13. **Disclaimer** — Clinic default disclaimer appended

---

## Phase Structure by Plan Type

### 6-Month Rehab Plan (6 Phases)

| Phase | Name | Duration | Focus |
|---|---|---|---|
| 1 | Pain Control and Mobility | Weeks 1-4 | Reduce pain, restore range of movement |
| 2 | Stability and Motor Control | Weeks 5-8 | Neuromuscular re-education, joint stability |
| 3 | Strength Foundation | Weeks 9-14 | Progressive strengthening |
| 4 | Progressive Loading | Weeks 15-20 | Sport-specific loading, increased intensity |
| 5 | Return to Gym / Sport | Weeks 21-24 | Return-to-training protocol |
| 6 | Maintenance and Prevention | Ongoing | Long-term injury prevention |

### Physio Rx (1-2 Phases)

| Phase | Name | Duration | Focus |
|---|---|---|---|
| 1 | Therapeutic Exercise Phase | 6-8 weeks | Pain reduction, mobility, targeted strengthening |
| 2 (optional) | Progressive Strengthening | 4-6 weeks | Build capacity and discharge readiness |

### Gym / Trainer Plan (3 Phases)

| Phase | Name | Duration | Focus |
|---|---|---|---|
| 1 | Neuromuscular Control | Weeks 1-4 | Reactivation, control, single-leg stability |
| 2 | Strength and Loading | Weeks 5-10 | Progressive bilateral/unilateral loading |
| 3 | Sport-Specific Preparation | Weeks 11-16 | Power, agility, return-to-sport readiness |

---

## Human-in-the-Loop Approval Steps

The workflow has three mandatory human checkpoints:

### Checkpoint 1: Intake Review

Before triggering AI generation, the clinician sees:
- Full intake summary with all patient-reported data
- Intake completeness score (0-100%)
- Flagged red flag items (if any)
- Expected AI confidence range
- Prominent disclaimer about clinical responsibility

The clinician explicitly clicks "Generate AI Draft" to proceed.

### Checkpoint 2: Plan Review and Editing

After AI generation, the clinician has full control over:
- All text sections (summary, goals, restrictions, schedule, rules, instructions)
- Phase names, focus, and progression criteria
- Pain rules and trainer notes
- Disclaimer text

No section is locked. Every field is editable.

### Checkpoint 3: Sign-Off Checklist

Before signing, clinician must confirm all 6 items:
1. Full AI draft reviewed
2. Clinical summary is accurate
3. Phase progressions and exercises are appropriate
4. Red flag notes addressed
5. Pain rules and patient instructions are appropriate
6. Full clinical responsibility accepted

All 6 must be checked. Sign button is disabled until checklist is complete.

---

## Red Flag Handling Protocol

### Detection

Red flags are screened during patient intake (Step 6). The following items are screened:

- Numbness or tingling in arms or legs
- Sudden unexplained weakness
- Loss of bladder or bowel control
- Severe or worsening night pain
- Unexplained weight loss
- Fever or chills

### Escalation

When any red flag is flagged by the patient:

1. Case status is immediately set to "Red flag review"
2. Risk level is set to "High"
3. Dashboard shows red alert banner with count of flagged cases
4. Case detail page shows prominent red banner with flagged items listed
5. Generate Draft page shows red flag warning (generation is still possible but requires acknowledgment)
6. Any generated plan includes red flag notes in the plan body
7. Audit log records the detection event

### Clinical Responsibility

The system does not block AI generation on red flags — it requires the clinician to explicitly review and acknowledge. This is a deliberate design choice: blocking generation would prevent clinicians from documenting plans for complex cases. Instead, the system ensures the clinician sees and acknowledges the flags.

---

## AI Safety Constraints

1. **No plan is ever marked "signed" by the AI** — only a clinician action can set signed status
2. **AI confidence is always surfaced** — never hidden or implied to be higher than calculated
3. **Red flag notes always appear in generated plan** — they cannot be suppressed
4. **Disclaimer is always appended** — it is part of the plan data structure, not optional
5. **Plans are not shareable until signed** — share IDs only exist for signed plans in mock data
6. **AI does not generate specific exercise sets for all phases** — clinicians are expected to fill in exercises for the plan (Phase 1 exercises are included as examples; later phases are structured but left for clinical judgment)

---

## AI Confidence Score Calculation

In prototype: confidence is correlated to intake completeness.

In production (Phase 2), confidence would factor in:

| Factor | Weight |
|---|---|
| Intake completeness | 30% |
| Medical history specificity | 20% |
| Symptom clarity | 15% |
| Goal specificity | 15% |
| Body region / condition match to training data | 20% |

A confidence < 70% would surface a warning recommending additional intake data before generation.

---

## Evaluation Metrics (Future Production)

| Metric | Method |
|---|---|
| Draft acceptance rate | % of plans signed with < 20% content changed |
| Clinician edit patterns | Which sections are most frequently edited |
| Red flag escalation accuracy | % of flagged cases that result in clinical intervention |
| Plan delivery time | Intake submission to signed plan delivery |
| Patient outcome correlation | Tracked via future outcome questionnaire |
