# 3.2 — Transport STDIO

- **Khóa học:** Model Context Protocol: Các chủ đề nâng cao · **Chương 3:** Transport và giao tiếp
- **Link bài học gốc:** https://academy.claude.com/courses/model-context-protocol-advanced-topics/the-stdio-transport
- **Bản tiếng Anh gốc:** [`02-the-stdio-transport.en.md`](./02-the-stdio-transport.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Phiên bản đặc tả MCP ngày 2026-07-28 đã bỏ bước bắt tay khởi tạo (initialize handshake) được mô tả trong bài học này. Tuy nhiên, các client và server sử dụng MCP Python SDK phiên bản 1 — vốn được dùng trong khóa học này — vẫn bắt đầu mọi kết nối bằng bước bắt tay đó.

Các MCP client và server giao tiếp với nhau bằng cách trao đổi các thông điệp JSON, nhưng thực tế những thông điệp này được truyền đi như thế nào? Kênh giao tiếp được sử dụng gọi là **transport** (cơ chế truyền tải), và có nhiều cách để triển khai cơ chế này — từ HTTP request, WebSocket cho đến việc viết JSON lên một tấm bưu thiếp (tất nhiên cách cuối không được khuyến khích cho môi trường production).

## Transport Stdio

Khi mới bắt đầu phát triển một MCP server hoặc client, transport phổ biến nhất là **stdio transport**. Cách tiếp cận này rất trực tiếp: client khởi chạy MCP server dưới dạng một subprocess (tiến trình con) và giao tiếp thông qua các luồng nhập/xuất chuẩn (standard input/output).

Cách hoạt động như sau:

- Client gửi thông điệp tới server qua `stdin` của server

- Server phản hồi bằng cách ghi vào `stdout`

- Cả server hoặc client đều có thể gửi thông điệp bất kỳ lúc nào

- Chỉ hoạt động khi client và server chạy trên cùng một máy

## Quan sát Stdio hoạt động thực tế

Thực tế, bạn có thể kiểm thử một MCP server trực tiếp từ terminal mà không cần viết riêng một client. Khi chạy server bằng lệnh `uv run server.py`, nó sẽ lắng nghe từ stdin và ghi phản hồi ra stdout. Điều này có nghĩa là bạn có thể dán trực tiếp các thông điệp JSON vào terminal và xem ngay phản hồi của server.

Kết quả trên terminal hiển thị toàn bộ quá trình trao đổi thông điệp, bao gồm các thông điệp mẫu cho quá trình khởi tạo và các tool call.

## Trình tự kết nối MCP

Mọi kết nối MCP đều phải bắt đầu bằng một quy trình bắt tay (handshake) gồm ba thông điệp cụ thể:

- **Initialize Request** — Client gửi thông điệp này đầu tiên

- **Initialize Result** — Server phản hồi kèm theo các khả năng (capabilities) của mình

- **Initialized Notification** — Client xác nhận (không yêu cầu phản hồi lại)

Chỉ sau bước bắt tay này, bạn mới có thể gửi các request khác như tool call hay lấy danh sách prompt.

## Các loại thông điệp và luồng giao tiếp

MCP hỗ trợ nhiều loại thông điệp khác nhau truyền theo cả hai chiều:

Điểm mấu chốt là một số thông điệp yêu cầu phản hồi (requests → results) trong khi số khác thì không (notifications). Cả client và server đều có thể chủ động bắt đầu giao tiếp bất kỳ lúc nào.

## Bốn kịch bản giao tiếp

Với bất kỳ transport nào, bạn cũng cần xử lý bốn mô hình giao tiếp khác nhau:

- **Request từ Client → Server**: Client ghi vào stdin

- **Response từ Server → Client**: Server ghi vào stdout

- **Request từ Server → Client**: Server ghi vào stdout

- **Response từ Client → Server**: Client ghi vào stdin

Điểm hay của stdio transport nằm ở sự đơn giản — cả hai bên đều có thể chủ động giao tiếp bất cứ lúc nào chỉ với hai kênh này.

## Tại sao điều này quan trọng

Hiểu rõ stdio transport là rất quan trọng vì nó đại diện cho trường hợp "lý tưởng" khi giao tiếp hai chiều diễn ra liền mạch. Khi chuyển sang các transport khác như HTTP, chúng ta sẽ gặp những hạn chế khiến server không phải lúc nào cũng có thể chủ động gửi request tới client. Stdio transport đóng vai trò là nền tảng tham chiếu giúp bạn hình dung giao tiếp MCP đầy đủ trông như thế nào trước khi xử lý các ràng buộc của những phương thức truyền tải khác.

Đối với việc phát triển và kiểm thử, stdio transport là lựa chọn hoàn hảo. Còn với môi trường production nơi client và server cần chạy trên các máy khác nhau, bạn sẽ phải cân nhắc các tùy chọn transport khác kèm theo những đánh đổi riêng của chúng.
