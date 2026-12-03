# 1.3 — MCP clients
**Tiêu đề (VI):** Các MCP client
- **Khóa học:** Introduction to Model Context Protocol · **Chương 1:** Introduction
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-model-context-protocol/296690
- **Bản tiếng Anh nguyên gốc:** [`03-mcp-clients.en.md`](./03-mcp-clients.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> The MCP client serves as the communication bridge between your server and MCP servers. It's your access point to all the tools that an MCP server provides, handling the message exchange and protocol details so your application doesn't have to.

**VI:** MCP client đóng vai trò là cầu nối giao tiếp giữa server của bạn và các MCP server. Đây là điểm truy cập vào toàn bộ các tool mà một MCP server cung cấp, giúp xử lý việc trao đổi thông điệp và các chi tiết giao thức để ứng dụng của bạn không phải tự lo liệu phần này.

## Transport Agnostic Communication
## Giao tiếp không phụ thuộc tầng truyền tải (Transport Agnostic)

> **EN:**
> One of MCP's key strengths is being transport agnostic - a fancy way of saying the client and server can communicate over different protocols depending on your setup.

**VI:** Một trong những thế mạnh cốt lõi của MCP là khả năng không phụ thuộc vào giao thức truyền tải (transport agnostic) — cách nói ngắn gọn để chỉ việc client và server có thể giao tiếp qua nhiều giao thức khác nhau tùy vào thiết lập của bạn.

> **EN:**
> The most common setup runs both the MCP client and server on the same machine, communicating through standard input/output. But you can also connect them over:

**VI:** Thiết lập phổ biến nhất là chạy cả MCP client và server trên cùng một máy, giao tiếp qua luồng nhập/xuất chuẩn (standard input/output). Tuy nhiên, bạn cũng có thể kết nối chúng qua:

> **EN:**
> - HTTP

**VI:** - HTTP

> **EN:**
> - WebSockets

**VI:** - WebSockets

> **EN:**
> - Various other network protocols

**VI:** - Nhiều giao thức mạng khác

## MCP Message Types
## Các loại thông điệp MCP

> **EN:**
> Once connected, the client and server exchange specific message types defined in the MCP specification. The main ones you'll work with are:

**VI:** Sau khi kết nối, client và server sẽ trao đổi các loại thông điệp cụ thể được định nghĩa trong đặc tả MCP. Những loại chính bạn sẽ làm việc cùng gồm:

> **EN:**
> **ListToolsRequest/ListToolsResult:** The client asks the server "what tools do you provide?" and gets back a list of available tools.

**VI:** **ListToolsRequest/ListToolsResult:** Client hỏi server "bạn cung cấp những tool nào?" và nhận lại danh sách các tool khả dụng.

> **EN:**
> **CallToolRequest/CallToolResult:** The client asks the server to run a specific tool with given arguments, then receives the results.

**VI:** **CallToolRequest/CallToolResult:** Client yêu cầu server chạy một tool cụ thể với các tham số cho trước, sau đó nhận về kết quả.

## How It All Works Together
## Cách mọi thứ phối hợp với nhau

> **EN:**
> Here's a complete example showing how a user query flows through the entire system - from your server, through the MCP client, to external services like GitHub, and back to Claude.

**VI:** Dưới đây là một ví dụ hoàn chỉnh minh họa cách một truy vấn của người dùng đi xuyên suốt toàn bộ hệ thống — từ server của bạn, qua MCP client, đến các dịch vụ bên ngoài như GitHub, rồi quay trở lại Claude.

> **EN:**
> Let's say a user asks "What repositories do I have?" Here's the step-by-step flow:

**VI:** Giả sử người dùng hỏi "Tôi đang có những repository nào?". Luồng xử lý từng bước sẽ diễn ra như sau:

> **EN:**
> - **User Query:** The user submits their question to your server

**VI:** - **Truy vấn từ người dùng:** Người dùng gửi câu hỏi đến server của bạn

> **EN:**
> - **Tool Discovery:** Your server needs to know what tools are available to send to Claude

**VI:** - **Khám phá tool:** Server của bạn cần biết có những tool nào khả dụng để gửi cho Claude

> **EN:**
> - **List Tools Exchange:** Your server asks the MCP client for available tools

**VI:** - **Trao đổi danh sách tool:** Server của bạn yêu cầu MCP client cung cấp các tool khả dụng

> **EN:**
> - **MCP Communication:** The MCP client sends a `ListToolsRequest` to the MCP server and receives a `ListToolsResult`

**VI:** - **Giao tiếp MCP:** MCP client gửi một `ListToolsRequest` đến MCP server và nhận về `ListToolsResult`

> **EN:**
> - **Claude Request:** Your server sends the user's query plus the available tools to Claude

**VI:** - **Gửi yêu cầu đến Claude:** Server của bạn gửi câu hỏi của người dùng kèm các tool khả dụng cho Claude

> **EN:**
> - **Tool Use Decision:** Claude decides it needs to call a tool to answer the question

**VI:** - **Quyết định dùng tool:** Claude quyết định cần gọi một tool để trả lời câu hỏi

> **EN:**
> - **Tool Execution Request:** Your server asks the MCP client to run the tool Claude specified

**VI:** - **Yêu cầu thực thi tool:** Server của bạn yêu cầu MCP client chạy tool mà Claude đã chỉ định

> **EN:**
> - **External API Call:** The MCP client sends a `CallToolRequest` to the MCP server, which makes the actual GitHub API call

**VI:** - **Gọi API bên ngoài:** MCP client gửi một `CallToolRequest` đến MCP server, nơi trực tiếp thực hiện lệnh gọi GitHub API

> **EN:**
> - **Results Flow Back:** GitHub responds with repository data, which flows back through the MCP server as a `CallToolResult`

**VI:** - **Trả kết quả về:** GitHub phản hồi dữ liệu repository, sau đó dữ liệu này đi ngược lại qua MCP server dưới dạng `CallToolResult`

> **EN:**
> - **Tool Result to Claude:** Your server sends the tool results back to Claude

**VI:** - **Gửi kết quả tool cho Claude:** Server của bạn gửi kết quả từ tool trở lại cho Claude

> **EN:**
> - **Final Response:** Claude formulates a final answer using the repository data

**VI:** - **Phản hồi cuối cùng:** Claude tổng hợp câu trả lời hoàn chỉnh dựa trên dữ liệu repository

> **EN:**
> - **User Gets Answer:** Your server delivers Claude's response back to the user

**VI:** - **Người dùng nhận câu trả lời:** Server của bạn chuyển phản hồi của Claude về cho người dùng

> **EN:**
> Yes, this flow involves many steps, but each component has a clear responsibility. The MCP client abstracts away the complexity of server communication, letting you focus on your application logic while still getting access to powerful external tools and data sources.

**VI:** Đúng là luồng xử lý này gồm nhiều bước, nhưng mỗi thành phần đều có trách nhiệm rõ ràng. MCP client đóng gói và ẩn đi sự phức tạp của việc giao tiếp với server, giúp bạn tập trung vào logic ứng dụng của mình mà vẫn tiếp cận được các tool và nguồn dữ liệu bên ngoài mạnh mẽ.

> **EN:**
> Understanding this flow is crucial because you'll see all these pieces when building your own MCP clients and servers in the upcoming sections.

**VI:** Việc nắm vững luồng hoạt động này rất quan trọng vì bạn sẽ bắt gặp tất cả những thành phần này khi tự xây dựng các MCP client và server trong các phần tiếp theo.
