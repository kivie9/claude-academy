# 1.4 — SSO (SAML, OIDC), SCIM, and IP allowlisting
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Security and Governance · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/security-and-governance/486616
- **Bản tiếng Anh nguyên gốc:** [`04-sso-saml-oidc-scim-and-ip-allowlisting.en.md`](./04-sso-saml-oidc-scim-and-ip-allowlisting.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> ═══ HERO ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 4 OF 6 · SECURITY AND GOVERNANCE

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## One identity across every surface: the governance case for SSO
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson, you can guide a client through SSO setup, choose the right provisioning model, and configure network-level access controls before go-live.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ SECTION 1: Why identity matters ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Why identity matters

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Without SSO, you have Claude accounts. With SSO, you have a governed workforce .
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> SSO (SAML 2.0 or OIDC) routes all users through the client's identity provider. Domain capture ensures every user on the company domain lands in the right workspace, with no shadow personal accounts. The governance benefit: one identity, one audit trail, one off-boarding flow. When a developer leaves, their Claude access is deprovisioned with everything else.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> To remember

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SSO without domain capture still leaves a gap. Users can access Claude with personal accounts from the company domain. **Enable domain capture to close it.**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ SECTION 2: Provisioning models ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Provisioning models

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## SCIM is the right default for production, JIT gets you started, and manual is for pilots only.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SCIM (recommended)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> IDP-driven, automatic sync for the full user lifecycle: provisioning, group changes, and deprovisioning. Scales to any team size without admin overhead.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **The deciding factor:** automated deprovisioning. When someone leaves, their access is revoked by the IDP without anyone remembering to do it, which is exactly what a security review wants to see at scale.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Just-in-Time (JIT)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> User created automatically on first SSO login. Simple to configure but no pre-provisioning or group management. Right for getting started, not for at-scale governance.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **The catch:** JIT creates accounts but doesn't remove them. No group sync, no deprovisioning. Fine to start, but it leaves the lifecycle half-managed, so plan the move to SCIM.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Manual

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Admin-managed seat invitations. Right for pilots of 20 to 50 users. Not sustainable beyond that: move to SCIM before the full rollout.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Where it breaks:** every join and leave is a manual admin action. That's workable for a 20-to-50-person pilot and a liability at hundreds of users, so it's a starting point, never the destination.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SCIM rollout pattern: pilot 50 to 100 users, monitor for 2 to 4 weeks, expand by department, then go org-wide. Run identity configuration in parallel with pilot design, not after it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Which model fits? · try it

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Answer the way you would on a scoping call. The recommendation follows the same logic you'd apply for a client.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> How many users will this cover?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A 20–50 user pilot

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A department (100s)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The whole org (1,000s)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Do you need automated deprovisioning and group sync from your IDP?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Yes, lifecycle must be automated

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Not yet, just getting started

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Recommended provisioning model

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> —

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reset

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ SECTION 3: Network controls ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Network controls

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## IP allowlisting says who can access Claude. Tenant restrictions say which Claude org they can access.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Network

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> IP allowlisting

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Restricts Claude access to corporate IP ranges. Enforced at the network perimeter, effective for on-premises and VPN-gated environments.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Answers:** "who can reach Claude at all." A request from outside the corporate ranges never connects. It says nothing about which org they log into, that's the next control.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Network

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Tenant restrictions

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Prevents users on the corporate network from logging into unauthorized Claude organizations. Blocks shadow AI even when IP allowlisting is active.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Answers:** "which Claude org they may use." This is what stops a developer on the corporate network from signing into a personal or unsanctioned workspace, the shadow-AI gap IP allowlisting alone leaves open.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Identity

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Domain capture

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Automatically routes all logins from the company domain to the corporate Claude workspace. Closes the personal account loophole without requiring individual configuration.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Why it's the missing piece:** SSO alone still lets someone sign up with a personal account on the company email. Domain capture forces every company-domain login into the governed workspace, this is the gap the Section 1 principle warns about.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Identity

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Session security

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Configurable session timeout and re-authentication intervals. Set in the admin console alongside other identity controls.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **In practice:** shorter timeouts and periodic re-auth limit the window a hijacked or unattended session stays useful. A routine control, but one security teams expect to see set deliberately, not left at defaults.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Tenant restrictions go a step further than IP allowlisting. They block access to the wrong Claude org, not just to Claude itself. Both should be in scope for enterprise deployments where shadow AI is a concern.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ TRIAGE INTERACTION ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Check your understanding

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Which controls to prioritize before go-live?
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> FinCo has 1,800 developers, uses Okta as its IDP, and requires all corporate tooling to route through VPN. The security team has signed off on the pilot. Now the deployment team needs to define what must be true before a single developer touches Claude Code in production.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> FinCo's security team has approved the pilot. Before any developer can start using Claude Code in production, which of the following identity and access controls must be in place? **Select all that apply.**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 0 / 4 selected

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> IDENTITY

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SSO

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SSO through Okta

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Admin console → SSO settings

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> IDENTITY

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Domain

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Domain capture

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Admin console → Domain management

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> PROVISIONING

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Provisioning

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SCIM provisioning from Okta

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Admin console → Provisioning

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NETWORK

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Network

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> IP allowlisting to corporate VPN

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Admin console → Network controls

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> POST-LAUNCH

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Session

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Session timeout configuration

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Admin console → Security settings

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> WRONG APPROACH

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Provisioning

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Distributing seat invitations manually to all developers

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Admin console → Members

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Result

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Four controls are required before go-live. The remaining two are either post-launch tuning (session timeout) or the wrong provisioning approach at this scale (manual invitations). This is the baseline for Section 4 of the FinCo questionnaire.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Try again

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ LESSON CLOSE ═══ LESSON 4 OF 6 COMPLETE Identity is configured. Now *handle the data questions*. You can now configure **SSO** (SAML 2.0 or OIDC), recommend **SCIM** as the provisioning default, and set up the **network controls** that prevent unauthorized access and shadow AI. UP NEXT · LESSON 5 ZDR, custom retention, and data usage policy Three controls clients commonly confuse and how to answer the data retention question accurately.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
