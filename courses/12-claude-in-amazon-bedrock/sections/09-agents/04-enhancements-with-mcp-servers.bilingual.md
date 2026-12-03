# 9.4 — Enhancements with MCP servers
**Tiêu đề (VI):** Mở rộng khả năng với MCP server
- **Khóa học:** Claude with Amazon Bedrock · **Chương 9:** Agents
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276806
- **Bản tiếng Anh nguyên gốc:** [`04-enhancements-with-mcp-servers.en.md`](./04-enhancements-with-mcp-servers.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Claude Code has an MCP client built right into it, which means you can connect MCP servers to dramatically expand its functionality. This opens up some really powerful possibilities for customizing your development workflow.

**VI:** Claude Code được tích hợp sẵn một MCP client bên trong, nghĩa là bạn có thể kết nối các MCP server để mở rộng mạnh mẽ chức năng của nó. Điều này mang lại nhiều khả năng tùy biến rất hiệu quả cho quy trình phát triển của bạn.

## How MCP Integration Works
## Cách thức tích hợp MCP hoạt động

> **EN:**
> The Model Context Protocol allows Claude Code to connect to external services through MCP servers. Each server can provide tools, prompts, and resources that extend what Claude can do.

**VI:** Model Context Protocol cho phép Claude Code kết nối với các dịch vụ bên ngoài thông qua MCP server. Mỗi server có thể cung cấp các tool, prompt và resource để mở rộng khả năng của Claude.

> **EN:**
> In this example, we'll connect Claude Code to a custom MCP server that provides a document conversion tool. This will let Claude read and convert PDF and Word documents to markdown format.

**VI:** Trong ví dụ này, chúng ta sẽ kết nối Claude Code với một MCP server tùy chỉnh cung cấp tool chuyển đổi tài liệu. Nhờ đó, Claude có thể đọc và chuyển đổi tài liệu PDF và Word sang định dạng markdown.

## Adding an MCP Server to Claude Code
## Thêm MCP Server vào Claude Code

> **EN:**
> Setting up an MCP server is straightforward. First, stop any running Claude Code session, then use the MCP add command:

**VI:** Việc thiết lập một MCP server rất đơn giản. Trước tiên, hãy dừng phiên Claude Code đang chạy, sau đó sử dụng lệnh MCP add:

```
claude mcp add documents uv run main.py
```

> **EN:**
> This command takes two arguments:

**VI:** Lệnh này nhận hai tham số:

> **EN:**
> - The server name (can be anything you want - "documents" in this case)

**VI:** - Tên server (bạn có thể đặt tùy ý — trong trường hợp này là "documents")

> **EN:**
> - The command to start your MCP server

**VI:** - Lệnh để khởi chạy MCP server của bạn

> **EN:**
> After adding the server, restart Claude Code and it will automatically connect to your MCP server.

**VI:** Sau khi thêm server, hãy khởi động lại Claude Code và nó sẽ tự động kết nối với MCP server của bạn.

## Testing the Integration
## Kiểm thử tích hợp

> **EN:**
> Once connected, Claude can use the tools provided by your MCP server. In our example, we can ask Claude to convert document files to markdown format, and it will automatically use the document conversion tool we created.

**VI:** Sau khi kết nối, Claude có thể sử dụng các tool do MCP server của bạn cung cấp. Trong ví dụ này, bạn có thể yêu cầu Claude chuyển đổi các tệp tài liệu sang định dạng markdown, và Claude sẽ tự động sử dụng tool chuyển đổi tài liệu mà chúng ta đã tạo.

> **EN:**
> The tool successfully converts the document content, showing how MCP servers can add entirely new capabilities to Claude Code.

**VI:** Tool đã chuyển đổi thành công nội dung tài liệu, cho thấy cách MCP server có thể bổ sung những khả năng hoàn toàn mới cho Claude Code.

## Popular MCP Servers for Development
## Các MCP Server phổ biến cho phát triển phần mềm

> **EN:**
> There are many existing MCP servers that can enhance your development workflow:

**VI:** Hiện có rất nhiều MCP server có sẵn giúp nâng cao quy trình phát triển của bạn:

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

## Building Your Custom Workflow
## Xây dựng quy trình làm việc tùy chỉnh của bạn

> **EN:**
> The real power comes from combining multiple MCP servers that match your specific development needs. For example, you might set up:

**VI:** Sức mạnh thực sự nằm ở việc kết hợp nhiều MCP server phù hợp với nhu cầu phát triển cụ thể của bạn. Ví dụ, bạn có thể thiết lập:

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
> - Custom servers for your specific tools and processes

**VI:** - Các server tùy chỉnh cho công cụ và quy trình riêng của bạn

> **EN:**
> This flexibility makes Claude Code incredibly adaptable to different development environments and workflows. Take some time to think about which external services and tools you use regularly - there's likely an MCP server that can integrate them with Claude Code.

**VI:** Sự linh hoạt này giúp Claude Code thích ứng cực kỳ tốt với nhiều môi trường và quy trình phát triển khác nhau. Hãy dành chút thời gian cân nhắc xem bạn thường xuyên sử dụng những dịch vụ và công cụ bên ngoài nào — rất có thể đã có sẵn một MCP server giúp tích hợp chúng với Claude Code.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this video, I want to show you one of the most interesting aspects of Claude Code. Claude Code has an MCP client embedded inside of it. That means we can connect MCP servers to Claude Code and dramatically expand its functionality. To demonstrate this, we are going to connect Claude Code to the MCP server that we have been working on. We just authored a tool called Document Path to Markdown. We can now expose this tool to Claude Code, allowing it to read the contents of PDF and Word documents. So we are dynamically expanding the capabilities of Claude Code. Let me show you how to set this up. Back inside of my terminal, I'm going to end my running session with a control C. I'm then going to add in an MCP server to Claude Code by executing Claude, MCP, add. Then we're going to put in the name for our MCP server. Now the name can be anything you want it to be. In our case, we are making a server related to documents. So I'm going to call our server documents. And then finally, we're going to put in the command that we use to start up our server, which for us is uv run main.py. So uv run main.py. And that's it. I'm going to execute that,

**VI [00:00]:** Trong video này, tôi muốn giới thiệu với bạn một trong những điểm thú vị nhất của Claude Code. Claude Code được tích hợp sẵn một MCP client bên trong. Điều đó có nghĩa là chúng ta có thể kết nối các MCP server vào Claude Code để mở rộng đáng kể chức năng của nó. Để minh họa, chúng ta sẽ kết nối Claude Code với MCP server mà chúng ta đang phát triển. Chúng ta vừa tạo một tool có tên Document Path to Markdown. Giờ đây chúng ta có thể cung cấp tool này cho Claude Code, cho phép nó đọc nội dung của các tài liệu PDF và Word. Như vậy, chúng ta đang mở rộng linh hoạt khả năng của Claude Code. Hãy để tôi chỉ bạn cách thiết lập. Quay lại terminal, tôi sẽ kết thúc phiên đang chạy bằng tổ hợp phím Control C. Tiếp theo, tôi sẽ thêm một MCP server vào Claude Code bằng cách chạy lệnh claude mcp add. Sau đó, chúng ta nhập tên cho MCP server của mình. Bạn có thể đặt bất kỳ tên nào bạn muốn. Trong trường hợp này, chúng ta đang tạo một server liên quan đến tài liệu, nên tôi sẽ gọi server của mình là documents. Và cuối cùng, chúng ta nhập lệnh dùng để khởi chạy server, ở đây là uv run main.py. Vậy là uv run main.py. Chỉ vậy thôi. Tôi sẽ chạy lệnh đó,

> **EN [01:07]:** and I'll start Claude Code back up with Claude. And now we can make use of that tool that we just put together. To really test it out inside of our test directory, there's a fixtures folder, inside there are two demo files, so a Word doc and a PDF doc. Both contain just a tiny bit of documentation around MCP itself. So I'm now going to ask Claude to convert the contents of either one of those files into Markdown. And my expectation is that Claude will make use of that tool that we just authored a moment ago. And if we scroll up just a little bit here, sure enough, it worked. So this actually is the contents of that file. This ability to consume MCP servers adds an incredible amount of flexibility to Claude Code, and really opens the door to some really interesting development opportunities. For example, you might decide to add in a series of MCP servers related to your particular development flow. For example, if you use Sentry for production monitoring, you can add a Sentry MCP server to allow Claude to fetch details about errors that are occurring in production. If you make use of Jira, you can add in an MCP server that will allow Claude to

**VI [01:07]:** và tôi sẽ khởi động lại Claude Code bằng lệnh claude. Giờ thì chúng ta có thể sử dụng tool vừa tạo đó rồi. Để kiểm thử kỹ hơn, bên trong thư mục test của chúng ta có một thư mục fixtures chứa hai tệp minh họa, gồm một tài liệu Word và một tài liệu PDF. Cả hai đều chỉ chứa một đoạn tài liệu ngắn về chính MCP. Bây giờ, tôi sẽ yêu cầu Claude chuyển đổi nội dung của một trong hai tệp đó sang định dạng Markdown. Kỳ vọng của tôi là Claude sẽ sử dụng chính tool mà chúng ta vừa viết lúc nãy. Và nếu cuộn lên một chút ở đây, quả nhiên nó đã hoạt động. Đây chính xác là nội dung của tệp đó. Khả năng sử dụng các MCP server mang lại sự linh hoạt đáng kinh ngạc cho Claude Code, đồng thời mở ra nhiều cơ hội phát triển rất thú vị. Chẳng hạn, bạn có thể thêm hàng loạt MCP server gắn liền với quy trình phát triển riêng của mình. Ví dụ, nếu bạn dùng Sentry để giám sát môi trường production, bạn có thể thêm Sentry MCP server để cho phép Claude lấy thông tin chi tiết về các lỗi đang xảy ra trên production. Nếu bạn sử dụng Jira, bạn có thể thêm một MCP server để cho phép Claude

> **EN [02:11]:** view the contents of specific tickets. If you're a Slack user, you can add Slack to message you whenever Claude is completed working on some particular problem. These are just a small fraction of the possible enhancements that you can add into Claude Code. So it would definitely be worth your time to think about how you can enhance your particular development workflow.

**VI [02:11]:** xem nội dung của các ticket cụ thể. Nếu bạn dùng Slack, bạn có thể thêm Slack để gửi tin nhắn cho bạn mỗi khi Claude xử lý xong một vấn đề nào đó. Đây mới chỉ là một phần nhỏ trong số những cải tiến bạn có thể bổ sung cho Claude Code. Vì vậy, sẽ rất đáng để bạn dành thời gian suy nghĩ xem mình có thể nâng cao quy trình phát triển của riêng bạn như thế nào.
