# 2.2 — Thực hành dựng Prompt từ yếu đến mạnh

- **Khóa học:** Viết Prompt & Thực thi Tác vụ · **Chương 2:** Cấu trúc của một Prompt
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/prompting-task-execution/486636/scorm/2dk4fzu1k4lj
- **Bản tiếng Anh gốc:** [`02-a-worked-build.en.md`](./02-a-worked-build.en.md)

---

*Bài giảng · Cấu trúc của một Prompt · · · nằm trong Bài 2*

## Prompt yếu: mọi thứ đều để ngầm hiểu

Prompt yếu

"Hãy viết tóm tắt hoạt động vận hành quý của chúng ta."

Claude tạo ra ba đoạn văn nghe rất trôi chảy nhưng có thể mô tả gần như bất kỳ công ty nào. Không có đối tượng đọc, không có số liệu, không có định dạng, không rõ điều gì quan trọng. Đầu ra không sai, nhưng không dùng được vì prompt gần như chẳng chỉ định gì.

## Prompt mạnh: các thành phần được nêu tường minh

Prompt mạnh

"Bạn là một chuyên viên phân tích vận hành *(Role)*. Tôi đang chuẩn bị bản cập nhật một trang cho giám đốc khu vực, người chỉ quan tâm đến năng suất xử lý và chi phí chứ không quan tâm chi tiết quy trình *(Context và đối tượng đọc)*. Hãy tóm tắt dữ liệu vận hành Q3 đính kèm *(Task)*, chỉ đề cập ba chỉ số biến động hơn 10 phần trăm so với mục tiêu *(Constraint)*. Trình bày thành một tiêu đề ngắn theo sau bởi ba gạch đầu dòng, mỗi gạch đầu dòng dài một câu *(Output format)*."

Cùng một model, cùng một tập dữ liệu. Prompt thứ hai cho ra bản nháp mà chuyên viên có thể tinh chỉnh xong trong hai phút thay vì phải viết lại từ đầu. Toàn bộ sự khác biệt nằm ở mức độ đặc tả rõ ràng.

## Thói quen cần rèn luyện

Trước khi gửi bất kỳ prompt quan trọng nào

Hãy rà nhanh năm thành phần trong đầu: mình đã giao cho Claude Role chưa, đã cung cấp Context mà nó không thể tự suy ra chưa, Task đã rõ ràng chưa, đã đặt Constraints và Output format mong muốn chưa? Ba mươi giây làm rõ yêu cầu thường giúp tiết kiệm nhiều vòng sửa đi sửa lại.
