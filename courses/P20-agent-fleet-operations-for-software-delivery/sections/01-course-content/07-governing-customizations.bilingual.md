# 1.7 — Governing customizations
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Agent Fleet Operations for Software Delivery · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/agent-fleet-operations-for-software-delivery/489404
- **Bản tiếng Anh nguyên gốc:** [`07-governing-customizations.en.md`](./07-governing-customizations.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> *Estimated time: 11 minutes*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Describe the customizations you govern (skills and plugins, projects, and organization instructions)
> - Explain why customizations need governance and how the settings that enforce a posture work together
> - Choose your governance posture, including whether one posture covers the whole organization, and recognize the signals that it doesn’t fit

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This is the third of the five decisions, Governance. You’ve decided what Claude can reach. Now you’ll learn about the customizations that change how Claude works, and how those changes can cascade across your organization. Skills, shared setups, and the always-on guidance your organization gives Claude all sit here because they answer one question at different layers: how much of what one member sets up can reach others?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## User customizations and organization instructions
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> This lesson focuses on three types of customizations. The sections below unpack each one, then take up the posture (your organization’s rule for who may create, share, and scale them) that governs how far they spread.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1. **Skills and plugins** A [skill](https://support.claude.com/en/articles/12512176-what-are-skills) is a folder of instructions, scripts, and resources that Claude loads when a task calls for it. In practice it packages a workflow so Claude runs it the same way every time: a first-pass contract reviewer your legal team runs against its own playbook, a summary formatter that writes in your voice, or an incident postmortem in your template. With a skill, Claude already knows your conventions, so nobody re-explains them in every conversation. A [plugin](https://support.claude.com/en/articles/13837440-use-plugins-in-claude) bundles skills with other components (connectors, sub-agents) so a whole toolkit installs at once; the same posture covers skills and plugins, so the rest of this lesson says “customizations” for the family. A plugin can’t give a member a connector or capability their groups don’t include; it works with what’s already there.
> 2. **Projects** A [project](https://support.claude.com/en/articles/9517075-what-are-projects) is a workspace with its own context and files, which persist for everyone working in it. Projects sharing decides whether a project one member builds can be shared with others in your organization, and how widely. Turning “Public projects” off makes every public project private, so anyone who wasn’t added to one loses access. No one can make a new one public, though sharing with named people or groups continues. Sharing a project with a group is in beta, so the granularity you see may differ from another organization’s; the setting itself is the posture choice.
> 3. **Organization instructions** [Organization instructions](https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide) are a block of guidance included in your members’ conversations with Claude on the surfaces that support it: your organization’s always-on context. Use it to give Claude standing facts and standing instructions: who your organization is and how it’s structured, the tone for customer-facing writing, or a rule for every session, such as citing the source document whenever Claude quotes internal material. Pluto’s version appears later in this lesson.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Why customizations need governance
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The ability to share customization adds real value to members’ experience of working with Claude. A skill one member builds can codify a workflow a team already runs, so it spreads in a form that is more uniform and often faster and higher quality. Members can also build workflows that didn’t exist before Claude and scale those across your organization.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The flip side is sprawl: left ungoverned, your organization could end up with tens of near-duplicate skills, untested workflows spreading to teams that assume they were reviewed, or sensitive data made accessible by sharing a project organization-wide. Governance is how you keep the spread deliberate, and deciding who you allow to make and scale customizations is the heart of it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Governance comes down to three questions:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1. What customizations are allowed to do when they run?
> 2. Who can create them, and who can use them?
> 3. How do they move from the member who built them to everyone else?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## What customizations can do when they run
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> What a skill is allowed to do when it runs depends on capabilities: some skills run code, some search the web, some read files. A skill only runs when the capability it needs is on, so when you enable a capability, check both toggles together: the capability and the skills your teams will rely on that need it. Skills require code execution: in Organization settings you turn on the Cloud code execution and file creation setting (some consoles still show it as Code execution and file creation) as well as Skills before members can use a skill at all. Leave a capability a skill depends on switched off organization-wide and the skill your finance team wants (say, a research summarizer) won’t be available at all.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Who can create and use them
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Whether members can create and use skills is an organization-wide setting. It’s one of the handful of settings that sit above your groups rather than attaching to one, though a custom role’s Create skills capability decides who can build, and its sharing capabilities decide who can share. Distribution can attach to a group, though: a skill bundled into a plugin can be assigned to a specific group, so only that group sees it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## How they move to everyone else
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> How a skill spreads is governed by four separate distribution controls, which make up your posture:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1. **Owner provisioning**: an Owner uploads a skill and it reaches every member’s skills list, enabled by default (members can toggle it off for themselves). Only Owners, and anyone whose role has Libraries set to “Can manage”, can add or remove these.
> 2. **Skill sharing (on by default unless your organization has set a skills preference)**: members share a skill, or a plugin they made, directly with specific colleagues, who can use it but not edit it.
> 3. **Share with groups (off by default)**: members share a skill or plugin with an entire group that has “Share resources with this group” on.
> 4. **Publishing (“Off”, “Requires review”, or “Open”)**: members submit a skill or plugin to the organization library, where it can reach the whole organization (at review, the approver chooses whether everyone or specific groups get it). With “Off”, members can’t submit, though Owners can still add skills for the whole organization directly. With “Requires review”, each submission and each later version waits for an Owner, or anyone whose role has Libraries set to “Can manage”, to approve it; no one can approve their own. With “Open”, submissions can publish without review. If no one in your organization has chosen a Publishing value, a default applies, and it isn’t the same for every organization, so check which one you have.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Pluto’s governance
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Pluto runs a split posture: members in most groups build freely and share within their group, and anything headed beyond the group goes through a named reviewer in that group; Payments & Trust runs tighter, so nothing built there is shared at all until it’s approved (approve-first), a rule Pluto enforces through its reviewer and its policy; a custom role can also switch off skill sharing and project sharing for one group’s members, if you want the product to hold part of a rule like this. Pluto’s organization instructions name Pluto, its five business units, and its house style for customer-facing writing. They read: “You are assisting Pluto, a fintech with five business units: Retail, B2B, Payments & Trust, Platform, and Ops. Customer-facing writing is plain and short, in Pluto’s house style.”

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The interactive widget below follows one skill through the build-review-publish loop: switch between the postures — Pluto’s open build with reviewed spread for most groups, approve-first for Payments & Trust — and watch where the review gate sits.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## 1 · Your decision
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Your customization posture: how freely do members create and share skills, plugins, and projects, and does one posture cover the whole organization?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## 2 · The choices you can make
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> There isn’t a single posture most companies share here; the posture tracks how your company already handles the tools its own people build. Three postures cover most cases:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> | The choice | When you’d choose it | What it means and the impact it has |
> | --- | --- | --- |
> | Open build, reviewed spread | You want members to experiment and build freely, and you have a CoE or champions group that can vet what spreads beyond the builder. | Anyone can build customizations for themselves, but promoting one to the whole organization goes through a review first. Members keep experimenting freely, and with Publishing set to Requires review, nothing a member submits reaches the organization library until a reviewer approves it. Settings : Skill sharing on, Publishing set to Requires review. |
> | Centralized | A staffed central team already owns how the tools your people build get made and scaled, and you want Claude customizations to run through it. | A staffed team builds and vets everything; members install from what is published to the organization. Everything in use meets your standards; the trade is slower spread. Settings : Skill sharing off, Publishing set to Off; Owner provisioning only. |
> | Fully open | A small or high-trust organization where members would sanity-check each other’s work anyway and formal review would only slow them down. | Anyone builds, shares, and installs; vetting is social rather than procedural. Nothing gates the spread. Settings : all sharing on, Publishing set to Open. |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## 3 · If you change this later
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Most posture settings are freely reversible: change one and it applies from that point, with no undo work. The two directions aren’t equal, though. Loosening is free — allow more building and sharing, and members gain room. Tightening is the direction to be deliberate about, and two settings behave in opposite ways. Turning off “Public projects” reaches what is already there: public projects become private, and they stay private if you turn it back on. A stricter Publishing setting doesn’t remove anything already published, which stays in the organization library until an Owner removes it, so review the skills in heavy use against the new rule and remove any that don’t meet it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Set up resources
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When you’ve made the call, the create-and-share settings, code execution, projects sharing, and organization instructions live in Organization settings.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **[What are skills?](https://support.claude.com/en/articles/12512176-what-are-skills)**: what a skill is and does from the member side, before you set the posture that governs them.
> - **[Provision and manage skills for your organization](https://support.claude.com/en/articles/13119606-provision-and-manage-skills-for-your-organization)**: creating, enabling, and governing skills, including the organization-wide sharing and Publishing settings you set here.
> - **[What are projects?](https://support.claude.com/en/articles/9517075-what-are-projects)**: what a project is and holds, so you can decide how far it should share.
> - **[Manage project visibility and sharing](https://support.claude.com/en/articles/9519189-manage-project-visibility-and-sharing)**: the project-sharing settings that live in Organization settings.
> - **[Control project sharing for your organization](https://support.claude.com/en/articles/9927533-control-project-sharing-for-your-organization)**: what turning “Share projects” or “Public projects” off does, and how to set project sharing by role.
> - **[Set organization instructions](https://support.claude.com/en/articles/14546867-set-organization-instructions)**: where the instructions live, who can set them, and the character limit.
> - **[Claude Enterprise consumption guide](https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide)**: the organization instructions section: the standing guidance every conversation carries.
> - **[Scaling workflows with Claude Cowork at your organization](https://academy.claude.com/tutorials/scaling-workflows-with-claude-cowork-at-your-organization)**: what scaled sharing looks like in practice, from the Claude tutorial library.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Lesson activity
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **What to bring your governance owner and your security lead**: the posture you chose, the reviewer for customizations before they spread organization-wide and for which groups, and whether code execution stays on and for whom. If the posture isn’t yours alone to set, this is the brief for them.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Before you record a posture, check it against three questions you can already answer:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1. Which of the three postures matches how your company handles the tools its own people build today, and does any regulated group need a tighter posture than the rest?
> 2. If your posture has a review gate, who is the reviewer, and for which groups?
> 3. What should your organization instructions say: the two or three lines every conversation should carry about who you are and the standards Claude should follow?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> → Record this in the work-along companion, section Lesson 8.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Downloads
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - Work-along companion (Word)The editable Word version of the rollout plan you fill in lesson by lesson.[Download](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)
> - Work-along companion (PDF)The same rollout plan as a fillable PDF.[Download](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## What’s next
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Members can now build and share within the bounds you set. The next module, Spend, turns to what that activity costs: where spend caps sit across your organization, and who owns each one when a member reaches it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
