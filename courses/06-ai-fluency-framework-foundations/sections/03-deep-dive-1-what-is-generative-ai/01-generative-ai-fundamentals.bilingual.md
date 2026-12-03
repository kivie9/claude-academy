# 3.1 — Generative AI fundamentals
**Tiêu đề (VI):** Nền tảng về AI tạo sinh
- **Khóa học:** AI Fluency: Framework & Foundations · **Chương 3:** Deep Dive 1: What is Generative AI?
- **Link bài học gốc:** https://academy.claude.com/courses/ai-fluency-framework-foundations/generative-ai-fundamentals
- **Bản tiếng Anh nguyên gốc:** [`01-generative-ai-fundamentals.en.md`](./01-generative-ai-fundamentals.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> What you'll learn

**VI:** Nội dung bạn sẽ học

> **EN:**
> By the end of this lesson, you'll be able to:

**VI:** Sau khi hoàn thành bài học này, bạn sẽ có thể:

> **EN:**
> - Define generative AI and how it differs from other AI types

**VI:** - Định nghĩa được AI tạo sinh (generative AI) và phân biệt nó với các loại AI khác

> **EN:**
> - Recognize the key characteristics and technological foundations of generative AI

**VI:** - Nhận biết các đặc điểm chính và nền tảng công nghệ của AI tạo sinh

## Generative AI fundamentals
## Nền tảng về AI tạo sinh

> **EN:**
> *(6 minutes)*

**VI:** *(6 phút)*

> **EN:**
> [Embedded: iframe](https://www.youtube.com/embed/RyvXxApfHkk?si=lzL8sFMuiOpj_K-r)

**VI:** [Nhúng: iframe](https://www.youtube.com/embed/RyvXxApfHkk?si=lzL8sFMuiOpj_K-r)

> **EN:**
> This video introduces the concept of generative AI, focusing on its ability to create new content rather than just analyzing what already exists. We walk through how large language models (LLMs) like Claude actually work and the technological journey that made them possible, from algorithmic breakthroughs like the transformer architecture to vast training datasets and powerful computing. We also explain how these systems learn through pre-training and fine-tuning and discuss concepts like context windows and emergent capabilities.

**VI:** Video này giới thiệu khái niệm AI tạo sinh (generative AI), tập trung vào khả năng tạo ra nội dung mới thay vì chỉ phân tích những dữ liệu sẵn có. Chúng ta sẽ tìm hiểu cách các mô hình ngôn ngữ lớn (LLM) như Claude thực sự vận hành và hành trình công nghệ đã tạo nên chúng — từ những đột phá về thuật toán như kiến trúc transformer, đến các tập dữ liệu huấn luyện khổng lồ và năng lực tính toán mạnh mẽ. Chúng tôi cũng giải thích cách các hệ thống này học hỏi thông qua quá trình pre-training (tiền huấn luyện) và fine-tuning (tinh chỉnh), đồng thời thảo luận về các khái niệm như context window (cửa sổ ngữ cảnh) và các năng lực nổi trội (emergent capabilities).

#### Feedback
#### Phản hồi

> **EN:**
> As you progress through the course, we'd love to hear from you about how you are using concepts from the course in your life, work, or classes and any feedback you may have. [Share your feedback here.](https://forms.gle/zURqLbVgdDqGhHZk9)

**VI:** Trong quá trình học, chúng tôi rất mong nhận được chia sẻ từ bạn về cách bạn áp dụng các khái niệm trong khóa học vào cuộc sống, công việc hoặc lớp học, cũng như bất kỳ góp ý nào của bạn. [Chia sẻ phản hồi của bạn tại đây.](https://forms.gle/zURqLbVgdDqGhHZk9)

#### Acknowledgments and license
#### Lời cảm ơn và giấy phép

> **EN:**
> *Copyright 2025 Rick Dakan, Joseph Feller, and Anthropic. Released under the CC BY-NC-SA 4.0 license.* *This course is based on The AI Fluency Framework by Dakan and Feller.* *Supported in part by the Higher Education Authority, Ireland, through the National Forum for the Enhancement of Teaching and Learning.*

**VI:** *Bản quyền 2025 thuộc về Rick Dakan, Joseph Feller và Anthropic. Phát hành theo giấy phép CC BY-NC-SA 4.0.* *Khóa học này dựa trên khung năng lực The AI Fluency Framework của Dakan và Feller.* *Được hỗ trợ một phần bởi Cơ quan Giáo dục Đại học Ireland (Higher Education Authority, Ireland), thông qua Diễn đàn Quốc gia về Nâng cao Chất lượng Giảng dạy và Học tập (National Forum for the Enhancement of Teaching and Learning).*

#### Downloads
#### Tải xuống

### Overview of Generative AI
### Tổng quan về AI tạo sinh

> **EN:**
> Quick reference guide for understanding generative AI.

**VI:** Tài liệu tham khảo nhanh giúp bạn nắm bắt về AI tạo sinh.

> **EN:**
> [Download](https://anthropic.skilljar.com/ai-fluency-framework-foundations/291879) *(tải từ trang bài học)*

**VI:** [Tải xuống](https://anthropic.skilljar.com/ai-fluency-framework-foundations/291879) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** Hi, my name is Drew Bent, and I'm a teacher, programmer, and member of technical staff at Anthropic. Welcome to our exploration of generative AI. In this video, we'll dive into what generative AI actually is, how it works under the hood, and the technological breakthroughs that made these systems possible. You might interact with generative AI daily without fully understanding what's happening behind the scenes. Let's change that.

**VI:** Xin chào, tôi là Drew Bent, giáo viên, lập trình viên và thành viên đội ngũ kỹ thuật tại Anthropic. Chào mừng bạn đến với hành trình khám phá AI tạo sinh. Trong video này, chúng ta sẽ đi sâu tìm hiểu AI tạo sinh thực chất là gì, cơ chế hoạt động bên dưới của nó ra sao, và những đột phá công nghệ nào đã giúp các hệ thống này trở thành hiện thực. Có thể bạn tương tác với AI tạo sinh hằng ngày nhưng chưa thực sự hiểu điều gì đang diễn ra phía sau hậu trường. Hãy cùng thay đổi điều đó.

> **EN:** Generative AI refers to artificial intelligence systems that can create new content rather than just analyzing existing data. For example, while traditional AI might classify emails as spam or not spam based on patterns, generative AI can write a completely new email for you. The first approach analyzes and categorizes. The second creates something new that didn't exist before. This represents a fundamental shift in AI capabilities. Large language models, or LLMs, like Anthropic's Claude models, are a prominent type of generative AI. They're called language models because they're trained to predict and generate human language, and large because they contain billions of parameters, mathematical values that determine how the model processes information, somewhat like synaptic connections in your brain.

**VI:** AI tạo sinh dùng để chỉ các hệ thống trí tuệ nhân tạo có khả năng tạo ra nội dung mới thay vì chỉ phân tích dữ liệu sẵn có. Ví dụ, trong khi AI truyền thống có thể phân loại email là thư rác hay không dựa trên các mẫu có sẵn, thì AI tạo sinh có thể viết cho bạn một email hoàn toàn mới. Cách tiếp cận đầu tiên là phân tích và phân loại. Cách tiếp cận thứ hai là tạo ra thứ mới mẻ chưa từng tồn tại trước đó. Đây là một bước chuyển căn bản trong năng lực của AI. Các mô hình ngôn ngữ lớn, gọi tắt là LLM, chẳng hạn như các mô hình Claude của Anthropic, là một dạng tiêu biểu của AI tạo sinh. Chúng được gọi là mô hình ngôn ngữ vì được huấn luyện để dự đoán và tạo ra ngôn ngữ của con người, và được gọi là "lớn" vì chúng chứa hàng tỷ tham số — tức các giá trị toán học quyết định cách mô hình xử lý thông tin, phần nào giống như các kết nối khớp thần kinh trong não bộ của bạn.

> **EN:** The path to today's generative AI wasn't sudden. It involved three crucial developments coming together at the right time. First, there were algorithmic and architectural breakthroughs that fundamentally changed how AI systems learn. While neural networks have been around conceptually for decades, the development of the transformer architecture in 2017 was a game changer. This architecture excels at processing sequences of text while maintaining relationships between words across long passages, which is critical for understanding language in context. Second, the explosion of digital data provided the essential raw material for training. Modern LLMs like Claude learn from diverse sources such as websites, code repositories, and other texts that represent human knowledge and communication. This vast tapestry of information helps models develop a broad and nuanced understanding of both language and concepts. And third, massive increases in computational power made it possible to train these complex models on all that data. Specialized hardware like GPUs, or graphics processing units, and TPUs, or tensor processing units, along with distributed computing networks, often called clusters, enabled processing that would have been impossible just a few years earlier.

**VI:** Con đường dẫn đến AI tạo sinh ngày nay không diễn ra đột ngột, mà là sự hội tụ đúng thời điểm của ba bước phát triển then chốt. Thứ nhất là những đột phá về thuật toán và kiến trúc đã làm thay đổi tận gốc cách các hệ thống AI học tập. Dù mạng nơ-ron đã tồn tại về mặt khái niệm hàng thập kỷ, sự ra đời của kiến trúc transformer vào năm 2017 thực sự là một bước ngoặt. Kiến trúc này đặc biệt xuất sắc trong việc xử lý các chuỗi văn bản mà vẫn duy trì được mối liên hệ giữa các từ xuyên suốt những đoạn văn dài — yếu tố tối quan trọng để hiểu ngôn ngữ trong ngữ cảnh. Thứ hai, sự bùng nổ của dữ liệu số đã cung cấp nguồn nguyên liệu thiết yếu cho việc huấn luyện. Các LLM hiện đại như Claude học hỏi từ nhiều nguồn đa dạng như trang web, các repository mã nguồn và nhiều văn bản khác đại diện cho tri thức và giao tiếp của nhân loại. Bức tranh thông tin rộng lớn này giúp các mô hình hình thành sự am hiểu sâu rộng và tinh tế về cả ngôn ngữ lẫn khái niệm. Và thứ ba, sự gia tăng vượt bậc về năng lực tính toán đã giúp việc huấn luyện những mô hình phức tạp này trên toàn bộ lượng dữ liệu đó trở nên khả thi. Phần cứng chuyên dụng như GPU (bộ xử lý đồ họa) và TPU (bộ xử lý tensor), cùng với các mạng lưới tính toán phân tán thường được gọi là cluster, đã mang lại khả năng xử lý mà chỉ vài năm trước đó là điều không tưởng.

> **EN:** The combination of these three factors led to an important discovery known as the scaling laws. These empirical findings showed that as models grew larger and trained on more data with more computing power, their performance improved in predictable ways. More surprisingly, researchers found that entirely new capabilities began to emerge as these models grew larger, abilities no one explicitly programmed, like reasoning through problems step by step, or adapting to new tasks with minimal instruction.

**VI:** Sự kết hợp của ba yếu tố này đã dẫn đến một phát hiện quan trọng được gọi là các định luật mở rộng quy mô (scaling laws). Những kết quả thực nghiệm này cho thấy khi mô hình lớn hơn và được huấn luyện trên nhiều dữ liệu hơn với năng lực tính toán cao hơn, hiệu năng của chúng được cải thiện theo những quy luật có thể dự đoán được. Đáng kinh ngạc hơn, các nhà nghiên cứu nhận thấy khi các mô hình đạt đến quy mô lớn hơn, những năng lực hoàn toàn mới bắt đầu xuất hiện — những khả năng không hề được lập trình tường minh, chẳng hạn như suy luận từng bước để giải quyết vấn đề, hoặc thích nghi với các tác vụ mới chỉ với hướng dẫn tối thiểu.

> **EN:** Let's peek under the hood at how these systems actually work. During initial training, also called pre-training, LLMs like Claude analyze patterns across billions of text examples. Imagine reading every website and piece of text you could find, not just to absorb information, but to understand the statistical relationships between words, phrases, and concepts. At this stage, the model essentially builds something like a complex map of language and knowledge. This pre-training process involves showing the model text and asking it to predict what comes next. Through many iterations, the model gradually refines its predictions, learning the patterns that make language coherent and meaningful. After pre-training, models undergo additional training called fine-tuning, where they learn to follow instructions, provide helpful responses, and importantly, avoid generating harmful content. This often involves human feedback to improve the model's performance, as well as reinforcement learning, which uses rewards and penalties to shape the model's behavior toward being more helpful, honest, and harmless in the case of Anthropic's models.

**VI:** Hãy cùng nhìn sâu vào bên trong để xem các hệ thống này thực sự hoạt động như thế nào. Trong giai đoạn huấn luyện ban đầu, còn gọi là pre-training (tiền huấn luyện), các LLM như Claude phân tích các quy luật trên hàng tỷ mẫu văn bản. Hãy tưởng tượng bạn đọc mọi trang web và đoạn văn bản có thể tìm thấy, không chỉ để tiếp thu thông tin mà còn để hiểu mối quan hệ thống kê giữa các từ, cụm từ và khái niệm. Ở giai đoạn này, về cơ bản mô hình xây dựng một thứ giống như bản đồ phức tạp về ngôn ngữ và tri thức. Quá trình pre-training diễn ra bằng cách đưa văn bản cho mô hình và yêu cầu nó dự đoán phần tiếp theo. Qua nhiều vòng lặp, mô hình dần tinh chỉnh các dự đoán của mình, học được những quy luật giúp ngôn ngữ trở nên mạch lạc và có nghĩa. Sau pre-training, các mô hình trải qua giai đoạn huấn luyện bổ sung gọi là fine-tuning (tinh chỉnh), nơi chúng học cách tuân theo hướng dẫn, đưa ra câu trả lời hữu ích và quan trọng là tránh tạo ra nội dung gây hại. Quá trình này thường sử dụng phản hồi từ con người để cải thiện hiệu suất của mô hình, kết hợp với học tăng cường (reinforcement learning) — phương pháp dùng phần thưởng và hình phạt để định hướng hành vi của mô hình trở nên hữu ích, trung thực và vô hại hơn, như cách Anthropic áp dụng cho các mô hình của mình.

> **EN:** Once models are trained, they are then deployed for you to interact with. When you interact with Claude or another LLM, you're providing a prompt, which is text that the model reads and then continues from based on patterns it learned during training. The model isn't retrieving pre-written answers from a database. Instead, it's generating new text that statistically follows from what you've written. There's also a practical limit to how much information an LLM can consider at once, known as the context window. Think of this as the AI's working memory. The context window includes your prompts, the AI responses, and any other information you've shared in your conversation. While AI companies continue to grow the context window to allow for longer context documents and conversations, these limits remind us that these systems don't have unlimited access to information and cannot use content beyond its current context window without specialized tools like web search.

**VI:** Sau khi được huấn luyện xong, các mô hình sẽ được triển khai để bạn tương tác. Khi bạn trò chuyện với Claude hoặc một LLM khác, bạn đang cung cấp một prompt — tức là đoạn văn bản mà mô hình đọc vào rồi viết tiếp dựa trên các quy luật đã học trong quá trình huấn luyện. Mô hình không truy xuất các câu trả lời viết sẵn từ cơ sở dữ liệu. Thay vào đó, nó tạo ra văn bản mới nối tiếp về mặt thống kê từ những gì bạn đã viết. Ngoài ra, lượng thông tin mà một LLM có thể xem xét cùng một lúc có một giới hạn thực tế, được gọi là context window (cửa sổ ngữ cảnh). Bạn có thể hình dung đây như bộ nhớ làm việc của AI. Context window bao gồm các prompt của bạn, câu trả lời của AI và bất kỳ thông tin nào khác bạn đã chia sẻ trong cuộc trò chuyện. Mặc dù các công ty AI liên tục mở rộng context window để xử lý các tài liệu và cuộc trò chuyện dài hơn, những giới hạn này nhắc nhở chúng ta rằng các hệ thống này không có quyền truy cập thông tin vô hạn và không thể sử dụng nội dung nằm ngoài context window hiện tại nếu không có các công cụ chuyên biệt như tìm kiếm web.

> **EN:** Bringing this together, the three characteristics that make modern generative AI so powerful include: first, its ability to process vast amounts of information during training, allowing it to learn complex and nuanced patterns in language and knowledge. Second, its in-context learning ability. LLMs can adapt to new tasks based on instructions or examples in your prompt without requiring additional training. And third, emergent capabilities that arise from scale. As these models grow larger, they develop abilities that weren't explicitly designed into them, sometimes surprising even their creators. In the next video, we'll explore what these systems can and can't do well, along with their most common or valuable applications.

**VI:** Tổng hợp lại, ba đặc điểm giúp AI tạo sinh hiện đại trở nên mạnh mẽ đến vậy bao gồm: thứ nhất, khả năng xử lý lượng thông tin khổng lồ trong quá trình huấn luyện, cho phép nó học được các quy luật phức tạp và tinh tế trong ngôn ngữ lẫn tri thức. Thứ hai, khả năng học trong ngữ cảnh (in-context learning): các LLM có thể thích nghi với tác vụ mới dựa trên hướng dẫn hoặc ví dụ ngay trong prompt của bạn mà không cần huấn luyện lại. Và thứ ba, các năng lực nổi trội phát sinh từ quy mô (emergent capabilities): khi các mô hình trở nên lớn hơn, chúng phát triển những khả năng không được thiết kế sẵn một cách tường minh, đôi khi khiến chính những người tạo ra chúng cũng phải bất ngờ. Trong video tiếp theo, chúng ta sẽ khám phá những gì các hệ thống này làm tốt và chưa tốt, cùng với các ứng dụng phổ biến hoặc giá trị nhất của chúng.
