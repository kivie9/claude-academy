# 5.2 — Start fixing your own tools
**Tiêu đề (VI):** Bắt đầu sửa các tool của riêng bạn
- **Khóa học:** Tool use with the Messages API · **Chương 5:** Quiz and next steps
- **Link bài học gốc:** https://academy.claude.com/courses/tool-use-with-the-messages-api/next-steps
- **Bản tiếng Anh nguyên gốc:** [`02-start-fixing-your-own-tools.en.md`](./02-start-fixing-your-own-tools.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> **You can look at a problem in an agent that uses tools and pick the fix that suits it.** Here's a quick look back at the course.

**VI:** **Bạn có thể nhìn vào một vấn đề trong agent có sử dụng tool và chọn cách khắc phục phù hợp.** Dưới đây là phần tóm tắt nhanh lại khóa học.

## What you can do now
## Những gì bạn đã có thể làm lúc này

> **EN:**
> - **Get tool calls right.** Describe when to call each tool and when not to, test with an eval, and turn on strict tool use.

**VI:** - **Thực hiện đúng các tool call.** Mô tả rõ khi nào nên gọi và khi nào không nên gọi từng tool, kiểm thử bằng eval, và bật strict tool use.

> **EN:**
> - **Shorten the wait and show what's happening.** Run independent tool calls in parallel, and stream so users see which tool Claude chose while they wait.

**VI:** - **Rút ngắn thời gian chờ và hiển thị tiến trình đang diễn ra.** Chạy song song các tool call độc lập, và bật streaming để người dùng thấy Claude đã chọn tool nào trong lúc chờ đợi.

> **EN:**
> - **Use the tools Anthropic provides.** Add code execution and web search, which run on Anthropic's side, and keep computer use for software with no other way in.

**VI:** - **Sử dụng các tool do Anthropic cung cấp.** Thêm tính năng thực thi mã (code execution) và tìm kiếm web (web search) chạy ở phía Anthropic, đồng thời dành computer use cho những phần mềm không có cách truy cập nào khác.

> **EN:**
> - **Spend less.** Measure the input tokens in each request, cache your tool definitions, and use programmatic tool calling.

**VI:** - **Tiết kiệm chi phí hơn.** Đo lường lượng input token trong mỗi request, cache phần định nghĩa tool của bạn, và sử dụng programmatic tool calling.

## Back to your own code
## Quay lại với mã nguồn của bạn

> **EN:**
> **Go back to your own code and start with the problem that bothers you or your users most.** Apply the fix from the lesson that deals with it. The lessons stay here, so you can reopen any of them while you work.

**VI:** **Hãy quay lại với mã nguồn của riêng bạn và bắt đầu từ vấn đề gây phiền toái nhất cho bạn hoặc người dùng.** Áp dụng cách khắc phục từ bài học giải quyết đúng vấn đề đó. Các bài học vẫn luôn ở đây, vì vậy bạn có thể mở lại bất kỳ bài nào trong quá trình làm việc.

## Where to look next
## Tìm hiểu thêm ở đâu tiếp theo

> **EN:**
> | What you need | Where to find it |
> | --- | --- |
> | Help with a tool problem the lessons never covered | Troubleshooting tool use lists each symptom with its likely cause and the fix. |
> | Other tools Anthropic provides, beyond the course's three | Tool reference lists them all. |
> | Guides and code examples for building with tools | Claude Cookbook opens on its Tools category. |
> | Connecting Claude to outside services and data without defining and running every tool yourself | Introduction to Model Context Protocol is an Academy course where you build MCP servers and clients using the Python SDK. |

**VI:** | Điều bạn cần | Nơi tìm thấy |\n| --- | --- |\n| Hỗ trợ xử lý một vấn đề về tool chưa được đề cập trong các bài học | Troubleshooting tool use liệt kê từng hiện tượng kèm nguyên nhân có thể xảy ra và cách khắc phục. |\n| Các tool khác do Anthropic cung cấp, ngoài ba tool trong khóa học | Tool reference liệt kê đầy đủ tất cả các tool này. |\n| Hướng dẫn và ví dụ mã nguồn để xây dựng với tool | Claude Cookbook mở trực tiếp tại danh mục Tools. |\n| Kết nối Claude với các dịch vụ và dữ liệu bên ngoài mà không cần tự định nghĩa và vận hành mọi tool | Introduction to Model Context Protocol là một khóa học trên Academy, nơi bạn xây dựng các MCP server và MCP client bằng Python SDK. |
