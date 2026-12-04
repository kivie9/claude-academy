# 4.3 — Báo cáo tháng vừa nhanh hơn vừa chính xác hơn

- **Khóa học:** Nền tảng & Hệ thống Model Claude · **Chương 4:** Lớp tính năng năng lực
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-platform-model-foundations/486586/scorm/150nrjj19ybs6
- **Bản tiếng Anh gốc:** [`03-a-monthly-report-that-got-faster-and-more-accurate-at-the-same-time.en.md`](./03-a-monthly-report-that-got-faster-and-more-accurate-at-the-same-time.en.md)

---

*Tình huống · Lớp tính năng năng lực*

(Tình huống minh họa)

Bối cảnh thiết lập

Một chuyên viên phân tích kinh doanh phải lập báo cáo theo dõi quy định mỗi tháng một lần. Công việc lặp lại đều đặn: lấy các cập nhật quy định trong tháng, xác định quy định nào áp dụng cho danh mục đầu tư, tóm tắt tác động và định dạng đầu ra theo mẫu quy định. Đây là tác vụ có mức độ quan trọng cao nhưng cấu trúc lặp lại ổn định.

Trong hai tháng đầu, cô chạy toàn bộ quy trình trên Chat. Mỗi phiên làm việc, cô đều tải lại tài liệu quy định, dán lại bối cảnh danh mục đầu tư và gõ lại yêu cầu định dạng. Cô luôn kiểm tra lại từng con số. Cô phát hiện hai sai sót trong tháng đầu và một sai sót trong tháng thứ hai — tất cả đều kịp sửa trước khi gửi báo cáo.

Đến tháng thứ ba, cô xây dựng lại quy trình bằng lớp tính năng năng lực. Bối cảnh danh mục và chỉ dẫn định dạng cố định được đưa vào Project, các báo cáo cũ đưa vào kho tri thức, cô bật một Skill cho định dạng đầu ra báo cáo, và toàn bộ phép tính số học được chuyển sang Code Execution.

Thời gian mỗi phiên làm việc giảm từ 65 phút xuống còn 30 phút, trong khi bước kiểm tra vẫn được giữ nguyên. Không còn sai sót nào được phát hiện từ tháng thứ ba đến tháng thứ tám.

## Những câu hỏi chuyên viên đã đặt ra trước khi tái thiết kế

| Câu hỏi | Lớp tính năng tương ứng |
| --- | --- |
| Phần nào của tác vụ giống hệt nhau ở mọi lần chạy? | Standing instructions + Skill |
| Tài liệu tham chiếu nào lặp lại qua nhiều phiên? | Knowledge base (Kho tri thức) |
| Đầu ra nào bắt buộc phải tính toán đúng thay vì chỉ "nghe có lý"? | Code Execution |
| Ngữ cảnh nào muốn mang sang các phiên sau mà không cần nhập lại? | Memory |
