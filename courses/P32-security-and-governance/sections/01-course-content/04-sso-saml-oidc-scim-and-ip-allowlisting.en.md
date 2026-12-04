# 1.4 — SSO (SAML, OIDC), SCIM, and IP allowlisting

- **Source:** https://anthropic-partners.skilljar.com/security-and-governance/486616

---

═══ HERO ═══

LESSON 4 OF 6 · SECURITY AND GOVERNANCE

## One identity across every surface: the governance case for SSO

By the end of this lesson, you can guide a client through SSO setup, choose the right provisioning model, and configure network-level access controls before go-live.

═══ SECTION 1: Why identity matters ═══

Why identity matters

## Without SSO, you have Claude accounts. With SSO, you have a governed workforce .

SSO (SAML 2.0 or OIDC) routes all users through the client's identity provider. Domain capture ensures every user on the company domain lands in the right workspace, with no shadow personal accounts. The governance benefit: one identity, one audit trail, one off-boarding flow. When a developer leaves, their Claude access is deprovisioned with everything else.

To remember

SSO without domain capture still leaves a gap. Users can access Claude with personal accounts from the company domain. **Enable domain capture to close it.**

═══ SECTION 2: Provisioning models ═══

Provisioning models

## SCIM is the right default for production, JIT gets you started, and manual is for pilots only.

01

SCIM (recommended)

IDP-driven, automatic sync for the full user lifecycle: provisioning, group changes, and deprovisioning. Scales to any team size without admin overhead.

**The deciding factor:** automated deprovisioning. When someone leaves, their access is revoked by the IDP without anyone remembering to do it, which is exactly what a security review wants to see at scale.

02

Just-in-Time (JIT)

User created automatically on first SSO login. Simple to configure but no pre-provisioning or group management. Right for getting started, not for at-scale governance.

**The catch:** JIT creates accounts but doesn't remove them. No group sync, no deprovisioning. Fine to start, but it leaves the lifecycle half-managed, so plan the move to SCIM.

03

Manual

Admin-managed seat invitations. Right for pilots of 20 to 50 users. Not sustainable beyond that: move to SCIM before the full rollout.

**Where it breaks:** every join and leave is a manual admin action. That's workable for a 20-to-50-person pilot and a liability at hundreds of users, so it's a starting point, never the destination.

SCIM rollout pattern: pilot 50 to 100 users, monitor for 2 to 4 weeks, expand by department, then go org-wide. Run identity configuration in parallel with pilot design, not after it.

Which model fits? · try it

Answer the way you would on a scoping call. The recommendation follows the same logic you'd apply for a client.

How many users will this cover?

A 20–50 user pilot

A department (100s)

The whole org (1,000s)

Do you need automated deprovisioning and group sync from your IDP?

Yes, lifecycle must be automated

Not yet, just getting started

Recommended provisioning model

—

Reset

═══ SECTION 3: Network controls ═══

Network controls

## IP allowlisting says who can access Claude. Tenant restrictions say which Claude org they can access.

Network

IP allowlisting

Restricts Claude access to corporate IP ranges. Enforced at the network perimeter, effective for on-premises and VPN-gated environments.

**Answers:** "who can reach Claude at all." A request from outside the corporate ranges never connects. It says nothing about which org they log into, that's the next control.

Network

Tenant restrictions

Prevents users on the corporate network from logging into unauthorized Claude organizations. Blocks shadow AI even when IP allowlisting is active.

**Answers:** "which Claude org they may use." This is what stops a developer on the corporate network from signing into a personal or unsanctioned workspace, the shadow-AI gap IP allowlisting alone leaves open.

Identity

Domain capture

Automatically routes all logins from the company domain to the corporate Claude workspace. Closes the personal account loophole without requiring individual configuration.

**Why it's the missing piece:** SSO alone still lets someone sign up with a personal account on the company email. Domain capture forces every company-domain login into the governed workspace, this is the gap the Section 1 principle warns about.

Identity

Session security

Configurable session timeout and re-authentication intervals. Set in the admin console alongside other identity controls.

**In practice:** shorter timeouts and periodic re-auth limit the window a hijacked or unattended session stays useful. A routine control, but one security teams expect to see set deliberately, not left at defaults.

Tenant restrictions go a step further than IP allowlisting. They block access to the wrong Claude org, not just to Claude itself. Both should be in scope for enterprise deployments where shadow AI is a concern.

═══ TRIAGE INTERACTION ═══

Check your understanding

## Which controls to prioritize before go-live?

FinCo has 1,800 developers, uses Okta as its IDP, and requires all corporate tooling to route through VPN. The security team has signed off on the pilot. Now the deployment team needs to define what must be true before a single developer touches Claude Code in production.

FinCo's security team has approved the pilot. Before any developer can start using Claude Code in production, which of the following identity and access controls must be in place? **Select all that apply.**

0 / 4 selected

IDENTITY

SSO

SSO through Okta

Admin console → SSO settings

IDENTITY

Domain

Domain capture

Admin console → Domain management

PROVISIONING

Provisioning

SCIM provisioning from Okta

Admin console → Provisioning

NETWORK

Network

IP allowlisting to corporate VPN

Admin console → Network controls

POST-LAUNCH

Session

Session timeout configuration

Admin console → Security settings

WRONG APPROACH

Provisioning

Distributing seat invitations manually to all developers

Admin console → Members

Result

Four controls are required before go-live. The remaining two are either post-launch tuning (session timeout) or the wrong provisioning approach at this scale (manual invitations). This is the baseline for Section 4 of the FinCo questionnaire.

Try again

═══ LESSON CLOSE ═══ LESSON 4 OF 6 COMPLETE Identity is configured. Now *handle the data questions*. You can now configure **SSO** (SAML 2.0 or OIDC), recommend **SCIM** as the provisioning default, and set up the **network controls** that prevent unauthorized access and shadow AI. UP NEXT · LESSON 5 ZDR, custom retention, and data usage policy Three controls clients commonly confuse and how to answer the data retention question accurately.
