# 3.4 — Tìm hiểu sâu về StreamableHTTP

- **Khóa học:** Model Context Protocol: Các chủ đề nâng cao · **Chương 3:** Transport và giao tiếp
- **Link bài học gốc:** https://academy.claude.com/courses/model-context-protocol-advanced-topics/streamablehttp-in-depth
- **Bản tiếng Anh gốc:** [`04-streamablehttp-in-depth.en.md`](./04-streamablehttp-in-depth.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Phiên bản sửa đổi ngày 2026-07-28 của đặc tả MCP đã loại bỏ bước bắt tay (handshake) initialize và session ID được mô tả trong bài học này. Tuy nhiên, các server và client xây dựng trên phiên bản 1 của MCP Python SDK — vốn được sử dụng trong khóa học này — vẫn hoạt động theo cơ chế cũ.

StreamableHTTP là giải pháp của MCP cho một bài toán cốt lõi: một số tính năng của MCP yêu cầu server chủ động gửi request tới client, nhưng HTTP lại khiến điều này trở nên khó khăn. Hãy cùng tìm hiểu cách StreamableHTTP xử lý giới hạn này và khi nào bạn cần phá bỏ cơ chế xử lý đó.

## Bài toán cốt lõi

Một số tính năng MCP như sampling, notification (thông báo) và logging (ghi nhật ký) phụ thuộc vào việc server chủ động khởi tạo request tới client. Tuy nhiên, HTTP vốn được thiết kế để client gửi request tới server chứ không theo chiều ngược lại. StreamableHTTP giải quyết vấn đề này bằng một giải pháp khéo léo sử dụng Server-Sent Events (SSE).

## Cách StreamableHTTP hoạt động

Cơ chế này vận hành thông qua một quy trình gồm nhiều bước nhằm thiết lập các kết nối duy trì liên tục (persistent connection) giữa client và server.

### Thiết lập kết nối ban đầu

Quy trình bắt đầu giống như mọi kết nối MCP khác:

- Client gửi một `Initialize Request` tới server

- Server phản hồi bằng một `Initialize Result` có kèm header đặc biệt `mcp-session-id`

- Client gửi một `Initialized Notification` kèm theo session ID đó

Session ID này đóng vai trò rất quan trọng — nó định danh duy nhất cho client và bắt buộc phải có trong mọi request về sau.

### Giải pháp thay thế bằng SSE

Sau khi khởi tạo, client có thể gửi một GET request để thiết lập kết nối Server-Sent Events. Thao tác này tạo ra một HTTP response tồn tại dài hạn, cho phép server stream các thông điệp ngược về client vào bất kỳ lúc nào.

Kết nối SSE này chính là chìa khóa cho phép giao tiếp từ server tới client. Giờ đây, server có thể gửi các request, notification và những thông điệp khác thông qua kênh kết nối liên tục này.

## Tool call và mô hình kết nối SSE kép

Khi client thực hiện một tool call, mọi thứ trở nên phức tạp hơn. Hệ thống sẽ tạo ra hai kết nối SSE riêng biệt:

- **Kết nối SSE chính (Primary SSE Connection):** Dùng cho các request do server khởi tạo và được giữ mở vô thời hạn

- **Kết nối SSE riêng cho tool (Tool-Specific SSE Connection):** Được tạo cho mỗi tool call và tự động đóng lại ngay khi kết quả của tool được gửi xong

### Định tuyến thông điệp

Các loại thông điệp khác nhau sẽ được định tuyến qua những kết nối khác nhau:

- **Thông báo tiến trình (progress notifications):** Được gửi qua kết nối SSE chính

- **Thông điệp logging và kết quả của tool:** Được gửi qua kết nối SSE riêng cho tool

## Các cờ cấu hình làm vô hiệu hóa giải pháp SSE

StreamableHTTP cung cấp hai tùy chọn cấu hình quan trọng:

- `stateless_http`

- `json_response`

Việc đặt các cờ này thành `True` có thể phá vỡ cơ chế xử lý bằng SSE. Bạn có thể muốn bật các cờ này trong một số kịch bản nhất định, nhưng làm vậy sẽ giới hạn các tính năng MCP đầy đủ vốn phụ thuộc vào giao tiếp từ server tới client.

## Điểm chính cần nhớ

StreamableHTTP phức tạp hơn các transport khác của MCP vì nó phải tìm cách vượt qua các giới hạn của HTTP. Giải pháp dựa trên SSE cho phép triển khai đầy đủ tính năng MCP qua HTTP, nhưng việc hiểu rõ mô hình kết nối kép là yếu tố then chốt để debug và tối ưu hóa.

Khi xây dựng các ứng dụng MCP với StreamableHTTP, hãy nhớ rằng session ID là bắt buộc đối với mọi request sau bước khởi tạo, và hệ thống sẽ tự động quản lý nhiều kết nối SSE để xử lý các loại giao tiếp khác nhau từ server tới client.
