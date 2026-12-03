# 2.1 — Refine Claude's work through memory and instructions

- **Course:** Introduction to Claude Tag *(New on Claude Academy)*
- **Section 2:** Shape how Claude works in your channels
- **Lesson URL:** https://academy.claude.com/courses/introduction-to-claude-tag/refine-claudes-learning-through-feedback

---

## How Claude learns, and how to give feedback

When you correct Claude or tell it how your team works, you usually want that to apply next time too, not only in the thread you are in. Claude Tag has two places for things that should last:

- **Memory:** notes Claude writes down about the channel and your work. You can also add to them by telling Claude in a message.

- **Channel instructions:** rules a person types into the channel's settings page. Claude follows them in every thread.

|  | Memory | Channel instructions |
| --- | --- | --- |
| What it is | Notes Claude keeps about the channel | Rules a person writes for the channel |
| How you change it | Tell Claude in a message | Edit the channel’s settings page (Configure, under any Claude reply) |
| Use it for | Things Claude picks up as it works: corrections, preferences, who owns what | Rules for every thread: the channel’s purpose, tone, when to reply, what never to do |

If a note and an instruction disagree, Claude follows the instruction.

*For a deeper dive on what Claude learns, see [what Claude remembers](https://claude.com/docs/claude-tag/users/memory).*

### Memory

Memory is Claude's notes about your channel. When you tell Claude something that should apply next time too, like a correction, a preference, or who owns what, it saves a note. It also saves notes on its own as it works. In later threads, Claude reads these notes before it answers. Anyone in the channel can ask Claude to add, change, or delete a note. Each note is scoped either to one channel or to the whole workspace:

- **To add a note:** `@Claude remember for this channel: …`

- **Channel notes** apply in that channel only. Claude keeps a separate set of notes for each channel. In your DM, Claude also keeps notes, and those stay with that DM and are not used in any channel.

- **Workspace notes** apply in every channel. Claude saves one only from a public channel, and only for things everyone should know, like a company-wide naming rule. See [what Claude remembers](https://claude.com/docs/claude-tag/users/memory).

### How to keep memory useful over time

Claude keeps adding notes as it works, so notes can go out of date as your organization changes. At any time, you can ask Claude to show, correct, or update them:

- To [see what it has picked up](https://claude.com/docs/claude-tag/users/memory#check-and-correct-what-claude-tag-remembers): `@Claude what do you remember about this channel?`

- If something is wrong, correct it: `@Claude remember for this channel: [corrected version]`

- If something is stale, remove it: `@Claude that’s outdated, forget the entry about [topic].`

Owners of your Claude organization can also [view, edit, and delete](https://claude.com/docs/claude-tag/users/memory#check-and-correct-what-claude-tag-remembers) a channel's notes and the workspace notes in Claude Tag's admin settings on claude.ai.

### Channel instructions

Channel instructions are rules someone on your team types into the channel's settings page, for example: "This channel handles billing questions. Keep replies short. Never contact customers directly." Claude reads them at the start of every thread. They are guidance Claude follows closely, not a hard lock: for anything that must never happen, use a setting or an access control rather than a sentence.

- **Good uses:** the channel's purpose, what to reply to without being tagged, tone and length, which sources to answer from, where to file things.

- **Where to edit them:** click [Configure](https://claude.com/docs/claude-tag/users/good-habits#configure-claude-for-a-channel) under any Claude reply. Usually anyone in the channel with a Claude account at your organization can edit them; an admin can [lock the page](/tutorials/claude-tag-admin-guide#configure-page). If it is locked, ask whoever manages Claude Tag for your channel.

- **Also on that page:** the [How Claude participates](https://claude.com/docs/claude-tag/users/when-claude-responds#turn-automatic-replies-on-or-off) setting, which controls whether Claude replies without being tagged ([lesson 7](/courses/introduction-to-claude-tag/proactivity-let-claude-reply-without-being-tagged)), and the list of connected tools, which only admins and [channel managers](/tutorials/claude-tag-admin-guide#who-can-do-what) can change.

- Changes apply to new threads, so test in a fresh one.

- **For more:** see [how to set channel instructions](https://claude.com/docs/claude-tag/users/good-habits#configure-claude-for-a-channel).

You will see the whole page, with what sits beside the instructions, in [lesson 10](/courses/introduction-to-claude-tag/expand-what-claude-owns).

Example channel instructions for a bug triaging channel:

```
This channel triages customer bug reports for the billing service.
When a new message contains an error ID, start a thread:
- look the error up in the monitoring tool
- link the dashboard
- propose an owner
Otherwise stay quiet unless tagged.
Keep replies under six lines; link to logs rather than pasting them.
File confirmed bugs in the tracker with the label from-chat.
Investigation is read-only; never touch production.
```

**Memory can hold a rule too; it just [holds it more loosely](https://claude.com/docs/claude-tag/users/memory#make-an-instruction-stick) than instructions do.** Some feedback, like formatting and voice rules, can live in either place. To try a rule out quickly, tell Claude "remember for this channel: keep replies under six lines" in the channel: it saves it to memory and follows it.

### To recap

**Memory** holds what Claude learns as it goes and the rules you are trying out. **Channel instructions** hold the rules that have proven themselves and must apply in every thread. When a rule you tried in memory has settled, move it to the channel's instructions. If you don't have edit access to the instructions, ask whoever manages Claude Tag for the channel to promote it.

> Check your own setup Asking @Claude what do you remember here? in the channel shows the memory. Opening the channel's settings shows whether you can edit the instructions.

## Improving Claude's results

Now that you know how memory and instructionheck your own setup Asking @Claude what do you remember here? in the channel shows the memory. Opening the channel's settings shows whether you can edit the instructions.

## Improving Claude's results

Now that you know how memory and instructions work, when Claude's results are not what you expected you can usually spot the cause, and each cause has a fix:

| If you notice | Likely cause | What to do |
| --- | --- | --- |
| Replies feel thin or generic | Claude lacks access to the tools your work lives in | Ask whoever manages Claude Tag for the channel to [connect them to this channel](/tutorials/claude-tag-admin-guide#access-editor). Your own connectors can cover your requests, where it’s available to your organization. |
| Claude answers things it should leave alone | Claude lacks clarity on its job or role in this channel | Give Claude a job in [channel instructions](https://claude.com/docs/claude-tag/users/good-habits#configure-claude-for-a-channel) |
| The same correction keeps coming up | It was said once in a thread, without saying it was for the channel going forward | Say “[remember for this channel](https://claude.com/docs/claude-tag/users/memory)” |
| Claude doesn’t respond in this channel | It is not turned on for this channel | Ask whoever manages Claude Tag to turn it on here ([when Claude responds](https://claude.com/docs/claude-tag/users/when-claude-responds)) |

## Practice

Practice tailoring Claude’s response to a request by responding in the thread, and see how Claude uses memory to apply the improvements next time.

#call-prep

Today

MMarcus1:10 PM

@Claude prep me for the Acme renewal call at 2

Claude1:11 PM

Here’s your prep for the Acme renewal call at 2:00.**Account.** Acme Logistics, customer since 2023, $84k ARR, renewal closes Sep 30. They expanded from 40 to 65 seats in March.**People.** Rosa Ortiz (RevOps) is the champion; a new CFO, Martin Hale, joined in July and has not met us.**Usage.** Up 22% quarter over quarter, strongest in the routing module. Two support escalations in August, both resolved within SLA.**History.** In June they floated a 2-year term for a discount; we sent pricing on the 18th and have not heard back.…5 more lines · talking points, history, open items (the blocker is last)

> Channel notes Nothing saved yet What Claude saved for #call-prep. To see it in Slack, ask “what do you remember here?” To remove one, say “forget …”.

Pick something to tell Claude

@Claude shorter, please@Claude remember for responses in this channel, keep replies in a casual tone, under six lines, as bullets with the blocker in bold@Claude when you prep a brief here, also check #legal-review for open redlines@Claude no need to reply when someone just says thanks in here

Next morning

## Try it

### Save a pattern and see how it shapes Claude's work

In your workspace · 5 minutes

- Ask `@Claude what do you remember about this channel?` to see what it has already learned.

- Pick one task your team does regularly. Work with Claude on it and notice where its approach doesn't match how your team actually thinks.

- Name the principle it missed: "We always check what we shipped before recommending something new." "We prioritize by impact to retention, not just effort."

- Save it to memory: `@Claude remember for this channel: [pattern]`.

- Give Claude similar work again in a new thread. If the change doesn't land right, update the memory or try a different way of stating it.

**Done when:** you've added something to memory and watched how Claude's next answers shift.

## Before you move on

**Key takeaway:** say it in the channel; promote what must hold every time into instructions.

**After practicing:** You will have saved one correction to the channel's notes and seen it show up in Claude's next answer, and you will know whether you can edit this channel's instructions.
