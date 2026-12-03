# 9.1 — Introducing MCP
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289201
- **Bản tiếng Anh nguyên gốc:** [`01-introducing-mcp.en.md`](./01-introducing-mcp.en.md)
- **Video bài giảng:** Video Player - 09 - 001 - Introducing MCP.mp4
- **File phụ đề (.srt):** [`09-01-introducing-mcp.en.srt`](../../transcripts/09-01-introducing-mcp.en.srt)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Model Context Protocol (MCP) is a communication layer that provides Claude with context and tools without requiring you to write a bunch of tedious integration code. Instead of building every tool function yourself, MCP shifts that burden to specialized servers that handle the heavy lifting.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When you first encounter MCP, you'll see diagrams showing the basic architecture: an MCP Client (your server) connects to MCP Servers that contain tools, prompts, and resources. Each MCP Server acts as an interface to outside services like GitHub, AWS, or databases.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Problem MCP Solves
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Let's say you're building a chat interface where users can ask Claude about their GitHub data. A user might ask "What open pull requests are there across all my repositories?" To answer this, Claude needs tools that can access GitHub's API.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> GitHub has massive functionality - repositories, pull requests, issues, projects, and much more. To handle all of GitHub's features, you'd need to create an incredible number of tool schemas and functions:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This means writing, testing, and maintaining a lot of code for functions like:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `get_repos()`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `list_repos()`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `create_repos()`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `search_issues()`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `update_issue()`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `create_issue()`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `get_issue()`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `create_file()`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## How MCP Changes This
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> MCP shifts the burden of tool definitions and execution from your server to MCP Servers. Instead of you writing all those GitHub integration tools, someone else creates an MCP Server for GitHub that contains all the necessary tools and functions.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The MCP Server acts as a wrapper around the outside service, providing pre-built tools that you can use immediately. Your server becomes an MCP Client that connects to these specialized servers.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Who Creates MCP Servers
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Anyone can create an MCP Server implementation. Often, service providers themselves will create official MCP implementations. For example, AWS might release their own official MCP Server with tools for their various services.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You can also create your own MCP Server to wrap access to any service you need to integrate with.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Common Questions
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> How is using an MCP Server different from calling a service's API directly?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> MCP Servers provide tool schemas and functions already defined for you. If you call an API directly, you'll be writing those tool definitions yourself. MCP saves you that implementation work.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Aren't MCP Servers and tool use the same thing?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This is a common misconception. MCP Servers and tool use are complementary but different concepts. MCP Servers provide pre-built tool schemas and functions, while tool use is about how Claude actually calls those tools. MCP is really about who does the work of creating and maintaining the tool implementations.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The key benefit is that MCP Servers give you access to sophisticated integrations without having to build and maintain all that code yourself. You get the power of tool use with much less development overhead.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this module, we are going to focus on model context protocol. MCP is a communication layer designed to provide Claude with context and tools without requiring you, the developer, to write a bunch of tedious code. When you first get started with MCP, you will see diagrams that look like this very often. It shows two major elements of MCP, namely the client and the server. The server often contains a number of internal components, named tools, resources, and prompts. And there's a lot of terminology here. So to help you understand all of this, we're going to imagine that we are building a small app and see how MCP fits into it. Our sample app is going to be another chat interface. It's going to allow a user to chat with Claude about their GitHub data.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:45]:** So if a user asks a question like what open pull request do I have across all my different repositories, the expectation is that Claude is probably going to make use of a tool to reach out to GitHub, access the user's account, and see what open pull requests they have, maybe open repositories or whatever else. The point here is that we would implement this probably by using a set of tools. Now, one thing I want to mention really quickly is that GitHub has a tremendous amount of functionality. There are repositories, pull requests, issues, projects, and tons of other things. So to have a complete GitHub chatbot, we would really have to author a tremendous number of tools. If we wanted to build that sample app, we would be on a hook for authoring all these schemas and all these functions. And this is all code that you and I, as developers, would have to write, test, and maintain. That's a lot of effort, a lot of burden being placed on us. This challenge of making developers maintain a big set of integrations is one of the primary difficulties that model context aims to solve. MCP

**VI [00:45]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:50]:** shifts the burden of defining and running tools from your server to something else called an MCP server. So no longer would you and I have to author this tool right here. Instead, it would be authored and executed somewhere else inside of this MCP server. These MCP servers can really be thought of as like an interface to some outside service. So I might have a GitHub MCP server that provides access to data and functionality provided by specifically GitHub, where essentially wrapping up a ton of functionality around GitHub and placing it into this MCP server in the form of a set of tools. So at this point, we have a very basic understanding of what a MCP server is. It gives us access to a set of tools that exposes functionality related to some outside service. And the benefit here is that you and I do not have to author all these different tool schemas and functions and so on. Now that we have this basic understanding, I want to address some very common questions that a lot of people have when they first learn about MCP servers. So, three common questions that seem to always come up. The first

**VI [01:50]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:53]:** common question is, who authors these MCP servers? The answer is anyone. Anyone can make an MCP server implementation. But very often, you'll find that service providers make their own official implementation. So for example, AWS might decide to release their own official MCP server implementation, and inside of it, it might have a wide variety of different tools available for you to use. The second common question is, how is using a MCP server different than just calling a services API directly? Well, as we just saw, if we wanted to call a API directly, such as GitHub, then we would have to author this tool ourselves.

**VI [02:53]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:33]:** And now we can call GitHub directly. So what did we gain here? Well, all that really changed was we are now having to author the schema ourselves and the function implementation ourselves. So simply by adding in the MCP server, we are saving ourselves a little bit time. The final column question is more of a common criticism that you're going to see people have around MCP. And this criticism is most often coming from people who don't quite understand what MCP is all about. So very often, you will see people saying MCP and tool use are the same thing. Well, as I have just laid out to you, MCP servers and tool use, they are complimentary. They are different things, but they are complimentary. The idea behind MCP is that you do not have to author the tool function and the tool schema. That is something is done for you by someone else and is being wrapped up inside of this MCP server. So at some level, yeah, they're kind of similar because we are talking about tool use in both cases, but MCP servers are really talking about who is doing the actual work. So if you ever see this criticism, again, it's usually because

**VI [03:33]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:38]:** people don't quite understand what MCP is all about.

**VI [04:38]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
