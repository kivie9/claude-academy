# 9.4 — Mở rộng khả năng với MCP server

- **Khóa học:** Claude với Amazon Bedrock · **Chương 9:** Agent
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276806
- **Bản tiếng Anh gốc:** [`04-enhancements-with-mcp-servers.en.md`](./04-enhancements-with-mcp-servers.en.md)

---

Claude Code được tích hợp sẵn một MCP client bên trong, nghĩa là bạn có thể kết nối các MCP server để mở rộng mạnh mẽ chức năng của nó. Điều này mang lại nhiều khả năng tùy biến rất hiệu quả cho quy trình phát triển của bạn.

## Cách thức tích hợp MCP hoạt động

Model Context Protocol cho phép Claude Code kết nối với các dịch vụ bên ngoài thông qua MCP server. Mỗi server có thể cung cấp các tool, prompt và resource để mở rộng khả năng của Claude.

Trong ví dụ này, chúng ta sẽ kết nối Claude Code với một MCP server tùy chỉnh cung cấp tool chuyển đổi tài liệu. Nhờ đó, Claude có thể đọc và chuyển đổi tài liệu PDF và Word sang định dạng markdown.

## Thêm MCP Server vào Claude Code

Việc thiết lập một MCP server rất đơn giản. Trước tiên, hãy dừng phiên Claude Code đang chạy, sau đó sử dụng lệnh MCP add:

```
claude mcp add documents uv run main.py
```

Lệnh này nhận hai tham số:

- Tên server (bạn có thể đặt tùy ý — trong trường hợp này là "documents")

- Lệnh để khởi chạy MCP server của bạn

Sau khi thêm server, hãy khởi động lại Claude Code và nó sẽ tự động kết nối với MCP server của bạn.

## Kiểm thử tích hợp

Sau khi kết nối, Claude có thể sử dụng các tool do MCP server của bạn cung cấp. Trong ví dụ này, bạn có thể yêu cầu Claude chuyển đổi các tệp tài liệu sang định dạng markdown, và Claude sẽ tự động sử dụng tool chuyển đổi tài liệu mà chúng ta đã tạo.

Tool đã chuyển đổi thành công nội dung tài liệu, cho thấy cách MCP server có thể bổ sung những khả năng hoàn toàn mới cho Claude Code.

## Các MCP Server phổ biến cho phát triển phần mềm

Hiện có rất nhiều MCP server có sẵn giúp nâng cao quy trình phát triển của bạn:

- sentry-mcp - Tự động phát hiện và sửa các lỗi được ghi nhận trong Sentry

- playwright-mcp - Cung cấp cho Claude khả năng tự động hóa trình duyệt để kiểm thử và xử lý sự cố

- figma-context-mcp - Cho phép Claude truy cập các thiết kế trên Figma

- mcp-atlassian - Cho phép Claude truy cập Confluence và Jira

- firecrawl-mcp-server - Bổ sung khả năng thu thập dữ liệu web (web scraping) cho Claude

- slack-mcp - Cho phép Claude đăng tin nhắn hoặc trả lời các thread cụ thể

## Xây dựng quy trình làm việc tùy chỉnh của bạn

Sức mạnh thực sự nằm ở việc kết hợp nhiều MCP server phù hợp với nhu cầu phát triển cụ thể của bạn. Ví dụ, bạn có thể thiết lập:

- Một Sentry server để lấy thông tin chi tiết về lỗi trên môi trường production

- Một Jira server để đọc yêu cầu trong các ticket

- Một Slack server để thông báo cho nhóm của bạn khi công việc hoàn tất

- Các server tùy chỉnh cho công cụ và quy trình riêng của bạn

Sự linh hoạt này giúp Claude Code thích ứng cực kỳ tốt với nhiều môi trường và quy trình phát triển khác nhau. Hãy dành chút thời gian cân nhắc xem bạn thường xuyên sử dụng những dịch vụ và công cụ bên ngoài nào — rất có thể đã có sẵn một MCP server giúp tích hợp chúng với Claude Code.

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong video này, tôi muốn giới thiệu với bạn một trong những điểm thú vị nhất của Claude Code. Claude Code được tích hợp sẵn một MCP client bên trong. Điều đó có nghĩa là chúng ta có thể kết nối các MCP server vào Claude Code để mở rộng đáng kể chức năng của nó. Để minh họa, chúng ta sẽ kết nối Claude Code với MCP server mà chúng ta đang phát triển. Chúng ta vừa tạo một tool có tên Document Path to Markdown. Giờ đây chúng ta có thể cung cấp tool này cho Claude Code, cho phép nó đọc nội dung của các tài liệu PDF và Word. Như vậy, chúng ta đang mở rộng linh hoạt khả năng của Claude Code. Hãy để tôi chỉ bạn cách thiết lập. Quay lại terminal, tôi sẽ kết thúc phiên đang chạy bằng tổ hợp phím Control C. Tiếp theo, tôi sẽ thêm một MCP server vào Claude Code bằng cách chạy lệnh claude mcp add. Sau đó, chúng ta nhập tên cho MCP server của mình. Bạn có thể đặt bất kỳ tên nào bạn muốn. Trong trường hợp này, chúng ta đang tạo một server liên quan đến tài liệu, nên tôi sẽ gọi server của mình là documents. Và cuối cùng, chúng ta nhập lệnh dùng để khởi chạy server, ở đây là uv run main.py. Vậy là uv run main.py. Chỉ vậy thôi. Tôi sẽ chạy lệnh đó,

**[01:07]** và tôi sẽ khởi động lại Claude Code bằng lệnh claude. Giờ thì chúng ta có thể sử dụng tool vừa tạo đó rồi. Để kiểm thử kỹ hơn, bên trong thư mục test của chúng ta có một thư mục fixtures chứa hai tệp minh họa, gồm một tài liệu Word và một tài liệu PDF. Cả hai đều chỉ chứa một đoạn tài liệu ngắn về chính MCP. Bây giờ, tôi sẽ yêu cầu Claude chuyển đổi nội dung của một trong hai tệp đó sang định dạng Markdown. Kỳ vọng của tôi là Claude sẽ sử dụng chính tool mà chúng ta vừa viết lúc nãy. Và nếu cuộn lên một chút ở đây, quả nhiên nó đã hoạt động. Đây chính xác là nội dung của tệp đó. Khả năng sử dụng các MCP server mang lại sự linh hoạt đáng kinh ngạc cho Claude Code, đồng thời mở ra nhiều cơ hội phát triển rất thú vị. Chẳng hạn, bạn có thể thêm hàng loạt MCP server gắn liền với quy trình phát triển riêng của mình. Ví dụ, nếu bạn dùng Sentry để giám sát môi trường production, bạn có thể thêm Sentry MCP server để cho phép Claude lấy thông tin chi tiết về các lỗi đang xảy ra trên production. Nếu bạn sử dụng Jira, bạn có thể thêm một MCP server để cho phép Claude

**[02:11]** xem nội dung của các ticket cụ thể. Nếu bạn dùng Slack, bạn có thể thêm Slack để gửi tin nhắn cho bạn mỗi khi Claude xử lý xong một vấn đề nào đó. Đây mới chỉ là một phần nhỏ trong số những cải tiến bạn có thể bổ sung cho Claude Code. Vì vậy, sẽ rất đáng để bạn dành thời gian suy nghĩ xem mình có thể nâng cao quy trình phát triển của riêng bạn như thế nào.
