# 1.2 — Introducing MCP
**Tiêu đề (VI):** Giới thiệu về MCP
- **Khóa học:** Introduction to Model Context Protocol · **Chương 1:** Introduction
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-model-context-protocol/296689
- **Bản tiếng Anh nguyên gốc:** [`02-introducing-mcp.en.md`](./02-introducing-mcp.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Model Context Protocol (MCP) is a communication layer that provides Claude with context and tools without requiring you to write a bunch of tedious integration code. Think of it as a way to shift the burden of tool definitions and execution away from your server to specialized MCP servers.

**VI:** Model Context Protocol (MCP) là một lớp giao tiếp giúp cung cấp ngữ cảnh và các công cụ cho Claude mà không đòi hỏi bạn phải viết hàng loạt mã tích hợp rườm rà. Hãy hình dung đây là cách chuyển gánh nặng định nghĩa và thực thi công cụ từ server của bạn sang các MCP server chuyên biệt.

> **EN:**
> When you first encounter MCP, you'll see diagrams showing the basic architecture: an MCP Client (your server) connecting to MCP Servers that contain tools, prompts, and resources. Each MCP Server acts as an interface to some outside service.

**VI:** Khi mới tiếp cận MCP, bạn sẽ thấy các sơ đồ mô tả kiến trúc cơ bản: một MCP client (server của bạn) kết nối tới các MCP server chứa tools, prompts và resources. Mỗi MCP server đóng vai trò như một giao diện kết nối tới một dịch vụ bên ngoài nào đó.

## The Problem MCP Solves
## Vấn đề mà MCP giải quyết

> **EN:**
> Let's say you're building a chat interface where users can ask Claude about their GitHub data. A user might ask "What open pull requests are there across all my repositories?" To handle this, Claude needs tools to access GitHub's API.

**VI:** Giả sử bạn đang xây dựng một giao diện chat nơi người dùng có thể hỏi Claude về dữ liệu GitHub của họ. Một người dùng có thể hỏi: "Có những pull request nào đang mở trên tất cả các repository của tôi?" Để xử lý yêu cầu này, Claude cần có các công cụ để truy cập API của GitHub.

> **EN:**
> GitHub has massive functionality - repositories, pull requests, issues, projects, and tons more. Without MCP, you'd need to create an incredible number of tool schemas and functions to handle all of GitHub's features.

**VI:** GitHub có lượng tính năng khổng lồ — từ repository, pull request, issue, project cho đến vô số tính năng khác. Nếu không có MCP, bạn sẽ phải tự tạo ra một lượng lớn tool schema và hàm để xử lý toàn bộ các tính năng đó của GitHub.

> **EN:**
> This means writing, testing, and maintaining all that integration code yourself. That's a lot of effort and ongoing maintenance burden.

**VI:** Điều này đồng nghĩa với việc bạn phải tự viết, kiểm thử và bảo trì toàn bộ mã tích hợp đó. Đó là một khối lượng công việc lớn cùng gánh nặng bảo trì liên tục.

## How MCP Works
## Cách MCP hoạt động

> **EN:**
> MCP shifts this burden by moving tool definitions and execution from your server to dedicated MCP servers. Instead of you authoring all those GitHub tools, an MCP Server for GitHub handles it.

**VI:** MCP giảm tải gánh nặng này bằng cách chuyển việc định nghĩa và thực thi công cụ từ server của bạn sang các MCP server chuyên dụng. Thay vì bạn phải tự viết toàn bộ các công cụ cho GitHub, một MCP server dành cho GitHub sẽ đảm nhận việc đó.

> **EN:**
> The MCP Server wraps up tons of functionality around GitHub and exposes it as a standardized set of tools. Your application connects to this MCP server instead of implementing everything from scratch.

**VI:** MCP server đóng gói hàng loạt tính năng xoay quanh GitHub và cung cấp chúng dưới dạng một bộ công cụ được chuẩn hóa. Ứng dụng của bạn chỉ cần kết nối tới MCP server này thay vì tự triển khai mọi thứ từ đầu.

## MCP Servers Explained
## Giải thích về MCP Server

> **EN:**
> MCP Servers provide access to data or functionality implemented by outside services. They act as specialized interfaces that expose tools, prompts, and resources in a standardized way.

**VI:** MCP server cung cấp quyền truy cập vào dữ liệu hoặc tính năng được triển khai bởi các dịch vụ bên ngoài. Chúng đóng vai trò như những giao diện chuyên biệt, cung cấp tools, prompts và resources theo một cách thức chuẩn hóa.

> **EN:**
> In our GitHub example, the MCP Server for GitHub contains tools like `get_repos()` and connects directly to GitHub's API. Your server communicates with the MCP server, which handles all the GitHub-specific implementation details.

**VI:** Trong ví dụ về GitHub của chúng ta, MCP server cho GitHub chứa các công cụ như `get_repos()` và kết nối trực tiếp tới API của GitHub. Server của bạn sẽ giao tiếp với MCP server, và MCP server này sẽ xử lý toàn bộ các chi tiết triển khai đặc thù của GitHub.

## Common Questions
## Các câu hỏi thường gặp

### Who authors MCP Servers?
### Ai là người viết các MCP Server?

> **EN:**
> Anyone can create an MCP server implementation. Often, service providers themselves will make their own official MCP implementations. For example, AWS might release an official MCP server with tools for their various services.

**VI:** Bất kỳ ai cũng có thể tự tạo một bản triển khai MCP server. Thông thường, chính các nhà cung cấp dịch vụ sẽ phát hành MCP server chính thức của riêng họ. Ví dụ, AWS có thể phát hành một MCP server chính thức tích hợp sẵn các công cụ cho nhiều dịch vụ của họ.

### How is this different from calling APIs directly?
### Điều này khác gì so với việc gọi API trực tiếp?

> **EN:**
> MCP servers provide tool schemas and functions already defined for you. If you want to call an API directly, you'll be authoring those tool definitions on your own. MCP saves you that implementation work.

**VI:** MCP server cung cấp sẵn cho bạn các tool schema và hàm đã được định nghĩa trước. Nếu muốn gọi API trực tiếp, bạn sẽ phải tự viết toàn bộ các định nghĩa công cụ đó. MCP giúp bạn tiết kiệm công sức triển khai này.

### Isn't MCP just the same as tool use?
### Chẳng phải MCP cũng giống như tool use sao?

> **EN:**
> This is a common misconception. MCP servers and tool use are complementary but different concepts. MCP servers provide tool schemas and functions already defined for you, while tool use is about how Claude actually calls those tools. The key difference is who does the work - with MCP, someone else has already implemented the tools for you.

**VI:** Đây là một hiểu lầm khá phổ biến. MCP server và tool use là hai khái niệm bổ trợ cho nhau nhưng hoàn toàn khác nhau. MCP server cung cấp các tool schema và hàm đã được định nghĩa sẵn cho bạn, trong khi tool use đề cập đến cách Claude thực sự gọi các công cụ đó. Điểm khác biệt cốt lõi nằm ở việc ai là người làm — với MCP, đã có người khác triển khai sẵn các công cụ đó cho bạn rồi.

> **EN:**
> The benefit is clear: instead of maintaining a complex set of integrations yourself, you can leverage MCP servers that handle the heavy lifting of connecting to external services.

**VI:** Lợi ích là rất rõ ràng: thay vì phải tự mình bảo trì một hệ thống tích hợp phức tạp, bạn có thể tận dụng các MCP server để gánh vác phần việc nặng nhọc khi kết nối với các dịch vụ bên ngoài.
