# 1.1 — Evaluating & Validating Claude's Output
**Tiêu đề (VI):** Đánh giá & Thẩm định Đầu ra của Claude
- **Khóa học:** Evaluating & Validating Claude's Output · **Chương 1:** Introduction
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/evaluating-validating-claudes-output/486637/scorm/38okzl3o5djsl
- **Bản tiếng Anh nguyên gốc:** [`01-evaluating-and-validating-claude-s-output.en.md`](./01-evaluating-and-validating-claude-s-output.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Module 3 · Introduction · · · 4 min*

**VI:** *Học phần 3 · Giới thiệu · · · 4 phút*

> **EN:**
> Claude saved you twenty minutes drafting an analysis. One fabricated figure in that analysis, sent to a client or a regulator, can cost far more than twenty minutes to undo.

**VI:** Claude giúp bạn tiết kiệm hai mươi phút soạn thảo một bản phân tích. Nhưng chỉ một con số bịa đặt trong bản phân tích đó, nếu gửi tới khách hàng hoặc cơ quan quản lý, có thể tiêu tốn nhiều hơn hai mươi phút rất nhiều để khắc phục hậu quả.

> **EN:**
> This is the asymmetry at the center of professional AI use: the time saved is small and visible, and the cost of an unverified error is large and arrives later.

**VI:** Đó là sự bất đối xứng nằm ở trung tâm việc dùng AI trong công việc chuyên môn: thời gian tiết kiệm được thì nhỏ và thấy ngay trước mắt, còn cái giá của một lỗi chưa kiểm chứng thì rất lớn và ập đến sau đó.

> **EN:**
> This is the largest section of the certification exam, and the reason is accountability. When you put your name on a deliverable, you own every claim in it, whether you wrote the words or Claude did. This module gives you the discipline to stand behind AI-assisted work.

**VI:** Đây là phần chiếm tỷ trọng lớn nhất trong kỳ thi chứng chỉ, và lý do nằm ở trách nhiệm giải trình. Khi bạn ký tên mình lên một sản phẩm đầu ra, bạn chịu trách nhiệm cho mọi nhận định trong đó, bất kể câu chữ do bạn viết hay do Claude viết. Học phần này xây dựng kỷ luật giúp bạn tự tin bảo chứng cho công việc có sự hỗ trợ của AI.

> **EN:**
> A short cautionary case

**VI:** Một tình huống cảnh báo ngắn

> **EN:**
> A consultant asked Claude to pull supporting statistics for a client market-sizing deck. Claude returned five clean figures with confident framing. Four were sound. One, a growth rate, was fabricated, plausible enough that nobody questioned it. The figures went into a deck, the deck went to a client, and the client's own analyst flagged the fabricated figure in the room.

**VI:** Một chuyên gia tư vấn nhờ Claude tổng hợp số liệu bổ trợ cho bộ slide ước tính quy mô thị trường gửi khách hàng. Claude trả về năm con số gọn ghẽ với cách dẫn dắt đầy tự tin. Bốn con số hoàn toàn chuẩn xác. Riêng một con số — tỷ lệ tăng trưởng — lại là dữ liệu bịa đặt, nhưng nghe hợp lý đến mức không ai nghi ngờ. Bộ số liệu được đưa thẳng vào slide, slide gửi cho khách hàng, và chính chuyên viên phân tích của phía khách hàng đã chỉ ra con số bịa đặt đó ngay trong phòng họp.

> **EN:**
> The ten minutes saved on research cost a credibility hit and a week of rebuilding trust. Nothing about the figure looked wrong on the screen. That is the problem this module is intended to solve: the cost of a missed error is not paid when you save the time, it is paid later, by someone whose trust you needed.

**VI:** Mười phút tiết kiệm được ở khâu tìm số liệu đã phải trả giá bằng một vết xước uy tín và cả tuần lễ xây dựng lại niềm tin. Nhìn trên màn hình, con số đó chẳng có dấu hiệu gì bất thường. Đó chính là bài toán mà học phần này giải quyết: cái giá của một sai sót bị bỏ lọt không phải trả ngay lúc bạn tiết kiệm thời gian, mà trả về sau — trước chính những người mà bạn cần sự tin tưởng của họ.

> **EN:**
> Two competencies from the AI Fluency Framework anchor the module. Discernment is the skill of critically evaluating output against requirements, sources, and standards. Diligence is deciding when verification is required and taking responsibility for the result. Discernment is how you review; Diligence is why you must.

**VI:** Hai năng lực từ AI Fluency Framework làm trụ cột cho học phần này. Discernment (Đánh giá) là kỹ năng đánh giá phản biện đầu ra đối chiếu với yêu cầu, nguồn tài liệu và chuẩn mực chuyên môn. Diligence (Thẩm định kỹ lưỡng) là quyết định khi nào bắt buộc phải kiểm chứng và chịu trách nhiệm cho kết quả cuối cùng. Discernment là cách bạn rà soát; Diligence là lý do bạn bắt buộc phải rà soát.

## By the end of this module, you will be able to:
## Sau khi hoàn thành học phần này, bạn sẽ có thể:

> **EN:**
> - Evaluate Claude-generated output for accuracy and completeness.

**VI:** - Đánh giá đầu ra do Claude tạo ra về độ chính xác và tính đầy đủ.

> **EN:**
> - Identify hallucinations, inconsistencies, and biases in responses.

**VI:** - Nhận diện ảo giác (hallucinations), mâu thuẫn nội bộ và thiên lệch (bias) trong câu trả lời.

> **EN:**
> - Apply fact-checking and validation techniques.

**VI:** - Áp dụng các kỹ thuật kiểm chứng dữ kiện và thẩm định thông tin.

> **EN:**
> - Determine when human review or additional verification is required.

**VI:** - Xác định khi nào bắt buộc phải có con người rà soát hoặc kiểm chứng bổ sung.

> **EN:**
> - Edit, adapt, refine, and compare output for the intended audience.

**VI:** - Biên tập, điều chỉnh, tinh gọn và đối chiếu đầu ra cho đúng đối tượng người đọc mục tiêu.

> **EN:**
> - Select appropriate output formats and organize information for optimal results.

**VI:** - Chọn định dạng đầu ra phù hợp và tổ chức thông tin để đạt kết quả tối ưu.

## The deal in this module
## Thông điệp cốt lõi của học phần

> **EN:**
> You are accountable for everything you ship, created with Claude's help. Learn to evaluate output systematically, recognize the failure patterns, build verification into your prompts, know the thresholds where human review is mandatory, and choose the output format that matches the reliability the task demands.

**VI:** Bạn chịu trách nhiệm cho mọi thứ mình bàn giao dù có sự hỗ trợ của Claude. Hãy học cách đánh giá đầu ra có hệ thống, nhận diện các dạng lỗi thường gặp, lồng ghép bước kiểm chứng ngay vào prompt, nắm rõ ngưỡng bắt buộc có con người rà soát và chọn định dạng đầu ra tương xứng với độ tin cậy mà tác vụ đòi hỏi.

> **EN:**
> Disclaimer / Notice for Educational Content

**VI:** Tuyên bố miễn trừ trách nhiệm / Lưu ý về Nội dung Đào tạo

> **EN:**
> We built this Associate course Module 3: Evaluating & Validating Claude's Output to help you get real work done with Claude. Treat it as educational content. It doesn't constitute legal, financial, or other professional advice, so adapt what you learn to your own situation. Our products and services evolve quickly, so certain content may contain errors or be outdated; remember to verify on Anthropic's website or docs. Examples and scenarios used in the course are illustrative and often fictitious. If the course material mentions a company or product, it doesn't mean Anthropic endorses them, they endorse Anthropic, or that we're affiliated. Also note your use of Anthropic products and services is covered by our terms, policies and documentation; if anything in this course conflicts with them, they control.

**VI:** Chúng tôi xây dựng khóa học Associate — Học phần 3: Evaluating & Validating Claude's Output nhằm giúp bạn giải quyết công việc thực tế với Claude. Vui lòng xem đây là tài liệu mang tính đào tạo. Nội dung không cấu thành tư vấn pháp lý, tài chính hay tư vấn chuyên môn khác, vì vậy hãy điều chỉnh kiến thức cho phù hợp với hoàn cảnh cụ thể của bạn. Sản phẩm và dịch vụ của chúng tôi phát triển rất nhanh nên một số nội dung có thể sai sót hoặc lỗi thời; hãy nhớ kiểm chứng lại trên trang web hoặc tài liệu chính thức của Anthropic. Các ví dụ và kịch bản trong khóa học chỉ mang tính minh họa và thường là hư cấu. Việc nhắc tới một công ty hay sản phẩm nào đó không đồng nghĩa với việc Anthropic bảo chứng cho họ, họ bảo chứng cho Anthropic, hay hai bên có quan hệ liên kết. Ngoài ra, việc bạn sử dụng sản phẩm và dịch vụ của Anthropic chịu sự điều chỉnh của các điều khoản, chính sách và tài liệu chính thức của chúng tôi; nếu có bất kỳ mâu thuẫn nào với nội dung khóa học, các văn bản đó sẽ được ưu tiên áp dụng.
