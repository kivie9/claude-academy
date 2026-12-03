# 3.2 — The STDIO transport
**Tiêu đề (VI):** Transport STDIO
- **Khóa học:** Model Context Protocol: Advanced Topics · **Chương 3:** Transports and communication
- **Link bài học gốc:** https://academy.claude.com/courses/model-context-protocol-advanced-topics/the-stdio-transport
- **Bản tiếng Anh nguyên gốc:** [`02-the-stdio-transport.en.md`](./02-the-stdio-transport.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> The 2026-07-28 revision of the MCP specification drops the initialize handshake that this lesson describes. Clients and servers on version 1 of the MCP Python SDK, which this course uses, still begin every connection with the handshake.

**Bản dịch ghi chú cập nhật (VI):** Phiên bản đặc tả MCP ngày 2026-07-28 đã bỏ bước bắt tay khởi tạo (initialize handshake) được mô tả trong bài học này. Tuy nhiên, các client và server sử dụng MCP Python SDK phiên bản 1 — vốn được dùng trong khóa học này — vẫn bắt đầu mọi kết nối bằng bước bắt tay đó.

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> MCP clients and servers communicate by exchanging JSON messages, but how do these messages actually get transmitted? The communication channel used is called a **transport**, and there are several ways to implement this - from HTTP requests to WebSockets to even writing JSON on a postcard (though that last one isn't recommended for production use).

**VI:** Các MCP client và server giao tiếp với nhau bằng cách trao đổi các thông điệp JSON, nhưng thực tế những thông điệp này được truyền đi như thế nào? Kênh giao tiếp được sử dụng gọi là **transport** (cơ chế truyền tải), và có nhiều cách để triển khai cơ chế này — từ HTTP request, WebSocket cho đến việc viết JSON lên một tấm bưu thiếp (tất nhiên cách cuối không được khuyến khích cho môi trường production).

## The Stdio Transport
## Transport Stdio

> **EN:**
> When you're first developing an MCP server or client, the most commonly used transport is the **stdio transport**. This approach is straightforward: the client launches the MCP server as a subprocess and communicates through standard input and output streams.

**VI:** Khi mới bắt đầu phát triển một MCP server hoặc client, transport phổ biến nhất là **stdio transport**. Cách tiếp cận này rất trực tiếp: client khởi chạy MCP server dưới dạng một subprocess (tiến trình con) và giao tiếp thông qua các luồng nhập/xuất chuẩn (standard input/output).

> **EN:**
> Here's how it works:

**VI:** Cách hoạt động như sau:

> **EN:**
> - Client sends messages to the server using the server's `stdin`

**VI:** - Client gửi thông điệp tới server qua `stdin` của server

> **EN:**
> - Server responds by writing to `stdout`

**VI:** - Server phản hồi bằng cách ghi vào `stdout`

> **EN:**
> - Either the server or client can send a message at any time

**VI:** - Cả server hoặc client đều có thể gửi thông điệp bất kỳ lúc nào

> **EN:**
> - Only works when client and server run on the same machine

**VI:** - Chỉ hoạt động khi client và server chạy trên cùng một máy

## Seeing Stdio in Action
## Quan sát Stdio hoạt động thực tế

> **EN:**
> You can actually test an MCP server directly from your terminal without writing a separate client. When you run a server with `uv run server.py`, it listens to stdin and writes responses to stdout. This means you can paste JSON messages directly into your terminal and see the server's responses immediately.

**VI:** Thực tế, bạn có thể kiểm thử một MCP server trực tiếp từ terminal mà không cần viết riêng một client. Khi chạy server bằng lệnh `uv run server.py`, nó sẽ lắng nghe từ stdin và ghi phản hồi ra stdout. Điều này có nghĩa là bạn có thể dán trực tiếp các thông điệp JSON vào terminal và xem ngay phản hồi của server.

> **EN:**
> The terminal output shows the complete message exchange, including example messages for initialization and tool calls.

**VI:** Kết quả trên terminal hiển thị toàn bộ quá trình trao đổi thông điệp, bao gồm các thông điệp mẫu cho quá trình khởi tạo và các tool call.

## MCP Connection Sequence
## Trình tự kết nối MCP

> **EN:**
> Every MCP connection must start with a specific three-message handshake:

**VI:** Mọi kết nối MCP đều phải bắt đầu bằng một quy trình bắt tay (handshake) gồm ba thông điệp cụ thể:

> **EN:**
> - **Initialize Request** - Client sends this first

**VI:** - **Initialize Request** — Client gửi thông điệp này đầu tiên

> **EN:**
> - **Initialize Result** - Server responds with capabilities

**VI:** - **Initialize Result** — Server phản hồi kèm theo các khả năng (capabilities) của mình

> **EN:**
> - **Initialized Notification** - Client confirms (no response expected)

**VI:** - **Initialized Notification** — Client xác nhận (không yêu cầu phản hồi lại)

> **EN:**
> Only after this handshake can you send other requests like tool calls or prompt listings.

**VI:** Chỉ sau bước bắt tay này, bạn mới có thể gửi các request khác như tool call hay lấy danh sách prompt.

## Message Types and Flow
## Các loại thông điệp và luồng giao tiếp

> **EN:**
> MCP supports various message types that flow in both directions:

**VI:** MCP hỗ trợ nhiều loại thông điệp khác nhau truyền theo cả hai chiều:

> **EN:**
> The key insight is that some messages require responses (requests → results) while others don't (notifications). Both client and server can initiate communication at any time.

**VI:** Điểm mấu chốt là một số thông điệp yêu cầu phản hồi (requests → results) trong khi số khác thì không (notifications). Cả client và server đều có thể chủ động bắt đầu giao tiếp bất kỳ lúc nào.

## Four Communication Scenarios
## Bốn kịch bản giao tiếp

> **EN:**
> With any transport, you need to handle four different communication patterns:

**VI:** Với bất kỳ transport nào, bạn cũng cần xử lý bốn mô hình giao tiếp khác nhau:

> **EN:**
> - **Client → Server request**: Client writes to stdin

**VI:** - **Request từ Client → Server**: Client ghi vào stdin

> **EN:**
> - **Server → Client response**: Server writes to stdout

**VI:** - **Response từ Server → Client**: Server ghi vào stdout

> **EN:**
> - **Server → Client request**: Server writes to stdout

**VI:** - **Request từ Server → Client**: Server ghi vào stdout

> **EN:**
> - **Client → Server response**: Client writes to stdin

**VI:** - **Response từ Client → Server**: Client ghi vào stdin

> **EN:**
> The beauty of stdio transport is its simplicity - either party can initiate communication at any time using these two channels.

**VI:** Điểm hay của stdio transport nằm ở sự đơn giản — cả hai bên đều có thể chủ động giao tiếp bất cứ lúc nào chỉ với hai kênh này.

## Why This Matters
## Tại sao điều này quan trọng

> **EN:**
> Understanding stdio transport is crucial because it represents the "ideal" case where bidirectional communication is seamless. When we move to other transports like HTTP, we'll encounter limitations where the server cannot always initiate requests to the client. The stdio transport serves as our baseline for understanding what full MCP communication looks like before we tackle the constraints of other transport methods.

**VI:** Hiểu rõ stdio transport là rất quan trọng vì nó đại diện cho trường hợp "lý tưởng" khi giao tiếp hai chiều diễn ra liền mạch. Khi chuyển sang các transport khác như HTTP, chúng ta sẽ gặp những hạn chế khiến server không phải lúc nào cũng có thể chủ động gửi request tới client. Stdio transport đóng vai trò là nền tảng tham chiếu giúp bạn hình dung giao tiếp MCP đầy đủ trông như thế nào trước khi xử lý các ràng buộc của những phương thức truyền tải khác.

> **EN:**
> For development and testing, stdio transport is perfect. For production deployments where client and server need to run on different machines, you'll need to consider other transport options with their own trade-offs.

**VI:** Đối với việc phát triển và kiểm thử, stdio transport là lựa chọn hoàn hảo. Còn với môi trường production nơi client và server cần chạy trên các máy khác nhau, bạn sẽ phải cân nhắc các tùy chọn transport khác kèm theo những đánh đổi riêng của chúng.
