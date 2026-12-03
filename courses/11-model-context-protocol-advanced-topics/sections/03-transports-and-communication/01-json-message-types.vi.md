# 3.1 — Các loại thông điệp JSON

- **Khóa học:** Model Context Protocol: Các chủ đề nâng cao · **Chương 3:** Transport và giao tiếp
- **Link bài học gốc:** https://academy.claude.com/courses/model-context-protocol-advanced-topics/json-message-types
- **Bản tiếng Anh gốc:** [`01-json-message-types.en.md`](./01-json-message-types.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Bài học này mô tả các thông điệp MCP theo cách hoạt động trước bản sửa đổi đặc tả ngày 2026-07-28. Trong bản sửa đổi đó, các server không còn tự khởi tạo request của riêng mình nữa. Tuy nhiên, các server và client được xây dựng trên phiên bản 1 của MCP Python SDK — phiên bản mà khóa học này sử dụng — vẫn hoạt động như mô tả tại đây.

MCP (Model Context Protocol) sử dụng các thông điệp JSON để xử lý giao tiếp giữa client và server. Việc nắm rõ những loại thông điệp này rất quan trọng khi làm việc với MCP, đặc biệt là khi xử lý các phương thức truyền tải (transport) khác nhau như streamable HTTP transport.

## Định dạng thông điệp

Mọi giao tiếp trong MCP đều diễn ra thông qua các thông điệp JSON. Mỗi loại thông điệp phục vụ một mục đích cụ thể — dù là gọi một tool, liệt kê các resource hiện có hay gửi thông báo về các sự kiện hệ thống.

Đây là một ví dụ điển hình: khi Claude cần gọi một tool do MCP server cung cấp, client sẽ gửi thông điệp "Call Tool Request". Server xử lý yêu cầu này, chạy tool và phản hồi bằng thông điệp "Call Tool Result" chứa kết quả đầu ra.

## Đặc tả MCP

Danh sách đầy đủ các loại thông điệp được định nghĩa trong repository đặc tả MCP chính thức trên GitHub. Đặc tả này tách biệt với các repository SDK (như Python SDK hay TypeScript SDK) và đóng vai trò là nguồn tham chiếu chuẩn xác về cách MCP vận hành.

Các loại thông điệp được viết bằng TypeScript cho thuận tiện — không phải để thực thi như mã TypeScript, mà vì TypeScript cung cấp một cách rõ ràng để mô tả cấu trúc dữ liệu và kiểu dữ liệu.

## Các nhóm thông điệp

Thông điệp MCP được chia thành hai nhóm chính:

### Thông điệp Request-Result

Các thông điệp này luôn đi theo cặp. Bạn gửi một yêu cầu (request) và chờ nhận lại một kết quả (result):

- **Call Tool Request** → **Call Tool Result**

- **List Prompts Request → List Prompts Result**

- **Read Resource Request → Read Resource Result**

- **Initialize Request → Initialize Result**

### Thông điệp Notification

Đây là các thông điệp một chiều dùng để báo tin về các sự kiện mà không yêu cầu phản hồi:

- **Progress Notification** - Cập nhật tiến độ cho các tác vụ chạy lâu

- **Logging Message Notification** - Thông điệp log hệ thống

- **Tool List Changed Notification** - Khi danh sách tool khả dụng thay đổi

- **Resource Updated Notification** - Khi các resource được chỉnh sửa

## Thông điệp từ Client và Server

Đặc tả MCP phân loại các thông điệp theo bên gửi:

**Client messages** (thông điệp từ client) bao gồm các request mà client gửi tới server (như các tool call) và các notification mà client có thể gửi.

**Server messages** (thông điệp từ server) bao gồm các request mà server gửi tới client và các notification mà server phát đi.

## Tại sao điều này quan trọng

Việc hiểu rằng server có thể gửi thông điệp tới client đặc biệt quan trọng khi bạn làm việc với các phương thức transport khác nhau. Một số transport, như streamable HTTP transport, có những giới hạn về loại thông điệp nào có thể truyền theo chiều nào.

Điểm mấu chốt là MCP được thiết kế như một giao thức hai chiều — cả client và server đều có thể chủ động khởi tạo giao tiếp. Điều này trở nên tối quan trọng khi bạn cần chọn phương thức transport phù hợp cho từng trường hợp sử dụng cụ thể.
