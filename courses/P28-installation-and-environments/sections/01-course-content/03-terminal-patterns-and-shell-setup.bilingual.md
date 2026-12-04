# 1.3 — Terminal patterns and shell setup
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Installation and Environments · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/installation-and-environments/486592
- **Bản tiếng Anh nguyên gốc:** [`03-terminal-patterns-and-shell-setup.en.md`](./03-terminal-patterns-and-shell-setup.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> ═══ HERO ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 3 OF 5 · INSTALLATION AND ENVIRONMENTS

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The habits that make Claude Code stick.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson you'll know which terminal patterns to demonstrate on Day 1, which ones to teach in week two, and how to feed real data into Claude Code via the shell. This pattern bridges interactive use and the CI pipelines in Lesson 2.5.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ SECTION 1: Environment setup ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Before first use

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The authentication variable that most silently blocks a first run
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The authentication method for a client deployment depends on architecture. Confirm it before the first developer session, not during it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Authentication methods**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Interactive developers on a Team or Enterprise plan typically authenticate via browser-based subscription login. API keys are the standard for CI, headless, and automated workflows. Cloud-provider routing (Bedrock, Vertex AI) is a third path for clients who deploy through AWS or GCP. When an API key is used, it goes in the developer's shell profile (`~/.zshrc` or `~/.bashrc` on most client machines) or, for headless and CI environments, in a secrets store (covered in Lesson 2.5). When set, `ANTHROPIC_API_KEY` overrides subscription login.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When enabling multiple developers at once, confirm key distribution with IT in advance. Walking into an enablement session without knowing whether keys have been provisioned costs time that doesn't come back.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Environment variables**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Many environment variables govern authentication, network routing, governance, and runtime behaviour. You don't need to teach all of them on Day 1. When a deployment silently blocks authentication or network traffic, you'll know where to look. Six of the most scenario-relevant ones are below.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> MULTI-SELECT INTERACTIVE

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Activity · Select all that apply

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A client's development team is setting up Claude Code. Their network routes external traffic through a corporate HTTPS proxy, uses TLS inspection, and has a policy requiring pinned software versions. Before the first developer authenticates, which environment variables need to be configured?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ANTHROPIC_API_KEY

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Authentication

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Required for API-key-based deployments. When set, overrides subscription login. For interactive use with a Team or Enterprise plan, subscription login is available without a key, but on a corporate deployment, this scenario uses API keys.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> HTTPS_PROXY

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Network

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The corporate proxy intercepts external traffic. Without this, Claude Code cannot reach the API on a restricted network.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> NODE_EXTRA_CA_CERTS

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Network

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TLS inspection replaces the certificate chain. This variable points to the client's CA. Without it, the SSL handshake fails.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> DISABLE_AUTOUPDATER

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Governance

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The pinned-version policy means auto-updates are off by design. Confirm this before the session, not after developers report version drift.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> CLAUDE_CODE_USE_BEDROCK

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Deployment

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Only relevant if this client deploys through AWS. A deployment path decision, not a default setup step for every environment.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> CLAUDE_CODE_MAX_TURNS

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Behavior

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A pilot-phase configuration for cost visibility. Useful once developers are running, not a prerequisite for first authentication.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Check my selections

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Four of the six.** Authentication, proxy routing, TLS certificates, and auto-update governance are all pre-session setup. Bedrock routing is deployment path-specific. Only relevant if this client runs through AWS. Turn limits come later, once developers are active and you need cost controls.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> FULL REFERENCE TABLE

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reference: key environment variables

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> | Variable | Category | What it does |
> | --- | --- | --- |
> | ANTHROPIC_API_KEY | Auth | API key for authentication. Optional for interactive use when subscription login is available. Required for headless, CI, or API-key-only deployments. When set, overrides subscription login. |
> | ANTHROPIC_AUTH_TOKEN | Auth | Custom bearer token for the Authorization header. Often used with gateways, managed auth, or externally provisioned credentials. Takes precedence over ANTHROPIC_API_KEY . |
> | ANTHROPIC_BASE_URL | Deployment | Redirect Claude API traffic to an LLM gateway or corporate proxy. Points at your gateway's Anthropic-format endpoint. |
> | CLAUDE_CODE_USE_BEDROCK | Deployment | Route model traffic through Amazon Bedrock instead of the Anthropic API. Set to 1 to enable. |
> | CLAUDE_CODE_USE_VERTEX | Deployment | Route model traffic through Google Vertex AI. Requires ANTHROPIC_VERTEX_PROJECT_ID and CLOUD_ML_REGION . |
> | ANTHROPIC_BEDROCK_BASE_URL | Deployment | Override the Bedrock endpoint. Typically used to route Bedrock traffic through an LLM gateway. |
> | HTTPS_PROXY / HTTP_PROXY | Network | Corporate proxy server URL. Use HTTPS_PROXY first; fall back to HTTP_PROXY if unavailable. Credentials can be embedded in the URL. |
> | NO_PROXY | Network | Comma-separated or space-separated list of hosts to bypass the proxy. Set to * to bypass for all requests. |
> | NODE_EXTRA_CA_CERTS | Network | Path to a custom CA certificate file. Required when the corporate network uses a CA not in the OS trust store (e.g. a self-signed TLS inspection cert). |
> | CLAUDE_CODE_CERT_STORE | Network | Controls which CA certificate store Claude Code trusts. Values: bundled,system (default), bundled , or system . |
> | CLAUDE_CODE_CLIENT_CERT | Network | Path to a client certificate for mTLS authentication. Pair with CLAUDE_CODE_CLIENT_KEY . |
> | DISABLE_TELEMETRY | Governance | Disables telemetry reporting. Use in environments where outbound telemetry traffic is restricted by policy. |
> | CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC | Governance | Suppresses non-essential outbound traffic (telemetry, changelog fetches, etc.). Useful for air-gapped or restricted-egress environments. |
> | DISABLE_AUTOUPDATER | Governance | Prevents Claude Code from auto-updating. Appropriate when the client manages software versions centrally or needs to pin a specific version for stability. |
> | CLAUDE_CODE_MAX_TURNS | Behavior | Maximum number of agentic turns before Claude Code stops and asks for confirmation. Useful for cost control during a pilot. Works alongside permission settings. |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The full reference list is at [code.claude.com/docs/en/env-vars](https://code.claude.com/docs/en/env-vars).

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ SECTION 2: Shortcuts grid ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Working in the terminal

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Four categories of shortcuts: teach them in this order
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Not all shortcuts are equal. Some change the interaction model; some are housekeeping. Sequence matters when you're enabling a client team who is already overloaded on Day 1.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Bash mode

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `!` prefix

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Runs a shell command directly. The command output is shown to Claude Code, so you can reference it in the next prompt. Faster than asking Claude to run a known command. Teach this first. It's the shortcut that changes how developers think about the tool.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Context management

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `/clear` `/compact` `/context`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **/clear** resets the conversation (not the files). **/compact** condenses context to save space without losing the thread. **/context** visualises how much context window is in use. **Recommended teaching sequence:** Introduce these in week two, after developers have hit a context limit and asked why the model seems to be forgetting things.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Navigation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `Esc` `Esc Esc` `Shift+Tab`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Esc** cancels the current action mid-run. **Esc Esc** opens a rewind menu — Fork conversation, Rewind code, or Fork + Rewind — when the input is empty. If the input contains text, Esc Esc clears the draft instead. **Shift+Tab** cycles through three execution modes:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **default:** standard behaviour
> - **auto-accept edits:** applies changes without prompting
> - **plan:** presents proposed changes and waits for approval before executing

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Plan mode is the one that matters for enterprise clients with strict code review requirements.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> File context and session

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `@` `--continue` `/model`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **@** adds a file or folder to context by path. **--continue** (or **-c**) resumes the most recent conversation when starting a new Claude Code session from the shell; **--resume <session-id>** resumes a specific one. These are CLI flags, not slash commands. Use them when starting Claude Code, not inside an active session. **/model** switches the underlying model mid-session without restarting. Remember: Teach when relevant to maximize impact rather than Day 1 with everything else.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ SECTION 3: Bash mode in depth ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Bash mode

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Teach bash mode first: it shifts how developers see the tool
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Your developers will see Claude Code as an extension of their terminal, not a separate system. That shift happens on Day 1 when you teach the `!` prefix.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Why this matters for your developers:** Without bash mode, asking Claude Code to run a test or build command means Claude decides what to run, the developer waits for output, then pastes it back. With bash mode, developers type the command they already know, it runs immediately, and the output is already in Claude's context. No intermediary step. That efficiency changes the engagement from "let's try this AI tool" to "this fits how I work."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **How bash mode works:** The `!` prefix tells Claude Code to run a shell command directly without interpretation. The command and its output are visible to Claude in the next prompt, so developers can immediately follow up and reference what was printed, with no copy-pasting required.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `# Run a command directly — output goes to Claude's context ! npm test # Now ask Claude about the output — it already saw it Fix the failing tests in the output above`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ SECTION 4: Piping ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Shell patterns

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Piping data into Claude Code: the bridge to CI automation
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Shell piping works with Claude Code the same way it works with any Unix command. The patterns here are the building blocks you'll use again in Lesson 2.5 when setting up client CI pipelines.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Use the pipe operator to send any shell output directly to Claude Code as the prompt input. This works for log files, git diffs, PR output, error messages. Anything the shell can produce, Claude Code can consume. Combined with the `-p` flag for non-interactive use, these become the pipeline patterns in Lesson 2.5.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `# Pass a log file to Claude for analysis cat error.log | claude # Pipe a PR diff for a security review gh pr diff "$1" | claude -p --append-system-prompt "Review for security vulnerabilities" # Pass git log output for a summary git log --oneline -20 | claude -p "Summarise these commits for a release note"`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ INTERACTION: True/False ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Check your understanding

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Terminal patterns in practice
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Four statements about how Claude Code behaves in the terminal. Mark each true or false.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Activity · True or false? Select an answer for each statement.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "Prefixing a command with `!` runs it in the shell and makes the output available to Claude Code in the next prompt."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True. The `!` prefix runs the command directly in bash. The command and its output are shown to Claude Code, which means the developer can immediately follow up referencing what was printed, without copy-pasting.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "Running `/clear` undoes any file changes Claude Code made during the session."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> False. `/clear` resets the conversation context (what Claude Code knows about the current session). It does not undo file system changes. To undo file changes, use `git`.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "Pressing `Shift+Tab` cycles through execution modes, including plan mode, where Claude Code describes what it will do before making any changes."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True. `Shift+Tab` cycles through three modes: default, auto-accept edits, and plan. Each press moves to the next. Plan mode, where Claude Code presents its proposed changes for approval before executing, is worth demonstrating to client teams with code review policies. It addresses the "how do we control what it does?" question directly.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "Shell piping works with Claude Code the same way it works with any Unix command: you can pipe output from `cat`, `git`, or any other tool directly into `claude`."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True False

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> True. Claude Code is a first-class Unix command from the shell's perspective. The pipe operator works as expected. This is what makes the CI pipeline patterns in Lesson 2.5 possible. They're built on the same piping foundation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Key takeaway:** The patterns that make Claude Code stick on an engagement are the ones that fit into existing developer habits. Bash mode and shell piping fit into habits developers already have. Context management shortcuts solve the specific problem developers hit in week two. Sequence the enablement accordingly.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ LESSON CLOSE ═══ Lesson 3 of 5 complete The patterns are in place. *Now secure the boundary.* You know which shortcuts to teach when, how **bash mode** and shell piping work, and how to sequence the enablement for a client dev cohort. The shell configuration reference is ready for the Installation Configuration Pack. Up Next · Lesson 4 Development containers and sandboxed execution When a client's security team asks what Claude Code can access on a developer's machine, the answer depends on which isolation boundary is in place. Lesson 2.4 gives you the controls and the right framing for security conversations.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
