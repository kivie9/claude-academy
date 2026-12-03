# 1.2 — Overview of Claude Models
**Tiêu đề (VI):** Tổng quan về các mô hình Claude
- **Khóa học:** Claude with Amazon Bedrock · **Chương 1:** Course introduction
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/303332
- **Bản tiếng Anh nguyên gốc:** [`02-overview-of-claude-models.en.md`](./02-overview-of-claude-models.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Claude offers three core model families - Opus, Sonnet, and Haiku - each optimized for different priorities, plus Claude Fable 5, a new model tier that sits above Claude Opus. All of these models share Claude's core capabilities - they can handle text generation, coding, image analysis, and other tasks. The key difference is how they balance intelligence, speed, and cost.

**VI:** Claude cung cấp ba dòng mô hình cốt lõi — Opus, Sonnet và Haiku — mỗi dòng được tối ưu cho những ưu tiên khác nhau, cùng với Claude Fable 5, một phân khúc mô hình mới cao cấp hơn Claude Opus. Tất cả các mô hình này đều sở hữu những năng lực cốt lõi của Claude: chúng có thể xử lý tạo văn bản, lập trình, phân tích hình ảnh và nhiều tác vụ khác. Điểm khác biệt chính nằm ở cách chúng cân bằng giữa trí thông minh, tốc độ và chi phí.

## Claude Fable 5
## Claude Fable 5

> **EN:**
> Claude Fable 5 is our most capable model yet. It's a new model tier that sits above Claude Opus, built for your toughest challenges. Anthropic launched this new model family in June 2026 — [read more in the launch announcement](https://www.anthropic.com/news/claude-fable-5-mythos-5).

**VI:** Claude Fable 5 là mô hình có năng lực mạnh mẽ nhất của chúng tôi từ trước đến nay. Đây là một phân khúc mô hình mới cao cấp hơn Claude Opus, được xây dựng cho những thách thức hóc búa nhất của bạn. Anthropic đã ra mắt dòng mô hình mới này vào tháng 6 năm 2026 — [đọc thêm trong thông báo ra mắt](https://www.anthropic.com/news/claude-fable-5-mythos-5).

> **EN:**
> Fable 5 isn't a replacement for the core families, and it isn't the default choice for most work. It comes at a significantly higher cost than Opus, so it's best reserved for tasks where that extra capability is worth paying for.

**VI:** Fable 5 không phải là mô hình thay thế cho các dòng cốt lõi và cũng không phải là lựa chọn mặc định cho hầu hết công việc. Nó có chi phí cao hơn đáng kể so với Opus, vì vậy tốt nhất nên dành cho những tác vụ mà năng lực vượt trội đó thực sự xứng đáng với mức chi phí bỏ ra.

> **EN:**
> On Amazon Bedrock, Fable 5 is available with the model ID `anthropic.claude-fable-5`.

**VI:** Trên Amazon Bedrock, Fable 5 khả dụng với model ID `anthropic.claude-fable-5`.

## Claude Opus
## Claude Opus

> **EN:**
> Opus is the most capable of Claude's three core model families. It's designed for complex scenarios that require sophisticated reasoning and planning capabilities.

**VI:** Opus là dòng mô hình có năng lực mạnh mẽ nhất trong ba dòng mô hình cốt lõi của Claude. Nó được thiết kế cho các kịch bản phức tạp đòi hỏi khả năng suy luận (reasoning) và lập kế hoạch chuyên sâu.

> **EN:**
> Opus excels at working independently on complex projects for extended periods. It can manage multi-step processes and navigate different requirements without much human intervention. The model supports reasoning, meaning it can provide quick responses for simple tasks or spend time thinking through more complex problems.

**VI:** Opus vượt trội khi làm việc độc lập trên các dự án phức tạp trong thời gian dài. Mô hình này có thể quản lý các quy trình nhiều bước và đáp ứng các yêu cầu khác nhau mà không cần nhiều sự can thiệp của con người. Opus hỗ trợ khả năng suy luận, nghĩa là nó có thể phản hồi nhanh cho các tác vụ đơn giản hoặc dành thời gian suy nghĩ thấu đáo cho những vấn đề phức tạp hơn.

> **EN:**
> The trade-off is moderate latency and higher cost. You're paying more and waiting longer for that extra intelligence.

**VI:** Sự đánh đổi là độ trễ ở mức trung bình và chi phí cao hơn. Bạn chấp nhận trả nhiều chi phí hơn và chờ đợi lâu hơn để đổi lấy trí thông minh vượt trội đó.

## Claude Sonnet
## Claude Sonnet

> **EN:**
> Sonnet sits in the sweet spot of Claude's lineup, offering a balanced combination of intelligence, speed, and cost that works well for most practical applications.

**VI:** Sonnet nằm ở điểm cân bằng lý tưởng trong danh mục mô hình của Claude, mang lại sự kết hợp hài hòa giữa trí thông minh, tốc độ và chi phí, phù hợp với hầu hết các ứng dụng thực tế.

> **EN:**
> What makes Sonnet particularly valuable is its strong coding ability combined with fast text generation. Many developers appreciate its ability to make precise edits to complex codebases without breaking existing functionality.

**VI:** Điều làm nên giá trị đặc biệt của Sonnet là năng lực lập trình mạnh mẽ kết hợp với tốc độ tạo văn bản nhanh chóng. Nhiều lập trình viên đánh giá cao khả năng thực hiện các chỉnh sửa chính xác trên những codebase phức tạp mà không làm hỏng các chức năng hiện có.

## Claude Haiku
## Claude Haiku

> **EN:**
> Haiku is Claude's fastest model, built specifically for applications where response time is critical. It's optimized for speed and cost efficiency rather than maximum intelligence.

**VI:** Haiku là mô hình nhanh nhất của Claude, được xây dựng chuyên biệt cho các ứng dụng đòi hỏi thời gian phản hồi tối quan trọng. Nó được tối ưu cho tốc độ và hiệu quả chi phí thay vì trí thông minh tối đa.

> **EN:**
> One important limitation: Haiku doesn't support the reasoning capabilities that Opus and Sonnet offer. This makes it ideal for user-facing applications that need real-time interactions but less suitable for complex problem-solving tasks.

**VI:** Một hạn chế quan trọng: Haiku không hỗ trợ các khả năng suy luận (reasoning) như Opus và Sonnet. Điều này khiến nó lý tưởng cho các ứng dụng hướng tới người dùng cần tương tác theo thời gian thực, nhưng ít phù hợp hơn cho các tác vụ giải quyết vấn đề phức tạp.

## Choosing the Right Model
## Chọn mô hình phù hợp

> **EN:**
> Model selection comes down to understanding the trade-offs between intelligence and cost/speed. Here's how to decide:

**VI:** Việc lựa chọn mô hình phụ thuộc vào việc hiểu rõ sự đánh đổi giữa trí thông minh với chi phí/tốc độ. Dưới đây là cách để bạn quyết định:

> **EN:**
> - Choose Fable 5 for your toughest challenges. If a task pushes past what Opus can handle and the outcome justifies the higher cost, Fable 5 is the most capable option available.

**VI:** - Chọn Fable 5 cho những thách thức khó nhằn nhất của bạn. Nếu một tác vụ vượt quá khả năng xử lý của Opus và kết quả mang lại xứng đáng với chi phí cao hơn, Fable 5 là lựa chọn mạnh mẽ nhất hiện có.

> **EN:**
> - Choose Opus for complex tasks requiring strong reasoning capabilities. Among the core families, you're choosing quality over speed and cost.

**VI:** - Chọn Opus cho các tác vụ phức tạp đòi hỏi khả năng suy luận mạnh mẽ. Trong các dòng mô hình cốt lõi, đây là lựa chọn ưu tiên chất lượng hơn tốc độ và chi phí.

> **EN:**
> - Choose Haiku when speed matters most. For real-time user interactions or high-volume processing where you need the fastest possible responses.

**VI:** - Chọn Haiku khi tốc độ là yếu tố quan trọng nhất, dành cho các tương tác người dùng theo thời gian thực hoặc xử lý khối lượng lớn cần phản hồi nhanh nhất có thể.

> **EN:**
> - Choose Sonnet when you need balance. Most applications benefit from Sonnet's combination of intelligence, speed, and reasonable cost.

**VI:** - Chọn Sonnet khi bạn cần sự cân bằng. Hầu hết các ứng dụng đều hưởng lợi từ sự kết hợp giữa trí thông minh, tốc độ và chi phí hợp lý của Sonnet.

## Using Multiple Models
## Sử dụng kết hợp nhiều mô hình

> **EN:**
> Many teams don't stick to just one model. Instead, they use different models for different parts of the same application:

**VI:** Nhiều đội ngũ không chỉ gắn bó với một mô hình duy nhất. Thay vào đó, họ sử dụng các mô hình khác nhau cho từng phần trong cùng một ứng dụng:

> **EN:**
> - Haiku for user-facing interactions where speed is crucial

**VI:** - Haiku cho các tương tác trực tiếp với người dùng, nơi tốc độ là yếu tố then chốt

> **EN:**
> - Sonnet for main business logic

**VI:** - Sonnet cho phần logic nghiệp vụ chính

> **EN:**
> - Opus for complex tasks requiring deeper reasoning

**VI:** - Opus cho các tác vụ phức tạp đòi hỏi khả năng suy luận sâu hơn

> **EN:**
> - Fable 5, selectively, for the hardest problems where the extra capability justifies the cost

**VI:** - Fable 5, dùng có chọn lọc, cho những bài toán khó nhất mà năng lực vượt trội xứng đáng với chi phí

> **EN:**
> This approach lets you optimize each part of your application for its specific requirements while managing overall costs and performance.

**VI:** Cách tiếp cận này giúp bạn tối ưu từng phần của ứng dụng theo yêu cầu riêng, đồng thời kiểm soát tốt chi phí và hiệu năng tổng thể.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this video, we are going to examine Claude's three model families and understand which one is right for your specific use case. To help you understand how these models differ, I'm going to walk you through each model's key characteristics and then show you a simple framework for picking the right one. Before we dive into the specifics, let me make one thing clear. All three of these models share Claude's core capabilities, so they can all handle text generation, coding, image analysis, and many other tasks. The real difference between them is how they are optimized. One is built to focus on intelligence, one for speed and cost efficiency, and one for more of a balance between intelligence and speed. The first is Opus. Opus is Claude's most capable model. And when I say capable, I need to say that this is a model that delivers the highest level intelligence that you can get out of Claude. In practice, that means that Opus is designed for scenarios where you have complex requirements that need a high level of intelligence and planning to complete. It can work independently on complex projects for a long period of time, like a task that can run on for several hours where the model needs to manage multi-step processes and navigate

**VI [00:00]:** Trong video này, chúng ta sẽ cùng tìm hiểu ba dòng mô hình của Claude và xác định đâu là lựa chọn phù hợp nhất cho từng trường hợp sử dụng (use case) cụ thể của bạn. Để giúp bạn nắm rõ sự khác biệt giữa chúng, tôi sẽ lần lượt điểm qua các đặc điểm chính của từng mô hình, sau đó giới thiệu một khung lựa chọn đơn giản để bạn chọn đúng mô hình mình cần. Trước khi đi vào chi tiết, có một điểm cần làm rõ: cả ba mô hình này đều chia sẻ các năng lực cốt lõi của Claude, nên đều có thể xử lý tốt việc tạo văn bản, lập trình, phân tích hình ảnh cùng nhiều tác vụ khác. Điểm khác biệt thực sự nằm ở cách chúng được tối ưu hóa: một mô hình tập trung vào trí thông minh, một mô hình tối ưu cho tốc độ và hiệu quả chi phí, và mô hình còn lại hướng đến sự cân bằng giữa trí thông minh và tốc độ. Đầu tiên là Opus. Opus là mô hình mạnh mẽ nhất của Claude — theo nghĩa đây là mô hình mang lại mức độ thông minh cao nhất mà bạn có thể khai thác từ Claude. Trên thực tế, Opus được thiết kế cho những tình huống có yêu cầu phức tạp, đòi hỏi khả năng tư duy và lập kế hoạch ở mức cao để hoàn thành. Mô hình này có thể làm việc độc lập trên các dự án phức tạp trong thời gian dài, chẳng hạn như những tác vụ kéo dài nhiều giờ liền mà mô hình cần tự quản lý các quy trình nhiều bước và xử lý

> **EN [01:04]:** a lot of different requirements on its own without a lot of human intervention. Opus supports what we call reasoning, which means it can provide a quick response for simple tasks or it can spend some time thinking for a more complex task. The downside is that Opus has a moderate latency and a higher cost, and that's really the trade-off that you are making. While you get really high intelligence, it also takes a little bit more time and cost for every request that you make. Next up is Sonnet. Sonnet sits in a kind of sweet spot in Claude's lineup. It has a good balance of intelligence, speed, and cost that makes it really useful for most practical use cases. What makes Sonnet great is its strong coding ability, along with its fast text generation. Many developers like its ability to make precise edits to complex code bases, meaning it can make changes to a project without breaking a lot of existing functionality. Finally, we have Haiku. Haiku is Claude's fastest model, and it's made specifically for applications where response time is really important. One important thing to note around Haiku is that it doesn't support the reasoning capabilities that Opus and Sonnet have. Instead,

**VI [01:04]:** hàng loạt yêu cầu khác nhau mà không cần nhiều sự can thiệp của con người. Opus hỗ trợ khả năng suy luận (reasoning), nghĩa là nó có thể phản hồi nhanh với các tác vụ đơn giản hoặc dành thời gian suy nghĩ sâu hơn cho những tác vụ phức tạp. Nhược điểm của Opus là độ trễ (latency) ở mức trung bình và chi phí cao hơn — đó chính là sự đánh đổi bạn cần cân nhắc. Đổi lại cho trí thông minh vượt trội, mỗi yêu cầu bạn gửi đi sẽ tốn nhiều thời gian và chi phí hơn một chút. Tiếp theo là Sonnet. Sonnet nằm ở điểm cân bằng lý tưởng trong dải sản phẩm của Claude. Mô hình này kết hợp hài hòa giữa trí thông minh, tốc độ và chi phí, khiến nó trở nên cực kỳ hữu ích cho hầu hết các ứng dụng thực tế. Điểm nổi bật của Sonnet là năng lực lập trình mạnh mẽ cùng tốc độ tạo văn bản nhanh. Nhiều lập trình viên đánh giá cao khả năng chỉnh sửa chính xác trên các codebase phức tạp của Sonnet, tức là nó có thể thay đổi dự án mà không làm hỏng các tính năng hiện có. Cuối cùng là Haiku. Haiku là mô hình nhanh nhất của Claude, được thiết kế riêng cho các ứng dụng đòi hỏi thời gian phản hồi cực nhanh. Một lưu ý quan trọng về Haiku là mô hình này không hỗ trợ khả năng reasoning như Opus và Sonnet. Thay vào đó,

> **EN [02:09]:** Haiku is optimized for speed and cost efficiency. And this makes Haiku a really good choice for user-facing apps that need some real-time interactions. Now let's talk about how you decide which of these three models to use for your particular application. The way to think about model selection really comes down to understanding the trade-off between these different models. On the one hand side you've got really high intelligence and on the other side you've got more cost and speed. Opus sits on the intelligence side. It's really intelligent, more expensive, and also has higher latency. Haiku sits on the cost and speed side. It has moderate intelligence, low cost, and the highest speed. And Sonnet is right there in the middle, striking a good balance between these different qualities. So here's how you decide which model to use. You really need to identify or figure out what matters most for your specific use case. If intelligence is your top priority, meaning you have a complex task that needs really strong reasoning, then you probably want to make use of Opus. You are choosing quality, over speed, and cost. If speed is your priority, meaning you have real-time user interactions, or you've got some high-volume processing, where you need to get some

**VI [02:09]:** Haiku được tối ưu hóa cho tốc độ và hiệu quả chi phí. Điều này giúp Haiku trở thành lựa chọn tuyệt vời cho các ứng dụng tương tác trực tiếp với người dùng cần xử lý theo thời gian thực. Bây giờ, hãy nói về cách bạn quyết định nên chọn mô hình nào trong ba mô hình này cho ứng dụng của mình. Việc lựa chọn mô hình thực chất xoay quanh việc hiểu rõ sự đánh đổi giữa chúng: một đầu là trí thông minh vượt trội, đầu còn lại là chi phí tối ưu và tốc độ cao. Opus nằm ở phía trí thông minh — cực kỳ thông minh, chi phí cao hơn và độ trễ cũng lớn hơn. Haiku nằm ở phía chi phí và tốc độ — có mức độ thông minh vừa phải, chi phí thấp và tốc độ nhanh nhất. Còn Sonnet nằm ngay ở khoảng giữa, tạo ra sự cân bằng hợp lý giữa các yếu tố đó. Vậy cách quyết định chọn mô hình nào là gì? Bạn cần xác định yếu tố quan trọng nhất đối với use case cụ thể của mình. Nếu trí thông minh là ưu tiên hàng đầu — tức bạn có một tác vụ phức tạp đòi hỏi khả năng reasoning thực sự mạnh mẽ — thì bạn nên dùng Opus. Khi đó, bạn đang ưu tiên chất lượng hơn tốc độ và chi phí. Nếu tốc độ là ưu tiên chính — chẳng hạn bạn có các tương tác người dùng theo thời gian thực hoặc cần xử lý khối lượng dữ liệu lớn, nơi bạn phải nhận được

> **EN [03:13]:** responses back as fast as possible, then you want to choose Haiku. If you need more of a balance between intelligence, speed, and cost, which is often the case for most applications, then Sonnet is probably your best choice. One important thing to note here is that many teams don't just pick one model and stick with it. Instead, you might use multiple different models in the same application. You might use Haiku for user-facing interactions where speed is really important, maybe Sonnet for your main business logic, and Opus for the really complex tasks that need some deeper reasoning. So that covers Claude's three model families and how to choose between them. Just so you know, we are most often going to use Claude Sonnet in this course just because it gives us a really fantastic balance of these three different qualities.

**VI [03:13]:** phản hồi nhanh nhất có thể, thì Haiku chính là lựa chọn dành cho bạn. Nếu bạn cần sự cân bằng giữa trí thông minh, tốc độ và chi phí — điều thường gặp ở đa số ứng dụng — thì Sonnet có lẽ là lựa chọn tốt nhất. Một điểm quan trọng cần lưu ý là nhiều đội ngũ phát triển không chỉ chọn một mô hình duy nhất rồi gắn bó cố định với nó. Thay vào đó, bạn có thể kết hợp nhiều mô hình khác nhau trong cùng một ứng dụng: dùng Haiku cho các tương tác trực tiếp với người dùng nơi tốc độ là yếu tố then chốt, dùng Sonnet cho phần logic nghiệp vụ chính, và dùng Opus cho những tác vụ thực sự phức tạp đòi hỏi khả năng reasoning chuyên sâu hơn. Như vậy, chúng ta đã điểm qua ba dòng mô hình của Claude cùng cách lựa chọn giữa chúng. Bật mí thêm là trong khóa học này, chúng ta sẽ chủ yếu sử dụng Claude Sonnet vì nó mang lại sự cân bằng tuyệt vời giữa cả ba yếu tố trên.
