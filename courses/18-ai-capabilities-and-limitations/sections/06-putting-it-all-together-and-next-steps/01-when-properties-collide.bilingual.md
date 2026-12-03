# 6.1 — When Properties Collide
**Tiêu đề (VI):** Khi các đặc tính va chạm
- **Khóa học:** AI Capabilities and Limitations · **Chương 6:** Putting it all together and next steps
- **Link bài học gốc:** https://academy.claude.com/courses/ai-capabilities-and-limitations/when-properties-collide
- **Bản tiếng Anh nguyên gốc:** [`01-when-properties-collide.en.md`](./01-when-properties-collide.en.md)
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
> - Recognize that most AI failures involve two or more properties interacting

**VI:** - Nhận ra rằng hầu hết các lỗi của AI đều bắt nguồn từ sự tương tác giữa hai hay nhiều đặc tính

> **EN:**
> - Diagnose common failure patterns (hallucinated citations, long-conversation drift, confidently wrong math, agreeable bad premises) by identifying which properties are at play

**VI:** - Chẩn đoán các dạng lỗi phổ biến (bịa đặt trích dẫn, trôi dạt ngữ cảnh trong hội thoại dài, tính toán sai nhưng rất tự tin, đồng tình với tiền đề sai) bằng cách xác định những đặc tính nào đang tác động

> **EN:**
> - Apply a targeted fix based on which property is the limiting factor

**VI:** - Áp dụng cách khắc phục có trọng tâm dựa trên đặc tính đang đóng vai trò là yếu tố giới hạn

## Diagnosing AI failures
## Chẩn đoán các lỗi của AI

> **EN:**
> *(3 minutes)*

**VI:** *(3 phút)*

