# 2.3 — Put recurring work on a schedule

- **Course:** Introduction to Claude Tag *(New on Claude Academy)*
- **Section 2:** Shape how Claude works in your channels
- **Lesson URL:** https://academy.claude.com/courses/introduction-to-claude-tag/put-recurring-work-on-a-schedule

---

Some work should happen continuously, on a schedule you choose, without you having to ask each time. This may look like a weekly report built from your team's tools, or a daily check that posts only when something needs attention.

Claude can [run recurring work as routines](https://claude.com/docs/claude-tag/users/proactivity): tell it once what the work is and when to run it, and instead of waiting for a mention it runs on that schedule and posts the results in the channel.

Types of [routines](https://claude.com/docs/claude-tag/users/proactivity):

- **Weekly or daily reports:** A status digest, a summary of decisions made, a list of what's blocked or waiting.

- **Continuous monitoring:** [Watch a channel](https://claude.com/docs/claude-tag/users/proactivity#watch-channels) or repository for specific changes. When Claude finds something, it posts an alert or summary here.

- **Regular checks:** Review what's pending, flag anything overdue or at risk, surface patterns that matter.

Instead of needing to tag Claude for the same task every week, you set it up once and it runs without you. Claude can keep watch in the channels and tools no one on the team has time to check.

## How to set one up

Write one message that says what Claude should read, what to look for, what to post, and when. A routine runs with the tools connected to the channel, so it can compare sources and post only what needs someone's attention:

@Claude every weekday at 9am, compare the onboarding tracker with what was said in this channel yesterday, and post only what needs attention: anything overdue, and anything the thread says has slipped that the tracker still shows on time. Name the owner, link the message, and suggest a next step. If nothing needs attention, post nothing.

Copy prompt

On a quiet day this routine posts nothing, so a post from it always means there is something to look at.

When the first result arrives, tag Claude in that thread with what you want different, and ask it to apply the change to future runs. Treat that first post as a draft: a little shaping early keeps the routine useful and worth reading rather than one more message the channel scrolls past.

## Check or change what is scheduled

Routines belong to the channel. Each one posts there for everyone to see, and anyone in the channel can list or change them:

- **List:** ask `@Claude what routines do you have set up in this channel?` or send [@Claude !scheduled](https://claude.com/docs/claude-tag/users/commands#list-the-routines-in-a-channel).

- **Change or pause:** describe the change, such as "pause the Monday digest until I say I'm back."

- **Stop:** name the routine, such as "stop the Friday status."

A routine [keeps running even if the person who set it up leaves](https://claude.com/docs/claude-tag/users/proactivity#manage-standing-work) the channel or the organization, and anyone still in the channel can pause or stop it.

## Practice

Set up a scheduled job

Sam wrote this to set up a morning post for the team. Claude can fill gaps on its own, but a few things are worth spelling out so the job runs the team’s way rather than Claude’s best guess. Which of these does the message tell Claude, and which does it leave to Claude?

SSam@Claude every weekday at 8am, check the ticket queue and the on-call schedule, and post who should pick up what’s overdue, with links.

- Tell Claude when to run it Included Not included

- Tell Claude where to look Included Not included

- Tell Claude how to decide what counts Included Not included

- Tell Claude what to post Included Not included

- Tell Claude what to do in the edge cases Included Not included
Check

## Try it

### Put one small task on a schedule

In your workspace · 5 minutes

- Pick something small you ask for every week.

- Send it in one message: what to read, what to post, when (day and time), the [format](https://claude.com/docs/claude-tag/users/good-habits#specify-the-output-format-for-anything-recurring), and what to do when there is nothing to report.

- Ask `@Claude what routines do you have set up in this channel?` to confirm.

- When the first post lands, tag Claude in its thread with one change.

**Done when:** the routine list shows what you meant, and the first post's thread has your change.

## Before you move on

**Key takeaway:** work that recurs can run without anyone asking.

**After practicing:** You will have one routine listed in a channel, with its first post adjusted from the thread.
