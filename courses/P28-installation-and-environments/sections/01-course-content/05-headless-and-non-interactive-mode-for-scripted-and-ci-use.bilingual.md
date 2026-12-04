# 1.5 — Headless and non-interactive mode for scripted and CI use
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Installation and Environments · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/installation-and-environments/486594
- **Bản tiếng Anh nguyên gốc:** [`05-headless-and-non-interactive-mode-for-scripted-and-ci-use.en.md`](./05-headless-and-non-interactive-mode-for-scripted-and-ci-use.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> ═══ HERO ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 5 OF 5 · INSTALLATION AND ENVIRONMENTS

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## In the pipeline. No developer in the loop.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Once a client team has Claude Code running interactively, the next question is always the same: can we automate this? By the end of this lesson you'll know the flags, the patterns, and the GitHub Actions integration, and be ready to design a headless Claude Code workflow for a real engagement.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ SECTION 1: The -p flag ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The concept

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The -p flag is the on/off switch for pipeline use
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Headless mode is not a separate product or a different tool. It's a flag. That simplicity is worth emphasising to a client team who assumes a CI integration means a new deployment to manage.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Adding `-p` to the Claude Code command makes it run non-interactively: it takes the prompt from the command line argument, executes, and exits. No waiting for input, no interactive session. This is what makes Claude Code composable with shell scripts, CI pipelines, pre-commit hooks, and any automated workflow. The same binary, the same authentication, the same model, just invoked without a human in the loop.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ SECTION 2: The flags ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Key flags

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Five flags that shape every headless workflow
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Most headless Claude Code commands on an engagement use some combination of these five. Know what each one controls and when to reach for it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `-p`: Non-interactive mode

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Runs Claude Code without an interactive session, making it required for any pipeline use. Takes the prompt as a string argument: `claude -p "Your prompt here"`. Use this any time Claude Code runs in a script or automated workflow.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `--allowedTools`: Tool restriction

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Restricts which tools Claude Code can use in this execution. Pass a comma-separated list: `--allowedTools "Bash,Read,Edit"`. Use this when the pipeline should be limited: a code review that reads files but doesn't execute shell commands, for example.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `--append-system-prompt`: Pipeline instructions

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Injects a system-level instruction that applies to this execution. Use this to set the context for an automated task: "this is a security review", "always output in JSON", "focus only on the changed files". It's how you specialise the same tool for different pipeline stages.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `--output-format json`: Structured output

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Outputs Claude Code's response as JSON rather than prose. Essential when the output feeds into another system: a dashboard, a ticket, a database. Specify the expected schema in the prompt itself: *"Output a JSON array where each item has 'path' (string) and 'method' (string)."* For workflows requiring strict schema conformance, implement retry logic and validate output format in your pipeline. Test schema compliance in a controlled run before deploying to production.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 5

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `--bare`: Reproducible CI mode

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Disables local hooks, skills, plugins, MCP servers, auto memory, and CLAUDE.md loading for this execution. Use when you need consistent behaviour across environments: the same command produces the same result regardless of what's configured on any individual developer's machine. Combine with `-p` for fully isolated, reproducible CI workflows: `claude -p --bare 'Your prompt here'`.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ SECTION 3: Three patterns ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In practice

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Three patterns to show a client team, each from a real use case
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> These patterns come directly from the source material. They're functional, not illustrative: show them running, not just described.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Automated code review

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Pipes a PR diff into Claude Code with a security review system prompt. The output is JSON, suitable for posting back to the PR or feeding into a dashboard.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Test-and-fix loop

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Runs the test suite and instructs Claude Code to fix failures. Limits tool access to the operations needed, with no extraneous permissions. Stops after the test run regardless of outcome.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Structured extraction

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Extracts structured information from a codebase (API endpoints, dependencies, configuration values) and outputs it as JSON with a specified structure that downstream tooling can parse directly. Schema is defined in the prompt.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `# Pattern 1: Automated code review on a PR gh pr diff "$1" | claude -p \ --append-system-prompt "Review for security vulnerabilities" \ --output-format json # Pattern 2: Run tests and fix failures claude -p "Run test suite, fix any failures" \ --allowedTools "Bash,Read,Edit" # Pattern 3: Structured output — list API endpoints claude -p 'List all API endpoints in this codebase. Output a JSON array where each item has "path" (string) and "method" (string).' \ --output-format json`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ SECTION 4: GitHub Actions ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> CI/CD integration

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## GitHub Actions: the setup is two steps and a trigger
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The client's development team almost certainly already uses GitHub Actions. Integrating Claude Code is an addition to their existing workflow, not a replacement.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> To set up Claude Code in GitHub Actions, run `/install-github-app` from an active Claude Code session. This installs the GitHub app to the client's organisation. Once installed, developers can trigger Claude Code on any issue or PR by tagging `@claude` in a comment. Claude Code reads the context and responds, with no manual pipeline configuration required for the basic case.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **For custom pipeline workflows**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Custom workflows automate Claude Code without waiting for a developer to tag @claude. A custom workflow YAML has four building blocks:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 01 Trigger

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> On every pull request, on schedule, or on a custom event

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02 Environment

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ANTHROPIC_API_KEY injected from GitHub Secrets

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03 Claude command

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flags for task, output format: `-p` (non-interactive), `--output-format json`, `--allowedTools`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 04 Output handling

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Post results as PR comment, save to file, or pipe to another action

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Unlike the basic @claude trigger where Claude Code reads PR context and responds in prose, custom workflows define the exact task, the structure of the response, and where the response goes.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ SECTION 5: CI authentication ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Headless auth

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Authentication in CI is a secrets management question, not a Claude Code question
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The mechanism is the same as any API credential in a pipeline. The configuration varies by CI platform.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Headless Claude Code authenticates via `ANTHROPIC_API_KEY`, without a browser or interactive login. In GitHub Actions, this means adding the key as a repository or organisation secret and referencing it in the workflow YAML with `${{ secrets.ANTHROPIC_API_KEY }}`. The same pattern applies in GitLab CI (CI/CD variables), Jenkins (credentials store), and other platforms. The client's DevOps team will recognise this pattern immediately: it's exactly how they handle any other API key in their pipelines.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ INTERACTION: Decision ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Engagement scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Designing the right pipeline command
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A client's engineering lead is designing an automated PR review workflow.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The lead says: **"We want Claude Code to review every PR automatically and output a structured JSON report that our internal security dashboard can consume. What's the right combination of flags?"**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A · `-p` only

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The -p flag handles both the non-interactive execution and the output format.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B · `--json-schema` only

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The schema flag is enough to make Claude Code output structured JSON.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C · `-p` + `--output-format json` + schema in the prompt

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Non-interactive execution and JSON output format as flags, with the schema defined in the prompt text itself.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> D · `-p` + `--allowedTools`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Headless mode plus tool restriction handles the structured output requirement.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **C is correct.** Two flags, each doing a distinct job, plus prompt design: **-p** makes it non-interactive (runs without waiting for input); **--output-format json** tells Claude Code to output JSON rather than prose; and the expected structure (fields, types, nesting) is specified in the prompt itself. Schema guidance in the prompt shapes the output, but for production pipelines, build in validation and retry logic; don't assume the shape will always match exactly. Using `--output-format json` alone without specifying structure in the prompt leaves the JSON shape undefined: the dashboard won't know what to parse.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ PRACTICE ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Practice

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Install and run across three environments
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> You've learned the pieces. Now assemble them.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Environment 1: CLI (Local)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> From Lesson 2.1, you know the install sequence and can verify it with `claude --version`. Run this first.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Environment 2: IDE Integration

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> From Lesson 2.2, install the IDE extension (VS Code or JetBrains). Open a small file, ask Claude Code a question about it, and verify the response appears inline. You're not running a headless command here; you're checking that the IDE integration works as an interactive tool.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Environment 3: Dev Container

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **This requires setup not covered in Course 2.** You'll need to: (1) create a `devcontainer.json` or Docker config that includes Claude Code, (2) start the container, and (3) verify `claude --version` works inside it. Refer to your container platform's documentation and the Claude Code CLI reference for installation steps. The isolation concepts from Lesson 2.4 apply here: the container is the sandbox.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Headless Script: End-to-End Run

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> From Lesson 2.5, you know the `-p` flag runs Claude Code non-interactively. Create a simple test script:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Shell

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `echo "What does this function do?" | claude -p --stdin --output-format text`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Run this from your CLI environment (Environment 1). What you're verifying: (1) the prompt reaches Claude Code, (2) Claude Code runs without waiting for input (`-p` flag), (3) output appears. Then run the same command from inside your dev container (Environment 3). Success is when both produce output.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Success Criteria

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `claude --version` returns a version string in all three environments.
> - IDE extension loads without errors and responds to a simple query.
> - The headless `-p` command produces output in both CLI and container contexts.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **What you'll learn by doing this:** Why dev containers are a client advantage (reproducible, isolated, version-locked), what "headless" actually means in practice (non-interactive execution that powers CI pipelines), and where the gaps are in your environment (usually authentication in containers or shell context).

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ ARTIFACT BLOCK ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Course artifact · Lesson 5 contribution

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Installation Configuration Pack

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Container spec section

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This lesson contributes the **container spec section** — the dev container definition and headless pipeline configuration the client's DevOps team needs to reproduce the environment in CI.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Record the devcontainer feature reference and any version-pinning flags. If the engagement requires a controlled update cycle, document the override that disables automatic updates.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Document the headless invocation pattern: the non-interactive flag, output format, and the pipe-in source the team will use (git log, test output, build artifacts).

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Note the CI integration path: the GitHub Actions trigger, workflow file location, and the @claude command pattern developers will use to invoke it from a pull request.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Hand these two sections to the client's IT and DevOps leads — together they cover every requirement that needs to be resolved before a Claude Code rollout can begin.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ PRACTICE ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Practice

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Try this

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You've covered every environment Claude Code runs in — local CLI, IDE extensions, dev containers, and headless pipelines. Before moving on: install Claude Code in all three environments and run a headless script end-to-end. Capture the output. That single exercise confirms your setup is clean, your flags are right, and you can walk a client developer through the same process without hesitation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ COURSE CLOSE ═══ Installation and Environments · Complete The environment is ready. *Now configure it for the engagement.* You can now confirm pre-install requirements with a client's IT team, set up Claude Code across VS Code and JetBrains, teach the terminal patterns that drive adoption, frame the sandbox controls in a security conversation, and design a headless pipeline for a client's CI workflow. The **Installation Configuration Pack** is your leave-behind for the DevOps team. Next Course Deployment Architecture Course 3 covers how Claude Code fits into a client's broader architecture — deployment paths, network topology, and the design decisions that separate a working pilot from an enterprise-grade rollout. The environment foundation you've built here is what Course 3 builds on.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
