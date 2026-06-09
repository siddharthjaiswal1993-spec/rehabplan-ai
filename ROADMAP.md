# Product Roadmap — RehabPlan AI

## Phase 1: Clickable Prototype (Current)

**Status:** Complete  
**Goal:** Validate the full 9-step workflow with stakeholders, clinicians, and investors

### What's in Phase 1

- Complete React + TypeScript SaaS prototype
- 13 routes covering the full clinical workflow
- Mock data for 5 patients across all status states
- Clinician dashboard with patient queue and metrics
- 6-step patient intake form with red flag screening
- AI draft generation (simulated with 2.5s delay)
- 3-panel plan editor with intake reference
- 6-item sign-off checklist and signature block
- PDF preview page with clinic header and plan content
- Read-only patient portal (no auth)
- Trainer-facing view with exercise table
- Audit log with all events
- Settings for clinic and clinician profile
- 5 documentation files

### Phase 1 Limitations

- No backend — all data is in-memory mock data
- No real AI — responses are template-generated
- No authentication
- No real PDF generation or email delivery
- No persistence between sessions

---

## Phase 2: Functional MVP

**Timeline:** 8-12 weeks after Phase 1 validation  
**Goal:** Working product that a single clinic can use end-to-end

### Core Infrastructure

- **Supabase** for auth, database, and row-level security
- **Clerk** or Supabase Auth for clinician login
- **Anthropic Claude API** for real AI plan generation
- **React PDF / PDF-lib** for actual PDF generation
- **Resend / Postmark** for email delivery (intake links, plan delivery)

### New Features

| Feature | Description |
|---|---|
| Real auth | Clinician login, password reset, invite team members |
| Real database | All data persisted in Supabase |
| Real AI drafts | Claude API called with structured intake data as context |
| PDF generation | Actual downloadable PDFs with clinic branding |
| Email delivery | Auto-send intake links and signed plans via email |
| Plan versioning | Track edits between draft and signed versions |
| Patient outcome questionnaire | 2-week, 4-week follow-up questions sent automatically |

### Technical Architecture (Phase 2)

```
Frontend: React + TypeScript + Vite
Backend: Supabase (Postgres + Auth + Edge Functions)
AI: Anthropic Claude 3.5 Sonnet (via Edge Function)
PDF: React PDF (serverless generation)
Email: Resend API
File Storage: Supabase Storage (signature images)
Hosting: Vercel or Netlify
```

---

## Phase 3: Clinic-Ready

**Timeline:** 4-6 months post-MVP  
**Goal:** Production-ready product suitable for multi-clinician clinics

### Features

| Feature | Description |
|---|---|
| Multi-clinician | Per-clinic user management, role-based access |
| Subscription billing | Stripe integration, per-clinician pricing |
| Plan templates | Clinic-specific editable templates per plan type |
| Outcome tracking | Auto-send outcome questionnaires, trend charts |
| Progress photos | Optional patient-uploaded progress images |
| Bulk operations | Batch intake links, status updates |
| EHR export | HL7 FHIR-compatible export of plan and intake data |
| Custom branding | Clinic logo, colours, and letterhead in PDFs |
| Analytics dashboard | Plan delivery time, edit rates, patient engagement |
| Two-factor auth | TOTP or SMS for clinician accounts |

### Compliance Milestones

- SOC 2 Type 1 audit
- HIPAA BAA available for US customers
- Data residency options (AU, EU, US)
- Penetration test + vulnerability disclosure policy

---

## Phase 4: Advanced AI Rehab Intelligence

**Timeline:** 12+ months  
**Goal:** Differentiated AI capabilities that make the product defensible

### Features

| Feature | Description |
|---|---|
| Outcome-informed AI | AI improves drafts based on anonymised outcome data across the platform |
| Adaptive plans | Plan automatically suggests progressions based on patient self-reported progress |
| Injury pattern recognition | AI identifies common presentation patterns and suggests relevant protocols |
| Benchmark comparisons | "Patients similar to this one typically recover in X weeks" |
| Exercise video library | Embedded demonstration videos linked to each exercise |
| Wearable integration | Optional sync from Garmin/Apple Health for activity data |
| Multilingual plans | Auto-translate patient portal content |
| Telehealth integration | In-app video consultation booking linked to plan review schedule |

### Research Partnerships (Phase 4)

- Partner with university physio departments for evidence validation
- Publish anonymised outcome data to contribute to rehabilitation research
- Develop condition-specific plan protocols (ACL, rotator cuff, post-TKR, etc.)

---

## Pricing Model (Indicative)

| Plan | Target | Price |
|---|---|---|
| Solo | Single clinician | $99/month |
| Clinic | Up to 5 clinicians | $349/month |
| Enterprise | 6+ clinicians | Custom |

All plans: Unlimited patients, unlimited plan generations, full audit trail, PDF generation, email delivery.

---

## Key Risks

| Risk | Mitigation |
|---|---|
| Regulatory classification as medical device | Engage clinical legal counsel in Phase 2; maintain "decision support" positioning |
| AI liability | Mandatory clinician sign-off, prominent disclaimers, audit trail |
| Low clinician adoption | Direct sales to clinic owners; demo with real workflow savings |
| Competition from EHR vendors | Focus on workflow quality and AI precision, not feature breadth |
| Patient data breach | SOC 2, pen testing, encryption at rest and in transit |
