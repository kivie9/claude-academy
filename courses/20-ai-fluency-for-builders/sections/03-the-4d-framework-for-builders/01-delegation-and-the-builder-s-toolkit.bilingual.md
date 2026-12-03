# 3.1 — Delegation & the builder's toolkit
**Tiêu đề (VI):** Ủy quyền & bộ công cụ của người xây dựng
- **Khóa học:** AI Fluency for Builders · **Chương 3:** The 4D framework for builders
- **Link bài học gốc:** https://academy.claude.com/courses/ai-fluency-for-builders/delegation-the-builder-s-toolkit
- **Bản tiếng Anh nguyên gốc:** [`01-delegation-and-the-builder-s-toolkit.en.md`](./01-delegation-and-the-builder-s-toolkit.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 45 minutes*

**VI:** *Thời lượng dự kiến: 45 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau bài học này, bạn sẽ có thể:

> **EN:**
> - *Introduce the builder's toolkit and where AI adds value at each stage*

**VI:** - *Giới thiệu bộ công cụ của người xây dựng và nơi AI tạo ra giá trị ở từng giai đoạn*

> **EN:**
> - *Explain why delegating implementation is safe and delegating judgment is not*

**VI:** - *Giải thích vì sao ủy quyền phần triển khai thì an toàn, còn ủy quyền sự phán đoán thì không*

> **EN:**
> - *Write acceptance tests that define done before a single line of code exists*

**VI:** - *Viết các bài kiểm thử chấp nhận (acceptance tests) để định nghĩa tiêu chí hoàn thành trước khi có một dòng code nào*

## Delegation & the builder's toolkit
## Ủy quyền & bộ công cụ của người xây dựng

> **EN:**
> *(5 minutes)*

**VI:** *(5 phút)*

> **EN:**
> Before you write a single line of code, you make a dozen decisions that shape whether what you build will matter. This lesson reframes delegation: it’s not “should I use AI here?” but “I have a customer problem — how do I break it down, and what role does AI play?”

**VI:** Trước khi viết bất kỳ dòng code nào, bạn phải đưa ra hàng loạt quyết định định hình xem thứ mình xây dựng có thực sự giá trị hay không. Bài học này đặt lại góc nhìn về việc ủy quyền (delegation): câu hỏi không phải là “mình có nên dùng AI ở đây không?” mà là “mình đang có một vấn đề của khách hàng — làm sao để phân tách nó ra, và AI đóng vai trò gì?”

> **EN:**
> [Embedded: iframe](https://www.youtube.com/embed/AWSZoy3w_nE)

**VI:** [Nhúng: iframe](https://www.youtube.com/embed/AWSZoy3w_nE)

> **EN:**
> The Builder’s Toolkit

**VI:** Bộ công cụ của người xây dựng

> **EN:**
> Click any capability to see where AI fits in your build process.

**VI:** Nhấp vào từng năng lực để xem AI phù hợp ở đâu trong quy trình xây dựng của bạn.

> **EN:**
> ▼ AI is strongest here

**VI:** ▼ AI mạnh nhất ở đây

> **EN:**
> Empathy Design Architecture Implementation Judgment Shipping

**VI:** Thấu cảm Thiết kế Kiến trúc Triển khai Phán đoán Phát hành

> **EN:**
> Step 1 of 6

**VI:** Bước 1 / 6

> **EN:**
> Empathy

**VI:** Thấu cảm

> **EN:**
> AI weak
> Understanding who you’re building for. AI can surface data and personas — it can’t feel the gap.

**VI:** AI yếu
Hiểu rõ bạn đang xây dựng sản phẩm cho ai. AI có thể tổng hợp dữ liệu và chân dung người dùng (personas) — nhưng không thể cảm nhận được khoảng trống thực tế.

> **EN:**
> →

**VI:** →

#### Key takeaways
#### Điểm chính cần nhớ

> **EN:**
> - **Delegation** means decomposing the problem first, then deciding what AI handles at each step.

**VI:** - **Ủy quyền (Delegation)** nghĩa là phân tách vấn đề trước, sau đó mới quyết định phần nào để AI xử lý ở từng bước.

> **EN:**
> - **Write acceptance tests** before code. They give you and AI a shared definition of done.

**VI:** - **Viết acceptance tests** (kiểm thử chấp nhận) trước khi viết code. Chúng giúp bạn và AI có chung một định nghĩa về thế nào là hoàn thành.

> **EN:**
> - As AI accelerates implementation, your value shifts to **framing problems** and **raising the bar**.

**VI:** - Khi AI tăng tốc khâu triển khai, giá trị của bạn dịch chuyển sang việc **định hình vấn đề** và **nâng cao tiêu chuẩn**.

## Exercise
## Bài tập

### The Clinic Wait Time Project, Part 1
### Dự án Thời gian chờ tại phòng khám, Phần 1

> **EN:**
> This project threads through the entire course. You’ll return to it in every lesson, and by the end you’ll have built something real. But in this lesson, you write zero code. That’s intentional.

**VI:** Dự án này xuyên suốt toàn bộ khóa học. Bạn sẽ quay lại với nó ở mọi bài học, và đến cuối khóa bạn sẽ xây dựng được một sản phẩm thực tế. Nhưng trong bài học này, bạn sẽ không viết bất kỳ dòng code nào. Điều đó là có chủ đích.

> **EN:**
> **The scenario:** A community health clinic needs a way for patients to check wait times before coming in. That’s all you’ve been told.

**VI:** **Bối cảnh:** Một phòng khám cộng đồng cần một giải pháp để bệnh nhân kiểm tra thời gian chờ trước khi đến khám. Đó là toàn bộ thông tin bạn được cung cấp.

> **EN:**
> Your job this session is to do the work that comes before building. You’ll produce three deliverables.

**VI:** Nhiệm vụ của bạn trong buổi này là thực hiện các công việc diễn ra trước khâu xây dựng. Bạn sẽ tạo ra ba sản phẩm bàn giao.

### Deliverable 1: A Problem Brief (one page max)
### Sản phẩm bàn giao 1: Bản tóm tắt vấn đề (tối đa một trang)

> **EN:**
> Answer these questions in plain language:

**VI:** Hãy trả lời các câu hỏi sau bằng ngôn ngữ đơn giản, dễ hiểu:

> **EN:**
> - Who are the users? Be specific. Patients, yes — but which patients? What about staff? Who else touches this?

**VI:** - Người dùng là ai? Hãy cụ thể. Bệnh nhân, đúng rồi — nhưng là nhóm bệnh nhân nào? Còn nhân viên phòng khám thì sao? Còn ai khác tương tác với hệ thống này?

> **EN:**
> - What do they actually need? Not “a wait time checker.” What outcome are they hoping for?

**VI:** - Họ thực sự cần gì? Không phải “một công cụ kiểm tra thời gian chờ.” Kết quả cuối cùng họ mong muốn đạt được là gì?

> **EN:**
> - What does a great solution feel like to use? Describe the experience, not the features.

**VI:** - Một giải pháp tuyệt vời sẽ mang lại cảm giác sử dụng như thế nào? Hãy mô tả trải nghiệm, đừng chỉ liệt kê tính năng.

> **EN:**
> - What are the real constraints? Think budget, technical skill at the clinic, patient access to devices, privacy requirements.

**VI:** - Những ràng buộc thực tế là gì? Hãy nghĩ đến ngân sách, trình độ kỹ thuật tại phòng khám, khả năng tiếp cận thiết bị của bệnh nhân và các yêu cầu về quyền riêng tư.

### Deliverable 2: A Delegation Plan
### Sản phẩm bàn giao 2: Kế hoạch ủy quyền

> **EN:**
> Map the build to the six toolkit capabilities. For each one, decide which AI collaboration mode fits best: **Automation** (AI does it, you check), **Augmentation** (you and AI work it together), or **Agency** (AI operates with latitude inside boundaries you set). Make a simple table — six rows, one per capability.

**VI:** Ánh xạ quá trình xây dựng vào sáu năng lực trong bộ công cụ. Với mỗi năng lực, hãy quyết định chế độ cộng tác với AI nào phù hợp nhất: **Automation** (Tự động hóa — AI làm, bạn kiểm tra), **Augmentation** (Tăng cường — bạn và AI cùng làm), hoặc **Agency** (Tự chủ — AI hoạt động linh hoạt trong ranh giới bạn đặt ra). Hãy lập một bảng đơn giản — sáu dòng, mỗi dòng cho một năng lực.

### Deliverable 3: Acceptance Tests
### Sản phẩm bàn giao 3: Các bài kiểm thử chấp nhận (Acceptance Tests)

> **EN:**
> Write five to seven statements that define “done.” Each must be concrete enough that a stranger could tell you whether the finished product passes or fails.

**VI:** Viết từ năm đến bảy phát biểu định nghĩa thế nào là “hoàn thành”. Mỗi phát biểu phải đủ cụ thể để một người lạ cũng có thể xác định được sản phẩm cuối cùng đạt hay không đạt.

> **EN:**
> **Good:** “A patient with a basic smartphone can find the current wait time in under 30 seconds without creating an account.”**Bad:** “The system is easy to use.”

**VI:** **Tốt:** “Một bệnh nhân dùng smartphone phổ thông có thể tìm thấy thời gian chờ hiện tại trong dưới 30 giây mà không cần tạo tài khoản.”**Chưa tốt:** “Hệ thống dễ sử dụng.”

## Lesson reflection
## Chiêm nghiệm sau bài học

> **EN:**
> - Where did you spend most of your time across the six capabilities on a past project? Where should you have spent more?

**VI:** - Trong một dự án trước đây, bạn đã dành phần lớn thời gian vào năng lực nào trong sáu năng lực trên? Đáng lẽ bạn nên dành nhiều thời gian hơn cho phần nào?

> **EN:**
> - If implementation became effectively free tomorrow, where would your value as a builder come from?

**VI:** - Nếu ngay ngày mai việc triển khai gần như không còn tốn chi phí nữa, giá trị của bạn với tư cách là người xây dựng sẽ đến từ đâu?

## What's next
## Bước tiếp theo

> **EN:**
> In the next lesson, we move from delegation to description. You’ve decided what to build and who’s doing what — now you need to communicate that clearly enough that AI can actually execute it.

**VI:** Trong bài học tiếp theo, chúng ta sẽ chuyển từ ủy quyền (delegation) sang mô tả (description). Bạn đã quyết định xây dựng cái gì và ai làm phần nào — giờ bạn cần truyền đạt điều đó đủ rõ ràng để AI có thể thực sự thực thi.

#### Feedback
#### Góp ý

> **EN:**
> As you progress through the course, we'd love to hear from you about how you are using concepts from the course in your work, plus any feedback you may have. Share your feedback [here](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform?usp=header).

**VI:** Trong quá trình học khóa học này, chúng tôi rất mong nhận được chia sẻ từ bạn về cách bạn áp dụng các khái niệm trong khóa học vào công việc, cũng như bất kỳ góp ý nào bạn có. Hãy gửi phản hồi của bạn [tại đây](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform?usp=header).

#### Acknowledgments and license
#### Ghi nhận và giấy phép

> **EN:**
> *Copyright 2026 Anthropic. This course was developed in partnership with CodePath, building on the AI Fluency Framework developed by Prof. Rick Dakan (Ringling College of Art and Design) and Prof. Joseph Feller (University College Cork). Released under the CC BY-NC-SA 4.0 license.*

**VI:** *Bản quyền 2026 thuộc về Anthropic. Khóa học này được phát triển với sự hợp tác cùng CodePath, dựa trên Khung năng lực AI Fluency Framework do GS. Rick Dakan (Ringling College of Art and Design) và GS. Joseph Feller (University College Cork) xây dựng. Phát hành theo giấy phép CC BY-NC-SA 4.0.*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** If you've spent any time building with AI, you've probably noticed something. The hard part isn't getting AI to write code, the hard part is knowing what code you want an AI to write. Many people think of delegating something to an AI as a simple yes or no question. But for builders, knowing exactly what and how to delegate is much more complex. Your customer comes to you with a problem. How do you decompose it into something that you can actually build? And what role does AI play at each stage of that work?

**VI:** Nếu đã từng dành thời gian xây dựng sản phẩm cùng AI, hẳn bạn đã nhận ra một điều. Phần khó không phải là khiến AI viết code, mà là biết mình muốn AI viết đoạn code nào. Nhiều người nghĩ việc ủy quyền một công việc cho AI chỉ đơn giản là câu hỏi có hoặc không. Nhưng với những người trực tiếp xây dựng sản phẩm, việc biết chính xác cần ủy quyền cái gì và ủy quyền như thế nào phức tạp hơn nhiều. Khách hàng tìm đến bạn với một vấn đề. Làm thế nào để bạn phân tách nó thành thứ thực sự xây dựng được? Và AI đóng vai trò gì ở từng giai đoạn của công việc đó?

> **EN:** Here's a useful frame. Imagine yourself as the lead on a project and AI as your team. A great lead doesn't just assign tasks. They frame the problem so everyone understands what they're solving. They set goals so the team knows what good looks like. They decide what to tackle first. And critically, they know which decisions to make themselves, and which ones to hand off. That's Delegation in the builder sense. And it starts well before any code gets written.

**VI:** Đây là một góc nhìn rất hữu ích. Hãy tưởng tượng bạn là người dẫn dắt dự án và AI là đội ngũ của bạn. Một người dẫn dắt giỏi không chỉ giao việc. Họ định hình vấn đề để mọi người hiểu rõ mình đang giải quyết điều gì. Họ đặt ra mục tiêu để cả đội biết thế nào là đạt chuẩn. Họ quyết định việc gì cần giải quyết trước. Và quan trọng nhất, họ biết quyết định nào mình phải tự đưa ra, quyết định nào có thể bàn giao. Đó chính là Delegation (ủy quyền) theo nghĩa của người xây dựng. Và nó bắt đầu từ rất lâu trước khi dòng code đầu tiên được viết ra.

> **EN:** Every builder carries a toolkit that they may not know that they have. You could boil it down to six capabilities you can reach for at any different moment in a build. AI can help with all six, but it's much stronger at some than others, and knowing the difference is a key part of AI fluency for builders.

**VI:** Mỗi người xây dựng đều mang theo một bộ công cụ mà có thể chính họ cũng không nhận ra mình đang có. Bạn có thể gói gọn nó thành sáu năng lực mà bạn có thể vận dụng ở những thời điểm khác nhau trong quá trình xây dựng. AI có thể hỗ trợ cả sáu năng lực này, nhưng nó mạnh hơn hẳn ở một số khâu so với các khâu còn lại, và nhận biết được sự khác biệt đó là một phần cốt lõi của năng lực AI (AI fluency) dành cho người xây dựng.

> **EN:** The first capability is empathy. What does the person we're building for actually need? Not what they said that they want, but what will actually truly help their work. This is where you talk to users and observe what frustrates them. AI can help you organize what you learn here, but it can't sit with a clinic receptionist and notice that she checks her phone 40 times a day because patients keep calling to ask about wait times. That observation is all you.

**VI:** Năng lực đầu tiên là thấu cảm. Người mà chúng ta đang xây dựng sản phẩm cho họ thực sự cần gì? Không phải điều họ nói rằng họ muốn, mà là thứ thực sự giúp ích cho công việc của họ. Đây là lúc bạn trò chuyện với người dùng và quan sát xem điều gì đang gây khó chịu cho họ. AI có thể giúp bạn hệ thống hóa những gì thu thập được ở bước này, nhưng nó không thể ngồi cạnh cô lễ tân phòng khám và nhận ra cô ấy phải kiểm tra điện thoại 40 lần mỗi ngày vì bệnh nhân liên tục gọi hỏi thời gian chờ. Sự quan sát đó hoàn toàn thuộc về bạn.

> **EN:** The second is design. What should we build, and why? This is where you weigh trade-offs, make bets, and decide what matters. Should it be a text message or a web page? Should it show exact wait times or ranges? Those are judgment calls. All AI can do is generate options, but the judgment about which option fits is yours.

**VI:** Thứ hai là thiết kế. Chúng ta nên xây dựng cái gì, và tại sao? Đây là nơi bạn cân nhắc các đánh đổi, đặt cược vào phương án lựa chọn và quyết định điều gì là quan trọng. Giải pháp nên là tin nhắn văn bản hay một trang web? Nên hiển thị thời gian chờ chính xác hay theo khoảng ước lượng? Đó đều là những quyết định mang tính phán đoán. Tất cả những gì AI có thể làm là đưa ra các phương án, còn phán đoán xem phương án nào phù hợp nhất là việc của bạn.

> **EN:** Third is architecture. How should the thing be structured? What are the pieces, and how do they fit together? AI knows patterns. It's seen a thousand systems like the one you're sketching, but it doesn't know your constraints, your team skills, or what you need to change six months from now. 'Human plus AI' works really, really well here.

**VI:** Thứ ba là kiến trúc. Hệ thống nên được cấu trúc như thế nào? Gồm những thành phần nào, và chúng khớp với nhau ra sao? AI nắm rất vững các mẫu thiết kế (patterns). Nó đã thấy hàng nghìn hệ thống giống như thứ bạn đang phác thảo, nhưng nó không biết những ràng buộc của bạn, kỹ năng của đội ngũ bạn, hay những gì bạn sẽ cần thay đổi sau sáu tháng nữa. Sự kết hợp “Con người cùng AI” phát huy hiệu quả cực kỳ tốt ở khâu này.

> **EN:** Fourth is implementation, writing the actual code. This is where AI is the strongest. Once you know what you're building, and how it should be structured, AI can write working code effectively. This is the capability you should delegate most aggressively. If you've entered this stage without clearly defined tests and success checkpoints, you've probably skipped a step.

**VI:** Thứ tư là triển khai, tức là trực tiếp viết code. Đây là nơi AI mạnh nhất. Một khi bạn đã biết mình đang xây dựng cái gì và cấu trúc của nó ra sao, AI có thể viết ra code chạy được một cách hiệu quả. Đây là năng lực bạn nên ủy quyền mạnh mẽ nhất. Nếu bạn bước vào giai đoạn này mà chưa có các bài kiểm thử và mốc đánh giá thành công được định nghĩa rõ ràng, rất có thể bạn đã bỏ sót một bước rồi.

> **EN:** Fifth is judgment. Does it actually work? Is it actually good? Would you put your name on it? AI will tell you the code runs, but it won't tell you if the experience feels right, whether the edge cases matter, or whether you've solved a real problem at hand. Judgment requires your expertise, standards, and perspective.

**VI:** Thứ năm là phán đoán. Nó có thực sự hoạt động đúng không? Nó có thực sự tốt không? Bạn có sẵn sàng gắn tên mình vào sản phẩm đó không? AI sẽ cho bạn biết code chạy được, nhưng nó không thể cho bạn biết trải nghiệm có ổn không, các trường hợp biên (edge cases) có đáng ngại không, hay liệu bạn đã giải quyết được vấn đề thực sự trước mắt chưa. Sự phán đoán đòi hỏi chuyên môn, tiêu chuẩn và góc nhìn của chính bạn.

> **EN:** Last is shipping. Getting it to real users and learning from what happens. This means communication, measurement, iteration. AI can draft release notes, but it can't read the room when your user hesitates before clicking.

**VI:** Cuối cùng là phát hành. Đưa sản phẩm đến tay người dùng thực tế và học hỏi từ những gì diễn ra. Điều này đồng nghĩa với việc giao tiếp, đo lường và cải tiến lặp lại. AI có thể soạn thảo ghi chú phát hành (release notes), nhưng nó không thể đọc được sự do dự của người dùng ngay trước khi họ bấm chuột.

> **EN:** Now look at the shape of that list. Implementation sits right in the middle, and that's where AI is the strongest. Empathy, judgment, and shipping sit at the edges, and that's where AI is the weakest. That's the key insight for this course. AI is the strongest in the middle of the toolkit, and weakest at the edges. The edges are where the human work lives. The edges are where the value is.

**VI:** Giờ hãy nhìn vào cấu trúc của danh sách đó. Triển khai nằm ngay ở phần giữa, và đó là nơi AI mạnh nhất. Thấu cảm, phán đoán và phát hành nằm ở hai đầu rìa, và đó là nơi AI yếu nhất. Đây chính là điểm cốt lõi của khóa học này. AI mạnh nhất ở phần giữa của bộ công cụ, và yếu nhất ở hai đầu rìa. Hai đầu rìa mới là nơi công việc của con người diễn ra. Đó mới là nơi tạo ra giá trị.

> **EN:** So what does good Delegation look like in practice? It looks like spending real time at the beginning of a project getting clear on who you're building for, and defining what success means. It looks like inspecting the results skeptically, and keeping judgment calls in your own hands.

**VI:** Vậy việc ủy quyền hiệu quả trong thực tế trông như thế nào? Đó là việc bạn dành thời gian thực sự ở đầu dự án để làm rõ mình đang xây dựng cho ai và định nghĩa thành công là gì. Đó là việc kiểm tra kết quả một cách phản biện và giữ quyền phán đoán trong tay mình.

> **EN:** There's a temptation, once you have a tool that can write code instantly, to skip straight to building, to treat empathy and design work as overhead. Resist that feeling. The faster AI makes implementation, the more your value shifts to everything around it.

**VI:** Khi đã có trong tay một công cụ viết code tức thì, bạn rất dễ bị cám dỗ nhảy thẳng vào phần xây dựng, xem công việc thấu cảm và thiết kế như những thủ tục rườm rà. Hãy cưỡng lại cảm giác đó. AI càng giúp việc triển khai nhanh hơn, giá trị của bạn càng dịch chuyển sang mọi thứ xoay quanh nó.

> **EN:** The builders who thrive in this era won't be the ones who prompt the fastest. They will be the ones who frame problems clearly, who know what good looks like before they start, and who can tell the difference between code that runs and code that matters. The work starts now. Let's get into it.

**VI:** Những người xây dựng thành công trong kỷ nguyên này sẽ không phải là những người viết prompt nhanh nhất. Họ sẽ là những người định hình vấn đề rõ ràng, biết thế nào là tốt trước khi bắt tay vào làm, và phân biệt được giữa đoạn code chỉ chạy được với đoạn code thực sự có ý nghĩa. Công việc bắt đầu ngay bây giờ. Chúng ta cùng đi vào chi tiết nhé.
