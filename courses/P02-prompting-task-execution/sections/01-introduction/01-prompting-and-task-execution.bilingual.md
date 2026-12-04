# 1.1 — Prompting & Task Execution
**Tiêu đề (VI):** Viết Prompt & Thực thi Tác vụ
- **Khóa học:** Prompting & Task Execution · **Chương 1:** Introduction
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/prompting-task-execution/486636/scorm/2dk4fzu1k4lj
- **Bản tiếng Anh nguyên gốc:** [`01-prompting-and-task-execution.en.md`](./01-prompting-and-task-execution.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Module 2 · Introduction · · · 4 min*

**VI:** *Học phần 2 · Giới thiệu · · · 4 phút*

> **EN:**
> The same request, phrased two ways, produces two different levels of quality.

**VI:** Cùng một yêu cầu, diễn đạt theo hai cách khác nhau, sẽ tạo ra hai mức chất lượng khác nhau.

> **EN:**
> Ask Claude to "write something about our Q3 results" and you get a generic paragraph. Specify the audience, the three results that matter, the format, and the length, and you get a draft you can almost send. The model did not get smarter between those two requests. The prompt did.

**VI:** Nếu bạn bảo Claude "viết gì đó về kết quả quý 3 của chúng ta", bạn sẽ nhận về một đoạn văn chung chung. Nhưng nếu bạn chỉ rõ đối tượng đọc, ba kết quả quan trọng nhất, định dạng và độ dài, bạn sẽ có ngay một bản nháp gần như gửi đi được luôn. Model không hề thông minh hơn giữa hai yêu cầu đó — chính prompt của bạn đã tốt hơn.

> **EN:**
> This module treats prompting as a communication discipline with learnable structure, not a knack some people have and others do not. The structure has a name in the AI Fluency Framework: Description, the competency of telling Claude precisely what you want. Description is the backbone of this module and the prompting foundation the rest of the course builds on.

**VI:** Học phần này xem việc viết prompt là một kỹ năng giao tiếp có cấu trúc học được, chứ không phải một biệt tài bẩm sinh người có người không. Cấu trúc đó có tên gọi trong AI Fluency Framework: Description (Mô tả) — năng lực truyền đạt chính xác cho Claude điều bạn muốn. Description là xương sống của học phần này và là nền tảng viết prompt cho toàn bộ phần còn lại của khóa học.

## By the end of this module, you will be able to:
## Sau khi hoàn thành học phần này, bạn sẽ có thể:

> **EN:**
> - Create effective prompts for business and technical tasks using a repeatable component structure.

**VI:** - Tạo các prompt hiệu quả cho tác vụ kinh doanh và kỹ thuật bằng cấu trúc thành phần có thể lặp lại.

> **EN:**
> - Apply task decomposition techniques to structure complex, multi-part requests.

**VI:** - Áp dụng kỹ thuật phân rã tác vụ (task decomposition) để tổ chức các yêu cầu phức tạp, nhiều phần.

> **EN:**
> - Iterate prompts diagnostically to improve output quality.

**VI:** - Lặp lại và tinh chỉnh prompt theo hướng chẩn đoán nguyên nhân để nâng cao chất lượng đầu ra.

> **EN:**
> - Adapt prompting strategy to the task type: analysis, research, drafting, or brainstorming.

**VI:** - Điều chỉnh chiến lược viết prompt theo từng loại tác vụ: phân tích, nghiên cứu, soạn thảo hoặc động não (brainstorming).

> **EN:**
> The deal in this module

**VI:** Thông điệp cốt lõi của học phần

> **EN:**
> Consistent output quality comes from prompt structure, not cleverness or luck. Learn the five components, learn to decompose complex work, learn to iterate on the component that failed, and learn to match strategy to task type. Those four skills cover the entire Prompting section of the exam.

**VI:** Chất lượng đầu ra ổn định đến từ cấu trúc của prompt, chứ không phải từ sự khéo léo ngẫu hứng hay may mắn. Hãy nắm vững năm thành phần, học cách phân rã công việc phức tạp, học cách lặp lại sửa đúng thành phần bị thiếu, và học cách chọn chiến lược khớp với loại tác vụ. Bốn kỹ năng này bao phủ toàn bộ phần Prompting trong kỳ thi.

> **EN:**
> Disclaimer / Notice for Educational Content

**VI:** Tuyên bố miễn trừ trách nhiệm / Lưu ý về Nội dung Đào tạo

> **EN:**
> We built this Associate course Module 2: Prompting & Task Execution to help you get real work done with Claude. Treat it as educational content. It doesn't constitute legal, financial, or other professional advice, so adapt what you learn to your own situation. Our products and services evolve quickly, so certain content may contain errors or be outdated; remember to verify on Anthropic's website or docs. Examples and scenarios used in the course are illustrative and often fictitious. If the course material mentions a company or product, it doesn't mean Anthropic endorses them, they endorse Anthropic, or that we're affiliated. Also note your use of Anthropic products and services is covered by our terms, policies and documentation; if anything in this course conflicts with them, they control.

**VI:** Chúng tôi xây dựng khóa học Associate — Học phần 2: Prompting & Task Execution nhằm giúp bạn giải quyết công việc thực tế với Claude. Vui lòng xem đây là tài liệu mang tính đào tạo. Nội dung không cấu thành tư vấn pháp lý, tài chính hay tư vấn chuyên môn khác, vì vậy hãy điều chỉnh kiến thức cho phù hợp với hoàn cảnh cụ thể của bạn. Sản phẩm và dịch vụ của chúng tôi phát triển rất nhanh nên một số nội dung có thể sai sót hoặc lỗi thời; hãy nhớ kiểm chứng lại trên trang web hoặc tài liệu chính thức của Anthropic. Các ví dụ và kịch bản trong khóa học chỉ mang tính minh họa và thường là hư cấu. Việc nhắc tới một công ty hay sản phẩm nào đó không đồng nghĩa với việc Anthropic bảo chứng cho họ, họ bảo chứng cho Anthropic, hay hai bên có quan hệ liên kết. Ngoài ra, việc bạn sử dụng sản phẩm và dịch vụ của Anthropic chịu sự điều chỉnh của các điều khoản, chính sách và tài liệu chính thức của chúng tôi; nếu có bất kỳ mâu thuẫn nào với nội dung khóa học, các văn bản đó sẽ được ưu tiên áp dụng.
