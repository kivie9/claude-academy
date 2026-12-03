# 3.5 — Trạng thái và StreamableHTTP transport

- **Khóa học:** Model Context Protocol: Các chủ đề nâng cao · **Chương 3:** Transport và giao tiếp
- **Link bài học gốc:** https://academy.claude.com/courses/model-context-protocol-advanced-topics/state-and-the-streamablehttp-transport
- **Bản tiếng Anh gốc:** [`05-state-and-the-streamablehttp-transport.en.md`](./05-state-and-the-streamablehttp-transport.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Phiên bản 2026-07-28 của đặc tả MCP đã loại bỏ session ID, nên mọi request đều hoạt động độc lập. Trên phiên bản 1 của MCP Python SDK — phiên bản mà khóa học này sử dụng — session và hai cờ trong bài học này vẫn hoạt động đúng như mô tả.

Hai cờ `stateless_http` và `json_response` trong MCP server kiểm soát những khía cạnh cốt lõi về cách server của bạn vận hành. Hiểu rõ khi nào và tại sao nên dùng chúng là điều rất quan trọng, đặc biệt nếu bạn dự định mở rộng quy mô (scale) server hoặc triển khai lên môi trường production.

## Khi nào bạn cần Stateless HTTP

Hãy hình dung bạn xây dựng một MCP server và nó trở nên phổ biến. Ban đầu, có thể chỉ có một vài client kết nối tới một server instance duy nhất:

Khi server phát triển lớn hơn, có thể có hàng nghìn client cố gắng kết nối cùng lúc. Việc chạy một server instance duy nhất sẽ không thể mở rộng để xử lý toàn bộ lưu lượng đó:

Giải pháp điển hình là mở rộng theo chiều ngang (horizontal scaling) — chạy nhiều server instance phía sau một load balancer:

Nhưng đây là lúc mọi thứ trở nên phức tạp. Hãy nhớ rằng các MCP client cần hai kết nối riêng biệt:

- Một kết nối GET SSE để nhận các request từ server gửi tới client

- Các POST request để gọi tool và nhận phản hồi

Khi dùng load balancer, các request này có thể bị điều hướng tới những server instance khác nhau. Nếu tool của bạn cần sử dụng Claude (thông qua sampling), server xử lý POST request sẽ phải phối hợp với server đang giữ kết nối GET SSE. Điều này tạo ra một bài toán phối hợp phức tạp giữa các server.

## Cách Stateless HTTP giải quyết vấn đề này

Việc thiết lập `stateless_http=True` giúp loại bỏ hoàn toàn bài toán phối hợp này, nhưng đi kèm với những đánh đổi đáng kể:

Khi bật stateless HTTP:

- **Client không nhận được session ID** — server không thể theo dõi từng client riêng lẻ

- **Không có request từ server tới client** — luồng GET SSE sẽ không khả dụng

- **Không có sampling** — không thể sử dụng Claude hoặc các mô hình AI khác

- **Không có báo cáo tiến độ** — không thể gửi cập nhật tiến độ trong các tác vụ chạy lâu

- **Không có subscription** — không thể thông báo cho client khi resource được cập nhật

Tuy nhiên, có một lợi ích: **client không cần bước khởi tạo (initialization) nữa**. Client có thể gửi request trực tiếp mà không cần quy trình bắt tay (handshake) ban đầu.

## Tìm hiểu về JSON Response

Cờ `json_response=True` đơn giản hơn — nó chỉ tắt tính năng streaming cho phản hồi của các POST request. Thay vì nhận nhiều thông điệp SSE trong lúc tool đang thực thi, bạn chỉ nhận kết quả cuối cùng dưới dạng JSON thuần túy.

Khi tắt streaming:

- Không có thông điệp tiến độ trung gian

- Không có dòng log trong quá trình thực thi

- Chỉ có kết quả cuối cùng của tool

## Khi nào nên dùng các cờ này

**Sử dụng stateless HTTP khi:**

- Bạn cần mở rộng theo chiều ngang với load balancer

- Bạn không cần giao tiếp từ server tới client

- Các tool của bạn không yêu cầu sampling mô hình AI

- Bạn muốn giảm thiểu chi phí duy trì kết nối (connection overhead)

**Sử dụng JSON response khi:**

- Bạn không cần phản hồi dạng streaming

- Bạn ưu tiên phản hồi HTTP đơn giản, không streaming

- Bạn đang tích hợp với các hệ thống kỳ vọng nhận JSON thuần túy

## Môi trường Development so với Production

Nếu bạn phát triển ở local bằng standard I/O transport nhưng dự định triển khai bằng HTTP transport, hãy kiểm thử với đúng loại transport bạn sẽ dùng trên production. Sự khác biệt về hành vi giữa chế độ stateful và stateless có thể rất lớn, và tốt hơn hết là phát hiện sớm các vấn đề trong quá trình phát triển thay vì sau khi đã triển khai.

Những cờ này làm thay đổi căn bản cách MCP server của bạn vận hành, vì vậy hãy lựa chọn chúng dựa trên nhu cầu cụ thể về khả năng mở rộng và tính năng của hệ thống.

#### Tải xuống

- [transport-http.zip](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/296285) *(tải từ trang bài học)*
