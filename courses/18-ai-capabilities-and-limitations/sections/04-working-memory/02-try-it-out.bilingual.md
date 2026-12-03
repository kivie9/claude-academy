# 4.2 — Try it out
**Tiêu đề (VI):** Thử nghiệm
- **Khóa học:** AI Capabilities and Limitations · **Chương 4:** Working Memory
- **Link bài học gốc:** https://anthropic.skilljar.com/ai-capabilities-and-limitations/457834
- **Bản tiếng Anh nguyên gốc:** [`02-try-it-out.en.md`](./02-try-it-out.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

# Context Degradation
# Suy giảm ngữ cảnh (Context Degradation)

> **EN:**
> When more context makes things worse

**VI:** Khi càng nhiều ngữ cảnh lại càng phản tác dụng

> **EN:**
> A natural instinct when using AI is to give it **everything**. Paste in the whole document. Include every message. Add all the context you can find. More information means better answers, right?

**VI:** Phản xạ tự nhiên khi dùng AI là đưa cho nó **tất cả mọi thứ**: dán toàn bộ tài liệu, đính kèm từng tin nhắn, thêm mọi ngữ cảnh bạn tìm thấy. Nhiều thông tin hơn thì câu trả lời sẽ hay hơn, đúng không?

> **EN:**
> Not always. There's a phenomenon that anyone who has crammed for an exam knows intuitively: **there's a limit to how much you can hold in mind at once**. And the things in the middle tend to disappear first.

**VI:** Không hẳn vậy. Có một hiện tượng mà bất kỳ ai từng học nhồi nhét trước kỳ thi đều hiểu rõ theo bản năng: **lượng thông tin bạn có thể ghi nhớ cùng một lúc luôn có giới hạn**. Và những thứ nằm ở đoạn giữa thường biến mất đầu tiên.

> **EN:**
> Before we talk about how this affects AI models, let's see how it affects **you**.

**VI:** Trước khi nói về việc điều này ảnh hưởng thế nào đến các mô hình AI, hãy xem nó tác động ra sao đến chính **bạn**.

## The Memory Test
## Bài kiểm tra trí nhớ

> **EN:**
> Memory Test

**VI:** Bài kiểm tra trí nhớ

> **EN:**
> You'll see 15 words, one at a time. Each appears for about 1.5 seconds. Try to remember as many as you can.

**VI:** Bạn sẽ lần lượt thấy 15 từ, mỗi từ hiển thị trong khoảng 1,5 giây. Hãy cố gắng ghi nhớ nhiều từ nhất có thể.

> **EN:**
> Show the Words

**VI:** Hiển thị các từ

## The U-Shaped Curve
## Đường cong hình chữ U

> **EN:**
> What you just experienced has a name: the **serial position effect**. Psychologists have studied it for over a century. Items at the beginning of a list benefit from **primacy** (they get rehearsed more), and items at the end benefit from **recency** (they're still fresh). The middle gets neither advantage.

**VI:** Trải nghiệm bạn vừa gặp có một tên gọi: **serial position effect** (hiệu ứng vị trí nối tiếp). Các nhà tâm lý học đã nghiên cứu hiện tượng này suốt hơn một thế kỷ. Những mục ở đầu danh sách hưởng lợi từ **primacy** (hiệu ứng đầu danh sách — được nhẩm lại nhiều hơn), còn những mục ở cuối hưởng lợi từ **recency** (hiệu ứng cuối danh sách — vẫn còn mới trong trí nhớ). Phần ở giữa thì không có lợi thế nào cả.

> **EN:**
> The fascinating part: **large language models exhibit the same pattern**. In 2023, researchers at Stanford tested what happens when you place a key fact at different positions within a long context window. Accuracy was highest when the fact appeared at the very beginning or very end — and dropped by more than 30% when it was buried in the middle.

**VI:** Điều thú vị là: **các mô hình ngôn ngữ lớn cũng thể hiện đúng quy luật tương tự**. Năm 2023, các nhà nghiên cứu tại Stanford đã thử nghiệm điều gì xảy ra khi đặt một thông tin quan trọng ở các vị trí khác nhau trong một context window (cửa sổ ngữ cảnh) dài. Độ chính xác đạt mức cao nhất khi thông tin nằm ở ngay phần đầu hoặc ngay phần cuối — và giảm hơn 30% khi bị chôn vùi ở đoạn giữa.

> **EN:**
> This isn't a quirk. It's structural. Transformer attention patterns naturally weight the edges of the context window more heavily.

**VI:** Đây không phải là một sự cố ngẫu nhiên, mà là đặc điểm mang tính cấu trúc. Cơ chế attention của kiến trúc Transformer vốn có xu hướng đặt trọng số cao hơn vào hai đầu của context window.

## What This Means for Prompting
## Ý nghĩa đối với việc viết prompt

> **EN:**
> If you paste a 20-page document into a prompt and ask a question about something on page 11, the model is more likely to miss it than something on page 1 or page 20. This has real implications for how you structure context.

**VI:** Nếu bạn dán một tài liệu dài 20 trang vào prompt rồi đặt câu hỏi về một chi tiết ở trang 11, mô hình sẽ dễ bỏ sót chi tiết đó hơn so với thông tin ở trang 1 hoặc trang 20. Điều này ảnh hưởng trực tiếp đến cách bạn sắp xếp cấu trúc ngữ cảnh.

> **EN:**
> ❌ Dangerous pattern

**VI:** ❌ Mẫu dễ gây lỗi

> **EN:**
> System prompt

**VI:** System prompt

> **EN:**
> Chat message 1

**VI:** Tin nhắn hội thoại 1

> **EN:**
> Chat message 2

**VI:** Tin nhắn hội thoại 2

> **EN:**
> ...

**VI:** ...

> **EN:**
> ⚠ Key instruction buried here

**VI:** ⚠ Chỉ dẫn quan trọng bị chôn vùi tại đây

> **EN:**
> ...

**VI:** ...

> **EN:**
> Chat message 18

**VI:** Tin nhắn hội thoại 18

> **EN:**
> Latest user message

**VI:** Tin nhắn mới nhất của người dùng

> **EN:**
> ✓ Safer pattern

**VI:** ✓ Mẫu an toàn hơn

> **EN:**
> System prompt

**VI:** System prompt

> **EN:**
> ★ Key instruction (up front)

**VI:** ★ Chỉ dẫn quan trọng (đặt ở đầu)

> **EN:**
> Chat message 1

**VI:** Tin nhắn hội thoại 1

> **EN:**
> Chat message 2

**VI:** Tin nhắn hội thoại 2

> **EN:**
> ...

**VI:** ...

> **EN:**
> Chat message 18

**VI:** Tin nhắn hội thoại 18

> **EN:**
> Latest user message

**VI:** Tin nhắn mới nhất của người dùng

> **EN:**
> ★ Key instruction (repeated)

**VI:** ★ Chỉ dẫn quan trọng (nhắc lại ở cuối)

> **EN:**
> The practical advice is straightforward: **put your most important instructions at the beginning and end of the context**. If a constraint absolutely must be followed, state it early in the system prompt and restate it near the end. Don't rely on the model to give equal weight to everything in between.

**VI:** Lời khuyên thực tế rất đơn giản: **hãy đặt những chỉ dẫn quan trọng nhất của bạn ở phần đầu và phần cuối ngữ cảnh**. Nếu có một ràng buộc bắt buộc phải tuân thủ, hãy nêu nó ngay từ đầu system prompt và nhắc lại gần phần cuối. Đừng trông chờ mô hình sẽ phân bổ sự chú ý đồng đều cho mọi thứ nằm ở giữa.

> **EN:**
> This is the starting point, not the ceiling. As you get more fluent you'll discover increasingly sophisticated ways to structure context so the model reliably understands what matters — leveraging where in the window information sits, what to include versus cut, and how to keep critical instructions from sliding into the dead zone. The goal is always the same: make it obvious to Claude what you actually need.

**VI:** Đây mới chỉ là điểm khởi đầu, chưa phải giới hạn cuối cùng. Khi đã thành thạo hơn, bạn sẽ khám phá ra nhiều cách tinh tế hơn để tổ chức ngữ cảnh giúp mô hình hiểu chính xác điều gì là quan trọng — từ việc tận dụng vị trí thông tin trong context window, chọn lọc nội dung nên giữ hay nên cắt bỏ, đến cách ngăn các chỉ dẫn then chốt bị trôi vào vùng mờ. Mục tiêu luôn không đổi: làm cho Claude thấy rõ bạn thực sự cần gì.

## The Bigger Picture
## Bức tranh tổng thể

> **EN:**
> Context degradation is the reason that "just give it more context" is not always the answer. Every piece of context you add pushes other pieces further into the middle — the attention dead zone. This is the core tension of **context engineering**: not just what to include, but where to put it and what to leave out.

**VI:** Hiện tượng suy giảm ngữ cảnh chính là lý do vì sao "cứ đưa thêm thật nhiều ngữ cảnh" không phải lúc nào cũng là giải pháp. Mỗi mẩu thông tin bạn thêm vào đều đẩy các thông tin khác lùi sâu hơn vào đoạn giữa — vùng mất chú ý. Đây là bài toán cân bằng cốt lõi của **context engineering** (kỹ thuật thiết kế ngữ cảnh): không chỉ là đưa vào những gì, mà còn là đặt ở đâu và lược bỏ bớt những gì.

> **EN:**
> Key takeaway

**VI:** Điểm mấu chốt

> **EN:**
> More context ≠ better results. The model's attention is finite. Curate ruthlessly, place strategically, and repeat what matters.

**VI:** Nhiều ngữ cảnh hơn ≠ kết quả tốt hơn. Sự chú ý của mô hình là hữu hạn. Hãy chắt lọc thật khắt khe, sắp xếp có chiến lược và nhắc lại những điều quan trọng.

> **EN:**
> Your own memory test told you this already. The words in the middle vanished. The same thing happens inside every long conversation, every pasted document, every context window that's been filled to the brim. The fix isn't more — it's smarter.

**VI:** Chính bài kiểm tra trí nhớ vừa rồi của bạn đã chứng minh điều này: những từ nằm ở giữa đã biến mất. Điều tương tự cũng xảy ra trong mọi cuộc hội thoại dài, mọi tài liệu được dán vào, mọi context window bị nhồi nhét đến kịch trần. Cách khắc phục không phải là đưa thêm — mà là sắp xếp thông minh hơn.
