# 3.1 — JSON message types
**Tiêu đề (VI):** Các loại thông điệp JSON
- **Khóa học:** Model Context Protocol: Advanced Topics · **Chương 3:** Transports and communication
- **Link bài học gốc:** https://academy.claude.com/courses/model-context-protocol-advanced-topics/json-message-types
- **Bản tiếng Anh nguyên gốc:** [`01-json-message-types.en.md`](./01-json-message-types.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> This lesson describes MCP messages as they worked before the 2026-07-28 revision of the specification. In that revision servers no longer start requests of their own. Servers and clients built on version 1 of the MCP Python SDK, which this course uses, still work as described here.

**Bản dịch ghi chú cập nhật (VI):** Bài học này mô tả các thông điệp MCP theo cách hoạt động trước bản sửa đổi đặc tả ngày 2026-07-28. Trong bản sửa đổi đó, các server không còn tự khởi tạo request của riêng mình nữa. Tuy nhiên, các server và client được xây dựng trên phiên bản 1 của MCP Python SDK — phiên bản mà khóa học này sử dụng — vẫn hoạt động như mô tả tại đây.

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> MCP (Model Context Protocol) uses JSON messages to handle communication between clients and servers. Understanding these message types is crucial for working with MCP, especially when dealing with different transport methods like the streamable HTTP transport.

**VI:** MCP (Model Context Protocol) sử dụng các thông điệp JSON để xử lý giao tiếp giữa client và server. Việc nắm rõ những loại thông điệp này rất quan trọng khi làm việc với MCP, đặc biệt là khi xử lý các phương thức truyền tải (transport) khác nhau như streamable HTTP transport.

## Message Format
## Định dạng thông điệp

> **EN:**
> All MCP communication happens through JSON messages. Each message type serves a specific purpose - whether it's calling a tool, listing available resources, or sending notifications about system events.

**VI:** Mọi giao tiếp trong MCP đều diễn ra thông qua các thông điệp JSON. Mỗi loại thông điệp phục vụ một mục đích cụ thể — dù là gọi một tool, liệt kê các resource hiện có hay gửi thông báo về các sự kiện hệ thống.

> **EN:**
> Here's a typical example: when Claude needs to call a tool provided by an MCP server, the client sends a "Call Tool Request" message. The server processes this request, runs the tool, and responds with a "Call Tool Result" message containing the output.

**VI:** Đây là một ví dụ điển hình: khi Claude cần gọi một tool do MCP server cung cấp, client sẽ gửi thông điệp "Call Tool Request". Server xử lý yêu cầu này, chạy tool và phản hồi bằng thông điệp "Call Tool Result" chứa kết quả đầu ra.

## MCP Specification
## Đặc tả MCP

> **EN:**
> The complete list of message types is defined in the official MCP specification repository on GitHub. This specification is separate from the various SDK repositories (like Python or TypeScript SDKs) and serves as the authoritative source for how MCP should work.

**VI:** Danh sách đầy đủ các loại thông điệp được định nghĩa trong repository đặc tả MCP chính thức trên GitHub. Đặc tả này tách biệt với các repository SDK (như Python SDK hay TypeScript SDK) và đóng vai trò là nguồn tham chiếu chuẩn xác về cách MCP vận hành.

> **EN:**
> The message types are written in TypeScript for convenience - not because they're executed as TypeScript code, but because TypeScript provides a clear way to describe data structures and types.

**VI:** Các loại thông điệp được viết bằng TypeScript cho thuận tiện — không phải để thực thi như mã TypeScript, mà vì TypeScript cung cấp một cách rõ ràng để mô tả cấu trúc dữ liệu và kiểu dữ liệu.

## Message Categories
## Các nhóm thông điệp

> **EN:**
> MCP messages fall into two main categories:

**VI:** Thông điệp MCP được chia thành hai nhóm chính:

### Request-Result Messages
### Thông điệp Request-Result

> **EN:**
> These messages always come in pairs. You send a request and expect to get a result back:

**VI:** Các thông điệp này luôn đi theo cặp. Bạn gửi một yêu cầu (request) và chờ nhận lại một kết quả (result):

> **EN:**
> - **Call Tool Request** → **Call Tool Result**

**VI:** - **Call Tool Request** → **Call Tool Result**

> **EN:**
> - **List Prompts Request → List Prompts Result**

**VI:** - **List Prompts Request → List Prompts Result**

> **EN:**
> - **Read Resource Request → Read Resource Result**

**VI:** - **Read Resource Request → Read Resource Result**

> **EN:**
> - **Initialize Request → Initialize Result**

**VI:** - **Initialize Request → Initialize Result**

### Notification Messages
### Thông điệp Notification

> **EN:**
> These are one-way messages that inform about events but don't require a response:

**VI:** Đây là các thông điệp một chiều dùng để báo tin về các sự kiện mà không yêu cầu phản hồi:

> **EN:**
> - **Progress Notification** - Updates on long-running operations

**VI:** - **Progress Notification** - Cập nhật tiến độ cho các tác vụ chạy lâu

> **EN:**
> - **Logging Message Notification** - System log messages

**VI:** - **Logging Message Notification** - Thông điệp log hệ thống

> **EN:**
> - **Tool List Changed Notification** - When available tools change

**VI:** - **Tool List Changed Notification** - Khi danh sách tool khả dụng thay đổi

> **EN:**
> - **Resource Updated Notification** - When resources are modified

**VI:** - **Resource Updated Notification** - Khi các resource được chỉnh sửa

## Client vs Server Messages
## Thông điệp từ Client và Server

> **EN:**
> The MCP specification organizes messages by who sends them:

**VI:** Đặc tả MCP phân loại các thông điệp theo bên gửi:

> **EN:**
> **Client messages** include requests that clients send to servers (like tool calls) and notifications that clients might send.

**VI:** **Client messages** (thông điệp từ client) bao gồm các request mà client gửi tới server (như các tool call) và các notification mà client có thể gửi.

> **EN:**
> **Server messages** include requests that servers send to clients and notifications that servers broadcast.

**VI:** **Server messages** (thông điệp từ server) bao gồm các request mà server gửi tới client và các notification mà server phát đi.

## Why This Matters
## Tại sao điều này quan trọng

> **EN:**
> Understanding that servers can send messages to clients is particularly important when working with different transport methods. Some transports, like the streamable HTTP transport, have limitations on which types of messages can flow in which directions.

**VI:** Việc hiểu rằng server có thể gửi thông điệp tới client đặc biệt quan trọng khi bạn làm việc với các phương thức transport khác nhau. Một số transport, như streamable HTTP transport, có những giới hạn về loại thông điệp nào có thể truyền theo chiều nào.

> **EN:**
> The key insight is that MCP is designed as a bidirectional protocol - both clients and servers can initiate communication. This becomes crucial when you need to choose the right transport method for your specific use case.

**VI:** Điểm mấu chốt là MCP được thiết kế như một giao thức hai chiều — cả client và server đều có thể chủ động khởi tạo giao tiếp. Điều này trở nên tối quan trọng khi bạn cần chọn phương thức transport phù hợp cho từng trường hợp sử dụng cụ thể.
