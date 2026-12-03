# Giới thiệu về agent skills
**Tên gốc (EN):** Introduction to agent skills

- **Mã khóa:** 16
- **Link khóa học gốc:** https://anthropic.skilljar.com/introduction-to-agent-skills
- **Nhóm chủ đề:** Claude Code & Agents
- **Nội dung:** **1 chương · 6 bài học**
- **Bản song ngữ:** [`overview.bilingual.md`](./overview.bilingual.md)

---

## Tóm tắt

Tìm hiểu cách xây dựng, cấu hình và chia sẻ Skills trong Claude Code — các hướng dẫn markdown có thể tái sử dụng để Claude tự động áp dụng đúng lúc cho đúng tác vụ. Khóa học này dẫn dắt bạn từ việc tạo Skill đầu tiên đến phân phối chúng cho cả nhóm và xử lý các lỗi thường gặp.

## Giới thiệu khóa học

Trong khóa học này, bạn sẽ học cách ngừng lặp lại cùng một hướng dẫn và bắt đầu dạy Claude chỉ một lần. Bạn sẽ khám phá Skills là gì và chúng khác biệt như thế nào so với các tùy chọn tùy chỉnh khác trong Claude Code như CLAUDE.md, hooks và subagents. Bạn sẽ tự tạo Skill đầu tiên từ đầu — viết phần frontmatter cho SKILL.md, soạn thảo phần mô tả hiệu quả để kích hoạt khớp ngữ cảnh một cách tin cậy, và tổ chức thư mục skill theo cơ chế progressive disclosure (tiết lộ lũy tiến) nhằm sử dụng context window (cửa sổ ngữ cảnh) hiệu quả. Bạn cũng sẽ tìm hiểu các tùy chọn cấu hình nâng cao như giới hạn quyền truy cập công cụ bằng allowed-tools và sử dụng các script thực thi mà không tiêu tốn context.

Không chỉ dừng ở việc xây dựng từng Skill riêng lẻ, bạn còn học cách chia sẻ chúng với nhóm bằng cách commit vào repository, phân phối rộng rãi hơn thông qua plugins, và triển khai trên toàn tổ chức bằng cấu hình quản trị doanh nghiệp (enterprise managed settings). Bạn sẽ thấy cách gắn Skills vào các subagent tùy chỉnh để ủy thác tác vụ chuyên sâu một cách cô lập, đồng thời đi qua hướng dẫn xử lý sự cố hoàn chỉnh để chẩn đoán lỗi — từ việc skill không được kích hoạt đến xung đột độ ưu tiên và lỗi runtime. Khi hoàn thành khóa học, bạn sẽ nắm vững kiến thức để xây dựng một quy trình làm việc toàn diện dựa trên Skills, giúp Claude luôn nhất quán, tiết kiệm context và tuân thủ các tiêu chuẩn của nhóm bạn.

## Đề cương chi tiết

### Chương 1: Giới thiệu về agent skills (6 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 1.1 | Skills là gì? | What are skills? | [`Đọc tiếng Việt`](./sections/01-introduction-to-agent-skills/01-what-are-skills.vi.md) |
| 1.2 | Tạo skill đầu tiên của bạn | Creating your first skill | [`Đọc tiếng Việt`](./sections/01-introduction-to-agent-skills/02-creating-your-first-skill.vi.md) |
| 1.3 | Cấu hình và skill đa tệp | Configuration and multi-file skills | [`Đọc tiếng Việt`](./sections/01-introduction-to-agent-skills/03-configuration-and-multi-file-skills.vi.md) |
| 1.4 | Skills so với các tính năng khác của Claude Code | Skills vs. other Claude Code features | [`Đọc tiếng Việt`](./sections/01-introduction-to-agent-skills/04-skills-vs-other-claude-code-features.vi.md) |
| 1.5 | Chia sẻ skill | Sharing skills | [`Đọc tiếng Việt`](./sections/01-introduction-to-agent-skills/05-sharing-skills.vi.md) |
| 1.6 | Khắc phục sự cố skills | Troubleshooting skills | [`Đọc tiếng Việt`](./sections/01-introduction-to-agent-skills/06-troubleshooting-skills.vi.md) |
