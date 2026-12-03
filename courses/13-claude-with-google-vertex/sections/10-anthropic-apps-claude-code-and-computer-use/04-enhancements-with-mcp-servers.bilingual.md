# 10.4 — Enhancements with MCP servers
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 10:** Anthropic apps - Claude Code and computer use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289231
- **Bản tiếng Anh nguyên gốc:** [`04-enhancements-with-mcp-servers.en.md`](./04-enhancements-with-mcp-servers.en.md)
- **Video bài giảng:** Video Player - 10 - 004 - Enhancements with MCP Servers.mp4
- **File phụ đề (.srt):** [`10-04-enhancements-with-mcp-servers.en.srt`](../../transcripts/10-04-enhancements-with-mcp-servers.en.srt)

---

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this video, I want to show you one of the most interesting aspects of Claude Code. Claude Code has an MCP client embedded inside of it. That means we can connect MCP servers to Claude Code and dramatically expand its functionality. To demonstrate this, we are going to connect Claude Code to the MCP server that we have been working on. We just authored a tool called Document Path to Markdown. We can now expose this tool to Claude Code, allowing it to read the contents of PDF and Word documents. So we are dynamically expanding the capabilities of Claude Code. Let me show you how to set this up. Back inside of my terminal, I'm going to end my running session with a control C. I'm then going to add in an MCP server to Claude Code by executing Claude, MCP, add, then we're going to put in the name for our MCP server. Now the name could be anything you want it to be. In our case, we are making a server related to documents, so I'm going to call our server documents.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:56]:** And then finally, we're going to put in the command that we used to start up our server, which for us is uvrun main.py. So uvrun main.py. And that's it. I'm going to execute that, and I'll start Claude Code back up with Claude. And now we can make use of that tool that we just put together to really test it out inside of our test directory. There is a fixtures folder inside there are two demo files, so a Word doc and a PDF doc. Both contain just a tiny bit of documentation around MCP itself. So I'm now going to ask Claude to convert the contents of either one of those files into Markdown. And my expectation is that Claude will make use of that tool that we just authored a moment ago. And if we scroll up just a little bit here, sure enough it worked.

**VI [00:56]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:41]:** So this actually is the contents of that file. This ability to consume MCP servers adds an incredible amount of flexibility to Claude Code, and really opens the door to some really interesting development opportunities. For example, you might decide to add in a series of MCP servers related to your particular development flow. For example, if you use Sentry for Production Monitoring, you can add a Sentry MCP server to allow Claude to fetch details about errors that are occurring in production. If you make use of JIRA, you can add in an MCP server that will allow Claude to view the contents of specific tickets. If you're a Slack user, you can add Slack to message you whenever Claude is completed working on some particular problem. These are just a small fraction of the possible enhancements that you can add into Claude Code. So it would definitely worth your time to think about how you can enhance your particular development workflow.

**VI [01:41]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
