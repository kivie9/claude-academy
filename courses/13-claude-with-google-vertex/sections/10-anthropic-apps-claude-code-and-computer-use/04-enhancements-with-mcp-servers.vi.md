# 10.4 — Mở rộng khả năng với MCP server

- **Khóa học:** Claude trên Google Cloud · **Chương 10:** Ứng dụng Anthropic - Claude Code và computer use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289231
- **Bản tiếng Anh gốc:** [`04-enhancements-with-mcp-servers.en.md`](./04-enhancements-with-mcp-servers.en.md)

---

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong video này, tôi muốn giới thiệu với bạn một trong những khía cạnh thú vị nhất của Claude Code. Bên trong Claude Code được tích hợp sẵn một MCP client. Điều đó có nghĩa là chúng ta có thể kết nối các MCP server với Claude Code và mở rộng đáng kể các chức năng của nó. Để minh họa, chúng ta sẽ kết nối Claude Code với MCP server mà chúng ta vừa xây dựng. Chúng ta vừa tạo một tool có tên là Document Path to Markdown. Giờ đây, chúng ta có thể cung cấp tool này cho Claude Code, cho phép nó đọc nội dung của các tài liệu PDF và Word. Nhờ vậy, chúng ta đang mở rộng linh hoạt khả năng của Claude Code. Hãy để tôi hướng dẫn bạn cách thiết lập. Quay lại terminal, tôi sẽ kết thúc phiên đang chạy bằng tổ hợp phím Ctrl+C. Sau đó, tôi sẽ thêm một MCP server vào Claude Code bằng cách chạy lệnh `claude mcp add`, rồi nhập tên cho MCP server của chúng ta. Tên này có thể là bất kỳ tên nào bạn muốn. Trong trường hợp này, chúng ta đang tạo một server liên quan đến tài liệu, nên tôi sẽ đặt tên server là `documents`.

**[00:56]** Và cuối cùng, chúng ta sẽ nhập câu lệnh dùng để khởi chạy server, trong trường hợp này là uv run main.py. Nhập uv run main.py vào. Vậy là xong. Mình sẽ chạy lệnh đó, rồi khởi động lại Claude Code bằng lệnh claude. Giờ chúng ta có thể dùng chính tool vừa tạo để kiểm thử thực tế trong thư mục test. Bên trong có một thư mục fixtures chứa hai file demo, gồm một file Word và một file PDF. Cả hai đều chỉ chứa một đoạn tài liệu ngắn về chính MCP. Bây giờ mình sẽ yêu cầu Claude chuyển đổi nội dung của một trong hai file đó sang Markdown. Kỳ vọng của mình là Claude sẽ sử dụng đúng tool mà chúng ta vừa viết lúc nãy. Và nếu cuộn lên một chút ở đây, quả nhiên nó đã hoạt động.

**[01:41]** Và đây chính là nội dung của file đó. Khả năng sử dụng các MCP server này mang lại sự linh hoạt vượt bậc cho Claude Code, đồng thời thực sự mở ra nhiều cơ hội phát triển rất thú vị. Chẳng hạn, bạn có thể thêm hàng loạt MCP server liên quan đến quy trình phát triển riêng của mình. Ví dụ, nếu bạn dùng Sentry để giám sát môi trường production, bạn có thể thêm một Sentry MCP server để cho phép Claude lấy thông tin chi tiết về các lỗi đang xảy ra trên production. Nếu bạn sử dụng JIRA, bạn có thể thêm một MCP server giúp Claude xem được nội dung của các ticket cụ thể. Nếu bạn dùng Slack, bạn có thể tích hợp Slack để nhắn tin thông báo cho bạn bất cứ khi nào Claude xử lý xong một vấn đề nào đó. Đây chỉ là một phần nhỏ trong số rất nhiều tính năng mở rộng mà bạn có thể thêm vào Claude Code. Vì vậy, bạn hoàn toàn nên dành thời gian cân nhắc xem mình có thể nâng cao quy trình phát triển của riêng mình như thế nào.
