# 1.1 — Seat management and admin console
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Administration and Measurement · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/administration-and-measurement/486619
- **Bản tiếng Anh nguyên gốc:** [`01-seat-management-and-admin-console.en.md`](./01-seat-management-and-admin-console.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> ═══ HERO ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 1 OF 6 · ADMINISTRATION AND MEASUREMENT

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Admin posture starts before the kickoff deck
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson you can assign seats, configure SSO, set spend limits, and complete every admin pre-flight check before the first developer opens a terminal.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ TOPIC 1 ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Why this is pre-kickoff work

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The admin console is infrastructure. Treat it that way.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> On a 30-day activation, pre-kickoff runs from Day -14 to Day 0. That window is when SSO gets configured, seats get assigned, and spend limits get set. What doesn't happen in those two weeks shows up on Day 1 as escalations.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The common failure pattern is not a missing feature. It is the wrong person in the wrong role. An IT contact who was assigned Admin by default cannot configure SSO or provision seats, regardless of how technically capable they are. A developer with a Standard seat on a legacy plan cannot authenticate to Claude Code at all. A newly provisioned org with a $0 spend limit will reject every API call. These are all role and configuration problems, not deployment problems. They are fixable in five minutes if you catch them in discovery. They generate half-day escalations if you catch them at kickoff.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **Confirm roles** before you hand any setup work to IT: Admin cannot do what the name implies
> - **Check seat types** before developers install: Standard seats block Claude Code authentication entirely
> - **Set spend limits** before anyone makes an API call: the default on usage-based plans is $0

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Working rule

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The client's **role assignments and seat configuration** are the critical path. Know them before kickoff, not during it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Seat types**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ TOPIC 2 ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **Why this is pre-kickoff work**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Seat types

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The billing model determines who gets Claude Code, and which developers it does not.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Claude Enterprise runs on two billing models. Which one your client is on determines what seat types exist, who can assign them, and what each developer actually gets access to.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flip each card to see what developers on that seat type can actually access.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Card 1: Standard

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Seat-based · Legacy

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Standard

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> No Claude Code

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flip to see what this means ›

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What developers get

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude.ai chat only. Developers on a Standard seat **cannot authenticate to Claude Code at all.** If a developer on a legacy plan hits auth errors and cannot work out why, check the seat type before anything else.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Card 2: Premium

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Seat-based · Legacy

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Premium

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude Code included

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flip to see what this means ›

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What developers get

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Includes Claude Code access. **Only the Primary Owner** can purchase and assign Premium seats. Legacy plans convert to usage-based billing at next contract renewal. Flag the timeline in discovery if the client is on this model.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Card 3: Chat / Chat + Code

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Usage-based · Transitional

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Chat / Chat + Code

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Being phased out

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flip to see what this means ›

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What developers get

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Chat-only seats do not include Claude Code. Chat + Code seats do. **Not available past the next renewal** for orgs currently on this model. Flag the transition timeline in discovery.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Card 4: Claude Enterprise

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Usage-based · Current

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude Enterprise

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> All-inclusive

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flip to see what this means ›

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What developers get

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> One seat type covering Claude.ai, Claude Code, and Cowork. Usage billed at API rates on top of the per-seat fee. **The default org-level spend limit is $0.** Set it before assigning seats or every API call will fail.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Role hierarchy**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ TOPIC 3 ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **Seat types**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Role hierarchy

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Admin doesn't mean what it sounds like
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Four roles exist in Claude Enterprise. Most of what you need configured before kickoff requires Owner or higher. Primary Owner controls the most critical actions; each org has exactly one.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Primary Owner

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Owner

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Admin

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> User

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Panel 1: Primary Owner

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Primary Owner

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> One per org. Holds the highest level of authority in Claude Enterprise. Usually the CTO, IT director, or a dedicated service account.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Can do

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Provision and purchase seats
> - Request data exports
> - Transfer ownership to another user
> - Everything an Owner can do

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Often the hardest person to schedule.** Get them confirmed and calendar-blocked before pre-kickoff week. Seat provisioning cannot proceed without them.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Panel 2: Owner

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Owner

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Your primary IT admin counterpart on most engagements. The role that handles the bulk of technical org setup.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Can do

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Configure SSO and SCIM
> - Access audit logs
> - Manage data retention settings
> - View usage analytics
> - Invite or remove Admins and Owners

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> If the IT contact can only hold one role, it needs to be **Owner, not Admin.** Owners can configure SSO; Admins cannot.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Panel 3: Admin

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Admin

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A limited-access role. The name implies more control than it actually provides.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Can do

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Invite and remove members
> - View usage analytics (Enterprise only, not Team)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Cannot do

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Configure SSO or SCIM
> - Provision or purchase seats
> - Access audit logs

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Most common pre-kickoff gap.** Client orgs routinely assign Admin to IT logistics contacts by default. Catch this in discovery, not on kickoff morning.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Panel 4: User

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 04

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> User

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The role every developer and end user holds once provisioned. No administrative capability.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Can do

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Create and manage chats
> - Use projects
> - Access Claude Code (with the right seat type)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> No admin settings are visible or accessible at this role level. Developers receive this role by default when they are added to the org.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Pre-kickoff checklist**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ TOPIC 4 ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **Role hierarchy**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Pre-kickoff checklist

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Four steps, in this order, before any developer logs in
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> These are the settings that generate escalations if they are missing on Day 1. The IT team executes most of this; your job is to confirm the right people hold the right roles and know what is expected before kickoff week starts.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Configure identity (*Owner or Primary Owner required*)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Set up SAML 2.0 or OIDC SSO and test it with a small pilot group before broad rollout. Enable domain capture to route all users from the org's domain automatically. For orgs with more than 20 developers, configure **SCIM** to auto-provision from the IdP and de-provision on offboarding. JIT is simpler but offers less control over access.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Assign seats and set spend limits (*Primary Owner required for seats*)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Navigate to **Settings > Organization > Members** and assign the appropriate seat type. On usage-based plans, set the org-level spend limit **before** any developer attempts an API call. The default is $0 and will reject all usage until changed. Set per-user limits if finer control is needed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Deploy managed-settings.json (*deploy before developers install*)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The org-level settings file sits above user and project settings and cannot be overridden by individual developers. Use it to lock permissions, enforce the auth method, pin the version floor, and configure MCP allowlists. Deploy it **before** developers install Claude Code. It cannot be applied retroactively to sessions already in progress.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Verify developer authentication

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Developers run **claude** in terminal, select "Claude account with subscription," and authenticate via Enterprise SSO. Run **/status** inside Claude Code to confirm the seat and auth provider are correctly linked. If a developer previously authenticated with a personal account, they need to run **/logout** first.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Scenario: pre-kickoff under pressure**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ TOPIC 5: SCORED SCENARIO ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **Pre-kickoff checklist**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Scenario · Pre-kickoff under pressure

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Fourteen days. One IT contact. Four decisions.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A new Claude Enterprise deployment. Kickoff is in 14 days. Your IT contact, Priya, was just assigned a role in the admin console. Four decisions, eight points. Choices have consequences.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Simulation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Pre-kickoff · Admin setup workstream

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You are running the admin setup workstream. **Click a card to commit to a choice.** Choices lock, consequences land, and the credibility meter travels with you. Green is a strong call, orange is defensible, grey costs you the room.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Score · **0** / 8

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> STEP 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 1 of 4 · First call with IT

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You have 30 minutes with Priya. She was just assigned a role in the Claude Enterprise org. You need the org ready in 14 days. **What do you confirm first?**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Her role in the admin console

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Which of the four roles she holds and what that role can actually do.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The number of developers who need access

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> How many developers need Claude Code seats in the first wave, and on what timeline.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Which IDEs the developers use

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Editor setup so you can prepare the right installation and configuration guides before kickoff.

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
> Decision 2 of 4 · The role reveal

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Priya sends a screenshot. Her role shows **Admin**. You need her to configure SSO and provision 30 additional Claude Code seats before kickoff. What do you do?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Walk her through SSO; escalate seats to the Primary Owner

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Admin can handle the SSO configuration; seat provisioning just needs to go to whoever holds Primary Owner.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Both tasks are blocked. Get her role elevated now.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Neither SSO nor seat provisioning is available to Admin. Flag the gap and get the role sorted before anything else moves.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This is fine. Admin has full access on Enterprise.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Enterprise Admin permissions are broader than Team, so Priya should be able to handle both tasks.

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
> Decision 3 of 4 · Day one failure

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Priya's role is elevated to Owner. She provisions 30 Claude Enterprise seats. On kickoff morning the developer lead messages you: **nobody can use Claude Code. Every API call fails immediately.** What do you check first?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SSO configuration: developers may not be authenticating correctly

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> If SSO isn't fully set up, developers won't be able to authenticate and will hit auth errors on every call.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The org-level spend limit: it defaults to $0 on usage-based plans

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A $0 spend limit blocks every API call for every user simultaneously, regardless of seat assignment or auth.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Whether developers have the right Claude Code version installed

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> An outdated version might cause compatibility issues that look like API failures across the whole team.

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
> Decision 4 of 4 · Security flags an MCP issue

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> With spend limits set, developers can work. But the security team flags that some developers have connected **unauthorized MCP servers**. They want this locked down before the pilot expands. What is the right fix?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Add the approved MCP list to the developer onboarding guide

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Document the policy so developers know which MCP servers are approved and which are off-limits.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Configure MCP allowlists in managed-settings.json

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Set the permitted MCP servers in the org-level policy file before the pilot expands. Developers cannot override it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Have Priya review and approve MCP requests case by case

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Set up a process where developers submit requests and Priya approves them before any new MCP server is connected.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> /cs-sim-steps SCORE PANEL

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Debrief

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
> ═══ LESSON CLOSE ═══ LESSON 1 OF 6 COMPLETE The roles are mapped. *Now let's instrument the org.* You know which seat type unlocks Claude Code access, which role controls SSO and seat provisioning, and what needs to be configured before the first developer authenticates. **Role mismatches** and **spend limits at zero** are the two most common causes of Day 1 failures. You can now catch both before kickoff. UP NEXT · LESSON 2 Analytics API for usage and adoption The org is configured. Lesson 2 shows how to pull the adoption and usage data you need to build and defend a Day 30 scorecard.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
