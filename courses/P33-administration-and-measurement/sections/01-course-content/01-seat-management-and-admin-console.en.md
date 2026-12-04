# 1.1 — Seat management and admin console

- **Source:** https://anthropic-partners.skilljar.com/administration-and-measurement/486619

---

═══ HERO ═══

LESSON 1 OF 6 · ADMINISTRATION AND MEASUREMENT

## Admin posture starts before the kickoff deck

By the end of this lesson you can assign seats, configure SSO, set spend limits, and complete every admin pre-flight check before the first developer opens a terminal.

═══ TOPIC 1 ═══

Why this is pre-kickoff work

## The admin console is infrastructure. Treat it that way.

On a 30-day activation, pre-kickoff runs from Day -14 to Day 0. That window is when SSO gets configured, seats get assigned, and spend limits get set. What doesn't happen in those two weeks shows up on Day 1 as escalations.

The common failure pattern is not a missing feature. It is the wrong person in the wrong role. An IT contact who was assigned Admin by default cannot configure SSO or provision seats, regardless of how technically capable they are. A developer with a Standard seat on a legacy plan cannot authenticate to Claude Code at all. A newly provisioned org with a $0 spend limit will reject every API call. These are all role and configuration problems, not deployment problems. They are fixable in five minutes if you catch them in discovery. They generate half-day escalations if you catch them at kickoff.

- **Confirm roles** before you hand any setup work to IT: Admin cannot do what the name implies

- **Check seat types** before developers install: Standard seats block Claude Code authentication entirely

- **Set spend limits** before anyone makes an API call: the default on usage-based plans is $0

Working rule

The client's **role assignments and seat configuration** are the critical path. Know them before kickoff, not during it.

Next: **Seat types**

═══ TOPIC 2 ═══

Back: **Why this is pre-kickoff work**

Seat types

## The billing model determines who gets Claude Code, and which developers it does not.

Claude Enterprise runs on two billing models. Which one your client is on determines what seat types exist, who can assign them, and what each developer actually gets access to.

Flip each card to see what developers on that seat type can actually access.

Card 1: Standard

Seat-based · Legacy

Standard

No Claude Code

Flip to see what this means ›

What developers get

Claude.ai chat only. Developers on a Standard seat **cannot authenticate to Claude Code at all.** If a developer on a legacy plan hits auth errors and cannot work out why, check the seat type before anything else.

Card 2: Premium

Seat-based · Legacy

Premium

Claude Code included

Flip to see what this means ›

What developers get

Includes Claude Code access. **Only the Primary Owner** can purchase and assign Premium seats. Legacy plans convert to usage-based billing at next contract renewal. Flag the timeline in discovery if the client is on this model.

Card 3: Chat / Chat + Code

Usage-based · Transitional

Chat / Chat + Code

Being phased out

Flip to see what this means ›

What developers get

Chat-only seats do not include Claude Code. Chat + Code seats do. **Not available past the next renewal** for orgs currently on this model. Flag the transition timeline in discovery.

Card 4: Claude Enterprise

Usage-based · Current

Claude Enterprise

All-inclusive

Flip to see what this means ›

What developers get

One seat type covering Claude.ai, Claude Code, and Cowork. Usage billed at API rates on top of the per-seat fee. **The default org-level spend limit is $0.** Set it before assigning seats or every API call will fail.

Next: **Role hierarchy**

═══ TOPIC 3 ═══

Back: **Seat types**

Role hierarchy

## Admin doesn't mean what it sounds like

Four roles exist in Claude Enterprise. Most of what you need configured before kickoff requires Owner or higher. Primary Owner controls the most critical actions; each org has exactly one.

Primary Owner

Owner

Admin

User

Panel 1: Primary Owner

01

Primary Owner

One per org. Holds the highest level of authority in Claude Enterprise. Usually the CTO, IT director, or a dedicated service account.

Can do

- Provision and purchase seats

- Request data exports

- Transfer ownership to another user

- Everything an Owner can do

**Often the hardest person to schedule.** Get them confirmed and calendar-blocked before pre-kickoff week. Seat provisioning cannot proceed without them.

Panel 2: Owner

02

Owner

Your primary IT admin counterpart on most engagements. The role that handles the bulk of technical org setup.

Can do

- Configure SSO and SCIM

- Access audit logs

- Manage data retention settings

- View usage analytics

- Invite or remove Admins and Owners

If the IT contact can only hold one role, it needs to be **Owner, not Admin.** Owners can configure SSO; Admins cannot.

Panel 3: Admin

03

Admin

A limited-access role. The name implies more control than it actually provides.

Can do

- Invite and remove members

- View usage analytics (Enterprise only, not Team)

Cannot do

- Configure SSO or SCIM

- Provision or purchase seats

- Access audit logs

**Most common pre-kickoff gap.** Client orgs routinely assign Admin to IT logistics contacts by default. Catch this in discovery, not on kickoff morning.

Panel 4: User

04

User

The role every developer and end user holds once provisioned. No administrative capability.

Can do

- Create and manage chats

- Use projects

- Access Claude Code (with the right seat type)

No admin settings are visible or accessible at this role level. Developers receive this role by default when they are added to the org.

Next: **Pre-kickoff checklist**

═══ TOPIC 4 ═══

Back: **Role hierarchy**

Pre-kickoff checklist

## Four steps, in this order, before any developer logs in

