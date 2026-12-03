# 3.5 — State and the StreamableHTTP transport
**Tiêu đề (VI):** Trạng thái và StreamableHTTP transport
- **Khóa học:** Model Context Protocol: Advanced Topics · **Chương 3:** Transports and communication
- **Link bài học gốc:** https://academy.claude.com/courses/model-context-protocol-advanced-topics/state-and-the-streamablehttp-transport
- **Bản tiếng Anh nguyên gốc:** [`05-state-and-the-streamablehttp-transport.en.md`](./05-state-and-the-streamablehttp-transport.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> The 2026-07-28 revision of the MCP specification drops session IDs, so every request stands alone there. On version 1 of the MCP Python SDK, which this course uses, sessions and the two flags in this lesson still work as described.

**Bản dịch ghi chú cập nhật (VI):** Phiên bản 2026-07-28 của đặc tả MCP đã loại bỏ session ID, nên mọi request đều hoạt động độc lập. Trên phiên bản 1 của MCP Python SDK — phiên bản mà khóa học này sử dụng — session và hai cờ trong bài học này vẫn hoạt động đúng như mô tả.

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> The `stateless_http` and `json_response` flags in MCP servers control fundamental aspects of how your server behaves. Understanding when and why to use them is crucial, especially if you're planning to scale your server or deploy it in production.

**VI:** Hai cờ `stateless_http` và `json_response` trong MCP server kiểm soát những khía cạnh cốt lõi về cách server của bạn vận hành. Hiểu rõ khi nào và tại sao nên dùng chúng là điều rất quan trọng, đặc biệt nếu bạn dự định mở rộng quy mô (scale) server hoặc triển khai lên môi trường production.

## When You Need Stateless HTTP
## Khi nào bạn cần Stateless HTTP

> **EN:**
> Imagine you build an MCP server that becomes popular. Initially, you might have just a few clients connecting to a single server instance:

**VI:** Hãy hình dung bạn xây dựng một MCP server và nó trở nên phổ biến. Ban đầu, có thể chỉ có một vài client kết nối tới một server instance duy nhất:

> **EN:**
> As your server grows, you might have thousands of clients trying to connect. Running a single server instance won't scale to handle all that traffic:

**VI:** Khi server phát triển lớn hơn, có thể có hàng nghìn client cố gắng kết nối cùng lúc. Việc chạy một server instance duy nhất sẽ không thể mở rộng để xử lý toàn bộ lưu lượng đó:

> **EN:**
> The typical solution is horizontal scaling - running multiple server instances behind a load balancer:

**VI:** Giải pháp điển hình là mở rộng theo chiều ngang (horizontal scaling) — chạy nhiều server instance phía sau một load balancer:

> **EN:**
> But here's where things get complicated. Remember that MCP clients need two separate connections:

**VI:** Nhưng đây là lúc mọi thứ trở nên phức tạp. Hãy nhớ rằng các MCP client cần hai kết nối riêng biệt:

> **EN:**
> - A GET SSE connection for receiving server-to-client requests

**VI:** - Một kết nối GET SSE để nhận các request từ server gửi tới client

> **EN:**
> - POST requests for calling tools and receiving responses

**VI:** - Các POST request để gọi tool và nhận phản hồi

> **EN:**
> With a load balancer, these requests might get routed to different server instances. If your tool needs to use Claude (through sampling), the server handling the POST request would need to coordinate with the server handling the GET SSE connection. This creates a complex coordination problem between servers.

**VI:** Khi dùng load balancer, các request này có thể bị điều hướng tới những server instance khác nhau. Nếu tool của bạn cần sử dụng Claude (thông qua sampling), server xử lý POST request sẽ phải phối hợp với server đang giữ kết nối GET SSE. Điều này tạo ra một bài toán phối hợp phức tạp giữa các server.

## How Stateless HTTP Solves This
## Cách Stateless HTTP giải quyết vấn đề này

> **EN:**
> Setting `stateless_http=True` eliminates this coordination problem, but with significant trade-offs:

**VI:** Việc thiết lập `stateless_http=True` giúp loại bỏ hoàn toàn bài toán phối hợp này, nhưng đi kèm với những đánh đổi đáng kể:

> **EN:**
> When stateless HTTP is enabled:

**VI:** Khi bật stateless HTTP:

> **EN:**
> - **Clients don't get session IDs** - the server can't track individual clients

**VI:** - **Client không nhận được session ID** — server không thể theo dõi từng client riêng lẻ

> **EN:**
> - **No server-to-client requests** - the GET SSE pathway becomes unavailable

**VI:** - **Không có request từ server tới client** — luồng GET SSE sẽ không khả dụng

> **EN:**
> - **No sampling** - can't use Claude or other AI models

**VI:** - **Không có sampling** — không thể sử dụng Claude hoặc các mô hình AI khác

> **EN:**
> - **No progress reports** - can't send progress updates during long operations

**VI:** - **Không có báo cáo tiến độ** — không thể gửi cập nhật tiến độ trong các tác vụ chạy lâu

> **EN:**
> - **No subscriptions** - can't notify clients about resource updates

**VI:** - **Không có subscription** — không thể thông báo cho client khi resource được cập nhật

> **EN:**
> However, there's one benefit: **client initialization is no longer required**. Clients can make requests directly without the initial handshake process.

**VI:** Tuy nhiên, có một lợi ích: **client không cần bước khởi tạo (initialization) nữa**. Client có thể gửi request trực tiếp mà không cần quy trình bắt tay (handshake) ban đầu.

## Understanding JSON Response
## Tìm hiểu về JSON Response

> **EN:**
> The `json_response=True` flag is simpler - it just disables streaming for POST request responses. Instead of getting multiple SSE messages as a tool executes, you get only the final result as plain JSON.

**VI:** Cờ `json_response=True` đơn giản hơn — nó chỉ tắt tính năng streaming cho phản hồi của các POST request. Thay vì nhận nhiều thông điệp SSE trong lúc tool đang thực thi, bạn chỉ nhận kết quả cuối cùng dưới dạng JSON thuần túy.

> **EN:**
> With streaming disabled:

**VI:** Khi tắt streaming:

> **EN:**
> - No intermediate progress messages

**VI:** - Không có thông điệp tiến độ trung gian

> **EN:**
> - No log statements during execution

**VI:** - Không có dòng log trong quá trình thực thi

> **EN:**
> - Just the final tool result

**VI:** - Chỉ có kết quả cuối cùng của tool

## When to Use These Flags
## Khi nào nên dùng các cờ này

> **EN:**
> **Use stateless HTTP when:**

**VI:** **Sử dụng stateless HTTP khi:**

> **EN:**
> - You need horizontal scaling with load balancers

**VI:** - Bạn cần mở rộng theo chiều ngang với load balancer

> **EN:**
> - You don't need server-to-client communication

**VI:** - Bạn không cần giao tiếp từ server tới client

> **EN:**
> - Your tools don't require AI model sampling

**VI:** - Các tool của bạn không yêu cầu sampling mô hình AI

> **EN:**
> - You want to minimize connection overhead

**VI:** - Bạn muốn giảm thiểu chi phí duy trì kết nối (connection overhead)

> **EN:**
> **Use JSON response when:**

**VI:** **Sử dụng JSON response khi:**

> **EN:**
> - You don't need streaming responses

**VI:** - Bạn không cần phản hồi dạng streaming

> **EN:**
> - You prefer simpler, non-streaming HTTP responses

**VI:** - Bạn ưu tiên phản hồi HTTP đơn giản, không streaming

> **EN:**
> - You're integrating with systems that expect plain JSON

**VI:** - Bạn đang tích hợp với các hệ thống kỳ vọng nhận JSON thuần túy

## Development vs Production
## Môi trường Development so với Production

> **EN:**
> If you're developing locally with standard I/O transport but planning to deploy with HTTP transport, test with the same transport you'll use in production. The behavior differences between stateful and stateless modes can be significant, and it's better to catch any issues during development rather than after deployment.

**VI:** Nếu bạn phát triển ở local bằng standard I/O transport nhưng dự định triển khai bằng HTTP transport, hãy kiểm thử với đúng loại transport bạn sẽ dùng trên production. Sự khác biệt về hành vi giữa chế độ stateful và stateless có thể rất lớn, và tốt hơn hết là phát hiện sớm các vấn đề trong quá trình phát triển thay vì sau khi đã triển khai.

> **EN:**
> These flags fundamentally change how your MCP server operates, so choose them based on your specific scaling and functionality requirements.

**VI:** Những cờ này làm thay đổi căn bản cách MCP server của bạn vận hành, vì vậy hãy lựa chọn chúng dựa trên nhu cầu cụ thể về khả năng mở rộng và tính năng của hệ thống.

#### Downloads
#### Tải xuống

> **EN:**
> - [transport-http.zip](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/296285) *(tải từ trang bài học)*

**VI:** - [transport-http.zip](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/296285) *(tải từ trang bài học)*
