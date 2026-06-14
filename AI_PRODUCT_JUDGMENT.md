# AI Product Judgment — RehabPlan AI

---

## Decision 1: The clinician signs — always, permanently

**What:** The mandatory sign-off workflow is not a temporary safety measure. AI generates the draft; the clinician reviews and signs. This is the permanent design.

**Why:** A physiotherapist who signs a rehabilitation plan takes medical-legal responsibility for its contents. That responsibility cannot be transferred to an AI system, regardless of how accurate the AI becomes. It is not a question of AI capability — it is a question of accountability structure in clinical practice.

Designing the product without a mandatory sign-off step would require arguing that the AI has taken on the legal and professional accountability that currently sits with the clinician. That argument is both legally wrong and clinically dangerous.

**What this reflects:** Some human-in-the-loop workflows are permanent, not transitional. In clinical contexts, legal accountability determines the design boundary. The AI earns time savings; the clinician retains accountability. That is the correct and permanent design.

---

## Decision 2: Red flag screening before AI generation, not after

**What:** The red flag screening step occurs before the AI generates a rehabilitation plan. If a patient presents with 5+ red flag items, the case is escalated to clinical review before any AI generation is triggered.

**Why:** A system that generates a plan first and then flags red flags has the wrong order. An AI-generated plan for a patient with undetected serious pathology could reinforce a clinician's tendency to proceed rather than escalate. The safety gate must precede the generation step so that the default for red flag cases is escalation, not plan generation.

This is a workflow design decision, not a model accuracy decision. Even if the AI were 99% accurate at identifying red flags within its generated content, the ordering would still be wrong — because the human review trigger must come before the AI output creates cognitive anchoring.

**What this reflects:** Safety gates in medical AI must come first in the workflow. Any architecture where a safety check follows an AI output creates risk, because the AI output influences the human's judgment before the safety check can.

---

## Decision 3: Three-panel editor over sequential review

**What:** The review interface shows the patient intake data, the editable plan, and AI flags simultaneously in a three-panel layout — not a sequential flow where the clinician sees the plan, then clicks to see the intake, then clicks to see flags.

**Why:** Clinical review quality degrades when the clinician has to switch contexts to verify something. If reviewing the plan requires navigating away from it to check the intake, clinicians will review less carefully. The three-panel layout makes the source material available without context switching.

This is a product design decision with direct implications for clinical safety: a clinician who can see the patient's goals and limitations while editing the plan is less likely to miss a misalignment between the plan and the patient's actual situation.

**What this reflects:** AI product review interfaces should be designed for high-quality human review, not just efficient human review. Speed and quality are not always aligned, and in high-stakes contexts, quality should win.

---

## Decision 4: Condition-specific templates would be the next development

**What:** The current product generates free-form plans from intake data. The next design step would be condition-specific plan templates (ACL, rotator cuff, lower back) that the AI uses as structural scaffolding.

**Why:** Experienced physiotherapists have strong mental models of what a plan for a specific condition should look like: the progression of exercise intensity, the phase structure, the expected timeline, the contraindications. These models exist in clinical literature and in expert consensus.

Using condition-specific templates as scaffolding would produce plans that are more consistent with clinical best practice, reduce the editorial changes clinicians need to make, and create a quality floor that free-form generation cannot guarantee.

**What this reflects:** Template-grounded generation is often better than fully free-form generation in domain-expert contexts. The domain expertise encapsulated in a well-designed template is difficult for a model to reproduce from prompting alone. Using templates explicitly is better than hoping the model has learned the same conventions.
