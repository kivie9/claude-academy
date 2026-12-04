# 2.1 — What to Expect from Generative AI
**Tiêu đề (VI):** Kỳ vọng đúng về AI tạo sinh (Generative AI)
- **Khóa học:** Claude Platform & Model Foundations · **Chương 2:** How Claude Behaves
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-platform-model-foundations/486586/scorm/150nrjj19ybs6
- **Bản tiếng Anh nguyên gốc:** [`01-what-to-expect-from-generative-ai.en.md`](./01-what-to-expect-from-generative-ai.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · How Claude Behaves · · · 6 min*

**VI:** *Bài giảng · Cách Claude vận hành · · · 6 phút*

> **EN:**
> Before selecting entry points and models, there are five behavioral properties that apply to Claude regardless of which feature you use. Understanding them before building workflows with Claude prevents the most common sources of frustration and misaligned expectations.

**VI:** Trước khi chọn điểm truy cập và model, có năm đặc tính hành vi luôn áp dụng với Claude bất kể bạn dùng tính năng nào. Hiểu rõ chúng trước khi xây dựng quy trình làm việc (workflow) với Claude sẽ giúp bạn tránh được những nguyên nhân gây hụt hẫng và kỳ vọng lệch lạc phổ biến nhất.

> **EN:**
> Flip each card to read the property.

**VI:** Lật từng thẻ để đọc các đặc tính.

> **EN:**
> Property 1

**VI:** Đặc tính 1

#### Responses vary
#### Câu trả lời có sự biến thiên

> **EN:**
> Flip ↻

**VI:** Lật thẻ ↻

> **EN:**
> Ask Claude the same question twice and you will get two different answers. Both may be useful, but neither should be viewed as the "one correct response." This is how generative AI works: outputs are produced using probability, as opposed to retrieved from a fixed database. Plan for variation in any workflow that depends on consistent outputs and build review into the process.

**VI:** Hỏi Claude cùng một câu hỏi hai lần và bạn sẽ nhận được hai câu trả lời khác nhau. Cả hai đều có thể hữu ích, nhưng không nên xem câu nào là "đáp án duy nhất đúng". Đây là cách AI tạo sinh vận hành: kết quả được tạo ra dựa trên xác suất, chứ không phải truy xuất từ một cơ sở dữ liệu cố định. Hãy tính trước sự biến thiên này trong mọi workflow phụ thuộc vào tính nhất quán đầu ra và lồng ghép bước rà soát vào quy trình.

> **EN:**
> Property 2

**VI:** Đặc tính 2

#### Confident tone is not a signal of accuracy
#### Giọng điệu tự tin không đồng nghĩa với độ chính xác

> **EN:**
> Flip ↻

**VI:** Lật thẻ ↻

> **EN:**
> Claude writes with consistent fluency regardless of whether the answer is actually correct. A fabricated statistic reads with the same assurance as a verified one. Module 3 builds verification habits; without them, fluency signals nothing about accuracy.

**VI:** Claude viết với độ trôi chảy nhất quán bất kể câu trả lời thực sự có đúng hay không. Một số liệu bịa đặt vẫn được trình bày tự tin hệt như một số liệu đã kiểm chứng. Học phần 3 sẽ rèn luyện thói quen kiểm chứng; nếu thiếu thói quen này, sự trôi chảy không hề bảo chứng cho tính chính xác.

> **EN:**
> Property 3

**VI:** Đặc tính 3

#### Context is a budget
#### Ngữ cảnh là một ngân sách hữu hạn

> **EN:**
> Flip ↻

**VI:** Lật thẻ ↻

> **EN:**
> Every Claude conversation holds a working-memory limit. As a conversation approaches its limit, claude.ai automatically summarizes earlier messages so the session can continue (on paid plans with Code Execution enabled). Summaries compress detail, which is why instructions followed at the start of a two-hour session can lose force by the end. Lesson 6 covers the strategies for managing this: when to restart, when to summarize, when to persist.

**VI:** Mỗi cuộc hội thoại với Claude đều có giới hạn bộ nhớ làm việc. Khi cuộc trò chuyện tiệm cận giới hạn, claude.ai tự động tóm tắt các tin nhắn trước đó để phiên làm việc có thể tiếp tục (trên các gói trả phí có bật Code Execution). Việc tóm tắt sẽ nén bớt chi tiết, đó là lý do các chỉ dẫn được tuân thủ ở đầu phiên làm việc kéo dài hai tiếng có thể mất hiệu lực vào cuối phiên. Bài 6 sẽ trình bày các chiến lược quản lý vấn đề này: khi nào nên bắt đầu lại, khi nào nên tóm tắt và khi nào nên lưu trữ lâu dài.

> **EN:**
> Property 4

**VI:** Đặc tính 4

#### Knowledge has a training boundary
#### Kiến thức có mốc giới hạn huấn luyện

> **EN:**
> Flip ↻

**VI:** Lật thẻ ↻

> **EN:**
> Claude's training data has a cutoff date. Information after that date is outside Claude's reliable knowledge unless you connect a current source, turn on web search in chat, or use Research. This affects recent events, current regulations, and up-to-date market data. When relevance matters, verify or connect a source.

**VI:** Dữ liệu huấn luyện của Claude có một mốc thời gian chốt (cutoff date). Thông tin sau mốc đó nằm ngoài phạm vi kiến thức đáng tin cậy của Claude, trừ khi bạn kết nối nguồn dữ liệu hiện hành, bật tìm kiếm web trong Chat hoặc dùng Research. Điều này ảnh hưởng đến các sự kiện mới, quy định hiện hành và dữ liệu thị trường cập nhật. Khi tính thời sự quan trọng, hãy kiểm chứng hoặc kết nối nguồn dữ liệu.

> **EN:**
> Property 5

**VI:** Đặc tính 5

#### Configured procedures still produce varied outputs
#### Quy trình đã cấu hình sẵn vẫn tạo ra đầu ra biến thiên

> **EN:**
> Flip ↻

**VI:** Lật thẻ ↻

> **EN:**
> A Skill set up to run the same procedure every time reduces output variance but does not eliminate it. Even a well-configured workflow produces different outputs each time it's run. Review stays in your workflow regardless of how carefully a Skill is built. Although configuration reduces variation, it does not remove the need to check the output.

**VI:** Một Skill được thiết lập để chạy cùng một quy trình mỗi lần sẽ giảm bớt độ biến thiên đầu ra nhưng không triệt tiêu hoàn toàn. Ngay cả một workflow được cấu hình kỹ lưỡng vẫn tạo ra kết quả khác nhau ở mỗi lần chạy. Bước rà soát vẫn luôn phải có trong quy trình của bạn bất kể Skill được xây dựng cẩn thận đến đâu. Cấu hình giúp giảm sai lệch, nhưng không thay thế được việc kiểm tra đầu ra.
