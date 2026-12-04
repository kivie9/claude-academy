# 1.9 — Sharing skills
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Advanced Agent Architecture and Orchestration · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/advanced-agent-architecture-and-orchestration/489376
- **Bản tiếng Anh nguyên gốc:** [`09-sharing-skills.en.md`](./09-sharing-skills.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

### Video
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> [Embedded: Sharing skills](https://www.youtube-nocookie.com/embed/OCBi3eScNLk)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## What you'll learn
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> *Estimated time: 13 minutes*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Share skills with your team by committing them to a Git repository
> - Distribute skills across projects through plugins and marketplaces
> - Deploy skills organization-wide using enterprise managed settings
> - Configure custom subagents to use specific skills

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Sharing skills
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Skills become much more valuable when they're shared across a team or organization. This video covers the three main distribution methods — repository commits, plugins, and enterprise managed settings — and explains how to configure custom subagents to use skills. You'll learn which approach fits which scenario and how to handle an important gotcha: subagents don't inherit skills automatically.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Key takeaways
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - **Project skills** in `.claude/skills` are shared automatically through Git — anyone who clones the repo gets them
> - **Plugins** let you distribute skills across repositories via marketplaces for broader community use
> - **Enterprise managed settings** deploy skills organization-wide with the highest priority, ideal for mandatory standards and compliance
> - **Subagents don't see the skills you've already invoked**. If they have the Skill tool, they can still find and invoke skills
> - Built-in agents (like Explore and Plan) **don't preload skills**. Only custom subagents can list skills to load at startup, in their `skills` field

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Skills become much more valuable when they're shared. A PR review skill that only you use is helpful, but that same skill shared across your entire team standardizes code review and creates a consistent experience across your organization. Let's look at the different ways you can distribute skills.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Committing Skills to Your Repository
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The simplest sharing method is committing skills directly to your repository. Place them in `.claude/skills`, and anyone who clones the repo gets those skills automatically — no extra installation needed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When you push updates, everyone gets them on the next pull. This approach works well for:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Team coding standards
> - Project-specific workflows
> - Skills that reference your codebase structure

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The `.claude` directory contains your agents, hooks, skills, and settings — all version-controlled and shared with the team through normal Git workflows.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Distributing Skills Through Plugins
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Plugins are a way to extend Claude Code with custom functionality designed to be shared across teams and projects. In your plugin project, create a `skills` directory that follows a similar file structure to the `.claude` directory — each skill gets its own folder with a `SKILL.md` file inside.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> After you distribute your plugin to a marketplace, other users can discover and install it into Claude Code for themselves.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

![Claude Code Discover plugins, a searchable list of plugins from claude-plugins-official with install counts.](https://academy.claude.com/assets/media/de5659fdb86772a1528fe14df72a785694c848f4e93e5047ff4ce0f448fe874f.png)

> **EN:**
> This approach is best when your skills aren't too project-specific and can be useful to community members beyond your immediate team.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Enterprise Deployment Through Managed Settings
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Administrators can deploy skills organization-wide through managed settings. Each skill goes in `.claude/skills/` inside the managed settings directory on each machine, for example, `/etc/claude-code/.claude/skills/` on Linux. Enterprise skills take the highest priority: they override personal and project skills with the same name.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

![managed-settings.json with telemetry environment variables, two company announcements, and a strictKnownMarketplaces list.](https://academy.claude.com/assets/media/2373313fe9e584333d54a9b2fced74895f23601919dfee21fc676e9f61ab2d74.png)

> **EN:**
> Managed settings also control plugins. For example, `strictKnownMarketplaces` limits which marketplaces people can add and install plugins from. The screenshot above includes an `npm` entry, which matches nothing, so this example uses a `url` entry instead:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```json
"strictKnownMarketplaces": [
  {
    "source": "github",
    "repo": "acme-corp/approved-plugins"
  },
  {
    "source": "url",
    "url": "https://plugins.example.com/marketplace.json"
  }
]
```

> **EN:**
> Enterprise deployment is the right choice for mandatory standards, security requirements, compliance workflows, and coding practices that *must* be consistent across the organization. The keyword here is "must."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Skills and Subagents
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Here's something that surprises people: a subagent doesn't see the skills you've already invoked. When you delegate a task to a subagent, it starts with a fresh, clean context, unless it's a [fork](https://code.claude.com/docs/en/sub-agents#fork-the-current-conversation), which starts with a copy of your conversation. A subagent that starts fresh can still find and invoke skills through the Skill tool, as long as it has that tool.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> There are important distinctions to understand:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **Built-in agents** (like Explore and Plan) don't preload skills
> - **Custom subagents** you define can preload the skills you list in their `skills` field. If you give one a `tools` list, keep `Skill` in it so the subagent can still invoke unlisted skills
> - Preloaded skills are loaded in full when the subagent starts, not on demand like in the main conversation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> To create a custom subagent with skills, add an agent markdown file in `.claude/agents`. You can write the file yourself or ask Claude to create it for you. If `.claude/agents` didn't exist when your session started, restart Claude Code to load the new subagent. The screenshot below shows the `/agents` wizard, which was removed in Claude Code v2.1.198.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

![Claude Code new agent prompt, typed text starting "I want you to review the frontend for any issues with accessibility".](https://academy.claude.com/assets/media/dc6b8b0e1a6076788a757058dc8e5af5ef8de682b5e2102d7ff72e6c774d845e.png)

> **EN:**
> The agent file's `skills` field lists which skills to load. Here's what the frontmatter looks like:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```yaml
---
name: frontend-security-accessibility-reviewer
description: "Use this agent when you need to review frontend code for accessibility..."
tools: Bash, Glob, Grep, Read, WebFetch, WebSearch, Skill...
model: sonnet
color: blue
skills: accessibility-audit, performance-check
---
```

> **EN:**
> When you delegate to this subagent, it has both skills loaded and applies them to every review. First make sure the skills exist in your `.claude/skills` directory, then either create a new subagent or add the `skills` field to an existing agent's markdown file.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This pattern works really well when:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - You want isolated task delegation with specific expertise
> - Different subagents need different skills (frontend reviewer vs. backend reviewer)
> - You want to enforce standards in delegated work without relying on prompts

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Lesson reflection
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - Which sharing method (repository, plugin, enterprise) makes the most sense for the skills you've been thinking about building?
> - Do you have workflows where custom subagents with specific skills would improve consistency in delegated work?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## What's next
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> In the final lesson, you'll learn how to troubleshoot common skill issues — from skills that don't trigger, to priority conflicts, to runtime errors — with a practical checklist you can reference anytime.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
