# 1.1 — Claude Code là gì?

- **Khóa học:** Claude Code 101 · **Chương 1:** Claude Code là gì?
- **Link bài học gốc:** https://academy.claude.com/courses/claude-code-101/what-is-claude-code
- **Bản tiếng Anh gốc:** [`01-what-is-claude-code.en.md`](./01-what-is-claude-code.en.md)

---

### Claude Code là gì?

Claude Code là một công cụ lập trình agentic có khả năng hiểu codebase của bạn, chỉnh sửa file, chạy lệnh và tích hợp với các công cụ phát triển hiện có để giúp bạn hoàn thành công việc nhanh hơn. Bạn có thể sử dụng Claude Code trong terminal, Visual Studio Code, ứng dụng Claude Desktop, trên web và trong các JetBrains IDE.

## Điều gì tạo nên sự khác biệt giữa Claude Code và Claude?

Nếu đã từng sử dụng Claude.ai trước đây, hẳn bạn sẽ thắc mắc điểm khác biệt của Claude Code là gì. Khác với Claude.ai, Claude Code có quyền truy cập trực tiếp vào các file, terminal và toàn bộ codebase của bạn. Thay vì phải sao chép và dán code qua lại, công cụ này sẽ trực tiếp thao tác và tự xử lý công việc.

Điểm khác biệt cốt lõi nằm ở chỗ Claude Code hoạt động như một **AI Agent**.

## Agent là gì?

AI Agent là phần mềm có khả năng tương tác với môi trường xung quanh và thực hiện các hành động để hoàn thành một mục tiêu xác định. Về cốt lõi, cơ chế này hoạt động bằng cách để một mô hình ngôn ngữ lớn (LLM) vận hành trong một vòng lặp theo thời gian thực. AI Agent có thể được cấp quyền truy cập vào các công cụ (tools), dịch vụ bên ngoài, hoặc thậm chí các AI Agent khác để hỗ trợ đạt được mục tiêu.

## Claude Code thực sự làm được những gì?

Dưới đây là những gì công cụ này thể hiện trong thực tế:

- **Đọc và hiểu codebase của bạn.** Bạn có thể yêu cầu Claude Code giải thích một tính năng hoặc truy vết lỗi (bug) xuyên suốt mã nguồn.

- **Chỉnh sửa file trên toàn bộ dự án.** Claude Code có thể tái cấu trúc (refactor) một hàm và tự động cập nhật mọi file có tham chiếu đến hàm đó.

- **Chạy các lệnh terminal.** Nó có thể thực thi script build, chạy kiểm thử (test), cài đặt package và dựa vào kết quả đầu ra để quyết định bước tiếp theo.

- **Tìm kiếm trên web.** Nếu cần tài liệu hướng dẫn hoặc tài liệu tham chiếu API mới nhất, nó có thể tự tra cứu giúp bạn.

## Sử dụng Claude Code hiệu quả

Để sử dụng Claude Code hiệu quả, hãy ghi nhớ ba khái niệm sau:

**Context window (cửa sổ ngữ cảnh).** Hãy hình dung đây là bộ nhớ làm việc của Claude. Nó có thể chứa rất nhiều thông tin, nhưng không thể chứa tất cả cùng một lúc. Đây chính là lúc tính chất "agentic" phát huy tác dụng — Claude sẽ tìm cách tiếp cận có chiến lược để tìm ra câu trả lời trong codebase mà không cần nạp toàn bộ mã nguồn vào ngữ cảnh.

**Bạn kiểm soát quyền hạn của công cụ.** Các chế độ cấp quyền (permission modes) của Claude Code cho phép bạn chọn mức độ can thiệp trực tiếp: công cụ có thể hỏi ý kiến bạn trước khi chạy lệnh hay thực hiện thay đổi, hoặc chạy ở chế độ Auto mode, nơi hệ thống kiểm tra an toàn chạy ngầm sẽ sàng lọc hầu hết các hành động thay cho bạn. Dù bạn thích trực tiếp giám sát hay giao quyền tự động, bạn vẫn luôn là người nắm quyền kiểm soát.

**Công cụ có thể mắc sai sót.** Giống như bất kỳ công cụ nào khác, Claude Code không hoàn hảo. Nó có thể hiểu sai ý định của bạn, vô tình tạo ra lỗi mới hoặc đưa ra giải pháp phức tạp quá mức cần thiết. Việc luôn theo sát quá trình làm việc sẽ giúp bạn phát hiện sớm những vấn đề này.

