# Model Context Protocol: Các chủ đề nâng cao
**Tên gốc (EN):** Model Context Protocol: Advanced Topics

- **Mã khóa:** 11
- **Link khóa học gốc:** https://anthropic.skilljar.com/model-context-protocol-advanced-topics
- **Nhóm chủ đề:** Model Context Protocol (MCP)
- **Nội dung:** **4 chương · 15 bài học**
- **Bản song ngữ:** [`overview.bilingual.md`](./overview.bilingual.md)

---

## Tóm tắt

Tìm hiểu chuyên sâu các tính năng nâng cao của MCP như sampling, thông báo và cách triển khai transport

## Giới thiệu khóa học

Khóa học này đi sâu vào cách triển khai kỹ thuật cho MCP server và MCP client, từ cơ chế truyền thông điệp cơ bản đến các chiến lược triển khai ở môi trường production. Bạn sẽ học cách MCP giúp các mô hình ngôn ngữ như Claude tương tác với công cụ và nguồn dữ liệu bên ngoài thông qua giao thức, transport và định dạng thông điệp được chuẩn hóa.

## Mục tiêu học tập

- Sau khi hoàn thành khóa học này, bạn sẽ có thể:
- Triển khai MCP server với các hàm công cụ, logging và thông báo tiến độ
- Xử lý giao tiếp hai chiều giữa MCP client và MCP server
- Cấu hình quyền truy cập hệ thống tệp bằng mô hình phân quyền roots
- Làm việc với cả transport stdio và HTTP cho triển khai cục bộ lẫn từ xa
- Triển khai sampling callback để cho phép server chủ động gửi yêu cầu tới LLM
- Debug luồng thông điệp thông qua các loại thông điệp JSON-RPC
- Triển khai MCP server có khả năng mở rộng bằng cấu hình HTTP phi trạng thái (stateless)
- Khắc phục các sự cố thường gặp khi chuyển từ môi trường phát triển lên production

## Yêu cầu kiến thức

- Hiểu biết cơ bản về MCP server và MCP client
- Quen thuộc với các mô hình lập trình bất đồng bộ (async)

## Đối tượng phù hợp

- Các kỹ sư xây dựng MCP server ở môi trường production cần nắm vững các tính năng nâng cao của giao thức

## Đề cương chi tiết

### Chương 1: Giới thiệu (1 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 1.1 | Bắt đầu thôi! | Let's get started! | [`Đọc tiếng Việt`](./sections/01-introduction/01-let-s-get-started.vi.md) |

### Chương 2: Các tính năng cốt lõi của MCP (7 bài)

Tìm hiểu các tính năng nâng cao giúp MCP server mạnh mẽ hơn. Bao gồm sử dụng sampling để chuyển chi phí AI sang phía client, triển khai thông báo tiến độ nhằm cải thiện trải nghiệm người dùng (UX), và dùng roots để xử lý quyền truy cập tệp một cách an toàn.

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 2.1 | Sampling | Sampling | [`Đọc tiếng Việt`](./sections/02-core-mcp-features/01-sampling.vi.md) |
| 2.2 | Hướng dẫn chi tiết về Sampling | Sampling walkthrough | [`Đọc tiếng Việt`](./sections/02-core-mcp-features/02-sampling-walkthrough.vi.md) |
| 2.3 | Thông báo log và tiến độ | Log and progress notifications | [`Đọc tiếng Việt`](./sections/02-core-mcp-features/03-log-and-progress-notifications.vi.md) |
| 2.4 | Hướng dẫn thực hành Notifications | Notifications walkthrough | [`Đọc tiếng Việt`](./sections/02-core-mcp-features/04-notifications-walkthrough.vi.md) |
| 2.5 | Roots (Thư mục gốc) | Roots | [`Đọc tiếng Việt`](./sections/02-core-mcp-features/05-roots.vi.md) |
| 2.6 | Hướng dẫn chi tiết về Roots | Roots walkthrough | [`Đọc tiếng Việt`](./sections/02-core-mcp-features/06-roots-walkthrough.vi.md) |
| 2.7 | Khảo sát | Survey | [`Đọc tiếng Việt`](./sections/02-core-mcp-features/07-survey.vi.md) |

### Chương 3: Transport và giao tiếp (5 bài)

Hiểu cách thông điệp MCP luân chuyển giữa client và server. Khám phá giao thức thông điệp JSON, transport STDIO cho phát triển cục bộ, và những điểm phức tạp của StreamableHTTP, bao gồm khi nào cần đánh đổi tính năng để lấy khả năng mở rộng.

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 3.1 | Các loại thông điệp JSON | JSON message types | [`Đọc tiếng Việt`](./sections/03-transports-and-communication/01-json-message-types.vi.md) |
| 3.2 | Transport STDIO | The STDIO transport | [`Đọc tiếng Việt`](./sections/03-transports-and-communication/02-the-stdio-transport.vi.md) |
| 3.3 | Transport StreamableHTTP | The StreamableHTTP transport | [`Đọc tiếng Việt`](./sections/03-transports-and-communication/03-the-streamablehttp-transport.vi.md) |
| 3.4 | Tìm hiểu sâu về StreamableHTTP | StreamableHTTP in depth | [`Đọc tiếng Việt`](./sections/03-transports-and-communication/04-streamablehttp-in-depth.vi.md) |
| 3.5 | Trạng thái và StreamableHTTP transport | State and the StreamableHTTP transport | [`Đọc tiếng Việt`](./sections/03-transports-and-communication/05-state-and-the-streamablehttp-transport.vi.md) |

### Chương 4: Đánh giá và các bước tiếp theo (2 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 4.1 | Đánh giá về các khái niệm MCP | Assessment on MCP concepts | [`Đọc tiếng Việt`](./sections/04-assessment-and-next-steps/01-assessment-on-mcp-concepts.vi.md) |
| 4.2 | Tổng kết | Wrapping up | [`Đọc tiếng Việt`](./sections/04-assessment-and-next-steps/02-wrapping-up.vi.md) |
