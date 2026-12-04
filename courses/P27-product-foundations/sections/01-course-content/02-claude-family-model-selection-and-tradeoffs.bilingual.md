# 1.2 — Claude family model selection and tradeoffs
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Product Foundations · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/product-foundations/486588
- **Bản tiếng Anh nguyên gốc:** [`02-claude-family-model-selection-and-tradeoffs.en.md`](./02-claude-family-model-selection-and-tradeoffs.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> ═══ HERO ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 2 OF 3 · PRODUCT FOUNDATIONS

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Three models, one recommendation, and when to deviate
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson, you can recommend a model for a new Claude Code deployment and defend that choice against cost, speed, and capability objections.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ SECTION 1: The model family ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The model family

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Haiku is cheapest, Opus is sharpest, and Sonnet is where most production work lands.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude Haiku 4.5

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Lowest cost tier · 200k context

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Cost

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Speed

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Depth

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Fastest and cheapest. Use when volume and speed matter more than reasoning depth.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Best for:** real-time apps, sub-agents, CI/CD pipelines, inline completions, and high-volume scripted tasks where latency and cost dominate.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Tap to expand →

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude Sonnet 4.6

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Mid-range cost · 1M context

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Cost

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Speed

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Depth

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The production default for most Claude Code work. Best balance of speed and intelligence.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Best for:** day-to-day developer workflows, function writing, test generation, documentation, and most feature work. Where most pilots start.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Tap to expand →

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude Opus 4.8

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Highest cost tier · 1M context

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Cost

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Speed

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Depth

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Sharpest reasoning. Use for complex, long-horizon, high-autonomy work where accuracy outweighs cost.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Best for:** autonomous refactoring runs, multi-hour tasks, architectural review, and any work where getting it right the first time justifies the premium.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Tap to expand →

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Bars show relative position across the family, not exact figures. Verify current rates at anthropic.com/pricing before any client conversation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ SECTION 2: The decision ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The decision

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Start with Sonnet, move to Opus for sustained reasoning tasks, and reach for Haiku when volume and cost dominate.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Most pilots start with Sonnet and expand from there. High-volume or high-autonomy use cases are where the model mix gets more deliberate.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Start fast (Haiku path)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> High-volume or time-sensitive

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Sub-agent pipelines, CI/CD scripting, rapid prototyping, cost-sensitive deployments. When throughput and latency matter more than reasoning depth.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Start capable (Opus path)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Complex or long-horizon tasks

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Autonomous refactoring runs, multi-hour tasks, work where getting it right the first time outweighs cost. Sonnet handles everything in between.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ SECTION 3: The effort lever ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The effort lever

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Before you switch models, try adjusting effort first . It's a cheaper move.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The effort parameter tunes reasoning depth within a tier without switching models. On Opus 4.8, **xhigh** is available and is the recommended setting for coding and agentic work, often a better first lever than paying for a higher tier. On Sonnet 4.6, the parameter goes up to **high**, a useful lever before committing to Opus pricing. Writing unit tests for a 20-line utility function produces the same result at default effort as at extended thinking; a multi-file refactor with cross-module dependency analysis is where higher effort produces materially better output.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> To remember

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Model selection is an architecture decision; **effort tuning is a performance lever.** Know which you're reaching for before making a recommendation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Try the lever · effort on Opus 4.8

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Default

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> High

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> xhigh

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reasoning depth

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Relative cost

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **xhigh effort:** the recommended setting for coding and agentic work on Opus 4.8. You get the deepest reasoning the tier offers, often a better first move than paying for a higher model.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ DECISION / SCENARIO INTERACTION ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Put the framework to work.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Decision · Scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Your client is rolling out Claude Code for **50 developers doing routine feature work** (writing functions, generating tests, updating documentation). A small group will also run **overnight autonomous refactoring tasks** across legacy modules. What's your model recommendation?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A · Haiku 4.5 for all tasks

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Cost-efficient at scale, keeping the bill low across 50 developers.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B · Opus 4.8 for all tasks

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Ensures the best output quality across every type of work.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C · Sonnet 4.6 default; Opus 4.8 for overnight runs

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Match the model to the task type.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> D · Sonnet 4.6 for all tasks

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> One model across the entire team keeps configuration simple.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Haiku works for simple, high-volume tasks, but complex refactoring, architectural review, and multi-step agentic tasks all require Sonnet or Opus.** Using Haiku for everything degrades quality on the tasks that matter most to the client. The overnight autonomous runs in this scenario specifically need reasoning depth that Haiku cannot deliver reliably.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Opus is the right call for the overnight autonomous runs, but running 50 developers on Opus for routine feature work adds roughly 65% cost for no meaningful quality gain.** Sonnet handles function writing, test generation, and documentation updates at a comparable quality level and at a fraction of the cost. Match the model to the work, not to a single ceiling.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Correct.** Sonnet 4.6 handles routine feature work well at a reasonable cost. Opus covers the overnight autonomous runs where task complexity and duration justify the premium. This tiered approach gives the client cost efficiency on high-volume daily work while preserving reasoning depth for the tasks that need it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Sonnet for all tasks is a safe default, but you're overpaying for high-volume scripted tasks that Haiku handles just as well.** Haiku handles simple, high-volume tasks like docstring generation or inline completions at lower cost and lower latency, with no meaningful quality penalty for those use cases. Most enterprise teams do better with a tiered model than one model for everything.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ PRACTICE SUGGESTION ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ LESSON CLOSE ═══ Lesson 2 of 3 complete You have a model recommendation. Now *choose where to run it*. You can now map a client's workload profile to a **model recommendation** and explain the tradeoffs between **cost, latency, and reasoning depth**. Up next · Lesson 3 Platform options at a glance Seven deployment paths: how to match the right one to a client's cloud posture, seat type, and governance requirements.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
