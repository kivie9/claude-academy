# 5.1 — Stand behind what you build
**Tiêu đề (VI):** Chịu trách nhiệm với sản phẩm bạn xây dựng
- **Khóa học:** AI Fluency for Builders · **Chương 5:** Tying it all together
- **Link bài học gốc:** https://academy.claude.com/courses/ai-fluency-for-builders/stand-behind-what-you-build
- **Bản tiếng Anh nguyên gốc:** [`01-stand-behind-what-you-build.en.md`](./01-stand-behind-what-you-build.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 45 minutes*

**VI:** *Thời lượng ước tính: 45 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau bài học này, bạn sẽ có thể:

> **EN:**
> - *Articulate what you own when you ship something AI helped build*

**VI:** - *Trình bày rõ những gì bạn chịu trách nhiệm khi phát hành (ship) sản phẩm có sự hỗ trợ xây dựng từ AI*

> **EN:**
> - *Identify the technical realities that surface at ship time and build feedback loops that catch them*

**VI:** - *Nhận diện các vấn đề kỹ thuật thực tế phát sinh khi phát hành và xây dựng vòng lặp phản hồi (feedback loop) để phát hiện chúng*

> **EN:**
> - *Make the call: ship it, fix it, or stop it*

**VI:** - *Đưa ra quyết định: phát hành, sửa lỗi hay dừng lại*

## Diligence & sharing your work
## Sự cẩn trọng (Diligence) & chia sẻ sản phẩm của bạn

> **EN:**
> *(3 minutes)*

**VI:** *(3 phút)*

> **EN:**
> Diligence in the builder model is full ownership: you’re responsible for the product from whether it should exist to whether it’s serving users after launch. This lesson covers what it means to ship, the technical realities AI won’t warn you about, why tests become your safety net the moment something is live, and the underrated skill of deprecating your own work.

**VI:** Sự cẩn trọng (Diligence) trong mô hình người xây dựng đồng nghĩa với việc làm chủ hoàn toàn: bạn chịu trách nhiệm cho sản phẩm từ việc nó có nên tồn tại hay không cho đến việc nó có đang phục vụ tốt người dùng sau khi ra mắt. Bài học này đề cập đến ý nghĩa thực sự của việc phát hành (ship), những thực tế kỹ thuật mà AI sẽ không cảnh báo trước cho bạn, lý do bài kiểm thử (test) trở thành lưới an toàn ngay khi sản phẩm đi vào vận hành, và kỹ năng thường bị đánh giá thấp: ngừng hỗ trợ (deprecate) chính sản phẩm của mình.

> **EN:**
> [Embedded: iframe](https://www.youtube.com/embed/wrgLtG-IHKk)

**VI:** [Nhúng: iframe](https://www.youtube.com/embed/wrgLtG-IHKk)

#### Key takeaways
#### Điểm chính cần nhớ

> **EN:**
> - **You own the outcome, not the output.** “AI wrote it” explains nothing and excuses nothing.

**VI:** - **Bạn chịu trách nhiệm cho kết quả cuối cùng (outcome), chứ không chỉ phần mã nguồn đầu ra (output).** “AI viết đấy” không giải thích được điều gì và cũng không phải cái cớ để thoái thác.

> **EN:**
> - **Shipping has its own technical vocabulary** (migrations, versioning, rate limits, feature flags) that AI will not surface unless you ask.

**VI:** - **Quá trình phát hành có những khái niệm kỹ thuật đặc thù riêng** (migrations, versioning, rate limits, feature flags) mà AI sẽ không tự đề cập trừ khi bạn chủ động hỏi.

> **EN:**
> - **Tests make post-launch iteration safe.** The test-first habit is why you can keep changing things confidently.

**VI:** - **Kiểm thử giúp việc cải tiến sau khi ra mắt trở nên an toàn.** Thói quen viết test trước là lý do giúp bạn tự tin liên tục thay đổi sản phẩm.

> **EN:**
> - **Prototype freely, ship selectively.** Cheap code creates value only when paired with honest evaluation.

**VI:** - **Tạo nguyên mẫu (prototype) thoải mái, nhưng phát hành có chọn lọc.** Mã nguồn được tạo ra nhanh chóng và ít tốn kém chỉ thực sự tạo ra giá trị khi đi kèm với đánh giá trung thực.

> **EN:**
> - **Access is a design decision.** Check who your assumptions exclude before you call something shipped.

**VI:** - **Khả năng tiếp cận là một quyết định thiết kế.** Hãy kiểm tra xem những giả định của bạn đang bỏ sót nhóm người dùng nào trước khi coi sản phẩm là đã sẵn sàng phát hành.

## Exercise
## Bài tập

### Ship the Clinic app
### Phát hành ứng dụng Clinic

> **EN:**
> Shipping is where diligence becomes real — before you deploy, answer each of these honestly.

**VI:** Phát hành là lúc sự cẩn trọng được kiểm chứng thực tế — trước khi triển khai (deploy), hãy trả lời trung thực từng câu hỏi sau.

> **EN:**
> Once you’ve worked through these, deploy your app or host it as a prototype, share it with three real users, and make one iteration based on what you learn, with tests that verify the change.

**VI:** Sau khi hoàn thành các câu hỏi này, hãy triển khai ứng dụng hoặc chạy nó dưới dạng prototype, chia sẻ với ba người dùng thực tế, rồi thực hiện một vòng cải tiến dựa trên những gì bạn học được, kèm theo các bài test xác minh thay đổi đó.

> **EN:**
> - **Understanding** — Can you explain what your code does, not just what it should do?

**VI:** - **Hiểu rõ mã nguồn (Understanding)** — Bạn có thể giải thích mã nguồn của mình đang thực sự làm gì, chứ không chỉ là nó đáng lẽ phải làm gì không?

> **EN:**
> - **Testing** — Do your acceptance tests still pass? Have you tested edge cases — closed clinic, missing data, zero wait time?

**VI:** - **Kiểm thử (Testing)** — Các bài acceptance test (kiểm thử chấp nhận) của bạn có còn vượt qua (pass) hết không? Bạn đã kiểm thử các trường hợp biên (edge case) — phòng khám đóng cửa, thiếu dữ liệu, thời gian chờ bằng 0 — chưa?

> **EN:**
> - **Access** — Who does your build not serve well?

**VI:** - **Khả năng tiếp cận (Access)** — Sản phẩm bạn xây dựng hiện chưa phục vụ tốt những đối tượng nào?

> **EN:**
> - **Responsibility** — Could this output be misread or misused? Have you been transparent about AI’s role?

**VI:** - **Trách nhiệm (Responsibility)** — Kết quả đầu ra này có thể bị hiểu nhầm hoặc sử dụng sai mục đích không? Bạn đã minh bạch về vai trò của AI chưa?

> **EN:**
> - **Feedback loop** — How will you know if it’s working after it ships?

**VI:** - **Vòng lặp phản hồi (Feedback loop)** — Làm thế nào bạn biết sản phẩm có đang hoạt động ổn định sau khi phát hành?

## Lesson reflection
## Chiêm nghiệm sau bài học

> **EN:**
> - How has your thinking about AI integration changed from the beginning of this course?

**VI:** - Tư duy của bạn về việc tích hợp AI đã thay đổi như thế nào kể từ đầu khóa học đến nay?

> **EN:**
> - What’s one thing you’ll do differently in your work with AI based on what you’ve learned?

**VI:** - Dựa trên những gì đã học, đâu là một điều bạn sẽ làm khác đi khi làm việc cùng AI?

## What's next
## Bước tiếp theo

> **EN:**
> You’ve built, evaluated, and shipped the Clinic Wait Time Checker. In the final lesson, you’ll bring the full 4D Framework together and leave with a real task already in motion.

**VI:** Bạn đã xây dựng, đánh giá và phát hành ứng dụng Clinic Wait Time Checker (Kiểm tra thời gian chờ phòng khám). Ở bài học cuối cùng, bạn sẽ tổng hợp toàn bộ Khung 4D (4D Framework) và bắt tay ngay vào triển khai một tác vụ thực tế.

#### Feedback
#### Góp ý

> **EN:**
> As you progress through the course, we’d love to hear from you about how you are using concepts from the course in your work, plus any feedback you may have. Share your feedback [here](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform?usp=header).

**VI:** Trong quá trình học, chúng tôi rất mong nhận được chia sẻ của bạn về cách bạn áp dụng các khái niệm từ khóa học vào công việc, cũng như bất kỳ góp ý nào bạn có. Hãy gửi phản hồi của bạn [tại đây](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform?usp=header).

#### Acknowledgments and license
#### Ghi nhận và giấy phép

> **EN:**
> *Copyright 2026 Anthropic. This course was developed in partnership with CodePath, building on the AI Fluency Framework developed by Prof. Rick Dakan (Ringling College of Art and Design) and Prof. Joseph Feller (University College Cork). Released under the CC BY-NC-SA 4.0 license.*

**VI:** *Bản quyền 2026 thuộc về Anthropic. Khóa học này được phát triển với sự hợp tác cùng CodePath, dựa trên Khung năng lực AI (AI Fluency Framework) do Giáo sư Rick Dakan (Ringling College of Art and Design) và Giáo sư Joseph Feller (University College Cork) xây dựng. Phát hành theo giấy phép CC BY-NC-SA 4.0.*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** Hi there, my name is Martina, and I'm an engineer at Anthropic. Throughout this course, you've delegated, described, and discerned. You have a clinic app that works. It's almost time to ship it.

**VI:** Xin chào, tôi là Martina, kỹ sư tại Anthropic. Xuyên suốt khóa học này, bạn đã thực hành giao việc (Delegation), mô tả (Description) và đánh giá phản biện (Discernment). Bạn đã có một ứng dụng phòng khám chạy được. Giờ gần như đã đến lúc phát hành nó rồi.

> **EN:** In the 4D Framework, Diligence means taking responsibility for what you build with AI. Essentially, making sure your use of AI is transparent, ethical, and accountable. This includes being transparent about your AI use and disclosing it, taking ownership of the outputs that AI creates, verifying work before you ship, considering the impact of what you built on others, and honoring policies, privacy, and professional standards that govern AI use in your organization or industry. Rather than tell you what to value, I'm going to show you what Diligence looks like in my day-to-day as an engineer.

**VI:** Trong Khung 4D (4D Framework), Diligence (Sự cẩn trọng) nghĩa là chịu trách nhiệm cho những gì bạn xây dựng cùng AI. Về cơ bản, điều này đòi hỏi bạn đảm bảo việc sử dụng AI của mình minh bạch, có đạo đức và có trách nhiệm giải trình. Cụ thể là minh bạch và công khai việc sử dụng AI, làm chủ những kết quả đầu ra mà AI tạo ra, kiểm chứng kỹ lưỡng trước khi phát hành, cân nhắc tác động của sản phẩm đối với người khác, đồng thời tuân thủ các chính sách, quyền riêng tư và tiêu chuẩn nghề nghiệp quản lý việc dùng AI trong tổ chức hoặc ngành của bạn. Thay vì chỉ nói suông về những giá trị bạn nên coi trọng, tôi sẽ cho bạn thấy Diligence diễn ra như thế nào trong công việc kỹ sư hằng ngày của mình.

> **EN:** With AI, you can end up being the owner of code you didn't write. Diligence is how you catch up to your own code. Understand it, stress it, test it, and put the systems in place that catch what you miss. For me, that comes down to three habits.

**VI:** Với AI, bạn có thể rơi vào tình huống trở thành người chịu trách nhiệm cho đoạn mã mà mình không tự viết. Diligence chính là cách bạn theo kịp chính mã nguồn của mình: hiểu nó, kiểm tra áp lực (stress test), viết test cho nó và thiết lập các hệ thống giúp phát hiện những gì bạn bỏ sót. Với tôi, điều đó gói gọn trong ba thói quen.

> **EN:** When you're writing code yourself, it becomes apparent as you go that there are things you hadn't thought of. Some edge case, some decision you hadn't realized needed to be made. With AI, sometimes those end up getting decided without ever being surfaced to you. So I try to recreate that step on purpose, get those questions out in the open where I can actually weigh in. When an edge case pops into my head, I'll just say to the model, like, "Can you double check that users can't view other users' files?" After Claude builds something substantial, I ask directly, "What assumptions and trade-offs did you make?" What security risks should I be aware of? That ensures that you're looped in on the important decisions.

**VI:** Khi tự tay viết code, càng làm bạn càng dễ nhận ra những thứ trước đó mình chưa nghĩ tới — một trường hợp biên (edge case) nào đó, hay một quyết định mà bạn chưa nhận ra là cần phải chốt. Còn với AI, đôi khi những điều đó được tự động quyết định ngầm mà không hề báo lại cho bạn. Vì vậy, tôi cố ý tái hiện lại bước đó, đưa các câu hỏi ra ánh sáng để bản thân thực sự được tham gia cân nhắc. Khi một edge case nảy ra trong đầu, tôi sẽ nói thẳng với model kiểu như: "Bạn kiểm tra lại giúp tôi xem người dùng có thể xem nhầm tệp của người dùng khác không nhé?" Sau khi Claude xây dựng một phần lớn tính năng, tôi hỏi trực tiếp: "Bạn đã đưa ra những giả định và đánh đổi (trade-off) nào?" Hay: "Tôi cần lưu ý những rủi ro bảo mật nào?" Điều này đảm bảo bạn luôn nắm bắt và tham gia vào các quyết định quan trọng.

> **EN:** When Claude writes most of a pull request, I make sure to say so in the Description, not as a disclaimer, as information. This is relevant because AI makes a different shape of mistake than humans do. Deprecated APIs used confidently, code that's locally clean but inconsistent with the codebase, invented behavior for cases you never specified. A reviewer who knows that can better tailor their review.

**VI:** Khi Claude viết phần lớn nội dung của một pull request, tôi luôn ghi rõ điều đó trong phần mô tả (Description) — không phải để thoái thác trách nhiệm, mà để cung cấp thông tin hữu ích. Điều này rất quan trọng vì lỗi của AI có dạng khác với lỗi của con người: dùng các API đã lỗi thời (deprecated) một cách đầy tự tin, viết code trông rất gọn gàng ở phạm vi cục bộ nhưng lại thiếu nhất quán với toàn bộ codebase, hoặc tự bịa ra hành vi cho những trường hợp bạn chưa từng chỉ định. Người review (reviewer) khi biết điều này sẽ điều chỉnh cách rà soát phù hợp hơn.

> **EN:** It's easy to feel out of your depth when AI does the building. You can end up with working code you don't understand, which wasn't really possible before. But it's not that you can't understand it, it's just a separate step now, and AI can help with that too. Claude is more than happy to sit with you and patiently explain. It takes a bit of time, but that's what puts you back in the loop.

**VI:** Bạn rất dễ cảm thấy choáng ngợp hoặc mất kiểm soát khi để AI trực tiếp xây dựng. Bạn có thể có trong tay đoạn code chạy được nhưng mình lại không hiểu nó, điều mà trước đây gần như không thể xảy ra. Tuy nhiên, không phải là bạn không thể hiểu được nó — chỉ là giờ đây việc tìm hiểu trở thành một bước tách biệt riêng, và AI cũng có thể hỗ trợ bạn ở bước này. Claude luôn sẵn lòng đồng hành và kiên nhẫn giải thích cho bạn. Việc này tốn thêm chút thời gian, nhưng đó chính là cách đưa bạn trở lại vòng kiểm soát.

> **EN:** Here's the thing, the engineering best practices that existed before AI still apply after, maybe even more so, because now you're shipping faster, and you understand a smaller fraction of what you shipped. Tests are still the easiest way to make sure you don't break something while moving this fast. A solid test suite pins down the behavior you care about, so you can keep iterating without fear.

**VI:** Vấn đề là thế này: những nguyên tắc kỹ thuật chuẩn mực (engineering best practices) vốn có trước thời đại AI thì sau khi có AI vẫn hoàn toàn giữ nguyên giá trị, thậm chí còn quan trọng hơn nữa, vì giờ đây bạn phát hành nhanh hơn nhưng lại hiểu một phần nhỏ hơn trong những gì mình đưa ra. Kiểm thử vẫn là cách dễ nhất để đảm bảo bạn không làm hỏng thứ gì khi di chuyển với tốc độ cao như vậy. Một bộ test suite vững chắc sẽ khóa chặt các hành vi quan trọng, giúp bạn yên tâm cải tiến liên tục mà không phải lo sợ.

> **EN:** Observability hasn't gone anywhere either. Some things only show up when real users have it: so you want logs, error tracking, dashboards. You find out from your own data, not from a user email. And feature flags remain useful for when something does slip through. Having these safety nets in place is what lets you move fast safely.

**VI:** Khả năng quan sát hệ thống (observability) cũng vẫn giữ nguyên vai trò thiết yếu. Có những lỗi chỉ bộc lộ khi người dùng thật sử dụng: vì thế bạn cần có log, công cụ theo dõi lỗi (error tracking) và dashboard. Hãy phát hiện sự cố từ chính dữ liệu của bạn, chứ đừng đợi đến lúc nhận được email phàn nàn từ người dùng. Và feature flag vẫn luôn hữu ích mỗi khi có lỗi lọt qua khâu kiểm tra. Có sẵn những lưới an toàn này chính là điều giúp bạn đi nhanh mà vẫn an toàn.

> **EN:** Verification, transparency, understanding. Tests on one end, observability on the other. None of this is new to engineering. AI is just a new tool under your belt to get there.

**VI:** Kiểm chứng, minh bạch và thấu hiểu. Một đầu là kiểm thử, đầu kia là khả năng quan sát hệ thống. Không điều nào trong số này là mới mẻ với ngành kỹ thuật phần mềm. AI chỉ đơn giản là một công cụ mới trong bộ kỹ năng của bạn để đạt được những điều đó.
