# 7.1 — Bài tập · Chọn đúng tính năng cho công việc

- **Khóa học:** Nền tảng & Hệ thống Model Claude · **Chương 7:** Lựa chọn trên Nền tảng
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-platform-model-foundations/486586/scorm/150nrjj19ybs6
- **Bản tiếng Anh gốc:** [`01-exercise-pick-the-right-feature-for-the-job.en.md`](./01-exercise-pick-the-right-feature-for-the-job.en.md)

---

*Bài tập · Lựa chọn trên Nền tảng · · · 5 phút*

Các quyết định lựa chọn trong học phần này cần được áp dụng đồng bộ cùng nhau. Điểm truy cập, lớp tính năng năng lực, cấp model và chiến lược ngữ cảnh là bốn lựa chọn gắn kết cho cùng một tác vụ. Bài tập này giúp bạn thực hành nhận diện đồng thời cả bốn yếu tố.

Sáu kịch bản chuyên môn, sáu thẻ cấu hình. Hãy ghép mỗi kịch bản với cấu hình phù hợp nhất. Mỗi thẻ chỉ dùng một lần. Kiểm tra kết quả sau khi hoàn thành — bài tập này mất khoảng năm phút.

Các thẻ cấu hình

| Thẻ | Cấu hình | Lý do |
| --- | --- | --- |
| A | Project + Skill · Sonnet | Tác vụ lặp lại có cấu trúc, ngữ cảnh ổn định, định dạng đầu ra cố định |
| B | Research · Sonnet | Tác vụ cần thông tin thời sự; mốc thời gian nằm sau dữ liệu huấn luyện đáng tin cậy |
| C | Code Execution · Haiku hoặc Sonnet | Tính toán trên tập dữ liệu xác định; kết quả bắt buộc phải chính xác |
| D | Project (kho tri thức) + Artifact · Opus | Phân tích đa nguồn tinh tế, đầu vào mơ hồ, tài liệu đầu ra quan trọng cao |
| E | Chat + Artifact · Sonnet | Tác vụ soạn thảo một lần; không cần lớp tính năng năng lực |
| F | Project + Code Execution + Skill · Sonnet | Quy trình lặp lại có đầu ra số học đã kiểm chứng và định dạng nhất quán |

**S1.** Một giám đốc marketing cần biết những đối thủ nào đã ra mắt sản phẩm trong 90 ngày qua, được tóm tắt phục vụ buổi họp lập kế hoạch.

Thẻ A · Thẻ B · Thẻ C · Thẻ D · Thẻ E · Thẻ F

**S2.** Một điều phối viên dự án soạn biên bản họp tuần theo một mẫu cố định. Dùng đúng một mẫu mỗi tuần suốt sáu tháng.

Thẻ A · Thẻ B · Thẻ C · Thẻ D · Thẻ E · Thẻ F

**S3.** Một chuyên gia tư vấn chiến lược đang soạn báo cáo phân tích dài 15 trang trình hội đồng quản trị từ bốn báo cáo tải lên, đòi hỏi diễn giải tinh tế các tín hiệu mơ hồ.

Thẻ A · Thẻ B · Thẻ C · Thẻ D · Thẻ E · Thẻ F

**S4.** Một chuyên viên phân tích nhân sự có 800 phản hồi khảo sát và cần tính tỷ lệ hoàn thành theo từng phòng ban, đánh dấu mọi phòng ban dưới 60%.

Thẻ A · Thẻ B · Thẻ C · Thẻ D · Thẻ E · Thẻ F

**S5.** Một chuyên viên phân tích tài chính chạy báo cáo chênh lệch hằng tháng: tải số liệu thực tế lên, đối chiếu ngân sách, gắn cờ các khoản chênh lệch trên 10% và định dạng theo mẫu chuẩn.

Thẻ A · Thẻ B · Thẻ C · Thẻ D · Thẻ E · Thẻ F

**S6.** Một quản lý mua hàng cần một câu trả lời nhanh dùng một lần cho thắc mắc về điều khoản thanh toán từ nhà cung cấp. Cô đã có sẵn tài liệu chính sách và nội dung email.

Thẻ A · Thẻ B · Thẻ C · Thẻ D · Thẻ E · Thẻ F

Nộp bài Bỏ qua lúc này

## Phần 2 · Bảo vệ một lựa chọn cấu hình

Ghép kịch bản với thẻ cho thấy bạn biết nhận diện cấu hình đúng. Bước này yêu cầu bạn lý giải lựa chọn đó. Xét kịch bản S3 (báo cáo phân tích 15 trang trình hội đồng quản trị từ bốn báo cáo tải lên). Trong ô bên dưới, hãy nhập model bạn sẽ chọn và một câu giải thích sự đánh đổi phía sau lựa chọn đó: lựa chọn này mang lại lợi ích gì và cái giá phải trả là gì. Sau đó mở đáp án mẫu để đối chiếu lập luận chứ không chỉ đối chiếu tên model.

Kịch bản S3

Một chuyên gia tư vấn chiến lược đang soạn báo cáo phân tích dài 15 trang trình hội đồng quản trị từ bốn báo cáo tải lên, đòi hỏi diễn giải tinh tế các tín hiệu mơ hồ.

Trong ô bên dưới, hãy nhập model bạn sẽ chọn và một câu giải thích sự đánh đổi phía sau lựa chọn đó: lựa chọn này mang lại lợi ích gì và cái giá phải trả là gì. Sau đó mở đáp án mẫu để đối chiếu lập luận chứ không chỉ đối chiếu tên model.

Xem đáp án mẫu Bỏ qua Phần B
