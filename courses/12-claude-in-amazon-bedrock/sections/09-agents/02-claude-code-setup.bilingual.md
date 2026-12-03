# 9.2 — Claude Code setup
**Tiêu đề (VI):** Cài đặt Claude Code
- **Khóa học:** Claude with Amazon Bedrock · **Chương 9:** Agents
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276809
- **Bản tiếng Anh nguyên gốc:** [`02-claude-code-setup.en.md`](./02-claude-code-setup.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Let's take a look at Claude Code. We'll do some setup, learn how it works, and see some advanced use cases. Claude Code is a terminal-based coding assistant. This is a program running in your terminal that can help with a wide variety of code-related tasks. To help you with coding projects, Claude Code has access to many different tools, so it has many basic tools like the ability to search, read, and edit files. But it also has many advanced tools, like web fetching and terminal access. Finally, Claude Code can act as an MCP client. And you know what that means? It means it can consume tools that are provided by MCP servers, so we can easily expand the capabilities of Claude Code by adding in some additional MCP servers.

**VI [00:00]:** Hãy cùng tìm hiểu về Claude Code. Chúng ta sẽ thực hiện một số bước thiết lập, tìm hiểu cách công cụ này hoạt động và xem qua một vài trường hợp sử dụng nâng cao. Claude Code là một trợ lý lập trình chạy trên terminal. Đây là một chương trình chạy trong terminal của bạn, có thể hỗ trợ rất nhiều tác vụ liên quan đến mã nguồn. Để giúp bạn thực hiện các dự án lập trình, Claude Code có quyền truy cập vào nhiều công cụ khác nhau, bao gồm các công cụ cơ bản như tìm kiếm, đọc và chỉnh sửa file, cũng như nhiều công cụ nâng cao như lấy dữ liệu từ web (web fetching) và truy cập terminal. Cuối cùng, Claude Code có thể đóng vai trò là một MCP client. Và bạn biết điều đó có nghĩa là gì không? Nghĩa là nó có thể sử dụng các công cụ do các MCP server cung cấp, nhờ vậy chúng ta có thể dễ dàng mở rộng khả năng của Claude Code bằng cách tích hợp thêm một số MCP server.

> **EN [00:42]:** Let's now go through a little bit of setup and install Claude Code on your machine. Setup is easy. We're going to first install a copy of Node.js. You might already have Node installed on your machine, and to figure out whether or not you do, open up your terminal and execute the command npm help. If you see a result come back, that means you probably already have Node installed. Once you have Node installed, you'll do a npm install command that will install Claude Code itself. Finally, by default, Claude Code tries to access Anthropic's API. So we need to update a little bit of configuration just to get Claude Code to make use of Bedrock. This takes the form of setting three different environment variables, which I've listed on here at the bottom of the screen.

**VI [00:42]:** Bây giờ, hãy cùng thực hiện một vài bước thiết lập và cài đặt Claude Code trên máy của bạn. Việc thiết lập rất đơn giản. Trước tiên, chúng ta sẽ cài đặt một bản Node.js. Có thể bạn đã cài đặt sẵn Node trên máy; để kiểm tra xem đã có hay chưa, hãy mở terminal lên và chạy lệnh npm help. Nếu thấy có kết quả trả về, nhiều khả năng bạn đã cài sẵn Node. Sau khi đã cài Node, bạn sẽ chạy lệnh npm install để cài đặt chính Claude Code. Cuối cùng, theo mặc định, Claude Code sẽ tìm cách truy cập vào API của Anthropic. Vì vậy, chúng ta cần cập nhật một chút cấu hình để Claude Code sử dụng Bedrock. Việc này được thực hiện bằng cách thiết lập ba biến môi trường khác nhau như tôi đã liệt kê ở phía dưới màn hình.

> **EN [01:23]:** One last thing to just keep in mind, you also need to set up your AWS credentials, or alternatively, set the AWS access key and secret key. Now, a full setup guide can be found at the official Anthropic documentation at docs.anthropic.com. Now, I'm going to let you go through this setup process on your own, again, just these three steps right here. As soon as you are done, we're going to walk through a little project together and see what Claude Code can really do for us.

**VI [01:23]:** Một điều cuối cùng cần lưu ý là bạn cũng cần thiết lập AWS credentials, hoặc thay vào đó là thiết lập AWS access key và secret key. Bạn có thể xem hướng dẫn thiết lập đầy đủ trong tài liệu chính thức của Anthropic tại docs.anthropic.com. Bây giờ, tôi sẽ để bạn tự thực hiện quá trình thiết lập này với đúng ba bước như trên. Ngay khi bạn hoàn tất, chúng ta sẽ cùng thực hành qua một dự án nhỏ để xem Claude Code thực sự có thể làm được những gì.
