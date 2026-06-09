# Demo Script — RehabPlan AI

**Audience:** Investors, physiotherapy clinic owners, clinical advisors  
**Duration:** 10-12 minutes  
**Prerequisite:** Local server running at `npm run dev` or live deployment

---

## Setup Before the Demo

1. Open the app at `http://localhost:5173`
2. Have these tabs ready:
   - Tab 1: `/dashboard`
   - Tab 2: `/intake/case-1` (patient view)
   - Tab 3: `/portal/portal-vikram-abc123` (patient portal)
   - Tab 4: `/trainer/trainer-vikram-xyz789` (trainer view)
3. Keep audit log at `/audit` ready for the end

---

## Step 1: Open with the Problem (No Screen Yet)

*Say:*

"Physiotherapists spend 30 to 45 minutes writing structured rehabilitation plans for every new patient. Most of them are using Word templates or writing from scratch each time. The plan needs to be personalised, clinically accurate, properly formatted for the patient AND their trainer, and legally signed. There is no tool that makes this easy — until now."

"RehabPlan AI is an AI-powered clinical workflow tool. The AI drafts the plan — but the clinician reviews, edits, and signs it before any patient ever sees it. Let me show you the full workflow."

---

## Step 2: The Clinician Dashboard (Tab 1: `/dashboard`)

*Navigate to the dashboard.*

*Say:*

"This is the clinician dashboard for Dr. Priya Sharma at MotionCare Rehab Clinic. She has 5 active patient cases. Notice the metrics at the top — 1 case awaiting review, 1 intake completed and ready for AI drafting, and critically — 2 red flag cases that require urgent clinical review before anything else happens."

"The red flag alert is prominent because patient safety is the first design principle. We'll come back to that."

*Point to the patient queue table.*

"Every case shows the patient, plan type, body region, current status, and risk level. The action button changes based on where the case is in the workflow — so the clinician always knows exactly what to do next."

**Key point to emphasise:** The workflow is linear and guided. No confusion about next steps.

---

## Step 3: The Patient Intake Form (Tab 2: `/intake/case-1`)

*Navigate to the intake form.*

*Say:*

"When a clinician creates a new patient, they send a secure link to the patient. The patient doesn't need to create an account. They open this 6-step intake questionnaire."

*Walk through the steps quickly:*

- "Step 1 is basic information — name, age, occupation, activity level."
- "Step 2 captures their symptoms — they click the ones that apply — plus pain scores using sliders. Current pain, worst pain, best pain."
- "Step 3 is medical history — previous surgeries, medications, relevant conditions."
- "Step 4 is functional limitations — what can't they do because of this injury."
- "Step 5 is goals — what do they want to achieve and when."
- "Step 6 is equipment and availability — how many days a week, how long per session, gym access, trainer."

*Navigate to Step 6 and show the red flag section.*

"At the end of Step 6, there's a mandatory red flag screening. These are the questions that matter most clinically. If the patient ticks any of these, the case is immediately flagged for urgent review. The AI cannot generate a plan until the clinician acknowledges the flags. This is a deliberate safety constraint."

**Key point to emphasise:** The intake is structured, not a free-text form. Every field maps directly to plan generation inputs.

---

## Step 4: The Flagged Case (Dashboard or `/cases/case-4`)

*Navigate to Case 4 — Rohan Mehta.*

*Say:*

"Here's a real example. Rohan Mehta reported tingling down his left arm and sudden weakness. Those are two red flags that could indicate cervical radiculopathy or something more serious. The system flagged this immediately."

*Show the red banner at the top of the case.*

"The case detail page shows the red flag banner prominently, lists the specific symptoms that were flagged, and requires the clinician to review before any plan generation. The audit log records the detection event with timestamp and details."

"We're not suppressing red flags to make the workflow faster. We're escalating them to the top."

---

## Step 5: Generating the AI Draft (`/cases/case-1/generate`)

*Navigate to Generate Draft for Case 1 — Siddharth Jaiswal.*

*Say:*

"Siddharth has completed his intake — no red flags. The clinician can now generate the AI draft. This page shows the patient summary, intake completeness, and expected AI confidence before generating."

*Point to the disclaimer.*

"Notice the amber banner: 'This AI draft will not be shared with the patient until reviewed, edited, and signed by a licensed clinician.' This is non-negotiable — it's baked into the design."

*Click Generate.*

"The AI analyses the intake data — symptoms, pain scores, medical history, goals, availability — and generates a structured plan in about 2-3 seconds."

**Key point to emphasise:** The AI is drafting from structured data, not free text. Every output section maps to intake inputs.

---

## Step 6: The Plan Editor (`/cases/case-2/editor`)

*Navigate to the Plan Editor for Case 2 — Anita Desai (which already has a draft).*

*Say:*

"This is the plan editor. Three panels."

*Point to left panel:*

