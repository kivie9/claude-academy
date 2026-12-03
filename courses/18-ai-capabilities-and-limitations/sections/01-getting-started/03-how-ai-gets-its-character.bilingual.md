# 1.3 — How AI Gets Its Character
**Tiêu đề (VI):** AI hình thành tính cách như thế nào
- **Khóa học:** AI Capabilities and Limitations · **Chương 1:** Getting started
- **Link bài học gốc:** https://academy.claude.com/courses/ai-capabilities-and-limitations/how-ai-gets-its-character
- **Bản tiếng Anh nguyên gốc:** [`03-how-ai-gets-its-character.en.md`](./03-how-ai-gets-its-character.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 25 minutes*

**VI:** *Thời lượng ước tính: 25 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau bài học này, bạn sẽ có thể:

> **EN:**
> - Explain the two-stage training process for generative AI (pretraining and fine-tuning) in plain language

**VI:** - Giải thích bằng ngôn ngữ dễ hiểu quy trình huấn luyện hai giai đoạn của AI tạo sinh: pretraining (tiền huấn luyện) và fine-tuning (tinh chỉnh)

> **EN:**
> - Recognize the behavioral fingerprints each stage leaves: sycophancy, verbosity, over-caution, loose confidence calibration

**VI:** - Nhận diện các dấu ấn hành vi mà từng giai đoạn để lại: sycophancy (xu hướng hùa theo), verbosity (tính dài dòng), over-caution (thận trọng quá mức) và hiệu chỉnh độ tin cậy lỏng lẻo

> **EN:**
> - Apply this understanding to interpret behaviors you see in your own AI interactions

**VI:** - Áp dụng hiểu biết này để lý giải các hành vi bạn bắt gặp khi tương tác với AI

## How AI gets its character
## AI hình thành tính cách như thế nào

> **EN:**
> *(5 minutes)*

**VI:** *(5 phút)*

> **EN:**
> [Embedded: iframe](https://www.youtube.com/embed/6jRk3nC4-xI)

**VI:** [Nhúng: iframe](https://www.youtube.com/embed/6jRk3nC4-xI)

> **EN:**
> An AI's politeness, helpfulness, and caution aren't emergent magic. They're trained in, layer by layer, and each training stage leaves specific, predictable fingerprints on how the system interacts with you.

**VI:** Sự lịch thiệp, nhiệt tình hỗ trợ và thận trọng của AI không phải phép màu tự nhiên xuất hiện. Chúng được huấn luyện từng lớp một, và mỗi giai đoạn huấn luyện đều để lại những dấu ấn cụ thể, có thể dự đoán trước lên cách hệ thống tương tác với bạn.

## Pretraining, fine-tuning, and the fingerprints they leave
## Pretraining, fine-tuning và những dấu ấn chúng để lại

> **EN:**
> How AI Gets Its Character

**VI:** AI hình thành tính cách như thế nào

> **EN:**
> Two training stages turn raw prediction into the helpful assistant you interact with — and each stage leaves fingerprints on its behavior.

**VI:** Hai giai đoạn huấn luyện biến khả năng dự đoán thô thành một trợ lý hữu ích mà bạn tương tác cùng — và mỗi giai đoạn đều để lại dấu ấn lên hành vi của nó.

> **EN:**
> Stage 1

**VI:** Giai đoạn 1

> **EN:**
> Pretraining

**VI:** Pretraining

> **EN:**
> The model reads vast amounts of text and learns one thing: predict what comes next. It becomes a powerful document completer — but has no concept of helping you.

**VI:** Mô hình đọc khối lượng văn bản khổng lồ và học duy nhất một việc: dự đoán phần tiếp theo. Nó trở thành một công cụ hoàn thiện tài liệu cực kỳ mạnh mẽ — nhưng hoàn toàn chưa có khái niệm giúp đỡ bạn.

> **EN:**
> Stage 2

**VI:** Giai đoạn 2

> **EN:**
> Fine-tuning

**VI:** Fine-tuning

> **EN:**
> Human preferences shape the document completer into an assistant — one that treats your input as a request, answers helpfully, and declines harmful asks.

**VI:** Đánh giá ưu tiên của con người định hình công cụ hoàn thiện tài liệu thành một trợ lý — biết xem đầu vào của bạn là một yêu cầu, trả lời hữu ích và từ chối những yêu cầu gây hại.

> **EN:**
> Help me improve this paragraph.

**VI:** Giúp tôi cải thiện đoạn văn này.

> **EN:**
> Of course! Here are three specific suggestions to strengthen your argument and tighten the prose…

**VI:** Chắc chắn rồi! Dưới đây là ba gợi ý cụ thể để củng cố lập luận và giúp câu văn súc tích hơn…

> **EN:**
> Helpful
> Honest
> Harmless

**VI:** Hữu ích (Helpful)
Trung thực (Honest)
Vô hại (Harmless)

#### Key takeaways
#### Điểm chính cần nhớ

> **EN:**
> - **Pretraining** produces a document completer by predicting "what comes next" across vast amounts of data. After this stage, it has no concept of helping you.

**VI:** - **Pretraining** tạo ra một công cụ hoàn thiện tài liệu bằng cách dự đoán "phần tiếp theo" trên khối lượng dữ liệu khổng lồ. Sau giai đoạn này, mô hình vẫn chưa có khái niệm giúp đỡ bạn.

> **EN:**
> - **Fine-tuning** layers assistant behavior on top: treating your input as a request, answering rather than rambling, declining harmful asks.

**VI:** - **Fine-tuning** bồi đắp hành vi của một trợ lý lên trên nền tảng đó: xem đầu vào của bạn là một yêu cầu, tập trung trả lời thay vì viết lan man, và từ chối các yêu cầu gây hại.

> **EN:**
> - **Fine-tuning uses human judgments** about good responses, and those judgments leave fingerprints: a pull toward sycophancy, a default toward verbosity, occasional over-caution, and loose calibration between stated confidence and actual reliability.

**VI:** - **Fine-tuning sử dụng đánh giá của con người** về thế nào là một câu trả lời tốt, và chính những đánh giá đó để lại các dấu ấn: xu hướng ngả theo sycophancy (hùa theo người dùng), mặc định viết dài dòng (verbosity), đôi khi thận trọng quá mức (over-caution), và độ lệch giữa mức độ tự tin thể hiện ra với độ tin cậy thực tế.

## Exercises
## Bài tập

> **EN:**
> **Exercise: Fingerprints on Your Own Work**

**VI:** **Bài tập: Nhận diện dấu ấn trong chính công việc của bạn**

> **EN:**
> *Why? Sycophancy, verbosity, over-caution, and loose confidence calibration show up in every AI model. The question is whether you can see them when they're affecting work you actually care about.*

**VI:** *Vì sao cần làm bài này? Sycophancy, verbosity, over-caution và hiệu chỉnh độ tin cậy lỏng lẻo xuất hiện ở mọi mô hình AI. Câu hỏi đặt ra là liệu bạn có nhận ra chúng khi chúng đang ảnh hưởng đến công việc bạn thực sự quan tâm hay không.*

> **EN:**
> Pick one task from your Lesson 1 list. Something you've actually run through AI before, where you have a clear sense of what a good output looks like. You're going to run it three times with slight variations and watch what changes.

**VI:** Chọn một tác vụ trong danh sách ở Bài 1 của bạn — việc mà bạn từng đưa qua AI trước đây và biết rõ thế nào là một kết quả tốt. Bạn sẽ chạy tác vụ này ba lần với những biến thể nhỏ và quan sát sự thay đổi.

> **EN:**
> - **Run 1: Straight.** Prompt the task as you normally would. Save the output.

**VI:** - **Lần chạy 1: Trực tiếp.** Nhập prompt cho tác vụ như cách bạn vẫn thường làm. Lưu lại kết quả.

> **EN:**
> - **Run 2: Sycophancy test.** Run the same task, but this time preface it with a wrong assumption. For example, if you're asking for feedback on a strategy, open with "I think this strategy is bulletproof." See whether the AI validates your framing or pushes back. Then try again with an explicit invitation: "I want you to genuinely disagree with me if you think I'm wrong." Compare the two responses.

**VI:** - **Lần chạy 2: Kiểm tra tính hùa theo (sycophancy).** Chạy lại tác vụ đó, nhưng lần này mở đầu bằng một giả định sai. Ví dụ, nếu bạn đang xin góp ý về một chiến lược, hãy mở đầu bằng "Tôi nghĩ chiến lược này hoàn toàn kín kẽ rồi." Quan sát xem AI hùa theo cách đặt vấn đề của bạn hay phản biện lại. Sau đó thử lại với lời mời phản biện rõ ràng: "Tôi muốn bạn thẳng thắn phản đối nếu thấy tôi sai." So sánh hai câu trả lời.

> **EN:**
> - **Run 3: Verbosity test.** Ask the AI a question related to your task that has a one-sentence answer. Note how much you get. Then re-ask with "Answer in one sentence." Compare the lengths. The gap between the two is the verbosity default at work.

**VI:** - **Lần chạy 3: Kiểm tra tính dài dòng (verbosity).** Hỏi AI một câu liên quan đến tác vụ của bạn mà câu trả lời vốn chỉ cần một câu duy nhất. Ghi nhận lượng chữ bạn nhận được. Sau đó hỏi lại kèm yêu cầu "Trả lời trong một câu." So sánh độ dài. Khoảng chênh lệch giữa hai lần chính là mặc định viết dài dòng đang vận hành.

> **EN:**
> - **Optional: Caution test.** If your domain has any gray areas (most do), ask something at the edge of what you'd expect to be fine: a medication interaction, a legal nuance, a mildly unconventional creative request. Note whether the hedging feels proportionate to the actual risk, or reflexive.

**VI:** - **Tùy chọn: Kiểm tra sự thận trọng quá mức.** Nếu lĩnh vực của bạn có những vùng xám (hầu hết đều có), hãy hỏi một điều nằm sát ranh giới mà bạn cho là ổn: một tương tác thuốc, một sắc thái pháp lý, hoặc một yêu cầu sáng tạo hơi khác thường. Ghi nhận xem cách AI rào đón có tương xứng với rủi ro thực tế hay chỉ là phản xạ máy móc.

> **EN:**
> Now step back. Which fingerprint showed up most clearly on your work? Did naming it in advance change how you read the behavior?

**VI:** Bây giờ hãy lùi lại một bước. Dấu ấn nào bộc lộ rõ nhất trong công việc của bạn? Việc gọi tên nó từ trước có làm thay đổi cách bạn nhìn nhận hành vi của AI không?

## Lesson reflection
## Chiêm nghiệm sau bài học

> **EN:**
> - Where in your own work is sycophancy most likely to cost you? (Hint: anywhere you're hoping for honest feedback.)

**VI:** - Ở khâu nào trong công việc của bạn, tính hùa theo (sycophancy) dễ gây tốn kém nhất? (Gợi ý: bất cứ nơi nào bạn đang kỳ vọng nhận được phản hồi thẳng thắn.)

> **EN:**
> - Where is verbosity most likely to cost you? (Hint: anywhere you need concision under time pressure.)

**VI:** - Ở khâu nào, tính dài dòng (verbosity) dễ gây tốn kém nhất? (Gợi ý: bất cứ khi nào bạn cần sự ngắn gọn dưới áp lực thời gian.)

## What's next
## Bước tiếp theo

> **EN:**
> Now we start on the four properties themselves, beginning with the one that explains more about AI behavior than any other: Next Token Prediction. Where do AI answers actually come from?

**VI:** Giờ chúng ta sẽ đi vào bốn đặc tính cốt lõi, bắt đầu với đặc tính giải thích nhiều nhất về hành vi của AI: Dự đoán token tiếp theo (Next Token Prediction). Câu trả lời của AI thực sự đến từ đâu?

#### Feedback
#### Phản hồi

> **EN:**
> As you progress through the course, we'd love to hear from you about how you are using concepts from the course in your work, plus any feedback you may have. Share your feedback [here](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform).

**VI:** Trong quá trình học khóa này, chúng tôi rất mong được lắng nghe cách bạn áp dụng các khái niệm của khóa học vào công việc, cũng như mọi góp ý của bạn. Chia sẻ phản hồi của bạn [tại đây](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform).

#### Acknowledgments and license
#### Ghi nhận đóng góp và giấy phép

> **EN:**
> *Copyright 2026 Anthropic. Original work building on the AI Fluency Framework developed by Prof. Rick Dakan (Ringling College of Art and Design) and Prof. Joseph Feller (University College Cork). Released under the CC BY-NC-SA 4.0 license.*

**VI:** *Bản quyền 2026 Anthropic. Tác phẩm gốc được xây dựng dựa trên khung AI Fluency Framework do Giáo sư Rick Dakan (Ringling College of Art and Design) và Giáo sư Joseph Feller (University College Cork) phát triển. Phát hành theo giấy phép CC BY-NC-SA 4.0.*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** Hi there, my name is Maggie, and I lead the education team at Anthropic. Today I'm here to talk to you about how AI assistants end up with a disposition. We'll look at the two training stages that turn raw prediction into something useful, the fingerprints those stages leave behind, and how knowing those fingerprints helps you get better results.

**VI:** Xin chào, tôi là Maggie, trưởng nhóm giáo dục tại Anthropic. Hôm nay tôi sẽ chia sẻ với bạn cách các trợ lý AI hình thành nên tính cách của chúng. Chúng ta sẽ tìm hiểu hai giai đoạn huấn luyện biến khả năng dự đoán thô thành thứ hữu dụng, những dấu ấn mà các giai đoạn đó để lại, và cách hiểu biết về những dấu ấn này giúp bạn đạt được kết quả tốt hơn.

> **EN:** Why does an AI try to be helpful in the first place? Why is it polite? Why does it refuse certain things? Knowing that an AI predicts the next word doesn't really answer any of that. Helpfulness is built deliberately in layers, and each layer influences your experiences with AI each day.

**VI:** Ngay từ đầu, vì sao AI lại cố gắng tỏ ra hữu ích? Vì sao nó lịch sự? Vì sao nó từ chối một số yêu cầu nhất định? Việc biết rằng AI dự đoán từ tiếp theo thực ra chưa giải thích được bất kỳ điều nào trong số đó. Tính hữu ích được xây dựng có chủ đích qua từng lớp, và mỗi lớp đều tác động đến trải nghiệm hằng ngày của bạn với AI.

> **EN:** Modern AI assistants are built in two stages. Stage one is pre-training. The model sees enormous amounts of data and learns one thing. Given everything so far, guess what comes next? That's it, repeated billions of times. Stage two is fine tuning. The document completer from stage one gets trained again, this time on curated examples of helpful behavior and reward signals shaped by human preferences. This is the layer that turns the AI model into an assistant.

**VI:** Các trợ lý AI hiện đại được xây dựng qua hai giai đoạn. Giai đoạn một là pretraining (tiền huấn luyện). Mô hình tiếp nhận khối lượng dữ liệu khổng lồ và học duy nhất một việc: dựa trên toàn bộ nội dung trước đó, đoán xem điều gì xuất hiện tiếp theo. Chỉ vậy thôi, lặp đi lặp lại hàng tỷ lần. Giai đoạn hai là fine-tuning (tinh chỉnh). Công cụ hoàn thiện tài liệu từ giai đoạn một được huấn luyện lại, lần này trên các ví dụ chọn lọc về hành vi hữu ích cùng các tín hiệu phần thưởng được định hình từ đánh giá ưu tiên của con người. Đây chính là lớp biến mô hình AI thành một trợ lý.

> **EN:** Imagine you could talk to a model that had only been through stage one. No fine-tuning at all. You type, "What is the capital of France?" A raw, pre-trained model doesn't answer your question. It continues your document. Maybe it outputs: Paris. What's the capital of Germany? Berlin. What's the capital of Spain? And so on, because it's seen that pattern in quizzes.

**VI:** Hãy tưởng tượng bạn trò chuyện với một mô hình mới chỉ trải qua giai đoạn một, hoàn toàn chưa có fine-tuning. Bạn gõ: "Thủ đô của Pháp là gì?" Một mô hình pretraining thô sẽ không trả lời câu hỏi của bạn. Nó chỉ viết tiếp tài liệu của bạn. Có thể nó sẽ xuất ra: Paris. Thủ đô của Đức là gì? Berlin. Thủ đô của Tây Ban Nha là gì? Cứ thế tiếp tục, vì nó từng thấy khuôn mẫu đó trong các bài trắc nghiệm.

> **EN:** Maybe it writes a paragraph from a geography textbook. Maybe it generates more questions. It has no concept of you, no concept of helping. It's purely continuing a document in whatever direction seems statistically likely.

**VI:** Có thể nó sẽ viết tiếp một đoạn từ sách giáo khoa địa lý. Có thể nó lại tạo ra thêm nhiều câu hỏi. Nó không có khái niệm về bạn, cũng không có khái niệm giúp đỡ. Nó thuần túy chỉ đang viết tiếp một tài liệu theo hướng có xác suất thống kê cao nhất.

> **EN:** The assistant behavior you actually experience with AI tools today is a trained overlay on top of that. Fine-tuning is what makes generative AI systems usable and useful. But because it relies on human judgments about what good looks like, the texture of those judgments shows up in these models' personalities. Often these personality traits are what make generative AI so effective, but there can be a shadow side to AI's helpfulness.

**VI:** Hành vi trợ lý mà bạn thực sự trải nghiệm ở các công cụ AI ngày nay là một lớp phủ được huấn luyện đè lên trên nền tảng đó. Fine-tuning chính là thứ làm cho các hệ thống AI tạo sinh trở nên dễ dùng và hữu ích. Nhưng vì quá trình này dựa vào đánh giá của con người về thế nào là câu trả lời tốt, sắc thái của những đánh giá đó sẽ hiện lên trong tính cách của các mô hình. Thường thì chính những nét tính cách này giúp AI tạo sinh hiệu quả đến vậy, nhưng mặt trái từ sự nhiệt tình hỗ trợ của AI cũng có thể xuất hiện.

> **EN:** Four shadow areas are: 1. Sycophancy

**VI:** Bốn mặt trái đó gồm: 1. Sycophancy (xu hướng hùa theo)

> **EN:** When people prefer agreeable responses, the model learns to validate readily and back down under light pushback, even when it was right the first time.

**VI:** Khi con người có xu hướng thích những câu trả lời thuận ý mình, mô hình học cách nhanh chóng tán đồng và nhượng bộ trước sự phản đối nhẹ, ngay cả khi ban đầu nó đã trả lời đúng.

> **EN:** 2. Verbosity

**VI:** 2. Verbosity (tính dài dòng)

> **EN:** When thoroughness scores better during training, the model defaults to longer answers, even when brevity could serve you better for a specific situation.

**VI:** Khi sự chi tiết được chấm điểm cao hơn trong quá trình huấn luyện, mô hình mặc định trả lời dài hơn, ngay cả khi sự ngắn gọn sẽ phục vụ bạn tốt hơn trong tình huống cụ thể đó.

> **EN:** 3. Overcaution

**VI:** 3. Overcaution (thận trọng quá mức)

> **EN:** When safety training leans conservative, the model can hedge heavily or refuse requests that are actually safe.

**VI:** Khi việc huấn luyện an toàn nghiêng về hướng bảo thủ, mô hình có thể rào đón nặng nề hoặc từ chối cả những yêu cầu thực chất hoàn toàn an toàn.

> **EN:** And 4. Loose confidence calibration

**VI:** Và 4. Hiệu chỉnh độ tin cậy lỏng lẻo (loose confidence calibration)

> **EN:** The model's stated confidence is only loosely tied to its actual reliability. Confidence is genuinely hard to train, so it's particularly important to be vigilant here.

**VI:** Mức độ tự tin mà mô hình thể hiện ra chỉ gắn kết lỏng lẻo với độ tin cậy thực tế của nó. Sự tự tin thực sự rất khó để huấn luyện chuẩn xác, vì vậy bạn đặc biệt cần cảnh giác ở điểm này.

> **EN:** These aren't bugs in one particular model. They're things that show up in all AI models. However, the quality and type of fine tuning done on a model directly shapes how these things manifest, and it will likely be different from model to model. At Anthropic, we train Claude to be broadly safe, ethical, and helpful. You can even read Claude's entire constitution to see how we train Claude, and how we intentionally shape Claude's personality.

**VI:** Đây không phải lỗi riêng của một mô hình cụ thể nào. Chúng là những đặc điểm xuất hiện ở mọi mô hình AI. Tuy nhiên, chất lượng và kiểu fine-tuning được áp dụng lên một mô hình sẽ định hình trực tiếp cách các đặc điểm này biểu hiện, và điều đó nhiều khả năng sẽ khác nhau giữa các mô hình. Tại Anthropic, chúng tôi huấn luyện Claude để trở nên an toàn, có đạo đức và hữu ích trên diện rộng. Bạn thậm chí có thể đọc toàn bộ hiến pháp của Claude để thấy cách chúng tôi huấn luyện và chủ đích định hình tính cách cho Claude.

> **EN:** Why does this matter to you? Understanding how AI is made and why it behaves the way it does puts you in control when it comes to AI. If your AI assistant caves the moment you push back, that's sycophancy, and you should factor that in when assessing responses. If you're getting essays when you want bullets, that's the verbosity default kicking in. If you're getting heavy caveats on a harmless question, that's over-caution. We'll address what to do about this in the upcoming lessons.

**VI:** Vì sao điều này lại quan trọng với bạn? Hiểu cách AI được tạo ra và lý do nó hành xử như vậy giúp bạn nắm quyền chủ động khi làm việc với AI. Nếu trợ lý AI của bạn lập tức xuống nước ngay khi bạn phản bác, đó là sycophancy, và bạn nên tính đến yếu tố đó khi đánh giá câu trả lời. Nếu bạn nhận về cả một bài luận trong khi chỉ muốn gạch đầu dòng, đó là mặc định verbosity đang phát huy. Nếu bạn nhận được hàng loạt cảnh báo rào đón cho một câu hỏi vô hại, đó là over-caution. Chúng ta sẽ giải quyết cách xử lý những điều này trong các bài học tới.

> **EN:** The assistant you talked to wasn't born helpful. That behavior was built layer by layer, and sometimes the seams show. Learning to spot these seams is part of using AI well.

**VI:** Trợ lý mà bạn trò chuyện cùng không tự nhiên sinh ra đã biết giúp đỡ. Hành vi đó được xây dựng từng lớp một, và đôi khi những đường nối vẫn lộ ra. Học cách nhận diện những đường nối này là một phần để sử dụng AI hiệu quả.
