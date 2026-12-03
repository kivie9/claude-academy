# 1.2 — Giới thiệu về MCP

- **Khóa học:** Giới thiệu về Model Context Protocol · **Chương 1:** Giới thiệu
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-model-context-protocol/296689
- **Bản tiếng Anh gốc:** [`02-introducing-mcp.en.md`](./02-introducing-mcp.en.md)

---

Model Context Protocol (MCP) là một lớp giao tiếp giúp cung cấp ngữ cảnh và các công cụ cho Claude mà không đòi hỏi bạn phải viết hàng loạt mã tích hợp rườm rà. Hãy hình dung đây là cách chuyển gánh nặng định nghĩa và thực thi công cụ từ server của bạn sang các MCP server chuyên biệt.

Khi mới tiếp cận MCP, bạn sẽ thấy các sơ đồ mô tả kiến trúc cơ bản: một MCP client (server của bạn) kết nối tới các MCP server chứa tools, prompts và resources. Mỗi MCP server đóng vai trò như một giao diện kết nối tới một dịch vụ bên ngoài nào đó.

## Vấn đề mà MCP giải quyết

Giả sử bạn đang xây dựng một giao diện chat nơi người dùng có thể hỏi Claude về dữ liệu GitHub của họ. Một người dùng có thể hỏi: "Có những pull request nào đang mở trên tất cả các repository của tôi?" Để xử lý yêu cầu này, Claude cần có các công cụ để truy cập API của GitHub.

GitHub có lượng tính năng khổng lồ — từ repository, pull request, issue, project cho đến vô số tính năng khác. Nếu không có MCP, bạn sẽ phải tự tạo ra một lượng lớn tool schema và hàm để xử lý toàn bộ các tính năng đó của GitHub.

Điều này đồng nghĩa với việc bạn phải tự viết, kiểm thử và bảo trì toàn bộ mã tích hợp đó. Đó là một khối lượng công việc lớn cùng gánh nặng bảo trì liên tục.

## Cách MCP hoạt động

MCP giảm tải gánh nặng này bằng cách chuyển việc định nghĩa và thực thi công cụ từ server của bạn sang các MCP server chuyên dụng. Thay vì bạn phải tự viết toàn bộ các công cụ cho GitHub, một MCP server dành cho GitHub sẽ đảm nhận việc đó.

MCP server đóng gói hàng loạt tính năng xoay quanh GitHub và cung cấp chúng dưới dạng một bộ công cụ được chuẩn hóa. Ứng dụng của bạn chỉ cần kết nối tới MCP server này thay vì tự triển khai mọi thứ từ đầu.

## Giải thích về MCP Server

MCP server cung cấp quyền truy cập vào dữ liệu hoặc tính năng được triển khai bởi các dịch vụ bên ngoài. Chúng đóng vai trò như những giao diện chuyên biệt, cung cấp tools, prompts và resources theo một cách thức chuẩn hóa.

Trong ví dụ về GitHub của chúng ta, MCP server cho GitHub chứa các công cụ như `get_repos()` và kết nối trực tiếp tới API của GitHub. Server của bạn sẽ giao tiếp với MCP server, và MCP server này sẽ xử lý toàn bộ các chi tiết triển khai đặc thù của GitHub.

## Các câu hỏi thường gặp

### Ai là người viết các MCP Server?

Bất kỳ ai cũng có thể tự tạo một bản triển khai MCP server. Thông thường, chính các nhà cung cấp dịch vụ sẽ phát hành MCP server chính thức của riêng họ. Ví dụ, AWS có thể phát hành một MCP server chính thức tích hợp sẵn các công cụ cho nhiều dịch vụ của họ.

### Điều này khác gì so với việc gọi API trực tiếp?

MCP server cung cấp sẵn cho bạn các tool schema và hàm đã được định nghĩa trước. Nếu muốn gọi API trực tiếp, bạn sẽ phải tự viết toàn bộ các định nghĩa công cụ đó. MCP giúp bạn tiết kiệm công sức triển khai này.

### Chẳng phải MCP cũng giống như tool use sao?

Đây là một hiểu lầm khá phổ biến. MCP server và tool use là hai khái niệm bổ trợ cho nhau nhưng hoàn toàn khác nhau. MCP server cung cấp các tool schema và hàm đã được định nghĩa sẵn cho bạn, trong khi tool use đề cập đến cách Claude thực sự gọi các công cụ đó. Điểm khác biệt cốt lõi nằm ở việc ai là người làm — với MCP, đã có người khác triển khai sẵn các công cụ đó cho bạn rồi.

Lợi ích là rất rõ ràng: thay vì phải tự mình bảo trì một hệ thống tích hợp phức tạp, bạn có thể tận dụng các MCP server để gánh vác phần việc nặng nhọc khi kết nối với các dịch vụ bên ngoài.
