# 1.1 — Viết Prompt & Thực thi Tác vụ

- **Khóa học:** Viết Prompt & Thực thi Tác vụ · **Chương 1:** Giới thiệu
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/prompting-task-execution/486636/scorm/2dk4fzu1k4lj
- **Bản tiếng Anh gốc:** [`01-prompting-and-task-execution.en.md`](./01-prompting-and-task-execution.en.md)

---

*Học phần 2 · Giới thiệu · · · 4 phút*

Cùng một yêu cầu, diễn đạt theo hai cách khác nhau, sẽ tạo ra hai mức chất lượng khác nhau.

Nếu bạn bảo Claude "viết gì đó về kết quả quý 3 của chúng ta", bạn sẽ nhận về một đoạn văn chung chung. Nhưng nếu bạn chỉ rõ đối tượng đọc, ba kết quả quan trọng nhất, định dạng và độ dài, bạn sẽ có ngay một bản nháp gần như gửi đi được luôn. Model không hề thông minh hơn giữa hai yêu cầu đó — chính prompt của bạn đã tốt hơn.

Học phần này xem việc viết prompt là một kỹ năng giao tiếp có cấu trúc học được, chứ không phải một biệt tài bẩm sinh người có người không. Cấu trúc đó có tên gọi trong AI Fluency Framework: Description (Mô tả) — năng lực truyền đạt chính xác cho Claude điều bạn muốn. Description là xương sống của học phần này và là nền tảng viết prompt cho toàn bộ phần còn lại của khóa học.

## Sau khi hoàn thành học phần này, bạn sẽ có thể:

- 1. Tạo các prompt hiệu quả cho tác vụ kinh doanh và kỹ thuật bằng cấu trúc thành phần có thể lặp lại.
- 2. Áp dụng kỹ thuật phân rã tác vụ (task decomposition) để tổ chức các yêu cầu phức tạp, nhiều phần.
- 3. Lặp lại và tinh chỉnh prompt theo hướng chẩn đoán nguyên nhân để nâng cao chất lượng đầu ra.
- 4. Điều chỉnh chiến lược viết prompt theo từng loại tác vụ: phân tích, nghiên cứu, soạn thảo hoặc động não (brainstorming).

Thông điệp cốt lõi của học phần

Chất lượng đầu ra ổn định đến từ cấu trúc của prompt, chứ không phải từ sự khéo léo ngẫu hứng hay may mắn. Hãy nắm vững năm thành phần, học cách phân rã công việc phức tạp, học cách lặp lại sửa đúng thành phần bị thiếu, và học cách chọn chiến lược khớp với loại tác vụ. Bốn kỹ năng này bao phủ toàn bộ phần Prompting trong kỳ thi.

Tuyên bố miễn trừ trách nhiệm / Lưu ý về Nội dung Đào tạo

Chúng tôi xây dựng khóa học Associate — Học phần 2: Prompting & Task Execution nhằm giúp bạn giải quyết công việc thực tế với Claude. Vui lòng xem đây là tài liệu mang tính đào tạo. Nội dung không cấu thành tư vấn pháp lý, tài chính hay tư vấn chuyên môn khác, vì vậy hãy điều chỉnh kiến thức cho phù hợp với hoàn cảnh cụ thể của bạn. Sản phẩm và dịch vụ của chúng tôi phát triển rất nhanh nên một số nội dung có thể sai sót hoặc lỗi thời; hãy nhớ kiểm chứng lại trên trang web hoặc tài liệu chính thức của Anthropic. Các ví dụ và kịch bản trong khóa học chỉ mang tính minh họa và thường là hư cấu. Việc nhắc tới một công ty hay sản phẩm nào đó không đồng nghĩa với việc Anthropic bảo chứng cho họ, họ bảo chứng cho Anthropic, hay hai bên có quan hệ liên kết. Ngoài ra, việc bạn sử dụng sản phẩm và dịch vụ của Anthropic chịu sự điều chỉnh của các điều khoản, chính sách và tài liệu chính thức của chúng tôi; nếu có bất kỳ mâu thuẫn nào với nội dung khóa học, các văn bản đó sẽ được ưu tiên áp dụng.
