# RehabPlan AI

**Clinical workflow prototype — AI drafts the plan, the clinician owns it.**

**Status:** Prototype · Lovable · Mock patient data and synthetic clinical scenarios

A high-fidelity clinical workflow prototype for physiotherapy and rehabilitation clinics. AI generates structured rehab plan drafts — clinicians review, edit, and sign them before any patient ever sees the content.

Live reference: https://plan-artisan-ai.lovable.app

---

## The Problem

Physiotherapists spend 30-45 minutes writing structured rehabilitation plans for every new patient. These plans need to be:

- Clinically accurate and evidence-informed
- Personalised to the patient's history, goals, and capacity
- Formatted for patients, trainers, and clinic records
- Legally signed by the treating clinician
- Safely escalated when red flag symptoms are present

Most clinicians do this manually using Word documents, templates, or nothing at all. There is no structured, AI-assisted workflow that preserves full clinical control.

---

## Target Users

| Persona | Role | Job to be Done |
|---|---|---|
| Physiotherapist | Primary clinician | Generate, review, sign, and deliver rehab plans efficiently |
| Rehab Clinic | Practice owner | Standardise plan quality across clinicians, reduce admin time |
| Sports Rehab Professional | Sports physio / PT | Create athlete-specific plans with trainer-facing outputs |
| PT Gym with Clinical Oversight | Gym with physio services | Deliver clinically-signed gym plans to members with injury history |

---

## Core Workflow (9 Steps)

1. **Clinician creates patient case** — enters demographics, selects plan type and body region
2. **Intake link generated** — secure, shareable link sent to patient
3. **Patient completes 6-step intake** — symptoms, pain scores, history, limitations, goals, equipment
4. **Red flag screening** — 5+ red flag items automatically flagged for urgent clinical review
5. **Clinician reviews intake** — intake summary, completeness, risk level visible in dashboard
6. **AI draft generated** — clinician triggers generation; AI produces structured plan in ~2.5 seconds
7. **Clinician reviews and edits** — 3-panel editor with intake reference, editable plan, and AI flags
8. **Sign-off checklist** — 6-item mandatory checklist + clinician signature block
9. **Plan delivered** — signed PDF, patient portal link, trainer link generated

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS v3 |
| Routing | React Router v7 |
| UI Components | Radix UI primitives |
| Icons | Lucide React |
| Data | Mock data (no backend required) |
| Deployment | Vite build to static hosting |

---

## How to Run Locally

```bash
git clone https://github.com/siddharthjaiswal1993-spec/RehabPlan-AI.git
cd RehabPlan-AI
npm install
npm run dev
```

Opens at: http://localhost:5173

---

## Main Routes

| Route | Page | Auth | Description |
|---|---|---|---|
| `/` | Landing | No | Product landing page with CTAs |
| `/dashboard` | Dashboard | Clinician | Patient queue, metrics, quick actions |
| `/patients/new` | New Patient | Clinician | Create patient and generate intake link |
| `/intake/:caseId` | Intake Form | Patient (no auth) | 6-step patient intake questionnaire |
| `/cases/:caseId` | Case Detail | Clinician | Full case view with timeline and actions |
| `/cases/:caseId/generate` | Generate Draft | Clinician | AI draft generation with safety checks |
| `/cases/:caseId/editor` | Plan Editor | Clinician | 3-panel plan editing interface |
| `/cases/:caseId/sign` | Sign-Off | Clinician | 6-item checklist + signature block |
| `/cases/:caseId/pdf` | PDF Preview | Clinician | Print-ready plan with all sections |
| `/portal/:shareId` | Patient Portal | Patient (no auth) | Read-only signed plan for patient |
| `/trainer/:shareId` | Trainer View | Trainer (no auth) | Trainer-facing plan with exercise table |
| `/settings` | Settings | Clinician | Clinic and clinician profile management |
| `/audit` | Audit Log | Clinician | Immutable audit trail of all actions |

### Demo Links

