# 1.7 — Lesson 7
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Runtime Guardrails and Production Security · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/runtime-guardrails-and-production-security/489391
- **Bản tiếng Anh nguyên gốc:** [`07-lesson-7.en.md`](./07-lesson-7.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> *Estimated time: 10 minutes*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Name the three gates that allow connector usage and understand how to configure what you have control over
> - Explain how enterprise-managed authorization (EMA) lets you provision connector access centrally
> - Explain read versus write access, and decide which connectors each group gets and at what depth

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This is still the second of the five decisions, Access. You’ve decided which product surfaces and capabilities your groups can access; now you decide which tools and data sources Claude can reach.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## What a connector is
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A connector gives Claude access to another application (your drive, your wiki, your ticket tracker) so members can bring their live work context into a conversation instead of pasting or uploading it in. That reach is the value and the risk at once, so connector access is controlled at three separate gates. It is also what can drive early adoption: a team that connects a tool early has live context to work with from day one, so enabling a first connector for a group is one of the higher-leverage moves in a rollout.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The three gates
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Between any connector and a member actually using it there are three gates, and all three must be open for Claude to be able to access the connector’s data.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> | Gate | What it controls | Set by | If it’s closed |
> | --- | --- | --- | --- |
> | Organization gate | Whether the connector is available in your organization at all | An Owner or Primary Owner | Nobody sees the connector, regardless of role |
> | Role gate | Whether a group’s role includes the connector | An Owner or Primary Owner | Some groups have the connector; this member’s group doesn’t |
> | Member gate | Whether this member has connected their own account, authorizing Claude to act as them | The member | The connector is granted, but not usable until this member connects their account |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Each group’s connector access is set on its custom role’s Connectors tab. Custom roles that were already in place were set to “Always allow” on every connector, so members keep the access they had until you narrow a role; check each role’s Connectors tab. A role you create now starts at “Needs approval” (members confirm each call) on every connector.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## What you control
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Within your two gates you hold three controls:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1. The connectors you add to your organization.
> 2. Per-group scoping: which groups get each one.
> 3. Where a connector offers it, the access depth: read-only or read-write. In the product, a connector’s write and delete tools are each set to “Always allow”, “Needs approval”, or “Blocked”, so blocking them holds it read-only.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When accessing a connector, Claude inherits the member’s own permissions from the connected service: if a member can’t access a specific file, channel, or record in the source system, that permission boundary carries through the connector too.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude Code’s network reach, the allowed domains your platform lead sets in its managed settings (Lesson 6), is the same question applied to the network, so raise it in the same conversation as the connector list.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Enterprise-managed authorization
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By default, the third gate belongs to the member: they connect their own account, and you cannot do it for them. For most organizations that works, but it means you cannot guarantee a connector is actually live for the group you scoped it to.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Enterprise-managed authorization (EMA) closes that gap. Instead of each member connecting their own account, you provision access centrally through your organization’s identity provider: once a connector is enabled, everyone in scope gets it automatically on their first login, with permissions inherited from their existing IdP groups and roles. Offboarding runs through the IdP either way. EMA is available only for connectors whose provider has built support for it, so some connectors on your list will still go through the member gate. [Authorize MCP connectors for your entire organization](https://support.claude.com/en/articles/15537633-authorize-mcp-connectors-for-your-entire-organization) covers what EMA does, which connectors and identity providers support it, and how to set it up (MCP is the open standard connectors are built on).

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Read and write access
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Connector access comes in two levels, and they carry different amounts of risk. Read access, the lower-risk of the two, lets Claude see the system: fetch the doc, search the tracker, read the dashboard, etc. Write access lets Claude change it: file the ticket, edit the page, create a new entry, etc. Giving Claude write access means that Claude, acting as the member, can change or overwrite information (in Cowork and in the [unified Claude experience](https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization), a member still confirms each write unless Allow “Always allow” for connector tools is on) in the connected application. That’s why write access should get a different level of sign-off: consider having the data-risk owner you named in Lesson 2 approve write grants, so the risk is managed by the person who owns it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Connectors are the most visible change you will turn on: members notice the moment Claude can suddenly access data directly. Announce each connector as it is made available, and be clear about what does and doesn’t change for members: the connector is now available to them, but each member still chooses whether to turn it on. Route requests for new connectors through the access owner you named in Lesson 2.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Pluto’s connectors
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Pluto added its drive and its wiki for every group, read-only, and added the ticket tracker read-write for Engineering, whose workflow files tickets all day, with the risk owner’s sign-off on the write grant. Payments-eng (kept out of Engineering in Lesson 5) stays read-only, and a connector whose data sits outside its remit is left off that group entirely — the tighter posture Payments & Trust takes throughout.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The interactive widget below runs Pluto’s three gates for a single connector: open or close any gate and watch who controls it and what each member experiences.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## 1 · Your decision
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Which connectors does each group get, and at what depth: read-only or read-write, per tool?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## 2 · The choices you can make
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Connector access is ultimately a judgment call about risk: for each connector, ask which group’s work needs write access every week.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> | The choice | When you’d choose it | What it means and the impact it has |
> | --- | --- | --- |
> | Read-only, scoped to the groups whose work lives in that system | Most organizations land here unless the situation below applies. | Read access is immediately useful: fetch and search create real value on their own. This avoids the question of what Claude is allowed to change in your systems while your organization learns what members actually do with the reach. The common pattern is that write comes later, once a workflow has demonstrated the need and the risk owner has signed off. |
> | Write, phased in with sign-off | A group’s workflow clearly needs Claude writing into the system (filing tickets, updating pages), and its risk owner is comfortable with it. | The group starts read-only like everyone else, then gets write once the need has shown itself and the risk owner has signed off. Claude can then change that system on members’ behalf, with the risk sitting with the owner who accepted it. |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## 3 · If you change this later
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Connector settings are freely reversible: the connectors you’ve added, each group’s scoping, and read-only versus read-write all move in your organization settings. Widening costs members nothing. Narrowing, however, ought to be handled with care: revoking write access or removing a connector breaks the workflows members built on it. It is best practice to announce any access changes so members are aware of them.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Set up resources
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When you’ve made the call, set up your organization’s connectors. The connectors you add and each group’s connector scoping live with your groups and their role assignments in Organization settings, and, where you use EMA, that is where the member gate becomes yours to stand up centrally as well.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **[Use connectors to extend Claude’s capabilities](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)**: what a connector is and does from the member side: the thing you are gating.
> - **[Get started with custom connectors using remote MCP](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)**: how a custom connector is built and added, so you know what you are approving.
> - **[Set up role-based permissions on Enterprise plans](https://support.claude.com/en/articles/13930458-set-up-role-based-permissions-on-enterprise-plans)**: how custom roles control which connectors each group can use.
> - **[Authorize MCP connectors for your entire organization](https://support.claude.com/en/articles/15537633-authorize-mcp-connectors-for-your-entire-organization)**: enterprise-managed authorization — what it does, which connectors and identity providers support it, and how to set it up.
> - **[Enterprise-managed authorization (MCP documentation)](https://modelcontextprotocol.io/extensions/auth/enterprise-managed-authorization)**: the standard behind EMA.
> - **[Configure the sandboxed Bash tool](https://code.claude.com/docs/en/sandboxing)**: Claude Code’s network reach: the sandbox’s allowed domains in its managed settings, which your platform lead owns.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Lesson activity
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Fill the connector table in your companion: connector, who gets it, and depth (read-only or read-write).

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **What to bring your risk owner:** every row with write access: the workflow that needs it, the group that carries it, and the read-versus-write risk framing from the section above.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> → Record this in the work-along companion, section Lesson 7.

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
> The next module, Governance, turns inward to how freely members customize Claude itself: the skills they build, how those skills are shared, and the organization instructions that shape Claude for everyone, along with the governance posture that covers all three.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