These are the settings that generate escalations if they are missing on Day 1. The IT team executes most of this; your job is to confirm the right people hold the right roles and know what is expected before kickoff week starts.

1

Configure identity (*Owner or Primary Owner required*)

Set up SAML 2.0 or OIDC SSO and test it with a small pilot group before broad rollout. Enable domain capture to route all users from the org's domain automatically. For orgs with more than 20 developers, configure **SCIM** to auto-provision from the IdP and de-provision on offboarding. JIT is simpler but offers less control over access.

2

Assign seats and set spend limits (*Primary Owner required for seats*)

Navigate to **Settings > Organization > Members** and assign the appropriate seat type. On usage-based plans, set the org-level spend limit **before** any developer attempts an API call. The default is $0 and will reject all usage until changed. Set per-user limits if finer control is needed.

3

Deploy managed-settings.json (*deploy before developers install*)

The org-level settings file sits above user and project settings and cannot be overridden by individual developers. Use it to lock permissions, enforce the auth method, pin the version floor, and configure MCP allowlists. Deploy it **before** developers install Claude Code. It cannot be applied retroactively to sessions already in progress.

4

Verify developer authentication

Developers run **claude** in terminal, select "Claude account with subscription," and authenticate via Enterprise SSO. Run **/status** inside Claude Code to confirm the seat and auth provider are correctly linked. If a developer previously authenticated with a personal account, they need to run **/logout** first.

Next: **Scenario: pre-kickoff under pressure**

═══ TOPIC 5: SCORED SCENARIO ═══

Back: **Pre-kickoff checklist**

Scenario · Pre-kickoff under pressure

## Fourteen days. One IT contact. Four decisions.

A new Claude Enterprise deployment. Kickoff is in 14 days. Your IT contact, Priya, was just assigned a role in the admin console. Four decisions, eight points. Choices have consequences.

Simulation

Pre-kickoff · Admin setup workstream

You are running the admin setup workstream. **Click a card to commit to a choice.** Choices lock, consequences land, and the credibility meter travels with you. Green is a strong call, orange is defensible, grey costs you the room.

Score · **0** / 8

STEP 1

1

Decision 1 of 4 · First call with IT

You have 30 minutes with Priya. She was just assigned a role in the Claude Enterprise org. You need the org ready in 14 days. **What do you confirm first?**

Choose your move

A

Her role in the admin console

Which of the four roles she holds and what that role can actually do.

Select

B

The number of developers who need access

How many developers need Claude Code seats in the first wave, and on what timeline.

Select

C

Which IDEs the developers use

Editor setup so you can prepare the right installation and configuration guides before kickoff.

Select

STEP 2

2

Decision 2 of 4 · The role reveal

Priya sends a screenshot. Her role shows **Admin**. You need her to configure SSO and provision 30 additional Claude Code seats before kickoff. What do you do?

Choose your move

A

Walk her through SSO; escalate seats to the Primary Owner

Admin can handle the SSO configuration; seat provisioning just needs to go to whoever holds Primary Owner.

Select

B

Both tasks are blocked. Get her role elevated now.

Neither SSO nor seat provisioning is available to Admin. Flag the gap and get the role sorted before anything else moves.

Select

C

This is fine. Admin has full access on Enterprise.

Enterprise Admin permissions are broader than Team, so Priya should be able to handle both tasks.

Select

STEP 3

3

Decision 3 of 4 · Day one failure

Priya's role is elevated to Owner. She provisions 30 Claude Enterprise seats. On kickoff morning the developer lead messages you: **nobody can use Claude Code. Every API call fails immediately.** What do you check first?

Choose your move

A

SSO configuration: developers may not be authenticating correctly

If SSO isn't fully set up, developers won't be able to authenticate and will hit auth errors on every call.

Select

B

The org-level spend limit: it defaults to $0 on usage-based plans

A $0 spend limit blocks every API call for every user simultaneously, regardless of seat assignment or auth.

Select

C

Whether developers have the right Claude Code version installed

An outdated version might cause compatibility issues that look like API failures across the whole team.

Select

STEP 4

4

Decision 4 of 4 · Security flags an MCP issue

With spend limits set, developers can work. But the security team flags that some developers have connected **unauthorized MCP servers**. They want this locked down before the pilot expands. What is the right fix?

Choose your move

A

Add the approved MCP list to the developer onboarding guide

Document the policy so developers know which MCP servers are approved and which are off-limits.

Select

B

Configure MCP allowlists in managed-settings.json

Set the permitted MCP servers in the org-level policy file before the pilot expands. Developers cannot override it.

Select

C

Have Priya review and approve MCP requests case by case

Set up a process where developers submit requests and Priya approves them before any new MCP server is connected.

Select

/cs-sim-steps SCORE PANEL

Debrief

0 / 8

The path you took

Run the scenario again

/cs-sim

═══ LESSON CLOSE ═══ LESSON 1 OF 6 COMPLETE The roles are mapped. *Now let's instrument the org.* You know which seat type unlocks Claude Code access, which role controls SSO and seat provisioning, and what needs to be configured before the first developer authenticates. **Role mismatches** and **spend limits at zero** are the two most common causes of Day 1 failures. You can now catch both before kickoff. UP NEXT · LESSON 2 Analytics API for usage and adoption The org is configured. Lesson 2 shows how to pull the adoption and usage data you need to build and defend a Day 30 scorecard.
