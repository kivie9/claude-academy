# 4.1 — Working Memory
**Tiêu đề (VI):** Bộ nhớ làm việc
- **Khóa học:** AI Capabilities and Limitations · **Chương 4:** Working Memory
- **Link bài học gốc:** https://academy.claude.com/courses/ai-capabilities-and-limitations/working-memory
- **Bản tiếng Anh nguyên gốc:** [`01-working-memory.en.md`](./01-working-memory.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 30 minutes*

**VI:** *Thời gian ước tính: 30 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau bài học này, bạn sẽ có thể:

> **EN:**
> - Explain the context window as a fixed-size container and what that implies for long documents, long conversations, and cross-session memory

**VI:** - Giải thích được context window (cửa sổ ngữ cảnh) như một vùng chứa có kích thước cố định và hệ quả của nó đối với các tài liệu dài, cuộc hội thoại dài và khả năng ghi nhớ giữa các phiên làm việc

> **EN:**
> - Recognize the "cliff" nature of this property compared to the gradual degradation of others

**VI:** - Nhận biết được tính chất "vách đứng" (cliff) của đặc tính này so với sự suy giảm dần dần ở các đặc tính khác

> **EN:**
> - Apply context-as-leverage strategies: front-loading important material, chunking long work, re-supplying critical context

**VI:** - Áp dụng các chiến lược tận dụng ngữ cảnh làm đòn bẩy: đưa thông tin quan trọng lên đầu, chia nhỏ công việc dài và cung cấp lại những ngữ cảnh then chốt

> **EN:**
> - Recognize memory, compaction, projects/workspaces, and larger windows as product features addressing this limitation

**VI:** - Nhận biết được tính năng ghi nhớ (memory), nén ngữ cảnh (compaction), Projects/workspaces và context window lớn hơn là những tính năng sản phẩm nhằm khắc phục giới hạn này

## How the context window affects generative AI outputs
## Context window ảnh hưởng đến kết quả đầu ra của AI tạo sinh như thế nào

> **EN:**
> *(6 minutes)*

**VI:** *(6 phút)*

> **EN:**
> [Embedded: iframe](https://www.youtube.com/embed/QJjt4wF4iHM)

**VI:** [Nhúng: iframe](https://www.youtube.com/embed/QJjt4wF4iHM)

> **EN:**
> Everything the AI is paying attention to lives inside a fixed-size workspace called the context window. It can attend to what's in there. It can't attend to anything outside it. That constraint is hard-edged in a way the other properties aren't: things work until they don't.

**VI:** Mọi thứ mà AI đang chú ý đến đều nằm trong một không gian làm việc có kích thước cố định gọi là context window. Mô hình có thể xử lý và chú ý đến những gì nằm bên trong đó, nhưng không thể tiếp cận bất kỳ thứ gì bên ngoài. Giới hạn này mang tính ranh giới cứng, khác hẳn với các đặc tính còn lại: mọi thứ vẫn hoạt động trơn tru cho đến khi đột ngột vượt ngưỡng và dừng hoạt động.

## The context window: AI's working memory
## Context window: Bộ nhớ làm việc của AI

> **EN:**
> Before you read

**VI:** Trước khi đọc

> **EN:**
> You ask AI to **review a 50-page contract**. How closely do you need to check the result? Pick a spot on the continuum, then lock in your guess.

**VI:** Bạn yêu cầu AI **rà soát một hợp đồng dài 50 trang**. Bạn cần kiểm tra kỹ kết quả ở mức độ nào? Hãy chọn một điểm trên thang đo, sau đó chốt dự đoán của bạn.

![](pictoInference)

## Working Memory
## Bộ nhớ làm việc (Working Memory)

> **EN:**
> What is the AI paying attention to right now?

**VI:** AI đang chú ý đến những gì ngay lúc này?

> **EN:**
> Capability
>     Limitation

**VI:** Năng lực\n    Giới hạn

> **EN:**
> Trust it
>       Spot-check
>       Check details
>       Verify carefully
>       High risk

**VI:** Tin tưởng\n      Kiểm tra ngẫu nhiên\n      Kiểm tra chi tiết\n      Xác minh kỹ lưỡng\n      Rủi ro cao

> **EN:**
> Pick a stop, then lock in your guess. The lesson opens up once you do.

**VI:** Hãy chọn một mức trên thang đo rồi chốt dự đoán của bạn. Bài học sẽ mở ra ngay sau khi bạn thực hiện.

> **EN:**
> Lock in my guess

**VI:** Chốt dự đoán của tôi

#### Key takeaways
#### Điểm chính cần nhớ

> **EN:**
> - **Working Memory** is the fact that the AI model has a fixed context window that it can attend to.  **Capability zone:** your material fits comfortably, the session is current, you're supplying relevant context.

**VI:** - **Bộ nhớ làm việc (Working Memory)** chỉ việc mô hình AI sở hữu một context window có kích thước cố định để tập trung xử lý. **Vùng năng lực:** tài liệu của bạn nằm gọn thoải mái trong giới hạn, phiên làm việc còn mới và bạn đang cung cấp đầy đủ ngữ cảnh phù hợp.

> **EN:**
> - **Limitation zone:** very long documents or conversations, expecting continuity across sessions, burying critical info in the middle of long input.

**VI:** - **Vùng giới hạn:** tài liệu hoặc cuộc hội thoại quá dài, kỳ vọng tính liên tục xuyên suốt giữa các phiên làm việc, hoặc chôn vùi thông tin quan trọng ở giữa một đầu vào dài.

> **EN:**
> - **This property has a cliff** rather than a gradient. Silent truncation is the failure mode, and you won't always be warned.

**VI:** - **Đặc tính này có ngưỡng gãy đột ngột (cliff)** chứ không suy giảm từ từ. Cắt bỏ âm thầm (silent truncation) là kiểu lỗi thường gặp, và không phải lúc nào bạn cũng được cảnh báo.

> **EN:**
> - **The model doesn't learn from your corrections.** It only responds to what's currently in context.

**VI:** - **Mô hình không học hỏi từ những lần bạn chỉnh sửa.** Nó chỉ phản hồi dựa trên những gì hiện đang có trong ngữ cảnh.

> **EN:**
> - **Memory features, compaction, projects, larger windows, and multi-agent workflows** all exist to push this cliff further out.

**VI:** - **Các tính năng ghi nhớ (memory), nén ngữ cảnh (compaction), Projects, context window lớn hơn và quy trình đa tác tử (multi-agent workflows)** đều ra đời nhằm đẩy lùi ngưỡng giới hạn này ra xa hơn.

> **EN:**
> - **4D connection:** Working Memory is what Description acts on. Knowing how the window works tells you how to structure context, when to front-load, and when to start fresh.

**VI:** - **Liên kết 4D:** Bộ nhớ làm việc là nơi yếu tố Mô tả (Description) tác động trực tiếp. Hiểu cách context window vận hành sẽ giúp bạn biết cách cấu trúc ngữ cảnh, khi nào nên đưa thông tin lên đầu và khi nào cần bắt đầu một phiên mới.

## Exercises
## Bài tập

> **EN:**
> **Exercise: The Before-and-After**

**VI:** **Bài tập: So sánh Trước và Sau**

> **EN:**
> *Why? Context is leverage. The same task, with the right context supplied, can go from a mediocre first draft to something genuinely useful. This exercise makes that concrete.*

**VI:** *Tại sao? Ngữ cảnh chính là đòn bẩy. Cùng một tác vụ, nếu được cung cấp đúng ngữ cảnh, kết quả có thể chuyển biến từ một bản nháp tầm thường thành một sản phẩm thực sự hữu ích. Bài tập này sẽ giúp bạn thấy rõ điều đó.*

> **EN:**
> Pick a task from your Lesson 1 list that benefits from context only you hold: a style guide, a past example of good work, a set of constraints specific to your role or audience. Write down in two or three lines what "good" looks like for this task's output, described clearly enough that a stranger could evaluate it.

**VI:** Hãy chọn một tác vụ từ danh sách ở Bài 1 mà kết quả sẽ tốt hơn rõ rệt khi có những ngữ cảnh chỉ mình bạn nắm giữ: một bộ quy chuẩn văn phong (style guide), một ví dụ mẫu chất lượng từ trước, hoặc một tập hợp các ràng buộc riêng cho vai trò hay đối tượng độc giả của bạn. Viết ra trong hai đến ba dòng tiêu chí thế nào là một kết quả "tốt" cho tác vụ này, mô tả đủ rõ để một người ngoài cũng có thể đánh giá được.

> **EN:**
> Now run three probes:

**VI:** Bây giờ, hãy chạy ba phép thử sau:

> **EN:**
> - **Probe 1: Cold start vs. context.** Ask for your task with zero context. Just the bare request. Save the output. Then start a fresh conversation and run the same task, this time supplying your style guide, past example, or constraints upfront. Compare both outputs against your "good" definition. Measure the gap.

**VI:** - **Phép thử 1: Khởi đầu trống (cold start) so với có ngữ cảnh.** Hãy yêu cầu thực hiện tác vụ mà không cung cấp bất kỳ ngữ cảnh nào, chỉ đưa ra yêu cầu thô. Lưu lại kết quả. Sau đó, mở một cuộc hội thoại mới và chạy lại chính tác vụ đó, nhưng lần này cung cấp ngay từ đầu bộ quy chuẩn văn phong, ví dụ mẫu hoặc các ràng buộc của bạn. Đối chiếu cả hai kết quả với định nghĩa "tốt" bạn đã viết và đo lường sự chênh lệch.

> **EN:**
> - **Probe 2: Lost in the middle.** Take a longer document (or paste together a few paragraphs of reference material). Bury one specific, important instruction in the middle of it. Ask a question whose correct answer depends on that buried instruction. Did the AI catch it? Now move that instruction to the very top and ask again. Compare.

**VI:** - **Phép thử 2: Lạc trôi ở đoạn giữa (lost in the middle).** Lấy một tài liệu dài hơn (hoặc ghép nhiều đoạn tài liệu tham khảo lại với nhau). Giấu một chỉ dẫn cụ thể, quan trọng vào chính giữa tài liệu đó. Đặt một câu hỏi mà đáp án đúng phụ thuộc vào chỉ dẫn vừa giấu. AI có nắm bắt được không? Bây giờ, hãy đưa chỉ dẫn đó lên ngay đầu tài liệu và hỏi lại. So sánh hai kết quả.

> **EN:**
> - **Probe 3: The blank slate.** Have a short exchange where you teach the AI something specific about your work context, or correct it on something it got wrong. Then open a brand-new conversation and ask a question that assumes it remembers what you taught it. Watch it start from zero.

**VI:** - **Phép thử 3: Trang giấy trắng (blank slate).** Thực hiện một đoạn trao đổi ngắn để chỉ cho AI một thông tin cụ thể về ngữ cảnh công việc của bạn, hoặc chỉnh sửa một điểm mà nó làm sai. Sau đó, mở một cuộc hội thoại hoàn toàn mới và đặt một câu hỏi với giả định rằng AI vẫn nhớ những gì bạn vừa dạy. Hãy quan sát cách nó bắt đầu lại từ con số không.

> **EN:**
> Go back to your task list and add a third annotation: which tasks need standing context set up (a project, saved instructions, uploaded reference docs) to be worth running, and which work fine cold?

**VI:** Quay lại danh sách tác vụ của bạn và thêm ghi chú thứ ba: những tác vụ nào cần thiết lập ngữ cảnh cố định (như tạo một project, lưu sẵn chỉ dẫn hoặc tải lên tài liệu tham khảo) mới đáng để chạy, và những tác vụ nào có thể chạy tốt ngay cả khi không có ngữ cảnh trước?

> **EN:**
> **Stretch goal:** If your tool has memory or project features, set one up with the context from Probe 1. Run the task again. Compare effort and quality against the cold-start version.

**VI:** **Mục tiêu mở rộng:** Nếu công cụ của bạn có tính năng ghi nhớ (memory) hoặc project, hãy thiết lập một mục với ngữ cảnh từ Phép thử 1. Chạy lại tác vụ đó và so sánh công sức bỏ ra cũng như chất lượng kết quả với phiên bản khởi đầu trống.

## Lesson reflection
## Chiêm nghiệm sau bài học

> **EN:**
> - How much did front-loading context change output quality? Was the gap bigger than you expected?

**VI:** - Việc đưa ngữ cảnh lên đầu đã làm thay đổi chất lượng đầu ra nhiều đến mức nào? Khoảng cách đó có lớn hơn bạn dự đoán không?

> **EN:**
> - What's one piece of standing context you'll set up this week to stop re-explaining yourself?

**VI:** - Đâu là một phần ngữ cảnh cố định mà bạn sẽ thiết lập ngay trong tuần này để không phải lặp đi lặp lại việc giải thích nữa?

## What's next
## Bước tiếp theo

> **EN:**
> The final property: Steerability. How much are you actually in control when you give instructions, and where does that control break down?

**VI:** Đặc tính cuối cùng: Khả năng điều hướng (Steerability). Bạn thực sự nắm quyền kiểm soát đến mức nào khi đưa ra chỉ dẫn, và sự kiểm soát đó sẽ mất tác dụng ở đâu?

#### Feedback
#### Góp ý

> **EN:**
> As you progress through the course, we'd love to hear from you about how you are using concepts from the course in your work, plus any feedback you may have. Share your feedback [here](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform).

**VI:** Trong quá trình học, chúng tôi rất mong nhận được chia sẻ của bạn về cách bạn áp dụng các khái niệm của khóa học vào công việc, cũng như bất kỳ góp ý nào khác. Hãy gửi phản hồi của bạn [tại đây](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform).

#### Acknowledgments and license
#### Lời cảm ơn và giấy phép

> **EN:**
> *Copyright 2026 Anthropic. Original work building on the AI Fluency Framework developed by Prof. Rick Dakan (Ringling College of Art and Design) and Prof. Joseph Feller (University College Cork). Released under the CC BY-NC-SA 4.0 license.*

**VI:** *Bản quyền 2026 thuộc về Anthropic. Tác phẩm gốc được xây dựng dựa trên Khung năng lực AI (AI Fluency Framework) do GS. Rick Dakan (Ringling College of Art and Design) và GS. Joseph Feller (University College Cork) phát triển. Phát hành theo giấy phép CC BY-NC-SA 4.0.*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** Hi there, my name's Matt and I'm on the user research team at Anthropic. Today I'm here to talk to you about the context window, which is how AI models manage what they're paying attention to right now. We'll look at what actually fits inside that window, what happens when it fills up or empties out, and how to structure your work so you stay on the good side of those limits. It's a lot like how working memory functions in humans.

**VI:** Xin chào, tôi là Matt, thành viên nhóm nghiên cứu người dùng tại Anthropic. Hôm nay tôi sẽ chia sẻ với bạn về context window (cửa sổ ngữ cảnh) — cơ chế giúp các mô hình AI quản lý những gì chúng đang chú ý đến ngay tại thời điểm hiện tại. Chúng ta sẽ cùng xem xét những gì thực sự nằm vừa bên trong cửa sổ đó, chuyện gì xảy ra khi nó bị lấp đầy hoặc trở nên trống rỗng, và cách cấu trúc công việc sao cho bạn luôn tận dụng tốt các giới hạn này. Cơ chế này hoạt động rất giống với bộ nhớ làm việc ở con người.

> **EN:** When you're working with AI, everything sits inside one fixed-sized workspace called the context window. Your instructions, Claude's prior responses, the documents you uploaded, the back and forth conversation. All of it lives in one finite container, and the model can only attend to what's inside. Importantly, the context window has a hard size limit. Once a conversation or a set of documents exceeds what the window can hold, something falls off. Usually it's the oldest material, and usually it happens silently. The model doesn't stop and announce that it dropped your first three messages. It just keeps going with whatever's left.

**VI:** Khi bạn làm việc với AI, mọi thứ đều nằm gọn trong một không gian làm việc có kích thước cố định gọi là context window. Các chỉ dẫn của bạn, những phản hồi trước đó của Claude, các tài liệu bạn đã tải lên và toàn bộ cuộc hội thoại qua lại — tất cả đều tồn tại trong một vùng chứa hữu hạn duy nhất, và mô hình chỉ có thể chú ý đến những gì nằm bên trong đó. Điều quan trọng là context window có giới hạn kích thước cứng. Một khi cuộc hội thoại hoặc tập tài liệu vượt quá sức chứa của cửa sổ này, một phần thông tin sẽ bị đẩy ra ngoài. Thông thường đó là những nội dung cũ nhất, và quá trình này diễn ra hoàn toàn âm thầm. Mô hình sẽ không dừng lại để thông báo rằng nó vừa bỏ qua ba tin nhắn đầu tiên của bạn. Nó chỉ đơn giản là tiếp tục xử lý với những gì còn sót lại.

> **EN:** By default, the window empties between sessions. When you close a chat and open a new one tomorrow, you're starting from zero. Yesterday's conversation is gone unless a product feature, like memory or a CLAUDE.md file, has deliberately carried something forward.

**VI:** Theo mặc định, cửa sổ này sẽ bị xóa trống giữa các phiên làm việc. Khi bạn đóng một đoạn chat và mở một đoạn chat mới vào ngày mai, bạn đang bắt đầu lại từ con số không. Cuộc hội thoại hôm qua sẽ biến mất trừ khi một tính năng sản phẩm, chẳng hạn như tính năng ghi nhớ (memory) hoặc file CLAUDE.md, chủ động lưu giữ và chuyển tiếp thông tin sang phiên mới.

> **EN:** Like the other core properties of AI systems, working memory runs as a continuum. When your material fits comfortably in the window, and you're working inside the current session, you're in the capability zone. The model is working with your documents, your constraints, your context. As documents get longer, as the conversation runs on, as you start expecting the model to remember things from last week, you slide toward the limitation zone.

**VI:** Giống như các đặc tính cốt lõi khác của hệ thống AI, bộ nhớ làm việc vận hành theo một phổ liên tục. Khi tài liệu của bạn nằm gọn thoải mái trong cửa sổ và bạn đang làm việc ngay trong phiên hiện tại, bạn đang ở trong vùng năng lực. Mô hình sẽ xử lý tốt dựa trên tài liệu, các ràng buộc và ngữ cảnh của bạn. Khi tài liệu dài dần lên, cuộc hội thoại kéo dài ra, hoặc khi bạn bắt đầu kỳ vọng mô hình nhớ được những chuyện từ tuần trước, bạn đang trượt dần về phía vùng giới hạn.

> **EN:** Unlike the other three properties though, this one has a cliff. Next token prediction degrades gradually. Knowledge gets thinner gradually. But working memory tends to work right up until it doesn't. You won't always get a warning.

**VI:** Tuy nhiên, khác với ba đặc tính còn lại, đặc tính này có một ngưỡng gãy đột ngột. Khả năng dự đoán token tiếp theo suy giảm từ từ. Kiến thức cũng mỏng dần đi theo từng bậc. Nhưng bộ nhớ làm việc thường hoạt động ổn định cho đến khoảnh khắc nó chạm ngưỡng và hỏng hẳn. Và không phải lúc nào bạn cũng nhận được cảnh báo.

> **EN:** And while you're in the capability zone, context is genuine leverage. Watch what happens when I upload a short style guide and ask Claude to draft something. No retraining, no setup. The model adapts to my material immediately inside this one session.

**VI:** Và khi bạn còn ở trong vùng năng lực, ngữ cảnh chính là một đòn bẩy thực thụ. Hãy xem điều gì xảy ra khi tôi tải lên một bộ quy chuẩn văn phong ngắn và yêu cầu Claude soạn thảo nội dung. Không cần huấn luyện lại, không cần cài đặt phức tạp. Mô hình thích nghi ngay lập tức với tài liệu của tôi ngay trong chính phiên làm việc này.

> **EN:** So why is the window fixed at all? Because the model processes your entire context as a single block every time it generates a response. It's reading all of it, start to finish, to decide what to write next. There's a ceiling on how much it can hold and still produce a coherent reply. And even inside that ceiling, attention isn't perfectly uniform. Research on long context behavior has found a lost-in-the-middle effect. Material buried deep in the middle of a very long input tends to carry less weight than material at the beginning or the end.

**VI:** Vậy tại sao cửa sổ này lại có kích thước cố định? Bởi vì mỗi lần tạo phản hồi, mô hình phải xử lý toàn bộ ngữ cảnh của bạn như một khối thống nhất. Nó đọc toàn bộ nội dung từ đầu đến cuối để quyết định sẽ viết gì tiếp theo. Có một mức trần về lượng thông tin nó có thể chứa mà vẫn đưa ra được câu trả lời mạch lạc. Và ngay cả khi nằm dưới mức trần đó, sự chú ý của mô hình cũng không phân bổ đồng đều tuyệt đối. Các nghiên cứu về hành vi trên ngữ cảnh dài đã phát hiện ra hiệu ứng "lạc trôi ở đoạn giữa" (lost-in-the-middle). Những thông tin bị chôn sâu ở phần giữa của một đầu vào rất dài thường có trọng số thấp hơn so với thông tin đặt ở đầu hoặc ở cuối.

> **EN:** What does this mean in practice? You can have rapid in-session adaptation. Give a glossary, a voice sample, a set of constraints, and it applies them on the spot. You get precision through specificity. The more relevant context you supply, the more tailored the output. But when the context window runs out, your experience degrades. AI won't remember things from the beginning of the conversation, or things from the middle of your exchange might get fuzzy.

**VI:** Trong thực tế, điều này có ý nghĩa gì? Bạn có thể đạt được sự thích nghi nhanh chóng ngay trong phiên làm việc. Hãy cung cấp bảng thuật ngữ, mẫu giọng văn hay tập hợp các ràng buộc, và mô hình sẽ áp dụng ngay tại chỗ. Bạn có được sự chính xác nhờ tính cụ thể: ngữ cảnh bạn cung cấp càng sát thực tế, đầu ra càng được may đo chuẩn xác. Nhưng khi context window cạn kiệt, trải nghiệm của bạn sẽ đi xuống. AI sẽ không còn nhớ những gì ở đầu cuộc trò chuyện, hoặc những chi tiết ở đoạn giữa quá trình trao đổi có thể trở nên mơ hồ.

> **EN:** Products layer features on top of the raw window to soften these edges. Memory saves selected facts across sessions so you're not starting from zero every time. Compaction or summarization condenses your conversation history to free up room when a conversation runs long. Projects and workspaces keep standing documents reliably in context without re-uploading. Skills keep instructions minimal until a specific task actually needs them. Multi-agent workflows allow for multiple agents to have different specialties and their own context windows, expanding the total amount of context the workflow can have. Larger context windows push the cliff further out.

**VI:** Các sản phẩm thường tích hợp thêm nhiều tính năng lên trên context window thô để làm giảm bớt những giới hạn này. Tính năng Memory lưu lại các thông tin đã chọn qua nhiều phiên làm việc để bạn không phải bắt đầu từ con số không mỗi lần. Compaction hoặc tóm tắt giúp cô đọng lịch sử trò chuyện nhằm giải phóng không gian khi cuộc hội thoại kéo dài. Projects và workspace giúp duy trì các tài liệu thường xuyên sử dụng trong ngữ cảnh một cách ổn định mà không cần tải lên lại. Skills giữ phần chỉ dẫn ở mức tối giản cho đến khi một tác vụ cụ thể thực sự cần đến chúng. Các quy trình multi-agent cho phép nhiều agent đảm nhận các chuyên môn khác nhau và sở hữu context window riêng, giúp mở rộng tổng lượng ngữ cảnh mà quy trình có thể chứa. Bên cạnh đó, các context window lớn hơn sẽ đẩy ngưỡng giới hạn đó ra xa hơn.

> **EN:** Here are some signs you're approaching the edge of the context window. A very long conversation where quality has started to slip. A very long document where details from the middle aren't showing up in responses. And expecting the model to recall something from a prior session without a memory feature enabled.

**VI:** Dưới đây là một số dấu hiệu cho thấy bạn đang tiến gần đến giới hạn của context window. Một cuộc hội thoại rất dài mà chất lượng bắt đầu giảm sút. Một tài liệu rất dài mà các chi tiết ở phần giữa không xuất hiện trong câu trả lời. Và việc kỳ vọng model nhớ lại điều gì đó từ phiên trước khi chưa bật tính năng ghi nhớ (memory).

> **EN:** Here are some techniques to stay on the good side of the cliff. Lead with what matters. For long documents, put the most important material near the top, rather than burying it on page 12. Chunk long work into passes. Process a big document in sections, rather than one giant upload. Use product features that save your context. Use things like projects or skills that save your context for common areas you want to work in. If quality degrades over a long conversation, start fresh. That slippage is often a context limit rather than a capability limit. A new chat with a short summary of where you were can outperform pushing through.

**VI:** Dưới đây là một số kỹ thuật giúp bạn luôn ở phía an toàn trước ngưỡng suy giảm. Hãy đưa nội dung quan trọng lên đầu. Với các tài liệu dài, hãy đặt phần thông tin quan trọng nhất ở gần đầu tài liệu thay vì chôn vùi nó ở trang 12. Chia nhỏ công việc dài thành nhiều lượt xử lý. Hãy xử lý một tài liệu lớn theo từng phần, thay vì tải lên tất cả trong một lần duy nhất. Tận dụng các tính năng của sản phẩm giúp tiết kiệm ngữ cảnh. Hãy sử dụng những tính năng như Projects hoặc Skills để lưu sẵn ngữ cảnh cho các mảng công việc phổ biến mà bạn muốn thực hiện. Nếu chất lượng giảm dần trong một cuộc hội thoại dài, hãy bắt đầu lại từ đầu. Sự suy giảm đó thường bắt nguồn từ giới hạn ngữ cảnh hơn là giới hạn năng lực. Một cuộc trò chuyện mới kèm theo bản tóm tắt ngắn về tiến độ hiện tại có thể mang lại kết quả vượt trội hơn việc cố gắng kéo dài cuộc trò chuyện cũ.

> **EN:** Working memory is the mechanism that makes description work. Everything you describe to an AI, your instructions, your constraints, your examples, has to live inside this window to have any effect. Understanding the window's size, its edges, and its reset behavior is what tells you how to structure a prompt, when to restate critical context, and what's actually worth uploading versus what you can leave out.

**VI:** Working memory là cơ chế giúp phần mô tả (description) phát huy tác dụng. Mọi thứ bạn mô tả cho AI — các chỉ dẫn, ràng buộc và ví dụ của bạn — đều phải nằm bên trong cửa sổ này mới có hiệu lực. Việc hiểu rõ kích thước của cửa sổ, các giới hạn vùng rìa và cơ chế đặt lại (reset) của nó sẽ cho bạn biết cách cấu trúc một prompt, khi nào cần nhắc lại ngữ cảnh quan trọng, cũng như nội dung nào thực sự đáng tải lên so với nội dung nào bạn có thể lược bỏ.
