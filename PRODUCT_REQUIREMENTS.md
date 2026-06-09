# Product Requirements Document — RehabPlan AI

## Vision

RehabPlan AI is the operating system for clinical rehabilitation. It exists to make structured, evidence-informed rehab plans faster to create, safer to deliver, and easier to manage — without removing clinicians from the loop.

The product does not replace physiotherapists. It removes the administrative burden of plan authorship, so clinicians spend their time on clinical judgment, not document production.

---

## Personas

### Persona 1: The Physiotherapist (Primary)

**Name:** Dr. Priya Sharma, MPT  
**Context:** Works in a mid-size clinic. Sees 15-20 patients per week. Spends 30-45 min writing plans. Feels confident clinically but frustrated by documentation time.

**Jobs to be Done:**
- Generate clinically accurate rehab plans without writing from scratch
- Ensure every plan is reviewed and signed before delivery
- Catch red flag symptoms before they become clinical liabilities
- Deliver plans to patients and trainers in a usable format

**Pain Points:** Time spent on documentation, inconsistent plan quality, no trainer-facing format, no audit trail

---

### Persona 2: The Rehab Clinic Owner

**Name:** Kiran, runs MotionCare Clinic  
**Context:** 3 physiotherapists on staff, 100+ patient cases per month. Wants to standardise quality and reduce re-work.

**Jobs to be Done:**
- Standardise plan format and quality across all clinicians
- Reduce time from intake to signed plan delivery
- Maintain compliance with clinical documentation standards
- Build scalable onboarding for new clinicians

**Pain Points:** Inconsistent plan quality, no oversight of AI usage, liability concerns without sign-off workflow

---

### Persona 3: The Patient

**Name:** Siddharth, 32, Product Manager  
**Context:** Active individual with shoulder injury. Wants a clear plan he can follow and share with his trainer.

**Jobs to be Done:**
- Understand his rehab programme clearly
- Share the plan with his trainer
- Know when to stop and seek help
- Feel confident the plan is clinically approved

**Pain Points:** Generic advice, confusing medical language, no trainer-compatible format

---

### Persona 4: The Gym Trainer

**Name:** Arjun, personal trainer  
**Context:** Trains clients at a PT gym. Some clients come with injury histories or post-surgery clearances.

**Jobs to be Done:**
- Know exactly what exercises are safe for the client
- Know when to stop and refer back to the physio
- Follow a clinician-endorsed programme without interpreting clinical language
- Understand progression criteria

**Pain Points:** Receiving vague verbal instructions, no written programme, fear of liability

---

## Functional Requirements

### F1 — Patient Intake

| ID | Requirement |
|---|---|
| F1.1 | Clinician can create a new patient case with demographics, plan type, and body region |
| F1.2 | System generates a secure, shareable intake URL per case |
| F1.3 | Patient can complete 6-step intake form without login |
| F1.4 | Steps: Basic Info, Injury Details, Medical History, Functional Limitations, Goals, Equipment |
| F1.5 | Intake includes validated pain score sliders (NRS 0-10) |
| F1.6 | Red flag screening: 5+ items, must be completed before submission |
| F1.7 | If red flags are flagged, case status is set to "Red flag review" and clinician is alerted |
| F1.8 | Intake completion is logged in audit trail |

### F2 — Clinician Dashboard

| ID | Requirement |
|---|---|
| F2.1 | Dashboard shows patient queue with status, risk, and last-updated |
| F2.2 | Metric cards: awaiting review, intakes completed, signed this month, red flag cases |
| F2.3 | Red flag cases are highlighted with alert styling |
| F2.4 | Each row has a contextual action button based on current status |
| F2.5 | Quick links to patient portal, trainer view, and intake form demos |

### F3 — AI Draft Generation

| ID | Requirement |
|---|---|
| F3.1 | Clinician can trigger AI draft generation only after intake is completed |
| F3.2 | Generation page shows intake completeness score and patient summary |
| F3.3 | AI generates: clinical summary, rehab goals, restrictions, phases, schedule, pain rules, instructions |
| F3.4 | Generated plan is marked as "draft" — not visible to patient |
| F3.5 | AI confidence score is shown and reflects intake completeness |
| F3.6 | Red flag items are surfaced prominently on generation page |
| F3.7 | Prominent disclaimer: plan not shared until clinician signs |

### F4 — Plan Editor

