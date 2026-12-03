# 3.4 — StreamableHTTP in depth
**Tiêu đề (VI):** Tìm hiểu sâu về StreamableHTTP
- **Khóa học:** Model Context Protocol: Advanced Topics · **Chương 3:** Transports and communication
- **Link bài học gốc:** https://academy.claude.com/courses/model-context-protocol-advanced-topics/streamablehttp-in-depth
- **Bản tiếng Anh nguyên gốc:** [`04-streamablehttp-in-depth.en.md`](./04-streamablehttp-in-depth.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> The 2026-07-28 revision of the MCP specification drops the initialize handshake and the session ID that this lesson describes. Servers and clients built on version 1 of the MCP Python SDK, which this course uses, still work this way.

**Bản dịch ghi chú cập nhật (VI):** Phiên bản sửa đổi ngày 2026-07-28 của đặc tả MCP đã loại bỏ bước bắt tay (handshake) initialize và session ID được mô tả trong bài học này. Tuy nhiên, các server và client xây dựng trên phiên bản 1 của MCP Python SDK — vốn được sử dụng trong khóa học này — vẫn hoạt động theo cơ chế cũ.

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> StreamableHTTP is MCP's solution to a fundamental problem: some MCP functionality requires the server to make requests to the client, but HTTP makes this challenging. Let's explore how StreamableHTTP works around this limitation and when you might need to break that workaround.

**VI:** StreamableHTTP là giải pháp của MCP cho một bài toán cốt lõi: một số tính năng của MCP yêu cầu server chủ động gửi request tới client, nhưng HTTP lại khiến điều này trở nên khó khăn. Hãy cùng tìm hiểu cách StreamableHTTP xử lý giới hạn này và khi nào bạn cần phá bỏ cơ chế xử lý đó.

## The Core Problem
## Bài toán cốt lõi

> **EN:**
> Some MCP features like sampling, notifications, and logging rely on the server initiating requests to the client. However, HTTP is designed for clients to make requests to servers, not the other way around. StreamableHTTP solves this with a clever workaround using Server-Sent Events (SSE).

**VI:** Một số tính năng MCP như sampling, notification (thông báo) và logging (ghi nhật ký) phụ thuộc vào việc server chủ động khởi tạo request tới client. Tuy nhiên, HTTP vốn được thiết kế để client gửi request tới server chứ không theo chiều ngược lại. StreamableHTTP giải quyết vấn đề này bằng một giải pháp khéo léo sử dụng Server-Sent Events (SSE).

## How StreamableHTTP Works
## Cách StreamableHTTP hoạt động

> **EN:**
> The magic happens through a multi-step process that establishes persistent connections between client and server.

**VI:** Cơ chế này vận hành thông qua một quy trình gồm nhiều bước nhằm thiết lập các kết nối duy trì liên tục (persistent connection) giữa client và server.

### Initial Connection Setup
### Thiết lập kết nối ban đầu

> **EN:**
> The process starts like any MCP connection:

**VI:** Quy trình bắt đầu giống như mọi kết nối MCP khác:

> **EN:**
> - Client sends an `Initialize Request` to the server

**VI:** - Client gửi một `Initialize Request` tới server

> **EN:**
> - Server responds with an `Initialize Result` that includes a special `mcp-session-id` header

**VI:** - Server phản hồi bằng một `Initialize Result` có kèm header đặc biệt `mcp-session-id`

> **EN:**
> - Client sends an `Initialized Notification` with the session ID

**VI:** - Client gửi một `Initialized Notification` kèm theo session ID đó

> **EN:**
> This session ID is crucial - it uniquely identifies the client and must be included in all future requests.

**VI:** Session ID này đóng vai trò rất quan trọng — nó định danh duy nhất cho client và bắt buộc phải có trong mọi request về sau.

### The SSE Workaround
### Giải pháp thay thế bằng SSE

> **EN:**
> After initialization, the client can make a GET request to establish a Server-Sent Events connection. This creates a long-lived HTTP response that the server can use to stream messages back to the client at any time.

**VI:** Sau khi khởi tạo, client có thể gửi một GET request để thiết lập kết nối Server-Sent Events. Thao tác này tạo ra một HTTP response tồn tại dài hạn, cho phép server stream các thông điệp ngược về client vào bất kỳ lúc nào.

> **EN:**
> This SSE connection is the key to allowing server-to-client communication. The server can now send requests, notifications, and other messages through this persistent channel.

**VI:** Kết nối SSE này chính là chìa khóa cho phép giao tiếp từ server tới client. Giờ đây, server có thể gửi các request, notification và những thông điệp khác thông qua kênh kết nối liên tục này.

## Tool Calls and Dual SSE Connections
## Tool call và mô hình kết nối SSE kép

> **EN:**
> When the client makes a tool call, things get more complex. The system creates two separate SSE connections:

**VI:** Khi client thực hiện một tool call, mọi thứ trở nên phức tạp hơn. Hệ thống sẽ tạo ra hai kết nối SSE riêng biệt:

> **EN:**
> - **Primary SSE Connection:** Used for server-initiated requests and stays open indefinitely

**VI:** - **Kết nối SSE chính (Primary SSE Connection):** Dùng cho các request do server khởi tạo và được giữ mở vô thời hạn

> **EN:**
> - **Tool-Specific SSE Connection:** Created for each tool call and closes automatically when the tool result is sent

**VI:** - **Kết nối SSE riêng cho tool (Tool-Specific SSE Connection):** Được tạo cho mỗi tool call và tự động đóng lại ngay khi kết quả của tool được gửi xong

### Message Routing
### Định tuyến thông điệp

> **EN:**
> Different types of messages get routed through different connections:

**VI:** Các loại thông điệp khác nhau sẽ được định tuyến qua những kết nối khác nhau:

> **EN:**
> - **Progress notifications:** Sent through the primary SSE connection

**VI:** - **Thông báo tiến trình (progress notifications):** Được gửi qua kết nối SSE chính

> **EN:**
> - **Logging messages and tool results:** Sent through the tool-specific SSE connection

**VI:** - **Thông điệp logging và kết quả của tool:** Được gửi qua kết nối SSE riêng cho tool

## Configuration Flags That Break the Workaround
## Các cờ cấu hình làm vô hiệu hóa giải pháp SSE

> **EN:**
> StreamableHTTP includes two important configuration options:

**VI:** StreamableHTTP cung cấp hai tùy chọn cấu hình quan trọng:

> **EN:**
> - `stateless_http`

**VI:** - `stateless_http`

> **EN:**
> - `json_response`

**VI:** - `json_response`

> **EN:**
> Setting these to `True` can break the SSE workaround mechanism. You might want to enable these flags in certain scenarios, but doing so limits the full MCP functionality that depends on server-to-client communication.

**VI:** Việc đặt các cờ này thành `True` có thể phá vỡ cơ chế xử lý bằng SSE. Bạn có thể muốn bật các cờ này trong một số kịch bản nhất định, nhưng làm vậy sẽ giới hạn các tính năng MCP đầy đủ vốn phụ thuộc vào giao tiếp từ server tới client.

## Key Takeaways
## Điểm chính cần nhớ

> **EN:**
> StreamableHTTP is more complex than other MCP transports because it has to work around HTTP's limitations. The SSE-based workaround enables full MCP functionality over HTTP, but understanding the dual-connection model is crucial for debugging and optimization.

**VI:** StreamableHTTP phức tạp hơn các transport khác của MCP vì nó phải tìm cách vượt qua các giới hạn của HTTP. Giải pháp dựa trên SSE cho phép triển khai đầy đủ tính năng MCP qua HTTP, nhưng việc hiểu rõ mô hình kết nối kép là yếu tố then chốt để debug và tối ưu hóa.

> **EN:**
> When building MCP applications with StreamableHTTP, remember that session IDs are required for all requests after initialization, and the system automatically manages multiple SSE connections to handle different types of server-to-client communication.

**VI:** Khi xây dựng các ứng dụng MCP với StreamableHTTP, hãy nhớ rằng session ID là bắt buộc đối với mọi request sau bước khởi tạo, và hệ thống sẽ tự động quản lý nhiều kết nối SSE để xử lý các loại giao tiếp khác nhau từ server tới client.