## Tóm tắt

Claude Code là một công cụ lập trình agentic. Nó có thể đọc codebase, chỉnh sửa file, chạy lệnh và kết nối với các công cụ bên ngoài để giúp bạn đưa sản phẩm ra mắt nhanh hơn. Bạn có thể sử dụng công cụ này ngay hôm nay trong terminal, VS Code, JetBrains và ứng dụng Claude Desktop.

---

## Phụ đề / Lời giảng Video

Claude Code là một công cụ lập trình agentic có khả năng hiểu codebase của bạn, chỉnh sửa file, chạy lệnh và tích hợp với các công cụ phát triển hiện có để giúp bạn hoàn thành công việc nhanh hơn. Công cụ này hiện có mặt trên terminal, Visual Studio Code, ứng dụng Claude Desktop, trên web và các JetBrains IDE. Trong video này, chúng ta sẽ sử dụng nó trực tiếp trong terminal.

Nếu từng sử dụng Claude.ai, có lẽ bạn đang thắc mắc điểm khác biệt giữa hai công cụ này là gì. Khác với Claude.ai, Claude Code có quyền truy cập trực tiếp vào các file, terminal và toàn bộ codebase của bạn. Vì vậy, thay vì phải sao chép và dán code qua lại, nó có thể trực tiếp truy cập và tự mình thực hiện toàn bộ công việc.

Điểm phân biệt dễ thấy nhất là Claude Code hoạt động như một AI agent. AI agent là phần mềm có thể tương tác với môi trường của nó và thực hiện các hành động để hoàn thành một mục tiêu đã định. Cách cơ bản nhất để làm điều này là để một mô hình ngôn ngữ lớn vận hành trong một vòng lặp theo thời gian thực. Các AI agent được cấp quyền truy cập vào những thành phần như công cụ (tools), dịch vụ bên ngoài hoặc các AI agent khác để hỗ trợ đạt được các mục tiêu đã đề ra.

Vậy trong thực tế điều đó diễn ra như thế nào? Dưới đây là một vài ví dụ. Nó có thể đọc và hiểu codebase của bạn. Bạn có thể yêu cầu Claude Code giải thích một tính năng hoặc truy vết lỗi xuyên suốt mã nguồn. Claude Code có thể thực thi script build, chạy các bài kiểm thử, cài đặt package và sử dụng kết quả đầu ra để quyết định bước làm tiếp theo. Claude Code cũng có thể tìm kiếm trên web. Chẳng hạn, nếu cần tài liệu về các API tham chiếu mới nhất, nó có thể tự tìm giúp bạn.

Để sử dụng Claude Code hiệu quả, việc nắm rõ những khái niệm sau là rất quan trọng. Đầu tiên là context window (cửa sổ ngữ cảnh). Hãy xem đây là bộ nhớ làm việc của Claude. Nó có thể lưu giữ rất nhiều thông tin, nhưng không thể chứa tất cả cùng một lúc. Đây là lúc tính chất agentic phát huy tác dụng: tìm ra những cách tiếp cận có chiến lược để tìm câu trả lời trong codebase mà không cần nạp toàn bộ codebase vào ngữ cảnh.

Thứ hai là cơ chế xin phép. Theo mặc định, Claude Code sẽ hỏi ý kiến bạn trước khi chạy lệnh hoặc thực hiện thay đổi đối với codebase. Bạn luôn là người nắm quyền kiểm soát, dù bạn muốn trực tiếp tham gia sâu hay giao quyền tự động nhiều hơn.

Thứ ba, nó có thể mắc sai sót. Giống như mọi công cụ khác, Claude Code không hoàn hảo. Nó có thể hiểu sai ý định của bạn, vô tình tạo ra một lỗi mới hoặc thiết kế giải pháp phức tạp quá mức cần thiết.

Tóm tắt nhanh lại: Claude Code là một công cụ lập trình agentic. Nó đọc codebase, chỉnh sửa file, chạy lệnh và kết nối với các công cụ bên ngoài để giúp bạn đưa sản phẩm ra mắt nhanh hơn. Bạn có thể tải xuống và sử dụng ngay hôm nay trong terminal, VS Code, JetBrains và ứng dụng Claude Desktop.
