# 5.2 — Bắt đầu sửa các tool của riêng bạn

- **Khóa học:** Tool use với Messages API · **Chương 5:** Bài kiểm tra và các bước tiếp theo
- **Link bài học gốc:** https://academy.claude.com/courses/tool-use-with-the-messages-api/next-steps
- **Bản tiếng Anh gốc:** [`02-start-fixing-your-own-tools.en.md`](./02-start-fixing-your-own-tools.en.md)

---

**Bạn có thể nhìn vào một vấn đề trong agent có sử dụng tool và chọn cách khắc phục phù hợp.** Dưới đây là phần tóm tắt nhanh lại khóa học.

## Những gì bạn đã có thể làm lúc này

- **Thực hiện đúng các tool call.** Mô tả rõ khi nào nên gọi và khi nào không nên gọi từng tool, kiểm thử bằng eval, và bật strict tool use.

- **Rút ngắn thời gian chờ và hiển thị tiến trình đang diễn ra.** Chạy song song các tool call độc lập, và bật streaming để người dùng thấy Claude đã chọn tool nào trong lúc chờ đợi.

- **Sử dụng các tool do Anthropic cung cấp.** Thêm tính năng thực thi mã (code execution) và tìm kiếm web (web search) chạy ở phía Anthropic, đồng thời dành computer use cho những phần mềm không có cách truy cập nào khác.

- **Tiết kiệm chi phí hơn.** Đo lường lượng input token trong mỗi request, cache phần định nghĩa tool của bạn, và sử dụng programmatic tool calling.

## Quay lại với mã nguồn của bạn

**Hãy quay lại với mã nguồn của riêng bạn và bắt đầu từ vấn đề gây phiền toái nhất cho bạn hoặc người dùng.** Áp dụng cách khắc phục từ bài học giải quyết đúng vấn đề đó. Các bài học vẫn luôn ở đây, vì vậy bạn có thể mở lại bất kỳ bài nào trong quá trình làm việc.

## Tìm hiểu thêm ở đâu tiếp theo

| Điều bạn cần | Nơi tìm thấy |\n| --- | --- |\n| Hỗ trợ xử lý một vấn đề về tool chưa được đề cập trong các bài học | Troubleshooting tool use liệt kê từng hiện tượng kèm nguyên nhân có thể xảy ra và cách khắc phục. |\n| Các tool khác do Anthropic cung cấp, ngoài ba tool trong khóa học | Tool reference liệt kê đầy đủ tất cả các tool này. |\n| Hướng dẫn và ví dụ mã nguồn để xây dựng với tool | Claude Cookbook mở trực tiếp tại danh mục Tools. |\n| Kết nối Claude với các dịch vụ và dữ liệu bên ngoài mà không cần tự định nghĩa và vận hành mọi tool | Introduction to Model Context Protocol là một khóa học trên Academy, nơi bạn xây dựng các MCP server và MCP client bằng Python SDK. |
