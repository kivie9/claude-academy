# 3.3 — The StreamableHTTP transport
**Tiêu đề (VI):** Transport StreamableHTTP
- **Khóa học:** Model Context Protocol: Advanced Topics · **Chương 3:** Transports and communication
- **Link bài học gốc:** https://academy.claude.com/courses/model-context-protocol-advanced-topics/the-streamablehttp-transport
- **Bản tiếng Anh nguyên gốc:** [`03-the-streamablehttp-transport.en.md`](./03-the-streamablehttp-transport.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> This lesson describes the streamable HTTP transport as it worked before the 2026-07-28 revision of the MCP specification. In that revision each request stands alone, with no initialize handshake and no session ID. Servers and clients built on version 1 of the MCP Python SDK, which this course uses, still work the way this lesson describes.

**Bản dịch ghi chú cập nhật (VI):** Bài học này mô tả streamable HTTP transport theo cách hoạt động trước bản sửa đổi ngày 2026-07-28 của đặc tả MCP. Trong bản sửa đổi đó, mỗi request hoạt động độc lập, không có bước bắt tay initialize và không có session ID. Các server và client được xây dựng trên phiên bản 1 của MCP Python SDK — phiên bản mà khóa học này sử dụng — vẫn hoạt động đúng như những gì bài học này mô tả.

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> The streamable HTTP transport enables MCP clients to connect to remotely hosted servers over HTTP connections. Unlike the standard I/O transport that requires both client and server on the same machine, this transport opens up possibilities for public MCP servers that anyone can access.

**VI:** Streamable HTTP transport cho phép các MCP client kết nối tới những server được lưu trữ từ xa thông qua kết nối HTTP. Không giống như standard I/O transport vốn yêu cầu cả client và server nằm trên cùng một máy, transport này mở ra khả năng triển khai các MCP server công khai mà bất kỳ ai cũng có thể truy cập.

> **EN:**
> However, there's an important caveat: some configuration settings can significantly limit your MCP server's functionality. If your application works perfectly with standard I/O transport locally but breaks when deployed with HTTP transport, this is likely the culprit.

**VI:** Tuy nhiên, có một lưu ý quan trọng: một số thiết lập cấu hình có thể làm hạn chế đáng kể chức năng của MCP server. Nếu ứng dụng của bạn chạy hoàn hảo với standard I/O transport ở môi trường cục bộ nhưng lại gặp lỗi khi triển khai với HTTP transport, thì đây rất có thể là nguyên nhân.

## Configuration Settings That Matter
## Các thiết lập cấu hình quan trọng

> **EN:**
> Two key settings control how the streamable HTTP transport behaves:

**VI:** Có hai thiết lập chính kiểm soát cách hoạt động của streamable HTTP transport:

> **EN:**
> - `stateless_http` - Controls connection state management

**VI:** - `stateless_http` - Kiểm soát việc quản lý trạng thái kết nối

> **EN:**
> - `json_response` - Controls response format handling

**VI:** - `json_response` - Kiểm soát cách xử lý định dạng phản hồi (response)

> **EN:**
> By default, both settings are `false`, but certain deployment scenarios may force you to set them to `true`. When enabled, these settings can break core functionality like progress notifications, logging, and server-initiated requests.

**VI:** Theo mặc định, cả hai thiết lập này đều mang giá trị `false`, nhưng một số kịch bản triển khai nhất định có thể buộc bạn phải đặt chúng thành `true`. Khi được bật, các thiết lập này có thể làm gián đoạn các chức năng cốt lõi như thông báo tiến độ (progress notifications), ghi log và các request do server khởi tạo.

## The HTTP Communication Challenge
## Thách thức trong giao tiếp qua HTTP

> **EN:**
> To understand why these limitations exist, we need to review how HTTP communication works. In standard HTTP:

**VI:** Để hiểu vì sao những giới hạn này tồn tại, chúng ta cần xem lại cách giao tiếp HTTP hoạt động. Trong HTTP tiêu chuẩn:

> **EN:**
> - Clients can easily initiate requests to servers (the server has a known URL)

**VI:** - Client có thể dễ dàng khởi tạo request tới server (do server có URL xác định)

> **EN:**
> - Servers can easily respond to these requests

**VI:** - Server có thể dễ dàng phản hồi các request này

> **EN:**
> - Servers cannot easily initiate requests to clients (clients don't have known URLs)

**VI:** - Server không thể dễ dàng khởi tạo request tới client (do client không có URL xác định)

> **EN:**
> - Response patterns from client back to server become problematic

**VI:** - Các mô hình phản hồi từ client ngược lại server trở nên khó khăn

## MCP Message Types Affected
## Các loại thông điệp MCP bị ảnh hưởng

> **EN:**
> This HTTP limitation impacts specific MCP communication patterns. The following message types become difficult to implement with plain HTTP:

**VI:** Giới hạn này của HTTP tác động đến các mô hình giao tiếp MCP cụ thể. Những loại thông điệp sau đây trở nên khó triển khai với HTTP thuần:

> **EN:**
> - **Server-initiated requests:** Create Message requests, List Roots requests

**VI:** - **Các request do server khởi tạo:** request Create Message, request List Roots

> **EN:**
> - **Notifications:** Progress notifications, Logging notifications, Initialized notifications, Cancelled notifications

**VI:** - **Các notification (thông báo):** Progress notification, Logging notification, Initialized notification, Cancelled notification

> **EN:**
> These are exactly the features that break when you enable the restrictive HTTP settings. Progress bars disappear, logging stops working, and server-initiated sampling requests fail.

**VI:** Đây chính xác là những tính năng sẽ bị hỏng khi bạn bật các thiết lập HTTP mang tính ràng buộc. Thanh tiến độ biến mất, tính năng ghi log ngừng hoạt động và các sampling request do server khởi tạo sẽ thất bại.

## The Streamable HTTP Solution
## Giải pháp Streamable HTTP

> **EN:**
> The streamable HTTP transport does provide a clever solution to work around HTTP's limitations, but it comes with trade-offs. When you're forced to use `stateless_http=True` or `json_response=True`, you're essentially telling the transport to operate within HTTP's constraints rather than working around them.

**VI:** Streamable HTTP transport thực sự cung cấp một giải pháp thông minh để khắc phục những hạn chế của HTTP, nhưng đi kèm với đó là những sự đánh đổi. Khi bạn buộc phải sử dụng `stateless_http=True` hoặc `json_response=True`, về cơ bản bạn đang yêu cầu transport vận hành trong khuôn khổ các ràng buộc của HTTP thay vì tìm cách vượt qua chúng.

> **EN:**
> Understanding these limitations helps you make informed decisions about:

**VI:** Việc hiểu rõ các giới hạn này giúp bạn đưa ra quyết định sáng suốt về:

> **EN:**
> - Which transport to use for different deployment scenarios

**VI:** - Nên sử dụng transport nào cho từng kịch bản triển khai khác nhau

> **EN:**
> - How to design your MCP server to gracefully handle HTTP constraints

**VI:** - Cách thiết kế MCP server để xử lý khéo léo các ràng buộc của HTTP

> **EN:**
> - When to accept reduced functionality for the benefits of remote hosting

**VI:** - Khi nào nên chấp nhận giảm bớt chức năng để đổi lấy lợi ích của việc lưu trữ từ xa

> **EN:**
> The key is knowing that these restrictions exist and planning your MCP server architecture accordingly. If your application heavily relies on server-initiated requests or real-time notifications, you may need to reconsider your transport choice or implement alternative communication patterns.

**VI:** Điều cốt lõi là bạn cần biết sự tồn tại của những hạn chế này và lên kế hoạch cho kiến trúc MCP server của mình sao cho phù hợp. Nếu ứng dụng của bạn phụ thuộc nhiều vào các request do server khởi tạo hoặc thông báo theo thời gian thực, bạn có thể cần cân nhắc lại lựa chọn transport hoặc triển khai các mô hình giao tiếp thay thế.
