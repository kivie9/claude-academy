# 4.4 — MCP

- **Khóa học:** Claude Code 101 · **Chương 4:** Tùy biến Claude Code
- **Link bài học gốc:** https://academy.claude.com/courses/claude-code-101/mcp
- **Bản tiếng Anh gốc:** [`04-mcp.en.md`](./04-mcp.en.md)

---

### MCP

Model Context Protocol (MCP) là một chuẩn mở cho phép Claude Code kết nối với các công cụ và nguồn dữ liệu bên ngoài. Khi bạn đặt câu hỏi, Claude sẽ tự động nhận biết lúc nào cần dùng các công cụ đó để xử lý yêu cầu của bạn hiệu quả hơn.

Rất nhiều ngữ cảnh công việc của bạn nằm bên ngoài codebase — trong cơ sở dữ liệu, các ứng dụng quản lý công việc hay các repository công khai. MCP giúp thu hẹp khoảng cách đó.

## Bạn có thể làm gì với MCP?

Trước hết, bạn cần hiểu khái niệm "tools" (công cụ) trong agentic AI. Tools trao cho các agent như Claude Code khả năng thực hiện hành động để hoàn thành tác vụ hiệu quả hơn. Điều này khác với AI thông thường, nơi bạn chỉ nhận lại một phản hồi dạng văn bản.

Ví dụ, nếu nhóm của bạn dùng Linear để quản lý dự án, bạn có thể thêm Linear MCP server để lấy thông tin chi tiết về các issue cụ thể. Nếu bạn cần tài liệu cập nhật mới nhất cho một thư viện phụ thuộc (dependency), một MCP server tài liệu như Context7 có thể cung cấp thông tin đó cho Claude Code.

