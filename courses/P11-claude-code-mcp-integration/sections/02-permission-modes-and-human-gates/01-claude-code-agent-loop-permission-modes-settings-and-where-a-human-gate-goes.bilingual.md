# 2.1 — Claude Code agent loop, permission modes, settings, and where a human gate goes
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Claude Code, MCP & Integration · **Chương 2:** Permission Modes & Human Gates
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-code-mcp-integration/486744/scorm/173ln01ww7hgd
- **Bản tiếng Anh nguyên gốc:** [`01-claude-code-agent-loop-permission-modes-settings-and-where-a-human-gate-goes.en.md`](./01-claude-code-agent-loop-permission-modes-settings-and-where-a-human-gate-goes.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Permission Modes & Human Gates · · · 17 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Module 2 established how the agent loop works at the API level: the model calls tools, gets results back, and continues until the task is done.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude Code runs that same loop in your terminal but adds an additional layer: a permission system that gates every action the agent wants to take. Before you can configure anything, you need to understand how the loop runs and what the permission modes control.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## How Claude Code works through a task: explore, plan, and code
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When you hand Claude Code a task, it does not start writing immediately. It reads files, traces the relevant logic, and builds a picture of the codebase first; this is the exploration phase. Then, once it understands enough to propose a change, it creates a plan. A plan is a structured description of the edits it intends to make. Only after you review and approve the plan does it move into the code phase, where it writes and executes the changes.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This sequence matters for two reasons. First, it produces better output: Claude Code understands the codebase before touching anything, so it makes fewer assumptions and catches more downstream effects. Second, it is where the permission modes plug in: plan mode holds Claude Code in the explore phase, blocking all file edits and shell commands until you release it, making it a useful default for unfamiliar codebases or high-stakes work.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Permission modes: approvals, gates, and constraints
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Permission modes control how often Claude Code stops to ask for confirmation. Each mode makes a different tradeoff between speed and oversight. The right choice depends on how well you know the codebase and how reversible the changes are.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select each tab for what that mode auto-approves, what it still gates, and its limitations.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Tab: default
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **What it auto-approves:** Reads only. Prompts before nearly every edit or command.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **What it still gates:** All file edits and shell commands require confirmation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Limitations:** Safe but slow on trusted work. The baseline for any new project or unfamiliar codebase.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Tab: acceptEdits
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **What it auto-approves:** Reads, file edits, and common filesystem commands (`mkdir`, `touch`, `rm`, `rmdir`, `mv`, `cp`, and `sed`) inside the working directory. Auto-approval is scoped to paths inside the working directory, and protected paths still prompt.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **What it still gates:** All other shell commands; writes outside the working directory; writes to protected paths.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Limitations:** Trusted local work where shell execution still needs a human eye. Not appropriate if the agent must run scripts.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Tab: plan
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **What it auto-approves:** Reads only. Research and proposes; makes no edits.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **What it still gates:** All file edits and shell commands until you approve a plan.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Limitations:** Exploration and planning on sensitive or unfamiliar codebases. Not appropriate for tasks that must write output.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Tab: auto
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **What it auto-approves:** Everything, but a separate classifier reviews each action first and blocks anything that escalates beyond your request, targets unrecognized infrastructure, or appears driven by hostile or inappropriate content.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **What it still gates:** Production deploys and migrations, mass deletes, credential exfiltration, and force-push to main are blocked by default.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Limitations:** Reduces prompts but does not guarantee safety; this is a research preview, not a substitute for reviewing sensitive operations. Availability depends on plan, model version, and admin settings. Always verify current requirements before build.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Tab: dontAsk
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **What it auto-approves:** Only tools you pre-approved in an allow rule, plus read-only commands. Auto-DENIES everything else.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **What it still gates:** Every tool call not on the allow list is denied. There is no queue for confirmation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Limitations:** Built for locked-down CI and scripts. It restricts well, but it is not a way to reduce friction on local interactive work.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Tab: bypassPermissions
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **What it auto-approves:** All tool calls. No confirmation prompts and no safety checks.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **What it still gates:** Nothing in normal operation. The standard permission checks are bypassed; only catastrophic delete commands such as `rm -rf /` and `rm -rf ~` still trigger a last-resort prompt.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Limitations:** Only inside an isolated container or VM where the environment is disposable. Never on a developer workstation against a live codebase.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Where does the configuration live and who it applies to
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Settings can be placed at several levels, and each level determines the scope of the rules it contains.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **User level (`~/.claude/settings.json`):** Applies to every project on the machine. This is the right place for preferences that should follow you everywhere, such as a preferred default mode for exploration work.
> - **Project level (`.claude/settings.json`, committed to the repo):** Applies to everyone who clones the repository. This is the right place for team-wide conventions, allow rules for the tools your project uses, and deny rules for paths that should not be touched.
> - **Local project level (`.claude/settings.local.json`):** Personal overrides for one project, automatically git-ignored. This is the right place for your own preferences that should not be committed to the whole team.
> - **Enterprise level (`managed-settings.json`, set by administrators):** Cannot be overridden by users or project files. The right place for organization-wide security controls such as denying edits to environment files or blocking specific shell commands across all projects.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Allow and deny rules layer on top of the selected mode. A deny rule always wins over an allow rule, regardless of the mode in effect. The most durable governance control is an enterprise-level deny rule: it cannot be removed by any individual developer and applies even when a bypass mode is set.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Where a human still has to look: placing the review gate by worst-case cost
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Permission modes and deny rules decide what the agent can do without asking. They do not decide where you, the human, still need to look before an action lands. That decision rests on one question, the same one that separates a safe mode from a risky one: what is the worst outcome if this action runs without a person checking it? The lower the cost of being wrong, the more you can let through. The higher the cost, and the harder it is to undo, the more a step needs a human gate before it executes.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> That same worst-case question places the gate whether the agent is writing code or running unattended in an automated step such as a bot that comments on or blocks a pull request. Three placements follow from it:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Let low-stakes, reversible actions through without a gate. A formatting fix or an edit confined to the working directory carries little cost if it is wrong, so requiring a human to approve each one buys oversight you do not need and slows the work. This is the case `acceptEdits` is built for.
> - Gate any action that is hard to undo or reaches a sensitive path: a write outside the working directory, a destructive shell command, or an edit to a security-relevant or protected file. The cost of a wrong call there is high, so the agent should pause and surface the action for a person before it runs. A deny rule enforces this deterministically, and default or plan mode keeps the prompt in place while you decide.
> - Never let the agent be the only gate on a change to code your team has marked sensitive. There the agent’s work is an input to a human decision, not a replacement for one, so a person must review the change before it merges no matter how confident the agent or its own review sounds.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The placement of the gate and the choice of permission mode are the same decision viewed from two sides. The mode sets the default for a whole session, and the gate is where you override that default for the one action whose cost is too high to leave to the default; both come from asking what breaks if this runs unchecked.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Cost · Complexity · Risk

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Cost:** Running in default mode on trusted work adds prompt latency to every tool call, and this accumulates on a long refactor.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Complexity:** Multiple levels of settings and files with an override hierarchy require consistent care. A deny rule at the enterprise level that contradicts an allow rule at the project level needs to be understood by everyone maintaining the project config.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Risk:** The risk lies in using the wrong mode for the context. For example, a bypass mode set out of impatience on a non-isolated machine removes every safety prompt between the agent and your live files, and, unlike the other modes, also removes the protected-path guard.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
