# 1.3 — Các MCP client

- **Khóa học:** Giới thiệu về Model Context Protocol · **Chương 1:** Giới thiệu
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-model-context-protocol/296690
- **Bản tiếng Anh gốc:** [`03-mcp-clients.en.md`](./03-mcp-clients.en.md)

---

MCP client đóng vai trò là cầu nối giao tiếp giữa server của bạn và các MCP server. Đây là điểm truy cập vào toàn bộ các tool mà một MCP server cung cấp, giúp xử lý việc trao đổi thông điệp và các chi tiết giao thức để ứng dụng của bạn không phải tự lo liệu phần này.

## Giao tiếp không phụ thuộc tầng truyền tải (Transport Agnostic)

Một trong những thế mạnh cốt lõi của MCP là khả năng không phụ thuộc vào giao thức truyền tải (transport agnostic) — cách nói ngắn gọn để chỉ việc client và server có thể giao tiếp qua nhiều giao thức khác nhau tùy vào thiết lập của bạn.

Thiết lập phổ biến nhất là chạy cả MCP client và server trên cùng một máy, giao tiếp qua luồng nhập/xuất chuẩn (standard input/output). Tuy nhiên, bạn cũng có thể kết nối chúng qua:

- HTTP

- WebSockets

- Nhiều giao thức mạng khác

## Các loại thông điệp MCP

Sau khi kết nối, client và server sẽ trao đổi các loại thông điệp cụ thể được định nghĩa trong đặc tả MCP. Những loại chính bạn sẽ làm việc cùng gồm:

**ListToolsRequest/ListToolsResult:** Client hỏi server "bạn cung cấp những tool nào?" và nhận lại danh sách các tool khả dụng.

**CallToolRequest/CallToolResult:** Client yêu cầu server chạy một tool cụ thể với các tham số cho trước, sau đó nhận về kết quả.

## Cách mọi thứ phối hợp với nhau

Dưới đây là một ví dụ hoàn chỉnh minh họa cách một truy vấn của người dùng đi xuyên suốt toàn bộ hệ thống — từ server của bạn, qua MCP client, đến các dịch vụ bên ngoài như GitHub, rồi quay trở lại Claude.

Giả sử người dùng hỏi "Tôi đang có những repository nào?". Luồng xử lý từng bước sẽ diễn ra như sau:

- **Truy vấn từ người dùng:** Người dùng gửi câu hỏi đến server của bạn

- **Khám phá tool:** Server của bạn cần biết có những tool nào khả dụng để gửi cho Claude

- **Trao đổi danh sách tool:** Server của bạn yêu cầu MCP client cung cấp các tool khả dụng

- **Giao tiếp MCP:** MCP client gửi một `ListToolsRequest` đến MCP server và nhận về `ListToolsResult`

- **Gửi yêu cầu đến Claude:** Server của bạn gửi câu hỏi của người dùng kèm các tool khả dụng cho Claude

- **Quyết định dùng tool:** Claude quyết định cần gọi một tool để trả lời câu hỏi

- **Yêu cầu thực thi tool:** Server của bạn yêu cầu MCP client chạy tool mà Claude đã chỉ định

- **Gọi API bên ngoài:** MCP client gửi một `CallToolRequest` đến MCP server, nơi trực tiếp thực hiện lệnh gọi GitHub API

- **Trả kết quả về:** GitHub phản hồi dữ liệu repository, sau đó dữ liệu này đi ngược lại qua MCP server dưới dạng `CallToolResult`

- **Gửi kết quả tool cho Claude:** Server của bạn gửi kết quả từ tool trở lại cho Claude

- **Phản hồi cuối cùng:** Claude tổng hợp câu trả lời hoàn chỉnh dựa trên dữ liệu repository

- **Người dùng nhận câu trả lời:** Server của bạn chuyển phản hồi của Claude về cho người dùng

Đúng là luồng xử lý này gồm nhiều bước, nhưng mỗi thành phần đều có trách nhiệm rõ ràng. MCP client đóng gói và ẩn đi sự phức tạp của việc giao tiếp với server, giúp bạn tập trung vào logic ứng dụng của mình mà vẫn tiếp cận được các tool và nguồn dữ liệu bên ngoài mạnh mẽ.

Việc nắm vững luồng hoạt động này rất quan trọng vì bạn sẽ bắt gặp tất cả những thành phần này khi tự xây dựng các MCP client và server trong các phần tiếp theo.
