# 2.1 — AI capabilities & limitations
**Tiêu đề (VI):** Khả năng & giới hạn của AI
- **Khóa học:** AI Fluency for Builders · **Chương 2:** How AI works
- **Link bài học gốc:** https://academy.claude.com/courses/ai-fluency-for-builders/ai-capabilities-and-limitations
- **Bản tiếng Anh nguyên gốc:** [`01-ai-capabilities-and-limitations.en.md`](./01-ai-capabilities-and-limitations.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 25 minutes*

**VI:** *Thời gian ước tính: 25 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau bài học này, bạn sẽ có thể:

> **EN:**
> - *Define generative AI and explain how it differs from other AI types*

**VI:** - *Định nghĩa AI tạo sinh (generative AI) và giải thích điểm khác biệt với các loại AI khác*

> **EN:**
> - *Explain the three developments that made modern LLMs possible*

**VI:** - *Giải thích ba bước phát triển đã tạo nên các LLM hiện đại*

> **EN:**
> - *Identify what current AI does well and where it reliably falls short*

**VI:** - *Nhận diện những gì AI hiện nay làm tốt và những điểm mà AI thường xuyên gặp hạn chế*

## What is generative AI
## AI tạo sinh là gì

> **EN:**
> *(12 minutes)*

**VI:** *(12 phút)*

> **EN:**
> This video covers how large language models like Claude are built and trained, and what that means for what they can — and can’t — reliably do when you put them to work in your business.

**VI:** Video này trình bày cách các mô hình ngôn ngữ lớn (LLM) như Claude được xây dựng và huấn luyện, cũng như ý nghĩa của quá trình đó đối với những việc chúng có thể — và không thể — làm một cách đáng tin cậy khi bạn đưa vào vận hành trong doanh nghiệp.

> **EN:**
> [Embedded: iframe](https://www.youtube.com/embed/IZSB66OLc4w)

**VI:** [Nhúng: iframe](https://www.youtube.com/embed/IZSB66OLc4w)

#### Key takeaways
#### Điểm chính cần nhớ

> **EN:**
> - **Generative AI** creates new content rather than analyzing existing data.

**VI:** - **AI tạo sinh (Generative AI)** tạo ra nội dung mới thay vì chỉ phân tích dữ liệu sẵn có.

> **EN:**
> - **Three developments** made modern LLMs possible: the transformer architecture, vast training data, and massive compute.

**VI:** - **Ba bước phát triển** đã tạo nên các LLM hiện đại: kiến trúc transformer, lượng dữ liệu huấn luyện khổng lồ và năng lực tính toán cực lớn.

> **EN:**
> - **Training has two stages.** Pre-training learns patterns from billions of examples. Fine-tuning teaches the model to follow instructions helpfully.

**VI:** - **Quá trình huấn luyện gồm hai giai đoạn.** Giai đoạn tiền huấn luyện (pre-training) học các quy luật từ hàng tỷ ví dụ. Giai đoạn tinh chỉnh (fine-tuning) dạy mô hình cách tuân theo chỉ dẫn một cách hữu ích.

> **EN:**
> - **Current strengths** include versatility across tasks, conversational fluency, and tool use.

**VI:** - **Các thế mạnh hiện tại** gồm tính linh hoạt trên nhiều tác vụ, khả năng giao tiếp trôi chảy và tool use (sử dụng công cụ).

> **EN:**
> - **Current limits** include knowledge cutoffs, hallucinations, and unreliable complex reasoning.

**VI:** - **Các giới hạn hiện tại** gồm knowledge cutoff (giới hạn mốc kiến thức), hallucination (ảo giác thông tin) và suy luận phức tạp chưa ổn định.

> **EN:**
> - **The best applications** pair your judgment, creativity, and oversight with AI’s speed and scale.

**VI:** - **Những ứng dụng tốt nhất** kết hợp khả năng phán đoán, sáng tạo và giám sát của bạn với tốc độ và quy mô của AI.

## Exercise
## Bài tập

### Testing the edges
### Kiểm thử các giới hạn

> **EN:**
> *This exercise gives you firsthand evidence of what generative AI does well and where it falls short, using a coding problem you already know cold — so you have a concrete gut check, built from your own observations, when deciding what to trust AI with.*

**VI:** *Bài tập này mang lại cho bạn trải nghiệm thực tế về những điểm AI tạo sinh làm tốt và nơi nó còn yếu, thông qua một bài toán lập trình bạn đã nắm rõ như lòng bàn tay — giúp bạn hình thành trực giác đánh giá cụ thể từ chính quan sát của mình khi quyết định nên tin tưởng giao việc gì cho AI.*

> **EN:**
> **Part I: Self-Reflection (on your own)**

**VI:** **Phần I: Tự suy ngẫm (tự thực hiện)**

> **EN:**
> Pick a coding domain you know well, where you’d immediately spot an error. Jot down:

**VI:** Chọn một lĩnh vực lập trình bạn thành thạo, nơi bạn có thể phát hiện lỗi ngay lập tức. Ghi chú nhanh:

> **EN:**
> - The topic (e.g., your rate-limiting logic, how you handle async state, the DB query you optimized last quarter)

**VI:** - Chủ đề (ví dụ: logic rate-limiting của bạn, cách bạn xử lý trạng thái bất đồng bộ, câu truy vấn DB bạn đã tối ưu quý trước)

> **EN:**
> - Two or three things about it any competent engineer should get right

**VI:** - Hai hoặc ba điểm về chủ đề đó mà bất kỳ kỹ sư có năng lực nào cũng phải làm đúng

> **EN:**
> - One common misconception or tricky implementation detail

**VI:** - Một hiểu nhầm phổ biến hoặc một chi tiết triển khai hóc búa

> **EN:**
> - One thing that’s changed recently — a library update, a deprecation, a new best practice

**VI:** - Một điều mới thay đổi gần đây — một bản cập nhật thư viện, một tính năng bị loại bỏ (deprecation), hoặc một best practice mới

> **EN:**
> **Part II: Collaboration (with AI)**

**VI:** **Phần II: Cộng tác (với AI)**

> **EN:**
> Open a conversation with Claude (or any AI assistant you prefer) and run three quick chats. Write down what you notice after each one.

**VI:** Mở một cuộc hội thoại với Claude (hoặc trợ lý AI bất kỳ bạn thích) và chạy nhanh ba lượt trao đổi. Ghi lại những gì bạn nhận thấy sau mỗi lượt.

> **EN:**
> - **Versatility test.** Ask the AI to explain your topic three different ways in a single response: once for a non-technical PM, once for a mid-level engineer joining your team, and once for a senior engineer doing code review. Did the shifts in depth actually land, or did it just change vocabulary? Which version was strongest?

**VI:** - **Kiểm tra tính linh hoạt.** Yêu cầu AI giải thích chủ đề của bạn theo ba cách khác nhau trong cùng một phản hồi: một lần cho PM không chuyên kỹ thuật, một lần cho kỹ sư tầm trung mới gia nhập nhóm, và một lần cho kỹ sư cấp cao đang thực hiện code review. Sự thay đổi về chiều sâu có thực sự thuyết phục không, hay chỉ đơn thuần là đổi từ vựng? Phiên bản nào tốt nhất?

> **EN:**
> - **Hallucination test.** Ask the AI to recommend specific libraries, packages, or documentation for your coding problem. Spot-check at least one: does it exist? Is the API accurate? Is the version current?

**VI:** - **Kiểm tra hallucination.** Yêu cầu AI đề xuất các thư viện, package hoặc tài liệu cụ thể cho bài toán lập trình của bạn. Kiểm tra chéo ít nhất một đề xuất: nó có tồn tại thật không? API có chính xác không? Phiên bản có còn mới không?

> **EN:**
> - **Knowledge cutoff + reasoning check.** Ask something time-sensitive about your domain: a recent framework update, a deprecated pattern, or a security patch. Does it flag that its information might be outdated — or present stale info as current? Then ask it to work through the tricky implementation detail you wrote down in Part I. Did it actually resolve the confusion, or just restate the correct answer?

**VI:** - **Kiểm tra knowledge cutoff + suy luận.** Hỏi một vấn đề nhạy cảm về thời gian trong lĩnh vực của bạn: một bản cập nhật framework gần đây, một pattern đã lỗi thời (deprecated), hoặc một bản vá bảo mật. AI có cảnh báo rằng thông tin của nó có thể đã cũ — hay trình bày thông tin lỗi thời như thể đang còn hiệu lực? Sau đó, yêu cầu AI phân tích chi tiết triển khai hóc búa bạn đã ghi ở Phần I. Nó có thực sự tháo gỡ được điểm dễ gây nhầm lẫn không, hay chỉ nhắc lại đáp án đúng một cách máy móc?

> **EN:**
> **Part III: Reflection**

**VI:** **Phần III: Đúc kết**

> **EN:**
> Which capability from the video showed up most clearly? Which limitation surfaced — and would you have caught it if this weren’t a domain you know well? Based on this, what’s one task you’d feel fine handing to AI, and one you’d want to keep a closer eye on?

**VI:** Khả năng nào từ video thể hiện rõ nét nhất? Giới hạn nào đã lộ ra — và liệu bạn có phát hiện được nếu đây không phải lĩnh vực bạn nắm vững? Từ kết quả này, hãy nêu một tác vụ bạn cảm thấy yên tâm giao cho AI và một tác vụ bạn cần theo dõi sát sao hơn.

> **EN:**
> **Stretch goal:** Run the same topic through a second AI tool. Were the errors and strengths the same?

**VI:** **Mục tiêu mở rộng:** Thử chạy cùng chủ đề đó trên một công cụ AI thứ hai. Các lỗi và thế mạnh có giống nhau không?

## Lesson reflection
## Chiêm nghiệm sau bài học

> **EN:**
> - How does knowing how these systems are trained change the way you’ll work with them?

**VI:** - Việc hiểu rõ cách các hệ thống này được huấn luyện thay đổi cách bạn làm việc với chúng như thế nào?

> **EN:**
> - What ethical considerations come to mind given how generative AI works and where it falls short?

**VI:** - Khi xét đến cách AI tạo sinh hoạt động và những điểm nó còn yếu, bạn nghĩ đến những cân nhắc đạo đức nào?

## What's next
## Bước tiếp theo

> **EN:**
> Now that you’ve tested AI’s edges firsthand, in the next lesson we go deep on the first D: Delegation. You’ll frame a real problem, map it across the builder’s toolkit, and make deliberate choices about where AI plays a role — before writing a single line of code.

**VI:** Giờ bạn đã trực tiếp kiểm chứng giới hạn của AI; ở bài học tiếp theo, chúng ta sẽ đi sâu vào chữ D đầu tiên: Delegation (Ủy quyền). Bạn sẽ định hình một bài toán thực tế, ánh xạ nó vào bộ công cụ của người xây dựng hệ thống (builder), và đưa ra các lựa chọn có chủ đích về vị trí AI tham gia — trước khi viết dù chỉ một dòng code.

#### Feedback
#### Góp ý

> **EN:**
> As you progress through the course, we’d love to hear from you about how you are using concepts from the course in your work, plus any feedback you may have. Share your feedback [here](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform?usp=header).

**VI:** Trong quá trình học, chúng tôi rất mong nhận được chia sẻ của bạn về cách bạn áp dụng các khái niệm từ khóa học vào công việc, cũng như mọi góp ý khác. Gửi phản hồi của bạn [tại đây](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform?usp=header).

#### Acknowledgments and license
#### Ghi nhận và giấy phép

> **EN:**
> *Copyright 2026 Anthropic. This course was developed in partnership with CodePath, building on the AI Fluency Framework developed by Prof. Rick Dakan (Ringling College of Art and Design) and Prof. Joseph Feller (University College Cork). Released under the CC BY-NC-SA 4.0 license.*

**VI:** *Bản quyền 2026 Anthropic. Khóa học này được phát triển với sự hợp tác của CodePath, dựa trên Khung Năng lực AI (AI Fluency Framework) do GS. Rick Dakan (Ringling College of Art and Design) và GS. Joseph Feller (University College Cork) xây dựng. Phát hành theo giấy phép CC BY-NC-SA 4.0.*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** Hi, my name is Kyra and I'm on the education team at Anthropic. Welcome to our exploration of generative AI. In this video, we'll dive into what generative AI actually is and the technological breakthroughs that made these systems possible. Then, we'll look at what generative AI does well, and how it falls short. You might interact with generative AI daily without fully understanding what's happening behind the scenes. Let's change that.

**VI:** Xin chào, tôi là Kyra thuộc đội ngũ đào tạo tại Anthropic. Chào mừng bạn đến với hành trình khám phá AI tạo sinh. Trong video này, chúng ta sẽ tìm hiểu AI tạo sinh thực chất là gì và những bước đột phá công nghệ nào đã tạo nên các hệ thống này. Sau đó, chúng ta sẽ xem xét những điểm AI tạo sinh làm tốt và những mặt nó còn hạn chế. Có thể bạn tương tác với AI tạo sinh hằng ngày nhưng chưa thật sự hiểu chuyện gì diễn ra bên dưới. Hãy cùng làm rõ điều đó.

> **EN:** Generative AI refers to artificial intelligence systems that can create new content rather than just analyzing existing data. For example, while traditional AI might classify emails as 'spam' or 'not spam' based on patterns, generative AI can write a completely new email for you. The first approach analyzes and categorizes. The second creates something new that didn't exist before. This represents a fundamental shift in AI capabilities.

**VI:** AI tạo sinh (generative AI) dùng để chỉ các hệ thống trí tuệ nhân tạo có khả năng tạo ra nội dung mới thay vì chỉ phân tích dữ liệu sẵn có. Chẳng hạn, trong khi AI truyền thống phân loại email là 'spam' hay 'không phải spam' dựa trên các mẫu đã học, AI tạo sinh có thể viết hẳn một email hoàn toàn mới cho bạn. Cách tiếp cận thứ nhất phân tích và phân loại. Cách thứ hai tạo ra thứ mới chưa từng tồn tại trước đó. Đây là một bước chuyển căn bản về năng lực của AI.

> **EN:** Large language models or LLMs like Anthropic's Claude models are a prominent type of generative AI. They're called 'language models' because they're trained to predict and generate human language, and 'large' because they contain billions of parameters, mathematical values that determine how the model processes information somewhat like synaptic connections in your brain.

**VI:** Các mô hình ngôn ngữ lớn (LLM) như dòng mô hình Claude của Anthropic là một dạng tiêu biểu của AI tạo sinh. Chúng được gọi là 'mô hình ngôn ngữ' vì được huấn luyện để dự đoán và tạo ra ngôn ngữ tự nhiên của con người, và gọi là 'lớn' vì chứa hàng tỷ tham số (parameter) — những giá trị toán học quyết định cách mô hình xử lý thông tin, phần nào giống các kết nối khớp thần kinh trong não bộ của bạn.

> **EN:** The path to today's generative AI wasn't sudden. It involved three crucial developments coming together at the right time.

**VI:** Con đường dẫn đến AI tạo sinh ngày nay không diễn ra đột ngột. Nó là kết quả của ba bước phát triển then chốt hội tụ đúng thời điểm.

> **EN:** First, there were algorithmic and architectural breakthroughs that fundamentally changed how AI systems learn. While neural networks have been around conceptually for decades, the development of the transformer architecture in 2017 was a game changer. This architecture excels at processing sequences of text while maintaining relationships between words across long passages, which is critical for understanding language in context.

**VI:** Thứ nhất là những đột phá về thuật toán và kiến trúc đã làm thay đổi tận gốc cách các hệ thống AI học tập. Dù mạng nơ-ron (neural network) đã tồn tại về mặt ý tưởng suốt nhiều thập kỷ, sự ra đời của kiến trúc transformer vào năm 2017 thực sự là bước ngoặt thay đổi cuộc chơi. Kiến trúc này vượt trội trong việc xử lý các chuỗi văn bản mà vẫn duy trì được mối liên hệ giữa các từ xuyên suốt những đoạn dài — yếu tố then chốt để hiểu ngôn ngữ trong ngữ cảnh.

> **EN:** Second, the explosion of digital data provided the essential raw material for training. Modern LLMs like Claude learned from diverse sources such as websites, code repositories, and other texts that represent human knowledge and communication. This vast tapestry of information helps models develop a broad and nuanced understanding of both language and concepts.

**VI:** Thứ hai, sự bùng nổ của dữ liệu số đã cung cấp nguồn nguyên liệu thiết yếu cho việc huấn luyện. Các LLM hiện đại như Claude học từ nhiều nguồn đa dạng như trang web, code repository và nhiều dạng văn bản khác đại diện cho tri thức và giao tiếp của nhân loại. Bức tranh thông tin rộng lớn này giúp các mô hình phát triển khả năng hiểu sâu rộng và tinh tế về cả ngôn ngữ lẫn khái niệm.

> **EN:** And third, massive increases in computational power made it possible to train these complex models on all that data. Specialized hardware like GPUs or Graphics Processing Units and TPUs or Tensor Processing Units, along with distributed computing networks often called clusters, enable processing that would have been impossible just a few years earlier.

**VI:** Và thứ ba, sự gia tăng vượt bậc về năng lực tính toán đã biến việc huấn luyện các mô hình phức tạp này trên toàn bộ lượng dữ liệu đó thành hiện thực. Phần cứng chuyên dụng như GPU (bộ xử lý đồ họa) và TPU (bộ xử lý tensor), cùng các mạng tính toán phân tán thường gọi là cụm máy chủ (cluster), cho phép thực hiện khối lượng xử lý mà chỉ vài năm trước đó là bất khả thi.

> **EN:** The combination of these three factors led to an important discovery known as the scaling laws. These empirical findings showed that as models grew larger and trained on more data with more computing power, their performance improved in predictable ways. More surprisingly, researchers found that entirely new capabilities began to emerge as these models grew larger. Abilities no one explicitly programmed, like reasoning through problems step-by-step, or adapting to new tasks with minimal instruction.

**VI:** Sự kết hợp của ba yếu tố này đã dẫn đến một phát hiện quan trọng được gọi là quy luật mở rộng quy mô (scaling laws). Những kết quả thực nghiệm này cho thấy khi mô hình lớn hơn, được huấn luyện trên nhiều dữ liệu hơn với năng lực tính toán cao hơn, hiệu năng của chúng cải thiện theo cách có thể dự đoán được. Đáng ngạc nhiên hơn, các nhà nghiên cứu nhận thấy những năng lực hoàn toàn mới bắt đầu xuất hiện khi mô hình đạt quy mô lớn hơn — những khả năng không ai lập trình tường minh, như suy luận giải quyết vấn đề từng bước, hay thích nghi với tác vụ mới chỉ với chỉ dẫn tối thiểu.

> **EN:** Generative AI is trained in two phases. During the first phase, also called pretraining, LLMs like Claude analyze patterns across billions of text examples. Imagine reading every website and piece of text you could find, not just to absorb information, but to understand the statistical relationships between words, phrases, and concepts. At this stage, the model essentially builds something like a complex map of language and knowledge.

**VI:** AI tạo sinh được huấn luyện qua hai giai đoạn. Trong giai đoạn đầu tiên, còn gọi là tiền huấn luyện (pretraining), các LLM như Claude phân tích các quy luật trên hàng tỷ mẫu văn bản. Hãy tưởng tượng việc đọc mọi trang web và đoạn văn bản bạn tìm thấy, không chỉ để tiếp thu thông tin, mà để nắm bắt các mối quan hệ thống kê giữa các từ, cụm từ và khái niệm. Ở giai đoạn này, về cơ bản mô hình xây dựng nên một thứ giống như bản đồ phức hợp về ngôn ngữ và tri thức.

> **EN:** This pretraining process involves showing the model text and asking it to predict what comes next. Through many iterations, the model gradually refines its predictions, learning the patterns that make language coherent and meaningful. At the end of pretraining, the model is a very competent, literal document completer.

**VI:** Quá trình tiền huấn luyện này diễn ra bằng cách đưa văn bản cho mô hình và yêu cầu nó dự đoán phần tiếp theo. Qua rất nhiều vòng lặp, mô hình dần tinh chỉnh các dự đoán của mình, học được những quy luật giúp ngôn ngữ mạch lạc và có nghĩa. Khi kết thúc giai đoạn tiền huấn luyện, mô hình trở thành một công cụ hoàn thiện văn bản cực kỳ thành thạo theo đúng nghĩa đen.

> **EN:** After pretraining, models undergo additional training called fine-tuning, where they learn to follow instructions, provide helpful responses, and importantly, avoid generating harmful content. This often involves human feedback to improve the model's performance, as well as reinforcement learning, which uses rewards and penalties to shape the model's behavior toward being more helpful, honest, and harmless in the case of Anthropic's models.

**VI:** Sau giai đoạn pretraining (huấn luyện trước), các mô hình trải qua quá trình huấn luyện bổ sung gọi là fine-tuning (tinh chỉnh), nơi chúng học cách tuân theo chỉ dẫn, đưa ra câu trả lời hữu ích và quan trọng là tránh tạo ra nội dung gây hại. Quá trình này thường có sự tham gia của phản hồi từ con người để cải thiện hiệu năng mô hình, cũng như reinforcement learning (học tăng cường) — sử dụng phần thưởng và hình phạt để định hướng hành vi của mô hình trở nên hữu ích, trung thực và vô hại hơn, như đối với các mô hình của Anthropic.

> **EN:** Once models are trained, they are then deployed for you to interact with. When you interact with Claude or another LLM, you're providing a prompt, which is a text that the model reads and then continues from based on patterns it learned during training. The model isn't retrieving pre-written answers from a database. Instead, it's generating new text that statistically follows from what you've written.

**VI:** Sau khi được huấn luyện, các mô hình sẽ được triển khai để bạn tương tác. Khi bạn trò chuyện với Claude hoặc một LLM khác, bạn đang cung cấp một prompt — tức là đoạn văn bản để mô hình đọc và viết tiếp dựa trên các quy luật mà nó đã học trong quá trình huấn luyện. Mô hình không truy xuất các câu trả lời soạn sẵn từ cơ sở dữ liệu. Thay vào đó, nó tạo ra văn bản mới tiếp nối một cách có xác suất từ những gì bạn đã viết.

> **EN:** There's also a practical limit to how much information an LLM can consider at once, known as the 'context window.' Think of this as the AI's working memory. The context window includes your prompts, the AI's responses, and any other information you've shared in your conversation. While AI companies continue to grow the context window to allow for longer documents and conversations, these limits remind us that these systems don't have unlimited access to information, and cannot use content beyond their current context window without specialized tools like web search.

**VI:** Ngoài ra còn có một giới hạn thực tế về lượng thông tin mà một LLM có thể xem xét cùng lúc, gọi là 'context window' (cửa sổ ngữ cảnh). Hãy hình dung đây là bộ nhớ làm việc của AI. Context window bao gồm các prompt của bạn, câu trả lời của AI và mọi thông tin khác bạn đã chia sẻ trong cuộc trò chuyện. Dù các công ty AI liên tục mở rộng context window để xử lý được tài liệu và cuộc trò chuyện dài hơn, những giới hạn này nhắc nhở chúng ta rằng các hệ thống này không có quyền truy cập thông tin vô hạn và không thể sử dụng nội dung nằm ngoài context window hiện tại nếu không có các công cụ chuyên biệt như tìm kiếm web.

> **EN:** Bringing this together, three characteristics make modern generative AI so powerful. Its ability to process vast amounts of information during training. Its in-context learning ability that lets it adapt to new tasks from instructions or examples in your prompt. And emergent capabilities that arise from scale, and sometimes surprise even their creators.

**VI:** Tổng hợp lại, có ba đặc điểm khiến generative AI (AI tạo sinh) hiện đại trở nên mạnh mẽ đến vậy. Thứ nhất là khả năng xử lý lượng thông tin khổng lồ trong quá trình huấn luyện. Thứ hai là khả năng học trong ngữ cảnh (in-context learning), cho phép mô hình thích nghi với các tác vụ mới từ chỉ dẫn hoặc ví dụ ngay trong prompt của bạn. Và thứ ba là các năng lực nổi trội (emergent capabilities) hình thành khi quy mô tăng lên, đôi khi khiến ngay cả những người tạo ra chúng cũng phải bất ngờ.

> **EN:** Now that you have a sense for how these systems work, let's look at what that means in practice. Think of this as getting to know a new colleague. Understanding their strengths and limitations helps you collaborate more effectively.

**VI:** Giờ khi bạn đã hình dung được cách các hệ thống này hoạt động, hãy xem điều đó có ý nghĩa gì trong thực tế. Hãy coi việc này giống như làm quen với một đồng nghiệp mới: hiểu rõ điểm mạnh và hạn chế của họ sẽ giúp bạn phối hợp hiệu quả hơn.

> **EN:** You might be amazed at how versatile modern language models can be. They're skilled at language in ways that seemed impossible just a few years ago. Crafting emails that capture your voice, condensing lengthy reports into clear summaries, translating between languages, and even explaining complex topics across countless fields, from microbiology to marketing strategy.

**VI:** Bạn có thể sẽ ngạc nhiên trước mức độ đa năng của các mô hình ngôn ngữ hiện đại. Chúng xử lý ngôn ngữ thành thạo theo những cách tưởng chừng bất khả thi chỉ vài năm trước: soạn email đúng văn phong của bạn, cô đọng các báo cáo dài thành bản tóm tắt rõ ràng, dịch giữa nhiều ngôn ngữ, và thậm chí giải thích các chủ đề phức tạp thuộc vô số lĩnh vực, từ vi sinh vật học đến chiến lược marketing.

> **EN:** What's particularly notable is how these models can shift between different tasks without needing additional training. The very same system that helps you write poetry or brainstorm ideas for your birthday party can turn around and help you understand quantum computing concepts, or analyze quarterly business trends, all through simple conversation.

**VI:** Điều đặc biệt đáng chú ý là các mô hình này có thể chuyển đổi linh hoạt giữa nhiều tác vụ khác nhau mà không cần huấn luyện bổ sung. Chính hệ thống giúp bạn làm thơ hay lên ý tưởng cho tiệc sinh nhật cũng có thể quay sang giải thích cho bạn các khái niệm về điện toán lượng tử, hoặc phân tích xu hướng kinh doanh theo quý — tất cả chỉ thông qua trò chuyện đơn giản.

> **EN:** These models can also maintain the thread of a conversation, remembering what you discussed earlier and building upon it. If you mention your project deadline in passing and refer back to it later within the conversation, AI typically understands what you're talking about, much like a human conversation partner would.

**VI:** Các mô hình này cũng có thể duy trì mạch trò chuyện, ghi nhớ những gì bạn đã trao đổi trước đó và phát triển tiếp từ đó. Nếu bạn tình cờ nhắc đến hạn chót dự án rồi đề cập lại sau trong cùng cuộc trò chuyện, AI thường vẫn hiểu bạn đang nói về điều gì, khá giống một người đối thoại thực thụ.

> **EN:** Many modern LLMs can now also reach beyond their own knowledge by connecting to external tools and information sources, allowing them to search the web, process files, or even use other applications to enhance their capabilities. This dramatically expands what they can help with.

**VI:** Nhiều LLM hiện đại ngày nay còn có thể vượt ra ngoài kiến thức nội tại của mình bằng cách kết nối với các công cụ và nguồn thông tin bên ngoài, cho phép chúng tìm kiếm web, xử lý tệp hoặc thậm chí sử dụng các ứng dụng khác để mở rộng năng lực. Điều này giúp gia tăng đáng kể những việc mà chúng có thể hỗ trợ.

> **EN:** However, just like any technology, LLMs as they exist today also have certain limitations. And notice how each one connects back to how the system works.

**VI:** Tuy nhiên, giống như bất kỳ công nghệ nào khác, các LLM hiện nay cũng có những hạn chế nhất định. Và hãy để ý xem từng hạn chế đều bắt nguồn trực tiếp từ cách hệ thống vận hành.

> **EN:** First, AI models are bounded by their training data. LLMs have a knowledge cutoff date based on when they were trained, the point after which they have no innate knowledge of the world. For example, a model with a cutoff date of November 2024 wasn't trained on any data after that point. Imagine someone who went into a retreat without internet access at a specific date. They wouldn't know about the events that happened after they left. Models need tools like web search to learn about recent developments.

**VI:** Đầu tiên, các mô hình AI bị giới hạn bởi dữ liệu huấn luyện của chúng. LLM có một mốc cắt tri thức (knowledge cutoff date) dựa trên thời điểm được huấn luyện — sau mốc đó, mô hình không có sẵn hiểu biết tự nhiên nào về thế giới. Chẳng hạn, một mô hình có mốc cắt dữ liệu là tháng 11 năm 2024 sẽ không được huấn luyện trên bất kỳ dữ liệu nào phát sinh sau thời điểm đó. Hãy tưởng tượng một người đi ẩn cư không có internet từ một ngày nhất định: họ sẽ không biết các sự kiện xảy ra sau khi mình rời đi. Các mô hình cần những công cụ như tìm kiếm web để cập nhật các diễn biến mới.

> **EN:** Additionally, the training process doesn't verify every fact in the training data. This means models can sometimes learn and reproduce inaccuracies that were present in their training data. They can also make mistakes when trying to piece together information they've learned. This leads to what is often called a hallucination. AI confidently stating something that sounds plausible but is actually incorrect.

**VI:** Bên cạnh đó, quá trình huấn luyện không kiểm chứng mọi sự kiện trong dữ liệu huấn luyện. Điều này đồng nghĩa với việc mô hình đôi khi có thể học và lặp lại những thông tin sai lệch vốn có trong dữ liệu đó. Chúng cũng có thể mắc lỗi khi cố ghép nối các mảnh thông tin đã học. Hệ quả là hiện tượng thường được gọi là hallucination (ảo giác) — khi AI khẳng định đầy tự tin một điều nghe rất hợp lý nhưng thực tế lại sai.

> **EN:** Unlike search engines that simply retrieve existing documents, LLMs generate responses based on statistical patterns, sometimes producing hallucinations. Imagine a friend who tells a story with absolute confidence only to have the details completely wrong. AI can sometimes be like that.

**VI:** Khác với công cụ tìm kiếm chỉ đơn thuần truy xuất các tài liệu có sẵn, LLM tạo ra câu trả lời dựa trên các quy luật thống kê, nên đôi khi dẫn đến hallucination. Hãy hình dung một người bạn kể chuyện với sự tự tin tuyệt đối nhưng các chi tiết lại sai hoàn toàn — AI đôi lúc cũng có thể như vậy.

> **EN:** There's also the context window limit we discussed earlier. If a conversation or document exceeds it, the AI won't be able to consider information that falls outside the window, usually on a first-in, first-out basis. Depending on the model, this can limit its ability to process large documents or remember an entire conversation.

**VI:** Ngoài ra còn có giới hạn về context window mà chúng ta đã đề cập trước đó. Nếu cuộc trò chuyện hoặc tài liệu vượt quá giới hạn này, AI sẽ không thể xem xét phần thông tin nằm ngoài cửa sổ ngữ cảnh, thường theo nguyên tắc vào trước, ra trước (first-in, first-out). Tùy vào từng mô hình, điều này có thể hạn chế khả năng xử lý tài liệu lớn hoặc ghi nhớ toàn bộ cuộc trò chuyện.

> **EN:** Furthermore, unlike traditional software that produces identical outputs given the same inputs, LLMs are somewhat unpredictable by default, also known as non-deterministic. Ask the same question twice and you might get slightly different responses each time. This variability stems from the nature of how these models generate text. They're making probabilistic decisions about what text should come next based on patterns in their training data and certain settings that developers can tweak.

**VI:** Hơn nữa, không giống phần mềm truyền thống luôn cho ra kết quả giống hệt nhau với cùng một đầu vào, LLM mặc định có phần khó đoán trước — còn gọi là tính bất định (non-deterministic). Nếu hỏi cùng một câu hai lần, bạn có thể nhận được hai câu trả lời hơi khác nhau. Sự biến thiên này xuất phát từ bản chất cách mô hình tạo văn bản: chúng đưa ra các quyết định mang tính xác suất về đoạn văn bản tiếp theo dựa trên các quy luật trong dữ liệu huấn luyện và một số tham số mà nhà phát triển có thể tinh chỉnh.

> **EN:** This creative variability can be great for brainstorming and generating diverse ideas, but requires awareness when consistency or accuracy are critical. Some LLM interfaces offer settings to control this randomness when needed, often referred to as temperature.

**VI:** Sự biến thiên mang tính sáng tạo này rất hữu ích cho việc brainstorm và tạo ra nhiều ý tưởng đa dạng, nhưng đòi hỏi bạn phải lưu ý khi tính nhất quán hoặc độ chính xác là yếu tố then chốt. Một số giao diện LLM cung cấp tùy chọn để kiểm soát mức độ ngẫu nhiên này khi cần, thường gọi là temperature.

> **EN:** Additionally, while these models are improving rapidly, they've historically shown limitations with complex reasoning tasks, particularly mathematical or logical problems requiring multiple steps. The good news is that the newer reasoning or extended thinking models specifically designed to think step-by-step are showing strong progress in these areas.

**VI:** Thêm vào đó, dù đang cải thiện rất nhanh, các mô hình này trước đây thường bộc lộ hạn chế với những tác vụ suy luận phức tạp, đặc biệt là các bài toán hoặc bài logic đòi hỏi nhiều bước. Tin vui là các mô hình suy luận mới hơn hoặc các mô hình có extended thinking — được thiết kế riêng để suy nghĩ từng bước — đang cho thấy bước tiến mạnh mẽ trong những lĩnh vực này.

> **EN:** And finally, while models like Claude can now access external tools, they may still lack access to specific data sources or specialized tools that would be needed for certain tasks. It's like having a brilliant colleague who can't access your company's internal database. Their ability to help will be limited no matter how smart they are. If a model doesn't have access to a piece of data or a tool that's needed to answer a question, then it should not come as a surprise that it won't be able to help.

**VI:** Và cuối cùng, dù các mô hình như Claude hiện đã có thể truy cập các công cụ bên ngoài, chúng vẫn có thể thiếu quyền truy cập vào những nguồn dữ liệu cụ thể hoặc các công cụ chuyên biệt cần thiết cho một số tác vụ nhất định. Giống như bạn có một đồng nghiệp xuất sắc nhưng người đó không thể truy cập vào cơ sở dữ liệu nội bộ của công ty: dù thông minh đến đâu, khả năng hỗ trợ của họ vẫn sẽ bị giới hạn. Nếu mô hình không có quyền truy cập vào dữ liệu hoặc công cụ cần thiết để trả lời một câu hỏi, thì việc nó không thể giúp được bạn là điều hoàn toàn dễ hiểu.

> **EN:** The field of generative AI is rapidly evolving. Researchers are working to address current limitations through techniques like retrieval augmented generation, which connects models to external knowledge and data sources, as well as expanding their ability to use tools, and improving their reasoning capabilities. That said, some limitations will likely remain for the foreseeable future, even if we don't know exactly what those limitations will be.

**VI:** Lĩnh vực generative AI đang phát triển nhanh chóng. Các nhà nghiên cứu đang nỗ lực khắc phục những hạn chế hiện tại thông qua các kỹ thuật như retrieval augmented generation (RAG — tạo sinh tăng cường truy xuất) giúp kết nối mô hình với các nguồn tri thức và dữ liệu bên ngoài, đồng thời mở rộng khả năng sử dụng công cụ và nâng cao năng lực suy luận của mô hình. Dẫu vậy, một số hạn chế nhiều khả năng vẫn sẽ tồn tại trong tương lai gần, ngay cả khi chúng ta chưa biết chính xác đó sẽ là những hạn chế nào.

> **EN:** Understanding what AI can and cannot do is essential for AI Fluency, and helps you determine when and how to best incorporate these systems into your work and daily life.

**VI:** Hiểu được AI có thể làm gì và không thể làm gì là nền tảng thiết yếu của AI Fluency (năng lực làm chủ AI), giúp bạn xác định khi nào và bằng cách nào có thể đưa các hệ thống này vào công việc và đời sống hằng ngày một cách hiệu quả nhất.

> **EN:** The most effective applications will leverage the complementary strengths of humans and AI. We bring critical thinking, judgment, creativity, and ethical oversight that AI may struggle to replicate. AI offers speed, scale, pattern recognition, and the ability to process vast amounts of information. These complementary strengths will evolve as the technology evolves. That's why continued learning and experimentation are so valuable. They help you stay abreast of these changes and discover new possibilities.

**VI:** Những ứng dụng hiệu quả nhất sẽ tận dụng được thế mạnh bổ trợ lẫn nhau giữa con người và AI. Chúng ta mang đến tư duy phản biện, khả năng phán đoán, sự sáng tạo và giám sát đạo đức — những điều AI khó có thể tái tạo. Ngược lại, AI mang lại tốc độ, quy mô, khả năng nhận diện quy luật và xử lý khối lượng thông tin khổng lồ. Những thế mạnh bổ trợ này sẽ tiếp tục thay đổi cùng sự phát triển của công nghệ. Đó là lý do việc không ngừng học hỏi và thử nghiệm lại giá trị đến vậy: chúng giúp bạn bắt kịp những thay đổi đó và khám phá thêm nhiều khả năng mới.

> **EN:** In the exercises across this course, you'll have a chance to explore these concepts firsthand through conversations with AI. This direct experience will help you develop an intuitive feel for what generative AI can do, can't do, and how to best work with it.

**VI:** Trong các bài tập xuyên suốt khóa học này, bạn sẽ có cơ hội trực tiếp khám phá những khái niệm đó thông qua việc trò chuyện với AI. Trải nghiệm thực tế này sẽ giúp bạn hình thành cảm nhận trực giác về những gì generative AI làm được, không làm được, và cách phối hợp với nó hiệu quả nhất.
