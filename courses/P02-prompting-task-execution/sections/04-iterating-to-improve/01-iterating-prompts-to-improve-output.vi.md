# 4.1 — Lặp lại tinh chỉnh Prompt để cải thiện Đầu ra

- **Khóa học:** Viết Prompt & Thực thi Tác vụ · **Chương 4:** Lặp lại để Cải thiện
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/prompting-task-execution/486636/scorm/2dk4fzu1k4lj
- **Bản tiếng Anh gốc:** [`01-iterating-prompts-to-improve-output.en.md`](./01-iterating-prompts-to-improve-output.en.md)

---

*Bài giảng · Lặp lại để Cải thiện · · · 8 phút*

Bản nháp đầu tiên từ Claude hiếm khi đạt chuẩn ngay lập tức. Kỹ năng cần có không phải là viết lại toàn bộ prompt khi đầu ra chưa ưng ý, mà là đọc kết quả để chẩn đoán xem thành phần nào đang hụt, rồi sửa đúng điểm đó.

## Khiếm khuyết ở đầu ra là tín hiệu chẩn đoán prompt

Mỗi kiểu kết quả chưa đạt đều trỏ ngược về một thành phần cụ thể:

| Triệu chứng | Nguyên nhân khả dĩ | Cách sửa |
| --- | --- | --- |
| Đầu ra chung chung hoặc lệch trọng tâm | Context (ngữ cảnh) bị mỏng | Bổ sung thông tin nền Claude không thể tự suy ra |
| Đầu ra trả lời sai câu hỏi | Động từ Task (nhiệm vụ) mơ hồ | Siết lại chỉ dẫn cho sắc nét |
| Đầu ra sai độ dài, giọng điệu hoặc hình thức | Thiếu Constraint hoặc Output format | Bổ sung thành phần còn thiếu |
| Đầu ra gần đạt nhưng hụt ở một phần |  | Chỉ lặp lại tinh chỉnh riêng phần đó; đừng bỏ đi cả bản nháp vốn đã đúng phần lớn |

## Sửa đúng điểm nghẽn, không viết lại toàn bộ

Khi viết lại toàn bộ prompt, bạn làm mất luôn những phần đang chạy tốt và không biết chính xác thay đổi nào đã sửa được lỗi. Hãy sửa đúng một thành phần mà đầu ra vừa chỉ ra cho bạn, gửi lại và đối chiếu. Kỷ luật chẩn đoán tương tự cũng áp dụng khi xử lý sự cố cho bất kỳ workflow kém hiệu quả nào — nội dung sẽ được đi sâu ở Học phần 7.

## Một chu trình lặp lại thực tế

Quan sát vòng lặp chẩn đoán-và-sửa chạy trên một prompt cố tình viết yếu.

Prompt vòng 1

"Viết một email theo dõi gửi khách hàng về việc giao sản phẩm bị trễ."

Đầu ra vòng 1

Một email ba đoạn chung chung, hơi mang tính phòng thủ, không nói rõ khi nào sản phẩm sẽ tới hay vì sao bị trễ. **Chẩn đoán:** Context bị mỏng (không có lý do, không có ngày giao mới) và thiếu ràng buộc về giọng điệu.

Prompt vòng 2

"Viết email cập nhật gửi khách hàng về việc trễ hai ngày đối với báo cáo phân tích. Nguyên nhân là sự cố chất lượng dữ liệu mà chúng tôi hiện đã khắc phục xong; thời gian bàn giao mới là thứ Năm. Giọng điệu: nhận trách nhiệm thẳng thắn, không xin lỗi quá đà. Giữ độ dài dưới 120 từ."

Đầu ra vòng 2

Một thông điệp gọn gàng, có trách nhiệm với đầy đủ nguyên nhân, ngày giao mới và lời kết tự tin. **Chẩn đoán:** đã rất tốt; chỉ còn thiếu dòng tiêu đề (subject line).

Prompt vòng 3

"Tốt rồi. Hãy thêm một dòng tiêu đề thể hiện tinh thần đã có hướng giải quyết, chứ không chỉ nhấn mạnh việc trễ hạn."

Ba vòng lặp, mỗi vòng sửa đúng một thành phần mà đầu ra trước đó bộc lộ. Không vòng nào vứt bỏ phần nội dung đã ổn, và đến vòng ba mức cải thiện đã nhỏ dần — đó là tín hiệu nên dừng lại.

## Biết khi nào nên dừng

Quá trình lặp lại đã hội tụ khi mỗi vòng bổ sung chỉ tạo ra thay đổi nhỏ chứ không còn cải thiện đáng kể. Tại điểm đó, tiếp tục viết thêm prompt mang lại ít giá trị hơn việc tự sửa tay nhanh một chút. Nhận biết quy luật hiệu suất giảm dần là một phần của kỹ năng: mục tiêu là kết quả dùng được, chứ không phải một câu prompt hoàn hảo.
