# Claude Platform 101
**Tên gốc (EN):** Claude Platform 101

- **Mã khóa:** 03
- **Link khóa học gốc:** https://anthropic.skilljar.com/claude-platform-101
- **Nhóm chủ đề:** Claude API & Cloud Engineering
- **Nội dung:** **6 chương · 14 bài học**
- **Bản song ngữ:** [`overview.bilingual.md`](./overview.bilingual.md)

---

## Tóm tắt

Khóa học này hướng dẫn lập trình viên xây dựng ứng dụng trên Claude Platform từ nền tảng cơ bản, dù bạn mới chỉ thực hiện vài API call hay chỉ mới dùng Claude qua cửa sổ chat.

## Giới thiệu khóa học

Có một khoảng cách lớn giữa việc trò chuyện với Claude trên một tab trình duyệt và việc tích hợp Claude vào sản phẩm thực tế. Một cuộc chat chỉ trả lời câu hỏi rồi kết thúc tại đó. Trong khi đó, một ứng dụng sẽ gửi cho Claude các request có cấu trúc, cung cấp công cụ để mô hình tương tác với hệ thống thực, và vận hành vòng lặp đó cho một hoặc hàng triệu người dùng. Claude Platform ra đời để thu hẹp khoảng cách này, và việc sử dụng nền tảng này đòi hỏi một kỹ năng khác với kỹ năng viết prompt. Để khai thác hiệu quả, bạn cần hiểu cấu trúc của một request, cách một agent quyết định hành động tiếp theo, cũng như nơi phát sinh chi phí và giới hạn hệ thống.

Khóa học này hướng dẫn lập trình viên xây dựng trên Claude Platform từ nền tảng cơ bản, dù bạn từng gọi vài API hay chỉ mới dùng Claude qua giao diện chat. Chúng ta bắt đầu từ những nguyên lý cốt lõi: một API request gồm những gì, agent loop (vòng lặp tác tử) là gì, context window (cửa sổ ngữ cảnh) giới hạn phạm vi quan sát của Claude ra sao, và các công cụ cùng quyền hạn quyết định những gì Claude có thể làm như thế nào. Nhờ đó, khi đi vào các kỹ thuật ở phần sau, bạn sẽ thực sự hiểu bản chất chứ không chỉ sao chép một danh sách các lệnh gọi.

Bạn sẽ gửi request đầu tiên và đọc dữ liệu phản hồi, sau đó chọn đúng model cho từng tác vụ (Opus, Sonnet hoặc Haiku) và tự cân đo sự đánh đổi giữa chi phí và độ trễ ngay trên ví dụ của mình thay vì phỏng đoán. Tiếp theo, bạn sẽ tự tay xây dựng agent loop để thấy cách Claude hành động, quan sát và ra quyết định, rồi rút gọn vòng lặp viết tay đó bằng Tool Runner của SDK sau khi đã hiểu rõ cơ chế bên dưới. Bạn cũng sẽ mở rộng khả năng cho Claude thông qua tool use, để mô hình suy luận các bài toán phức tạp với extended thinking, đồng thời kiểm soát chi phí dễ dự đoán bằng workspace, các mức giới hạn (limits) và Console Workbench.

Phần giữa khóa học giúp mở rộng agent vượt ra ngoài mã nguồn của bạn: các công cụ tích hợp sẵn của Anthropic (tìm kiếm web, thực thi mã, truy xuất trang web) chạy trên hạ tầng của Anthropic, Skills giúp đóng gói quy trình một lần để tái sử dụng qua nhiều lần gọi, MCP server kết nối Claude với công cụ bên thứ ba mà không cần tự viết tool schema, cùng các mẫu quản lý ngữ cảnh giúp agent chạy dài hơi vẫn nằm gọn trong context window và giữ chi phí hợp lý kể cả sau lượt thứ mười.

Phần cuối tập trung vào việc ủy thác công việc. Bạn sẽ học cách phân biệt khi nào nên tự vận hành vòng lặp của riêng mình và khi nào nên để Anthropic chạy một managed agent trong sandbox giúp bạn, sau đó tự xây dựng trọn vẹn một agent như vậy từ đầu đến cuối, xử lý luồng sự kiện (event stream) khi Anthropic chạy vòng lặp và báo cáo kết quả trả về. Một bài học riêng biệt sẽ hướng dẫn bạn lập trình với API bằng chính Claude Code — đây cũng là lý do toàn bộ khóa học trở nên quan trọng: bạn cần biết thế nào là code tốt để kiểm duyệt mã nguồn do agent viết ra. Mỗi bài học đều kết thúc bằng một bản demo chạy được ngay, giúp bạn hoàn thành từng bài với sản phẩm code hoạt động thực tế.

