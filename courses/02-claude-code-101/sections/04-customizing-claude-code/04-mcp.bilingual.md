# 4.4 — MCP
**Tiêu đề (VI):** MCP
- **Khóa học:** Claude Code 101 · **Chương 4:** Customizing Claude Code
- **Link bài học gốc:** https://academy.claude.com/courses/claude-code-101/mcp
- **Bản tiếng Anh nguyên gốc:** [`04-mcp.en.md`](./04-mcp.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

### MCP
### MCP

> **EN:**
> Model Context Protocol (MCP) is an open standard that lets Claude Code
> connect to external tools and data sources. When you ask a question, Claude
> automatically understands when it should use those tools to better handle
> your query.

**VI:** Model Context Protocol (MCP) là một chuẩn mở cho phép Claude Code kết nối với các công cụ và nguồn dữ liệu bên ngoài. Khi bạn đặt câu hỏi, Claude sẽ tự động nhận biết lúc nào cần dùng các công cụ đó để xử lý yêu cầu của bạn hiệu quả hơn.

> **EN:**
> A lot of your context lives outside your codebase — in databases, productivity apps, or public repositories. MCP bridges that gap.

**VI:** Rất nhiều ngữ cảnh công việc của bạn nằm bên ngoài codebase — trong cơ sở dữ liệu, các ứng dụng quản lý công việc hay các repository công khai. MCP giúp thu hẹp khoảng cách đó.

## What Can You Do With It?
## Bạn có thể làm gì với MCP?

> **EN:**
> First, it's important to understand the concept of "tools" in agentic AI. Tools give agents like Claude Code the ability to perform actions that help them complete tasks more effectively. This is different from typical AI, where you just get a text response back.

**VI:** Trước hết, bạn cần hiểu khái niệm "tools" (công cụ) trong agentic AI. Tools trao cho các agent như Claude Code khả năng thực hiện hành động để hoàn thành tác vụ hiệu quả hơn. Điều này khác với AI thông thường, nơi bạn chỉ nhận lại một phản hồi dạng văn bản.

> **EN:**
> For example, if your team uses Linear for project management, you can add a Linear MCP server to bring in the details of your specific issues. If you need up-to-date documentation for a dependency, a docs MCP server like Context7 can provide that to Claude Code.

**VI:** Ví dụ, nếu nhóm của bạn dùng Linear để quản lý dự án, bạn có thể thêm Linear MCP server để lấy thông tin chi tiết về các issue cụ thể. Nếu bạn cần tài liệu cập nhật mới nhất cho một thư viện phụ thuộc (dependency), một MCP server tài liệu như Context7 có thể cung cấp thông tin đó cho Claude Code.

![Claude Code querying a Linear MCP server to retrieve issue details for a ticket](https://academy.claude.com/assets/media/9545fe7bf32af537692fdce0f7976beec41704e25cb7331717ba4e24a2f7cc3e.jpg)

![Claude Code using the Context7 MCP server to look up the latest shadcn/ui documentation](https://academy.claude.com/assets/media/512be14fb76997a5f69f3c1db90636b2e7a424390fb0e0e96685aecdb6aef0aa.jpg)

## Adding an MCP Server
## Thêm MCP Server

> **EN:**
> You can add MCP servers with the `claude mcp add` command. There are two main types:

**VI:** Bạn có thể thêm các MCP server bằng lệnh `claude mcp add`. Có hai loại chính:

![Running claude mcp add to add an HTTP Linear MCP server from the terminal](https://academy.claude.com/assets/media/1ea8559fe4df7c8929b66903a721dfc8aa5bdcb3b7636be7106c20e03ed75e55.jpg)

> **EN:**
> - **HTTP servers** are for remote services. These are hosted by the service provider and connect over the network.

**VI:** - **HTTP server** dành cho các dịch vụ từ xa. Các server này do nhà cung cấp dịch vụ lưu trữ (host) và kết nối qua mạng.

> **EN:**
> - **Stdio servers** are for local processes that run on your machine.

**VI:** - **Stdio server** dành cho các tiến trình cục bộ chạy ngay trên máy của bạn.

![Running claude mcp add to add a local stdio MCP server with a Python script](https://academy.claude.com/assets/media/87e84009c9b73b365b0bedcbd2cdaaf90f44bf1c674df0210105348f94f060d4.jpg)

> **EN:**
> You can manage your servers with `/mcp` inside a Claude Code session to see what's connected, check status, and disable servers you don't need.

**VI:** Bạn có thể quản lý các server của mình bằng lệnh `/mcp` ngay trong phiên làm việc Claude Code để xem những server nào đang kết nối, kiểm tra trạng thái và tắt những server không cần dùng.

![The /mcp command showing connected MCP servers and their status](https://academy.claude.com/assets/media/0c88203902f435dce76711f898a32263be12d2877c2c1b466d5fe24d0cef7eea.jpg)

## Scoping Servers
## Phân chia phạm vi cho Server

> **EN:**
> MCP servers can be scoped in three ways:

**VI:** MCP server có thể được thiết lập phạm vi theo ba cách:

> **EN:**
> - **Local** — only available in the current project, just for you.

**VI:** - **Local** — chỉ khả dụng trong dự án hiện tại và chỉ dành riêng cho bạn.

> **EN:**
> - **User** — available across all your projects.

**VI:** - **User** — khả dụng trên tất cả các dự án của bạn.

> **EN:**
> - **Project** — uses a `.mcp.json` file that you check into version control so anyone on the codebase gets the exact same servers automatically.

**VI:** - **Project** — sử dụng tệp `.mcp.json` được đưa vào hệ thống quản lý phiên bản (version control), giúp bất kỳ ai làm việc trên codebase đều tự động có bộ server giống hệt nhau.

## Context Costs
## Chi phí Context

> **EN:**
> MCP servers add their tool names and instructions to your context window, even when you're not actively using them. Each connected server takes some space, so run `/mcp` to see what's connected and disable anything you're not actively using.

**VI:** Các MCP server sẽ nạp tên công cụ và hướng dẫn của chúng vào context window (cửa sổ ngữ cảnh) của bạn, ngay cả khi bạn không trực tiếp sử dụng chúng. Mỗi server đang kết nối đều chiếm một phần không gian ngữ cảnh, vì vậy hãy chạy `/mcp` để kiểm tra và tắt bất kỳ server nào bạn không đang dùng.

![The /mcp server detail view with options to view tools, reconnect, or disable a server](https://academy.claude.com/assets/media/0b59a0ace894a2644b4929dc381f30f8d10b6c06d491940c14c8945de692fd26.jpg)

> **EN:**
> If a tool has a CLI equivalent (like `gh` for GitHub or `aws` for AWS), the CLI is more context-efficient because it doesn't add a listing for each tool.

**VI:** Nếu một công cụ có bản CLI tương đương (như `gh` cho GitHub hoặc `aws` cho AWS), dùng CLI sẽ tiết kiệm context hơn vì nó không nạp danh sách định nghĩa cho từng công cụ.

> **EN:**
> You might also benefit from pairing an MCP server with a **Skill** that teaches Claude how to use the server's tools well. A Skill has a name and description loaded into context, and Claude only loads the full skill contents when it determines it needs to use it.

**VI:** Bạn cũng có thể kết hợp MCP server với một **Skill** để hướng dẫn Claude cách sử dụng hiệu quả các công cụ của server đó. Một Skill chỉ nạp tên và phần mô tả vào context; Claude chỉ tải toàn bộ nội dung của Skill khi xác định mình cần dùng đến nó.

> **EN:**
> Tool search is on by default, so Claude Code keeps the full definition of each MCP tool out of your context until Claude needs it.

**VI:** Tính năng tool search được bật theo mặc định, vì vậy Claude Code sẽ giữ phần định nghĩa đầy đủ của từng công cụ MCP bên ngoài context cho đến khi Claude thực sự cần đến.

## Recap
## Tóm tắt

> **EN:**
> MCP connects Claude Code to your external tools and data sources. Add servers with `claude mcp add`. Scope them to your project with `.mcp.json` so your team gets them automatically. And keep an eye on context usage by disabling servers you're not actively using.

**VI:** MCP kết nối Claude Code với các công cụ và nguồn dữ liệu bên ngoài của bạn. Hãy thêm server bằng `claude mcp add`, thiết lập phạm vi theo dự án qua `.mcp.json` để cả nhóm tự động sử dụng chung, và theo dõi mức tiêu thụ context bằng cách tắt các server bạn không đang dùng.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** Model Context Protocol is an open standard that lets Claude Code connect to external tools and data sources. When you ask a question, Claude will automatically understand when it should use those tools to better understand your query.

**VI:** Model Context Protocol là một chuẩn mở cho phép Claude Code kết nối với các công cụ và nguồn dữ liệu bên ngoài. Khi bạn đặt câu hỏi, Claude sẽ tự động nhận biết khi nào nên dùng các công cụ đó để hiểu rõ yêu cầu của bạn hơn.

> **EN:** Context is one of the most important parts when working with Claude Code. A lot of your context lives elsewhere, like your databases, your productivity apps, or in public repositories. This is where MCP comes in.

**VI:** Ngữ cảnh là một trong những yếu tố quan trọng nhất khi làm việc với Claude Code. Rất nhiều ngữ cảnh của bạn nằm ở nơi khác, chẳng hạn như cơ sở dữ liệu, ứng dụng quản lý công việc hay các repository công khai. Đây chính là lúc MCP phát huy tác dụng.

> **EN:** First, it's important to understand the concept of tools when talking about agentic AI. Tools give agents like Claude Code the ability to perform actions in order for them to better complete their tasks. This is different from other AI where you just get an output back directly in text usually.

**VI:** Trước tiên, điều quan trọng là phải hiểu khái niệm tool (công cụ) khi nói về agentic AI. Tool trao cho các agent như Claude Code khả năng thực hiện hành động để hoàn thành tác vụ tốt hơn. Điều này khác với các AI khác, nơi bạn thường chỉ nhận lại kết quả trực tiếp bằng văn bản.

> **EN:** For example, if your team is using Linear as their project management software, you can add a Linear MCP server to bring in the details of your specific issues. If you want to get up-to-date documentation of a dependency that you're working with, then the Context7 MCP server will provide Claude Code with that. There are also hundreds of different connectors at claude.com/connectors.

**VI:** Ví dụ, nếu nhóm của bạn đang dùng Linear làm phần mềm quản lý dự án, bạn có thể thêm Linear MCP server để lấy thông tin chi tiết của từng issue cụ thể. Nếu bạn muốn có tài liệu cập nhật mới nhất của một thư viện phụ thuộc đang làm việc cùng, Context7 MCP server sẽ cung cấp điều đó cho Claude Code. Ngoài ra còn có hàng trăm connector khác nhau tại claude.com/connectors.

> **EN:** You can add MCP servers with the Claude MCP add command. There are two main types. HTTP servers are for remote services. These are hosted by the service provider and connect over the network. STDIO servers are for local processes that run on your machine.

**VI:** Bạn có thể thêm các MCP server bằng lệnh claude mcp add. Có hai loại chính: HTTP server dành cho các dịch vụ từ xa — được nhà cung cấp dịch vụ lưu trữ và kết nối qua mạng; còn STDIO server dành cho các tiến trình cục bộ chạy trên máy của bạn.

> **EN:** You can manage your servers with the /mcp inside a Claude Code session to see what's connected, the status, and disable servers that you don't want to use.

**VI:** Bạn có thể quản lý các server bằng lệnh /mcp ngay trong phiên Claude Code để xem những server nào đang kết nối, trạng thái ra sao và tắt các server bạn không muốn sử dụng.

> **EN:** MCP servers can be scoped in three different ways. One, local means it's only available in the current project for you. Two, the user, which means it's available across all your projects. And three, project scope uses a .mcp.json file that you check into your version control, so anyone working on the code base gets the exact same servers automatically.

**VI:** MCP server có thể được phân chia phạm vi theo ba cách khác nhau. Thứ nhất, local nghĩa là chỉ khả dụng trong dự án hiện tại cho riêng bạn. Thứ hai, user nghĩa là khả dụng trên tất cả các dự án của bạn. Và thứ ba, phạm vi project sử dụng tệp .mcp.json được đưa vào version control, nhờ đó bất kỳ ai làm việc trên codebase đều tự động có bộ server giống hệt nhau.

> **EN:** Now, one thing to be aware of is that MCP servers add tool definitions to your context window, even when you're not using them. So if you have a lot of servers configured, this eats into your available context. Run the /mcp command to see what's connected and disable anything that you're not actively using or don't think that you're going to use.

**VI:** Một điều bạn cần lưu ý là các MCP server sẽ nạp định nghĩa công cụ vào context window của bạn, ngay cả khi bạn không sử dụng chúng. Vì vậy, nếu bạn cấu hình quá nhiều server, chúng sẽ chiếm mất phần context khả dụng. Hãy chạy lệnh /mcp để xem những gì đang kết nối và tắt bất kỳ server nào bạn không đang dùng hoặc không dự định dùng.

> **EN:** If a tool has a CLI equivalent like gh for GitHub or AWS for AWS, the CLI is more context efficient because it doesn't add persistent tool definitions. You also might benefit from using a skill in the scenario. A skill has a name and a description that is loaded into context. Similar to MCP, when Claude thinks it needs to use that skill, it then decides to load it into the context window, which is where you could put the command line interface tools.

**VI:** Nếu một công cụ có phiên bản CLI tương đương như gh cho GitHub hay AWS cho AWS, CLI sẽ tiết kiệm context hơn vì nó không nạp các định nghĩa công cụ cố định vào ngữ cảnh. Bạn cũng có thể tận dụng skill trong trường hợp này. Một skill có tên và mô tả được nạp vào context. Tương tự như MCP, khi Claude nhận thấy mình cần dùng skill đó, nó mới quyết định tải skill vào context window — nơi bạn có thể đặt hướng dẫn sử dụng các công cụ giao diện dòng lệnh.

> **EN:** If your MCP tools exceed 10% of your context window, Claude Code will automatically switch to tool search mode, which will discover the right tools on demand, but this might not work as well since it's just not in the context.

**VI:** Nếu các công cụ MCP của bạn vượt quá 10% dung lượng context window, Claude Code sẽ tự động chuyển sang chế độ tool search để tìm đúng công cụ theo nhu cầu, tuy nhiên cách này có thể không hiệu quả bằng vì thông tin công cụ không nằm sẵn trong context.

> **EN:** Now a quick recap. MCP connects Claude Code to your external tools and data sources. Add servers with Claude MCP add, scope them to your project with .mcp.json so that your team gets them automatically, and keep an eye on the context usage by disabling servers that you're not actively using.

**VI:** Tóm tắt nhanh lại: MCP kết nối Claude Code với các công cụ và nguồn dữ liệu bên ngoài của bạn. Hãy thêm server bằng lệnh claude mcp add, thiết lập phạm vi cho dự án bằng tệp .mcp.json để cả nhóm tự động nhận được cấu hình giống nhau, và theo dõi mức sử dụng context bằng cách tắt những server bạn không đang dùng.
