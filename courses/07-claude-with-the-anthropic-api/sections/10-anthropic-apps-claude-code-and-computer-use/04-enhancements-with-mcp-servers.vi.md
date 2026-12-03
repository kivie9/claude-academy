# 10.4 — Mở rộng khả năng với MCP server

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 10:** Ứng dụng của Anthropic - Claude Code và computer use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287792
- **Bản tiếng Anh gốc:** [`04-enhancements-with-mcp-servers.en.md`](./04-enhancements-with-mcp-servers.en.md)

---

Claude Code được tích hợp sẵn một MCP client, nghĩa là bạn có thể kết nối các MCP server để mở rộng đáng kể những gì Claude có thể làm. Điều này mở ra nhiều khả năng mạnh mẽ giúp tùy biến quy trình phát triển của bạn.

## Cách MCP mở rộng Claude

Model Context Protocol (MCP) cho phép Claude Code kết nối với các dịch vụ và công cụ bên ngoài thông qua MCP server. Thay vì bị giới hạn ở các tính năng tích hợp sẵn của Claude, bạn có thể bổ sung chức năng tùy chỉnh bằng cách kết nối với những server cung cấp công cụ, tài nguyên hoặc tích hợp cụ thể.

Mỗi MCP server có thể cung cấp nhiều loại chức năng khác nhau cho Claude thông qua ba thành phần chính: Tools (để thực hiện hành động), Prompts (để cung cấp mẫu prompt) và Resources (để truy cập dữ liệu).

## Thiết lập MCP server

Việc thêm một MCP server vào Claude Code rất đơn giản. Bạn chỉ cần dùng dòng lệnh để đăng ký server:

```
claude mcp add [server-name] [command-to-start-server]
```

Ví dụ, nếu bạn có một server xử lý tài liệu được khởi chạy bằng `uv run main.py`, bạn sẽ chạy:

```
claude mcp add documents uv run main.py
```

Sau khi đăng ký xong, Claude Code sẽ tự động kết nối với server của bạn mỗi khi khởi động.

## Ví dụ: Xử lý tài liệu

Một ví dụ thực tế là tạo một tool cho phép Claude đọc tài liệu PDF và Word. Bằng cách xây dựng một MCP server có tool "document_path_to_markdown", bạn có thể yêu cầu Claude chuyển đổi nội dung tài liệu sang định dạng Markdown.

Khi bạn yêu cầu Claude "Chuyển đổi file tests/fixtures/mcp_docs.docx sang markdown", Claude sẽ tự động dùng tool tùy chỉnh của bạn để đọc tài liệu và trả về nội dung đã chuyển đổi.

## Các tích hợp MCP phổ biến

Hệ sinh thái MCP có sẵn các server cho nhiều công cụ và dịch vụ phát triển phổ biến:

- sentry-mcp - Tự động phát hiện và sửa các lỗi được ghi nhận trong Sentry

- playwright-mcp - Cung cấp cho Claude khả năng tự động hóa trình duyệt để kiểm thử và xử lý sự cố

- figma-context-mcp - Cho phép Claude truy cập các thiết kế trên Figma

- mcp-atlassian - Cho phép Claude truy cập Confluence và Jira

- firecrawl-mcp-server - Bổ sung khả năng thu thập dữ liệu web (web scraping) cho Claude

- slack-mcp - Cho phép Claude đăng tin nhắn hoặc trả lời các thread cụ thể

## Xây dựng quy trình phát triển của bạn

Sức mạnh thực sự nằm ở việc kết hợp nhiều MCP server phù hợp với quy trình phát triển của riêng bạn. Chẳng hạn, bạn có thể thiết lập:

- Một Sentry server để lấy thông tin chi tiết về lỗi trên môi trường production

- Một Jira server để đọc yêu cầu trong các ticket

- Một Slack server để thông báo cho nhóm của bạn khi công việc hoàn tất

- Các server tùy chỉnh cho những công cụ và API nội bộ của bạn

Điều này tạo ra một môi trường phát triển nơi Claude có thể phối hợp mượt mà với mọi công cụ và dịch vụ bạn đang sử dụng, biến Claude thành một trợ lý lập trình mạnh mẽ hơn nhiều, được tinh chỉnh riêng cho quy trình làm việc của bạn.

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong video này, mình muốn giới thiệu với bạn một trong những khía cạnh thú vị nhất của Claude Code. Claude Code được tích hợp sẵn một MCP client bên trong. Điều đó có nghĩa là chúng ta có thể kết nối các MCP server với Claude Code để mở rộng đáng kể chức năng của nó. Để minh họa, chúng ta sẽ kết nối Claude Code với MCP server mà ta vừa phát triển. Chúng ta vừa tạo xong một tool tên là Document Path to Markdown. Giờ ta có thể cung cấp tool này cho Claude Code, giúp nó đọc được nội dung của các tài liệu PDF và Word. Như vậy, ta đang mở rộng linh hoạt khả năng của Claude Code. Hãy để mình chỉ cho bạn cách thiết lập. Quay lại terminal, mình sẽ kết thúc phiên làm việc đang chạy bằng Control-C. Sau đó, mình sẽ thêm một MCP server vào Claude Code bằng cách chạy lệnh claude mcp add, rồi nhập tên cho MCP server của chúng ta. Tên này có thể đặt tùy ý. Trong trường hợp này, vì chúng ta đang làm một server liên quan đến tài liệu, nên mình sẽ đặt tên server là documents.

**[00:56]** Và cuối cùng, chúng ta sẽ nhập câu lệnh dùng để khởi chạy server, trong trường hợp này là uv run main.py. Nhập uv run main.py vào. Vậy là xong. Mình sẽ chạy lệnh đó, rồi khởi động lại Claude Code bằng lệnh claude. Giờ chúng ta có thể dùng chính tool vừa tạo để kiểm thử thực tế trong thư mục test. Bên trong có một thư mục fixtures chứa hai file demo, gồm một file Word và một file PDF. Cả hai đều chỉ chứa một đoạn tài liệu ngắn về chính MCP. Bây giờ mình sẽ yêu cầu Claude chuyển đổi nội dung của một trong hai file đó sang Markdown. Kỳ vọng của mình là Claude sẽ sử dụng đúng tool mà chúng ta vừa viết lúc nãy. Và nếu cuộn lên một chút ở đây, quả nhiên nó đã hoạt động.

**[01:41]** Đây chính xác là nội dung của file đó. Khả năng sử dụng các MCP server mang lại sự linh hoạt vượt bậc cho Claude Code, và thực sự mở ra nhiều hướng phát triển rất thú vị. Chẳng hạn, bạn có thể thêm một loạt MCP server gắn với quy trình phát triển cụ thể của mình. Ví dụ, nếu bạn dùng Sentry để giám sát môi trường production, bạn có thể thêm một Sentry MCP server để Claude lấy được thông tin chi tiết về các lỗi đang xảy ra trên production. Nếu bạn dùng Jira, bạn có thể thêm một MCP server cho phép Claude xem nội dung của các ticket cụ thể. Nếu bạn dùng Slack, bạn có thể tích hợp Slack để nhắn tin cho bạn bất cứ khi nào Claude xử lý xong một vấn đề nào đó. Đây chỉ là một phần nhỏ trong số những nâng cấp bạn có thể bổ sung cho Claude Code. Vì vậy, rất đáng để bạn dành thời gian suy nghĩ xem mình có thể tối ưu quy trình phát triển riêng của bạn như thế nào.