- Clinician Dashboard: `/dashboard`
- Patient Intake (Case 1): `/intake/case-1`
- Signed Patient Portal (Vikram Singh): `/portal/portal-vikram-abc123`
- Trainer View (Vikram Singh): `/trainer/trainer-vikram-xyz789`
- Red Flag Case: `/cases/case-4`

---

## 10 Product Safety Principles

1. **AI drafts, clinicians decide** — no plan is delivered without clinician sign-off
2. **Red flag escalation** — 5+ symptoms trigger immediate case flagging before AI draft is allowed
3. **6-item sign-off checklist** — all items must be confirmed before a plan can be signed
4. **Audit trail** — every action is logged with timestamp, user, version, and details
5. **No patient visibility before sign-off** — plans are invisible to patients until signed
6. **Pain rules in every plan** — AI always generates stop/modify rules based on intake data
7. **Clinical disclaimer on every output** — mandatory disclaimer on all patient-facing content
8. **Trainer-specific safety notes** — trainer views always include referral criteria
9. **Intake completeness gating** — AI confidence score reflects data quality
10. **Version control** — every plan has a version number for audit and continuity

---

## Future Roadmap

See ROADMAP.md for full phased plan.

**Phase 2 (Functional MVP):** Supabase auth + database, real AI via Claude API, email delivery, PDF generation

**Phase 3 (Clinic-Ready):** Multi-clinician, billing, patient outcome tracking, EHR integration hooks

**Phase 4 (Advanced AI):** Outcome prediction, adaptive plan adjustments, population-level analytics

---

## Demo Patients

| Patient | Case | Plan Type | Status | Notes |
|---|---|---|---|---|
| Siddharth Jaiswal, 32M | case-1 | 6-Month Rehab Plan | Intake Completed | Right shoulder, knee, ankle — ready for AI draft |
| Anita Desai, 41F | case-2 | Physio Rx | Awaiting Review | Lower back — AI draft generated, pending sign-off |
| Vikram Singh, 28M | case-3 | Gym / Trainer Plan | Signed | Post-ACL reconstruction — fully signed and delivered |
| Rohan Mehta, 36M | case-4 | 6-Month Rehab Plan | Red Flag Review | Neck pain + tingling — red flags flagged, urgent review |
| Meera Iyer, 52F | case-5 | Physio Rx | Signed | Post-ORIF ankle — fully signed and delivered |

---

## Build / Maintain / Improve / Kill

**Build** — Real Claude API integration for plan generation and Supabase auth with a database-backed audit trail. The current prototype is fully front-end with mock data; production requires a persistent, auditable record of every plan version and clinician action.

**Maintain** — The mandatory clinician sign-off workflow. It is not an optional step and must not be bypassed for any reason, including speed or convenience. This is the medical-legal boundary the product exists to enforce.

**Improve** — Condition-specific plan templates. The current AI generates free-form plans from intake data. Structured scaffolding (ACL, rotator cuff, lower back) would improve clinical consistency, reduce required editorial changes, and create a quality floor that free-form generation cannot guarantee.

**Kill** — Any feature that routes a plan to a patient before the clinician sign-off step is complete. The prototype enforces this with a visibility gate. A production system must enforce it with an access control layer, not just a UI convention.

---

## What I Built

| Artifact | Description |
|---|---|
| Deployed clinical prototype | Full workflow prototype at plan-artisan-ai.lovable.app — 13 routes covering patient intake, AI draft generation, 3-panel editor, sign-off checklist, PDF output, patient portal, and trainer view |
| Standard portfolio docs | PORTFOLIO_AUDIT, PRODUCT_THESIS, WHAT_I_BUILT, OUTCOME_MODEL, AI_PRODUCT_JUDGMENT |

---

## Disclaimer

This is a prototype demonstration using synthetic patient data and mock clinical scenarios. RehabPlan AI is a clinical decision-support tool and does not replace in-person assessment, diagnosis, or licensed clinical judgment. All plans must be reviewed and signed by a qualified clinician before delivery.
