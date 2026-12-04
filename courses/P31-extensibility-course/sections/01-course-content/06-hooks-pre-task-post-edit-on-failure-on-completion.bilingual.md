# 1.6 — Hooks: pre-task, post-edit, on-failure, on-completion
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Extensibility · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/extensibility-course/486610
- **Bản tiếng Anh nguyên gốc:** [`06-hooks-pre-task-post-edit-on-failure-on-completion.en.md`](./06-hooks-pre-task-post-edit-on-failure-on-completion.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> HERO

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 6 OF 8 · EXTENSIBILITY

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## "Can we log every bash command Claude runs?"
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson you can configure a hook for a specific lifecycle event, write the shell command it runs, and explain what hooks are used for in an enterprise deployment.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 1: What hooks are

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Concept

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Hooks are system-level triggers, not Claude instructions
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The client's security team asks: "Can we automatically log every time Claude runs a bash command?" The answer is yes: a PostToolUse hook on Bash, one JSON block in the hooks configuration.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Hooks let you register shell commands that run at specific points in Claude Code's lifecycle. They're not Claude instructions. They run regardless of what Claude is doing. A formatting hook fires after every TypeScript file edit. A logging hook fires after every tool call. A blocking hook fires before a protected write and can prevent it entirely.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> If you've deployed Jira pre-commit gates or ServiceNow change approval workflows, this is the same enforcement logic: hooks run locally in the developer's session instead of in a shared CI pipeline.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Most hook requirements on a Claude Code activation fall into one of four use cases:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Notifications

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Slack message when Claude finishes a task. Sound when Claude is waiting for input. Quality-of-life improvements for developers working across multiple terminals.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Auto-formatting

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Run Prettier on every .ts edit. Run gofmt on every .go file. The formatting runs whether Claude remembered to apply it or not.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Logging

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Write a timestamped record of every tool call to a log file or audit system. Useful for compliance, incident review, or debugging unexpected Claude behaviour.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Enforcement

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Use PreToolUse to check conditions before the action — exit code 2 blocks the tool call entirely. Use PostToolUse to react after: run a linter, log the result, alert on violations. Block writes to protected directories without a ticket reference.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 2: Lifecycle events

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Lifecycle events

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Five common events: start here
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Each hook is tied to an event in Claude Code's lifecycle. Choosing the right event is the first configuration decision. These five cover the majority of enterprise use cases — Claude Code supports 20+ total lifecycle events for specialised governance patterns.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> | Event | When it fires | Primary use |
> | --- | --- | --- |
> | PreToolUse | Before Claude runs any tool | Blocking enforcement: check conditions before the action |
> | PostToolUse | After a tool run completes | Logging, auto-formatting, side-effect triggers |
> | Notification | When Claude sends a notification | Alerts: Slack message, desktop sound, webhook ping |
> | Stop | When the main agent's task completes | Summary logging, cleanup, end-of-session actions |
> | SubagentStop | When a subagent completes | Subagent result handling, parallel job coordination |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **The enforcement distinction:** Use `PreToolUse` when you need to *block* an action before it happens. Use `PostToolUse` when you need to *react* after the fact. This distinction matters more than any other configuration decision you'll make with hooks.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Beyond the five:** Advanced governance patterns use additional events such as `SessionStart` (session initialisation), `PermissionRequest`/`PermissionDenied` (fine-grained approval workflows), `FileChanged` (sensitive file protection), and `ConfigChange` (detecting drift). See the full hooks reference in Claude Code documentation for the complete list.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 3: Hook configuration

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Configuration

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Hook configuration format: two real examples
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Hooks are configured via the `/hooks` command or in a `hooks.json` file in a plugin's hooks directory.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Example 1: Log every Bash tool call (PostToolUse)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `{ "hooks": { "PostToolUse": [ { "matcher": "Bash", "hooks": [ { "type": "command", # Tool input arrives as JSON on stdin — parse with jq, never use $TOOL_INPUT (it doesn't exist) "command": "jq -r '.tool_input.command' | xargs -I {} sh -c 'echo \"[$(date)] Bash: {}\" >> ~/claude-bash-log.txt'" } ] } ] } }`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Example 2: Auto-format TypeScript after every edit (PostToolUse)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `{ "hooks": { "PostToolUse": [ { "matcher": "Edit", "hooks": [ { "type": "command", # File path arrives as JSON on stdin — parse with jq, never use $EDITED_FILE (it doesn't exist) "command": "jq -r '.tool_input.file_path' | { read file; [[ \"$file\" == *.ts ]] && npx prettier --write \"$file\"; }" } ] } ] } }`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The shell command your hook runs determines what Claude does next. That's controlled by exit code.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Exit code behaviour

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Exit 0:** hook succeeded; Claude Code continues. **Exit 1:** failure, non-blocking — the error surfaces in Claude's context but execution proceeds. **Exit 2:** blocks tool execution. This is the mechanism for enforcement hooks: only a `PreToolUse` hook exiting with code 2 prevents Claude from proceeding with the tool call.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Security caveat for the client's platform team

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Hooks run shell commands with the same permissions as the developer's Claude Code session. Hook scripts themselves should be reviewed before deployment. A compromised hook is a lateral movement path. The CoE should own and version all hooks that go into the team plugin.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> SECTION 4: Activation timing

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Engagement application

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## When to build hooks during an activation, and the security caveat
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The Activation Plan introduces hooks in Week 1 (Claude Code 101). This isn't an advanced feature. It's baseline setup. Have an opinion on hooks by Day 3.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Week 1 / Day 3–5:** Start with two low-risk, high-value hooks. First, a notification hook: a sound or Slack ping when Claude needs input keeps the developer from being blocked. Second, an auto-format hook on the client's primary language: an immediate productivity win and zero additional developer effort.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Week 4 / packaging phase:** Security logging hooks and custom compliance hooks belong in the team plugin. They're the artifacts that demonstrate Claude Code is running under governance, which the client's security team needs to see before the engagement closes.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> CHECK UNDERSTANDING: T/F

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Check your understanding

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Hooks: three statements to assess
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Activity · True or false? Select an answer for each statement.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A PostToolUse hook on Edit can block Claude from saving a file if the content fails a validation check.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> False. PostToolUse fires after the edit is already complete. Blocking requires PreToolUse, which intercepts the tool call before it runs. PostToolUse is for logging, formatting, or side-effect triggers after the fact.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Hook scripts run with the same system permissions as the developer's Claude Code session.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True. Hook scripts are shell commands that run in the developer's environment. They inherit the same permissions as the Claude Code session: no elevation, and no restriction beyond the session's own access. Scripts should be reviewed before deployment, and the client's security team should know what each hook does.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A Stop hook is the right event for enforcing a compliance check before Claude edits a configuration file.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> False. Stop fires when the entire session completes. By then, every edit has already been made. To enforce a check before a specific file edit, use PreToolUse on Edit with a matcher for the file path.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **All three answered.** The core distinctions: PreToolUse blocks, PostToolUse reacts. Stop fires at session end, not before individual tool calls. Permissions are inherited, and every hook is a trust decision.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> INTERACTION: Decision

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Engagement scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Blocking edits to a protected directory
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A common enforcement requirement. The wrong hook event is worse than no hook at all.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Hook design

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You want to prevent Claude Code from editing files in the `/config` directory without a ticket number in the session context. Which hook pattern works?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A · PreToolUse on Edit

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Before the edit runs, check if the target file is in /config. If no ticket number in the session, exit non-zero and block the edit.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B · PostToolUse on Edit

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Check if the edited file is in /config. If no ticket in context, exit non-zero and log a warning.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C · Stop hook that reviews all edits at session end

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> At the end of each session, scan for any /config edits made without a ticket. Alert the team if any are found.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **A is correct.** `PreToolUse` fires before the tool runs — exiting with code 2 prevents the edit entirely. That's the only pattern that actually blocks the change rather than reacting to it after the fact. **B:** `PostToolUse` fires after the edit has already happened. The change is already in the file. You can log that a rule was broken, but you can't undo it. **C:** The Stop hook fires at session end — too late by every edit in the session. Alerting after the fact is audit, not enforcement.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> INTERACTION: Decision 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Engagement scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Notification timing: which event fits?
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A client wants a Slack notification when a security audit subagent completes. Three options, and one maps to the right lifecycle event.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Event selection

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You want to send a Slack message the moment a security audit subagent finishes its scan. Which hook event do you configure?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A · Stop

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Fires when the main agent's task completes.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B · SubagentStop

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Fires specifically when a spawned subagent completes.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C · PostToolUse on Bash

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Fires after every Bash command the subagent runs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **B is correct.** SubagentStop fires the moment a specific subagent completes its task and returns results to the main agent — exactly when the audit is done. **A:** Stop fires when the main agent's full task completes, which could be minutes after the subagent finishes. You'd notify too late. **C:** PostToolUse on Bash fires after every shell command the subagent runs. You'd send dozens of Slack messages per audit run, not one at the end.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The hook you configured here is the `hooks/hooks.json` component of the activation plugin. Test it during the engagement, then bundle it on Day 30.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Course artifact · Lesson 6 contribution

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Activation plugin

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Working hook script

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Write a `hooks.json` with at least one `PreToolUse` or `PostToolUse` rule relevant to the client environment — a write-to-production guard or a logging hook are good starting points.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Test the hook locally: trigger the condition it watches and confirm the expected response fires.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This file becomes the `hooks/` component of the activation plugin you will package in Lesson 5.8.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON CLOSE LESSON 6 OF 8 COMPLETE Hooks configured. *Now scale the work.* Hooks are the enterprise enforcement layer: **PreToolUse blocks tool execution before it happens, and PostToolUse reacts after it completes.** Start with a notification hook in Week 1, then ship a security logging hook in the team plugin at Week 4. UP NEXT · LESSON 7 Subagents and parallel orchestration When a task is too large for one context window, or when different parts need isolated reasoning, subagents let Claude Code spawn specialised agents and coordinate their results.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
