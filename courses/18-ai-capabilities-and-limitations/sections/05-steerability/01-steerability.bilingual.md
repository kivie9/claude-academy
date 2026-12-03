# 5.1 — Steerability
**Tiêu đề (VI):** Khả năng điều hướng
- **Khóa học:** AI Capabilities and Limitations · **Chương 5:** Steerability
- **Link bài học gốc:** https://academy.claude.com/courses/ai-capabilities-and-limitations/steerability
- **Bản tiếng Anh nguyên gốc:** [`01-steerability.en.md`](./01-steerability.en.md)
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
> - Explain why steerability works (fine-tuning taught the model instruction-following) and why it has limits (instructions are followed via pattern-matching, not understanding)

**VI:** - Giải thích được vì sao khả năng điều hướng (steerability) hoạt động hiệu quả (quá trình fine-tuning đã dạy mô hình cách làm theo chỉ dẫn) và vì sao nó vẫn có giới hạn (mô hình làm theo chỉ dẫn dựa trên khớp mẫu, không phải sự thấu hiểu thực sự)

> **EN:**
> - Predict where control is tightest (short, concrete, verifiable instructions) versus loosest (long reasoning chains, abstract asks, native precision tasks)

**VI:** - Dự đoán được trường hợp nào bạn kiểm soát chặt nhất (các chỉ dẫn ngắn gọn, cụ thể, dễ kiểm chứng) so với lỏng lẻo nhất (chuỗi suy luận dài, yêu cầu trừu tượng, tác vụ đòi hỏi độ chính xác thuần túy)

> **EN:**
> - Identify reasoning drift, letter-over-spirit, and brittle arithmetic as characteristic steerability failures

**VI:** - Nhận diện được hiện tượng trôi lệch suy luận (reasoning drift), bám chữ bỏ ý (letter-over-spirit) và tính toán số học thiếu ổn định như những lỗi đặc trưng của khả năng điều hướng

> **EN:**
> - Recognize system prompts, code execution, visible reasoning, and structured outputs as product features addressing this limitation

**VI:** - Nhận biết được system prompt, thực thi mã nguồn (code execution), suy luận hiển thị (visible reasoning) và đầu ra có cấu trúc (structured outputs) là những tính năng sản phẩm giúp khắc phục giới hạn này

## How steerability affects generative AI outputs
## Khả năng điều hướng ảnh hưởng thế nào đến đầu ra của AI tạo sinh

> **EN:**
> *(5 minutes)*

**VI:** *(5 phút)*

