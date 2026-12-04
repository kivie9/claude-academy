# 2.2 — A Worked Build
**Tiêu đề (VI):** Thực hành dựng Prompt từ yếu đến mạnh
- **Khóa học:** Prompting & Task Execution · **Chương 2:** Anatomy of a Prompt
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/prompting-task-execution/486636/scorm/2dk4fzu1k4lj
- **Bản tiếng Anh nguyên gốc:** [`02-a-worked-build.en.md`](./02-a-worked-build.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Anatomy of a Prompt · · · included in L2*

**VI:** *Bài giảng · Cấu trúc của một Prompt · · · nằm trong Bài 2*

## Weak prompt: everything left implicit
## Prompt yếu: mọi thứ đều để ngầm hiểu

> **EN:**
> Weak prompt

**VI:** Prompt yếu

> **EN:**
> "Write a summary of our quarterly operations."

**VI:** "Hãy viết tóm tắt hoạt động vận hành quý của chúng ta."

> **EN:**
> Claude produces three plausible paragraphs that could describe almost any company. No audience, no figures, no format, no sense of what matters. The output is not wrong. It is unusable, because the prompt specified almost nothing.

**VI:** Claude tạo ra ba đoạn văn nghe rất trôi chảy nhưng có thể mô tả gần như bất kỳ công ty nào. Không có đối tượng đọc, không có số liệu, không có định dạng, không rõ điều gì quan trọng. Đầu ra không sai, nhưng không dùng được vì prompt gần như chẳng chỉ định gì.

## Strong prompt: components made explicit
## Prompt mạnh: các thành phần được nêu tường minh

> **EN:**
> Strong prompt

**VI:** Prompt mạnh

> **EN:**
> "You are an operations analyst *(role)*. I am preparing a one-page update for our regional director, who cares about throughput and cost, not process detail *(context and audience)*. Summarize the attached Q3 operations data *(task)*, covering only the three metrics that moved more than 10 percent against target *(constraint)*. Format as a short headline followed by three bullet points, each one sentence *(output format)*."

**VI:** "Bạn là một chuyên viên phân tích vận hành *(Role)*. Tôi đang chuẩn bị bản cập nhật một trang cho giám đốc khu vực, người chỉ quan tâm đến năng suất xử lý và chi phí chứ không quan tâm chi tiết quy trình *(Context và đối tượng đọc)*. Hãy tóm tắt dữ liệu vận hành Q3 đính kèm *(Task)*, chỉ đề cập ba chỉ số biến động hơn 10 phần trăm so với mục tiêu *(Constraint)*. Trình bày thành một tiêu đề ngắn theo sau bởi ba gạch đầu dòng, mỗi gạch đầu dòng dài một câu *(Output format)*."

> **EN:**
> Same model, same data. The second prompt produces a draft the analyst can refine in two minutes instead of rebuilding from scratch. The difference is entirely in the specification.

**VI:** Cùng một model, cùng một tập dữ liệu. Prompt thứ hai cho ra bản nháp mà chuyên viên có thể tinh chỉnh xong trong hai phút thay vì phải viết lại từ đầu. Toàn bộ sự khác biệt nằm ở mức độ đặc tả rõ ràng.

## The habit to build
## Thói quen cần rèn luyện

> **EN:**
> Before sending any prompt that matters

**VI:** Trước khi gửi bất kỳ prompt quan trọng nào

> **EN:**
> Run the five components in your head: have I given Claude the role, the context it cannot infer, an unambiguous task, the constraints, and the format I want back? Thirty seconds of specification routinely saves several rounds of correction.

**VI:** Hãy rà nhanh năm thành phần trong đầu: mình đã giao cho Claude Role chưa, đã cung cấp Context mà nó không thể tự suy ra chưa, Task đã rõ ràng chưa, đã đặt Constraints và Output format mong muốn chưa? Ba mươi giây làm rõ yêu cầu thường giúp tiết kiệm nhiều vòng sửa đi sửa lại.
