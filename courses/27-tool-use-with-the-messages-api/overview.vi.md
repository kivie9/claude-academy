# Tool use với Messages API
**Tên gốc (EN):** Tool use with the Messages API

- **Mã khóa:** 27
- **Link khóa học gốc:** https://academy.claude.com/courses/tool-use-with-the-messages-api
- **Nhóm chủ đề:** Claude API & Cloud Engineering
- **Nội dung:** **5 chương · 10 bài học**
- **Bản song ngữ:** [`overview.bilingual.md`](./overview.bilingual.md)

---

## Tóm tắt

Nâng cấp quy trình tool use đã hoạt động sẵn để chạy đáng tin cậy, phản hồi nhanh và tiết kiệm chi phí hơn, sau đó bổ sung các tool do Anthropic cung cấp.

## Giới thiệu khóa học

Nâng cấp quy trình tool use đã hoạt động sẵn để chạy đáng tin cậy, phản hồi nhanh và tiết kiệm chi phí hơn, sau đó bổ sung các tool do Anthropic cung cấp.

## Yêu cầu kiến thức

- Nếu bạn chưa từng tự tay viết tool loop ít nhất một lần, hãy học khóa Claude Platform 101 trước. Code sử dụng Python SDK và một số bài học cũng trình bày JSON; bạn chỉ cần đọc hiểu được cả hai là đủ. Để tự tay thử nghiệm một kỹ thuật, bạn cần có API key từ tài khoản Claude Console. Để thử computer use, bạn cũng cần một môi trường desktop trong container cùng code của riêng bạn để điều khiển nó.

## Đối tượng phù hợp

- Khóa học này dành cho bạn nếu tính năng tool use đã hoạt động trong code của bạn: Claude gọi một tool bạn đã định nghĩa, code của bạn thực thi nó, rồi kết quả được trả về cho Claude. Khóa học không hướng dẫn lại vòng gọi đầu tiên đó.

## Đề cương chi tiết

### Chương 1: Các lượt gọi đáng tin cậy (2 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 1.1 | Tạo các tool để Claude chọn đúng | Creating tools that Claude picks | [`Đọc tiếng Việt`](./sections/01-reliable-calls/01-creating-tools-that-claude-picks.vi.md) |
| 1.2 | Strict tool use: Ngừng tự từ chối các tool call của chính bạn | Strict tool use: Stop rejecting your own calls | [`Đọc tiếng Việt`](./sections/01-reliable-calls/02-strict-tool-use-stop-rejecting-your-own-calls.vi.md) |

### Chương 2: Tool call song song và dạng streaming (2 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 2.1 | Gọi tool song song: Giảm độ trễ | Parallel tool calling: Cut the latency | [`Đọc tiếng Việt`](./sections/02-parallel-and-streamed-tool-calls/01-parallel-tool-calling-cut-the-latency.vi.md) |
| 2.2 | Streaming tool call: Không còn biểu tượng chờ bị đơ | Streaming tool calls: No more frozen spinners | [`Đọc tiếng Việt`](./sections/02-parallel-and-streamed-tool-calls/02-streaming-tool-calls-no-more-frozen-spinners.vi.md) |

### Chương 3: Các tool do Anthropic cung cấp (3 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 3.1 | Thực thi mã: Claude chạy mã do mình viết | Code execution: Claude runs the code it writes | [`Đọc tiếng Việt`](./sections/03-tools-anthropic-provides/01-code-execution-claude-runs-the-code-it-writes.vi.md) |
| 3.2 | Web search: Câu trả lời từ những trang web bạn tin cậy | Web search: Answers from the sites you trust | [`Đọc tiếng Việt`](./sections/03-tools-anthropic-provides/02-web-search-answers-from-the-sites-you-trust.vi.md) |
| 3.3 | Computer use: Tự động hóa phần mềm desktop không có API | Computer use: Automate desktop software with no API | [`Đọc tiếng Việt`](./sections/03-tools-anthropic-provides/03-computer-use-automate-desktop-software-with-no-api.vi.md) |

### Chương 4: Chi phí của các request dùng nhiều tool (1 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 4.1 | Cắt giảm chi phí cho các workflow dùng nhiều tool | Cut the cost of tool-heavy workflows | [`Đọc tiếng Việt`](./sections/04-costs-of-tool-heavy-requests/01-cut-the-cost-of-tool-heavy-workflows.vi.md) |

### Chương 5: Bài kiểm tra và các bước tiếp theo (2 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 5.1 | Bài kiểm tra cuối khóa | Course quiz | [`Đọc tiếng Việt`](./sections/05-quiz-and-next-steps/01-course-quiz.vi.md) |
| 5.2 | Bắt đầu sửa các tool của riêng bạn | Start fixing your own tools | [`Đọc tiếng Việt`](./sections/05-quiz-and-next-steps/02-start-fixing-your-own-tools.vi.md) |
