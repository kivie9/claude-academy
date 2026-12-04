# 1.1 — Deployment decision framework
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Deployment Architecture · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/deployment-architecture/486595
- **Bản tiếng Anh nguyên gốc:** [`01-deployment-decision-framework.en.md`](./01-deployment-decision-framework.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> ═══ HERO ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 1 OF 5 · DEPLOYMENT ARCHITECTURE

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## One decision shapes the entire engagement
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson you can recommend a deployment path for any client profile and defend it on billing, auth, compliance, and capability grounds.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ TOPIC 1 ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Why this decision is hard to reverse

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The path sets the rails before anyone writes a prompt
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Where the client's Claude Code traffic runs determines who bills them, how users authenticate, where usage data lands, and which features exist at all.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **Procurement** signs against the billing route
> - **Security** reviews the auth model
> - **Finance** builds chargeback on the cost-tracking surface

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reversing the path after rollout means re-running all three workstreams, which is why on a standard 30-day activation this recommendation lands in **pre-kickoff**, the two weeks before Day 0, alongside the security questionnaire and org-level setup, not in a mid-engagement change request. Treat it the way you'd treat a platform selection in any modernization engagement: a one-way door unless someone pays to walk back through it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Working rule

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The client's **existing cloud commitments and compliance posture** pick the path. Your job is to surface them before the client picks by default.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **The four paths**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ TOPIC 2 ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **Why this decision is hard to reverse**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The four paths

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Same Claude Code, four different rails
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The CLI is identical on every path. What changes is everything around it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude for Enterprise (direct)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Anthropic's recommended default. Seat-based contract, **SSO and domain capture**, role-based permissions, managed policy settings, compliance API. The only path that bundles Claude on the web and the only path eligible for **zero data retention**. Auth is Claude.ai SSO; cost tracking lives in the usage dashboard.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Amazon Bedrock

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Model traffic stays inside the client's AWS account. PAYG billing through AWS, so spend burns down **existing AWS commitments**. Auth via IAM or Bedrock API keys, audit via CloudTrail, cost tracking in Cost Explorer, content filtering via Bedrock Guardrails. The client owns model enablement per account and region.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Google Vertex AI

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> GCP-native equivalent. Billing through GCP, auth via **GCP credentials** and Application Default Credentials, IAM roles, Cloud Audit Logs. Model access is requested per project through Model Garden and can take 24 to 48 hours to approve, which matters for activation timelines. Supports global, multi-region, and regional endpoints.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 04

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Microsoft Foundry

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Azure-native path. Billing through Azure, auth via API key or **Microsoft Entra ID**, RBAC policies, Azure Monitor. The client provisions Claude model deployments in the Foundry portal. One nuance to know cold: Foundry requests route to Anthropic-operated infrastructure, unlike Bedrock and Vertex. That changes the data residency conversation, and Lesson 3.5 covers how.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **The decision drivers**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ TOPIC 3 ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **The four paths**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The decision drivers

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Four questions, asked in this order
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Work through these in discovery. The client's answers do the narrowing.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Where do cloud commitments sit?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A committed-spend agreement the client needs to burn down, an AWS EDP (Enterprise Discount Program), GCP CUD (Committed Use Discount), or Azure MACC (Microsoft Azure Consumption Commitment), is the single strongest pull toward the matching cloud path. Spend that counts against the commitment is money the client considers already spent. Ask procurement, not just IT.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> How does procurement want to buy?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Seat-based subscription through a new Anthropic contract, or PAYG through a cloud marketplace vendor they already have on paper? Many enterprises can approve marketplace spend in days and a new vendor in months. This decides timelines as much as architecture.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What does the compliance posture demand?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> If the client requires **zero data retention**, that is Enterprise direct only. If they require traffic to stay inside their own cloud tenancy and regions, that points to Bedrock or Vertex. Get the security questionnaire early; Lesson 3.5 gives you the answers it will ask for.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Who manages users and budgets?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Enterprise direct gives admins seat management, managed policy settings, and a usage dashboard out of the box. On the cloud paths the client builds the equivalent from IAM plus cloud cost tooling, or adds an **LLM gateway** for central auth and budgets. That gateway pattern is Lesson 3.4.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **The trade-off to name out loud**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ TOPIC 4 ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **The decision drivers**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The trade-off to name out loud

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Cloud-native control, or the full product
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Every path recommendation is a trade. Saying the trade explicitly is what separates a recommendation from a preference.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Cloud provider paths

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The client's perimeter, the client's tooling

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Traffic and billing inside infrastructure the client already governs. IAM they already audit, cost tooling finance already uses, commitments procurement already signed. The cost: no bundled Claude on the web, no ZDR, and a handful of capability gaps you will flag in Lesson 3.2. Two consequences hit the activation directly:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **Own model version pinning:** unpinned aliases resolve to defaults that can lag new releases or break users when a model isn't enabled in their account yet; pin versions in managed settings before rollout
> - **Build the usage dashboard:** cost reporting gets assembled from Cost Explorer, GCP Billing, or Azure Cost Management, or centralized through the gateway pattern in Lesson 3.4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude for Enterprise direct

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The full surface, managed by Anthropic

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> One subscription covers Claude Code and Claude on the web, with SSO, seat management, managed settings, compliance API, and ZDR eligibility. The cost: a new vendor relationship, seat-based pricing rather than committed-spend burn-down, and model traffic to Anthropic's platform rather than the client's own tenancy.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> From decision to Day -14

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The recommendation writes your pre-kickoff checklist
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> On a 30-day activation, pre-kickoff runs from Day -14 to Day 0. Each path puts different blockers on that list, and some have lead times you cannot compress.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Enterprise direct

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Identity is the long pole

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **Configure** SSO and domain capture with the client's IdP team
> - **Map** seat list and role assignments
> - **Apply** managed policy settings
> - **Submit** ZDR enablement request to the Anthropic account team if required; it is confirmed per organization

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Amazon Bedrock

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Account plumbing, mostly same-day

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **Submit** use-case form per AWS account (access is immediate)
> - **Create** IAM policy for model invocation and inference profiles
> - **Enable** Claude models in target regions
> - **Pin model IDs** in shared settings before anyone installs

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Google Vertex AI

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> File the access request on Day 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **Enable** Vertex AI API on the project
> - **Request** Claude access in Model Garden (approval can take **24 to 48 hours**)
> - **Confirm** quota in the target region
> - **Pin** model IDs in shared settings

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The approval wait is the reason this can't start the week of kickoff.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Microsoft Foundry

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Provision deployments, fix the versions

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **Provision** Foundry resource
> - **Create** Claude model deployments with **fixed versions** rather than auto-update
> - **Agree** Entra ID roles or API key handling with the identity team
> - **Pin** deployment names in settings

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Scenario: make the call**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ TOPIC 5: SCORED SCENARIO ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **The trade-off to name out loud**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Scenario · Make the call

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Meridian Capital wants a recommendation by Friday
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A financial services client, 800 developers, is activating Claude Code. You lead the deployment workstream. Four decisions, eight points. Choices have consequences.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Simulation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Meridian Capital · Deployment workstream

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You're in the room now. **Click a card to commit to a choice.** Choices lock, consequences land, and the credibility meter travels with you. Green is a strong call, orange is defensible, grey costs you the room.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Credibility · **0** / 8

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> STEP 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 1 of 4 · Discovery call

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You have 30 minutes with the client's platform lead and a procurement manager. **What do you pin down first?**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Seat count and rollout phasing

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> How many of the 800 developers need access in wave one, and on what timeline.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Cloud commitments and buying route

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Whether an EDP, CUD, or MACC exists, and whether procurement prefers marketplace spend or a new vendor contract.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> IDE standards and repo structure

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Which editors the teams use and how their monorepo is laid out, so setup guidance is ready.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> STEP 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 2 of 4 · The recommendation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Procurement confirms a **three-year AWS EDP with significant unburned commitment**, and the CFO wants AI spend counted against it. The security review is still pending. What goes in your recommendation draft?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Bedrock, conditional on the security review

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> EDP burn-down plus AWS-native IAM and CloudTrail fit their stated priorities. Flag that the pending review could still change the call.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Enterprise direct

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Strongest admin controls, bundled web access, and ZDR eligibility. Recommend it as the premium option despite the EDP.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Microsoft Foundry

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Their identity stack is Entra ID, so the Azure path gives the cleanest authentication story.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> STEP 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 3 of 4 · The CISO pushes back

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In the review meeting the CISO asks: **"Can we get zero data retention on Bedrock?"** The room looks at you.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "Yes, ZDR applies on every path"

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reassure the room that Anthropic's zero data retention covers Claude Code wherever it runs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "No. On Bedrock, retention is governed by AWS"

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Anthropic ZDR is an Enterprise-direct capability. On Bedrock, inference runs in their AWS account, so retention and encryption follow AWS policies they already control.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "Let me take that away and confirm"

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Park the question and follow up with the Anthropic account team after the meeting.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> STEP 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 4 of 4 · The CIO's last question

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The CIO is ready to sign off on Bedrock but asks: **"What are we giving up versus going direct?"**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Keep it commercial

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Explain the billing difference: PAYG burn-down instead of seats, and a usage dashboard they'll have to build from AWS tooling.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "Functionally nothing"

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The CLI is the same binary on every path, so the developer experience is identical. Keep the momentum toward sign-off.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Name the parity gaps

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> No bundled Claude on the web, no Anthropic ZDR, WebSearch unavailable, and the client owns model version pinning. Offer a one-page gap memo before sign-off.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> /cs-sim-steps SCORE PANEL

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Engagement debrief

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 0 / 8

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The path you took

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Run the scenario again

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> /cs-sim

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ ARTIFACT ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Course artifact · Lesson 1 contribution

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Deployment Decision Doc

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Deployment Decision Doc

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> By the end of this course you'll have a Deployment Decision Doc for a sample client: the path recommendation plus the auth, network, gateway, and compliance posture that defends it. This lesson contributes the **client profile and path recommendation**.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Open a new doc. Define a sample client: industry, developer count, primary cloud, and one committed-spend agreement (EDP, CUD, or MACC).

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Answer the four decision drivers for that client in one sentence each: commitments, buying route, compliance posture, admin ownership.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Write the recommendation: one path, two sentences of rationale, and the single condition that would change your call.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> List the pre-kickoff blockers your path creates, each with an owner and a lead time, so the doc drops straight into the Day -14 checklist of an activation plan.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ LESSON CLOSE ═══ LESSON 1 OF 5 COMPLETE You can make the call. *Now defend the fine print.* The path follows the client's **cloud commitments**, **buying route**, and **compliance posture**, and a recommendation isn't complete until you've named what the client gives up by taking it. UP NEXT · LESSON 2 Feature parity gaps and what to flag to the client The specific capability differences between the paths, and how to put them in front of the client before contract, not after.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
