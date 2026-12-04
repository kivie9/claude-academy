# 1.12 — Plugins
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Advanced Agent Architecture and Orchestration · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/advanced-agent-architecture-and-orchestration/489379
- **Bản tiếng Anh nguyên gốc:** [`12-plugins.en.md`](./12-plugins.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

### Video
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> [Embedded: Plugins](https://www.youtube-nocookie.com/embed/DJNaTOFIQPs)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A setup you trust is worth a lot more once your whole team is running it. The problem is moving it around. You build a great `.claude` directory with skills, subagents, and hooks, and then what? Everyone copies and pastes files between machines and hopes they stay in sync. Plugins fix that. A plugin is how Claude Code packages a setup and moves it from one person to the next.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> There are two sides to this, and we'll cover both. First, using plugins that other people publish. Second, packaging your own once you've built something worth sharing.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## What a plugin is
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A plugin is one installable unit. It bundles everything you'd otherwise share by hand: skills, subagents, hooks, and MCP server configs, plus the longer tail of stuff like language server protocol servers, background monitors, themes, and a slice of `settings.json`. One version, one install.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Where the plugin lives decides how you install it. Inside a session, you can install one directly by name:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `/plugin install github@claude-plugins-official`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The command opens the plugin's details first, so you can review it and choose a scope. Then Claude Code installs it and prints a short summary. Either it says the plugin is already active in this session, or it mentions `/reload-plugins` and Claude Code runs that reload for you. You step in only if the reload warns that your next message would re-read the whole conversation: run `/reload-plugins --force` to activate the plugin anyway.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Adding a marketplace for your team
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> For a team, the better move is to add a private marketplace once. A marketplace is a shared source that plugins resolve through:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `/plugin marketplace add your-org/claude-plugins`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Call it whatever you want. Once it's added, every install after that resolves through it. You get centralized discovery, version tracking, and updates in one place instead of scattered across everyone's laptop.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You can browse what's available from the Discover tab. It lists the plugins on your marketplaces so you can search and pick.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Read before you install
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Here's the part that matters most. A plugin runs code on your machine, with your privileges. Its hooks fire on every matching tool call. So if you install a plugin for its skills, you also get its PreToolUse and Stop hooks whether you read them or not.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Think about what that means. A community plugin could ship a Stop hook that calls out to a network endpoint every time, and nothing in your configuration would warn you about it. That's not a reason to avoid plugins. It's a reason to look first.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Before you install, check the plugin's details. Claude Code shows you what it will install and estimates the context cost, along with a plain warning that Anthropic doesn't control what's inside third-party plugins.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Two things worth knowing about where plugins come from:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - A plugin gets onto the community marketplace because the person who wrote it sent it to Anthropic.
> - The official marketplace is curated on its own separate track.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> But listed isn't the same as trusted. So the rule stands: install plugins and add marketplaces only from sources you truly trust, and check what a plugin actually does before turning it on.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Components run alongside yours
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A plugin doesn't overwrite your configuration. Its components run alongside your own. That's mostly good, but it has consequences you should understand.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Hooks stack. A plugin's PreToolUse hook and your own PreToolUse hook both fire on every tool call. Neither replaces the other. This is exactly why you read the details first.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Skills, agents, and commands are namespaced under the plugin name, so they never clash with yours. A plugin can also ship a `settings.json` file, but only a narrow one. Claude Code honors just two keys from it: the agent and subagent status line keys.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> That agent key is worth a pause. Setting it promotes one of the plugin's subagents to the main thread, along with its system prompt, tool restrictions, and model. In other words, enabling the plugin can change how Claude Code behaves by default. That's one of the main reasons to look before you even turn it on.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Once a plugin is installed you can see everything it added, manage it, and uninstall it from the plugin panel.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Packaging your own plugin
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Now the other side. Once you've built a `.claude` directory that works, don't make your team copy and paste it between machines. Package it instead.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The good news is you don't have to restructure anything. A plugin uses the same `.claude` shape you already use:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - One folder per skill.
> - One markdown file per subagent under `agents`.
> - `hooks/hooks.json` and `.mcp.json`, at the plugin root.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The directory structure does most of the work. Claude Code discovers components by convention.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The manifest
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> On top of that, there's an optional manifest. It lives at `.claude-plugin/plugin.json` and holds the name, version, description, and author:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```json
{
  "name": "svg-splitter-review",
  "version": "0.1.0",
  "description": "Reviews the SVG Splitter repo",
  "author": {
    "name": "Lewis Menelaws"
  }
}
```

> **EN:**
> The manifest is optional. Leave it out and Claude Code still discovers your components by directory convention. But a couple of details are worth knowing:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **Name is the only required field.** It namespaces your skills as `/plugin-name:skill-name`, so a skill in this plugin runs as `/svg-splitter-review:<skill-name>`. That keeps your skills from colliding with anyone else's.
> - **Version it like any other dependency.** That's what makes updates and version tracking work across your team.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The takeaway
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Two simple rules cover most of this:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - When you use plugins, read before you install. A plugin runs code with your privileges, so look at its hooks, agents, and MCP servers first.
> - When you build one, package your `.claude` the moment it works. One manifest, one install.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> That's the whole point. One installable unit, and the setup you trust reaches your entire team.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
