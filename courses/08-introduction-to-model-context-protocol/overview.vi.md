# Giới thiệu về Model Context Protocol
**Tên gốc (EN):** Introduction to Model Context Protocol

- **Mã khóa:** 08
- **Link khóa học gốc:** https://anthropic.skilljar.com/introduction-to-model-context-protocol
- **Nhóm chủ đề:** Model Context Protocol (MCP)
- **Nội dung:** **4 chương · 14 bài học**
- **Bản song ngữ:** [`overview.bilingual.md`](./overview.bilingual.md)

---

## Tóm tắt

Tìm hiểu cách xây dựng ứng dụng AI mô-đun hóa với MCP để kết nối Claude với các công cụ và nguồn dữ liệu bên ngoài

## Giới thiệu khóa học

Khóa học này trình bày về MCP — giao thức kết nối Claude với các dịch vụ và nguồn dữ liệu bên ngoài mà không cần viết tool schema thủ công. Bạn sẽ học cách xây dựng cả MCP server để cung cấp tool, resource và prompt, lẫn MCP client để khai thác chúng. Khóa học cũng bao gồm một dự án thực hành, nơi bạn triển khai hệ thống quản lý tài liệu bằng MCP.

## Mục tiêu học tập

- Sau khi hoàn thành khóa học này, bạn sẽ có thể:
- Hiểu rõ kiến trúc MCP và mô hình giao tiếp client-server
- Xây dựng các MCP server cung cấp tool bằng Python SDK
- Triển khai các MCP client để kết nối ứng dụng của bạn với MCP server
- Tạo resource để cung cấp dữ liệu và prompt cho các quy trình làm việc định sẵn
- Kiểm thử và gỡ lỗi MCP server bằng MCP Inspector
- Lựa chọn giữa tool, resource và prompt dựa trên mô hình kiểm soát
- Xử lý việc dọn dẹp tài nguyên và giao tiếp bất đồng bộ trong các bản triển khai MCP

## Yêu cầu kiến thức

- Có kinh nghiệm lập trình Python cơ bản
- Hiểu về mô hình async/await
- Quen thuộc với các khái niệm về API

## Đối tượng phù hợp

- Các kỹ sư muốn tích hợp Claude với công cụ và dịch vụ bên ngoài mà không phải viết quá nhiều mã tích hợp lặp lại (boilerplate)

## Đề cương chi tiết

### Chương 1: Giới thiệu (3 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 1.1 | Chào mừng đến với khóa học | Welcome to the course | [`Đọc tiếng Việt`](./sections/01-introduction/01-welcome-to-the-course.vi.md) |
| 1.2 | Giới thiệu về MCP | Introducing MCP | [`Đọc tiếng Việt`](./sections/01-introduction/02-introducing-mcp.vi.md) |
| 1.3 | Các MCP client | MCP clients | [`Đọc tiếng Việt`](./sections/01-introduction/03-mcp-clients.vi.md) |

### Chương 2: Thực hành với MCP server (4 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 2.1 | Thiết lập dự án | Project setup | [`Đọc tiếng Việt`](./sections/02-hands-on-with-mcp-servers/01-project-setup.vi.md) |
| 2.2 | Định nghĩa tool với MCP | Defining tools with MCP | [`Đọc tiếng Việt`](./sections/02-hands-on-with-mcp-servers/02-defining-tools-with-mcp.vi.md) |
| 2.3 | Trình kiểm tra server | The server inspector | [`Đọc tiếng Việt`](./sections/02-hands-on-with-mcp-servers/03-the-server-inspector.vi.md) |
| 2.4 | Khảo sát mức độ hài lòng về khóa học | Course satisfaction survey | [`Đọc tiếng Việt`](./sections/02-hands-on-with-mcp-servers/04-course-satisfaction-survey.vi.md) |

### Chương 3: Kết nối với MCP client (5 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 3.1 | Triển khai client | Implementing a client | [`Đọc tiếng Việt`](./sections/03-connecting-with-mcp-clients/01-implementing-a-client.vi.md) |
| 3.2 | Định nghĩa resources | Defining resources | [`Đọc tiếng Việt`](./sections/03-connecting-with-mcp-clients/02-defining-resources.vi.md) |
| 3.3 | Truy cập resources | Accessing resources | [`Đọc tiếng Việt`](./sections/03-connecting-with-mcp-clients/03-accessing-resources.vi.md) |
| 3.4 | Định nghĩa prompt | Defining prompts | [`Đọc tiếng Việt`](./sections/03-connecting-with-mcp-clients/04-defining-prompts.vi.md) |
| 3.5 | Prompt trong client | Prompts in the client | [`Đọc tiếng Việt`](./sections/03-connecting-with-mcp-clients/05-prompts-in-the-client.vi.md) |

### Chương 4: Đánh giá và tổng kết (2 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 4.1 | Bài đánh giá cuối khóa về MCP | Final assessment on MCP | [`Đọc tiếng Việt`](./sections/04-assessment-and-wrap-up/01-final-assessment-on-mcp.vi.md) |
| 4.2 | Ôn tập MCP | MCP review | [`Đọc tiếng Việt`](./sections/04-assessment-and-wrap-up/02-mcp-review.vi.md) |