| ID | Requirement |
|---|---|
| F4.1 | 3-panel layout: intake reference (left), editable plan (centre), flags/actions (right) |
| F4.2 | All plan sections are editable as text inputs or textareas |
| F4.3 | Editable sections: clinical summary, rehab goals, restrictions, phases, schedule, pain rules, instructions, trainer notes |
| F4.4 | Left panel shows patient intake reference without leaving the editor |
| F4.5 | Right panel shows AI confidence, version, red flags, and action buttons |
| F4.6 | Save draft, preview PDF, and sign plan actions available at top and in right panel |

### F5 — Sign-Off

| ID | Requirement |
|---|---|
| F5.1 | 6-item checklist must be fully completed before sign button is enabled |
| F5.2 | Checklist covers: full review, summary accuracy, phase appropriateness, red flag handling, pain rules, clinical responsibility |
| F5.3 | Signature block shows clinician name, qualification, license, clinic, and date |
| F5.4 | On sign: plan status set to "signed", share IDs generated, audit log entry created |
| F5.5 | Success state shows patient portal link and trainer link with copy buttons |

### F6 — Patient Portal

| ID | Requirement |
|---|---|
| F6.1 | Accessible via unique share ID, no login required |
| F6.2 | Shows "signed by clinician" banner with clinician name and sign date |
| F6.3 | Displays: plan summary, goals, restrictions, weekly schedule, phase overview, pain rules, instructions, follow-up |
| F6.4 | Clinical language is simplified for patient audience |
| F6.5 | Download PDF button (mock in prototype) |
| F6.6 | Contact clinic button |

### F7 — Trainer View

| ID | Requirement |
|---|---|
| F7.1 | Accessible via unique trainer share ID, no login required |
| F7.2 | Shows "DO NOT" list prominently at top |
| F7.3 | Exercise table with sets, reps, rest, equipment, stop-if criteria |
| F7.4 | Pain rules clearly labelled as "Trainer Must Enforce" |
| F7.5 | "When to stop and refer back" section with numbered criteria |
| F7.6 | Clinic contact details and referral protocol |

### F8 — Audit Log

| ID | Requirement |
|---|---|
| F8.1 | All events are logged: intake created, submitted, draft generated, plan edited, signed, portal accessed |
| F8.2 | Each log entry has: timestamp, user, action, patient name, version, details |
| F8.3 | Audit log is read-only |
| F8.4 | System events (intake submission, red flag detection) are logged as "System" user |

---

## Non-Functional Requirements

### Security
- Intake links and portal links use opaque share IDs (not sequential patient IDs)
- No patient data visible before sign-off
- Future: all links should expire after 30 days
- Future: HTTPS + TLS everywhere

### Performance
- Time to first render < 1s on standard broadband
- AI draft generation simulated at 2.5s (real API target: < 5s)
- Build size < 500KB gzipped

### Accessibility
- All interactive elements must be keyboard accessible
- WCAG 2.1 AA colour contrast on all text elements
- Focus states visible on all form elements

### HIPAA Readiness (Future)
- All patient data must be encrypted at rest and in transit
- Audit log must be immutable and tamper-evident
- Data retention policies must be configurable per clinic
- BAA agreements required for production deployments

---

## AI Guardrails

1. AI never generates a plan that bypasses the intake completeness check
2. AI always includes pain rules and stop criteria
3. AI output is always labelled as "draft" and never directly visible to patients
4. Red flag symptoms in intake always surface as warnings in generated plan
5. AI confidence score is always shown to clinician — never hidden
6. Disclaimer is always appended to AI-generated content

---

## Success Metrics

| Category | Metric | Target |
|---|---|---|
| Clinician | Time from intake to signed plan | < 8 minutes |
| Clinician | Plan edit rate (% of AI content changed) | < 30% (quality proxy) |
| Patient | Portal open rate | > 70% |
| AI | Draft acceptance rate without major edits | > 60% |
| Business | Clinician retention at 90 days | > 75% |
| Safety | Red flag escalation rate | 100% (zero misses) |
| Compliance | Plans with complete sign-off | 100% |

---

## Risks and Mitigations

| Risk | Likelihood | Mitigation |
|---|---|---|
| Clinician over-trusts AI output | High | Mandatory 6-item checklist, prominent "AI Draft" labelling |
| Red flag missed in intake | Medium | Multiple red flag questions, automatic case flagging, audit log |
| Patient misinterprets plan | Medium | Simplified language, pain rules, contact clinic button |
| Trainer exceeds plan scope | Medium | Explicit DO NOT list, referral criteria, clinician contact |
| Data breach of patient info | Low | Share IDs, no login required for portal, future encryption |
| AI hallucination in plan | Low | Intake-grounded generation, editable content, sign-off required |
