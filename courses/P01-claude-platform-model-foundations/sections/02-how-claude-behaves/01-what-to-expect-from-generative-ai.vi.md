# 2.1 — Kỳ vọng đúng về AI tạo sinh (Generative AI)

- **Khóa học:** Nền tảng & Hệ thống Model Claude · **Chương 2:** Cách Claude vận hành
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-platform-model-foundations/486586/scorm/150nrjj19ybs6
- **Bản tiếng Anh gốc:** [`01-what-to-expect-from-generative-ai.en.md`](./01-what-to-expect-from-generative-ai.en.md)

---

*Bài giảng · Cách Claude vận hành · · · 6 phút*

Trước khi chọn điểm truy cập và model, có năm đặc tính hành vi luôn áp dụng với Claude bất kể bạn dùng tính năng nào. Hiểu rõ chúng trước khi xây dựng quy trình làm việc (workflow) với Claude sẽ giúp bạn tránh được những nguyên nhân gây hụt hẫng và kỳ vọng lệch lạc phổ biến nhất.

Lật từng thẻ để đọc các đặc tính.

Đặc tính 1

#### Câu trả lời có sự biến thiên

Lật thẻ ↻

Hỏi Claude cùng một câu hỏi hai lần và bạn sẽ nhận được hai câu trả lời khác nhau. Cả hai đều có thể hữu ích, nhưng không nên xem câu nào là "đáp án duy nhất đúng". Đây là cách AI tạo sinh vận hành: kết quả được tạo ra dựa trên xác suất, chứ không phải truy xuất từ một cơ sở dữ liệu cố định. Hãy tính trước sự biến thiên này trong mọi workflow phụ thuộc vào tính nhất quán đầu ra và lồng ghép bước rà soát vào quy trình.

Đặc tính 2

#### Giọng điệu tự tin không đồng nghĩa với độ chính xác

Lật thẻ ↻

Claude viết với độ trôi chảy nhất quán bất kể câu trả lời thực sự có đúng hay không. Một số liệu bịa đặt vẫn được trình bày tự tin hệt như một số liệu đã kiểm chứng. Học phần 3 sẽ rèn luyện thói quen kiểm chứng; nếu thiếu thói quen này, sự trôi chảy không hề bảo chứng cho tính chính xác.

Đặc tính 3

#### Ngữ cảnh là một ngân sách hữu hạn

Lật thẻ ↻

Mỗi cuộc hội thoại với Claude đều có giới hạn bộ nhớ làm việc. Khi cuộc trò chuyện tiệm cận giới hạn, claude.ai tự động tóm tắt các tin nhắn trước đó để phiên làm việc có thể tiếp tục (trên các gói trả phí có bật Code Execution). Việc tóm tắt sẽ nén bớt chi tiết, đó là lý do các chỉ dẫn được tuân thủ ở đầu phiên làm việc kéo dài hai tiếng có thể mất hiệu lực vào cuối phiên. Bài 6 sẽ trình bày các chiến lược quản lý vấn đề này: khi nào nên bắt đầu lại, khi nào nên tóm tắt và khi nào nên lưu trữ lâu dài.

Đặc tính 4

#### Kiến thức có mốc giới hạn huấn luyện

Lật thẻ ↻

Dữ liệu huấn luyện của Claude có một mốc thời gian chốt (cutoff date). Thông tin sau mốc đó nằm ngoài phạm vi kiến thức đáng tin cậy của Claude, trừ khi bạn kết nối nguồn dữ liệu hiện hành, bật tìm kiếm web trong Chat hoặc dùng Research. Điều này ảnh hưởng đến các sự kiện mới, quy định hiện hành và dữ liệu thị trường cập nhật. Khi tính thời sự quan trọng, hãy kiểm chứng hoặc kết nối nguồn dữ liệu.

Đặc tính 5

#### Quy trình đã cấu hình sẵn vẫn tạo ra đầu ra biến thiên

Lật thẻ ↻

Một Skill được thiết lập để chạy cùng một quy trình mỗi lần sẽ giảm bớt độ biến thiên đầu ra nhưng không triệt tiêu hoàn toàn. Ngay cả một workflow được cấu hình kỹ lưỡng vẫn tạo ra kết quả khác nhau ở mỗi lần chạy. Bước rà soát vẫn luôn phải có trong quy trình của bạn bất kể Skill được xây dựng cẩn thận đến đâu. Cấu hình giúp giảm sai lệch, nhưng không thay thế được việc kiểm tra đầu ra.
