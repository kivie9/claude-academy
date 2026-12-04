# 1.7 — Subagents and parallel orchestration
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Extensibility · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/extensibility-course/486611
- **Bản tiếng Anh nguyên gốc:** [`07-subagents-and-parallel-orchestration.en.md`](./07-subagents-and-parallel-orchestration.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> HERO

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 7 OF 8 · EXTENSIBILITY

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The task is too large for one context. Subagents split the work.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson you can design a subagent pattern for a multi-step engagement task, explain the context isolation model, and advise a client team on when subagents are the right tool versus parallel Claude instances.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 1: Subagents vs parallel Claude

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Architecture decision

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Two orchestration patterns: choose based on need
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The client's security team asks: "Can Claude Code run a security audit while a developer keeps coding, without one polluting the other's context?" Yes. That's exactly what subagents are for.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A commonly asked but different question is: "Can we run two independent features simultaneously?" That's not subagents — that's parallel Claude instances, and it's a separate pattern.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The two get confused because both involve multiple Claude processes running at the same time. The difference is in how they relate: one pattern has a parent coordinating children and collecting their output; the other has independent instances that never communicate.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **The key distinction** **Subagents return results** to the main agent. Parallel Claude instances **ship work independently**. Getting this wrong is the most common subagent design error on engagement teams.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> |  | Subagents | Parallel Claude instances |
> | --- | --- | --- |
> | What it is | Specialised mini-agents spawned within your session | Independent Claude Code instances in separate terminals |
> | Context | Isolated sub-context; returns results to main agent | Full independent context per instance |
> | When to use | Delegate specialised work without polluting main context | Multiple tasks that could each ship as separate PRs; hours of independent work |
> | Coordination | Automatic: main agent waits for results | Manual: you manage across terminals; TMUX for awareness |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> If you’ve run engagements with parallel workstreams reporting to a single project lead, you already know this model: the main agent is the PM, subagents are the workstreams, and only the deliverables come back up.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 2: Subagent anatomy

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Structure

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Subagent anatomy: a spec file in the agents directory
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Each subagent is a markdown spec file. Claude reads the description to decide which subagent to spawn for a given task.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Directory structure

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `my-project/ ├── CLAUDE.md ├── agents/ │ ├── code-reviewer.md ← each file is a subagent spec │ ├── security-auditor.md │ └── researcher.md └── src/`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> security-auditor.md (example spec)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `name: security-auditor description: Scans for SQL injection, XSS, CSRF, and OWASP Top 10 vulnerabilities in modified code. Returns a structured findings report. tools: Read, Grep, Bash`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Two fields drive the subagent pattern. The `description` is how the main agent decides which subagent to spawn for a given task. Write it the same way you'd write a Skill description: explicit about the trigger condition. The `tools` list scopes the subagent to exactly what it needs. A security auditor doesn't need Edit or Write access.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 3: Security audit pattern

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Canonical pattern

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The three-agent security audit: the engagement pattern to propose first
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The most concrete subagent pattern in the source material, and the one most likely to resonate with a client's security team.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Main agent

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Writing the feature

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Full context window. Owns the coding task. Spawns the audit subagent when the feature is ready for review.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ↓

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Audit subagent

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Scans for OWASP Top 10

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Isolated context. Only sees the code it was given and its own tool results. Returns a structured findings report, not its full reasoning process.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ↓ findings

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Remediation subagent

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Fixes the vulnerabilities

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Receives the findings report. Applies targeted fixes. Returns the remediated code to the main agent.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ↓

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Main agent

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Secure feature complete

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Main context stayed clean throughout. Receives the final remediated output. The audit detail never entered the main context window.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Engagement application:** Propose this to clients who need to demonstrate security governance on AI-generated code. The pipeline produces an auditable trail (each subagent's task and output can be logged) without slowing down the main development flow.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 4: Context isolation + failure handling

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Context isolation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## What the subagent sees, and what happens when it fails
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Context isolation is the main benefit of subagents. It's also the constraint you need to design around.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **What the subagent sees:** its own system prompt (from the spec file), the task it was given by the main agent, and its own tool results. It does not see the main agent's full conversation history. This is the mechanism that keeps the main context clean. The audit subagent can do extensive analysis without the findings flooding the developer's working context.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **What it doesn't see:** prior messages, MCP connections established in the main session (unless explicitly passed), or the main agent's current file state beyond what's included in the task description. Design subagent tasks to be self-contained.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Network and credentials:** Subagents operate within the same Claude Code session and use separate context windows. This is not the same as process-level or network-level isolation. Before delegating sensitive tasks, verify that the client's network policy, proxy rules, and credentials apply as expected to subagent operations — don't assume isolation that hasn't been explicitly confirmed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Failure handling: design for it upfront

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When a subagent fails, the main agent receives an error result instead of a success result. The main agent is responsible for handling it: retry, skip, or escalate. **Don't build pipelines where failure of one subagent silently corrupts the next.** The remediation subagent receiving a failed audit output is the most common failure mode. Make the audit result explicit and validate it before passing it downstream. In the security audit pattern: if the audit subagent fails to parse a minified file, the main agent receives an error result. Not a null response. Not a silent skip. It looks like: `{ status: 'error', message: 'Parse failed: minified file at /dist/app.min.js' }`. The main agent then decides: retry with a different approach, flag the file for manual review, or proceed with the other audit results. None of that happens automatically. It has to be written into the main agent’s instructions.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> INTERACTION: True/False + Decision

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Check your understanding

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Subagents: two statements
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Mark each statement True or False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The main agent's instructions determine how a subagent failure is handled — there is no automatic recovery built into Claude Code.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **True.** Claude Code returns an error result to the main agent; what happens next is entirely determined by the main agent's instructions. If you want retry logic, flag-and-continue behavior, or escalation, write it in. Unhandled subagent failures stall the pipeline.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> If a subagent fails, Claude Code automatically retries it until it succeeds.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **False.** There is no automatic retry. The main agent receives an error result and decides how to respond: retry, skip, escalate, or proceed with partial results. Write this handling into the main agent's instructions. An unhandled subagent failure will stall the pipeline.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Both correct.** Context isolation and explicit failure handling are the two design constraints to carry into every subagent pattern you propose.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> INTERACTION: Decision Scenario 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Engagement scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Subagents vs. proxy policy: what's your move?
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The right architecture is clear, but the constraint is organizational. Three responses are below: one investigates before conceding.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Orchestration

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A client's IT team says their proxy policy will block subagent spawning. The developer wants parallel lint, security, and test subagents after every code change. What's your first response?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Switch to three parallel Claude terminals instead, each running one check independently.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Accept the restriction and redesign as a sequential single-agent flow.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Ask IT what specifically is being blocked. Subagents run within the same Claude Code session and do not make separate outbound connections. The restriction may not apply.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **C is correct.** Subagents are spawned within the session process and do not make outbound API calls to spin up. Proxy restrictions typically apply to HTTP/S calls, not in-process spawning. The IT team is likely confusing subagents with external API calls. Clarify before redesigning anything. **A:** Switching to parallel terminals solves the wrong problem. The proxy concern hasn't been validated yet — and parallel instances lose the coordination and result-collection the developer actually needs. **B:** Accepting the restriction without interrogating it is the most costly option. A single clarifying question may dissolve the concern entirely.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> INTERACTION: Decision Scenario 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Same engagement, week two. The security audit subagent is running.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Failure handling

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The security audit subagent fails with a parse error on a minified file. Lint and test subagents have already returned clean results. What does the main agent do?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Marks the entire pipeline as failed and stops, because the audit result is incomplete.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Automatically retries the audit subagent until the parse succeeds.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Receives the error result, logs the specific failure, flags the file for manual review, and proceeds with the lint and test results.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **C is correct.** This is what “design subagent tasks to be atomic” means in practice. Each subagent returns either a result or an error. The main agent handles them independently, proceeds with what it has, and logs what failed. Build that failure-handling logic into the main agent's instructions upfront. **A:** Halting the pipeline discards two clean results because one subagent hit a file it couldn't parse. Atomic task design exists precisely so a single failure doesn't invalidate unrelated work. **B:** There is no automatic retry. The main agent receives the error result and acts on whatever its instructions say — if those instructions don't address failure, the pipeline stalls.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON CLOSE LESSON 7 OF 8 COMPLETE Subagents designed. *Now package everything.* **Subagents return results; parallel instances ship work.** The three-agent security audit pattern is your first proposal when a client needs governance on AI-generated code. It demonstrates the model without requiring architectural changes to the development flow. UP NEXT · LESSON 8 Plugin marketplaces and dependency versioning Day 30 is approaching. The MCPs, Skills, hooks, and subagents you've built need to survive after the engagement ends. Lesson 5.8 covers how to package them into a plugin and hand them off to the client's CoE.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
