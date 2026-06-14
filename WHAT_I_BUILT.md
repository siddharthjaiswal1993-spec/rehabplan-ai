# What I Built — RehabPlan AI

---

## What Exists

A working React + Vite prototype demonstrating the complete 9-step clinical workflow from patient intake to signed plan delivery. Deployed at https://plan-artisan-ai.lovable.app.

---

## Core Documents

| File | Contents |
|---|---|
| `README.md` | Product overview, workflow, tech stack, demo routes |
| `AI_WORKFLOW.md` | AI generation workflow, prompt design, red flag detection |
| `DATA_MODEL.md` | Patient case, intake, plan, and sign-off data schemas |
| `DEMO_SCRIPT.md` | Structured demo walkthrough |
| `PRODUCT_REQUIREMENTS.md` | Functional requirements and acceptance criteria |
| `ROADMAP.md` | Phased roadmap from prototype to production integrations |

---

## Standard Portfolio Documents

| File | Contents |
|---|---|
| `PORTFOLIO_AUDIT.md` | Honest evaluation of completeness, strengths, and what's missing |
| `PRODUCT_THESIS.md` | The core bet, problem framing, and strategic rationale |
| `WHAT_I_BUILT.md` | This file |
| `OUTCOME_MODEL.md` | How success is measured |
| `AI_PRODUCT_JUDGMENT.md` | AI-specific product decisions and the reasoning behind them |

---

## The 9-Step Workflow (Implemented in Prototype)

1. Clinician creates patient case
2. Intake link generated and shared with patient
3. Patient completes 6-step structured intake
4. Red flag screening (5+ items → escalation flag)
5. Clinician reviews intake summary
6. AI generates draft plan (~2.5 seconds)
7. Clinician reviews in three-panel editor (intake / plan / AI flags)
8. Sign-off checklist (6 mandatory items + signature)
9. Signed PDF, patient portal link, and trainer link generated

---

## Prototype Routes

| Route | Description |
|---|---|
| `/dashboard` | Clinician dashboard with active cases and plan status |
| `/cases/new` | Create new patient case |
| `/intake/[id]` | Patient-facing intake form (6 steps) |
| `/cases/[id]` | Case detail with intake review and AI generation trigger |
| `/plans/[id]/edit` | Three-panel plan editor |
| `/plans/[id]/signoff` | Sign-off checklist and signature |
| `/plans/[id]/view` | Signed plan view and delivery links |

---

## Key Design Decisions

**Three-panel editor** — intake data, editable plan, and AI flags visible simultaneously. Clinicians need the source material visible while editing; context switching kills review quality.

**Red flag screening before AI generation** — safety gates precede AI output, not follow it. The architecture reflects the clinical risk hierarchy.

**Mandatory 6-item sign-off checklist** — not a single "approve" button. Each item on the checklist is a specific review task. This makes accountability explicit and consistent.
