# 1.4 — Phased rollout and change management
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Delivery Methodology · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/delivery-methodology/486628
- **Bản tiếng Anh nguyên gốc:** [`04-phased-rollout-and-change-management.en.md`](./04-phased-rollout-and-change-management.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> LESSON 4 OF 7 · DELIVERY METHODOLOGY

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Adoption is a curve. Every pilot follows it.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson, you'll be able to read the adoption curve, recognize the two dynamics unique to AI tool rollouts, and make the right call on when to intervene and when to let it run.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SHOW ALL TOPICS BUTTON TOPIC 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Progression

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## From supervised to agentic: a predictable progression
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Every Claude Code adoption follows a three-phase curve. The phases don’t vary much by client. The duration and depth of each phase vary a lot.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Week 1: Supervised use

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Developers run Claude with manual approval for every action. They’re building trust in the output and calibrating their prompting style. Velocity is often slower than without Claude. This is expected. Don’t intervene on velocity in Week 1.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Weeks 2–3: Increasing autonomy

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Developers begin approving more actions in advance and running Claude on larger task chunks. Plan mode usage increases. Some begin exploring auto-accept mode on low-risk tasks. This is where CLAUDE.md quality starts to matter.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Week 3–4: Agentic mode for defined task classes

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Developers identify specific task types where Claude’s output is reliable and hand those off with minimal supervision. PR cycle time improvement becomes visible here.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> *Day 30+: Institutionalized pattern*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Usage is routine, not experimental. The team has developed informal norms about what to delegate, how to supervise, and how to brief Claude for new task types. This is the target state. It can’t be forced earlier.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What’s Different About AI Adoption

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Two dynamics that don’t appear in ordinary tool rollouts
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Treat Claude Code like a SaaS rollout and you’ll misread the early data and intervene at the wrong moments.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The week 1 dip

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Velocity slows before it accelerates

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Developers are learning a new interaction model, not just a new tool. The prompting loop, the supervision decisions, the judgment about what to delegate: these take time to calibrate. Usage will look low and output will look inconsistent. This is not a signal to intervene with training. It’s a signal that calibration is happening.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The plateau effect

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Usage stabilizes at sub-optimal levels without a catalyst

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> After the Week 1 dip, many developers find a comfortable usage level and stop experimenting. They’ve learned one or two delegation patterns that work and they stick to them. Without active champion intervention or a structured Week 2/3 session (Code 201, observability depth), plateau can look like adoption but the ceiling is much lower than it should be. This is when champion enabling matters.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When to Intervene

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## A developer is stuck. The question is whether to help now or wait.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The wrong intervention at the wrong moment sends adoption backwards. There is a simple test.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The test is whether the developer is stuck on a **Claude Code problem** or a **workflow design problem**. If they can’t get Claude to do what they want (hallucinated output, prompt failures, context issues), that’s a technical intervention — help now. If they’re doing the same tasks they always did and Claude is just a faster autocomplete, that’s a workflow design problem — the delegation pattern needs rethinking, not the prompting technique.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Week 1 interventions:** technical calibration, CLAUDE.md setup, first CLAUDE.md commit. Don’t push for velocity.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Week 2 interventions:** delegation pattern review, plan mode encouragement, Code 201 session. Watch for plateau.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Week 3 interventions:** auto-accept mode for defined task classes, hook configuration, agentic task structuring. Look for the teams whose usage is still climbing vs. those who plateaued.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Week 4:** document the usage patterns. What worked? What broke? What should the team’s CLAUDE.md say that it doesn’t say yet?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Adoption Rule

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A developer who has stopped experimenting is not a success story. **Plateau is not adoption.**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOPIC 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Simulation · Make the Call

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Helios Software Day 16
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Helios Software. Day 16 of a 30-day pilot. 10 developers. Java-to-Kotlin migration use case. The data is starting to come in. Three decisions, up to 6 points.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Live Scenario The Helios Software Day 16 3 decisions · 6 pts max

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Score **0**/6

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Step 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 1 · Reading the data

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> PR cycle time is flat compared to baseline. Usage data shows developers averaging 45 minutes per day in Claude Code. Prompting patterns haven’t changed since Week 1.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What does this tell you?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose one

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Adoption is failing: Claude isn’t helping with migration tasks

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The usage data contradicts this. Forty-five minutes daily is real engagement. The pattern hasn’t evolved, not collapsed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The team has plateaued and needs a Code 201 session to advance delegation patterns

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flat PR cycle time with consistent usage is the plateau signature. The tool is in their workflow but the ceiling hasn’t been raised.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> It’s too early to draw conclusions

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Day 16 is not too early. This is exactly when plateau becomes visible. Waiting until Day 25 leaves insufficient time to intervene.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Step 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 2 · Intervention choice

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You’ve identified a plateau. What’s the right move?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Which intervention best breaks the plateau at Day 16?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose one

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Schedule a Code 201 session focused on plan mode and auto-accept for low-risk migration subtasks

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This directly addresses the delegation ceiling. Developers learn how to structure tasks for higher-autonomy execution.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Share examples of what other teams are achieving with Claude Code

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Useful context but doesn’t change the delegation pattern. Use it as motivation framing alongside the Code 201 session.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Increase check-in frequency to daily standups

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Monitoring doesn’t change behaviour. The plateau is a workflow design problem, not a visibility problem.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Step 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 3 · Champion activation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> After the Code 201 session, one developer (Priya) has made rapid progress. Her PR cycle time is down 40% from baseline. The rest of the team is still at plateau.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> How do you use Priya’s progress?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose one

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Have Priya run a 30-minute demo showing her CLAUDE.md setup, delegation patterns, and two before/after PR examples

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Peer demonstration is the most effective adoption lever. It’s concrete, credible, and replicable by teammates.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Feature Priya in your weekly report to the CTO

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Good for stakeholder management but doesn’t change the team’s usage patterns. Use this alongside the peer demo, not instead of it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Ask Priya to mentor each developer individually

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Scales poorly. Priya’s time is better spent on a single group demonstration than ten one-on-ones.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> end sim-steps

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Day 16 Simulation Complete

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 0/6

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Your decision trail

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Run the scenario again

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> end sim Lesson close

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 4 OF 7 COMPLETE

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## You can read the adoption curve. Now build the team behind it.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Adoption is a design problem, not an enthusiasm problem. **Plateau** is predictable and addressable. The three-phase curve gives you the language to describe what’s happening and the intervention map to respond.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Up next · Lesson 5

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Champion enablement

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Champions are the practitioners who turn individual adoption into team-wide change. The next lesson covers what they need to succeed and how to equip them.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
