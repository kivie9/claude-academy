# 2.2 — What You Now Know That Clients Need to Hear

- **Source:** https://anthropic-partners.skilljar.com/partner-basecamp/478260/scorm/3h2n6n52f5v2x

---

These are positions you can take into a meeting. Client-ready arguments, not session summaries.

Foundations

Foundations

### Most AI failures aren't model failures. They're implementation failures.

Your clients will say their AI "isn't working." The instinct is to swap models. Basecamp gave you a better diagnostic: separate scoping problems (wrong use case) from model behavior problems (bad prompts, broken context, poor tool design) from model selection problems (wrong tier). Different diagnoses, different fixes. Most of the time, the first artifact you should ask for isn't a benchmark. It's the system prompt.

Here's what makes this land with Anthropic behind it: 99% of organizations aren't using the full capability of the latest `Opus 4.7`. The bottleneck is never the model. It's the implementation layer around it. Claude's calibrated uncertainty makes this diagnosable. The model flags when it doesn't have enough information instead of confabulating. You can show this live in a client meeting. Give Claude a question outside its knowledge and watch it say "I don't know." No competitor does this as reliably.

Slide: Diagnostic Loop

From the Session

The diagnostic loop

Every AI system you'll debug — yours or your customer's — follows this same shape.

1 **Symptom**

What the customer reports. In their words, not yours.

2 **Hypothesis**

What you suspect before seeing internals. Email-only forces the discipline.

3 **Evidence**

Artifacts that confirm or kill your hypothesis.

4 **Recommendation**

Fix scoped to the actual root cause. Not "try a different model."

**The client move:** When a client says "our AI isn't performing," ask for the system prompt and the last ten failure cases before you touch the model. You'll find the root cause in the implementation 80% of the time.

Evaluation

Evaluation

### If you can't measure it, you can't deploy it. Evals are the product.

Anthropic's core position: evaluation is engineering, not a checkbox. You learned the full stack. Tasks with defined expectations. Graders (code-based, model-based, human-based). Eval suites. Trials for non-determinism. The Cera medical scribe case made it real: hallucination rates swung from 1% to 12% because the eval prompts were poorly designed, not because the model degraded.

Why this matters for your practice: most enterprises still don't have evals. They try new models and decide based on feel. As agents take on larger, more consequential tasks, evals become the load-bearing wall. This is probably the most durable consulting offering you can build. Help clients stand up an evaluation program that survives model upgrades and gives them real measurement instead of intuition.

Slide: Eval Pipeline

From the Session

Every eval works the same way.

📝

**Input** The test scenario you feed the model.

→

🤖

**Model** The AI you're testing.

→

💬

**Output** What the AI actually said.

→

✓

**Grader** Judge if it's good.

→

📊

**Score** The measurement.

Five parts. Same structure every time. The grader is where most of the design work lives — and where most eval programs fail.

Slide: Grader Types

From the Session

The Grader

The logic that decides whether the output was good enough. It's the hardest part of eval design — and the part most teams underinvest in.

Exact Match

Grader Type 01

Exact match.

Output must equal a specific expected string. Simple to build, but brittle — AI rarely produces identical text twice. Best for structured outputs: JSON fields, specific codes, numerical values.

Expected: "49.99" Got: "The jeans cost $49.99" Result: ✕ FAIL

Fast Free Very Brittle

Rule-based

Grader Type 02

Rule-based.

Checks specific conditions: does it contain keyword X? Is it under 200 words? Did it call the right tool? More flexible than exact match. Most of your early eval work lives here.

Check: response contains "49.99" ✓ PASS Check: called get_product("jeans") ✓ PASS Check: ≤ 2 tool calls ✓ PASS

Fast Cheap Good for Constraints

LLM-as-judge

Grader Type 03

LLM-as-judge.

Use a second AI call to evaluate the response. You prompt it: "Here's the task and the response — rate the quality." Flexible enough to handle nuance, tone, and reasoning.

**What do you sell?** Many valid answers.

**Which is a better deal?** Requires reasoning.