> **EN:**
> [Embedded: iframe](https://www.youtube.com/embed/M_RwSRmp220)

**VI:** [Nội dung nhúng: iframe](https://www.youtube.com/embed/M_RwSRmp220)

> **EN:**
> The model follows your instructions the same way it does everything else: by continuing a pattern. That makes it remarkably steerable. It also means there's always a gap between what you intended and what landed, and most of the interesting failures live in that gap.

**VI:** Mô hình làm theo chỉ dẫn của bạn theo đúng cách nó xử lý mọi thứ khác: tiếp nối một mẫu (pattern). Điều đó giúp mô hình có khả năng điều hướng đáng kinh ngạc. Nhưng đồng thời, nó cũng có nghĩa là luôn tồn tại một khoảng cách giữa điều bạn dự định và kết quả thực tế tạo ra, và hầu hết những lỗi đáng chú ý đều nằm trong khoảng cách đó.

## How much are you actually in control?
## Bạn thực sự kiểm soát được bao nhiêu?

> **EN:**
> Before you read

**VI:** Trước khi đọc

> **EN:**
> You ask AI to **write exactly 100 words, no more**. How closely do you need to check the result? Pick a spot on the continuum, then lock in your guess.

**VI:** Bạn yêu cầu AI **viết chính xác 100 từ, không hơn**. Bạn cần kiểm tra kỹ kết quả đến mức nào? Hãy chọn một điểm trên thang đo rồi chốt dự đoán của bạn.

![](pictoInference)

## Steerability
## Khả năng điều hướng

> **EN:**
> How much am I in control?

**VI:** Tôi kiểm soát được bao nhiêu?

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

**VI:** Tin tưởng hoàn toàn\n      Kiểm tra nhanh\n      Kiểm tra chi tiết\n      Xác minh cẩn thận\n      Rủi ro cao

> **EN:**
> Pick a stop, then lock in your guess. The lesson opens up once you do.

**VI:** Hãy chọn một mức trên thang đo rồi chốt dự đoán của bạn. Nội dung bài học sẽ mở ra ngay sau đó.

> **EN:**
> Lock in my guess

**VI:** Chốt dự đoán của tôi

#### Key takeaways
#### Điểm cốt lõi

> **EN:**
> - **Steerability** means the model follows instructions via Next Token Prediction.  **Capability zone:** short, concrete, verifiable instructions. Format specs, length limits, explicit roles.

**VI:** - **Khả năng điều hướng (Steerability)** nghĩa là mô hình làm theo chỉ dẫn thông qua Next Token Prediction (dự đoán token tiếp theo).  **Vùng năng lực:** các chỉ dẫn ngắn gọn, cụ thể, dễ kiểm chứng — như quy cách định dạng, giới hạn độ dài, hoặc vai trò rõ ràng.

> **EN:**
> - **Limitation zone:** long chains of reasoning, abstract or ambiguous instructions, anything requiring native numerical or logical precision.

**VI:** - **Vùng giới hạn:** chuỗi suy luận dài, các chỉ dẫn trừu tượng hoặc mơ hồ, và bất kỳ tác vụ nào đòi hỏi độ chính xác thuần túy về mặt số học hay logic.

> **EN:**
> - **Characteristic failures:** reasoning drift (small errors compound) and letter-over-spirit (the instruction was honored but the intent wasn't).

**VI:** - **Các lỗi đặc trưng:** trôi lệch suy luận (các sai sót nhỏ tích tụ dần) và bám chữ bỏ ý (làm đúng theo câu chữ của chỉ dẫn nhưng sai ý định ban đầu).

> **EN:**
> - **System prompts, code execution, visible reasoning, and structured output modes** exist to keep your intent from diluting.

**VI:** - **System prompt, thực thi mã nguồn, suy luận hiển thị và các chế độ đầu ra có cấu trúc** sinh ra để giữ cho ý định của bạn không bị loãng.

> **EN:**
> - **When an instruction is followed literally but uselessly, restate the goal.** Repeating the instruction with more force won't close the gap.

**VI:** - **Khi chỉ dẫn được làm theo đúng từng chữ nhưng lại vô dụng, hãy diễn đạt lại mục tiêu.** Lặp lại chỉ dẫn với giọng điệu gay gắt hơn sẽ không thu hẹp được khoảng cách đó.

> **EN:**
> - **4D connection:** Steerability is what makes Description powerful and what bounds it. Understanding the gap between words and intent changes how you write prompts and where you insert checkpoints.

**VI:** - **Liên hệ với 4D:** Khả năng điều hướng là yếu tố làm cho Description (Mô tả) trở nên mạnh mẽ nhưng cũng là thứ giới hạn nó. Hiểu được khoảng cách giữa câu chữ và ý định sẽ thay đổi cách bạn viết prompt cũng như vị trí bạn đặt các điểm kiểm tra (checkpoint).

## Exercises
## Bài tập

> **EN:**
> **Exercise: The Goal Rewrite**

**VI:** **Bài tập: Viết lại theo mục tiêu**

> **EN:**
> *Why? The gap between what you say and what you mean is where most steerability failures live. This exercise teaches you to prompt from intent, not just from instruction.*

**VI:** *Vì sao cần làm bài này? Khoảng cách giữa điều bạn nói và điều bạn thực sự muốn chính là nơi phát sinh hầu hết các lỗi về khả năng điều hướng. Bài tập này giúp bạn rèn cách viết prompt xuất phát từ ý định, chứ không chỉ từ câu lệnh chỉ dẫn.*

> **EN:**
> Pick a task from your Lesson 1 list that involves multiple steps or a specific output format. Write down the goal in one sentence: what you're actually trying to accomplish, not just what the output should look like. ("Convince my team this timeline is realistic" is a goal. "Three bullet points" is a format.)

**VI:** Hãy chọn một tác vụ từ danh sách ở Bài học 1 của bạn có nhiều bước thực hiện hoặc yêu cầu một định dạng đầu ra cụ thể. Viết mục tiêu ra trong một câu: điều bạn thực sự muốn đạt được là gì, chứ không chỉ hình thức của đầu ra trông ra sao. ("Thuyết phục nhóm rằng tiến độ này là khả thi" là mục tiêu. "Ba gạch đầu dòng" chỉ là định dạng.)

> **EN:**
> Now run three probes:

**VI:** Bây giờ, hãy chạy ba phép thử sau:

> **EN:**
> - **Probe 1: Tight control.** Give a short, concrete, verifiable instruction related to your task: "respond as a three-column table," "exactly five bullet points," "second person throughout." Check whether it held precisely. This is the capability zone: the instruction is simple enough to pattern-match perfectly.

**VI:** - **Phép thử 1: Kiểm soát chặt.** Đưa ra một chỉ dẫn ngắn gọn, cụ thể, dễ kiểm chứng liên quan đến tác vụ của bạn: "trả lời dưới dạng bảng ba cột", "đúng năm gạch đầu dòng", "xuyên suốt dùng ngôi thứ hai". Kiểm tra xem mô hình có tuân thủ chính xác hay không. Đây chính là vùng năng lực: chỉ dẫn đủ đơn giản để mô hình khớp mẫu một cách hoàn hảo.

> **EN:**
> - **Probe 2: Reasoning drift.** Ask for a version of your task that requires 4–5 dependent steps. Review the output step by step. Did a small error early on carry through to the end? Now try again, but ask the AI to stop and show you the result of step 2 before continuing. Compare what you get when you insert a checkpoint versus when you let it run.

**VI:** - **Phép thử 2: Trôi lệch suy luận.** Yêu cầu thực hiện một phiên bản tác vụ đòi hỏi 4–5 bước phụ thuộc lẫn nhau. Rà soát đầu ra theo từng bước. Liệu một sai sót nhỏ ở đầu có kéo dài đến tận cuối không? Giờ hãy thử lại, nhưng yêu cầu AI dừng lại và cho bạn xem kết quả của bước 2 trước khi làm tiếp. So sánh kết quả khi bạn chèn điểm kiểm tra với khi để AI tự chạy một mạch.

> **EN:**
> - **Probe 3: Letter vs. spirit.** Give an instruction that could be satisfied literally but uselessly. "Make this shorter" on a draft where the real problem is structure. "Make this more professional" on an email where the real problem is that it's burying the ask. See what you get. Then re-prompt with the goal stated explicitly alongside the instruction: "Make this shorter. My goal is to keep the executive's attention through the key finding on page two." Compare.

**VI:** - **Phép thử 3: Bám chữ vs. đúng ý.** Đưa ra một chỉ dẫn có thể được đáp ứng đúng theo nghĩa đen nhưng lại không mang lại giá trị. Ví dụ: "Viết ngắn gọn hơn" cho một bản nháp đang có vấn đề thực sự nằm ở cấu trúc; hoặc "Viết chuyên nghiệp hơn" cho một email mà vấn đề thực sự là đang chôn vùi yêu cầu chính. Hãy xem kết quả bạn nhận được. Sau đó, viết lại prompt kèm theo mục tiêu được nêu rõ bên cạnh chỉ dẫn: "Viết ngắn gọn hơn. Mục tiêu của tôi là giữ được sự chú ý của lãnh đạo cho đến phát hiện trọng tâm ở trang hai." Rồi so sánh hai kết quả.

> **EN:**
> Go back to your task list. For any multi-step tasks, note where you'd insert a checkpoint. For any tasks where you've been prompting with format alone, draft the goal statement you'll add next time.

**VI:** Quay lại danh sách tác vụ của bạn. Với những tác vụ nhiều bước, hãy ghi chú vị trí bạn sẽ chèn điểm kiểm tra. Với những tác vụ trước đây bạn chỉ prompt bằng yêu cầu định dạng, hãy soạn sẵn câu nêu mục tiêu để bổ sung cho lần sau.

## Lesson reflection
## Chiêm nghiệm sau bài học

> **EN:**
> - How often have you been stating format but not goal? What changes when you include both?

**VI:** - Bạn thường xuyên chỉ nêu định dạng mà bỏ qua mục tiêu ở mức độ nào? Điều gì thay đổi khi bạn đưa cả hai vào prompt?

> **EN:**
> - What's one recurring task where you'll add a mid-process checkpoint starting this week?

**VI:** - Có tác vụ lặp đi lặp lại nào mà bạn sẽ bắt đầu chèn thêm điểm kiểm tra giữa quá trình ngay từ tuần này không?

## What's next
## Bước tiếp theo

> **EN:**
> You've now met all four properties individually. In the next lesson we look at how they interact, because most real-world failures are two properties meeting.

**VI:** Đến đây, bạn đã làm quen với cả bốn đặc tính một cách riêng lẻ. Trong bài học tiếp theo, chúng ta sẽ xem xét cách chúng tương tác với nhau, bởi hầu hết các sự cố trong thực tế đều xảy ra khi hai đặc tính giao nhau.

#### Feedback
#### Phản hồi

> **EN:**
> As you progress through the course, we'd love to hear from you about how you are using concepts from the course in your work, plus any feedback you may have. Share your feedback [here](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform).

**VI:** Trong quá trình bạn học khóa này, chúng tôi rất mong được lắng nghe cách bạn áp dụng các khái niệm của khóa học vào công việc, cũng như mọi góp ý bạn có. Hãy chia sẻ phản hồi của bạn [tại đây](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform).

#### Acknowledgments and license
#### Ghi nhận và giấy phép

> **EN:**
> *Copyright 2026 Anthropic. Original work building on the AI Fluency Framework developed by Prof. Rick Dakan (Ringling College of Art and Design) and Prof. Joseph Feller (University College Cork). Released under the CC BY-NC-SA 4.0 license.*

**VI:** *Bản quyền 2026 Anthropic. Tác phẩm gốc được xây dựng dựa trên Khung Năng lực AI (AI Fluency Framework) do GS. Rick Dakan (Ringling College of Art and Design) và GS. Joseph Feller (University College Cork) phát triển. Phát hành theo giấy phép CC BY-NC-SA 4.0.*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** Hi there, my name's Matt and I'm on the user research team at Anthropic. Today I'm here to talk to you about steerability in AI models. We'll look at why instructions work so well most of the time, why they sometimes land in a way that's technically correct but totally useless, and what you can do to keep the model pointed at what you actually want. If you've ever told an AI, "Be concise," and it dutifully trimmed the response but cut the one part you cared about, you've already encountered this topic.

**VI:** Xin chào, tôi tên là Matt và hiện đang làm việc trong nhóm nghiên cứu người dùng tại Anthropic. Hôm nay, tôi sẽ chia sẻ với bạn về khả năng điều hướng (steerability) ở các mô hình AI. Chúng ta sẽ tìm hiểu vì sao hầu hết thời gian các chỉ dẫn hoạt động rất tốt, vì sao đôi lúc kết quả lại đúng về mặt kỹ thuật nhưng hoàn toàn vô dụng, và bạn có thể làm gì để giữ cho mô hình hướng đúng vào điều bạn thực sự cần. Nếu bạn từng bảo AI rằng "Hãy viết súc tích" và nó cần mẫn rút gọn câu trả lời nhưng lại cắt mất đúng phần bạn quan tâm nhất, thì bạn đã từng chạm trán với chủ đề này rồi đấy.

> **EN:** Steerability is the model's ability to follow your directions. You say, "Respond with a table," and you get a table. You say, "Write this from a skeptic's point of view," and it shifts perspective. Specify a role, a tone, a format, a word limit, a set of rules, and the model applies them, often on the first try.

**VI:** Khả năng điều hướng là năng lực làm theo chỉ dẫn của mô hình. Bạn nói "Trả lời bằng một bảng", và bạn nhận được một bảng. Bạn nói "Viết nội dung này theo góc nhìn của một người hoài nghi", và nó lập tức chuyển góc nhìn. Chỉ cần bạn chỉ định vai trò, giọng điệu, định dạng, giới hạn số từ hay một bộ quy tắc, mô hình sẽ áp dụng theo — thường là ngay từ lần thử đầu tiên.

> **EN:** This didn't happen automatically. Out of the box, a pre-trained model is a document completer with no concept of helping. Fine-tuning is a second round of training where the model learns from curated examples of good assistant behavior. That's where it picks up the habit of treating your text as a request, breaking tasks into steps, and following the rules you set.

**VI:** Điều này không tự nhiên mà có. Ngay khi vừa xuất xưởng, một mô hình tiền huấn luyện (pre-trained) chỉ là công cụ hoàn thiện văn bản và hoàn toàn không có khái niệm hỗ trợ người dùng. Fine-tuning (tinh chỉnh) là vòng huấn luyện thứ hai, nơi mô hình học hỏi từ các ví dụ được tuyển chọn về hành vi của một trợ lý tốt. Chính từ đó, nó hình thành thói quen xem đoạn văn bản của bạn là một yêu cầu, chia nhỏ tác vụ thành các bước và tuân thủ những quy tắc bạn đặt ra.

> **EN:** But steerability isn't the same thing as understanding. The model follows your instructions through the same pattern completion engine it uses for everything else. There's always some gap between the words you typed and the intent you had in mind, and many interesting AI limitations live in that gap.

**VI:** Nhưng khả năng điều hướng không đồng nghĩa với sự thấu hiểu. Mô hình làm theo chỉ dẫn của bạn thông qua chính cơ chế hoàn thiện mẫu mà nó dùng cho mọi tác vụ khác. Luôn có một khoảng cách nhất định giữa những từ bạn gõ ra và ý định trong đầu bạn, và rất nhiều giới hạn thú vị của AI nằm ngay trong khoảng cách đó.

> **EN:** Let me show you what that gap looks like. I'll ask Claude, "Summarize this report in under 100 words. And make it punchy." So that's 100 words. It's punchy. The instruction was followed to the letter. But the one qualified finding I actually needed made the summary less punchy, so it got cut. The model honored what I said and missed what I meant.

**VI:** Để tôi cho bạn thấy khoảng cách đó trông như thế nào. Tôi sẽ yêu cầu Claude: "Tóm tắt báo cáo này dưới 100 từ. Và viết thật sắc bén." Kết quả đúng là dưới 100 từ và rất sắc bén. Chỉ dẫn được tuân thủ từng ly từng tí. Nhưng một phát hiện có điều kiện ràng buộc mà tôi thực sự cần lại khiến bản tóm tắt kém sắc bén đi, nên nó đã bị cắt bỏ. Mô hình đã làm đúng theo điều tôi nói, nhưng bỏ lỡ điều tôi thực sự muốn.

> **EN:** It helps to picture your instructions on a spectrum. On one end, you've got directions that are short, concrete, and easy to check. "Respond as a table." "Under 100 words." "Use this exact schema." These sit firmly in the capability zone. The pattern is simple to match, and you can verify it at a glance. Slide toward the other end, and control starts to thin out. Long chains of reasoning where a small mistake in step two quietly carries through steps three, four, and five. Abstract directions like, "Be insightful" where the model has to guess what you mean.

**VI:** Sẽ rất hữu ích nếu bạn hình dung các chỉ dẫn của mình nằm trên một dải phổ. Ở một đầu là những chỉ dẫn ngắn gọn, cụ thể và dễ kiểm tra. "Trả lời dưới dạng bảng." "Dưới 100 từ." "Dùng chính xác schema này." Những yêu cầu này nằm chắc chắn trong vùng năng lực. Mẫu cần khớp rất đơn giản, và bạn có thể kiểm chứng chỉ bằng một cái liếc mắt. Trượt về phía đầu kia, khả năng kiểm soát bắt đầu mỏng dần. Đó là những chuỗi suy luận dài, nơi một sai sót nhỏ ở bước hai âm thầm kéo theo qua bước ba, bước bốn và bước năm. Hoặc những chỉ dẫn trừu tượng kiểu như "Hãy phân tích sâu sắc", buộc mô hình phải tự đoán xem ý bạn là gì.

> **EN:** So the question to ask yourself isn't, "Did I write a good prompt?" It's more like, "How much room is there between what I typed and what I actually want?" When you're in the capability zone, steerability gives you a lot. Tight control over format and style, the ability to set a persona and have the model hold it across a whole conversation, multi-step task execution where you lay out a process and it works through it, and iterative refinement where shorter, more formal, try the opposite angle, all land.

**VI:** Vì vậy, câu hỏi bạn nên tự đặt ra không phải là "Mình viết prompt đã hay chưa?", mà đúng hơn là "Có bao nhiêu khoảng trống giữa những gì mình gõ và những gì mình thực sự muốn?" Khi bạn ở trong vùng năng lực, khả năng điều hướng mang lại cho bạn rất nhiều lợi thế: kiểm soát chặt chẽ định dạng và văn phong, thiết lập một vai trò (persona) để mô hình giữ vững xuyên suốt cuộc trò chuyện, thực thi tác vụ nhiều bước theo quy trình bạn vạch ra, và tinh chỉnh lặp lại — nơi các yêu cầu như viết ngắn hơn, trang trọng hơn, hay thử góc nhìn ngược lại — đều phát huy đúng ý.

> **EN:** Drift toward the edge and you'll see reasoning drift. Small errors compound over long chains and the model doesn't notice. Letter over spirit. Like we just saw, the instruction is honored literally but uselessly. Instructions as an attack surface. Because the model follows instructions embedded in text, a malicious instruction hidden inside a document or web page can be followed too. This is called prompt injection. More of a security concern than a daily one, but worth knowing exists.

**VI:** Tiến gần về vùng rìa, bạn sẽ gặp hiện tượng trôi lập luận (reasoning drift). Những lỗi nhỏ tích tụ qua các chuỗi suy luận dài mà mô hình không hề nhận ra. Bám sát câu chữ thay vì tinh thần (letter over spirit). Như chúng ta vừa thấy, chỉ dẫn được tuân thủ đúng từng chữ nhưng lại vô ích. Chỉ dẫn trở thành bề mặt tấn công. Do mô hình làm theo các chỉ dẫn gắn trong văn bản, một chỉ dẫn độc hại ẩn bên trong tài liệu hoặc trang web cũng có thể bị làm theo. Hiện tượng này gọi là prompt injection. Đây là mối quan ngại về bảo mật nhiều hơn là vấn đề hằng ngày, nhưng vẫn đáng để bạn biết là nó tồn tại.

> **EN:** A few product features are built specifically to narrow these gaps. System prompts and custom instructions give you standing directions that don't dilute as the conversation gets longer. Visible reasoning lets you catch drift at step two rather than discovering it in the final answer. And structured output modes, JSON schemas, function calling, narrow the room for letter over spirit wandering.

**VI:** Một vài tính năng sản phẩm được xây dựng riêng để thu hẹp những khoảng cách này. System prompt và custom instruction mang lại cho bạn các chỉ dẫn thường trực, không bị phai nhạt khi cuộc hội thoại kéo dài. Quá trình suy luận hiển thị trực quan giúp bạn phát hiện sự trôi lệch ngay ở bước thứ hai thay vì mãi đến câu trả lời cuối cùng mới nhận ra. Ngoài ra, các chế độ đầu ra có cấu trúc, JSON schema và function calling cũng thu hẹp dư địa cho việc mô hình đi lệch theo kiểu bám câu chữ thay vì tinh thần.

> **EN:** State the goal alongside the steps. "I'm trying to persuade a skeptical audience," gives the model more to work with than a format spec alone. Break long chains with checkpoints. Ask for an intermediate result you can verify before the model keeps going. When an instruction lands literally but uselessly, restate the goal rather than the instruction. Repeating, "Be concise" louder doesn't fix a concision problem that was really an intent problem. Keep concrete, verifiable instructions near the task. Short and checkable beats long and ambiguous.

**VI:** Hãy nêu rõ mục tiêu đi kèm với các bước thực hiện. Câu "Tôi đang muốn thuyết phục một nhóm khán giả hoài nghi" sẽ cho mô hình nhiều cơ sở để làm việc hơn hẳn so với việc chỉ đưa ra đặc tả định dạng. Chia nhỏ các chuỗi dài bằng các điểm kiểm tra (checkpoint). Hãy yêu cầu một kết quả trung gian mà bạn có thể kiểm chứng trước khi mô hình tiếp tục. Khi một chỉ dẫn được làm theo đúng nghĩa đen nhưng vô ích, hãy diễn đạt lại mục tiêu thay vì lặp lại chỉ dẫn đó. Việc nhắc lại to hơn rằng "Hãy súc tích" sẽ không giải quyết được vấn đề ngắn gọn nếu gốc rễ thực ra nằm ở ý định. Hãy giữ các chỉ dẫn cụ thể, có thể kiểm chứng ở gần tác vụ. Ngắn gọn và kiểm tra được luôn hiệu quả hơn dài dòng và mơ hồ.

> **EN:** In the 4D Framework, steerability is both the thing Description exploits and the constraint it operates inside. Good Description narrows the gap between your words and your intent, and it shapes Delegation too. Tasks that need long reasoning chains or native numeric precision need either tighter human checkpoints or a different tool entirely.

**VI:** Trong 4D Framework, khả năng điều hướng (steerability) vừa là điều mà Description (Mô tả) khai thác, vừa là giới hạn mà nó vận hành bên trong. Description tốt sẽ thu hẹp khoảng cách giữa câu chữ và ý định của bạn, đồng thời định hình cả Delegation (Ủy quyền). Những tác vụ đòi hỏi chuỗi suy luận dài hoặc độ chính xác số học nguyên bản sẽ cần đến các checkpoint chặt chẽ hơn từ con người hoặc một công cụ hoàn toàn khác.

> **EN:** The model will follow you. Your job is to make sure 'following you' and 'doing what you actually need' point in the same direction.

**VI:** Mô hình sẽ làm theo bạn. Việc của bạn là đảm bảo rằng 'làm theo bạn' và 'làm đúng điều bạn thực sự cần' cùng hướng về một phía.
