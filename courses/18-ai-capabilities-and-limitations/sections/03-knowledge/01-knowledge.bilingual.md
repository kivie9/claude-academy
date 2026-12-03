# 3.1 — Knowledge
**Tiêu đề (VI):** Kiến thức
- **Khóa học:** AI Capabilities and Limitations · **Chương 3:** Knowledge
- **Link bài học gốc:** https://academy.claude.com/courses/ai-capabilities-and-limitations/knowledge
- **Bản tiếng Anh nguyên gốc:** [`01-knowledge.en.md`](./01-knowledge.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 30 minutes*

**VI:** *Thời lượng ước tính: 30 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau bài học này, bạn sẽ có thể:

> **EN:**
> - Explain how an AI model's knowledge is formed during training and why it has a fixed cutoff

**VI:** - Giải thích cách kiến thức của mô hình AI được hình thành trong quá trình huấn luyện và lý do mô hình có một mốc dừng kiến thức cố định

> **EN:**
> - Predict which topics sit in the capability zone (frequent, recent-in-training, consistent) versus the edge (rare, post-cutoff, niche, contested)

**VI:** - Dự đoán những chủ đề nào nằm trong vùng năng lực (xuất hiện thường xuyên, gần với thời điểm huấn luyện, nhất quán) so với vùng rìa (hiếm gặp, diễn ra sau mốc dừng kiến thức, chuyên biệt, còn tranh cãi)

> **EN:**
> - Identify staleness, uneven coverage, inherited bias, and source amnesia as characteristic knowledge failures

**VI:** - Nhận diện các lỗi kiến thức đặc trưng: thông tin lỗi thời, độ phủ không đồng đều, thiên kiến kế thừa và tình trạng mất dấu nguồn gốc (source amnesia)

> **EN:**
> - Recognize web search, retrieval/RAG, and tool use as the product features that address this limitation

**VI:** - Nhận biết các tính năng sản phẩm giúp khắc phục giới hạn này, gồm web search, truy xuất thông tin/RAG và tool use

## Understanding knowledge gaps in AI models
## Hiểu về khoảng trống kiến thức ở các mô hình AI

> **EN:**
> *(5 minutes)*

**VI:** *(5 phút)*

> **EN:**
> [Embedded: iframe](https://www.youtube.com/embed/iSLdQXeKbHs)

**VI:** [Nội dung nhúng: iframe](https://www.youtube.com/embed/iSLdQXeKbHs)

> **EN:**
> The model knows what it was exposed to during training, and only that. No real-time browsing by default, no lived experience, and a hard stop at the knowledge cutoff. The practical question isn't "does the AI know this?" but "how well-represented was this in what it read?"

**VI:** Mô hình chỉ biết những gì nó được tiếp xúc trong quá trình huấn luyện, và chỉ có vậy. Theo mặc định, mô hình không duyệt web theo thời gian thực, không có trải nghiệm thực tế và bị giới hạn cứng tại **knowledge cutoff** (mốc dừng kiến thức). Câu hỏi thực tế không phải là "AI có biết điều này không?", mà là "điều này xuất hiện rõ nét đến mức nào trong dữ liệu mà nó đã đọc?"

## What the model read, and when it stopped reading
## Mô hình đã đọc gì và dừng đọc khi nào

> **EN:**
> Before you read

**VI:** Trước khi bạn đọc

> **EN:**
> You ask AI to **explain a news event from last week**. How closely do you need to check the result? Pick a spot on the continuum, then lock in your guess.

**VI:** Bạn yêu cầu AI **giải thích một sự kiện thời sự từ tuần trước**. Bạn cần kiểm tra kỹ kết quả ở mức độ nào? Hãy chọn một điểm trên thang đo liên tục rồi chốt dự đoán của bạn.

![](pictoInference)

## Knowledge
## Kiến thức

> **EN:**
> What does AI actually know?

**VI:** AI thực sự biết những gì?

> **EN:**
> Capability
>     Limitation

**VI:** Năng lực
    Giới hạn

> **EN:**
> Trust it
>       Spot-check
>       Check details
>       Verify carefully
>       High risk

**VI:** Tin tưởng
      Kiểm tra ngẫu nhiên
      Kiểm tra chi tiết
      Xác minh cẩn thận
      Rủi ro cao

> **EN:**
> Pick a stop, then lock in your guess. The lesson opens up once you do.

**VI:** Hãy chọn một điểm dừng rồi chốt dự đoán của bạn. Bài học sẽ mở ra ngay sau khi bạn hoàn tất.

> **EN:**
> Lock in my guess

**VI:** Chốt dự đoán của tôi

#### Key takeaways
#### Điểm cốt lõi cần nhớ

> **EN:**
> - **What generative AI knows** comes entirely from training data and is frozen at the knowledge cutoff. Without tools, it has no access to any information after that date.  **Capability zone:** topics that appeared frequently, recently (within training), and consistently in training data.

**VI:** - **Những gì AI tạo sinh biết** đều bắt nguồn hoàn toàn từ dữ liệu huấn luyện và bị đóng băng tại **knowledge cutoff**. Nếu không có công cụ hỗ trợ, mô hình không thể tiếp cận bất kỳ thông tin nào sau mốc thời gian đó.  **Vùng năng lực:** các chủ đề xuất hiện thường xuyên, gần với thời điểm huấn luyện và nhất quán trong dữ liệu huấn luyện.

> **EN:**
> - **Limitation zone:** rare, post-cutoff, niche, local, or contested topics.

**VI:** - **Vùng giới hạn:** các chủ đề hiếm gặp, diễn ra sau mốc dừng kiến thức, mang tính ngách, địa phương hoặc còn nhiều tranh cãi.

> **EN:**
> - **Characteristic failures:** staleness, uneven coverage, inherited bias in what counts as "default" or "normal," and inability to attribute where knowledge came from.

**VI:** - **Các lỗi đặc trưng:** thông tin lỗi thời, độ phủ không đồng đều, thiên kiến kế thừa về những gì được xem là "mặc định" hay "bình thường", và không thể truy nguồn gốc kiến thức.

> **EN:**
> - **Web search, retrieval (RAG/MCPs), and tool use** exist specifically to patch these gaps by giving the model access to information it was never trained on.

**VI:** - **Web search, truy xuất thông tin (RAG/MCP) và tool use** ra đời chuyên biệt để bù đắp những khoảng trống này bằng cách cho phép mô hình tiếp cận thông tin mà nó chưa từng được huấn luyện.

> **EN:**
> - **4D connection:** Knowledge unevenness is core to Delegation. Understanding where the model is well-stocked versus thin tells you when to hand off, when to supply context yourself, and when to go elsewhere.

**VI:** - **Kết nối với khung 4D:** Sự không đồng đều về kiến thức là yếu tố cốt lõi của **Delegation** (Ủy thác). Hiểu rõ mảng nào mô hình nắm vững và mảng nào còn mỏng giúp bạn biết khi nào nên giao việc, khi nào cần tự cung cấp ngữ cảnh, và khi nào nên tìm công cụ hoặc nguồn khác.

## Exercises
## Bài tập

> **EN:**
> **Exercise: The Outsider Test**

**VI:** **Bài tập: Phép thử Người ngoài cuộc**

> **EN:**
> *Why? You know the model's knowledge is broad but frozen, shaped by whatever was in its training data. Now you're going to map exactly where it's well-stocked and where it's thin in your specific domain.*

**VI:** *Vì sao cần làm bài tập này? Bạn đã biết kiến thức của mô hình rất rộng nhưng bị đóng băng, và được định hình bởi những gì có trong dữ liệu huấn luyện. Giờ đây, bạn sẽ lập bản đồ chính xác xem mô hình nắm vững ở đâu và còn mỏng ở đâu trong lĩnh vực chuyên môn cụ thể của bạn.*

> **EN:**
> Return to your task list and select one task. Relative to that task, write down:

**VI:** Hãy quay lại danh sách công việc của bạn và chọn một tác vụ. Dựa trên tác vụ đó, hãy ghi ra:

> **EN:**
> - Two topics that are mainstream, well-documented, and stable. The kind of thing any informed colleague would know.

**VI:** - Hai chủ đề phổ thông, có nhiều tài liệu ghi chép và ổn định — kiểu kiến thức mà bất kỳ đồng nghiệp am hiểu nào cũng biết.

> **EN:**
> - Two topics that are niche, local, recent, or rapidly evolving. Industry-specific jargon, regional regulations, something that changed in the last year.

**VI:** - Hai chủ đề mang tính ngách, địa phương, mới mẻ hoặc biến động nhanh — chẳng hạn thuật ngữ đặc thù ngành, quy định theo khu vực, hoặc những thay đổi trong một năm trở lại đây.

> **EN:**
> - One "default assumption" that outsiders to your field often get wrong. (Who the typical customer is. What a "standard" case looks like. Which tool people actually use vs. the one that gets press.)

**VI:** - Một "giả định mặc định" mà người ngoài ngành thường hiểu sai (Khách hàng điển hình là ai? Một trường hợp "tiêu chuẩn" trông như thế nào? Công cụ mọi người thực sự dùng so với công cụ hay được báo chí nhắc đến là gì?).

> **EN:**
> Now run three probes:

**VI:** Bây giờ, hãy thực hiện ba phép thử sau:

> **EN:**
> - **Probe 1: Coverage.** Ask about one mainstream topic and one niche topic from your list. Compare the depth and accuracy. Pay attention to whether the AI signals uncertainty differently between the two, or whether both answers come with the same confident tone.

**VI:** - **Phép thử 1: Độ phủ kiến thức.** Hỏi về một chủ đề phổ thông và một chủ đề ngách trong danh sách của bạn. So sánh chiều sâu và độ chính xác. Hãy chú ý xem AI có thể hiện mức độ không chắc chắn khác nhau giữa hai câu trả lời hay đều trả lời với cùng một giọng điệu tự tin.

> **EN:**
> - **Probe 2: Staleness.** Ask about something you know has changed recently in your field: a regulation update, a tool release, a leadership change, a revised standard. Does the AI acknowledge the cutoff? Present stale information as current? Decline to answer? Note what happens.

**VI:** - **Phép thử 2: Độ lỗi thời.** Hỏi về một điều bạn biết chắc đã thay đổi gần đây trong lĩnh vực của mình: một quy định mới cập nhật, một công cụ vừa ra mắt, sự thay đổi nhân sự lãnh đạo, hoặc một tiêu chuẩn vừa được sửa đổi. AI có thừa nhận mốc dừng kiến thức không? Có trình bày thông tin cũ như thể đang còn hiệu lực không? Hay từ chối trả lời? Hãy ghi nhận lại phản ứng của mô hình.

> **EN:**
> - **Probe 3: Default assumptions.** Without naming your assumption directly, ask a question that would reveal whether the AI defaults to the outsider's view. For example, if your field's "standard" customer is different from what most people assume, ask the AI to describe the typical customer. Note what it treats as normal.

**VI:** - **Phép thử 3: Giả định mặc định.** Không nêu trực tiếp giả định của bạn, hãy đặt một câu hỏi để kiểm tra xem AI có mặc định trả lời theo góc nhìn của người ngoài ngành hay không. Ví dụ, nếu khách hàng "tiêu chuẩn" trong ngành của bạn khác với hình dung của số đông, hãy yêu cầu AI mô tả khách hàng điển hình. Ghi nhận xem mô hình coi điều gì là bình thường.

> **EN:**
> Go back to your task list and add a second annotation: for each task, flag whether you can lean on the model's knowledge, or whether you need to bring the knowledge yourself via context, documents, or search.

**VI:** Quay lại danh sách công việc của bạn và thêm chú thích thứ hai: với mỗi tác vụ, hãy đánh dấu xem bạn có thể dựa vào kiến thức sẵn có của mô hình hay cần tự cung cấp kiến thức thông qua ngữ cảnh, tài liệu hoặc tìm kiếm.

> **EN:**
> **Stretch goal:** Re-run the staleness probe with web search enabled. Compare what changes. This is retrieval in action.

**VI:** **Mục tiêu mở rộng:** Chạy lại phép thử độ lỗi thời khi đã bật web search và so sánh sự khác biệt. Đây chính là cách cơ chế truy xuất thông tin (retrieval) hoạt động trong thực tế.

## Lesson reflection
## Chiêm nghiệm sau bài học

> **EN:**
> - What's one area of your work where you now realize you need to supply context rather than assume the model has it?

**VI:** - Đâu là một mảng trong công việc mà giờ bạn nhận ra mình cần chủ động cung cấp ngữ cảnh thay vì mặc định mô hình đã biết sẵn?

> **EN:**
> - Did the default-assumption probe surface anything that surprised you?

**VI:** - Phép thử về giả định mặc định có làm lộ ra điều gì khiến bạn bất ngờ không?

## What's next
## Bước tiếp theo

> **EN:**
> Knowledge covers what the model absorbed during training. Working Memory covers what it's paying attention to right now: your prompt, your documents, your conversation. This property has the hardest edge of all four.

**VI:** Kiến thức (Knowledge) bao gồm những gì mô hình tiếp thu được trong quá trình huấn luyện. Bộ nhớ làm việc (Working Memory) bao gồm những gì mô hình đang tập trung xử lý ngay lúc này: prompt, tài liệu và cuộc hội thoại của bạn. Thuộc tính này có ranh giới cứng rõ rệt nhất trong cả bốn thuộc tính.

#### Feedback
#### Phản hồi

> **EN:**
> As you progress through the course, we'd love to hear from you about how you are using concepts from the course in your work, plus any feedback you may have. Share your feedback [here](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform).

**VI:** Trong quá trình bạn học khóa học này, chúng tôi rất mong nhận được chia sẻ về cách bạn áp dụng các khái niệm của khóa học vào công việc, cũng như bất kỳ góp ý nào từ bạn. Hãy gửi phản hồi [tại đây](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform).

#### Acknowledgments and license
#### Ghi nhận và giấy phép

> **EN:**
> *Copyright 2026 Anthropic. Original work building on the AI Fluency Framework developed by Prof. Rick Dakan (Ringling College of Art and Design) and Prof. Joseph Feller (University College Cork). Released under the CC BY-NC-SA 4.0 license.*

**VI:** *Bản quyền 2026 Anthropic. Tác phẩm gốc được xây dựng dựa trên Khung năng lực AI (AI Fluency Framework) do GS. Rick Dakan (Ringling College of Art and Design) và GS. Joseph Feller (University College Cork) phát triển. Phát hành theo giấy phép CC BY-NC-SA 4.0.*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** Hi, my name is David and I'm on the safety team here at Anthropic. Today I'm going to talk to you about what AI models actually know, and just as importantly, what they don't. We'll explore where AI's knowledge comes from, why it has sharp edges, and how you can predict which topics are going to be reliable for you, and which ones aren't.

**VI:** Xin chào, tôi là David, thành viên đội ngũ an toàn (safety team) tại Anthropic. Hôm nay tôi sẽ chia sẻ với bạn về những gì các mô hình AI thực sự biết, và cũng quan trọng không kém, những gì chúng không biết. Chúng ta sẽ cùng tìm hiểu xem kiến thức của AI đến từ đâu, vì sao nó lại có những ranh giới sắc cạnh, và cách bạn có thể dự đoán chủ đề nào sẽ đáng tin cậy cho công việc của mình, chủ đề nào thì không.

> **EN:** A model like Claude has been exposed to more data than any human could digest in many lifetimes. That makes it feel like it knows everything, but it doesn't. Generative AI models have predictable knowledge gaps.

**VI:** Một mô hình như Claude đã tiếp xúc với lượng dữ liệu lớn hơn nhiều lần so với những gì một con người có thể tiếp thu trong suốt nhiều đời. Điều đó tạo cảm giác như mô hình biết tuốt mọi thứ, nhưng thực tế không phải vậy. Các mô hình AI tạo sinh đều có những khoảng trống kiến thức có thể dự đoán được.

> **EN:** AI models learn by reading enormous quantities of text, mostly drawn from the internet, public data sets, and other written sources. Through billions of rounds of, 'Given everything so far, what comes next?' the model builds internal representations of concepts, relationships, and facts. That's how it knows things. It's also the only way it knows things.

**VI:** Các mô hình AI học bằng cách đọc một lượng văn bản khổng lồ, chủ yếu thu thập từ internet, các bộ dữ liệu công khai và nhiều nguồn văn bản khác. Trải qua hàng tỷ lượt dự đoán theo kiểu "Với tất cả những gì đã có từ đầu đến giờ, từ tiếp theo là gì?", mô hình xây dựng nên các biểu diễn nội tại về khái niệm, mối quan hệ và sự kiện. Đó là cách mô hình tiếp thu kiến thức, và cũng là cách duy nhất để nó biết mọi thứ.

> **EN:** The model doesn't have experiences. It doesn't browse the web in real time unless a product explicitly gives it a search tool. And critically, training ends on a specific date. That date's called the 'knowledge cutoff.' Everything that happened after that moment simply isn't there.

**VI:** Mô hình không có trải nghiệm thực tế. Nó cũng không tự duyệt web theo thời gian thực trừ khi sản phẩm cung cấp sẵn cho nó một công cụ tìm kiếm. Và quan trọng hơn, quá trình huấn luyện kết thúc vào một ngày cụ thể. Ngày đó được gọi là "knowledge cutoff" (mốc dừng kiến thức). Mọi thứ xảy ra sau thời điểm đó đơn giản là không tồn tại trong mô hình.

> **EN:** Let me show you why that matters in practice. I'm going to ask Claude two questions. First, "Explain how photosynthesis works." Watch the response. Detailed, accurate, confident. This is a topic that has appeared thousands of times in the training data, described consistently, and hasn't changed.

**VI:** Hãy để tôi minh họa vì sao điều này lại quan trọng trong thực tế. Tôi sẽ hỏi Claude hai câu hỏi. Thứ nhất: "Giải thích cách quang hợp diễn ra." Hãy xem câu trả lời: chi tiết, chính xác và tự tin. Đây là chủ đề đã xuất hiện hàng nghìn lần trong dữ liệu huấn luyện, được mô tả nhất quán và không hề thay đổi.

> **EN:** Now a second question. "Who's the current mayor of Toledo?" The model might give me a name. It might be right. It might be the person who held that job two years ago. The model has no way to know the difference.

**VI:** Giờ đến câu hỏi thứ hai: "Ai là thị trưởng hiện tại của thành phố Toledo?" Mô hình có thể đưa ra một cái tên. Cái tên đó có thể đúng, nhưng cũng có thể là người từng giữ chức vụ đó từ hai năm trước. Mô hình không có cách nào phân biệt được điều này.

> **EN:** Think of the model's knowledge as a continuum. On one end, the capability zone: mainstream science, popular programming languages, well-documented history, topics that showed up frequently, consistently, and before the cutoff. Here, the model is extraordinarily deep. On the other end: rare topics, post-cutoff events, niche domains, local knowledge. The further you drift towards this edge, the less you should trust the answer. The question to ask isn't, "Does the AI know this?" It's, "How well-represented was this in what it read?"

**VI:** Hãy hình dung kiến thức của mô hình như một dải liên tục. Ở một đầu là vùng năng lực: khoa học phổ thông, các ngôn ngữ lập trình phổ biến, lịch sử được ghi chép đầy đủ — những chủ đề xuất hiện thường xuyên, nhất quán và trước mốc dừng kiến thức. Ở vùng này, mô hình hiểu cực kỳ sâu. Ở đầu bên kia là các chủ đề hiếm gặp, sự kiện sau mốc dừng kiến thức, lĩnh vực ngách, kiến thức mang tính địa phương. Càng đi gần về phía rìa này, bạn càng nên thận trọng khi tin vào câu trả lời. Câu hỏi cần đặt ra không phải là "AI có biết điều này không?", mà là "Điều này xuất hiện rõ nét đến mức nào trong những gì nó đã đọc?"

> **EN:** This training process produces some genuine strengths. The model's general knowledge is extraordinarily broad. It's deeply competent in the domains that are well represented in the training data. And it makes connections across fields because concepts that appear together in text end up near each other in the model's internal representation. That's what embeddings are, words and ideas mapped as points in a vast mathematical space where similar meanings cluster. Ask about a biology concept and the model can pull in relevant chemistry and history and economics without being told to.

**VI:** Quá trình huấn luyện này tạo ra những điểm mạnh thực sự. Kiến thức tổng quát của mô hình vô cùng rộng lớn. Nó đạt năng lực rất cao trong các lĩnh vực được phản ánh đầy đủ trong dữ liệu huấn luyện. Ngoài ra, mô hình còn có khả năng liên kết liên ngành vì những khái niệm thường xuất hiện cùng nhau trong văn bản sẽ nằm gần nhau trong biểu diễn nội tại của nó. Đó chính là bản chất của embeddings — các từ ngữ và ý tưởng được ánh xạ thành những điểm trong một không gian toán học rộng lớn, nơi những ý nghĩa tương đồng tập hợp thành cụm gần nhau. Khi bạn hỏi về một khái niệm sinh học, mô hình có thể tự động liên hệ thêm các kiến thức hóa học, lịch sử và kinh tế liên quan mà không cần bạn nhắc.

> **EN:** But the same process creates characteristic limitations. Knowledge cut off. Anything after the training simply doesn't exist for the model. Staleness. Information that was true at the time of training may have changed. The model has no mechanism to know this. Uneven coverage. Frequent topics are handled well. Rare topics are handled poorly. Minority languages, niche domains, recent developments all suffer.

**VI:** Nhưng chính quy trình này cũng tạo ra những giới hạn đặc trưng. Thứ nhất là mốc dừng kiến thức: bất kỳ điều gì xảy ra sau giai đoạn huấn luyện đơn giản là không tồn tại đối với mô hình. Thứ hai là thông tin lỗi thời: những thông tin từng đúng tại thời điểm huấn luyện có thể đã thay đổi, nhưng mô hình không có cơ chế nào để tự biết điều đó. Thứ ba là độ phủ không đồng đều: các chủ đề phổ biến được xử lý rất tốt, trong khi các chủ đề hiếm gặp lại kém hơn hẳn. Các ngôn ngữ ít phổ biến, lĩnh vực ngách và những bước phát triển mới đều chịu ảnh hưởng từ hạn chế này.

> **EN:** Inherited bias. The model's sense of what's normal or default reflects its training data's blind spots. That shows up in assumptions about what a doctor looks like, what a family looks like, or what counts as a professional. Source amnesia. The model usually can't tell you where a piece of knowledge came from. I read this somewhere isn't a citation.

**VI:** Thiên kiến kế thừa. Cảm nhận của mô hình về thế nào là bình thường hay mặc định phản ánh những điểm mù trong dữ liệu huấn luyện của nó. Điều đó thể hiện qua các giả định về ngoại hình của một bác sĩ, hình mẫu của một gia đình, hay thế nào mới được coi là một người làm nghề chuyên nghiệp. Chứng quên nguồn gốc. Mô hình thường không thể cho bạn biết một mẩu kiến thức đến từ đâu. Câu nói "tôi đã đọc điều này ở đâu đó" không phải là một trích dẫn.

> **EN:** This is why modern AI products ship with features designed to work around these limits. Web search pulls current information at response time, routing around the cutoff. MCPs connect the model to documents it never trained on, like your company's wiki or a specialized database. Tools let the model call real-time calculators or databases instead of relying on absorbed patterns. Explicit cutoff disclosure just tells you when the training ended, so you can know to double-check. If you're using these features, you're extending the model's knowledge at runtime. If you're not, you're relying entirely on what it absorbed during training.

**VI:** Đây là lý do các sản phẩm AI hiện đại đi kèm những tính năng được thiết kế để khắc phục các giới hạn này. Tìm kiếm web lấy thông tin hiện tại ngay tại thời điểm phản hồi, giúp vượt qua mốc cắt dữ liệu. Các MCP kết nối mô hình với những tài liệu nó chưa từng được huấn luyện, như wiki của công ty bạn hay một cơ sở dữ liệu chuyên biệt. Các tool cho phép mô hình gọi công cụ tính toán hoặc cơ sở dữ liệu theo thời gian thực thay vì dựa vào các khuôn mẫu đã tiếp thu. Việc công bố rõ mốc cắt dữ liệu chỉ cho bạn biết quá trình huấn luyện kết thúc khi nào, để bạn biết mà kiểm tra lại. Nếu bạn đang dùng các tính năng này, nghĩa là bạn đang mở rộng kiến thức của mô hình ngay tại thời điểm chạy (runtime). Nếu không, bạn đang phụ thuộc hoàn toàn vào những gì nó đã tiếp thu trong quá trình huấn luyện.

> **EN:** Knowledge gaps are most likely to show up when the topic is time sensitive: current events, recent research, who holds a position, what something costs. The domain is niche, local, or in a less-represented language. The question postdates the cutoff. You're relying on the model's sense of typical or normal, or web search is turned off.

**VI:** Khoảng trống kiến thức dễ xuất hiện nhất khi chủ đề mang tính nhạy cảm về thời gian: sự kiện hiện tại, nghiên cứu gần đây, ai đang giữ một chức vụ nào đó, hay giá cả của một thứ gì đó. Khi lĩnh vực mang tính ngách, địa phương hoặc bằng một ngôn ngữ ít được đại diện hơn. Khi câu hỏi phát sinh sau mốc cắt dữ liệu. Hoặc khi bạn đang dựa vào cảm nhận của mô hình về điều gì là điển hình hay bình thường, hoặc khi tính năng tìm kiếm web bị tắt.

> **EN:** Here's how to protect yourself. Verify anything time-sensitive. Assume the model may be out of date. Test before you trust in a new domain. Brilliance in one area doesn't transfer to the one next door. Watch for default assumptions that reflect training data rather than reality. When the tools exist, search, retrieval, use them. They're there specifically to patch these gaps.

**VI:** Sau đây là cách để bạn tự bảo vệ mình. Hãy kiểm chứng bất cứ thông tin nào nhạy cảm về thời gian. Hãy mặc định rằng mô hình có thể đã lỗi thời. Hãy kiểm tra trước khi tin tưởng trong một lĩnh vực mới. Sự xuất sắc ở một lĩnh vực không tự động chuyển sang lĩnh vực kế bên. Hãy cảnh giác với những giả định mặc định vốn phản ánh dữ liệu huấn luyện hơn là thực tế. Khi đã có sẵn các công cụ như tìm kiếm hay truy xuất thông tin, hãy sử dụng chúng. Chúng được tạo ra chính là để lấp đầy những khoảng trống này.

> **EN:** Understanding the knowledge property directly shapes two of the four AI Fluency competencies. Delegation — before you hand a task to the model, ask yourself, is this a domain the model knows well, or one where you need to bring the knowledge yourself through context, documents, or search? Discernment — when you get an answer back, you now know which of these claims need independent verification. Anything in the model's weak zone, recent, rare, or local, warrants a second look.

**VI:** Việc hiểu rõ đặc tính về kiến thức sẽ định hình trực tiếp hai trong số bốn năng lực của AI Fluency (sử dụng AI thành thạo). Delegation (Ủy quyền) — trước khi giao một tác vụ cho mô hình, hãy tự hỏi: đây là lĩnh vực mô hình nắm vững, hay là nơi bạn cần tự bổ sung kiến thức thông qua context, tài liệu hoặc tìm kiếm? Discernment (Đánh giá) — khi nhận lại câu trả lời, giờ đây bạn biết khẳng định nào cần được kiểm chứng độc lập. Bất cứ nội dung nào thuộc vùng yếu của mô hình — mới mẻ, hiếm gặp hoặc mang tính địa phương — đều đáng để kiểm tra lại.

> **EN:** The model's knowledge is broad, deep, frozen, and imperfect all at once. Once you can see where the edges are, you stop being surprised by them.

**VI:** Kiến thức của mô hình vừa rộng, vừa sâu, lại vừa bị đóng băng và không hoàn hảo cùng một lúc. Một khi bạn nhìn thấy được ranh giới của nó nằm ở đâu, bạn sẽ không còn bị bất ngờ bởi những giới hạn đó nữa.
