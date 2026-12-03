# 1.3 — Claude in a public channel

- **Course:** Introduction to Claude Tag *(New on Claude Academy)*
- **Section 1:** Get started with Claude Tag
- **Lesson URL:** https://academy.claude.com/courses/introduction-to-claude-tag/claude-in-a-public-channel

---

If you want Claude to use your team's tools, on work others can see, correct, and continue, ask Claude in a public channel. What Claude learns there helps everyone in the channel, so when more than one place would do, choose this one.

## What you can do in a public channel

In a public channel, Claude has access to your team's tools and can be shaped by anyone there, through that channel's instructions and corrections.

A few key things change from a DM:

### Collaboration: who is in the work

- In a public channel, **colleagues can work together with Claude**. Tag Claude into an ongoing discussion and steer it together, or pick up where someone left off.

- In the same channel, **several people can work with Claude in parallel**. Each new thread is its own piece of work, so many can run at once.

- And **Claude does not have to wait for an @-mention**. With [untagged replies](https://claude.com/docs/claude-tag/users/when-claude-responds) on, Claude can be assigned a job in the channel and contribute on its own (lesson 7).

### Tool connections: what Claude can reach

- In channels, **Claude can reach your team’s tools**. On top of the channel’s history and discussions, Claude can read and work in the [tools connected to the channel](https://claude.com/docs/claude-tag/concepts/glossary#connection), so a task can finish in the thread where it was asked.

- **Claude can also use your own connectors, for your requests**. When a request you make needs a connector from your own Claude account, Claude asks for permission to use your tools, then uses them under your name, only for your request. You can also have Claude show you each response before it posts to the channel.

### Memory: how Claude learns and improves

- In channels, **your team’s standards become Claude’s standards**. Claude keeps memory notes for each channel, called channel notes. Decisions and corrections Claude saves go there and improve Claude’s judgment in that channel’s later work.

- **What every channel should know goes in workspace notes**. From a public channel, Claude can also save a [workspace note](https://claude.com/docs/claude-tag/users/memory), such as an organization-wide naming rule. Claude can use workspace notes in every channel of the workspace, so Claude is designed to save there only what no channel would mind everyone in the workspace reading.

In the illustration below, pick a team to watch one piece of work run in its channel: the request, the tools Claude reaches, the artifacts it posts back, and the team steering it.

## What Claude can use in a public channel

On top of what it can do anywhere ([lesson 1](/courses/introduction-to-claude-tag/tag-claude-and-see-what-happens)), Claude can see this channel's full history, including messages from before Claude was added, and use any tools connected to this channel. [Whoever sets Claude Tag up](/tutorials/claude-tag-admin-guide) decides which tools each channel is connected to, and those tools work the same for everyone who asks

is covered by the organization.

### What connections add

A channel can be connected to tools your team already uses, like GitHub, Google Drive, your CRM, or the team calendar; [whoever manages Claude Tag for the channel](/tutorials/claude-tag-admin-guide) sets these up. These are called [connections](https://claude.com/docs/claude-tag/concepts/glossary#connection). With them, Claude can move straight from the discussion to the work. With the right tools connected in a channel, Claude can:

- **Sales:** pull the account from the CRM before a call

- **Data:** run the warehouse query that answers the question in the thread

- **Support:** draft the reply on a support ticket

- **Engineering:** open the pull request for the fix the team just agreed on

In these tools Claude acts as itself, under its own account, with the access the channel was given. The result lands in the thread as specified in your request, or in whatever form fits: Claude can do the work in your tools, or build a page with a link the team can revisit and Claude can continue to edit. The [use-case library](https://claude.com/docs/claude-tag/users/use-cases) shows work like this for each role and tool.

### Your own connectors, for your requests

Claude can also use the [personal connectors](https://claude.ai/customize/connectors) you have set up in your own Claude account, like your calendar, inbox, or issue tracker, when a request you make in the channel needs them, where it's available to your organization. Ask `@Claude add Thursday's launch review to my calendar` in the team channel, and it can do that for you.

In those tools Claude works under your name, the same as in a DM. Claude shows you a prompt that only you can see before it uses your personal connectors in a channel:

- **Allow:** Claude posts its responses directly. It first checks each response and holds any that look sensitive for you to review. The check can miss things.

- **Allow with review:** Claude shows you every response to approve before it posts.

- **Don't allow:** Claude does not use your connectors for this request.

On the Enterprise plan, an Owner of your Claude organization can remove one of the two Allow choices. What Claude posts back is visible to everyone in the channel, like any other reply.

#event-prepPriya’s screen

PML

PPriya@Claude find 20 minutes tomorrow with Marcus and Lydia for the walkthrough prep and send the invite.

## Protecting your privacy and data

### Whose access Claude is using

In a channel, Claude works with one of two kinds of access. In the team's connections it has [its own account](https://claude.com/docs/claude-tag/concepts/agent-identity) and acts as itself, so the team can see who did what. In your connectors it acts under your name, and only for you.

- **In a team connection, Claude can do only what Claude's own account in that tool allows:** your admin sets up that account, and anything Claude does there appears under Claude's account, not your name.

- **Anyone in the channel can use a team connection with the level of access Claude's account is set to:** for example, if that account can make changes in your issue tracker, anyone here can ask Claude to update a ticket; if it can only read, Claude can look tickets up but not change them. [How channel access works](https://claude.com/docs/claude-tag/concepts/agent-identity#agent-access) has more.

- **Your personal connectors serve only your requests:** Claude acts under your name in those tools, including making changes, and no one else in the thread can direct that work.

- **You can stop a task that is using your connectors:** select **Stop** under Claude's message saying it is going to use your connectors.

- **No reach into anyone else's private channels or DMs:** Claude cannot read them from here.

> Check your own setup Ask in the channel: @Claude what can you access from here? lists the tools connected to this channel.

Everyone in the channel sees the work, so restricted information belongs in a private channel ([lesson 4](/courses/introduction-to-claude-tag/claude-in-a-private-channel)) and work only you should see in a DM ([lesson 2](/courses/introduction-to-claude-tag/claude-in-a-dm)).

## Try it

### Have Claude fetch one real record

In your workspace, in the channel where your work happens · 10 minutes

- Ask `@Claude what can you access from this channel?`

- Pick one tool or data source from its list. If a tool you need is missing, ask whoever manages Claude Tag for the channel to connect it.

- Have Claude fetch one real item from it. Change the underlined parts to match your channel, then copy it in: Y @Claude using the connected CRM [the connected CRM / the connected ticketing tool / the connected data warehouse / the connected project tracker / the connected drive] , pull the open opportunities and next steps for [the open opportunities and next steps for / the last five activities logged on] . Link each item to where it lives so I can check it. Underlined parts are yours to change. Copy message

- Open that item at its source and compare: is Claude's version current, is anything missing that you can see there, and did it say where each figure came from? If something is off, say so in the thread and watch it correct itself.

- If a colleague is around, you can also ask them to reply in the thread with one correction and watch Claude take it; that is the part a DM cannot do.

**Done when:** you've compared what Claude retrieved against the source, and told it about anything that didn't match.

> The Configure link under any Claude reply opens a page that lists this channel's connections too.

## Before you move on

**Key takeaway:** in a channel the work is the team's: others steer it, the team's tools are in reach, and what Claude learns helps everyone in the channel.

**After practicing:** You will have had Claude fetch one real record from a connected tool and checked it against the source, and you will know what this channel can access.
