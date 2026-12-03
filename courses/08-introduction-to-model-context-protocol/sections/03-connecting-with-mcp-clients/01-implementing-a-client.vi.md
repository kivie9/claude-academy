# 3.1 — Triển khai client

- **Khóa học:** Giới thiệu về Model Context Protocol · **Chương 3:** Kết nối với MCP client
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-model-context-protocol/296696
- **Bản tiếng Anh gốc:** [`01-implementing-a-client.en.md`](./01-implementing-a-client.en.md)

---

Giờ thì MCP server đã hoạt động ổn định, đã đến lúc chúng ta xây dựng phía client. Client là thành phần giúp mã nguồn ứng dụng giao tiếp với MCP server và truy cập các chức năng của nó.

## Tìm hiểu kiến trúc Client

Trong hầu hết dự án thực tế, bạn sẽ chỉ triển khai MCP client hoặc MCP server — chứ không phải cả hai. Trong dự án này, chúng ta xây dựng cả hai chỉ để bạn thấy được cách chúng phối hợp với nhau.

MCP client gồm hai thành phần chính:

- **MCP Client** - Một lớp tùy chỉnh do chúng ta tạo để việc sử dụng session dễ dàng hơn

- **Client Session** - Kết nối thực tế tới server (thuộc MCP Python SDK)

Client session đòi hỏi quản lý tài nguyên cẩn thận — chúng ta cần dọn dẹp kết nối đúng cách sau khi dùng xong. Đó là lý do chúng ta bọc nó trong một lớp riêng để tự động xử lý toàn bộ việc dọn dẹp.

## Vai trò của Client trong ứng dụng

Bạn còn nhớ sơ đồ luồng ứng dụng của chúng ta chứ? Client chính là thành phần giúp mã nguồn tương tác với MCP server tại hai điểm then chốt:

Mã nguồn CLI của chúng ta sử dụng client để:

- Lấy danh sách các tool khả dụng để gửi cho Claude

- Thực thi các tool khi Claude yêu cầu

## Triển khai các hàm cốt lõi của Client

Chúng ta cần triển khai hai hàm thiết yếu: `list_tools()` và `call_tool()`.

### Hàm List Tools

Hàm này lấy toàn bộ các tool khả dụng từ MCP server:

```
async def list_tools(self) -> list[types.Tool]:
    result = await self.session().list_tools()
    return result.tools
```

Cách hoạt động rất đơn giản — chúng ta truy cập vào session (kết nối tới server), gọi phương thức tích hợp sẵn `list_tools()`, rồi trả về các tool từ kết quả.

### Hàm Call Tool

Hàm này thực thi một tool cụ thể trên server:

```
async def call_tool(
    self, tool_name: str, tool_input: dict
) -> types.CallToolResult | None:
    return await self.session().call_tool(tool_name, tool_input)
```

Chúng ta truyền tên tool và các tham số đầu vào (do Claude cung cấp) tới server rồi trả về kết quả.

## Kiểm thử Client

Tệp client có sẵn một bộ kiểm thử đơn giản ở cuối tệp. Bạn có thể chạy trực tiếp để xác nhận mọi thứ hoạt động bình thường:

```
uv run mcp_client.py
```

Lệnh này sẽ kết nối tới MCP server của bạn và in ra các tool khả dụng. Bạn sẽ thấy đầu ra hiển thị các định nghĩa tool, bao gồm mô tả và input schema.

## Ghép nối toàn bộ luồng

Sau khi triển khai xong các hàm của client, bạn có thể kiểm thử toàn bộ luồng bằng cách chạy ứng dụng chính:

```
uv run main.py
```

Hãy thử hỏi: "Nội dung của tài liệu report.pdf là gì?"

Đây là những gì diễn ra ở hậu trường:

- Ứng dụng của bạn dùng client để lấy các tool khả dụng

- Các tool này được gửi tới Claude cùng với câu hỏi của bạn

- Claude quyết định sử dụng tool read_doc_contents

- Ứng dụng của bạn dùng client để thực thi tool đó

- Kết quả được trả về cho Claude, rồi Claude phản hồi lại bạn

Client đóng vai trò là cầu nối giữa logic ứng dụng của bạn và các chức năng của MCP server, giúp bạn dễ dàng tích hợp những tool mạnh mẽ vào các quy trình AI của mình.
