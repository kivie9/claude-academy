# 9.4 — Enhancements with MCP servers
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 9:** Agents
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276806
- **Bản tiếng Anh nguyên gốc:** [`04-enhancements-with-mcp-servers.en.md`](./04-enhancements-with-mcp-servers.en.md)
- **Video bài giảng:** Video Player - 12 - 004 - Enhancements with MCP Servers.mp4
- **File phụ đề (.srt):** [`09-04-enhancements-with-mcp-servers.en.srt`](../../transcripts/09-04-enhancements-with-mcp-servers.en.srt)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Claude Code has an MCP client built right into it, which means you can connect MCP servers to dramatically expand its functionality. This opens up some really powerful possibilities for customizing your development workflow.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## How MCP Integration Works
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The Model Context Protocol allows Claude Code to connect to external services through MCP servers. Each server can provide tools, prompts, and resources that extend what Claude can do.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In this example, we'll connect Claude Code to a custom MCP server that provides a document conversion tool. This will let Claude read and convert PDF and Word documents to markdown format.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Adding an MCP Server to Claude Code
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Setting up an MCP server is straightforward. First, stop any running Claude Code session, then use the MCP add command:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
claude mcp add documents uv run main.py
```

> **EN:**
> This command takes two arguments:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - The server name (can be anything you want - "documents" in this case)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - The command to start your MCP server

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> After adding the server, restart Claude Code and it will automatically connect to your MCP server.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Testing the Integration
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Once connected, Claude can use the tools provided by your MCP server. In our example, we can ask Claude to convert document files to markdown format, and it will automatically use the document conversion tool we created.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The tool successfully converts the document content, showing how MCP servers can add entirely new capabilities to Claude Code.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Popular MCP Servers for Development
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> There are many existing MCP servers that can enhance your development workflow:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - sentry-mcp - Automatically discover and fix bugs logged in Sentry

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - playwright-mcp - Gives Claude browser automation capabilities for testing and troubleshooting

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - figma-context-mcp - Exposes Figma designs to Claude

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - mcp-atlassian - Allows Claude to access Confluence and Jira

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - firecrawl-mcp-server - Adds web scraping capabilities to Claude

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - slack-mcp - Allows Claude to post messages or reply to specific threads

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Building Your Custom Workflow
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The real power comes from combining multiple MCP servers that match your specific development needs. For example, you might set up:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - A Sentry server to fetch production error details

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - A Jira server to read ticket requirements

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - A Slack server to notify your team when work is complete

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Custom servers for your specific tools and processes

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This flexibility makes Claude Code incredibly adaptable to different development environments and workflows. Take some time to think about which external services and tools you use regularly - there's likely an MCP server that can integrate them with Claude Code.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this video, I want to show you one of the most interesting aspects of Claude Code. Claude Code has an MCP client embedded inside of it. That means we can connect MCP servers to Claude Code and dramatically expand its functionality. To demonstrate this, we are going to connect Claude Code to the MCP server that we have been working on. We just authored a tool called Document Path to Markdown. We can now expose this tool to Claude Code, allowing it to read the contents of PDF and Word documents. So we are dynamically expanding the capabilities of Claude Code. Let me show you how to set this up. Back inside of my terminal, I'm going to end my running session with a control C. I'm then going to add in an MCP server to Claude Code by executing Claude, MCP, add. Then we're going to put in the name for our MCP server. Now the name can be anything you want it to be. In our case, we are making a server related to documents. So I'm going to call our server documents. And then finally, we're going to put in the command that we use to start up our server, which for us is uv run main.py. So uv run main.py. And that's it. I'm going to execute that,

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:07]:** and I'll start Claude Code back up with Claude. And now we can make use of that tool that we just put together. To really test it out inside of our test directory, there's a fixtures folder, inside there are two demo files, so a Word doc and a PDF doc. Both contain just a tiny bit of documentation around MCP itself. So I'm now going to ask Claude to convert the contents of either one of those files into Markdown. And my expectation is that Claude will make use of that tool that we just authored a moment ago. And if we scroll up just a little bit here, sure enough, it worked. So this actually is the contents of that file. This ability to consume MCP servers adds an incredible amount of flexibility to Claude Code, and really opens the door to some really interesting development opportunities. For example, you might decide to add in a series of MCP servers related to your particular development flow. For example, if you use Sentry for production monitoring, you can add a Sentry MCP server to allow Claude to fetch details about errors that are occurring in production. If you make use of Jira, you can add in an MCP server that will allow Claude to

**VI [01:07]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:11]:** view the contents of specific tickets. If you're a Slack user, you can add Slack to message you whenever Claude is completed working on some particular problem. These are just a small fraction of the possible enhancements that you can add into Claude Code. So it would definitely be worth your time to think about how you can enhance your particular development workflow.

**VI [02:11]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
