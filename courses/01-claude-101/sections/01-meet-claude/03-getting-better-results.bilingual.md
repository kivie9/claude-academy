# 1.3 — Getting better results
**Tiêu đề (VI):** Đạt kết quả tốt hơn
- **Khóa học:** Claude 101 · **Chương 1:** Meet Claude
- **Link bài học gốc:** https://academy.claude.com/courses/claude-101/getting-better-results
- **Bản tiếng Anh nguyên gốc:** [`03-getting-better-results.en.md`](./03-getting-better-results.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> Claude Cowork is now just Claude. What you learn here still works, just ask Claude

**Bản dịch ghi chú cập nhật (VI):** Claude Cowork nay chỉ còn là Claude. Những gì bạn học ở đây vẫn áp dụng được, chỉ cần hỏi Claude

## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 12 minutes*

**VI:** *Thời lượng ước tính: 12 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau khi hoàn thành bài học này, bạn sẽ có thể:

> **EN:**
> - Recognize common challenges when starting out with AI and use troubleshooting techniques to overcome them

**VI:** - Nhận diện các thách thức thường gặp khi mới làm việc với AI và áp dụng các kỹ thuật khắc phục để xử lý

> **EN:**
> - Define AI Fluency and know where to go to learn more about working with AI in a fluent way

**VI:** - Định nghĩa AI Fluency (năng lực sử dụng AI thành thạo) và biết nơi tìm hiểu thêm để làm việc với AI một cách thuần thục

> **EN:**
> - Explain how you might set up evals to better understand how Claude might perform with your unique workflows

**VI:** - Giải thích cách thiết lập eval (đánh giá) để hiểu rõ hơn mức độ hiệu quả của Claude đối với các quy trình làm việc đặc thù của bạn

## Common challenges and how to fix them
## Các thách thức thường gặp và cách khắc phục

> **EN:**
> As you start working with Claude, you'll likely encounter moments where the response isn't quite what you expected. This is normal—and it's an opportunity to refine your approach. Here are some of the most common challenges and how to address them.

**VI:** Khi mới bắt đầu làm việc với Claude, bạn có thể gặp những lúc câu trả lời chưa hoàn toàn như mong đợi. Điều này rất bình thường — và đó là cơ hội để bạn tinh chỉnh cách tiếp cận của mình. Dưới đây là một số thách thức phổ biến nhất cùng cách xử lý.

> **EN:**
> | **Challenge** | **What's happening** | **Try this**

**VI:** | **Thách thức** | **Nguyên nhân** | **Hãy thử cách này**

> **EN:**
> | **Claude's response is too generic** | Your prompt didn't include enough context about your specific situation | Add details about your audience, role, or constraints. Instead of "Write an email about the project delay," try "Write an email to our enterprise client explaining that the software integration will be delayed by two weeks. They've been patient so far but this is the second delay. Keep it professional but apologetic."

**VI:** | **Câu trả lời của Claude quá chung chung** | Prompt của bạn chưa cung cấp đủ ngữ cảnh về tình huống cụ thể | Bổ sung chi tiết về đối tượng người đọc, vai trò hoặc các ràng buộc. Thay vì "Hãy viết email thông báo trễ tiến độ dự án", hãy thử: "Hãy viết một email gửi khách hàng doanh nghiệp giải thích rằng việc tích hợp phần mềm sẽ bị lùi lại hai tuần. Đến nay họ đã rất kiên nhẫn nhưng đây là lần trễ thứ hai. Giữ giọng văn chuyên nghiệp nhưng chân thành xin lỗi."

> **EN:**
> | **The response is too long (or too short)** | Claude is guessing at appropriate length | Be explicit: "Give me a two-paragraph summary" or "Keep this under 100 words" or "I need a comprehensive analysis—length isn't a concern."

**VI:** | **Câu trả lời quá dài (hoặc quá ngắn)** | Claude đang tự phỏng đoán độ dài phù hợp | Hãy nêu rõ yêu cầu: "Tóm tắt cho tôi trong hai đoạn văn", "Viết dưới 100 từ" hoặc "Tôi cần một bản phân tích toàn diện — độ dài không thành vấn đề."

> **EN:**
> | **Claude didn't follow my format** | Claude understood *what* you want but not *how* you want it presented | Show, don't just tell. Provide an example of the format, or describe the structure explicitly: "Use bullet points with bold headers for each section."

**VI:** | **Claude không làm theo đúng định dạng tôi muốn** | Claude hiểu *nội dung* bạn muốn nhưng chưa rõ *cách trình bày* bạn mong đợi | Hãy minh họa thay vì chỉ mô tả suông. Cung cấp một ví dụ về định dạng hoặc mô tả cấu trúc thật cụ thể: "Dùng gạch đầu dòng với tiêu đề in đậm cho từng phần."

> **EN:**
> | **I got confident-sounding information that turned out to be wrong** | Claude occasionally generates plausible but incorrect information, especially with specific facts or niche topics | For high-stakes work, verify key facts independently. Ask Claude to cite sources or indicate confidence level. Enable web search to ground responses in current information.

**VI:** | **Tôi nhận được thông tin nghe rất chắc chắn nhưng lại sai** | Claude đôi khi tạo ra thông tin nghe có vẻ hợp lý nhưng không chính xác, đặc biệt với các dữ kiện cụ thể hoặc chủ đề chuyên sâu hẹp | Với những công việc quan trọng, hãy kiểm chứng độc lập các thông tin then chốt. Yêu cầu Claude trích dẫn nguồn hoặc nêu rõ mức độ tự tin. Bật tính năng tìm kiếm web để neo câu trả lời vào thông tin cập nhật.

> **EN:**
> | **The tone isn't right** | Claude defaults to helpful and professional, which may not match your needs | Describe the tone in plain language: "Make this more conversational" or "This should sound authoritative and formal." Provide an example of writing in the style you want.

**VI:** | **Giọng văn chưa phù hợp** | Mặc định Claude sử dụng giọng văn hữu ích và chuyên nghiệp, điều này có thể không hợp với nhu cầu của bạn | Mô tả giọng văn bằng ngôn ngữ tự nhiên: "Viết theo kiểu trò chuyện thân mật hơn" hoặc "Đoạn này cần giọng điệu trang trọng và có uy tín." Đưa ra một đoạn văn mẫu theo phong cách bạn muốn.

## The iteration mindset
## Tư duy lặp và tinh chỉnh

> **EN:**
> One of the most important shifts when working with Claude is recognizing that your first prompt rarely produces a perfect result—and that's okay. Think of your initial prompt as the start of a conversation, not a one-shot request.

**VI:** Một trong những thay đổi tư duy quan trọng nhất khi làm việc với Claude là nhận ra rằng prompt đầu tiên của bạn hiếm khi cho ra kết quả hoàn hảo ngay — và điều đó hoàn toàn bình thường. Hãy xem prompt ban đầu như điểm khởi đầu của một cuộc trò chuyện, chứ không phải một yêu cầu xử lý dứt điểm trong một lần.

> **EN:**
> Effective Claude users:

**VI:** Những người dùng Claude hiệu quả thường:

> **EN:**
> - **Treat first drafts as starting points.** Review what Claude produces, identify what's working and what isn't, then refine.

**VI:** - **Xem bản nháp đầu tiên là điểm xuất phát.** Đọc lại kết quả Claude tạo ra, xác định điểm nào đạt và điểm nào chưa ổn, rồi tinh chỉnh tiếp.

> **EN:**
> - **Give specific feedback.** "Make it shorter" is fine, but "Cut the first two paragraphs and make the conclusion more action-oriented" is better.

**VI:** - **Đưa ra phản hồi cụ thể.** "Viết ngắn lại" cũng được, nhưng "Cắt bỏ hai đoạn đầu và viết phần kết luận mang tính định hướng hành động hơn" sẽ hiệu quả hơn nhiều.

> **EN:**
> - **Know when to start fresh.** If a conversation has gone off track, sometimes it's faster to open a new chat with a clearer prompt than to try to redirect.

**VI:** - **Biết khi nào nên bắt đầu lại.** Nếu cuộc trò chuyện đã đi chệch hướng, đôi khi mở một đoạn chat mới với prompt rõ ràng hơn sẽ nhanh hơn việc cố gắng điều hướng lại.

## What is AI Fluency?
## AI Fluency là gì?

> **EN:**
> AI Fluency is the ability to collaborate effectively with AI tools—not just knowing which buttons to click, but developing the judgment to use AI well across different situations.

**VI:** AI Fluency (năng lực sử dụng AI thành thạo) là khả năng cộng tác hiệu quả với các công cụ AI — không chỉ là biết bấm nút nào, mà còn là rèn luyện khả năng phán đoán để sử dụng AI tốt trong nhiều tình huống khác nhau.

> **EN:**
> The **4D Framework for AI Fluency**, developed through research collaboration between Professor Rick Dakan (Ringling College of Art and Design) and Professor Joseph Feller (University College Cork), identifies four core competencies that, when combined, can help you make the most of your AI interactions:

**VI:** **Khung 4D cho AI Fluency** (4D Framework for AI Fluency), được phát triển qua hợp tác nghiên cứu giữa Giáo sư Rick Dakan (Ringling College of Art and Design) và Giáo sư Joseph Feller (University College Cork), xác định bốn năng lực cốt lõi mà khi kết hợp lại sẽ giúp bạn khai thác tối đa các tương tác với AI:

> **EN:**
> - **Delegation:** Deciding on what work should be done by humans, what work should be done by AI, and how to distribute tasks between them. Includes understanding your goals, AI capabilities, and making strategic choices about collaboration.

**VI:** - **Delegation (Phân giao):** Quyết định việc nào nên do con người thực hiện, việc nào nên giao cho AI và cách phân bổ nhiệm vụ giữa hai bên. Điều này bao gồm việc hiểu rõ mục tiêu của bạn, năng lực của AI và đưa ra lựa chọn chiến lược cho sự cộng tác.

> **EN:**
> - **Description:** Effectively communicating with AI systems. Includes clearly defining outputs, guiding AI processes, and specifying desired AI behaviors and interactions.

**VI:** - **Description (Mô tả):** Giao tiếp hiệu quả với các hệ thống AI. Điều này bao gồm việc định nghĩa rõ đầu ra, định hướng quy trình xử lý và chỉ rõ hành vi cũng như cách tương tác mong muốn của AI.

> **EN:**
> - **Discernment:** Thoughtfully and critically evaluating AI outputs, processes, behaviors and interactions. Includes assessing quality, accuracy, appropriateness, and determining areas for improvement.

**VI:** - **Discernment (Đánh giá & Thẩm định):** Đánh giá cẩn trọng và có tư duy phản biện đối với đầu ra, quy trình, hành vi và tương tác của AI. Điều này bao gồm việc xem xét chất lượng, độ chính xác, mức độ phù hợp và xác định những điểm cần cải thiện.

> **EN:**
> - **Diligence:** Using AI responsibly and ethically. Includes making thoughtful choices about AI systems and interactions, maintaining transparency, and taking accountability for AI-assisted work.

**VI:** - **Diligence (Trách nhiệm & Thận trọng):** Sử dụng AI một cách có trách nhiệm và đạo đức. Điều này bao gồm việc cân nhắc kỹ lưỡng khi lựa chọn hệ thống và cách tương tác với AI, duy trì tính minh bạch và chịu trách nhiệm cho các sản phẩm có sự hỗ trợ của AI.

> **EN:**
> You've already been practicing these skills throughout this course. The prompt framework from Lesson 2 (setting the stage, defining the task, specifying rules) is rooted in Description. The troubleshooting techniques above draw on Discernment and Diligence.

**VI:** Bạn đã thực hành những kỹ năng này xuyên suốt khóa học. Khung viết prompt ở Bài 2 (thiết lập bối cảnh, xác định nhiệm vụ, nêu rõ quy tắc) bắt nguồn từ năng lực Description. Các kỹ thuật khắc phục sự cố ở trên dựa trên Discernment và Diligence.

> **EN:**
> To learn more, check out our free [AI Fluency course](https://academy.claude.com/courses/ai-fluency-framework-foundations) that explore all four competencies in depth, with practical exercises and real-world applications.

**VI:** Để tìm hiểu thêm, hãy tham khảo [khóa học AI Fluency](https://academy.claude.com/courses/ai-fluency-framework-foundations) miễn phí của chúng tôi, nơi đi sâu vào cả bốn năng lực kèm theo bài tập thực hành và ứng dụng thực tế.

## Evaluating Claude for your workflows
## Đánh giá Claude cho quy trình làm việc của bạn

> **EN:**
> As you start integrating Claude into more of your work, you might wonder: how do I know if Claude is actually good at this particular task?

**VI:** Khi bắt đầu tích hợp Claude vào nhiều công việc hơn, bạn có thể tự hỏi: làm sao biết Claude có thực sự làm tốt tác vụ cụ thể này hay không?

> **EN:**
> This is where Discernment becomes essential. Evals (short for evaluations) are a way to develop intuition for assessing Claude's outputs on the tasks that matter to you. They're systematic ways to test how well Claude performs on specific types of tasks that matter to you.

**VI:** Đây là lúc năng lực Discernment trở nên thiết yếu. Eval (viết tắt của evaluation — đánh giá) là cách giúp bạn hình thành trực giác khi thẩm định đầu ra của Claude cho những tác vụ quan trọng với bạn. Đây là những phương pháp có hệ thống để kiểm chứng mức độ hiệu quả của Claude trên từng loại tác vụ cụ thể.

### Why evals matter
### Vì sao eval lại quan trọng

> **EN:**
> Your work is unique. Claude might excel at drafting marketing copy but need more guidance for technical documentation in your specific domain. Running simple evals helps you:

**VI:** Công việc của bạn mang tính đặc thù riêng. Claude có thể rất xuất sắc trong việc viết nội dung tiếp thị nhưng lại cần nhiều hướng dẫn hơn đối với tài liệu kỹ thuật thuộc lĩnh vực chuyên môn của bạn. Việc chạy các bài eval đơn giản giúp bạn:

> **EN:**
> - Understand where Claude adds the most value in your workflow

**VI:** - Hiểu rõ Claude mang lại nhiều giá trị nhất ở khâu nào trong quy trình làm việc

> **EN:**
> - Identify tasks where you'll need to provide more context or examples

**VI:** - Xác định những tác vụ mà bạn cần cung cấp thêm ngữ cảnh hoặc ví dụ

> **EN:**
> - Build confidence in Claude's outputs for recurring tasks

**VI:** - Tạo dựng sự tin tưởng vào đầu ra của Claude cho các tác vụ lặp lại thường xuyên

### A simple eval approach
### Một cách tiếp cận eval đơn giản

> **EN:**
> You don't need complex infrastructure to evaluate Claude. Here's a practical approach:

**VI:** Bạn không cần hạ tầng phức tạp để đánh giá Claude. Dưới đây là một cách làm thực tế:

> **EN:**
> - **Gather examples.** Collect 5-10 examples of a task you do regularly—emails you've written, reports you've created, analyses you've done.

**VI:** - **Thu thập ví dụ mẫu.** Tập hợp 5–10 ví dụ về một tác vụ bạn làm thường xuyên — chẳng hạn email bạn đã viết, báo cáo bạn đã lập hoặc bản phân tích bạn đã thực hiện.

> **EN:**
> - **Create test prompts.** Write prompts that would generate similar outputs. Include the context you'd naturally have when doing this work.

**VI:** - **Tạo các prompt thử nghiệm.** Viết các prompt nhằm tạo ra kết quả tương tự. Đưa vào đó phần ngữ cảnh mà bạn vốn có khi tự thực hiện công việc này.

> **EN:**
> - **Compare outputs.** Run your prompts and compare Claude's responses to your examples. Ask yourself: Does Claude capture the key information?

**VI:** - **So sánh kết quả.** Chạy các prompt của bạn và đối chiếu phản hồi của Claude với các ví dụ mẫu. Hãy tự hỏi: Claude có nắm bắt được các thông tin cốt lõi không?

> **EN:**
> - Is the tone and style appropriate?

**VI:** - Giọng văn và phong cách đã phù hợp chưa?

> **EN:**
> - What's missing or could be improved?

**VI:** - Có điểm nào còn thiếu hoặc có thể cải thiện không?

> **EN:**
> - **Refine your approach.** Based on what you learn, adjust your prompts, add examples to show Claude what good looks like, or identify where human review is essential.

**VI:** - **Tinh chỉnh cách tiếp cận.** Dựa trên những gì quan sát được, hãy điều chỉnh prompt, bổ sung ví dụ để minh họa cho Claude thấy thế nào là đạt chuẩn, hoặc xác định khâu nào bắt buộc cần con người rà soát.

### Example: Using Claude for data analysis
### Ví dụ: Sử dụng Claude để phân tích dữ liệu

> **EN:**
> The video above is taken from our AI Fluency for nonprofits course, but the example is relevant for anyone working with data in AI. To evaluate how Claude might work with your data:

**VI:** Đoạn video trên được trích từ khóa học AI Fluency dành cho các tổ chức phi lợi nhuận, nhưng ví dụ này hữu ích cho bất kỳ ai làm việc với dữ liệu cùng AI. Để đánh giá cách Claude xử lý dữ liệu của bạn:

> **EN:**
> - Find a dataset you've manually analyzed

**VI:** - Tìm một tập dữ liệu bạn từng tự phân tích thủ công

> **EN:**
> - Create prompts that request Claude to do the analysis on your behalf

**VI:** - Tạo các prompt yêu cầu Claude thực hiện phân tích thay bạn

> **EN:**
> - Compare Claude's results to your originals

**VI:** - So sánh kết quả của Claude với bản phân tích gốc của bạn

> **EN:**
> - Note patterns and refine your prompt accordingly: Maybe Claude gets the right numbers but misses the overall patterns

**VI:** - Ghi chú các điểm lặp lại và tinh chỉnh prompt tương ứng: Có thể Claude tính đúng các con số nhưng lại bỏ sót xu hướng tổng thể

> **EN:**
> This kind of lightweight evaluation helps you develop intuition for how to work with Claude on tasks that matter to you—and where to focus your review and refinement energy.

**VI:** Cách đánh giá gọn nhẹ này giúp bạn hình thành trực giác về cách phối hợp với Claude cho những tác vụ quan trọng — cũng như biết nên dồn công sức rà soát và tinh chỉnh vào đâu.

## Lesson reflection
## Tự chiêm nghiệm sau bài học

> **EN:**
> Before moving on, consider:

**VI:** Trước khi chuyển sang bài tiếp theo, hãy suy ngẫm:

> **EN:**
> - Which of the common challenges have you already encountered? What techniques might you try next time?

**VI:** - Bạn đã từng gặp phải những thách thức phổ biến nào ở trên? Lần tới bạn có thể thử áp dụng kỹ thuật nào?

> **EN:**
> - Where in your work would a simple eval help you understand if Claude is a good fit for a recurring task?

**VI:** - Trong công việc của bạn, một bài eval đơn giản ở khâu nào sẽ giúp bạn xác định xem Claude có phù hợp cho một tác vụ lặp lại hay không?

> **EN:**
> - How might the 4D Framework help you think about your collaboration with Claude?

**VI:** - Khung 4D có thể giúp bạn định hình lại cách cộng tác với Claude như thế nào?

## What's next
## Tiếp theo

> **EN:**
> In the next lesson, you'll explore the Claude desktop app and the three ways you'll work with Claude there — turn by turn (Chat), handing work off (Cowork), and building software (Claude Code).

**VI:** Trong bài học tiếp theo, bạn sẽ khám phá ứng dụng Claude trên máy tính và ba cách làm việc với Claude tại đó — trao đổi từng lượt (Chat), bàn giao công việc (Cowork) và xây dựng phần mềm (Claude Code).
