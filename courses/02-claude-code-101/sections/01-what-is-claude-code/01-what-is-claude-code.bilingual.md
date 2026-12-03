# 1.1 — What is Claude Code?
**Tiêu đề (VI):** Claude Code là gì?
- **Khóa học:** Claude Code 101 · **Chương 1:** What is Claude Code?
- **Link bài học gốc:** https://academy.claude.com/courses/claude-code-101/what-is-claude-code
- **Bản tiếng Anh nguyên gốc:** [`01-what-is-claude-code.en.md`](./01-what-is-claude-code.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

### What is Claude Code?
### Claude Code là gì?

> **EN:**
> Claude Code is an agentic coding tool that understands your codebase, edits
> your files, runs commands, and integrates with your existing developer tools
> to help you get things done faster. It's available in your terminal, Visual
> Studio Code, the Claude Desktop app, on the web, and in JetBrains IDEs.

**VI:** Claude Code là một công cụ lập trình agentic có khả năng hiểu codebase của bạn, chỉnh sửa file, chạy lệnh và tích hợp với các công cụ phát triển hiện có để giúp bạn hoàn thành công việc nhanh hơn. Bạn có thể sử dụng Claude Code trong terminal, Visual Studio Code, ứng dụng Claude Desktop, trên web và trong các JetBrains IDE.

## What Separates Claude Code from Claude?
## Điều gì tạo nên sự khác biệt giữa Claude Code và Claude?

> **EN:**
> If you've used Claude.ai before, you might be wondering what makes Claude Code different. Unlike Claude.ai, Claude Code has direct access to your files, your terminal, and your entire codebase. Instead of copying and pasting code back and forth, it goes in and does the work itself.

**VI:** Nếu đã từng sử dụng Claude.ai trước đây, hẳn bạn sẽ thắc mắc điểm khác biệt của Claude Code là gì. Khác với Claude.ai, Claude Code có quyền truy cập trực tiếp vào các file, terminal và toàn bộ codebase của bạn. Thay vì phải sao chép và dán code qua lại, công cụ này sẽ trực tiếp thao tác và tự xử lý công việc.

> **EN:**
> The key differentiator is that Claude Code works as an **AI Agent**.

**VI:** Điểm khác biệt cốt lõi nằm ở chỗ Claude Code hoạt động như một **AI Agent**.

## What is an Agent?
## Agent là gì?

> **EN:**
> An AI Agent is software that can interact with its environment and perform actions to complete a defined goal. At its core, this works by having a large language model operating in a loop in real time. AI Agents can have access to tools, external services, or even other AI Agents to help reach their goals.

**VI:** AI Agent là phần mềm có khả năng tương tác với môi trường xung quanh và thực hiện các hành động để hoàn thành một mục tiêu xác định. Về cốt lõi, cơ chế này hoạt động bằng cách để một mô hình ngôn ngữ lớn (LLM) vận hành trong một vòng lặp theo thời gian thực. AI Agent có thể được cấp quyền truy cập vào các công cụ (tools), dịch vụ bên ngoài, hoặc thậm chí các AI Agent khác để hỗ trợ đạt được mục tiêu.

## What Can Claude Code Actually Do?
## Claude Code thực sự làm được những gì?

> **EN:**
> Here's what that looks like in practice:

**VI:** Dưới đây là những gì công cụ này thể hiện trong thực tế:

> **EN:**
> - **Read and understand your codebase.** You can ask Claude Code to explain a feature or trace a bug throughout your code.

**VI:** - **Đọc và hiểu codebase của bạn.** Bạn có thể yêu cầu Claude Code giải thích một tính năng hoặc truy vết lỗi (bug) xuyên suốt mã nguồn.

> **EN:**
> - **Edit files across your project.** Claude Code can refactor a function and update every file that references it.

**VI:** - **Chỉnh sửa file trên toàn bộ dự án.** Claude Code có thể tái cấu trúc (refactor) một hàm và tự động cập nhật mọi file có tham chiếu đến hàm đó.

> **EN:**
> - **Run terminal commands.** It can execute your build script, run your tests, install packages, and use the output to decide what to do next.

**VI:** - **Chạy các lệnh terminal.** Nó có thể thực thi script build, chạy kiểm thử (test), cài đặt package và dựa vào kết quả đầu ra để quyết định bước tiếp theo.

> **EN:**
> - **Search the web.** If it needs documentation or the latest API references, it can look that up for you.

**VI:** - **Tìm kiếm trên web.** Nếu cần tài liệu hướng dẫn hoặc tài liệu tham chiếu API mới nhất, nó có thể tự tra cứu giúp bạn.

## Using Claude Code Effectively
## Sử dụng Claude Code hiệu quả

> **EN:**
> To use Claude Code effectively, keep these three concepts in mind:

**VI:** Để sử dụng Claude Code hiệu quả, hãy ghi nhớ ba khái niệm sau:

> **EN:**
> **The context window.** Think of this as Claude's working memory. It can hold a lot, but not everything at once. This is where the "agentic" aspect comes in — Claude finds strategic ways to locate answers within your codebase without loading the entire thing into context.

**VI:** **Context window (cửa sổ ngữ cảnh).** Hãy hình dung đây là bộ nhớ làm việc của Claude. Nó có thể chứa rất nhiều thông tin, nhưng không thể chứa tất cả cùng một lúc. Đây chính là lúc tính chất "agentic" phát huy tác dụng — Claude sẽ tìm cách tiếp cận có chiến lược để tìm ra câu trả lời trong codebase mà không cần nạp toàn bộ mã nguồn vào ngữ cảnh.

> **EN:**
> **You control its permissions.** Claude Code's permission modes let you choose how hands-on to be: it can ask you before running commands or making changes, or run in auto mode, where a background safety check screens most actions instead. You're always in control, whether you prefer a hands-on or hands-off approach.

**VI:** **Bạn kiểm soát quyền hạn của công cụ.** Các chế độ cấp quyền (permission modes) của Claude Code cho phép bạn chọn mức độ can thiệp trực tiếp: công cụ có thể hỏi ý kiến bạn trước khi chạy lệnh hay thực hiện thay đổi, hoặc chạy ở chế độ Auto mode, nơi hệ thống kiểm tra an toàn chạy ngầm sẽ sàng lọc hầu hết các hành động thay cho bạn. Dù bạn thích trực tiếp giám sát hay giao quyền tự động, bạn vẫn luôn là người nắm quyền kiểm soát.

> **EN:**
> **It can make mistakes.** Just like any tool, Claude Code isn't perfect. It might misunderstand your intent, introduce a bug, or over-engineer a solution. Staying in the loop helps you catch these early.

**VI:** **Công cụ có thể mắc sai sót.** Giống như bất kỳ công cụ nào khác, Claude Code không hoàn hảo. Nó có thể hiểu sai ý định của bạn, vô tình tạo ra lỗi mới hoặc đưa ra giải pháp phức tạp quá mức cần thiết. Việc luôn theo sát quá trình làm việc sẽ giúp bạn phát hiện sớm những vấn đề này.

## Recap
## Tóm tắt

> **EN:**
> Claude Code is an agentic coding tool. It reads your codebase, edits your files, runs commands, and connects to external tools to help you ship faster. You can use it today in your terminal, VS Code, JetBrains, and the Claude Desktop app.

**VI:** Claude Code là một công cụ lập trình agentic. Nó có thể đọc codebase, chỉnh sửa file, chạy lệnh và kết nối với các công cụ bên ngoài để giúp bạn đưa sản phẩm ra mắt nhanh hơn. Bạn có thể sử dụng công cụ này ngay hôm nay trong terminal, VS Code, JetBrains và ứng dụng Claude Desktop.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** Claude Code is an agentic coding tool that understands your codebase, edits your files, runs commands, and integrates with your existing developer tools to help you get things done faster. It's available in your terminal, Visual Studio Code, the Claude Desktop app, on the web, and JetBrains IDEs. We'll be using it in the terminal for this video.

**VI:** Claude Code là một công cụ lập trình agentic có khả năng hiểu codebase của bạn, chỉnh sửa file, chạy lệnh và tích hợp với các công cụ phát triển hiện có để giúp bạn hoàn thành công việc nhanh hơn. Công cụ này hiện có mặt trên terminal, Visual Studio Code, ứng dụng Claude Desktop, trên web và các JetBrains IDE. Trong video này, chúng ta sẽ sử dụng nó trực tiếp trong terminal.

> **EN:** If you've ever used Claude.ai, you're probably wondering what the difference is between the two. Unlike Claude.ai, Claude Code has direct access to your files, your terminal, and your entire codebase. So instead of copying and pasting code back and forth, it can go in and do all the work itself.

**VI:** Nếu từng sử dụng Claude.ai, có lẽ bạn đang thắc mắc điểm khác biệt giữa hai công cụ này là gì. Khác với Claude.ai, Claude Code có quyền truy cập trực tiếp vào các file, terminal và toàn bộ codebase của bạn. Vì vậy, thay vì phải sao chép và dán code qua lại, nó có thể trực tiếp truy cập và tự mình thực hiện toàn bộ công việc.

> **EN:** The easiest differentiator is that Claude Code works as an AI agent. An AI agent is a software that can interact with its environment and perform actions to complete a defined goal. The most basic way this can be done is by having a large language model in a loop in real time. AI agents have access to things like tools, external services, or other AI agents to help it reach its predefined goals.

**VI:** Điểm phân biệt dễ thấy nhất là Claude Code hoạt động như một AI agent. AI agent là phần mềm có thể tương tác với môi trường của nó và thực hiện các hành động để hoàn thành một mục tiêu đã định. Cách cơ bản nhất để làm điều này là để một mô hình ngôn ngữ lớn vận hành trong một vòng lặp theo thời gian thực. Các AI agent được cấp quyền truy cập vào những thành phần như công cụ (tools), dịch vụ bên ngoài hoặc các AI agent khác để hỗ trợ đạt được các mục tiêu đã đề ra.

> **EN:** So what does that actually look like? Well, here's a couple of examples. It can read and understand your codebase. You can ask Claude Code to explain a feature or trace a bug throughout your code. Claude Code can execute your build script, run your tests, install packages, and use the output to decide what to do next. Claude Code can search the web. If it needs documentation on the latest API references, for example, it can do that for you.

**VI:** Vậy trong thực tế điều đó diễn ra như thế nào? Dưới đây là một vài ví dụ. Nó có thể đọc và hiểu codebase của bạn. Bạn có thể yêu cầu Claude Code giải thích một tính năng hoặc truy vết lỗi xuyên suốt mã nguồn. Claude Code có thể thực thi script build, chạy các bài kiểm thử, cài đặt package và sử dụng kết quả đầu ra để quyết định bước làm tiếp theo. Claude Code cũng có thể tìm kiếm trên web. Chẳng hạn, nếu cần tài liệu về các API tham chiếu mới nhất, nó có thể tự tìm giúp bạn.

> **EN:** To use Claude Code effectively, it's important to know these concepts. First is the context window. Think of this as Claude's working memory. It can hold a lot, but not everything at once. This is where the agentic aspect of it comes in. Finding strategic ways to find the answers within your codebase without storing your entire codebase into context.

**VI:** Để sử dụng Claude Code hiệu quả, việc nắm rõ những khái niệm sau là rất quan trọng. Đầu tiên là context window (cửa sổ ngữ cảnh). Hãy xem đây là bộ nhớ làm việc của Claude. Nó có thể lưu giữ rất nhiều thông tin, nhưng không thể chứa tất cả cùng một lúc. Đây là lúc tính chất agentic phát huy tác dụng: tìm ra những cách tiếp cận có chiến lược để tìm câu trả lời trong codebase mà không cần nạp toàn bộ codebase vào ngữ cảnh.

> **EN:** Second is that it asks for permission. By default, Claude Code will ask you before running commands or making changes to your codebase. You're always in control, whether that's being more hands-on or passive.

**VI:** Thứ hai là cơ chế xin phép. Theo mặc định, Claude Code sẽ hỏi ý kiến bạn trước khi chạy lệnh hoặc thực hiện thay đổi đối với codebase. Bạn luôn là người nắm quyền kiểm soát, dù bạn muốn trực tiếp tham gia sâu hay giao quyền tự động nhiều hơn.

> **EN:** Third, it can make mistakes. Just like any tool, Claude Code isn't perfect. It might misunderstand your intent, introduce a new bug, or over-engineer a solution.

**VI:** Thứ ba, nó có thể mắc sai sót. Giống như mọi công cụ khác, Claude Code không hoàn hảo. Nó có thể hiểu sai ý định của bạn, vô tình tạo ra một lỗi mới hoặc thiết kế giải pháp phức tạp quá mức cần thiết.

> **EN:** Quick recap, Claude Code is an agentic coding tool. It reads your codebase, edits your files, runs commands, and connects to external tools to help you ship faster. You can download it today in your terminal, VS Code, JetBrains, and the Claude Desktop app.

**VI:** Tóm tắt nhanh lại: Claude Code là một công cụ lập trình agentic. Nó đọc codebase, chỉnh sửa file, chạy lệnh và kết nối với các công cụ bên ngoài để giúp bạn đưa sản phẩm ra mắt nhanh hơn. Bạn có thể tải xuống và sử dụng ngay hôm nay trong terminal, VS Code, JetBrains và ứng dụng Claude Desktop.