**I have $100, what should I buy?** Subjective recommendation.

**Powerful but not free** — you're making an API call to grade every API call. And your judge needs its own prompt engineering.

Most enterprises default to LLM-as-judge because it feels the most flexible. But the cost adds up fast — you're doubling your API spend on every eval run. Start with exact match and rule-based graders where you can. Use LLM-as-judge for cases that genuinely need reasoning or subjective judgment. The discipline of choosing the right grader is what separates eval programs that scale from ones that quietly get abandoned.

**The client move:** For any client who's run a pilot, ask: "How do you know it's working?" If the answer is manual spot-checking or user surveys, you have an engagement.

Architecture

Architecture

### Context engineering is a first-class design decision.

How an agent manages its context window determines whether it survives production. You learned the failure modes: context rot, token bloat from surfacing all tools at once, catastrophic compaction. The `Agent SDK` addresses each one. Auto-compaction. Progressive tool discovery. Surgical context editing.

In the mini-hack exercise, teams diagnosed a broken ticketing agent where sub-agents were claiming resolution on issues they hadn't actually fixed. The fix was structural: post-tool-use hooks that verify the agent solved the problem, not just said it did. That's the difference between a demo that works and a system that ships.

Slide: Agentic Loop

From the Session

The Agentic Loop

Your code orchestrates. Claude decides which tools to call and when to stop.

User Message → API Call → stop_reason? → tool_use → Execute Tool → Append Results → ↺ Loop until end_turn

**20 lines of Python.** Every framework — LangChain, Agents SDK, CrewAI — is abstraction on top of this pattern. Most agentic failures don't happen in the model call — they happen between tool execution and the next loop iteration, where results get appended incorrectly or verification is skipped. That's where post-tool-use hooks live, and why the ticketing agent in the mini-hack was claiming resolution on issues it hadn't actually fixed.

Slide: Context Engineering

From the Session

Context Engineering

**Context Is a Finite Resource**

New tokens consume some portion of the model's attention budget. More is not always better.

**Implement Progressive Disclosure**

Surface the right information at the right moment. Agentic search, skills, and tool-engineering are your levers.

**Tune Agents to Find, Navigate, and Persist the Right Information**

Design agents that retrieve selectively, navigate efficiently, and retain only what's needed downstream.

These are design criteria, not abstract concepts. When reviewing a client's agent, run each one: is context being treated as finite? Is information being surfaced progressively? Is the agent retrieving selectively or pulling everything at once? The answer tells you exactly where the design is breaking.

Read the article: [Effective Context Engineering for AI Agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)

Slide: Prompt vs Context Engineering

From the Session

Prompt Engineering vs. Context Engineering