![Claude Code querying a Linear MCP server to retrieve issue details for a ticket](https://academy.claude.com/assets/media/9545fe7bf32af537692fdce0f7976beec41704e25cb7331717ba4e24a2f7cc3e.jpg)

![Claude Code using the Context7 MCP server to look up the latest shadcn/ui documentation](https://academy.claude.com/assets/media/512be14fb76997a5f69f3c1db90636b2e7a424390fb0e0e96685aecdb6aef0aa.jpg)

## Thêm MCP Server

Bạn có thể thêm các MCP server bằng lệnh `claude mcp add`. Có hai loại chính:

![Running claude mcp add to add an HTTP Linear MCP server from the terminal](https://academy.claude.com/assets/media/1ea8559fe4df7c8929b66903a721dfc8aa5bdcb3b7636be7106c20e03ed75e55.jpg)

- **HTTP server** dành cho các dịch vụ từ xa. Các server này do nhà cung cấp dịch vụ lưu trữ (host) và kết nối qua mạng.

- **Stdio server** dành cho các tiến trình cục bộ chạy ngay trên máy của bạn.

![Running claude mcp add to add a local stdio MCP server with a Python script](https://academy.claude.com/assets/media/87e84009c9b73b365b0bedcbd2cdaaf90f44bf1c674df0210105348f94f060d4.jpg)

Bạn có thể quản lý các server của mình bằng lệnh `/mcp` ngay trong phiên làm việc Claude Code để xem những server nào đang kết nối, kiểm tra trạng thái và tắt những server không cần dùng.

![The /mcp command showing connected MCP servers and their status](https://academy.claude.com/assets/media/0c88203902f435dce76711f898a32263be12d2877c2c1b466d5fe24d0cef7eea.jpg)

## Phân chia phạm vi cho Server

MCP server có thể được thiết lập phạm vi theo ba cách:

- **Local** — chỉ khả dụng trong dự án hiện tại và chỉ dành riêng cho bạn.

- **User** — khả dụng trên tất cả các dự án của bạn.

- **Project** — sử dụng tệp `.mcp.json` được đưa vào hệ thống quản lý phiên bản (version control), giúp bất kỳ ai làm việc trên codebase đều tự động có bộ server giống hệt nhau.

## Chi phí Context

Các MCP server sẽ nạp tên công cụ và hướng dẫn của chúng vào context window (cửa sổ ngữ cảnh) của bạn, ngay cả khi bạn không trực tiếp sử dụng chúng. Mỗi server đang kết nối đều chiếm một phần không gian ngữ cảnh, vì vậy hãy chạy `/mcp` để kiểm tra và tắt bất kỳ server nào bạn không đang dùng.

![The /mcp server detail view with options to view tools, reconnect, or disable a server](https://academy.claude.com/assets/media/0b59a0ace894a2644b4929dc381f30f8d10b6c06d491940c14c8945de692fd26.jpg)

Nếu một công cụ có bản CLI tương đương (như `gh` cho GitHub hoặc `aws` cho AWS), dùng CLI sẽ tiết kiệm context hơn vì nó không nạp danh sách định nghĩa cho từng công cụ.

Bạn cũng có thể kết hợp MCP server với một **Skill** để hướng dẫn Claude cách sử dụng hiệu quả các công cụ của server đó. Một Skill chỉ nạp tên và phần mô tả vào context; Claude chỉ tải toàn bộ nội dung của Skill khi xác định mình cần dùng đến nó.

Tính năng tool search được bật theo mặc định, vì vậy Claude Code sẽ giữ phần định nghĩa đầy đủ của từng công cụ MCP bên ngoài context cho đến khi Claude thực sự cần đến.

## Tóm tắt

MCP kết nối Claude Code với các công cụ và nguồn dữ liệu bên ngoài của bạn. Hãy thêm server bằng `claude mcp add`, thiết lập phạm vi theo dự án qua `.mcp.json` để cả nhóm tự động sử dụng chung, và theo dõi mức tiêu thụ context bằng cách tắt các server bạn không đang dùng.

---

## Phụ đề / Lời giảng Video

Model Context Protocol là một chuẩn mở cho phép Claude Code kết nối với các công cụ và nguồn dữ liệu bên ngoài. Khi bạn đặt câu hỏi, Claude sẽ tự động nhận biết khi nào nên dùng các công cụ đó để hiểu rõ yêu cầu của bạn hơn.

Ngữ cảnh là một trong những yếu tố quan trọng nhất khi làm việc với Claude Code. Rất nhiều ngữ cảnh của bạn nằm ở nơi khác, chẳng hạn như cơ sở dữ liệu, ứng dụng quản lý công việc hay các repository công khai. Đây chính là lúc MCP phát huy tác dụng.

Trước tiên, điều quan trọng là phải hiểu khái niệm tool (công cụ) khi nói về agentic AI. Tool trao cho các agent như Claude Code khả năng thực hiện hành động để hoàn thành tác vụ tốt hơn. Điều này khác với các AI khác, nơi bạn thường chỉ nhận lại kết quả trực tiếp bằng văn bản.

Ví dụ, nếu nhóm của bạn đang dùng Linear làm phần mềm quản lý dự án, bạn có thể thêm Linear MCP server để lấy thông tin chi tiết của từng issue cụ thể. Nếu bạn muốn có tài liệu cập nhật mới nhất của một thư viện phụ thuộc đang làm việc cùng, Context7 MCP server sẽ cung cấp điều đó cho Claude Code. Ngoài ra còn có hàng trăm connector khác nhau tại claude.com/connectors.

Bạn có thể thêm các MCP server bằng lệnh claude mcp add. Có hai loại chính: HTTP server dành cho các dịch vụ từ xa — được nhà cung cấp dịch vụ lưu trữ và kết nối qua mạng; còn STDIO server dành cho các tiến trình cục bộ chạy trên máy của bạn.

Bạn có thể quản lý các server bằng lệnh /mcp ngay trong phiên Claude Code để xem những server nào đang kết nối, trạng thái ra sao và tắt các server bạn không muốn sử dụng.

MCP server có thể được phân chia phạm vi theo ba cách khác nhau. Thứ nhất, local nghĩa là chỉ khả dụng trong dự án hiện tại cho riêng bạn. Thứ hai, user nghĩa là khả dụng trên tất cả các dự án của bạn. Và thứ ba, phạm vi project sử dụng tệp .mcp.json được đưa vào version control, nhờ đó bất kỳ ai làm việc trên codebase đều tự động có bộ server giống hệt nhau.

Một điều bạn cần lưu ý là các MCP server sẽ nạp định nghĩa công cụ vào context window của bạn, ngay cả khi bạn không sử dụng chúng. Vì vậy, nếu bạn cấu hình quá nhiều server, chúng sẽ chiếm mất phần context khả dụng. Hãy chạy lệnh /mcp để xem những gì đang kết nối và tắt bất kỳ server nào bạn không đang dùng hoặc không dự định dùng.

Nếu một công cụ có phiên bản CLI tương đương như gh cho GitHub hay AWS cho AWS, CLI sẽ tiết kiệm context hơn vì nó không nạp các định nghĩa công cụ cố định vào ngữ cảnh. Bạn cũng có thể tận dụng skill trong trường hợp này. Một skill có tên và mô tả được nạp vào context. Tương tự như MCP, khi Claude nhận thấy mình cần dùng skill đó, nó mới quyết định tải skill vào context window — nơi bạn có thể đặt hướng dẫn sử dụng các công cụ giao diện dòng lệnh.

Nếu các công cụ MCP của bạn vượt quá 10% dung lượng context window, Claude Code sẽ tự động chuyển sang chế độ tool search để tìm đúng công cụ theo nhu cầu, tuy nhiên cách này có thể không hiệu quả bằng vì thông tin công cụ không nằm sẵn trong context.

Tóm tắt nhanh lại: MCP kết nối Claude Code với các công cụ và nguồn dữ liệu bên ngoài của bạn. Hãy thêm server bằng lệnh claude mcp add, thiết lập phạm vi cho dự án bằng tệp .mcp.json để cả nhóm tự động nhận được cấu hình giống nhau, và theo dõi mức sử dụng context bằng cách tắt những server bạn không đang dùng.
