# 3.1 — Connecting your tools
**Tiêu đề (VI):** Kết nối các công cụ của bạn
- **Khóa học:** Claude 101 · **Chương 3:** Expanding Claude's reach
- **Link bài học gốc:** https://academy.claude.com/courses/claude-101/connecting-your-tools
- **Bản tiếng Anh nguyên gốc:** [`01-connecting-your-tools.en.md`](./01-connecting-your-tools.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> Claude Cowork is now just Claude. What you learn here still works, just ask Claude

**Bản dịch ghi chú cập nhật (VI):** Claude Cowork giờ đây chỉ gọi là Claude. Những gì bạn học ở đây vẫn hoạt động bình thường — bạn chỉ cần yêu cầu Claude.

## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 16 minutes*

**VI:** *Thời lượng ước tính: 16 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau khi hoàn thành bài học này, bạn sẽ có thể:

> **EN:**
> - Explain what connectors are and why they matter for your work with Claude

**VI:** - Giải thích Connectors là gì và vì sao chúng quan trọng đối với công việc của bạn với Claude

> **EN:**
> - Navigate the connectors directory and set up your first connection

**VI:** - Điều hướng trong danh mục Connectors và thiết lập kết nối đầu tiên của bạn

> **EN:**
> - Use connected tools effectively in your conversations with Claude

**VI:** - Sử dụng hiệu quả các công cụ đã kết nối trong các cuộc trò chuyện với Claude

## What are connectors?
## Connectors là gì?

## Key takeaways
## Những điểm chính cần nhớ

> **EN:**
> - **Connectors transform Claude from an assistant into an informed collaborator** by giving Claude access to the same tools, data, and context that you use every day. Instead of starting every conversation from scratch, Claude can work directly with your actual information.

**VI:** - **Connectors biến Claude từ một trợ lý thành một cộng tác viên am hiểu công việc** bằng cách cấp cho Claude quyền truy cập vào chính những công cụ, dữ liệu và ngữ cảnh mà bạn sử dụng hằng ngày. Thay vì phải bắt đầu lại từ đầu ở mỗi cuộc trò chuyện, Claude có thể làm việc trực tiếp với thông tin thực tế của bạn.

> **EN:**
> - **Connectors allow Claude to read information and perform actions on your behalf.** Depending on the connector and permissions you grant, Claude can search your files, retrieve documents, analyze data, create new content, update records, and execute tasks across your connected applications—all from within your conversation.

**VI:** - **Connectors cho phép Claude đọc thông tin và thực hiện hành động thay cho bạn.** Tùy vào connector và các quyền bạn cấp, Claude có thể tìm kiếm tệp, truy xuất tài liệu, phân tích dữ liệu, tạo nội dung mới, cập nhật bản ghi và thực thi tác vụ trên các ứng dụng đã kết nối — tất cả ngay trong cuộc trò chuyện của bạn.

> **EN:**
> - **The Model Context Protocol (MCP) powers connectors.** Think of MCP like USB-C for AI—a universal standard that allows Claude to connect to many different applications through a single, consistent interface. This open standard means developers can build connectors for any tool, and those connectors work seamlessly with Claude.

**VI:** - **Model Context Protocol (MCP) là nền tảng vận hành của Connectors.** Hãy hình dung MCP giống như cổng USB-C dành cho AI — một tiêu chuẩn chung cho phép Claude kết nối với nhiều ứng dụng khác nhau thông qua một giao diện thống nhất duy nhất. Nhờ tiêu chuẩn mở này, nhà phát triển có thể xây dựng connector cho bất kỳ công cụ nào và chúng sẽ hoạt động trơn tru với Claude.

> **EN:**
> - **There are two types of connectors: web connectors and desktop extensions.** Web connectors link Claude to cloud services like Google Drive, Notion, Slack, and Asana. Desktop extensions run locally on your computer through the Claude Desktop app, giving Claude access to local files and native applications.

**VI:** - **Có hai loại connector: web connector (trên nền web) và desktop extension (tiện ích mở rộng trên máy tính).** Web connector liên kết Claude với các dịch vụ đám mây như Google Drive, Notion, Slack và Asana. Desktop extension chạy cục bộ trên máy tính của bạn thông qua ứng dụng Claude Desktop, giúp Claude truy cập vào các tệp cục bộ và ứng dụng gốc.

## Finding and connecting tools
## Tìm kiếm và kết nối công cụ

> **EN:**
> Below is a request Claude can already handle — everything it needs is in the words you typed. Nothing else is connected yet. **Turn on a source and watch the request grow:** each connection lets you ask for something that lives outside your message.

**VI:** Dưới đây là một yêu cầu mà Claude đã có thể xử lý sẵn — mọi thông tin cần thiết đều nằm trong những gì bạn đã nhập. Chưa có công cụ nào khác được kết nối. **Hãy bật một nguồn dữ liệu và quan sát yêu cầu mở rộng:** mỗi kết nối sẽ cho phép bạn yêu cầu thêm thông tin nằm ngoài tin nhắn của mình.

> **EN:**
> [Embedded: Connect a source, ask for more — interactive exercise](https://academy.claude.com/embed/courses/claude-101/ConnectorReachBuilder?lesson=connecting-your-tools&props=%7B%22title%22%3A%22Connect%20a%20source%2C%20ask%20for%20more%20%E2%80%94%20interactive%20exercise%22%7D)

**VI:** [Nội dung nhúng: Kết nối một nguồn, yêu cầu nhiều hơn — bài tập tương tác](https://academy.claude.com/embed/courses/claude-101/ConnectorReachBuilder?lesson=connecting-your-tools&props=%7B%22title%22%3A%22Connect%20a%20source%2C%20ask%20for%20more%20%E2%80%94%20interactive%20exercise%22%7D)

> **EN:**
> Anthropic maintains a directory of recommended connectors at claude.ai/directory. The directory is organized into two tabs:

**VI:** Anthropic duy trì một danh mục các connector được đề xuất tại claude.ai/directory. Danh mục này được chia thành hai tab:

> **EN:**
> - **Web:** Cloud services and applications (Gmail, Notion, Slack, Asana, Linear, Stripe, and many more)

**VI:** - **Web:** Các dịch vụ và ứng dụng đám mây (Gmail, Notion, Slack, Asana, Linear, Stripe và nhiều dịch vụ khác)

> **EN:**
> - **Desktop extensions:** Local tools that run on your computer through the Claude Desktop app

**VI:** - **Desktop extensions:** Các công cụ cục bộ chạy trên máy tính của bạn thông qua ứng dụng Claude Desktop

> **EN:**
> The directory lists connectors rather than individual applications, so one entry can cover several related tools. The Atlassian Rovo connector, for example, reaches both Jira and Confluence, so look for Atlassian rather than either app by name. If a tool you need doesn't have its own entry, you can add it as a custom connector instead.

**VI:** Danh mục này liệt kê theo connector chứ không theo từng ứng dụng riêng lẻ, vì vậy một mục có thể bao gồm nhiều công cụ liên quan. Chẳng hạn, connector Atlassian Rovo kết nối tới cả Jira và Confluence, nên bạn hãy tìm Atlassian thay vì tìm tên riêng của từng ứng dụng. Nếu công cụ bạn cần chưa có mục riêng, bạn có thể thêm nó dưới dạng custom connector (connector tùy chỉnh).

> **EN:**
> To browse available connectors, you can also click the **+** button in the lower left of the chat window, then select **Connectors**.

**VI:** Để duyệt các connector hiện có, bạn cũng có thể nhấp vào nút **+** ở góc dưới bên trái cửa sổ trò chuyện, sau đó chọn **Connectors**.

### Setting up a web connector
### Thiết lập web connector

> **EN:**
> Here's how to connect a cloud service:

**VI:** Dưới đây là cách kết nối một dịch vụ đám mây:

> **EN:**
> - **Find the connector:** Navigate to claude.ai/directory, or click **+** > **Connectors** in any chat

**VI:** - **Tìm connector:** Truy cập claude.ai/directory, hoặc nhấp **+** > **Connectors** trong bất kỳ cuộc trò chuyện nào

> **EN:**
> - **Click Connect:** Select the connector you want to add

**VI:** - **Nhấp Connect:** Chọn connector bạn muốn thêm

> **EN:**
> - **Authenticate:** You'll be redirected to the service's login page. Sign in with your existing credentials

**VI:** - **Xác thực:** Bạn sẽ được chuyển hướng đến trang đăng nhập của dịch vụ đó. Hãy đăng nhập bằng thông tin tài khoản hiện có của bạn

> **EN:**
> - **Grant permissions:** Review the specific permissions Claude is requesting, then authorize access

**VI:** - **Cấp quyền:** Xem xét các quyền cụ thể mà Claude đang yêu cầu, sau đó xác nhận cấp quyền truy cập

> **EN:**
> - **Test the connection:** Return to Claude and try a simple request, like "Can you access my [tool name]?"

**VI:** - **Kiểm tra kết nối:** Quay lại Claude và thử một yêu cầu đơn giản, chẳng hạn như "Bạn có thể truy cập vào [tên công cụ] của tôi không?"

> **EN:**
> Once connected, Claude can search, read, and in some cases take actions within that service—depending on the permissions you've granted.

**VI:** Sau khi kết nối, Claude có thể tìm kiếm, đọc và trong một số trường hợp thực hiện thao tác ngay trong dịch vụ đó — tùy thuộc vào các quyền bạn đã cấp.

### Desktop extensions
### Desktop extensions

> **EN:**
> Desktop extensions require the Claude Desktop app rather than the web interface. These extensions let Claude interact with local applications, your file system, and native features on macOS or Windows.

**VI:** Desktop extensions yêu cầu sử dụng ứng dụng Claude Desktop thay vì giao diện web. Các tiện ích mở rộng này cho phép Claude tương tác với ứng dụng cục bộ, hệ thống tệp và các tính năng gốc trên macOS hoặc Windows.

> **EN:**
> Some desktop extensions include:

**VI:** Một số desktop extension tiêu biểu bao gồm:

> **EN:**
> - Local file access for reading and organizing documents

**VI:** - Truy cập tệp cục bộ để đọc và sắp xếp tài liệu

> **EN:**
> - Browser control for automated web tasks

**VI:** - Điều khiển trình duyệt cho các tác vụ web tự động

> **EN:**
> - Native application integration (like Figma for design work)

**VI:** - Tích hợp ứng dụng gốc (như Figma cho công việc thiết kế)

> **EN:**
> To install a desktop extension:

**VI:** Để cài đặt một desktop extension:

> **EN:**
> - Download and install the [Claude Desktop app](https://claude.ai/download)

**VI:** - Tải xuống và cài đặt [ứng dụng Claude Desktop](https://claude.ai/download)

> **EN:**
> - Open the app and navigate to Settings > Extensions

**VI:** - Mở ứng dụng và đi tới Settings > Extensions

> **EN:**
> - Browse available extensions and click Install

**VI:** - Duyệt các tiện ích mở rộng hiện có và nhấp Install

> **EN:**
> - Follow any additional setup steps specific to that extension

**VI:** - Làm theo bất kỳ bước thiết lập bổ sung nào dành riêng cho tiện ích mở rộng đó

## Using connectors in your work
## Sử dụng Connectors trong công việc

> **EN:**
> Once you've connected your tools, Claude considers them when responding to your requests. Here are some practical ways to use connected tools:

**VI:** Sau khi bạn đã kết nối các công cụ của mình, Claude sẽ cân nhắc sử dụng chúng khi phản hồi yêu cầu của bạn. Dưới đây là một số cách thực tế để dùng các công cụ đã kết nối:

> **EN:**
> **Project management (Asana, Linear, Jira)**

**VI:** **Quản lý dự án (Asana, Linear, Jira)**

> **EN:**
> - “What are my highest priority tasks due this week?”[Open in Claude](https://claude.ai/new?q=What%20are%20my%20highest%20priority%20tasks%20due%20this%20week%3F)

**VI:** - “Những công việc ưu tiên cao nhất của tôi đến hạn trong tuần này là gì?”[Mở trong Claude](https://claude.ai/new?q=What%20are%20my%20highest%20priority%20tasks%20due%20this%20week%3F)

> **EN:**
> - “Create a new task for reviewing the Q4 budget proposal”[Open in Claude](https://claude.ai/new?q=Create%20a%20new%20task%20for%20reviewing%20the%20Q4%20budget%20proposal)

**VI:** - “Tạo một tác vụ mới để xem xét đề xuất ngân sách Q4”[Mở trong Claude](https://claude.ai/new?q=Create%20a%20new%20task%20for%20reviewing%20the%20Q4%20budget%20proposal)

> **EN:**
> - “Summarize the status of our product launch project”[Open in Claude](https://claude.ai/new?q=Summarize%20the%20status%20of%20our%20product%20launch%20project)

**VI:** - “Tóm tắt trạng thái dự án ra mắt sản phẩm của chúng ta”[Mở trong Claude](https://claude.ai/new?q=Summarize%20the%20status%20of%20our%20product%20launch%20project)

> **EN:**
> **Communication (Slack, Gmail)**

**VI:** **Giao tiếp (Slack, Gmail)**

> **EN:**
> - “Find the email thread where we discussed the vendor contract”[Open in Claude](https://claude.ai/new?q=Find%20the%20email%20thread%20where%20we%20discussed%20the%20vendor%20contract)

**VI:** - “Tìm chuỗi email mà chúng ta đã thảo luận về hợp đồng với nhà cung cấp”[Mở trong Claude](https://claude.ai/new?q=Find%20the%20email%20thread%20where%20we%20discussed%20the%20vendor%20contract)

> **EN:**
> - “Draft a reply to the latest message in the #marketing channel”[Open in Claude](https://claude.ai/new?q=Draft%20a%20reply%20to%20the%20latest%20message%20in%20the%20%23marketing%20channel)

**VI:** - “Soạn bản nháp phản hồi cho tin nhắn mới nhất trong kênh #marketing”[Mở trong Claude](https://claude.ai/new?q=Draft%20a%20reply%20to%20the%20latest%20message%20in%20the%20%23marketing%20channel)

> **EN:**
> - “What did the team decide about the timeline in yesterday's discussion?”[Open in Claude](https://claude.ai/new?q=What%20did%20the%20team%20decide%20about%20the%20timeline%20in%20yesterday%27s%20discussion%3F)

**VI:** - “Nhóm đã quyết định thế nào về mốc thời gian trong cuộc thảo luận hôm qua?”[Mở trong Claude](https://claude.ai/new?q=What%20did%20the%20team%20decide%20about%20the%20timeline%20in%20yesterday%27s%20discussion%3F)

> **EN:**
> **Documentation (Notion, Google Drive, Confluence)**

**VI:** **Tài liệu (Notion, Google Drive, Confluence)**

> **EN:**
> - “Search our documentation for our brand voice guidelines”[Open in Claude](https://claude.ai/new?q=Search%20our%20documentation%20for%20our%20brand%20voice%20guidelines)

**VI:** - “Tìm trong tài liệu của chúng ta hướng dẫn về giọng văn thương hiệu”[Mở trong Claude](https://claude.ai/new?q=Search%20our%20documentation%20for%20our%20brand%20voice%20guidelines)

> **EN:**
> - “Summarize the meeting notes from last week's product review”[Open in Claude](https://claude.ai/new?q=Summarize%20the%20meeting%20notes%20from%20last%20week%27s%20product%20review)

**VI:** - “Tóm tắt ghi chú cuộc họp từ buổi đánh giá sản phẩm tuần trước”[Mở trong Claude](https://claude.ai/new?q=Summarize%20the%20meeting%20notes%20from%20last%20week%27s%20product%20review)

> **EN:**
> - “What does our style guide say about using contractions?”[Open in Claude](https://claude.ai/new?q=What%20does%20our%20style%20guide%20say%20about%20using%20contractions%3F)

**VI:** - “Tài liệu hướng dẫn phong cách (style guide) của chúng ta quy định thế nào về việc dùng dạng viết rút gọn (contractions)?”[Mở trong Claude](https://claude.ai/new?q=What%20does%20our%20style%20guide%20say%20about%20using%20contractions%3F)

> **EN:**
> **Business tools (Stripe, PayPal, HubSpot)**

**VI:** **Công cụ kinh doanh (Stripe, PayPal, HubSpot)**

> **EN:**
> - “Show me revenue trends for the past quarter”[Open in Claude](https://claude.ai/new?q=Show%20me%20revenue%20trends%20for%20the%20past%20quarter)

**VI:** - “Hiển thị cho tôi xu hướng doanh thu trong quý vừa qua”[Mở trong Claude](https://claude.ai/new?q=Show%20me%20revenue%20trends%20for%20the%20past%20quarter)

> **EN:**
> - “What's the status of the Acme Corp opportunity?”[Open in Claude](https://claude.ai/new?q=What%27s%20the%20status%20of%20the%20Acme%20Corp%20opportunity%3F)

**VI:** - “Trạng thái của cơ hội bán hàng với Acme Corp hiện ra sao?”[Mở trong Claude](https://claude.ai/new?q=What%27s%20the%20status%20of%20the%20Acme%20Corp%20opportunity%3F)

> **EN:**
> - “List recent transactions over $1,000”[Open in Claude](https://claude.ai/new?q=List%20recent%20transactions%20over%20%241%2C000)

**VI:** - “Liệt kê các giao dịch gần đây trên $1,000”[Mở trong Claude](https://claude.ai/new?q=List%20recent%20transactions%20over%20%241%2C000)

## Security and permissions
## Bảo mật và quyền truy cập

> **EN:**
> When you connect Claude to external services, you're granting it access to read—and sometimes modify—data within those services. Here are some important considerations:

**VI:** Khi kết nối Claude với các dịch vụ bên ngoài, bạn đang cấp cho Claude quyền đọc — và đôi khi là chỉnh sửa — dữ liệu trong các dịch vụ đó. Dưới đây là một số điểm quan trọng cần lưu ý:

> **EN:**
> - **Scoped access:** Permissions are specific to what the connector needs and you can toggle individual permissions on and off within each application's menu.

**VI:** - **Quyền truy cập theo phạm vi:** Các quyền được giới hạn đúng theo những gì connector cần, và bạn có thể bật hoặc tắt từng quyền riêng lẻ trong menu của mỗi ứng dụng.

> **EN:**
> - **Claude sees what you see:** Claude can only access data *you* have access to. Connecting your work email doesn't give Claude access to your CEO's inbox—only your own.

**VI:** - **Claude chỉ thấy những gì bạn thấy:** Claude chỉ có thể truy cập vào dữ liệu mà *bạn* có quyền truy cập. Việc kết nối email công việc của bạn không giúp Claude truy cập được vào hộp thư của CEO — mà chỉ vào hộp thư của riêng bạn.

> **EN:**
> - **Revocable at any time:** You can disconnect a service through Claude's settings or through the third-party service's security settings. Just as with Skills, you can also find or build custom connectors. Exercise the same caution — only install connectors from trusted sources.

**VI:** - **Có thể thu hồi bất cứ lúc nào:** Bạn có thể ngắt kết nối một dịch vụ thông qua phần cài đặt của Claude hoặc trong phần cài đặt bảo mật của dịch vụ bên thứ ba. Tương tự như với Skills, bạn cũng có thể tìm hoặc tự xây dựng các custom connector. Hãy giữ mức độ thận trọng tương tự — chỉ cài đặt các connector từ những nguồn đáng tin cậy.

## Lesson reflection
## Suy ngẫm sau bài học

> **EN:**
> Before moving on, consider:

**VI:** Trước khi chuyển sang phần tiếp theo, hãy cân nhắc:

> **EN:**
> - Which of your daily work tools would be most valuable to connect to Claude?

**VI:** - Trong số các công cụ bạn dùng hằng ngày, công cụ nào sẽ mang lại nhiều giá trị nhất khi kết nối với Claude?

> **EN:**
> - What tasks currently require you to copy and paste information that connectors could handle automatically?

**VI:** - Những tác vụ nào hiện đang buộc bạn phải sao chép và dán thông tin thủ công mà Connectors có thể tự động xử lý?

> **EN:**
> - Are there workflows where combining data from multiple connected sources would save you significant time?

**VI:** - Có quy trình làm việc nào mà việc kết hợp dữ liệu từ nhiều nguồn đã kết nối sẽ giúp bạn tiết kiệm đáng kể thời gian không?

## What's next
## Tiếp theo

> **EN:**
> In the next lesson, you'll learn about Enterprise Search—a specialized feature for Claude for Work users that connects Claude to your organization's knowledge sources with custom prompts optimized for your company's context.

**VI:** Trong bài học tiếp theo, bạn sẽ tìm hiểu về Enterprise Search — một tính năng chuyên biệt dành cho người dùng Claude for Work, giúp kết nối Claude với các nguồn tri thức của tổ chức cùng các prompt tùy chỉnh được tối ưu hóa cho ngữ cảnh công ty bạn.

> **EN:**
> For more information on connectors and the Model Context Protocol, visit the [Anthropic Help Center](https://support.claude.com/en/articles/11176164-pre-built-web-connectors-using-remote-mcp) or explore the connector directory at claude.ai/directory.

**VI:** Để biết thêm thông tin về Connectors và Model Context Protocol, hãy truy cập [Trung tâm Trợ giúp Anthropic](https://support.claude.com/en/articles/11176164-pre-built-web-connectors-using-remote-mcp) hoặc khám phá danh mục connector tại claude.ai/directory.
