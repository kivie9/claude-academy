# 3.1 — Implementing a client
**Tiêu đề (VI):** Triển khai client
- **Khóa học:** Introduction to Model Context Protocol · **Chương 3:** Connecting with MCP clients
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-model-context-protocol/296696
- **Bản tiếng Anh nguyên gốc:** [`01-implementing-a-client.en.md`](./01-implementing-a-client.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Now that we have our MCP server working, it's time to build the client side. The client is what allows our application code to communicate with the MCP server and access its functionality.

**VI:** Giờ thì MCP server đã hoạt động ổn định, đã đến lúc chúng ta xây dựng phía client. Client là thành phần giúp mã nguồn ứng dụng giao tiếp với MCP server và truy cập các chức năng của nó.

## Understanding the Client Architecture
## Tìm hiểu kiến trúc Client

> **EN:**
> In most real-world projects, you'll either implement an MCP client or an MCP server - not both. We're building both in this project just so you can see how they work together.

**VI:** Trong hầu hết dự án thực tế, bạn sẽ chỉ triển khai MCP client hoặc MCP server — chứ không phải cả hai. Trong dự án này, chúng ta xây dựng cả hai chỉ để bạn thấy được cách chúng phối hợp với nhau.

> **EN:**
> The MCP client consists of two main components:

**VI:** MCP client gồm hai thành phần chính:

> **EN:**
> - **MCP Client** - A custom class we create to make using the session easier

**VI:** - **MCP Client** - Một lớp tùy chỉnh do chúng ta tạo để việc sử dụng session dễ dàng hơn

> **EN:**
> - **Client Session** - The actual connection to the server (part of the MCP Python SDK)

**VI:** - **Client Session** - Kết nối thực tế tới server (thuộc MCP Python SDK)

> **EN:**
> The client session requires careful resource management - we need to properly clean up connections when we're done. That's why we wrap it in our own class that handles all the cleanup automatically.

**VI:** Client session đòi hỏi quản lý tài nguyên cẩn thận — chúng ta cần dọn dẹp kết nối đúng cách sau khi dùng xong. Đó là lý do chúng ta bọc nó trong một lớp riêng để tự động xử lý toàn bộ việc dọn dẹp.

## How the Client Fits Into Our Application
## Vai trò của Client trong ứng dụng

> **EN:**
> Remember our application flow diagram? The client is what enables our code to interact with the MCP server at two key points:

**VI:** Bạn còn nhớ sơ đồ luồng ứng dụng của chúng ta chứ? Client chính là thành phần giúp mã nguồn tương tác với MCP server tại hai điểm then chốt:

> **EN:**
> Our CLI code uses the client to:

**VI:** Mã nguồn CLI của chúng ta sử dụng client để:

> **EN:**
> - Get a list of available tools to send to Claude

**VI:** - Lấy danh sách các tool khả dụng để gửi cho Claude

> **EN:**
> - Execute tools when Claude requests them

**VI:** - Thực thi các tool khi Claude yêu cầu

## Implementing Core Client Functions
## Triển khai các hàm cốt lõi của Client

> **EN:**
> We need to implement two essential functions: `list_tools()` and `call_tool()`.

**VI:** Chúng ta cần triển khai hai hàm thiết yếu: `list_tools()` và `call_tool()`.

### List Tools Function
### Hàm List Tools

> **EN:**
> This function gets all available tools from the MCP server:

**VI:** Hàm này lấy toàn bộ các tool khả dụng từ MCP server:

```
async def list_tools(self) -> list[types.Tool]:
    result = await self.session().list_tools()
    return result.tools
```

> **EN:**
> It's straightforward - we access our session (the connection to the server), call the built-in `list_tools()` method, and return the tools from the result.

**VI:** Cách hoạt động rất đơn giản — chúng ta truy cập vào session (kết nối tới server), gọi phương thức tích hợp sẵn `list_tools()`, rồi trả về các tool từ kết quả.

### Call Tool Function
### Hàm Call Tool

> **EN:**
> This function executes a specific tool on the server:

**VI:** Hàm này thực thi một tool cụ thể trên server:

```
async def call_tool(
    self, tool_name: str, tool_input: dict
) -> types.CallToolResult | None:
    return await self.session().call_tool(tool_name, tool_input)
```

> **EN:**
> We pass the tool name and input parameters (provided by Claude) to the server and return the result.

**VI:** Chúng ta truyền tên tool và các tham số đầu vào (do Claude cung cấp) tới server rồi trả về kết quả.

## Testing the Client
## Kiểm thử Client

> **EN:**
> The client file includes a simple test harness at the bottom. You can run it directly to verify everything works:

**VI:** Tệp client có sẵn một bộ kiểm thử đơn giản ở cuối tệp. Bạn có thể chạy trực tiếp để xác nhận mọi thứ hoạt động bình thường:

```
uv run mcp_client.py
```

> **EN:**
> This will connect to your MCP server and print out the available tools. You should see output showing your tool definitions, including descriptions and input schemas.

**VI:** Lệnh này sẽ kết nối tới MCP server của bạn và in ra các tool khả dụng. Bạn sẽ thấy đầu ra hiển thị các định nghĩa tool, bao gồm mô tả và input schema.

## Putting It All Together
## Ghép nối toàn bộ luồng

> **EN:**
> Once the client functions are implemented, you can test the complete flow by running your main application:

**VI:** Sau khi triển khai xong các hàm của client, bạn có thể kiểm thử toàn bộ luồng bằng cách chạy ứng dụng chính:

```
uv run main.py
```

> **EN:**
> Try asking: "What is the contents of the report.pdf document?"

**VI:** Hãy thử hỏi: "Nội dung của tài liệu report.pdf là gì?"

> **EN:**
> Here's what happens behind the scenes:

**VI:** Đây là những gì diễn ra ở hậu trường:

> **EN:**
> - Your application uses the client to get available tools

**VI:** - Ứng dụng của bạn dùng client để lấy các tool khả dụng

> **EN:**
> - These tools are sent to Claude along with your question

**VI:** - Các tool này được gửi tới Claude cùng với câu hỏi của bạn

> **EN:**
> - Claude decides to use the read_doc_contents tool

**VI:** - Claude quyết định sử dụng tool read_doc_contents

> **EN:**
> - Your application uses the client to execute that tool

**VI:** - Ứng dụng của bạn dùng client để thực thi tool đó

> **EN:**
> - The result is returned to Claude, who then responds to you

**VI:** - Kết quả được trả về cho Claude, rồi Claude phản hồi lại bạn

> **EN:**
> The client acts as the bridge between your application logic and the MCP server's functionality, making it easy to integrate powerful tools into your AI workflows.

**VI:** Client đóng vai trò là cầu nối giữa logic ứng dụng của bạn và các chức năng của MCP server, giúp bạn dễ dàng tích hợp những tool mạnh mẽ vào các quy trình AI của mình.