> **EN:**
> [Embedded: iframe](https://www.youtube.com/embed/SPkg5WRfnEE)

**VI:** [Nhúng: iframe](https://www.youtube.com/embed/SPkg5WRfnEE)

> **EN:**
> The four properties don't operate in isolation. Most real failures are two of them intersecting. Once you can name which two, you know which fix to reach for.

**VI:** Bốn đặc tính không hoạt động tách rời nhau. Hầu hết các lỗi thực tế đều xảy ra khi hai đặc tính giao nhau. Một khi gọi tên được đúng hai đặc tính đó, bạn sẽ biết cần dùng cách khắc phục nào.

## Two properties meeting: diagnosing what went wrong
## Khi hai đặc tính gặp nhau: chẩn đoán nguyên nhân sai sót

# When Properties Collide
# Khi các đặc tính va chạm

> **EN:**
> Most real-world AI failures are two properties meeting at the same time.

**VI:** Hầu hết các lỗi AI trong thực tế là do hai đặc tính cùng tác động tại một thời điểm.

![](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2F6rh0oaxpxl8bv3641a1ejj76o%2Fpublic%2F1774568560%2FpictoInference.1774568559957.png)

> **EN:**
> Next Token Prediction

**VI:** Dự đoán token tiếp theo (Next Token Prediction)

> **EN:**
> Generates what sounds right

**VI:** Tạo ra nội dung nghe có vẻ hợp lý

![](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2F6rh0oaxpxl8bv3641a1ejj76o%2Fpublic%2F1774568560%2FpictoGlobe.1774568560630.png)

> **EN:**
> Knowledge

**VI:** Kiến thức (Knowledge)

> **EN:**
> Knows what it was trained on

**VI:** Biết những gì đã được huấn luyện

![](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2F6rh0oaxpxl8bv3641a1ejj76o%2Fpublic%2F1774568561%2FpictoChip.1774568561218.png)

> **EN:**
> Working Memory

**VI:** Bộ nhớ làm việc (Working Memory)

> **EN:**
> Attends to what's nearby

**VI:** Chú ý đến những thông tin ở gần

![](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2F6rh0oaxpxl8bv3641a1ejj76o%2Fpublic%2F1774568561%2FpictoKnobs.1774568561703.png)

> **EN:**
> Steerability

**VI:** Khả năng điều hướng (Steerability)

> **EN:**
> Follows the loudest instruction

**VI:** Tuân theo chỉ dẫn nổi bật nhất

> **EN:**
> Next Token Prediction
>         +
>         Knowledge

**VI:** Dự đoán token tiếp theo
        +
        Kiến thức

> **EN:**
> Hallucinated citations

**VI:** Bịa đặt trích dẫn

> **EN:**
> The model generates citation-shaped text — plausible titles, real-sounding journals — but there's a knowledge gap underneath. It can't tell the difference between what it knows and what it's fabricating.

**VI:** Mô hình tạo ra văn bản có hình thức giống trích dẫn — tiêu đề nghe thuyết phục, tên tạp chí tưởng như có thật — nhưng bên dưới lại tồn tại khoảng trống kiến thức. Mô hình không thể phân biệt giữa điều nó thực sự biết và điều nó đang tự tạo ra.

> **EN:**
> Fix →
>         Verify specifics independently, or use source grounding so the model retrieves real documents.

**VI:** Cách khắc phục →
        Kiểm chứng độc lập các thông tin chi tiết, hoặc sử dụng phương pháp gắn kết nguồn (source grounding) để mô hình truy xuất tài liệu thật.

#### Key takeaways
#### Điểm chính cần nhớ

> **EN:**
> - **Real-world failures are usually two properties interacting**, not one.

**VI:** - **Các lỗi thực tế thường do hai đặc tính tương tác với nhau**, chứ không phải chỉ một đặc tính.

> **EN:**
> - **Diagnostic pairs to recognize:**  Next Token Prediction + Knowledge (hallucinated specifics)

**VI:** - **Các cặp chẩn đoán cần nhận diện:** Dự đoán token tiếp theo + Kiến thức (bịa đặt thông tin chi tiết)

> **EN:**
> - Working Memory + Steerability (long-conversation drift)

**VI:** - Bộ nhớ làm việc + Khả năng điều hướng (trôi dạt ngữ cảnh trong hội thoại dài)

> **EN:**
> - **Naming the properties at play** points you straight to the fix: verify specifics, re-supply context, offload to code execution, or invite pushback.

**VI:** - **Việc gọi tên đúng các đặc tính đang tác động** sẽ chỉ thẳng cho bạn cách khắc phục: kiểm chứng thông tin chi tiết, cung cấp lại ngữ cảnh, chuyển phần xử lý sang chạy mã (code execution), hoặc chủ động đề nghị AI phản biện.

> **EN:**
> - **This diagnostic move is Discernment applied.** You evaluate better when you know what kind of wrong you're looking at.

**VI:** - **Bước chẩn đoán này chính là vận dụng năng lực Phán đoán (Discernment).** Bạn sẽ đánh giá tốt hơn khi biết chính xác mình đang đối mặt với kiểu sai sót nào.

## Exercises
## Bài tập

> **EN:**
> **Exercise: The Failure Diagnosis**

**VI:** **Bài tập: Chẩn đoán lỗi**

> **EN:**
> *Why? Most real-world AI failures aren't one property acting up. They're two properties meeting at the same time. Naming which two changes the fix entirely.*

**VI:** *Vì sao? Hầu hết các lỗi AI trong thực tế không phải do một đặc tính đơn lẻ trục trặc, mà là do hai đặc tính gặp nhau cùng lúc. Gọi tên đúng hai đặc tính đó sẽ thay đổi hoàn toàn cách bạn xử lý.*

> **EN:**
> Think back across your experience with AI (including what you've observed during this course). Identify two or three times an AI output genuinely disappointed or surprised you. For each one, describe it in a sentence or two: what you asked, what you got, what was disappointing or surprising.

**VI:** Hãy nhớ lại trải nghiệm làm việc với AI của bạn (bao gồm những gì bạn quan sát được trong khóa học này). Chọn ra hai hoặc ba lần kết quả từ AI thực sự khiến bạn thất vọng hoặc bất ngờ. Với mỗi trường hợp, hãy mô tả ngắn gọn trong một hoặc hai câu: bạn đã yêu cầu gì, nhận được gì, và điều gì khiến bạn thất vọng hoặc bất ngờ.

> **EN:**
> - **Walk through each event with the AI.** Describe what happened and ask: "Based on the four properties (Next Token Prediction, Knowledge, Working Memory, Steerability), which ones were likely at play here, and why?"

**VI:** - **Cùng AI phân tích từng tình huống.** Mô tả lại chuyện gì đã xảy ra và hỏi: "Dựa trên bốn đặc tính (Dự đoán token tiếp theo, Kiến thức, Bộ nhớ làm việc, Khả năng điều hướng), những đặc tính nào có khả năng đã tác động ở đây, và vì sao?"

> **EN:**
> - **Evaluate its diagnosis against what you now know.** Do you agree? If not, push back. (Remember the sycophancy fingerprint from Lesson 3: the AI may agree with your framing too readily. If you think it's wrong, say so.)

**VI:** - **Đánh giá chẩn đoán của AI dựa trên những gì bạn đã biết.** Bạn có đồng ý không? Nếu không, hãy phản biện lại. (Hãy nhớ dấu hiệu nịnh hót từ Bài 3: AI có thể đồng tình với góc nhìn của bạn quá dễ dàng. Nếu bạn thấy nó sai, hãy nói thẳng.)

> **EN:**
> - **For each diagnosis, ask:** "Given that diagnosis, what's the most targeted fix?" If you can, test the adjustment right now on a similar task.

**VI:** - **Với mỗi chẩn đoán, hãy hỏi:** "Với chẩn đoán đó, đâu là cách khắc phục trúng đích nhất?" Nếu có thể, hãy thử áp dụng ngay điều chỉnh này cho một tác vụ tương tự.

> **EN:**
> Now look at your Lesson 1 task list with all its accumulated annotations (property tags from Lesson 2, verification scores from Lesson 4, knowledge flags from Lesson 5, context needs from Lesson 6, goal statements from Lesson 7). For the tasks that gave you the most trouble, name which two properties were colliding. Write the diagnosis next to each one.

**VI:** Bây giờ, hãy xem lại danh sách tác vụ từ Bài 1 cùng toàn bộ các ghi chú bạn đã tích lũy (thẻ đặc tính từ Bài 2, điểm mức độ cần kiểm chứng từ Bài 4, các điểm lưu ý về kiến thức từ Bài 5, nhu cầu ngữ cảnh từ Bài 6, tuyên bố mục tiêu từ Bài 7). Đối với những tác vụ gây cho bạn nhiều rắc rối nhất, hãy gọi tên hai đặc tính nào đang va chạm với nhau và ghi chẩn đoán đó ngay bên cạnh từng tác vụ.

## Lesson reflection
## Chiêm nghiệm sau bài học

> **EN:**
> - Did naming the property pair change what fix you'd reach for? Before this course, would you have tried a different (less effective) fix?

**VI:** - Việc gọi tên cặp đặc tính có làm thay đổi giải pháp khắc phục bạn định chọn không? Trước khóa học này, liệu bạn có từng thử một cách xử lý khác (kém hiệu quả hơn) không?

> **EN:**
> - Which property pairing do you think you'll encounter most often in your day-to-day work?

**VI:** - Bạn nghĩ mình sẽ gặp cặp đặc tính nào thường xuyên nhất trong công việc hằng ngày?

## What's next
## Bước tiếp theo

> **EN:**
> In the final lesson, we consolidate what you've built, connect it back to the 4D Framework as a complete system, and point you to where to go deeper.

**VI:** Trong bài học cuối cùng, chúng ta sẽ hệ thống hóa lại những gì bạn đã xây dựng, kết nối tất cả vào Khung 4D (4D Framework) như một hệ thống hoàn chỉnh, đồng thời gợi ý những hướng đi tiếp theo để bạn tìm hiểu sâu hơn.

#### Feedback
#### Góp ý

> **EN:**
> As you progress through the course, we'd love to hear from you about how you are using concepts from the course in your work, plus any feedback you may have. Share your feedback [here](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform).

**VI:** Trong quá trình học tập, chúng tôi rất mong nhận được chia sẻ của bạn về cách bạn áp dụng các khái niệm từ khóa học vào công việc, cũng như mọi ý kiến đóng góp khác. Hãy gửi phản hồi của bạn [tại đây](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform).

#### Acknowledgments and license
#### Ghi nhận và giấy phép

> **EN:**
> *Copyright 2026 Anthropic. Original work building on the AI Fluency Framework developed by Prof. Rick Dakan (Ringling College of Art and Design) and Prof. Joseph Feller (University College Cork). Released under the CC BY-NC-SA 4.0 license.*

**VI:** *Bản quyền 2026 Anthropic. Tác phẩm gốc được xây dựng dựa trên AI Fluency Framework do GS. Rick Dakan (Ringling College of Art and Design) và GS. Joseph Feller (University College Cork) phát triển. Phát hành theo giấy phép CC BY-NC-SA 4.0.*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** Over the last few lessons, we've covered four properties that shape how AI systems behave. Next token prediction, knowledge, working memory, and steerability. Now you have four lenses, but they don't exist in isolation. They're interconnected. Most real-world AI surprises aren't single-property failures. They're two properties meeting at the same time. And when you can name which two, the fix becomes obvious.

**VI:** Qua vài bài học vừa rồi, chúng ta đã tìm hiểu bốn đặc tính định hình cách hệ thống AI vận hành: dự đoán token tiếp theo (next token prediction), kiến thức (knowledge), bộ nhớ làm việc (working memory) và khả năng điều hướng (steerability). Giờ bạn đã có bốn lăng kính, nhưng chúng không tồn tại tách rời mà có sự liên kết với nhau. Hầu hết các kết quả gây bất ngờ của AI trong thực tế không phải lỗi của một đặc tính đơn lẻ, mà là khi hai đặc tính gặp nhau cùng lúc. Và khi bạn gọi tên được đúng hai đặc tính đó, cách khắc phục sẽ trở nên rõ ràng.

> **EN:** You asked Claude about a niche topic, and it gave you a paper title, author names, sounds great. Then you go to look it up, and it doesn't exist. This is next token prediction meeting knowledge. Next token prediction is doing what it always does, generating what a plausible answer looks like. A good citation has a title in the right cadence, a journal that sounds real, names that fit the field. Meanwhile, there's a knowledge gap underneath, and the model doesn't know the gap is there. It can't tell the difference between what it knows and what it's generating.

**VI:** Bạn hỏi Claude về một chủ đề chuyên sâu, và nó đưa ra tên một bài báo, tên tác giả nghe rất chuẩn. Nhưng khi bạn đi tra cứu thì bài báo đó không hề tồn tại. Đây chính là lúc dự đoán token tiếp theo gặp gỡ kiến thức. Đặc tính dự đoán token tiếp theo đang làm đúng việc nó vẫn làm: tạo ra một câu trả lời trông có vẻ hợp lý. Một trích dẫn chuẩn mực thường có tiêu đề đúng nhịp điệu, tên tạp chí nghe như thật và tên tác giả phù hợp với lĩnh vực đó. Trong khi đó, bên dưới lại tồn tại một khoảng trống kiến thức, và mô hình không biết khoảng trống ấy đang ở đó. Nó không phân biệt được đâu là điều mình biết và đâu là điều mình đang tự tạo ra.

> **EN:** When you observe this, verify specifics independently. Or better, use a tool with source grounding so the model is retrieving real documents rather than generating citation-shaped text.

**VI:** Khi gặp tình huống này, hãy kiểm chứng độc lập các thông tin chi tiết. Hoặc tốt hơn nữa, hãy dùng một công cụ có gắn kết nguồn (source grounding) để mô hình truy xuất tài liệu thật thay vì tạo ra văn bản có hình thức giống trích dẫn.

> **EN:** You set up careful constraints at the start of a long conversation. 20 messages later, Claude is ignoring half of them. This is working memory meeting steerability. Your early context has faded, either pushed out of the window or just receiving less attention than what you said recently. And because steerability works by following whatever instructions are most salient right now, your later messages are quietly overwriting the earlier ones. Resupply critical context. Or if the conversation has gotten unwieldy, start a fresh one and put the essentials up front.

**VI:** Bạn đặt ra các ràng buộc rất cẩn thận ở đầu một cuộc hội thoại dài. Nhưng 20 tin nhắn sau, Claude lại bỏ qua một nửa số đó. Đây là lúc bộ nhớ làm việc gặp gỡ khả năng điều hướng. Ngữ cảnh ban đầu của bạn đã mờ nhạt đi — hoặc bị đẩy ra ngoài context window (cửa sổ ngữ cảnh), hoặc đơn giản là nhận được ít sự chú ý hơn so với những gì bạn vừa nói gần đây. Và vì khả năng điều hướng hoạt động bằng cách ưu tiên những chỉ dẫn nổi bật nhất tại thời điểm hiện tại, các tin nhắn về sau của bạn đã âm thầm ghi đè lên những chỉ dẫn ban đầu. Hãy cung cấp lại các ngữ cảnh quan trọng. Hoặc nếu cuộc hội thoại đã trở nên quá cồng kềnh, hãy mở một cuộc trò chuyện mới và đặt những thông tin cốt lõi lên ngay đầu.

> **EN:** Even before starting your conversation with AI, ask, "Which properties am I looking at with the task I'm trying to accomplish?" That question comes first because the diagnosis determines the fix. A knowledge problem and a working memory problem can produce outputs that look similar on the surface, but they need completely different responses. If you jump straight to, "How do I fix my prompt?" you're guessing. If you name the properties first, you're operating strategically.

**VI:** Ngay cả trước khi bắt đầu trò chuyện với AI, hãy tự hỏi: "Với tác vụ mình sắp thực hiện, những đặc tính nào đang chi phối?" Câu hỏi đó phải đi trước, bởi chẩn đoán sẽ quyết định cách xử lý. Một vấn đề về kiến thức và một vấn đề về bộ nhớ làm việc có thể cho ra kết quả trông khá giống nhau trên bề mặt, nhưng lại đòi hỏi cách ứng phó hoàn toàn khác nhau. Nếu bạn nhảy thẳng vào câu hỏi "Mình phải sửa prompt thế nào?", bạn chỉ đang đoán mò. Còn nếu bạn gọi tên các đặc tính trước, bạn đang hành động một cách có chiến lược.

> **EN:** This diagnostic step is Discernment in action. Naming the property level failure is exactly what turns vague dissatisfaction into a targeted iteration. You move from, "That wasn't quite right," to, "I need to reground this in a source," or "I need to invite pushback."

**VI:** Bước chẩn đoán này chính là năng lực Phán đoán (Discernment) đi vào thực tế. Gọi tên lỗi ở cấp độ đặc tính chính là yếu tố biến cảm giác không hài lòng mơ hồ thành một vòng lặp cải thiện có mục tiêu. Bạn chuyển từ suy nghĩ "Kết quả này chưa ổn lắm" sang "Mình cần neo lại thông tin vào một nguồn cụ thể" hoặc "Mình cần mời AI phản biện lại".

> **EN:** And it feeds back into Delegation. If you keep seeing the same compound failure on the same kind of task, that's signal. It tells you which task types to restructure, which to break into smaller pieces, which to keep for yourself. The patterns you diagnose today shape how you delegate tomorrow.

**VI:** Và điều này cũng phản hồi ngược lại cho năng lực Ủy quyền (Delegation). Nếu bạn liên tục bắt gặp cùng một dạng lỗi kết hợp trên cùng một loại tác vụ, đó là một tín hiệu. Nó cho bạn biết loại tác vụ nào cần tái cấu trúc, tác vụ nào cần chia nhỏ hơn, và tác vụ nào bạn nên tự mình đảm nhận. Những quy luật bạn chẩn đoán được hôm nay sẽ định hình cách bạn ủy quyền cho AI vào ngày mai.