"On the left — the patient's intake reference. Pain scores, symptoms, primary goal, availability. The clinician can reference this without leaving the editor."

*Point to centre:*

"In the centre — every section of the AI-generated plan is editable. Clinical summary, rehab goals, restrictions, phase plan, weekly schedule, pain rules, patient instructions, trainer notes. Nothing is locked. The clinician has full control."

*Point to right panel:*

"On the right — AI confidence score, version number, red flag status, and action buttons. Everything the clinician needs to decide what to do next."

*Edit one field briefly.*

"I'll change a word in the clinical summary here. The edit is immediate. When satisfied, they click Save Draft or go straight to Sign Plan."

---

## Step 7: The Sign-Off (`/cases/case-2/sign`)

*Navigate to Sign-Off.*

*Say:*

"This is the most important screen in the product. Before a plan can be signed, the clinician must complete a 6-item checklist."

*Read the items:*

"Reviewed the full draft. Verified the clinical summary. Confirmed phase progressions are appropriate. Addressed all red flag notes. Confirmed pain rules are appropriate. And — most importantly — accepted full clinical responsibility."

"All 6 must be checked. The sign button is disabled until every item is ticked. This is the accountability layer. The AI suggested — the clinician decided."

*Check all boxes and show the sign button becoming enabled.*

"When signed, the plan is locked. A patient portal link and trainer link are generated instantly."

---

## Step 8: The Patient Portal (Tab 3: `/portal/portal-vikram-abc123`)

*Switch to Tab 3.*

*Say:*

"This is what the patient sees. It's a read-only, shareable web page. No app download, no login. The green banner at the top says — this plan was reviewed and signed by Dr. Priya Sharma."

*Scroll through:*

"Goals written in plain language. Weekly schedule. Phase breakdown. Pain rules prominently displayed. And at the bottom, a contact clinic button. The patient always knows how to reach their clinician."

"This is the end of the delivery workflow. From intake submission to signed plan in under 8 minutes."

---

## Step 9: The Trainer View (Tab 4: `/trainer/trainer-vikram-xyz789`)

*Switch to Tab 4.*

*Say:*

"Vikram Singh's trainer also gets a separate link. This is the trainer-facing view — designed for a gym professional, not a clinician."

*Point to the DO NOT list.*

"First thing the trainer sees — the DO NOT list. Restrictions in plain language. Then the clinician's notes specifically for the trainer."

*Scroll to the exercise table.*

"And the exercise table — sets, reps, rest, equipment, and for every exercise — 'stop if'. The trainer always knows when to call the physio."

"This solves a real problem: trainers often get verbal instructions and nothing in writing. Now they have a clinician-signed document that tells them exactly what to do and when to stop."

---

## Step 10: The Audit Log (`/audit`)

*Navigate to the audit log.*

*Say:*

"Every single action in the system is logged. Intake link created. Patient intake submitted. Red flags detected. AI draft generated. Plan signed. Portal link created."

"Every entry has a timestamp, the user who performed the action, the patient name, and details. This is immutable — it can't be edited or deleted."

"For clinics, this is compliance documentation. For us as a product, it's the evidence that AI is being used responsibly — not autonomously."

---

## Closing (30 seconds)

*Say:*

"That's the full workflow. Patient intake to signed, delivered rehab plan. AI does the authoring — the clinician does the judgment."

"We're solving a real problem for physiotherapists who spend hours on documentation instead of patient care. We're doing it without removing clinical accountability — we're actually enforcing it."

"The market is every rehab clinic, sports physio, and PT gym that sees patients with injury histories. In India alone, that's tens of thousands of clinicians."

---

## Common Questions and Answers

**Q: What if the AI generates something clinically incorrect?**  
A: The clinician reviews every section before signing. The 6-item checklist explicitly requires confirming that all content is appropriate. The clinician takes full responsibility — the AI is a drafting assistant, not an autonomous decision-maker.

**Q: Is this a medical device?**  
A: No — it is a clinical decision-support tool. It does not diagnose, prescribe, or treat. It helps a clinician author a document faster. The clinician signs and delivers the plan.

**Q: What data does the AI see?**  
A: The intake form data only — symptoms, pain scores, history, goals, and availability. No imaging, no lab results, no diagnostic data. In Phase 2, this would be sent to the Claude API with structured context prompts.

**Q: What happens if a patient submits a red flag?**  
A: The case is immediately flagged. The AI draft cannot be generated until the clinician explicitly acknowledges the red flags. The plan, if generated, includes warning notes. The audit log records the detection.

**Q: How does a clinician sign off legally?**  
A: The sign-off includes the clinician's name, qualification, license number, and date. In Phase 2, this would be integrated with a wet-ink or electronic signature service for legal admissibility.

**Q: How does pricing work?**  
A: Subscription per clinician per month. Initial target is $99/month for solo, $349/month for small clinics. See ROADMAP.md for full pricing model.
