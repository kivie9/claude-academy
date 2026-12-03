# Claude Code 101
**Tên gốc (EN):** Claude Code 101

- **Mã khóa:** 02
- **Link khóa học gốc:** https://anthropic.skilljar.com/claude-code-101
- **Nhóm chủ đề:** Claude Code & Agents
- **Nội dung:** **5 chương · 13 bài học**
- **Bản song ngữ:** [`overview.bilingual.md`](./overview.bilingual.md)

---

## Tóm tắt

Học cách sử dụng Claude Code hiệu quả trong quy trình phát triển phần mềm hằng ngày của bạn.

## Giới thiệu khóa học

Các AI coding agent (tác tử lập trình AI) đang thay đổi cách chúng ta viết phần mềm. Những công việc từng mất cả buổi chiều — như truy vết lỗi trên một codebase lớn, dựng khung cho một service mới, hay review hàng loạt pull request — giờ đây có thể hoàn thành chỉ trong một phiên làm việc tập trung, cùng với một agent biết đọc mã nguồn, chạy lệnh và chỉnh sửa tệp trực tiếp bên cạnh bạn. Tuy nhiên, để khai thác giá trị thực sự từ agent, bạn không thể chỉ cài đặt rồi gõ yêu cầu. Bạn cần hiểu cách agent suy nghĩ, nó tiếp cận được những ngữ cảnh nào, và cách điều hướng khi nó đi chệch hướng.

Khóa học này hướng dẫn lập trình viên cách sử dụng Claude Code hiệu quả, dù bạn mới bước vào ngành kỹ thuật phần mềm hay đã là kỹ sư dày dạn kinh nghiệm nhưng chưa từng làm việc với AI coding agent. Chúng ta sẽ bắt đầu từ những nguyên lý nền tảng — agentic loop (vòng lặp tác tử) thực chất là gì, context window (cửa sổ ngữ cảnh) định hình những gì Claude nhìn thấy ra sao, các công cụ và quyền hạn quyết định khả năng hành động của nó như thế nào — để những kỹ thuật ở phần sau khóa học trở nên logic và dễ hiểu, thay vì chỉ là một danh sách mẹo vặt phải học thuộc lòng.

Bạn sẽ học cách cài đặt Claude Code trên nhiều môi trường (terminal, VS Code, JetBrains, Claude Desktop và nền tảng web), cũng như cách viết prompt mang lại kết quả tốt ngay từ lần đầu khi kết hợp với approval mode, auto-accept và Plan Mode. Trọng tâm của khóa học là quy trình Explore → Plan → Code → Commit: một nhịp làm việc có thể lặp lại giúp bạn chia nhỏ tác vụ, để Claude đề xuất hướng tiếp cận, rà soát công việc ngay trong quá trình thực hiện và hoàn thiện mã nguồn gọn gàng. Khóa học cũng đề cập đến việc review code bằng Claude Code và các lệnh quản lý ngữ cảnh (/compact, /clear, /context) để giữ cho những phiên làm việc dài luôn đạt năng suất cao.

Phần cuối cùng tập trung vào việc cá nhân hóa Claude Code theo cách làm việc của riêng bạn. Bạn sẽ viết tệp CLAUDE.md để Claude ghi nhớ các quy ước của dự án xuyên suốt nhiều phiên làm việc, xây dựng các subagent và skill tùy chỉnh cho những tác vụ lặp đi lặp lại, kết nối với hệ thống bên ngoài thông qua MCP server, và viết các hook để thiết lập hàng rào kiểm soát mang tính tất định cho những gì Claude được phép thực hiện. Khi hoàn thành, bạn sẽ có một cấu hình được tinh chỉnh sát với quy trình làm việc thực tế của mình — chứ không chỉ là bản cài đặt mặc định.

## Yêu cầu kiến thức

- Làm quen cơ bản với trình soạn thảo mã nguồn (code editor) và dòng lệnh (command line). Bạn cũng sẽ cần một tài khoản Claude (Pro, Max hoặc Enterprise) hoặc một API key. Khóa học không yêu cầu kinh nghiệm sử dụng công cụ AI trước đó.

## Đối tượng phù hợp

- Các lập trình viên mới bước chân vào lĩnh vực kỹ thuật phần mềm muốn xây dựng quy trình làm việc có AI hỗ trợ ngay từ đầu, cũng như những kỹ sư giàu kinh nghiệm đang tò mò về coding agent nhưng chưa từng bắt tay thử nghiệm. Nếu bạn từng dùng qua trợ lý lập trình và thấy kết quả chưa như mong đợi, khóa học này sẽ cho bạn thấy sự khác biệt khi hợp tác nhịp nhàng cùng một agent thay vì làm việc đối nghịch với nó.

## Đề cương chi tiết

