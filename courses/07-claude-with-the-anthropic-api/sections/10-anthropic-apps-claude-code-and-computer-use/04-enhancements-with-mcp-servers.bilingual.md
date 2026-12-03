# 10.4 — Enhancements with MCP servers
**Tiêu đề (VI):** Mở rộng khả năng với MCP server
- **Khóa học:** Building with the Claude API · **Chương 10:** Anthropic apps - Claude Code and computer use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287792
- **Bản tiếng Anh nguyên gốc:** [`04-enhancements-with-mcp-servers.en.md`](./04-enhancements-with-mcp-servers.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Claude Code has an MCP client built right into it, which means you can connect MCP servers to dramatically expand what Claude can do. This opens up some really powerful possibilities for customizing your development workflow.

**VI:** Claude Code được tích hợp sẵn một MCP client, nghĩa là bạn có thể kết nối các MCP server để mở rộng đáng kể những gì Claude có thể làm. Điều này mở ra nhiều khả năng mạnh mẽ giúp tùy biến quy trình phát triển của bạn.

## How MCP Extends Claude
## Cách MCP mở rộng Claude

> **EN:**
> The Model Context Protocol allows Claude Code to connect to external services and tools through MCP servers. Instead of being limited to Claude's built-in capabilities, you can add custom functionality by connecting servers that provide specific tools, resources, or integrations.

**VI:** Model Context Protocol (MCP) cho phép Claude Code kết nối với các dịch vụ và công cụ bên ngoài thông qua MCP server. Thay vì bị giới hạn ở các tính năng tích hợp sẵn của Claude, bạn có thể bổ sung chức năng tùy chỉnh bằng cách kết nối với những server cung cấp công cụ, tài nguyên hoặc tích hợp cụ thể.

> **EN:**
> Each MCP server can expose different types of functionality to Claude through three main components: Tools (for taking actions), Prompts (for templates), and Resources (for accessing data).

**VI:** Mỗi MCP server có thể cung cấp nhiều loại chức năng khác nhau cho Claude thông qua ba thành phần chính: Tools (để thực hiện hành động), Prompts (để cung cấp mẫu prompt) và Resources (để truy cập dữ liệu).

## Setting Up an MCP Server
## Thiết lập MCP server

> **EN:**
> Adding an MCP server to Claude Code is straightforward. You use the command line to register your server:

**VI:** Việc thêm một MCP server vào Claude Code rất đơn giản. Bạn chỉ cần dùng dòng lệnh để đăng ký server:

```
claude mcp add [server-name] [command-to-start-server]
```

> **EN:**
> For example, if you have a document processing server that starts with `uv run main.py`, you'd run:

**VI:** Ví dụ, nếu bạn có một server xử lý tài liệu được khởi chạy bằng `uv run main.py`, bạn sẽ chạy:

```
claude mcp add documents uv run main.py
```

> **EN:**
> Once registered, Claude Code will automatically connect to your server when it starts up.

**VI:** Sau khi đăng ký xong, Claude Code sẽ tự động kết nối với server của bạn mỗi khi khởi động.

## Example: Document Processing
## Ví dụ: Xử lý tài liệu

> **EN:**
> A practical example is creating a tool that lets Claude read PDF and Word documents. By building an MCP server with a "document_path_to_markdown" tool, you can ask Claude to convert document contents to markdown format.

**VI:** Một ví dụ thực tế là tạo một tool cho phép Claude đọc tài liệu PDF và Word. Bằng cách xây dựng một MCP server có tool "document_path_to_markdown", bạn có thể yêu cầu Claude chuyển đổi nội dung tài liệu sang định dạng Markdown.

> **EN:**
> When you ask Claude to "Convert the tests/fixtures/mcp_docs.docx file to markdown", it will automatically use your custom tool to read the document and return the converted content.

**VI:** Khi bạn yêu cầu Claude "Chuyển đổi file tests/fixtures/mcp_docs.docx sang markdown", Claude sẽ tự động dùng tool tùy chỉnh của bạn để đọc tài liệu và trả về nội dung đã chuyển đổi.

## Popular MCP Integrations
## Các tích hợp MCP phổ biến

> **EN:**
> The MCP ecosystem includes servers for many common development tools and services:

**VI:** Hệ sinh thái MCP có sẵn các server cho nhiều công cụ và dịch vụ phát triển phổ biến:

> **EN:**
> - sentry-mcp - Automatically discover and fix bugs logged in Sentry

**VI:** - sentry-mcp - Tự động phát hiện và sửa các lỗi được ghi nhận trong Sentry

> **EN:**
> - playwright-mcp - Gives Claude browser automation capabilities for testing and troubleshooting

**VI:** - playwright-mcp - Cung cấp cho Claude khả năng tự động hóa trình duyệt để kiểm thử và xử lý sự cố

> **EN:**
> - figma-context-mcp - Exposes Figma designs to Claude

**VI:** - figma-context-mcp - Cho phép Claude truy cập các thiết kế trên Figma

> **EN:**
> - mcp-atlassian - Allows Claude to access Confluence and Jira

**VI:** - mcp-atlassian - Cho phép Claude truy cập Confluence và Jira

> **EN:**
> - firecrawl-mcp-server - Adds web scraping capabilities to Claude

**VI:** - firecrawl-mcp-server - Bổ sung khả năng thu thập dữ liệu web (web scraping) cho Claude

> **EN:**
> - slack-mcp - Allows Claude to post messages or reply to specific threads

**VI:** - slack-mcp - Cho phép Claude đăng tin nhắn hoặc trả lời các thread cụ thể

## Building Your Development Workflow
## Xây dựng quy trình phát triển của bạn

> **EN:**
> The real power comes from combining multiple MCP servers that match your specific development process. You might set up:

**VI:** Sức mạnh thực sự nằm ở việc kết hợp nhiều MCP server phù hợp với quy trình phát triển của riêng bạn. Chẳng hạn, bạn có thể thiết lập:

> **EN:**
> - A Sentry server to fetch production error details

**VI:** - Một Sentry server để lấy thông tin chi tiết về lỗi trên môi trường production

> **EN:**
> - A Jira server to read ticket requirements

**VI:** - Một Jira server để đọc yêu cầu trong các ticket

> **EN:**
> - A Slack server to notify your team when work is complete

**VI:** - Một Slack server để thông báo cho nhóm của bạn khi công việc hoàn tất

> **EN:**
> - Custom servers for your internal tools and APIs

**VI:** - Các server tùy chỉnh cho những công cụ và API nội bộ của bạn

> **EN:**
> This creates a development environment where Claude can seamlessly work with all the tools and services you already use, making it a much more powerful coding assistant tailored to your specific workflow.

**VI:** Điều này tạo ra một môi trường phát triển nơi Claude có thể phối hợp mượt mà với mọi công cụ và dịch vụ bạn đang sử dụng, biến Claude thành một trợ lý lập trình mạnh mẽ hơn nhiều, được tinh chỉnh riêng cho quy trình làm việc của bạn.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this video, I want to show you one of the most interesting aspects of Claude Code. Claude Code has an MCP client embedded inside of it. That means we can connect MCP servers to Claude Code and dramatically expand its functionality. To demonstrate this, we are going to connect Claude Code to the MCP server that we have been working on. We just authored a tool called Document Path to Markdown. We can now expose this tool to Claude Code, allowing it to read the contents of PDF and Word documents. So we are dynamically expanding the capabilities of Claude Code. Let me show you how to set this up. Back inside of my terminal, I'm going to end my running session with a Control-C. I'm then going to add in an MCP server to Claude Code by executing Claude, MCP, add, then we're going to put in the name for our MCP server. Now the name could be anything you want it to be. In our case, we are making a server related to documents, so I'm going to call our server documents.

**VI [00:00]:** Trong video này, mình muốn giới thiệu với bạn một trong những khía cạnh thú vị nhất của Claude Code. Claude Code được tích hợp sẵn một MCP client bên trong. Điều đó có nghĩa là chúng ta có thể kết nối các MCP server với Claude Code để mở rộng đáng kể chức năng của nó. Để minh họa, chúng ta sẽ kết nối Claude Code với MCP server mà ta vừa phát triển. Chúng ta vừa tạo xong một tool tên là Document Path to Markdown. Giờ ta có thể cung cấp tool này cho Claude Code, giúp nó đọc được nội dung của các tài liệu PDF và Word. Như vậy, ta đang mở rộng linh hoạt khả năng của Claude Code. Hãy để mình chỉ cho bạn cách thiết lập. Quay lại terminal, mình sẽ kết thúc phiên làm việc đang chạy bằng Control-C. Sau đó, mình sẽ thêm một MCP server vào Claude Code bằng cách chạy lệnh claude mcp add, rồi nhập tên cho MCP server của chúng ta. Tên này có thể đặt tùy ý. Trong trường hợp này, vì chúng ta đang làm một server liên quan đến tài liệu, nên mình sẽ đặt tên server là documents.

> **EN [00:56]:** And then finally, we're going to put in the command that we used to start up our server, which for us is uvrun main.py. So uvrun main.py. And that's it. I'm going to execute that, and I'll start Claude Code back up with Claude. And now we can make use of that tool that we just put together to really test it out inside of our test directory. There is a fixtures folder inside there are two demo files, so a Word doc and a PDF doc. Both contain just a tiny bit of documentation around MCP itself. So I'm now going to ask Claude to convert the contents of either one of those files into Markdown. And my expectation is that Claude will make use of that tool that we just authored a moment ago. And if we scroll up just a little bit here, sure enough it worked.

**VI [00:56]:** Và cuối cùng, chúng ta sẽ nhập câu lệnh dùng để khởi chạy server, trong trường hợp này là uv run main.py. Nhập uv run main.py vào. Vậy là xong. Mình sẽ chạy lệnh đó, rồi khởi động lại Claude Code bằng lệnh claude. Giờ chúng ta có thể dùng chính tool vừa tạo để kiểm thử thực tế trong thư mục test. Bên trong có một thư mục fixtures chứa hai file demo, gồm một file Word và một file PDF. Cả hai đều chỉ chứa một đoạn tài liệu ngắn về chính MCP. Bây giờ mình sẽ yêu cầu Claude chuyển đổi nội dung của một trong hai file đó sang Markdown. Kỳ vọng của mình là Claude sẽ sử dụng đúng tool mà chúng ta vừa viết lúc nãy. Và nếu cuộn lên một chút ở đây, quả nhiên nó đã hoạt động.

> **EN [01:41]:** So this actually is the contents of that file. This ability to consume MCP servers adds an incredible amount of flexibility to Claude Code, and really opens the door to some really interesting development opportunities. For example, you might decide to add in a series of MCP servers related to your particular development flow. For example, if you use Sentry for production monitoring, you can add a Sentry MCP server to allow Claude to fetch details about errors that are occurring in production. If you make use of JIRA, you can add in an MCP server that will allow Claude to view the contents of specific tickets. If you're a Slack user, you can add Slack to message you whenever Claude is completed working on some particular problem. These are just a small fraction of the possible enhancements that you can add into Claude Code. So it would definitely worth your time to think about how you can enhance your particular development workflow.

**VI [01:41]:** Đây chính xác là nội dung của file đó. Khả năng sử dụng các MCP server mang lại sự linh hoạt vượt bậc cho Claude Code, và thực sự mở ra nhiều hướng phát triển rất thú vị. Chẳng hạn, bạn có thể thêm một loạt MCP server gắn với quy trình phát triển cụ thể của mình. Ví dụ, nếu bạn dùng Sentry để giám sát môi trường production, bạn có thể thêm một Sentry MCP server để Claude lấy được thông tin chi tiết về các lỗi đang xảy ra trên production. Nếu bạn dùng Jira, bạn có thể thêm một MCP server cho phép Claude xem nội dung của các ticket cụ thể. Nếu bạn dùng Slack, bạn có thể tích hợp Slack để nhắn tin cho bạn bất cứ khi nào Claude xử lý xong một vấn đề nào đó. Đây chỉ là một phần nhỏ trong số những nâng cấp bạn có thể bổ sung cho Claude Code. Vì vậy, rất đáng để bạn dành thời gian suy nghĩ xem mình có thể tối ưu quy trình phát triển riêng của bạn như thế nào.
