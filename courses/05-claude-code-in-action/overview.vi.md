# Claude Code thực chiến
**Tên gốc (EN):** Claude Code in Action

- **Mã khóa:** 05
- **Link khóa học gốc:** https://anthropic.skilljar.com/claude-code-in-action
- **Nhóm chủ đề:** Claude Code & Agents
- **Nội dung:** **5 chương · 10 bài học**
- **Bản song ngữ:** [`overview.bilingual.md`](./overview.bilingual.md)

---

## Tóm tắt

Vận hành các phiên làm việc Claude Code dài hạn, tự động và đáng tin cậy: điều hướng, cấu hình, tự động hóa và kiểm chứng

## Giới thiệu khóa học

Khóa học Claude Code thực chiến hướng dẫn bạn vận hành Claude Code vượt qua những tác vụ nhanh gọn thông thường và tin tưởng vào kết quả đạt được. Bạn sẽ học cách khoanh vùng phạm vi và điều hướng các phiên làm việc dài, viết các chỉ dẫn mà Claude thực sự tuân thủ, áp đặt những quy tắc không thể bỏ qua, bàn giao công việc cho các lượt chạy tự động và theo lịch trình, đồng thời kiểm chứng thành quả khi không có người giám sát. Sau khi hoàn thành, bạn có thể giao cho Claude hàng giờ làm việc, rời đi làm việc khác và tự tin kiểm tra lại những gì Claude đã thực hiện.

## Mục tiêu học tập

- Sau khi hoàn thành khóa học này, bạn sẽ có thể:
- Khoanh vùng công việc bằng Plan mode, điều hướng quá trình compaction (nén ngữ cảnh) để bản tóm tắt giữ lại những thông tin quan trọng, và điều chỉnh kịp thời bằng menu rewind
- Chạy các phiên tự hành với goal và loop, đồng thời vận hành an toàn các agent song song bằng worktree
- Viết tệp CLAUDE.md tinh gọn mà Claude thực sự tuân theo, đặt đúng từng quy tắc vào đúng bề mặt chỉ dẫn (instruction surface)
- Đóng gói các quy trình lặp lại thành skill, bắt đầu với một skill kiểm chứng để rà soát công việc của Claude
- Chọn đúng permission mode (chế độ cấp quyền) phù hợp cho từng tác vụ, từ rà soát trực tiếp đến các pipeline tự động không giám sát
- Áp đặt các quy tắc bắt buộc bằng hook, sử dụng JSON quyết định cấp quyền (permission-decision JSON) và exit code để kiểm soát vòng lặp
- Lập lịch chạy prompt dưới dạng routine, chạy các tác vụ headless với đầu ra có cấu trúc, và tích hợp Claude vào pull request thông qua managed code review cùng GitHub Action
- Kiểm chứng các lượt chạy không giám sát tương xứng với mức độ bạn theo dõi, và đóng gói cấu hình đáng tin cậy thành một plugin để cả nhóm có thể cài đặt

## Yêu cầu kiến thức

- Bạn đã từng sử dụng Claude Code cho các prompt đơn lẻ
- Nắm kiến thức cơ bản về Git và dòng lệnh (command line)

## Đối tượng phù hợp

- Các lập trình viên đã sử dụng Claude Code cho các prompt đơn lẻ và muốn chuyển sang các quy trình làm việc dài hơn, ít cần giám sát hơn và áp dụng trên phạm vi toàn nhóm

## Đề cương chi tiết

### Chương 1: Điều hướng công việc (1 bài)

Học cách giữ Claude đi đúng hướng trong suốt một phiên làm việc dài. Bạn sẽ khoanh vùng công việc bằng Plan mode, điều hướng quá trình compaction để bản tóm tắt giữ lại những thông tin cốt lõi, sử dụng menu rewind để điều chỉnh kịp thời, và lựa chọn linh hoạt giữa điều hướng trực tiếp với các lượt chạy tự hành bằng goal và loop.

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 1.1 | Điều hướng các phiên làm việc dài | Steering Long Sessions | [`Đọc tiếng Việt`](./sections/01-steer-the-work/01-steering-long-sessions.vi.md) |

### Chương 2: Cấu hình Claude (4 bài)

Thiết lập ba bề mặt chỉ dẫn để Claude vận hành đúng theo yêu cầu dự án của bạn. Bạn sẽ viết một tệp CLAUDE.md tinh gọn mà Claude thực sự tuân theo, đóng gói các quy trình lặp lại thành skill, chọn đúng permission mode cho từng tác vụ, và áp đặt các quy tắc bất khả xâm phạm bằng hook.

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 2.1 | Viết CLAUDE.md để Claude tuân thủ | A CLAUDE.md That Follows | [`Đọc tiếng Việt`](./sections/02-configure-claude/01-a-claude-md-that-follows.vi.md) |
| 2.2 | Skill kiểm chứng | Verification Skills | [`Đọc tiếng Việt`](./sections/02-configure-claude/02-verification-skills.vi.md) |
| 2.3 | Chế độ phân quyền | Permission Modes | [`Đọc tiếng Việt`](./sections/02-configure-claude/03-permission-modes.vi.md) |
| 2.4 | Hooks | Hooks | [`Đọc tiếng Việt`](./sections/02-configure-claude/04-hooks.vi.md) |

### Chương 3: Tự động hóa tác vụ lặp lại (2 bài)

Ngừng làm thủ công những tác vụ mà bạn đã tin tưởng giao phó. Bạn sẽ lập lịch chạy prompt dưới dạng routine trên hạ tầng của Anthropic, chuyển sang headless mode khi tác vụ cần tích hợp vào pipeline riêng, và kết nối Claude vào các pull request thông qua managed code review cùng GitHub Action.

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 3.1 | Tác vụ định kỳ và chế độ headless | Scheduled tasks and headless | [`Đọc tiếng Việt`](./sections/03-automate-repeat-work/01-scheduled-tasks-and-headless.vi.md) |
| 3.2 | GitHub Actions và Code Review | GitHub Actions and Code Review | [`Đọc tiếng Việt`](./sections/03-automate-repeat-work/02-github-actions-and-code-review.vi.md) |

### Chương 4: Kiểm chứng và chia sẻ (2 bài)

Đảm bảo quy trình làm việc tự động luôn an toàn và dễ dàng chia sẻ. Bạn sẽ kiểm chứng các lượt chạy không giám sát tương xứng với mức độ bạn theo dõi, kiểm soát từng lượt chạy dựa trên kết quả kiểm thử thực tế bằng hook, và đóng gói cấu hình đáng tin cậy thành một plugin để cả nhóm có thể cài đặt.

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 4.1 | Kiểm chứng để tin cậy: Xác minh các phiên chạy không giám sát | Trust It: Verifying Unsupervised Runs | [`Đọc tiếng Việt`](./sections/04-verify-and-share/01-trust-it-verifying-unsupervised-runs.vi.md) |
| 4.2 | Plugins | Plugins | [`Đọc tiếng Việt`](./sections/04-verify-and-share/02-plugins.vi.md) |

### Chương 5: Bài kiểm tra (1 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 5.1 | Bài kiểm tra khóa học | Course Quiz | [`Đọc tiếng Việt`](./sections/05-quiz/01-course-quiz.vi.md) |