## Yêu cầu kiến thức

- Đọc hiểu và viết code thành thạo ít nhất một ngôn ngữ lập trình, cùng với kiến thức cơ bản về dòng lệnh (CLI). Các bản demo sử dụng TypeScript SDK (@anthropic-ai/sdk) với Node và npm. Bạn không cần phải là chuyên gia TypeScript, chỉ cần theo kịp nội dung và chạy được script. (Nền tảng cũng cung cấp Python SDK; các ví dụ trong khóa học viết bằng TypeScript.) Bạn sẽ cần một tài khoản Anthropic Console và API key từ platform.claude.com, kèm một khoản credit trả trước nhỏ để chạy thử các ví dụ. Bạn không cần kinh nghiệm làm việc với LLM trước đó.

## Đối tượng phù hợp

- Lập trình viên đã quen sử dụng Claude qua cửa sổ chat và muốn tích hợp vào ứng dụng riêng, dù bạn đang bổ sung tính năng AI cho sản phẩm sẵn có hay tạo nguyên mẫu một agent từ đầu. Nếu bạn từng gửi vài API call nhưng bị chững lại ở câu hỏi "làm sao để nó tự hành động" hay "làm sao kết nối nó với các hệ thống thực tế", khóa học này chính là cầu nối từ một request đơn lẻ đến một agent sẵn sàng chạy production. Bạn không cần kinh nghiệm về agent từ trước; mỗi bài học đều kế thừa trực tiếp từ bài liền trước.

## Đề cương chi tiết

### Chương 1: Claude Platform là gì? (3 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 1.1 | Claude Platform là gì? | What is the Claude Platform? | [`Đọc tiếng Việt`](./sections/01-what-is-the-claude-platform/01-what-is-the-claude-platform.vi.md) |
| 1.2 | Lệnh gọi API đầu tiên của bạn | Your first API call | [`Đọc tiếng Việt`](./sections/01-what-is-the-claude-platform/02-your-first-api-call.vi.md) |
| 1.3 | Chọn model phù hợp | Choosing the right model | [`Đọc tiếng Việt`](./sections/01-what-is-the-claude-platform/03-choosing-the-right-model.vi.md) |

### Chương 2: Dạy Agent của bạn (3 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 2.1 | Giải thích về agent loop | The agent loop explained | [`Đọc tiếng Việt`](./sections/02-teaching-your-agent/01-the-agent-loop-explained.vi.md) |
| 2.2 | Tool use là gì? | What is tool use? | [`Đọc tiếng Việt`](./sections/02-teaching-your-agent/02-what-is-tool-use.vi.md) |
| 2.3 | Thinking là gì? | What is thinking? | [`Đọc tiếng Việt`](./sections/02-teaching-your-agent/03-what-is-thinking.vi.md) |

### Chương 3: Mở rộng Agent của bạn (4 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 3.1 | Công cụ tích hợp sẵn | Built-in tools | [`Đọc tiếng Việt`](./sections/03-extending-your-agent/01-built-in-tools.vi.md) |
| 3.2 | Skills | Skills | [`Đọc tiếng Việt`](./sections/03-extending-your-agent/02-skills.vi.md) |
| 3.3 | MCP | MCP | [`Đọc tiếng Việt`](./sections/03-extending-your-agent/03-mcp.vi.md) |
| 3.4 | Quản lý ngữ cảnh | Context management | [`Đọc tiếng Việt`](./sections/03-extending-your-agent/04-context-management.vi.md) |

### Chương 4: Managed Agents (2 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 4.1 | Managed Agents là gì? | What are managed agents? | [`Đọc tiếng Việt`](./sections/04-managed-agents/01-what-are-managed-agents.vi.md) |
| 4.2 | Xây dựng managed agent đầu tiên của bạn | Building your first managed agent | [`Đọc tiếng Việt`](./sections/04-managed-agents/02-building-your-first-managed-agent.vi.md) |

### Chương 5: Xây dựng với Claude Code (1 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 5.1 | Xây dựng với Claude Code | Building with Claude Code | [`Đọc tiếng Việt`](./sections/05-building-with-claude-code/01-building-with-claude-code.vi.md) |

### Chương 6: Bài kiểm tra (1 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 6.1 | Bài kiểm tra Claude Platform 101 | Claude Platform 101 Quiz | [`Đọc tiếng Việt`](./sections/06-quiz/01-claude-platform-101-quiz.vi.md) |
