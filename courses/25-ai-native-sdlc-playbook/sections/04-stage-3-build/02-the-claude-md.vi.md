# 4.2 — Tệp CLAUDE.md

- **Khóa học:** Cẩm nang SDLC AI-native · **Chương 4:** Giai đoạn 3: Xây dựng
- **Link bài học gốc:** https://academy.claude.com/courses/ai-native-sdlc-playbook/claude-md
- **Bản tiếng Anh gốc:** [`02-the-claude-md.en.md`](./02-the-claude-md.en.md)

---

`CLAUDE.md` cung cấp cho Claude ngữ cảnh mà một thành viên mới cần biết, bao gồm các quy ước, câu lệnh, kiến trúc và những lỗi mà nhóm thường gặp nhất. Những kiến thức vốn nằm trong đầu mỗi người hay trên wiki sẽ trở thành một tệp để agent đọc vào đầu mỗi phiên làm việc, được cả nhóm cùng duy trì và cập nhật mỗi khi có sai sót xảy ra.

## Bắt đầu

- Điều kiện tiên quyết: Không có.

- Hạ tầng cần thiết: Một repo, đã cài đặt Claude Code và một kỹ sư nắm rõ codebase.

## Cách thực hiện

- Chạy `/init` trong repo. Claude sẽ tự tạo một tệp `CLAUDE.md` ban đầu từ những gì nó tìm thấy.

- Rút gọn tệp vừa tạo xuống chỉ còn những gì một thành viên mới cần trong ngày đầu tiên. Giữ lại các lệnh build, test và lint, những quy ước quan trọng, cùng những điểm Claude hay làm sai.

- Đưa `CLAUDE.md` vào Git ở thư mục gốc của repo để cả nhóm dùng chung một phiên bản và mọi thay đổi đều được review như code.

- Một nguyên tắc làm việc hữu ích ở đây là: khi Claude mắc cùng một lỗi đến lần thứ hai, hãy đưa cách khắc phục vào `CLAUDE.md`.

- Giữ nội dung ngắn gọn dưới một trang, vì Claude sẽ đọc toàn bộ tệp này khi bắt đầu phiên làm việc; bất kỳ thông tin lỗi thời nào cũng sẽ chiếm dụng ngữ cảnh một cách vô ích.

## Minh họa thực tế

Tệp `CLAUDE.md` này thuộc về repo cổng thông tin khách hàng của một công ty bảo hiểm. Hệ thống nội bộ cũ lưu trữ các yêu cầu bồi thường là `claims-core`, còn thư mục `intent/` lưu các tệp kế hoạch cho từng thay đổi.

`CLAUDE.md`:

markdown

```
# Claims portal
## Commands
- Build: make build
- Test: make test (unit), make itest (integration, needs docker)
- Lint: make lint (runs in CI; fix before pushing)
- Run: make run (portal on :3000, claims-api on :8000)
## Conventions
- claims-api is Python 3.12 and FastAPI. portal is TypeScript and React.
- Every endpoint needs a test in claims-api/tests.
- Dates cross the API as ISO 8601, never as formatted text.
## Architecture
- portal/ is the customer site, claims-api/ is its backend, and
  intent/ holds the intent.md, spec.md and plan.md for each change.
- Only claims-api talks to claims-core. The portal never calls it.
- claims-core allows 50 requests a second. Cache reads; never poll it.
## Things Claude gets wrong
- Do not log request or response bodies in claims-api; they can hold PII.
- Do not bump dependency versions; the platform team owns them.
```

## Lưu ý về quản trị

`CLAUDE.md` được quản lý phiên bản (version control), nhờ đó các chỉ dẫn mà agent tuân theo đều có thể review và kiểm tra lại được. Các quy ước của nhóm được áp dụng thông qua tệp này, mọi thay đổi đều được ghi lại trong lịch sử Git, và các code owner sẽ phê duyệt những thay đổi đó trong quá trình review PR.

## Cách đo lường

- Chỉ số dẫn dắt (leading indicator): Tần suất Claude lặp lại một lỗi mà lẽ ra `CLAUDE.md` đã phải ngăn chặn được. Các chỉnh sửa hoặc thay đổi đối với `CLAUDE.md` cần được theo dõi trong lịch sử Git.

- Chỉ số trễ (lagging indicator): Thời gian để một thành viên mới trong nhóm có PR đầu tiên được merge, dựa trên lịch sử PR.
