# 3.2 — Decompose a Parallel Case
**Tiêu đề (VI):** Phân rã một Tình huống Song song
- **Khóa học:** Prompting & Task Execution · **Chương 3:** Task Decomposition
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/prompting-task-execution/486636/scorm/2dk4fzu1k4lj
- **Bản tiếng Anh nguyên gốc:** [`02-decompose-a-parallel-case.en.md`](./02-decompose-a-parallel-case.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Task Decomposition · · · included in L3*

**VI:** *Bài giảng · Phân rã Tác vụ · · · nằm trong Bài 3*

> **EN:**
> Three deliverables, one foundation: sequence the shared extraction first.

**VI:** Ba sản phẩm đầu ra, một nền tảng chung: hãy chạy bước trích xuất dùng chung trước.

> **EN:**
> Scenario

**VI:** Kịch bản

> **EN:**
> A communications manager needs to turn a dense 20-page policy change into an internal announcement, an FAQ for staff, and a short briefing for executives. Before reading on, decompose this into an ordered sequence of steps you would run with Claude.

**VI:** Một quản lý truyền thông cần chuyển một tài liệu thay đổi chính sách dày đặc dài 20 trang thành: một thông báo nội bộ, một bộ câu hỏi thường gặp (FAQ) cho nhân viên và một bản tóm tắt ngắn cho ban điều hành. Trước khi đọc tiếp, hãy thử tự phân rã công việc này thành chuỗi các bước có thứ tự để chạy cùng Claude.

## Model decomposition
## Cách phân rã mẫu

> **EN:**
> **Step 1:** Extract the substantive changes from the policy document and what each one means in practice.

**VI:** **Bước 1:** Trích xuất các thay đổi cốt lõi từ tài liệu chính sách và ý nghĩa thực tế của từng thay đổi.

> **EN:**
> **Step 2:** Confirm the extraction is complete and accurate before building anything on top of it.

**VI:** **Bước 2:** Xác nhận bản trích xuất đã đầy đủ và chính xác trước khi xây dựng bất kỳ nội dung nào dựa trên nó.

> **EN:**
> **Step 3:** Draft the staff announcement from the confirmed change list, tuned to a general audience.

**VI:** **Bước 3:** Soạn thông báo cho nhân viên từ danh sách thay đổi đã xác nhận, điều chỉnh giọng điệu cho đối tượng đại chúng.

> **EN:**
> **Step 4:** Draft the FAQ, anticipating the questions staff will likely ask about those changes.

**VI:** **Bước 4:** Soạn bộ FAQ, dự đoán trước những câu hỏi nhân viên nhiều khả năng sẽ thắc mắc về các thay đổi đó.

> **EN:**
> **Step 5:** Draft the executive briefing, compressed down to decisions and impact.

**VI:** **Bước 5:** Soạn bản tóm tắt cho ban điều hành, cô đọng lại thành các quyết định và mức độ tác động.

## Why this order
## Vì sao lại sắp xếp theo thứ tự này

> **EN:**
> Steps 1 and 2 build a verified foundation that the three deliverables all draw on. Drafting any deliverable before the change list is confirmed risks propagating the same misreading into three documents. Sequence the shared, high-stakes extraction first; let the parallel drafts follow.

**VI:** Bước 1 và Bước 2 xây dựng một nền tảng đã kiểm chứng để cả ba sản phẩm đầu ra cùng dựa vào. Nếu vội soạn bất kỳ tài liệu nào trước khi danh sách thay đổi được xác nhận, bạn có nguy cơ nhân bản cùng một lỗi đọc hiểu sang cả ba tài liệu. Hãy xếp bước trích xuất dùng chung có độ rủi ro cao lên đầu tiên, rồi mới đến các bản nháp song song phía sau.