![Prompt engineering vs. context engineering diagram](https://www.anthropic.com/_next/image?url=https%3A%2F%2Fwww-cdn.anthropic.com%2Fimages%2F4zrzovbb%2Fwebsite%2Ffaa261102e46c7f090a2402a49000ffae18c5dd6-2292x1290.png&w=3840&q=75)

This distinction matters the moment a client's agent stops scaling. Prompt engineering runs out of headroom fast — adding more instructions doesn't fix an agent drowning in irrelevant context. Context engineering is the design discipline that takes over from there. If a client is still framing their agent problems as "we need a better prompt," they haven't made this shift yet.

**The client move:** When a client's agent prototype fails in production, the first question is "how are you managing context?" Bring progressive disclosure and compaction strategy into the design phase. Not as cleanup after launch.

A new option worth knowing: Claude Managed Agents (now in public beta) is a fully hosted agent harness — secure sandboxing, built-in tools, server-sent event streaming. For clients who don't want to manage orchestration infrastructure, it removes that layer entirely.

Competitive Positioning

Competitive Positioning

### Lead with intelligence. Apply countermeasures for latency and cost.

When clients raise latency or cost objections, exhaust countermeasures before downgrading. Prompt caching eliminates up to 90% of repeated-context costs. Streaming solves perceived latency. You can route simple queries to `Haiku` and reserve `Opus` for complex reasoning. Effort control tunes thinking depth. Most partners haven't tried all four before switching models.

You saw the head-to-head: `GPT-5.0` with extended thinking versus `Claude Sonnet 4.5` with no optimization. Claude won on both latency and reasoning. `Opus 4.7` uses adaptive thinking that scales with task complexity — simpler queries stay lean, harder problems get full reasoning depth. For CodeRabbit's code review workloads, Opus 4.7 runs faster than GPT-5.4 xhigh with no sacrifice in output quality.

Slide: TTFT Journey

From the Session

What happens between send and response.

Understanding where latency lives lets you target the right countermeasure.

01

Prompt sent

→

02

API routing

→

03

Tokenization

→

04

Inference

→

05

Response

TTFT

time to first token

Total

total latency — every stage, every time

Slide: Countermeasures

From the Session

The full countermeasure stack.

Exhaust these before recommending a model downgrade.

01

**Streaming**

Send tokens to the user as they're generated. Reduces perceived latency significantly.

02

**Model Selection & Routing**

Use Haiku for latency-sensitive tasks and route to larger models only when needed.

03

**Prompt Caching**

Cache repeated prompt content. Up to 50% faster on cache hits. Most effective over 30k tokens.

04

**Prompt Optimizations**

Reduce prompt length and output token size (OTOS) to lower processing time across the board.

05

**Parallel Tool Use**

Execute multiple tool calls simultaneously, reducing total round-trip time in agentic workflows.

06

**Context Window Management**

Cap input tokens for latency-sensitive applications. Customers commonly cap at 50k–100k tokens.

07

**Speculative Caching**

Pre-cache prompts likely to be used soon so cache hits are ready before the request arrives.

08

**Effort / Thinking Usage**

Lower the model's reasoning effort for tasks that don't require deep thinking. Cuts tokens and latency.

09

**Programmatic Tool Calling**

Handle deterministic or simple tool calls in code rather than sending them back to the model.

10

**Framework Overhead Reduction**

Test direct API calls versus abstraction layers like LangChain, which can introduce hidden latency.

11

**1P vs. 3P**

First-party versus third-party deployments may contribute to latency fluctuations — the gap has closed substantially as of late, but worth benchmarking.

**The client move:** Don't let a client downgrade before you've applied the countermeasure stack. Walk them through caching, routing, streaming, and effort control first. The performance objection resolves without sacrificing intelligence.

Strategy

Strategy

### The cost of building is going to zero. The value is deciding what to build.

The old model: a small team decides what to build, then a large team spends months executing. Implementation cost dominated the pyramid. With AI coding tools driving that cost toward zero, the pyramid inverts. Deciding what to build becomes the bottleneck and the highest-value activity. That's the architect's job. The product designer's job. Your job as an advisor.

Sit with this for a second: deciding what to build hasn't been automated. It may be the last thing that gets automated. Pair this with the eval insight and two irreducibly human functions emerge. Defining what to build. Evaluating whether it's working. Everything in between is accelerating toward automation. Your value lives at both ends.

**The client move:** When a digital native client tries to implement your architecture on their own, don't compete on building speed. Compete on the decision layer: use case selection, eval design, architecture judgment. That's what doesn't get commoditized.

Trust

Trust

### The advisor who recommends against their own product earns the longer relationship.

Path 1 of the Solution Path Decision Framework is "Don't Use AI." That's not modesty. It's positioning. Anthropic teaches this deliberately. A partner who recommends simpler approaches or different models when the data says to earns trust. That trust gets you invited back for the projects where Claude is the answer.

This is where the Anthropic philosophy becomes a selling tool, not just a talking point. Helpful, honest, and harmless isn't just a training principle for the model. It's how the company operates with customers. Being transparent when a problem doesn't fit the platform builds long-term trust with technical decision makers. If clients sense you're optimizing for your own revenue instead of their outcome, the relationship is done.

**The client move:** In your next conversation, name one thing AI shouldn't be used for in their business. Then name three where Claude creates the most value. Honesty first, recommendation second. That sequence wins.
