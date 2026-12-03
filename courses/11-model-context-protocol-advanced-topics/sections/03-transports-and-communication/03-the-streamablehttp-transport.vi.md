# 3.3 — Transport StreamableHTTP

- **Khóa học:** Model Context Protocol: Các chủ đề nâng cao · **Chương 3:** Transport và giao tiếp
- **Link bài học gốc:** https://academy.claude.com/courses/model-context-protocol-advanced-topics/the-streamablehttp-transport
- **Bản tiếng Anh gốc:** [`03-the-streamablehttp-transport.en.md`](./03-the-streamablehttp-transport.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Bài học này mô tả streamable HTTP transport theo cách hoạt động trước bản sửa đổi ngày 2026-07-28 của đặc tả MCP. Trong bản sửa đổi đó, mỗi request hoạt động độc lập, không có bước bắt tay initialize và không có session ID. Các server và client được xây dựng trên phiên bản 1 của MCP Python SDK — phiên bản mà khóa học này sử dụng — vẫn hoạt động đúng như những gì bài học này mô tả.

Streamable HTTP transport cho phép các MCP client kết nối tới những server được lưu trữ từ xa thông qua kết nối HTTP. Không giống như standard I/O transport vốn yêu cầu cả client và server nằm trên cùng một máy, transport này mở ra khả năng triển khai các MCP server công khai mà bất kỳ ai cũng có thể truy cập.

Tuy nhiên, có một lưu ý quan trọng: một số thiết lập cấu hình có thể làm hạn chế đáng kể chức năng của MCP server. Nếu ứng dụng của bạn chạy hoàn hảo với standard I/O transport ở môi trường cục bộ nhưng lại gặp lỗi khi triển khai với HTTP transport, thì đây rất có thể là nguyên nhân.

## Các thiết lập cấu hình quan trọng

Có hai thiết lập chính kiểm soát cách hoạt động của streamable HTTP transport:

- `stateless_http` - Kiểm soát việc quản lý trạng thái kết nối

- `json_response` - Kiểm soát cách xử lý định dạng phản hồi (response)

Theo mặc định, cả hai thiết lập này đều mang giá trị `false`, nhưng một số kịch bản triển khai nhất định có thể buộc bạn phải đặt chúng thành `true`. Khi được bật, các thiết lập này có thể làm gián đoạn các chức năng cốt lõi như thông báo tiến độ (progress notifications), ghi log và các request do server khởi tạo.

## Thách thức trong giao tiếp qua HTTP

Để hiểu vì sao những giới hạn này tồn tại, chúng ta cần xem lại cách giao tiếp HTTP hoạt động. Trong HTTP tiêu chuẩn:

- Client có thể dễ dàng khởi tạo request tới server (do server có URL xác định)

- Server có thể dễ dàng phản hồi các request này

- Server không thể dễ dàng khởi tạo request tới client (do client không có URL xác định)

- Các mô hình phản hồi từ client ngược lại server trở nên khó khăn

## Các loại thông điệp MCP bị ảnh hưởng

Giới hạn này của HTTP tác động đến các mô hình giao tiếp MCP cụ thể. Những loại thông điệp sau đây trở nên khó triển khai với HTTP thuần:

- **Các request do server khởi tạo:** request Create Message, request List Roots

- **Các notification (thông báo):** Progress notification, Logging notification, Initialized notification, Cancelled notification

Đây chính xác là những tính năng sẽ bị hỏng khi bạn bật các thiết lập HTTP mang tính ràng buộc. Thanh tiến độ biến mất, tính năng ghi log ngừng hoạt động và các sampling request do server khởi tạo sẽ thất bại.

## Giải pháp Streamable HTTP

Streamable HTTP transport thực sự cung cấp một giải pháp thông minh để khắc phục những hạn chế của HTTP, nhưng đi kèm với đó là những sự đánh đổi. Khi bạn buộc phải sử dụng `stateless_http=True` hoặc `json_response=True`, về cơ bản bạn đang yêu cầu transport vận hành trong khuôn khổ các ràng buộc của HTTP thay vì tìm cách vượt qua chúng.

Việc hiểu rõ các giới hạn này giúp bạn đưa ra quyết định sáng suốt về:

- Nên sử dụng transport nào cho từng kịch bản triển khai khác nhau

- Cách thiết kế MCP server để xử lý khéo léo các ràng buộc của HTTP

- Khi nào nên chấp nhận giảm bớt chức năng để đổi lấy lợi ích của việc lưu trữ từ xa

Điều cốt lõi là bạn cần biết sự tồn tại của những hạn chế này và lên kế hoạch cho kiến trúc MCP server của mình sao cho phù hợp. Nếu ứng dụng của bạn phụ thuộc nhiều vào các request do server khởi tạo hoặc thông báo theo thời gian thực, bạn có thể cần cân nhắc lại lựa chọn transport hoặc triển khai các mô hình giao tiếp thay thế.
