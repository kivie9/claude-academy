# 4.3 — A monthly report that got faster and more accurate at the same time
**Tiêu đề (VI):** Báo cáo tháng vừa nhanh hơn vừa chính xác hơn
- **Khóa học:** Claude Platform & Model Foundations · **Chương 4:** Capability Layer
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-platform-model-foundations/486586/scorm/150nrjj19ybs6
- **Bản tiếng Anh nguyên gốc:** [`03-a-monthly-report-that-got-faster-and-more-accurate-at-the-same-time.en.md`](./03-a-monthly-report-that-got-faster-and-more-accurate-at-the-same-time.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Scenario · Capability Layer*

**VI:** *Tình huống · Lớp tính năng năng lực*

> **EN:**
> (Illustrative Scenario)

**VI:** (Tình huống minh họa)

> **EN:**
> Setup

**VI:** Bối cảnh thiết lập

> **EN:**
> A business analyst produced a regulatory tracking report once a month. The task was consistent: take that month's regulatory updates, identify which applied to the portfolio, summarize the implications, and format the output per a defined template. The task was high stakes, but with a repeatable structure.

**VI:** Một chuyên viên phân tích kinh doanh phải lập báo cáo theo dõi quy định mỗi tháng một lần. Công việc lặp lại đều đặn: lấy các cập nhật quy định trong tháng, xác định quy định nào áp dụng cho danh mục đầu tư, tóm tắt tác động và định dạng đầu ra theo mẫu quy định. Đây là tác vụ có mức độ quan trọng cao nhưng cấu trúc lặp lại ổn định.

> **EN:**
> For the first two months, she ran the workflow in Chat. Each session, she uploaded the regulatory documents, re-pasted the portfolio context, and re-typed the format instructions. She ran a verification step on every numeric figure. She caught two errors in month one and one in month two, all before the report went out.

**VI:** Trong hai tháng đầu, cô chạy toàn bộ quy trình trên Chat. Mỗi phiên làm việc, cô đều tải lại tài liệu quy định, dán lại bối cảnh danh mục đầu tư và gõ lại yêu cầu định dạng. Cô luôn kiểm tra lại từng con số. Cô phát hiện hai sai sót trong tháng đầu và một sai sót trong tháng thứ hai — tất cả đều kịp sửa trước khi gửi báo cáo.

> **EN:**
> In month three, she rebuilt the workflow using the capability layer. The portfolio context and standing format instructions went into the Project, prior reports went into the knowledge base, she enabled a Skill for the report output format, and numeric calculations moved to Code Execution.

**VI:** Đến tháng thứ ba, cô xây dựng lại quy trình bằng lớp tính năng năng lực. Bối cảnh danh mục và chỉ dẫn định dạng cố định được đưa vào Project, các báo cáo cũ đưa vào kho tri thức, cô bật một Skill cho định dạng đầu ra báo cáo, và toàn bộ phép tính số học được chuyển sang Code Execution.

> **EN:**
> The time per session dropped from 65 minutes to 30, and the verification step still ran. No errors were found in months three through eight.

**VI:** Thời gian mỗi phiên làm việc giảm từ 65 phút xuống còn 30 phút, trong khi bước kiểm tra vẫn được giữ nguyên. Không còn sai sót nào được phát hiện từ tháng thứ ba đến tháng thứ tám.

## What the analyst asked before rebuilding
## Những câu hỏi chuyên viên đã đặt ra trước khi tái thiết kế

> **EN:**
> | Question | Layer it pointed to |
> | --- | --- |
> | Which parts of this task are the same every time? | Standing instructions + Skill |
> | Which reference material recurs across sessions? | Knowledge base |
> | Which outputs need to be computed correctly, not just "sound right"? | Code Execution |
> | Which context do I want to carry across sessions without re-entry? | Memory |

**VI:** | Câu hỏi | Lớp tính năng tương ứng |
| --- | --- |
| Phần nào của tác vụ giống hệt nhau ở mọi lần chạy? | Standing instructions + Skill |
| Tài liệu tham chiếu nào lặp lại qua nhiều phiên? | Knowledge base (Kho tri thức) |
| Đầu ra nào bắt buộc phải tính toán đúng thay vì chỉ "nghe có lý"? | Code Execution |
| Ngữ cảnh nào muốn mang sang các phiên sau mà không cần nhập lại? | Memory |
