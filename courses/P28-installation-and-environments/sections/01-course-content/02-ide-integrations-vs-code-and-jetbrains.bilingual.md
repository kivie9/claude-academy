# 1.2 — IDE integrations: VS Code and JetBrains
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Installation and Environments · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/installation-and-environments/486591
- **Bản tiếng Anh nguyên gốc:** [`02-ide-integrations-vs-code-and-jetbrains.en.md`](./02-ide-integrations-vs-code-and-jetbrains.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> ═══ HERO ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 2 OF 5 · INSTALLATION AND ENVIRONMENTS

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The extension shows. The terminal runs.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> VS Code developers have a native panel via the extension. JetBrains developers use a dedicated plugin and run Claude Code from the integrated terminal. By the end of this lesson you'll know which path to recommend to which developer, and the three IDE capabilities worth demonstrating on Day 1.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ SECTION 1: How the integration works ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The model

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## VS Code has a native extension, JetBrains has a dedicated plugin, and both give the full capability.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> This shapes the setup conversation with a client's IT team and which installation path you walk each developer through.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **VS Code extension**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The VS Code extension (`anthropic.claude-code`) is the recommended path for VS Code developers. Install it from the VS Code Marketplace (search "Claude Code"), or install directly via `vscode:extension/anthropic.claude-code`. The extension includes the CLI and adds a dedicated Claude Code panel in the IDE.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Cursor**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For Cursor, use the same extension. It's available at `cursor:extension/anthropic.claude-code` and provides identical functionality to the VS Code version.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **JetBrains**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For JetBrains (IntelliJ, PyCharm, and the rest of the family), **two separate installs are required:** first install the Claude Code CLI using the installer from Lesson 2.1, then install the Claude Code plugin from the JetBrains Marketplace. The plugin enables IDE integration (diff viewing, selection context, file references, diagnostics); the CLI provides the Claude Code engine. Both must be installed for the full experience.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Running sessions**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Run `claude` from the integrated terminal to start a session. For a mixed cohort, this means two setup paths: VS Code and Cursor developers install the VS Code extension; JetBrains developers install both the CLI and the plugin.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The framing

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Two entry points, same engine. **Match the entry point to the developer's IDE.**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ SECTION 2: Three capabilities ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What's different

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Three capabilities that change how developers experience Claude Code in the IDE
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> These are the moments that shift a developer's perception from "CLI tool" to "integrated into my workflow." Demonstrate all three on Day 1.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Diff viewing

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Code changes appear in the IDE's native diff viewer, not as terminal output. Developers see exactly what Claude Code changed, side by side, in the interface they already use for code review. Configurable via `/config`.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Selection context

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The current selection and open tab are automatically shared with Claude Code. A developer can highlight a function, type a prompt, and Claude Code already knows what they're talking about, without needing to specify the file or paste the code.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> File reference shortcuts

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The `@app.ts#5-10` pattern pulls specific files and line ranges directly into the conversation. Insert the reference with `Option+K` (Mac) or `Alt+K` (Windows/Linux) in the VS Code extension, or `Cmd+Option+K` (Mac) / `Alt+Ctrl+K` (Windows/Linux) in JetBrains. Faster than copy-pasting, and keeps the reference precise rather than approximate.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ SECTION 3: Supported environments ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Supported environments

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## VS Code, JetBrains, and the forks question
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Client dev teams use a mix of editors. Know the answer to the forks question before they ask it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> VS Code family

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> VS Code and Cursor: install the extension

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The `anthropic.claude-code` extension is the recommended path for VS Code. Install via the Marketplace (Cmd/Ctrl+Shift+X, search "Claude Code") or use `vscode:extension/anthropic.claude-code`. For Cursor, use `cursor:extension/anthropic.claude-code`. Other VS Code forks (e.g., Devin Desktop, Kiro) can install the extension from the Open VSX registry or the Extensions view. The same extension works across all VS Code-compatible editors.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> JetBrains family

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> IntelliJ, PyCharm, and other JetBrains IDEs: install the plugin

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Both the CLI and the plugin are required.** Install the Claude Code CLI first (using the installer from Lesson 2.1), then install the Claude Code plugin from the JetBrains Marketplace. Run `claude` from the integrated terminal. The plugin enables diff viewing, selection context, and file reference shortcuts; it does not include the Claude Code engine. Flag to the client's IT team that the integrated terminal must be enabled (on some enterprise configurations it may be restricted by default) and that the plugin requires a full IDE restart after installation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ SECTION 4: Configuration ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Configuration

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## IDE-relevant settings live in /config
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Diff viewing defaults to `auto`, but developers can adjust IDE behavior without leaving the terminal.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Running `/config` inside a Claude Code session opens the configuration menu. From here, developers can toggle whether code changes open in the IDE diff viewer, adjust verbosity, and set other session-level preferences. This is worth demonstrating early: it gives client developers a sense of agency over the tool, and it surfaces the preference most likely to generate questions ("why is it showing diffs in a separate tab?").

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `/config` opens a tabbed settings interface (not a CLI flag set, but an interactive menu inside the session). Settings can exist at multiple levels: enterprise managed settings (if deployed by the organisation), command-line flags, local project `.claude/settings.json`, and user-level `~/.claude/settings.json`. For enterprise deployments, confirm which level owns the setting and whether users can override it. The settings most relevant to IDE integration are typically at the user level:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Auto-connect to IDE**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Automatically connects to an IDE when Claude Code is launched from an external terminal. Toggle: `autoConnectIde`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Auto-install IDE extension**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Installs the IDE extension automatically on first connect. Toggle: `autoInstallIdeExtension`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Show last response in external editor**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Surfaces Claude's last response in a read-only editor panel. Toggle: `externalEditorContext`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Editor mode**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Key binding mode for the input prompt: `normal` or `vim`. Toggle: `editorMode`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For the full list of available settings and their current defaults, direct developers to the [Claude Code documentation](https://docs.claude.com). The `/config` menu is interactive and updates with each Claude Code release, so the documentation reflects the most current options.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ INTERACTION: Decision ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Engagement scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## A developer asks about their editor
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> You're running the Claude Code kickoff session. One of the client's developers raises their hand.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A developer says: **"I use Cursor, not VS Code. Most of the team is on VS Code but I switched last year. Will Claude Code work for me, or do I need to go back to VS Code?"** What do you tell them?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A · Cursor isn't supported; they'll need VS Code

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Redirect them to install VS Code for a consistent team experience.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B · Cursor is supported, same setup as VS Code

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> VS Code forks including Cursor are supported. Install the extension at `cursor:extension/anthropic.claude-code`, same as the VS Code path.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C · Cursor might work, but check with IT first

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Flag it as unsupported until confirmed, to avoid inconsistencies in the team setup.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **B is correct.** Cursor is supported, with the Claude Code extension available at `cursor:extension/anthropic.claude-code`. The developer doesn't need to change editors or settle for a second-class setup. The correct answer here also matters for team dynamics: routing one developer to a different configuration creates friction and signals uncertainty. When the answer is "yes, it works," say so directly. You can add that they'll get the same panel experience the VS Code developers get.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ LESSON CLOSE ═══ Lesson 2 of 5 complete The IDE integration is set. *Now learn the terminal habits that make it stick.* You know the two integration paths (the **VS Code extension** and the JetBrains plugin) and which clients land where. You have the three capabilities worth demonstrating on Day 1: diff viewing, selection context, and file reference shortcuts. Up Next · Lesson 3 Terminal patterns and shell setup The shortcuts and shell patterns that determine whether a client dev team reaches for Claude Code habitually, or treats it as an occasional tool.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
