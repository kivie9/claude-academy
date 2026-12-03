# 4.2 — The CLAUDE.md
**Tiêu đề (VI):** Tệp CLAUDE.md
- **Khóa học:** The AI-native SDLC playbook · **Chương 4:** Stage 3: Build
- **Link bài học gốc:** https://academy.claude.com/courses/ai-native-sdlc-playbook/claude-md
- **Bản tiếng Anh nguyên gốc:** [`02-the-claude-md.en.md`](./02-the-claude-md.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> `CLAUDE.md` gives Claude the context a new joiner would need, covering conventions, commands, architecture, and the mistakes the team sees most often. Knowledge that used to sit in people's heads and on wikis becomes a file the agent reads at the start of every session, maintained by the whole team and iterated on whenever a mistake is made.

**VI:** `CLAUDE.md` cung cấp cho Claude ngữ cảnh mà một thành viên mới cần biết, bao gồm các quy ước, câu lệnh, kiến trúc và những lỗi mà nhóm thường gặp nhất. Những kiến thức vốn nằm trong đầu mỗi người hay trên wiki sẽ trở thành một tệp để agent đọc vào đầu mỗi phiên làm việc, được cả nhóm cùng duy trì và cập nhật mỗi khi có sai sót xảy ra.

## Getting started
## Bắt đầu

> **EN:**
> - Prerequisites: None.

**VI:** - Điều kiện tiên quyết: Không có.

> **EN:**
> - Infrastructure: A repo, Claude Code installed, and one engineer who knows the codebase well.

**VI:** - Hạ tầng cần thiết: Một repo, đã cài đặt Claude Code và một kỹ sư nắm rõ codebase.

## How to execute it
## Cách thực hiện

> **EN:**
> - Run `/init` in the repo. Claude generates a starting `CLAUDE.md` from what it finds.

**VI:** - Chạy `/init` trong repo. Claude sẽ tự tạo một tệp `CLAUDE.md` ban đầu từ những gì nó tìm thấy.

> **EN:**
> - Cut the generated file down to what a new joiner would need on day one. Keep the build, test, and lint commands, the conventions that matter, and the things Claude keeps getting wrong.

**VI:** - Rút gọn tệp vừa tạo xuống chỉ còn những gì một thành viên mới cần trong ngày đầu tiên. Giữ lại các lệnh build, test và lint, những quy ước quan trọng, cùng những điểm Claude hay làm sai.

> **EN:**
> - Check `CLAUDE.md` into Git at the repo root so the whole team shares one version and changes are reviewed like code.

**VI:** - Đưa `CLAUDE.md` vào Git ở thư mục gốc của repo để cả nhóm dùng chung một phiên bản và mọi thay đổi đều được review như code.

> **EN:**
> - A working rule helps here. When Claude makes a mistake twice, the correction goes into `CLAUDE.md`.

**VI:** - Một nguyên tắc làm việc hữu ích ở đây là: khi Claude mắc cùng một lỗi đến lần thứ hai, hãy đưa cách khắc phục vào `CLAUDE.md`.

> **EN:**
> - Keep it under a page, because Claude reads all of it at the start of a session and anything stale is taking up context for no benefit.

**VI:** - Giữ nội dung ngắn gọn dưới một trang, vì Claude sẽ đọc toàn bộ tệp này khi bắt đầu phiên làm việc; bất kỳ thông tin lỗi thời nào cũng sẽ chiếm dụng ngữ cảnh một cách vô ích.

## What it looks like
## Minh họa thực tế

> **EN:**
> This `CLAUDE.md` belongs to the repo for an insurer's customer portal. The older internal system that holds the claims is `claims-core`, and `intent/` keeps the planning files for each change.

**VI:** Tệp `CLAUDE.md` này thuộc về repo cổng thông tin khách hàng của một công ty bảo hiểm. Hệ thống nội bộ cũ lưu trữ các yêu cầu bồi thường là `claims-core`, còn thư mục `intent/` lưu các tệp kế hoạch cho từng thay đổi.

> **EN:**
> `CLAUDE.md`:

**VI:** `CLAUDE.md`:

> **EN:**
> markdown

**VI:** markdown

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

## Governance considerations
## Lưu ý về quản trị

> **EN:**
> `CLAUDE.md` is version controlled, so the instructions the agent works to are reviewable and auditable. Team conventions are applied through the file, changes to it are logged in Git history, and code owners approve those changes in PR review.

**VI:** `CLAUDE.md` được quản lý phiên bản (version control), nhờ đó các chỉ dẫn mà agent tuân theo đều có thể review và kiểm tra lại được. Các quy ước của nhóm được áp dụng thông qua tệp này, mọi thay đổi đều được ghi lại trong lịch sử Git, và các code owner sẽ phê duyệt những thay đổi đó trong quá trình review PR.

## How to measure it
## Cách đo lường

> **EN:**
> - Leading indicator: How often Claude repeats a mistake `CLAUDE.md` should have caught. The corrections or changes to the `CLAUDE.md` should be tracked within the Git history.

**VI:** - Chỉ số dẫn dắt (leading indicator): Tần suất Claude lặp lại một lỗi mà lẽ ra `CLAUDE.md` đã phải ngăn chặn được. Các chỉnh sửa hoặc thay đổi đối với `CLAUDE.md` cần được theo dõi trong lịch sử Git.

> **EN:**
> - Lagging indicator: Time to first merged PR for a new member of the team from PR history.

**VI:** - Chỉ số trễ (lagging indicator): Thời gian để một thành viên mới trong nhóm có PR đầu tiên được merge, dựa trên lịch sử PR.