### Chương 1: Claude Code là gì? (2 bài)

Trước khi viết prompt đầu tiên, việc nắm rõ chuyện gì thực sự diễn ra khi Claude Code chạy sẽ giúp ích rất nhiều. Phần này giải thích điểm khác biệt giữa một AI coding agent và trợ lý dạng trò chuyện thông thường, sau đó đi qua agentic loop (vòng lặp tác tử) — thu thập ngữ cảnh, hành động, kiểm chứng kết quả — cùng các công cụ và quyền hạn chi phối từng bước. Bạn sẽ hình thành được mô hình tư duy nền tảng giúp mọi nội dung ở phần còn lại của khóa học trở nên sáng tỏ.

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 1.1 | Claude Code là gì? | What is Claude Code? | [`Đọc tiếng Việt`](./sections/01-what-is-claude-code/01-what-is-claude-code.vi.md) |
| 1.2 | Cách Claude Code hoạt động | How Claude Code works | [`Đọc tiếng Việt`](./sections/01-what-is-claude-code/02-how-claude-code-works.vi.md) |

### Chương 2: Prompt đầu tiên của bạn (2 bài)

Thiết lập và chạy Claude Code ngay tại môi trường làm việc quen thuộc của bạn — trên terminal, trong VS Code hoặc JetBrains, trên Claude Desktop, hay trên nền tảng web. Sau đó, hãy viết prompt đầu tiên và quan sát cách approval mode, auto-accept và Plan Mode thay đổi cách Claude phản hồi, giúp bạn chọn đúng mức độ giám sát cho từng tác vụ cụ thể.

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 2.1 | Cài đặt Claude Code | Installing Claude Code | [`Đọc tiếng Việt`](./sections/02-your-first-prompt/01-installing-claude-code.vi.md) |
| 2.2 | Prompt đầu tiên của bạn | Your first prompt | [`Đọc tiếng Việt`](./sections/02-your-first-prompt/02-your-first-prompt.vi.md) |

### Chương 3: Quy trình làm việc hằng ngày (3 bài)

Đây là lúc Claude Code thực sự trở thành một phần trong quy trình đưa sản phẩm ra thực tế của bạn. Học nhịp làm việc Explore → Plan → Code → Commit để xử lý các tác vụ thực tế, sử dụng các lệnh quản lý ngữ cảnh nhằm giữ cho những phiên làm việc dài luôn nhanh và tập trung, đồng thời giao cho Claude nhiệm vụ review code — cả mã nguồn của bạn lẫn của đồng đội — trước khi hợp nhất.

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 3.1 | Quy trình explore → plan → code → commit | The explore → plan → code → commit workflow | [`Đọc tiếng Việt`](./sections/03-daily-workflows/01-the-explore-plan-code-commit-workflow.vi.md) |
| 3.2 | Quản lý ngữ cảnh | Context management | [`Đọc tiếng Việt`](./sections/03-daily-workflows/02-context-management.vi.md) |
| 3.3 | Đánh giá code | Code review | [`Đọc tiếng Việt`](./sections/03-daily-workflows/03-code-review.vi.md) |

### Chương 4: Tùy biến Claude Code (5 bài)

Ở trạng thái mặc định, Claude Code được thiết kế cho nhu cầu tổng quát. Phần này hướng dẫn bạn biến nó thành công cụ của riêng mình: viết tệp CLAUDE.md để ghi nhớ các quy ước dự án, xây dựng subagent và skill cho những quy trình lặp lại, kết nối với hệ thống bên ngoài qua MCP server, và bổ sung hook để tạo hàng rào kiểm soát mang tính tất định. Sau phần này, bạn sẽ có một bộ cấu hình tối ưu sát với cách đội ngũ của bạn làm việc thực tế.

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 4.1 | File CLAUDE.md | The CLAUDE.md file | [`Đọc tiếng Việt`](./sections/04-customizing-claude-code/01-the-claude-md-file.vi.md) |
| 4.2 | Subagents | Subagents | [`Đọc tiếng Việt`](./sections/04-customizing-claude-code/02-subagents.vi.md) |
| 4.3 | Skills | Skills | [`Đọc tiếng Việt`](./sections/04-customizing-claude-code/03-skills.vi.md) |
| 4.4 | MCP | MCP | [`Đọc tiếng Việt`](./sections/04-customizing-claude-code/04-mcp.vi.md) |
| 4.5 | Hooks | Hooks | [`Đọc tiếng Việt`](./sections/04-customizing-claude-code/05-hooks.vi.md) |

### Chương 5: Bài kiểm tra (1 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 5.1 | Bài kiểm tra cuối khóa | Course quiz | [`Đọc tiếng Việt`](./sections/05-quiz/01-course-quiz.vi.md) |
