# 1.2 — What We Mean by AI
**Tiêu đề (VI):** Chúng ta hiểu thế nào về AI
- **Khóa học:** AI Capabilities and Limitations · **Chương 1:** Getting started
- **Link bài học gốc:** https://academy.claude.com/courses/ai-capabilities-and-limitations/what-we-mean-by-ai
- **Bản tiếng Anh nguyên gốc:** [`02-what-we-mean-by-ai.en.md`](./02-what-we-mean-by-ai.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 20 minutes*

**VI:** *Thời lượng ước tính: 20 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau bài học này, bạn sẽ có thể:

> **EN:**
> - Distinguish generative AI from the classification and prediction AI you already encounter daily

**VI:** - Phân biệt AI tạo sinh (generative AI) với các hệ thống AI phân loại và dự đoán mà bạn vốn đã tiếp xúc hằng ngày

> **EN:**
> - Understand that generative AI's properties exist on a continuum from capability to limitation

**VI:** - Hiểu rằng các đặc tính của AI tạo sinh tồn tại trên một dải phổ liên tục từ năng lực đến giới hạn

> **EN:**
> - Preview the four core properties you'll explore in depth: Next Token Prediction, knowledge, working memory, and steerability

**VI:** - Điểm qua bốn đặc tính cốt lõi mà bạn sẽ khám phá chuyên sâu: Dự đoán token tiếp theo (Next Token Prediction), kiến thức (knowledge), bộ nhớ làm việc (working memory) và khả năng điều hướng (steerability)

## What we mean by generative AI
## Chúng ta hiểu thế nào về AI tạo sinh

> **EN:**
> *(4 minutes)*

**VI:** *(4 phút)*

> **EN:**
> [Embedded: iframe](https://www.youtube.com/embed/AiiiyYiEJa4)

**VI:** [Embedded: iframe](https://www.youtube.com/embed/AiiiyYiEJa4)

> **EN:**
> Most AI in the world (spam filters, recommendations, fraud detection) isn't generative. This course is about the kind that is: transformer-based text models that produce new content one token at a time.

**VI:** Phần lớn AI trên thế giới (bộ lọc thư rác, hệ thống gợi ý, phát hiện gian lận) không phải là AI tạo sinh. Khóa học này tập trung vào loại AI tạo sinh: các mô hình văn bản dựa trên kiến trúc transformer, tạo ra nội dung mới từng token một.

## Building a mental model of the machine
## Xây dựng mô hình tư duy về cỗ máy AI

> **EN:**
> AI Capabilities & Limitations Framework

**VI:** Khung Năng lực & Giới hạn của AI

> **EN:**
> Four properties that shape what AI can and can't do for you. Each sits on a spectrum — the further right, the more you should verify and compensate.

**VI:** Bốn đặc tính định hình những gì AI có thể và không thể làm cho bạn. Mỗi đặc tính nằm trên một dải phổ — càng tiến về bên phải, bạn càng cần kiểm chứng và bù đắp nhiều hơn.

> **EN:**
> Capability

**VI:** Năng lực

> **EN:**
> Limitation

**VI:** Giới hạn

![](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2F6rh0oaxpxl8bv3641a1ejj76o%2Fpublic%2F1774568560%2FpictoInference.1774568559957.png)

> **EN:**
> Next Token Prediction

**VI:** Dự đoán token tiếp theo (Next Token Prediction)

> **EN:**
> Where do AI answers come from?

**VI:** Câu trả lời của AI đến từ đâu?

> **EN:**
> Well-worn paths: summarize, reformat, explain common conceptsNovel territory, sparse patterns, "true vs. sounds true"

**VI:** Những lối mòn quen thuộc: tóm tắt, định dạng lại, giải thích các khái niệm phổ biến | Lĩnh vực mới mẻ, ít mẫu dữ liệu, "đúng sự thật so với nghe có vẻ đúng"

![](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2F6rh0oaxpxl8bv3641a1ejj76o%2Fpublic%2F1774568560%2FpictoGlobe.1774568560630.png)

> **EN:**
> Knowledge

**VI:** Kiến thức (Knowledge)

> **EN:**
> What does AI actually know?

**VI:** AI thực sự biết những gì?

> **EN:**
> Frequent, recent-in-training, consistent: mainstream topics, popular languagesRare, post-cutoff, niche, local, or contested topics

**VI:** Xuất hiện thường xuyên, mới trong dữ liệu huấn luyện, nhất quán: chủ đề phổ thông, ngôn ngữ phổ biến | Chủ đề hiếm gặp, sau mốc thời gian huấn luyện (post-cutoff), ngách, mang tính địa phương hoặc còn gây tranh cãi

![](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2F6rh0oaxpxl8bv3641a1ejj76o%2Fpublic%2F1774568561%2FpictoChip.1774568561218.png)

> **EN:**
> Working Memory

**VI:** Bộ nhớ làm việc (Working Memory)

> **EN:**
> What is the AI paying attention to right now?

**VI:** AI đang chú ý đến điều gì ngay lúc này?

> **EN:**
> Material fits comfortably, session is current, you supply relevant contextVery long docs/conversations, expecting cross-session continuity (the cliff)

**VI:** Tài liệu nằm gọn trong giới hạn, cùng một phiên làm việc hiện tại, bạn cung cấp ngữ cảnh liên quan | Tài liệu/hội thoại quá dài, kỳ vọng tính liên tục xuyên suốt nhiều phiên (ngưỡng đứt gãy)

![](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2F6rh0oaxpxl8bv3641a1ejj76o%2Fpublic%2F1774568561%2FpictoKnobs.1774568561703.png)

> **EN:**
> Steerability

**VI:** Khả năng điều hướng (Steerability)

> **EN:**
> How much am I in control?

**VI:** Tôi kiểm soát được bao nhiêu?

> **EN:**
> Short, concrete, verifiable instructions ("respond as a table," "under 100 words")Long reasoning chains, abstract asks, native precision

**VI:** Chỉ dẫn ngắn gọn, cụ thể, dễ kiểm chứng ("trả lời dưới dạng bảng", "dưới 100 từ") | Chuỗi suy luận dài, yêu cầu trừu tượng, đòi hỏi độ chính xác tự thân

#### Key takeaways
#### Điểm chính cần nhớ

> **EN:**
> - **Generative AI produces new content** rather than classifying existing content.

**VI:** - **AI tạo sinh tạo ra nội dung mới** thay vì chỉ phân loại nội dung có sẵn.

> **EN:**
> - **AI isn't uniformly capable or uniformly unreliable.** It's strong and weak along four predictable axes: Next Token Prediction, Knowledge, Working Memory, and Steerability.

**VI:** - **AI không đồng đều về năng lực hay mức độ thiếu tin cậy.** Nó có điểm mạnh và điểm yếu dọc theo bốn trục có thể dự đoán trước: Dự đoán token tiếp theo, Kiến thức, Bộ nhớ làm việc và Khả năng điều hướng.

> **EN:**
> - **Each property is a continuum.** The same mechanism gives you both the capability and the limitation.

**VI:** - **Mỗi đặc tính là một dải phổ liên tục.** Chính cùng một cơ chế tạo nên cả năng lực lẫn giới hạn.

> **EN:**
> - **Calibrated trust** means locating your task on the continuum, not granting or withholding trust wholesale.

**VI:** - **Niềm tin được hiệu chỉnh (calibrated trust)** nghĩa là xác định vị trí tác vụ của bạn trên dải phổ, chứ không phải tin tưởng tuyệt đối hay nghi ngờ hoàn toàn.

## Exercises
## Bài tập

> **EN:**
> **Exercise: Generative or Not?**

**VI:** **Bài tập: Có phải AI tạo sinh không?**

> **EN:**
> *Why? You just learned that generative AI is fundamentally different from the AI that filters your spam and recommends your next video. Now you're going to use that distinction on your own experience.*

**VI:** *Tại sao cần làm bài này? Bạn vừa học rằng AI tạo sinh khác biệt về bản chất so với loại AI lọc thư rác hay gợi ý video tiếp theo. Bây giờ bạn sẽ áp dụng sự phân biệt đó vào chính trải nghiệm của mình.*

> **EN:**
> - **List five AI-powered features you've interacted with this week.** Cast a wide net: autocomplete, photo tagging, spam filtering, chatbot answers, translation, product recommendations, voice assistants.

**VI:** - **Liệt kê năm tính năng ứng dụng AI mà bạn đã tương tác trong tuần này.** Hãy nghĩ rộng ra: tự động hoàn thành văn bản, gắn thẻ ảnh, lọc thư rác, câu trả lời từ chatbot, dịch thuật, gợi ý sản phẩm, trợ lý giọng nói.

> **EN:**
> - **For each one, jot down your call:** is it producing new content, or is it sorting, ranking, and classifying existing content?

**VI:** - **Với mỗi tính năng, hãy ghi nhanh nhận định của bạn:** nó đang tạo ra nội dung mới, hay đang sắp xếp, xếp hạng và phân loại nội dung có sẵn?

> **EN:**
> - **Share your list with an AI and ask it to check your calls.** For any you got wrong (or weren't sure about), ask it to explain the distinction in one sentence. Then ask: "Which of these five is most likely to have a failure mode this course will help me understand?"

**VI:** - **Chia sẻ danh sách của bạn với một AI và nhờ nó kiểm tra nhận định của bạn.** Với bất kỳ mục nào bạn đoán sai (hoặc chưa chắc chắn), hãy yêu cầu AI giải thích sự khác biệt trong một câu. Sau đó hỏi thêm: "Trong năm tính năng này, tính năng nào dễ gặp kiểu lỗi (failure mode) mà khóa học này sẽ giúp tôi hiểu rõ nhất?"

> **EN:**
> - **Go back to your Lesson 1 task list.** For each task, tag it with the property question that feels most relevant right now:  Where do the answers come from? (Next Token Prediction)

**VI:** - **Quay lại danh sách tác vụ ở Bài 1 của bạn.** Với mỗi tác vụ, hãy gắn thẻ câu hỏi đặc tính mà bạn thấy liên quan nhất lúc này: Câu trả lời đến từ đâu? (Dự đoán token tiếp theo)

> **EN:**
> - What does it know? (Knowledge)

**VI:** - Nó biết những gì? (Kiến thức)

> **EN:**
> - What's it paying attention to? (Working Memory)

**VI:** - Nó đang chú ý đến điều gì? (Bộ nhớ làm việc)

> **EN:**
> - How much am I in control? (Steerability)

**VI:** - Tôi kiểm soát được bao nhiêu? (Khả năng điều hướng)

> **EN:**
> You're not expected to get these right. You're creating predictions you'll test over the next four lessons.

**VI:** Bạn không cần phải gắn thẻ đúng hết ngay lúc này. Bạn đang tạo ra các dự đoán để tự kiểm chứng qua bốn bài học tiếp theo.

## Lesson reflection
## Chiêm nghiệm sau bài học

> **EN:**
> - Did the generative/classification distinction with AI change how you think about any tool you use?

**VI:** - Việc phân biệt AI tạo sinh và AI phân loại có làm thay đổi cách bạn nhìn nhận bất kỳ công cụ nào mình đang dùng không?

> **EN:**
> - Look at how you tagged your task list. Did any task feel like it could belong under more than one property?

**VI:** - Hãy nhìn lại cách bạn gắn thẻ cho danh sách tác vụ. Có tác vụ nào khiến bạn cảm thấy nó có thể thuộc về nhiều hơn một đặc tính không?

## What's next
## Bước tiếp theo

> **EN:**
> Before we dig into the four properties, we'll spend one lesson on how an AI system ends up with a personality at all. Why it's polite, helpful, honest, why it sometimes agrees too easily, why it declines certain things. That shaping process leaves fingerprints on everything that follows.

**VI:** Trước khi đi sâu vào bốn đặc tính, chúng ta sẽ dành một bài học để tìm hiểu bằng cách nào một hệ thống AI lại có "tính cách" ngay từ đầu: tại sao nó lịch sự, hữu ích, trung thực, tại sao đôi khi nó đồng tình quá dễ dàng, và tại sao nó từ chối một số yêu cầu nhất định. Quá trình định hình đó để lại dấu ấn lên mọi hành vi tiếp theo của AI.

#### Feedback
#### Phản hồi

> **EN:**
> As you progress through the course, we'd love to hear from you about how you are using concepts from the course in your work, plus any feedback you may have. Share your feedback [here](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform).

**VI:** Trong quá trình bạn học khóa học này, chúng tôi rất mong nhận được chia sẻ về cách bạn áp dụng các khái niệm trong khóa học vào công việc, cũng như bất kỳ góp ý nào của bạn. Gửi phản hồi của bạn [tại đây](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform).

#### Acknowledgments and license
#### Lời cảm ơn và giấy phép

> **EN:**
> *Copyright 2026 Anthropic. Original work building on the AI Fluency Framework developed by Prof. Rick Dakan (Ringling College of Art and Design) and Prof. Joseph Feller (University College Cork). Released under the CC BY-NC-SA 4.0 license.*

**VI:** *Bản quyền 2026 Anthropic. Tác phẩm gốc được xây dựng dựa trên Khung Năng lực AI (AI Fluency Framework) do GS. Rick Dakan (Ringling College of Art and Design) và GS. Joseph Feller (University College Cork) phát triển. Phát hành theo giấy phép CC BY-NC-SA 4.0.*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** Before we go anywhere, let's be clear about what we mean by AI, because it's actually a broad term that means many different things. The recommendation engine picking your next video, the spam filter in your inbox, the fraud model flagging a suspicious charge on your card, the system routing your customer service call, all of that is AI. None of it, however, is generative. These systems sort, rank, classify, and predict. They're enormously useful, and they're running in the background of your life constantly. They're also not what this series is about.

**VI:** Trước khi đi vào chi tiết, hãy làm rõ khái niệm AI mà chúng ta đang nói đến, bởi đây thực chất là một thuật ngữ rất rộng, bao hàm nhiều thứ khác nhau. Công cụ gợi ý chọn video tiếp theo cho bạn, bộ lọc thư rác trong hộp thư đến, mô hình phát hiện gian lận cảnh báo một giao dịch đáng ngờ trên thẻ của bạn, hay hệ thống điều hướng cuộc gọi chăm sóc khách hàng — tất cả đều là AI. Tuy nhiên, không hệ thống nào trong số đó là AI tạo sinh. Chúng chỉ sắp xếp, xếp hạng, phân loại và dự đoán. Chúng cực kỳ hữu ích và luôn âm thầm vận hành trong cuộc sống hằng ngày của bạn. Nhưng chúng không phải là trọng tâm của loạt bài này.

> **EN:** What's changed recently is the rise of generative AI. These are systems that produce new content rather than categorizing existing content: text, images, code, audio, video. Generative AI is created through two stages. First, it's trained on massive amounts of data to learn patterns, that's pre-training. Then it's refined to be broadly safe, ethical, and helpful. That's fine tuning. You'll learn more about these in the next lesson.

**VI:** Điều thay đổi gần đây chính là sự trỗi dậy của AI tạo sinh (generative AI). Đây là những hệ thống tạo ra nội dung mới thay vì phân loại nội dung có sẵn: từ văn bản, hình ảnh, mã nguồn cho đến âm thanh và video. AI tạo sinh được xây dựng qua hai giai đoạn. Đầu tiên, mô hình được huấn luyện trên lượng dữ liệu khổng lồ để học các quy luật — đó là tiền huấn luyện (pre-training). Sau đó, mô hình được tinh chỉnh để trở nên an toàn, có đạo đức và hữu ích trên diện rộng — đó là tinh chỉnh (fine-tuning). Bạn sẽ tìm hiểu kỹ hơn về các giai đoạn này ở bài học tiếp theo.

> **EN:** Generative AI at its core is a prediction system. AI isn't uniformly capable or uniformly unreliable. It's strong and weak along specific, predictable axes. And most of the time, the strength and weakness come from the same underlying property of the machine. An AI can write compellingly because it's a prediction engine. It also hallucinates because it's a prediction engine. On one end, a capability zone. On the other, a limitation zone. The mechanism itself is always operating the same way. What varies is where your specific task lands on that line. The skill you're building in this series is learning to feel out where those edges are.

**VI:** Về cốt lõi, AI tạo sinh là một hệ thống dự đoán. AI không đồng đều về năng lực hay mức độ thiếu tin cậy. Nó mạnh và yếu dọc theo những trục cụ thể, có thể dự đoán trước. Và phần lớn thời gian, điểm mạnh lẫn điểm yếu đều bắt nguồn từ cùng một đặc tính nền tảng của cỗ máy. Một AI có thể viết lách đầy thuyết phục chính vì nó là một cỗ máy dự đoán. Nó cũng bịa đặt thông tin (hallucinate) chính vì nó là một cỗ máy dự đoán. Một đầu là vùng năng lực. Đầu kia là vùng giới hạn. Bản thân cơ chế luôn vận hành theo cùng một cách. Điều thay đổi là tác vụ cụ thể của bạn nằm ở đâu trên dải phổ đó. Kỹ năng bạn rèn luyện trong loạt bài này là học cách cảm nhận xem những ranh giới đó nằm ở đâu.

> **EN:** Let's do a quick overview of the four properties of generative AI you'll learn in this course. "Next token prediction." Where do the answers actually come from? Unless you've enabled or directed it to use an external source, the model isn't looking things up. It's writing what comes next based on the content it's been trained on, one fragment at a time.

**VI:** Hãy điểm nhanh qua bốn đặc tính của AI tạo sinh mà bạn sẽ học trong khóa học này. "Dự đoán token tiếp theo" (Next token prediction). Các câu trả lời thực sự đến từ đâu? Trừ khi bạn đã bật hoặc chỉ định cho mô hình sử dụng nguồn bên ngoài, mô hình không hề đi tra cứu thông tin. Nó chỉ đang viết ra phần tiếp theo dựa trên dữ liệu đã được huấn luyện, từng mảnh nhỏ một.

> **EN:** "Knowledge." What does the model actually know? Its knowledge is broad but uneven, frozen at a training cutoff, and shaped by whatever was in the data it learned from.

**VI:** "Kiến thức" (Knowledge). Mô hình thực sự biết những gì? Kiến thức của nó rất rộng nhưng không đồng đều, bị đóng băng tại mốc thời gian huấn luyện (training cutoff) và được định hình bởi mọi dữ liệu mà nó đã học.

> **EN:** "Working memory." What is the model paying attention to right now? Just like humans, models don't have unlimited memories. What's in the context window is what's available to the AI.

**VI:** "Bộ nhớ làm việc" (Working memory). Mô hình đang chú ý đến điều gì ngay lúc này? Cũng giống như con người, các mô hình không có trí nhớ vô hạn. Những gì nằm trong context window (cửa sổ ngữ cảnh) chính là những gì sẵn có cho AI sử dụng.

> **EN:** "Steerability." How much are you in control? These systems are remarkably directable. But there can be a gap between what you intended and what actually landed.

**VI:** "Khả năng điều hướng" (Steerability). Bạn kiểm soát được bao nhiêu? Các hệ thống này có khả năng tiếp nhận chỉ dẫn đáng kinh ngạc. Nhưng vẫn có thể tồn tại khoảng cách giữa điều bạn dự định và kết quả thực sự nhận được.

> **EN:** We'll deep dive into each of these properties and how knowing about them can empower you to make good decisions when using AI. The goal here isn't to make you distrust AI. It's also not to make you fully delegate all your tasks. It's calibrated trust, neither granting it nor withholding it wholesale.

**VI:** Chúng ta sẽ đi sâu vào từng đặc tính này và cách việc nắm rõ chúng giúp bạn đưa ra những quyết định sáng suốt khi sử dụng AI. Mục tiêu ở đây không phải là khiến bạn nghi ngờ AI. Cũng không phải là khiến bạn giao phó hoàn toàn mọi công việc cho nó. Mục tiêu là niềm tin được hiệu chỉnh — không tin tưởng mù quáng, cũng không bác bỏ hoàn toàn.

> **EN:** By the end of the course, you'll be able to ask, "Where does my task sit on the continuum for each property of generative AI?" "Is this well-trodden territory, or am I out near an edge?" "What are the stakes if I'm wrong?" With this model, the behavior of generative AI starts feeling predictable, and that puts you in control.

**VI:** Đến cuối khóa học, bạn sẽ có thể tự hỏi: "Tác vụ của mình nằm ở đâu trên dải phổ của từng đặc tính AI tạo sinh?", "Đây là vùng kiến thức quen thuộc, hay mình đang tiến sát ranh giới?", "Rủi ro là gì nếu kết quả bị sai?". Với mô hình tư duy này, hành vi của AI tạo sinh sẽ dần trở nên có thể dự đoán được, và điều đó đặt quyền kiểm soát vào tay bạn.
