# 1.5 — Scheduled tasks and headless
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Agent Fleet Operations for Software Delivery · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/agent-fleet-operations-for-software-delivery/489402
- **Bản tiếng Anh nguyên gốc:** [`05-scheduled-tasks-and-headless.en.md`](./05-scheduled-tasks-and-headless.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

### Video
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> [Embedded: Scheduled tasks and headless](https://www.youtube-nocookie.com/embed/7u366zBuUTM)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Once you trust Claude to do a task, the next move is to stop doing it by hand. If it's the same prompt on a recurring trigger, you shouldn't have to sit there and kick it off yourself every time. This lesson covers two ways to hand that work off: cloud scheduled tasks (formerly called routines), where you build nothing, and headless mode, where you get full control from your own scripts.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Think of it as a spectrum. On one end you have cloud scheduled tasks that run on Anthropic's managed infrastructure. On the other end you have headless mode and the Agent SDK, which run Claude Code from your own code. Let's start with the end where you build the least.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Scheduled tasks: a saved prompt that runs in the cloud
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A cloud scheduled task is the most direct way to automate repeat work. There's no script and no server. It bundles three things: a prompt, the repository it works on, and any connectors it needs. Then it runs that bundle in the cloud whenever it's triggered.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The key part is that the infrastructure is Anthropic's. There's no machine of yours staying on overnight, and there's no workflow file for you to maintain. You describe the job once and it just runs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A scheduled task doesn't need a schedule. It can fire on a few kinds of triggers:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - A cron schedule, like every morning at 9am.
> - An HTTP POST to its API endpoint, so your own code can kick it off.
> - A GitHub event, like a new pull request landing.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Anything that's the same prompt on a recurring trigger is a good fit. A morning dependency audit. A PR triager that fires when a new pull request comes in. A daily scan of your Sentry tickets to figure out what's most urgent.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Here's the mental model for what a scheduled task ties together: a prompt, the repo, connectors, and a trigger.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Two ways to create one
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> You can create a scheduled task from the web at `claude.ai/code/routines`. You give it a name, write the instructions describing what Claude should do in each session, pick a repository, and choose a trigger.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You can also create one from inside Claude Code without leaving your terminal. Just run the `/schedule` command and describe what you want in plain language, for example:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `/schedule daily dependency audit at 9am`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Same idea, either entry point. Pick whichever fits your flow.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Three things to know before you rely on cloud scheduled tasks
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Before you lean on cloud scheduled tasks for anything important, keep these three limits in mind.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **Cloud scheduled tasks are a research preview.** Behavior and limits will keep moving, so don't be surprised if things change.
> - **A recurring schedule runs at most hourly.** If you need something more frequent, a cloud scheduled task isn't the tool.
> - **Runs start from a fresh clone of your default branch and push to a `claude/` branch, unless your prompt names another branch.** When a GitHub pull request event triggers the run, the pull request's repository starts from the pull request's head commit instead, as long as it's the first repository in the scheduled task. To control which branches a run can push to, use branch protection rules or rulesets on GitHub. GitHub applies them to the GitHub access you connected, so a rule your access can bypass won't block the push.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Headless mode: when you need your own environment
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Cloud scheduled tasks are great when the work can run on Anthropic's infrastructure. But sometimes the job needs your environment, or logic wrapped around the run. That's when you drop to headless mode, which the docs now call non-interactive mode.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The core of headless mode is the `-p` flag (short for `--print`). It runs Claude Code as a one-shot command with no interactive UI. It reads standard in and writes standard out, so it pipes like any other shell tool:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `claude -p "summarize the changes in this diff"`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> One thing worth knowing: on its own, `-p` loads the same context an interactive session would, including hooks, skills, plugins, MCP servers, and the CLAUDE.md file. To skip all of that, add `--bare`, covered below.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Getting structured output back
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Because headless mode pipes like any shell tool, you'll often want structured data back instead of prose. You can pair a JSON schema with the JSON output format, and Claude will constrain its output to match your schema.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The object that matches your schema lands in the `structured_output` field of the JSON response. So you can pull it out with a `jq` command and pipe it into a database or another script:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```bash
claude -p "Extract the exported function names from src/core/style.js" \
  --output-format json \
  --json-schema '{"type":"object","properties":{"functions":{"type":"array","items":{"type":"string"}}},"required":["functions"]}' \
  | jq '.structured_output.functions'
```

> **EN:**
> That gives you a clean array you can hand to whatever comes next.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Multi-step automation with sessions
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> For work that happens across multiple steps, you don't have to cram everything into one command. Capture the session's ID from the JSON output and resume it later:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `claude --resume "$(jq -r .session_id /tmp/plan.json)"`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> One script kicks off the work. Another resumes it later with full context. This is handy when the first pass produces a plan and a second pass carries it out.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Consistent runs for CI
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When CI needs the same setup on every machine, there's a mode built for that.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The `--bare` flag skips auto-discovery of hooks, skills, plugins, MCP servers, and the CLAUDE.md file. You get Claude with the Bash, file read, and file edit tools, plus whatever you pass in with a flag like `--settings` or `--mcp-config`. So every machine starts from the same setup, and startup is faster. Bare mode doesn't use your subscription login, so set `ANTHROPIC_API_KEY` first.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Agent SDK: Claude Code inside your own app
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The last step on the spectrum is the Agent SDK. This gets you a library that embeds Claude Code inside your own TypeScript or Python applications.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Both languages expose a `query` function and the same primitives as the CLI. You pass a prompt plus options, like:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `allowedTools` to control what Claude can do,
> - a system prompt,
> - and a permission mode.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Then you iterate over the messages Claude streams back and handle them however your app needs. It's the same engine as the CLI, just callable from inside your product.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Which one should you reach for?
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Here's the quick decision guide:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **Cloud scheduled tasks** are the default for repeat work. They run on Anthropic's infrastructure with nothing for you to host.
> - **Headless mode with `-p`** is for when the job needs your pipeline and you want to pipe data through a script.
> - **`--bare`** is for when CI needs the same setup on every machine.
> - **The Agent SDK** is for when the work belongs inside your own product.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Start with cloud scheduled tasks. Drop down the spectrum only when the job needs the extra control.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
