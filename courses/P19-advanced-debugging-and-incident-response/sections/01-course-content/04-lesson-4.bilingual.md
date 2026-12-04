# 1.4 — Lesson 4
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Advanced Debugging and Incident Response · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/advanced-debugging-and-incident-response/489397
- **Bản tiếng Anh nguyên gốc:** [`04-lesson-4.en.md`](./04-lesson-4.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

## Set up
*(VI: Chưa dịch tiêu đề)*

### Try a plugin
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The Operations plugin ships with `/runbook` and `/status-report` as a starting point, already structured to walk a war room and frame the customer impact. In Step 3 you'll save your own version as `/incident-review`. If your admin manages plugins and it's not available yet, skip this step. The prompt below works without it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Connect your tools
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Claude Cowork is more powerful when it works directly with your systems. You control permissions and access. [Learn about tool access](https://support.claude.com/en/articles/13730515-manage-claude-s-tool-access).

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Navigate to **Customize → Connectors** in Cowork to set up.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Want to try this task before setting anything up?** Add your files to a working folder, point Cowork at the folder, and start with the prompt.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Set your working folder
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Drag the files you'll use (your customer-postmortem template, an export of the war room, the ticket CSV) into one folder and point Cowork at it. Cowork reads the template from there and writes the draft, the impacted-customer list, and the remediation tracker back to it. [Create a Cowork project](https://support.claude.com/en/articles/14116274-organize-your-tasks-with-projects-in-claude-cowork) from your incident-reviews folder so the template, tone guide, and SLA definitions stay attached.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The prompt
*(VI: Chưa dịch tiêu đề)*

### Copy this into Claude Cowork
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Draft the customer-facing incident review for INC-4417. Pull the war-room thread, tickets from the impact window, deploys from the prior 24 hours, and direct customer quotes. Reconstruct the timeline, quantify how many customers were impacted and for how long, and write the first cut in our template with recommended remediation owners.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Support / Incidents / INC-4417[Open in Cowork](https://claude.ai/new?surface=cowork&q=Draft%20the%20customer-facing%20incident%20review%20for%20INC-4417.%20Pull%20the%20war-room%20thread%2C%20tickets%20from%20the%20impact%20window%2C%20deploys%20from%20the%20prior%2024%20hours%2C%20and%20direct%20customer%20quotes.%20Reconstruct%20the%20timeline%2C%20quantify%20how%20many%20customers%20were%20impacted%20and%20for%20how%20long%2C%20and%20write%20the%20first%20cut%20in%20our%20template%20with%20recommended%20remediation%20owners.)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Why this works
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Prompt

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Name the audience up front.** The register changes; this is the doc your CSMs forward, not the engineering retro.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Prompt

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Quantify the impact.** "How many, for how long" forces a number you can put in the SLA-credit conversation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Prompt

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Ask for direct quotes.** The affected-customer voice is the part leadership pays attention to; ask for it explicitly.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Prompt

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Set a time range.** Tickets and deploys are bounded by the incident timestamps, so the suspect list is short and relevant.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Get a better draft
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Practice

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Separate internal from external.** Add "write an internal appendix with the suspect deploys; keep the customer doc to impact and remediation" so one run produces both.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Practice

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Add an example to match.** Drop a past review you were proud of in the folder and Cowork matches the structure and the apology tone your brand uses.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Make Cowork work for you
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A plugin skill is a starting point. Customize it with your own practices and expertise, or save what you've done as a skill of your own. A few minutes of conversation and it runs with your standards from then on.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Make what we've done in this task so far into a skill, or edit the /incident-review skill with my feedback.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Support / Incidents[Open in Cowork](https://claude.ai/new?surface=cowork&q=Make%20what%20we've%20done%20in%20this%20task%20so%20far%20into%20a%20skill%2C%20or%20edit%20the%20%2Fincident-review%20skill%20with%20my%20feedback.)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Tip:** tell Claude to edit the skill for you.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Make it repeatable
*(VI: Chưa dịch tiêu đề)*

### Run it when the war room closes
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The customer doc should exist before the first CSM asks for it. Type `/schedule` in the prompt, or open **Scheduled** in the Cowork sidebar, and the customized skill watches for closed war rooms and writes the first cut.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **/schedule** Every weekday at 9am, check for any #inc- channel marked resolved in the last 24 hours, run /incident-review on it, and write the draft to Support/Incidents/<incident-id>/customer-review.md.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Support / Incidents[Open in Cowork](https://claude.ai/new?surface=cowork&q=%2Fschedule%20Every%20weekday%20at%209am%2C%20check%20for%20any%20%23inc-%20channel%20marked%20resolved%20in%20the%20last%2024%20hours%2C%20run%20%2Fincident-review%20on%20it%2C%20and%20write%20the%20draft%20to%20Support%2FIncidents%2F%3Cincident-id%3E%2Fcustomer-review.md.)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Share with your teammates
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Your customized `/incident-review` now carries your template, your tone guide, and your SLA-credit language. Share it so every incident gets the same customer doc, whichever support lead was on shift.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Share the skill

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You can share a skill you created. In your list of skills, open the **...** menu next to `/incident-review`, select **Share**, and pick your teammates. For your whole organization, open the skill and select **Publish to org**, if your admin allows. They get the skill with your instructions baked in, they don't repeat Steps 1-3.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## What changes after an incident
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The customer-facing incident review is drafted from the source record with impact quantified and remediation assigned — ready to edit and send rather than write from scratch.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You did this for one incident. The same approach covers internal retros, status-page updates, and SLA-credit summaries — each one becomes a skill your team runs the same way.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> [Next: Turn the thread into a decision doc](https://academy.claude.com/use-cases/thread-to-decision)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
