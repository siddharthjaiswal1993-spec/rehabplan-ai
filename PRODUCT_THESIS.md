# Product Thesis — RehabPlan AI

---

## The Bet

Clinical documentation is one of the highest-friction, lowest-value-added activities in physiotherapy practice. Physiotherapists spend 30–45 minutes writing structured rehabilitation plans for every new patient — plans that follow a consistent structure, draw on a finite set of clinical knowledge, and are written largely from scratch each time.

AI is well-positioned to draft these plans. The bet: a workflow that uses AI to generate a structured plan draft from patient intake data, with a mandatory clinician review and sign-off step, will reduce documentation time while maintaining clinical safety and quality.

---

## The Problem

Physiotherapists face a documentation burden that compounds across a full clinical day. A physiotherapist seeing 8–10 new patients per week spends 4–8 hours per week writing plans — roughly one full clinical session. That time has an opportunity cost measured in patient capacity.

The existing tools do not help. Most clinics use Word document templates, with the same sections filled in manually each time. The structure is consistent; the generation is not automated.

The constraint: clinical documentation in any healthcare context carries safety and liability implications. A plan that contains incorrect advice — a contraindicated exercise, a missed red flag, a misdirected escalation — can harm a patient. Any AI tool in this context must preserve the clinician's review and judgment as a mandatory step, not an optional one.

---

## Why Clinician-in-the-Loop Is the Design Principle

The clinical workflow prototype is designed around one non-negotiable constraint: **the clinician reviews and signs before any patient sees the content.**

This is not a safety hedge on uncertain AI quality. It is the correct model for clinical practice, permanently.

A physiotherapist who signs a rehab plan takes medical-legal responsibility for its content. That responsibility cannot be transferred to an AI system. The clinician's review is not a temporary step that gets removed when the AI is "accurate enough" — it is a permanent feature of how clinical judgment works.

The product design reflects this: the AI generates a draft, the clinician reviews with the intake data visible in the same interface, the sign-off checklist enforces specific review criteria, and the clinician's signature creates the accountable record. The AI makes the documentation faster; the clinician makes it trustworthy.

---

## The Wedge and Expansion Path

Physiotherapy rehab plans are the wedge because:
- The documentation structure is highly consistent across cases
- The clinical knowledge required is well-defined and bounded
- The time savings are immediate and measurable
- The review workflow is straightforward for a single clinician

The expansion motion is into adjacent clinical documentation: initial assessment notes, progress notes, discharge summaries, referral letters. Each requires the same review model and builds on the same patient data model.

Further out: multi-practitioner clinics, clinic chains, and integration with practice management software (Cliniko, Nookal, Jane App) that would close the loop from patient intake through plan delivery through billing.

---

## The Broader Thesis

Healthcare AI has had more failures than successes at the product level, primarily because of two mistakes: building AI that replaces clinician judgment rather than augmenting it, and underestimating the governance and liability requirements of clinical contexts.

The correct product model is documentation assistance, not clinical decision making. Generating a structured draft from structured intake data is a form processing task that AI handles well. Reviewing that draft for clinical appropriateness is a judgment task that requires a qualified clinician. Designing cleanly around that boundary is the entire product philosophy.
