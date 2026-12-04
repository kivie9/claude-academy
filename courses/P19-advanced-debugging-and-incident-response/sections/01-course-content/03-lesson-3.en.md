# 1.3 — Lesson 3

- **Source:** https://anthropic-partners.skilljar.com/advanced-debugging-and-incident-response/489396

---

## Set up

### Try a plugin

The Engineering plugin ships with `/incident-response` and other incident-and-ops skills as a starting point, already structured to walk an incident channel and reconstruct a timeline. If your admin manages plugins and it's not available yet, skip this step. The prompt below works without it.

### Connect your tools

Claude Cowork is more powerful when it works directly with your systems. You control permissions and access. [Learn about tool access](https://support.claude.com/en/articles/13730515-manage-claude-s-tool-access).

Navigate to **Customize → Connectors** in Cowork to set up.

**Want to try this task before setting anything up?** Add your files to a working folder, point Cowork at the folder, and start with the prompt.

### Set your working folder

Drag the files you'll use (your postmortem template, the runbook, any log exports or graph screenshots) into one folder and point Cowork at it. Cowork reads the template from there and writes the draft, the timeline, and the action-item tracker back to it. [Create a Cowork project](https://support.claude.com/en/articles/14116274-organize-your-tasks-with-projects-in-claude-cowork) from your incidents folder so your template, severity definitions, and blameless-language guide stay attached.

## The prompt

### Copy this into Claude Cowork

From #inc-2026-04-22-checkout-5xx, reconstruct the sequence of events with timestamps, write the customer impact summary, identify the root cause and contributing factors, and draft the postmortem in our template with owners on every action item. Be blameless: describe what the system did, not who made a mistake.

Incidents / 2026-04-22-checkout-5xx[Open in Cowork](https://claude.ai/new?surface=cowork&q=From%20%23inc-2026-04-22-checkout-5xx%2C%20reconstruct%20the%20sequence%20of%20events%20with%20timestamps%2C%20write%20the%20customer%20impact%20summary%2C%20identify%20the%20root%20cause%20and%20contributing%20factors%2C%20and%20draft%20the%20postmortem%20in%20our%20template%20with%20owners%20on%20every%20action%20item.%20Be%20blameless%3A%20describe%20what%20the%20system%20did%2C%20not%20who%20made%20a%20mistake.)

### Why this works

Prompt

**Reconstruct, don't summarize.** Asking for the timestamped sequence means the timeline is built from evidence, not memory.

Prompt

**Separate root cause from contributing factors.** Forces a real causal chain instead of a single scapegoat line.

Prompt

**State the tone you want.** Language stays on system behavior; the doc survives review.

Source

**Provide your template as context.** Output drops straight into your sections, your severity scale, your action-item format.

### Get a better draft

Practice

**Add an example to match.** Drop an example you like into the folder and Cowork matches your structure and voice.

Practice

**Ask it to flag uncertainty.** Add "flag anything you're not confident about" so you know where to look first when you review the draft.

## Make Cowork work for you

A plugin skill is a starting point. Customize it with your own practices and expertise, or save what you've done as a skill of your own. A few minutes of conversation and it runs with your standards from then on.

Make what we've done in this task so far into a skill, or edit the /incident-response skill with my feedback.

Incidents[Open in Cowork](https://claude.ai/new?surface=cowork&q=Make%20what%20we've%20done%20in%20this%20task%20so%20far%20into%20a%20skill%2C%20or%20edit%20the%20%2Fincident-response%20skill%20with%20my%20feedback.)

**Tip:** tell Claude to edit the skill for you.

## Make it repeatable

### Run it when the incident closes

The draft should exist before the review meeting is scheduled. Type `/schedule` in the prompt, or open **Scheduled** in the Cowork sidebar, and the customized skill watches for resolved incidents and writes the first draft into the matching folder.

**/schedule** Every weekday at 6pm, check PagerDuty for incidents resolved in the last 24 hours, run /incident-response on each one, and write the draft to Incidents/<incident-id>/incident-response-draft.md.

Incidents[Open in Cowork](https://claude.ai/new?surface=cowork&q=%2Fschedule%20Every%20weekday%20at%206pm%2C%20check%20PagerDuty%20for%20incidents%20resolved%20in%20the%20last%2024%20hours%2C%20run%20%2Fincident-response%20on%20each%20one%2C%20and%20write%20the%20draft%20to%20Incidents%2F%3Cincident-id%3E%2Fincident-response-draft.md.)

## Share with your teammates

Your customized `/incident-response` now carries your template, your severity definitions, and your blameless-language rules. Share it so every on-call engineer writes the doc the same way, and the review meeting starts at "is this right" instead of "who's writing this up."

Share the skill

You can share a skill you created. In your list of skills, open the **...** menu next to `/incident-response`, select **Share**, and pick your teammates. For your whole organization, open the skill and select **Publish to org**, if your admin allows. They get the skill with your template and tone baked in, so they don't repeat Steps 1-3.

## What changes for incident review
