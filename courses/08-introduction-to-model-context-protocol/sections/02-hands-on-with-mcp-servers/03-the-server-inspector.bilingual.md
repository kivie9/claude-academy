# 2.3 — The server inspector
**Tiêu đề (VI):** Trình kiểm tra server
- **Khóa học:** Introduction to Model Context Protocol · **Chương 2:** Hands-on with MCP servers
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-model-context-protocol/296693
- **Bản tiếng Anh nguyên gốc:** [`03-the-server-inspector.en.md`](./03-the-server-inspector.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building MCP servers, you need a way to test your functionality without connecting to a full application. The Python MCP SDK includes a built-in browser-based inspector that lets you debug and test your server in real-time.

**VI:** Khi xây dựng các MCP server, bạn cần một cách để kiểm thử chức năng mà không phải kết nối với một ứng dụng hoàn chỉnh. Python MCP SDK tích hợp sẵn một trình kiểm tra chạy trên trình duyệt, cho phép bạn debug và kiểm thử server theo thời gian thực.

## Starting the Inspector
## Khởi động Inspector

> **EN:**
> First, make sure your Python environment is activated (check your project's README for the exact command). Then run the inspector with:

**VI:** Trước tiên, hãy đảm bảo môi trường Python của bạn đã được kích hoạt (kiểm tra file README của dự án để xem lệnh chính xác). Sau đó, chạy inspector bằng lệnh:

```
mcp dev mcp_server.py
```

> **EN:**
> This starts a development server and gives you a local URL, typically something like `http://127.0.0.1:6274`. Open this URL in your browser to access the MCP Inspector.

**VI:** Lệnh này sẽ khởi động một development server và cung cấp cho bạn một URL cục bộ, thường có dạng như `http://127.0.0.1:6274`. Mở URL này trong trình duyệt để truy cập MCP Inspector.

## Using the Inspector Interface
## Sử dụng giao diện Inspector

> **EN:**
> The inspector interface is actively being developed, so it may look different when you use it. However, the core functionality remains consistent. Look for these key elements:

**VI:** Giao diện của inspector đang được tích cực phát triển nên có thể trông hơi khác khi bạn sử dụng. Tuy nhiên, các chức năng cốt lõi vẫn giữ nguyên. Hãy tìm các thành phần chính sau:

> **EN:**
> - A **Connect** button to start your MCP server

**VI:** - Nút **Connect** để khởi động MCP server của bạn

> **EN:**
> - Navigation tabs for **Resources**, **Tools**, **Prompts**, and other features

**VI:** - Các tab điều hướng cho **Resources**, **Tools**, **Prompts** và các tính năng khác

> **EN:**
> - A tools listing and testing panel

**VI:** - Bảng liệt kê và kiểm thử các tool

> **EN:**
> Click the Connect button first to initialize your server. You'll see the connection status change from "Disconnected" to "Connected".

**VI:** Trước tiên, hãy nhấp vào nút Connect để khởi tạo server. Bạn sẽ thấy trạng thái kết nối chuyển từ "Disconnected" sang "Connected".

## Testing Your Tools
## Kiểm thử các tool của bạn

> **EN:**
> Navigate to the Tools section and click "List Tools" to see all available tools from your server. When you select a tool, the right panel shows its details and input fields.

**VI:** Chuyển đến mục Tools và nhấp vào "List Tools" để xem tất cả các tool khả dụng từ server của bạn. Khi bạn chọn một tool, bảng bên phải sẽ hiển thị thông tin chi tiết và các trường đầu vào của tool đó.

> **EN:**
> For example, to test a document reading tool:

**VI:** Ví dụ, để kiểm thử một tool đọc tài liệu:

> **EN:**
> - Select the `read_doc_contents` tool

**VI:** - Chọn tool `read_doc_contents`

> **EN:**
> - Enter a document ID (like "deposition.md")

**VI:** - Nhập ID tài liệu (chẳng hạn như "deposition.md")

> **EN:**
> - Click "Run Tool"

**VI:** - Nhấp vào "Run Tool"

> **EN:**
> - Check the results for success and expected output

**VI:** - Kiểm tra kết quả xem có thành công và trả về đúng đầu ra mong đợi hay không

> **EN:**
> The inspector shows both the success status and the actual returned data, making it easy to verify your tool works correctly.

**VI:** Inspector hiển thị cả trạng thái thành công lẫn dữ liệu thực tế được trả về, giúp bạn dễ dàng xác minh tool của mình hoạt động chính xác.

## Testing Tool Interactions
## Kiểm thử sự tương tác giữa các tool

> **EN:**
> You can test multiple tools in sequence to verify complex workflows. For instance, after using an edit tool to modify a document, immediately test the read tool to confirm the changes were applied correctly.

**VI:** Bạn có thể kiểm thử tuần tự nhiều tool để xác minh các quy trình phức tạp. Chẳng hạn, sau khi dùng tool chỉnh sửa để thay đổi nội dung một tài liệu, hãy kiểm thử ngay tool đọc để xác nhận các thay đổi đã được áp dụng chính xác.

> **EN:**
> The inspector maintains your server state between tool calls, so edits persist and you can verify the complete functionality of your MCP server.

**VI:** Inspector duy trì trạng thái server của bạn giữa các tool call, vì vậy các chỉnh sửa vẫn được lưu lại và bạn có thể kiểm chứng toàn bộ chức năng của MCP server.

## Development Workflow
## Quy trình phát triển

> **EN:**
> The MCP Inspector becomes an essential part of your development process. Instead of writing separate test scripts or connecting to full applications, you can:

**VI:** MCP Inspector trở thành một phần thiết yếu trong quy trình phát triển của bạn. Thay vì phải viết các script kiểm thử riêng biệt hoặc kết nối với các ứng dụng hoàn chỉnh, bạn có thể:

> **EN:**
> - Quickly iterate on tool implementations

**VI:** - Nhanh chóng lặp lại và cải tiến phần cài đặt các tool

> **EN:**
> - Test edge cases and error conditions

**VI:** - Kiểm thử các trường hợp biên (edge case) và điều kiện lỗi

> **EN:**
> - Verify tool interactions and state management

**VI:** - Xác minh sự tương tác giữa các tool và việc quản lý trạng thái

> **EN:**
> - Debug issues in real-time

**VI:** - Debug các sự cố theo thời gian thực

> **EN:**
> This immediate feedback loop makes MCP server development much more efficient and helps catch issues early in the development process.

**VI:** Vòng phản hồi tức thì này giúp việc phát triển MCP server hiệu quả hơn rất nhiều và hỗ trợ phát hiện sớm các lỗi trong quá trình phát triển.
