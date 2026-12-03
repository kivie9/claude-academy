# 10.2 — Claude Code setup
**Tiêu đề (VI):** Cài đặt Claude Code
- **Khóa học:** Building with the Claude API · **Chương 10:** Anthropic apps - Claude Code and computer use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287788
- **Bản tiếng Anh nguyên gốc:** [`02-claude-code-setup.en.md`](./02-claude-code-setup.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Claude Code is a terminal-based coding assistant that runs directly in your command line. Think of it as having Claude available right in your terminal to help with any coding task you're working on.

**VI:** Claude Code là một trợ lý lập trình chạy trực tiếp trên terminal thông qua dòng lệnh của bạn. Hãy hình dung như bạn luôn có Claude túc trực ngay trong terminal để hỗ trợ mọi tác vụ lập trình mà bạn đang thực hiện.

## What Claude Code Can Do
## Claude Code có thể làm gì

> **EN:**
> Claude Code comes with a comprehensive set of tools to help with your development workflow:

**VI:** Claude Code đi kèm một bộ công cụ toàn diện để hỗ trợ quy trình phát triển phần mềm của bạn:

> **EN:**
> - File operations - Search, read, and edit files in your project

**VI:** - Thao tác với file - Tìm kiếm, đọc và chỉnh sửa các file trong dự án của bạn

> **EN:**
> - Terminal access - Run commands directly from the conversation

**VI:** - Truy cập terminal - Chạy các câu lệnh trực tiếp từ ngay trong cuộc hội thoại

> **EN:**
> - Web access - Search documentation, fetch code examples, and more

**VI:** - Truy cập web - Tìm kiếm tài liệu, lấy các ví dụ mã nguồn và nhiều tác vụ khác

> **EN:**
> - MCP Server support - Add additional tools by connecting MCP servers

**VI:** - Hỗ trợ MCP server - Bổ sung thêm các công cụ bằng cách kết nối với các MCP server

> **EN:**
> The MCP integration is particularly powerful because it means you can extend Claude Code's capabilities by adding specialized tools for databases, APIs, or any other services you work with.

**VI:** Khả năng tích hợp MCP đặc biệt mạnh mẽ vì bạn có thể mở rộng năng lực của Claude Code bằng cách thêm các công cụ chuyên biệt cho cơ sở dữ liệu, API hoặc bất kỳ dịch vụ nào khác mà bạn đang sử dụng.

> **EN:**
> Claude Code works across MacOS, Windows WSL, and Linux, so you can use it regardless of your development environment.

**VI:** Claude Code hoạt động trên MacOS, Windows WSL và Linux, nên bạn có thể sử dụng bất kể môi trường phát triển của bạn là gì.

## Installation
## Cài đặt

> **EN:**
> Getting Claude Code set up takes just three steps:

**VI:** Việc thiết lập Claude Code chỉ mất ba bước:

> **EN:**
> - Install Node.js from nodejs.org/en/download (check if you already have it by running `npm help` in your terminal)

**VI:** - Cài đặt Node.js từ nodejs.org/en/download (kiểm tra xem bạn đã cài đặt sẵn chưa bằng cách chạy `npm help` trong terminal)

> **EN:**
> - Install Claude Code with the command: `npm install -g @anthropic-ai/claude-code`

**VI:** - Cài đặt Claude Code bằng câu lệnh: `npm install -g @anthropic-ai/claude-code`

> **EN:**
> - Start and login by running `claude` in your terminal

**VI:** - Khởi động và đăng nhập bằng cách chạy `claude` trong terminal

> **EN:**
> When you run the `claude` command for the first time, it will prompt you to log in to your Anthropic account. The full setup guide is available at docs.anthropic.com if you need more detailed instructions.

**VI:** Khi bạn chạy lệnh `claude` lần đầu tiên, hệ thống sẽ nhắc bạn đăng nhập vào tài khoản Anthropic của mình. Bạn có thể xem hướng dẫn cài đặt đầy đủ tại docs.anthropic.com nếu cần chỉ dẫn chi tiết hơn.

> **EN:**
> Once you're set up, you'll have Claude available directly in your terminal, ready to help with any coding project or task you're working on.

**VI:** Sau khi thiết lập xong, bạn sẽ có Claude sẵn sàng ngay trong terminal, sẵn lòng hỗ trợ bất kỳ dự án hay tác vụ lập trình nào bạn đang thực hiện.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Let's take a look at Claude Code. We'll do some setup, learn how it works, and see some advanced use cases. Claude Code is a terminal-based coding assistant. This is a program running in your terminal that can help with a wide variety of code-related tasks. To help you with coding projects, Claude Code has access to many different tools. So it has many basic tools like the ability to search, read, and edit files. But it also has many advanced tools like web fetching and terminal access. Finally, Claude Code can act as an MCP client. And you know what that means. It means it can consume tools that are provided by MCP servers. So we can easily expand the capabilities of Claude Code by adding in some additional MCP servers. Let's now go through a little bit of setup and install Claude Code on your machine. Setup is easy. We're going to first install a copy of Node.js. You might already have Node installed on your machine, and to figure out whether or not you do, open up your terminal and execute the command NPM help. If you see a result come back, that means you probably already have Node installed. Once you have node installed,

**VI [00:00]:** Hãy cùng tìm hiểu về Claude Code. Chúng ta sẽ thực hiện một số bước cài đặt, tìm hiểu cách nó hoạt động và xem qua một số trường hợp sử dụng nâng cao. Claude Code là một trợ lý lập trình chạy trên terminal. Đây là một chương trình chạy trong terminal của bạn và có thể hỗ trợ rất nhiều tác vụ liên quan đến lập trình. Để giúp bạn thực hiện các dự án lập trình, Claude Code có quyền truy cập vào nhiều công cụ khác nhau. Nó có nhiều công cụ cơ bản như khả năng tìm kiếm, đọc và chỉnh sửa file. Nhưng nó cũng có nhiều công cụ nâng cao như truy xuất nội dung web và truy cập terminal. Cuối cùng, Claude Code có thể đóng vai trò là một MCP client. Và bạn biết điều đó có nghĩa là gì rồi đấy. Điều đó có nghĩa là nó có thể sử dụng các công cụ được cung cấp bởi các MCP server. Nhờ vậy, chúng ta có thể dễ dàng mở rộng khả năng của Claude Code bằng cách kết nối thêm các MCP server khác. Bây giờ, hãy cùng thực hiện một chút thiết lập và cài đặt Claude Code trên máy của bạn. Việc cài đặt rất đơn giản. Trước tiên, chúng ta sẽ cài đặt Node.js. Có thể bạn đã cài sẵn Node trên máy rồi, và để kiểm tra xem có hay chưa, hãy mở terminal lên và chạy lệnh NPM help. Nếu thấy kết quả trả về, điều đó có nghĩa là bạn có thể đã cài sẵn Node rồi. Sau khi đã cài đặt Node,

> **EN [01:04]:** you'll do a NPM install command that will install Claude Code itself. Once installation is complete, run the command Claude at your terminal. This will prompt you to log in to your Anthropic account. Now a full setup guide can be found at the official Anthropic documentation at docs.anthropic.com. Now I'm going to let you go through this setup process on your own, again, just these three steps right here. As soon as you are done, we're going to walk through a little project together and see what Claude Code can really do for us.

**VI [01:04]:** bạn sẽ chạy lệnh NPM install để cài đặt chính Claude Code. Sau khi cài đặt hoàn tất, hãy chạy lệnh Claude trong terminal của bạn. Lệnh này sẽ nhắc bạn đăng nhập vào tài khoản Anthropic của mình. Bạn có thể tìm thấy hướng dẫn cài đặt đầy đủ trong tài liệu chính thức của Anthropic tại docs.anthropic.com. Bây giờ, tôi sẽ để bạn tự thực hiện quá trình cài đặt này, nhắc lại là chỉ gồm ba bước ngay tại đây thôi. Ngay sau khi bạn hoàn thành, chúng ta sẽ cùng nhau đi qua một dự án nhỏ và xem Claude Code thực sự có thể làm được những gì cho chúng ta.
