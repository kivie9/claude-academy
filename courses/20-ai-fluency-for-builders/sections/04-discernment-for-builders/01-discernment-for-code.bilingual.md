# 4.1 — Discernment for code
**Tiêu đề (VI):** Năng lực đánh giá code
- **Khóa học:** AI Fluency for Builders · **Chương 4:** Discernment for builders
- **Link bài học gốc:** https://academy.claude.com/courses/ai-fluency-for-builders/discernment-for-code
- **Bản tiếng Anh nguyên gốc:** [`01-discernment-for-code.en.md`](./01-discernment-for-code.en.md)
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
> - *Evaluate AI-generated work across five lenses: correctness, quality, fit, experience, and responsibility*

**VI:** - *Đánh giá sản phẩm do AI tạo ra qua năm lăng kính: tính đúng đắn, chất lượng, mức độ phù hợp, trải nghiệm và tính trách nhiệm*

> **EN:**
> - *Raise your quality bar beyond "it works" by learning failure modes specific to AI-built products*

**VI:** - *Nâng tiêu chuẩn chất lượng vượt qua mức "chạy được" bằng cách nhận diện các kiểu lỗi đặc thù của sản phẩm do AI xây dựng*

> **EN:**
> - *Catch AI's predictable technical blind spots before they reach production*

**VI:** - *Phát hiện sớm những điểm mù kỹ thuật dễ đoán của AI trước khi sản phẩm lên môi trường production*

## Discernment for code
## Năng lực đánh giá code

> **EN:**
> *(5 minutes)*

**VI:** *(5 phút)*

> **EN:**
> When AI can spin up a working product in minutes, “working” stops being the bar. You’ll learn where AI-built products typically fail, the technical blind spots that surface in production but not in development, and how to build the taste that AI doesn’t have.

**VI:** Khi AI có thể dựng xong một sản phẩm chạy được chỉ trong vài phút, "chạy được" không còn là thước đo đủ tốt nữa. Bạn sẽ tìm hiểu những điểm mà sản phẩm do AI xây dựng thường thất bại, các điểm mù kỹ thuật chỉ lộ ra trên môi trường production chứ không phải lúc phát triển, và cách rèn luyện gu thẩm định mà AI không có.

> **EN:**
> [Embedded: iframe](https://www.youtube.com/embed/7J2-HzHs4c8)

**VI:** [Nhúng: iframe](https://www.youtube.com/embed/7J2-HzHs4c8)

> **EN:**
> The Five Lenses of Discernment

**VI:** Năm lăng kính đánh giá (Discernment)

> **EN:**
> Lens 1 is easy to test — run it and see. By Lens 5, you’re making judgment calls AI can’t make for you.

**VI:** Lăng kính 1 rất dễ kiểm chứng — chỉ cần chạy thử là thấy. Đến Lăng kính 5, bạn sẽ phải tự đưa ra những phán đoán mà AI không thể làm thay bạn.

> **EN:**
> Lens 1Functional Integrity
> Lens 2Production Readiness
> Lens 3Problem Fit
> Lens 4Experience Quality
> Lens 5Responsible Impact

**VI:** Lăng kính 1: Tính toàn vẹn chức năng
Lăng kính 2: Mức độ sẵn sàng cho production
Lăng kính 3: Mức độ phù hợp với bài toán
Lăng kính 4: Chất lượng trải nghiệm
Lăng kính 5: Tác động có trách nhiệm

> **EN:**
> Lens 1

**VI:** Lăng kính 1

> **EN:**
> Functional Integrity

**VI:** Tính toàn vẹn chức năng

> **EN:**
> Does it work?

**VI:** Nó có hoạt động đúng không?

> **EN:**
> ✓Produces correct output for real inputs, not just test data

**VI:** ✓ Tạo ra kết quả chính xác với dữ liệu đầu vào thực tế, không chỉ với dữ liệu thử nghiệm

> **EN:**
> Common AI failure

**VI:** Lỗi phổ biến của AI

> **EN:**
> Code that passes unit tests but breaks on real data the prompt never covered

**VI:** Code vượt qua các unit test nhưng lại hỏng khi gặp dữ liệu thực tế mà prompt chưa từng đề cập

#### Key takeaways
#### Điểm chính cần nhớ

> **EN:**
> - **Code that runs can still fail.** The default AI output is technically complete but often misses the point.

**VI:** - **Code chạy được vẫn có thể thất bại.** Đầu ra mặc định của AI về mặt kỹ thuật có thể đầy đủ, nhưng thường đi lệch khỏi mục tiêu thực sự.

> **EN:**
> - **AI has predictable blind spots** in concurrency, security, and anything that only breaks at scale.

**VI:** - **AI có những điểm mù dễ đoán** về xử lý đồng thời (concurrency), bảo mật và mọi vấn đề chỉ phát sinh khi hệ thống mở rộng quy mô.

> **EN:**
> - **Taste is a builder skill.** AI delivers functional. Making it worth using is on you.

**VI:** - **Gu thẩm định là kỹ năng của người xây dựng sản phẩm.** AI tạo ra thứ chạy được; biến nó thành thứ đáng dùng là trách nhiệm của bạn.

## Exercise
## Bài tập

### User testing the Clinic project
### Kiểm thử người dùng cho dự án Clinic

> **EN:**
> Put your build in front of a partner playing a patient or clinic admin — don’t explain, don’t help. Watch where they get confused, what they ignore, and what they wanted that you never built. Write down three things you’d change and which lens each falls under.

**VI:** Hãy đưa bản dựng của bạn cho một người bạn đồng hành đóng vai bệnh nhân hoặc quản trị viên phòng khám dùng thử — không giải thích, không trợ giúp. Quan sát xem họ lúng túng ở đâu, bỏ qua phần nào và mong muốn tính năng gì mà bạn chưa từng xây dựng. Ghi lại ba điểm bạn sẽ thay đổi và xác định xem mỗi điểm thuộc lăng kính nào.

## Lesson reflection
## Chiêm nghiệm sau bài học

> **EN:**
> - Which of the five lenses do you naturally apply, and which do you have to remind yourself to check?

**VI:** - Trong năm lăng kính trên, bạn thường áp dụng tự nhiên những lăng kính nào và phải tự nhắc mình kiểm tra những lăng kính nào?

> **EN:**
> - When AI produces something that isn’t good enough, what’s your instinct: fix it yourself, or describe it better?

**VI:** - Khi AI tạo ra kết quả chưa đủ tốt, phản xạ đầu tiên của bạn là gì: tự tay sửa lại hay mô tả yêu cầu rõ ràng hơn?

## What's next
## Bước tiếp theo

> **EN:**
> You’ve stress-tested the Clinic Wait Time Checker through the lenses you tend to skip. Next, you’ll look at the same tool through a different lens: how does it actually feel to use?

**VI:** Bạn vừa kiểm thử sức chịu đựng của công cụ Clinic Wait Time Checker qua những lăng kính mình thường bỏ qua. Tiếp theo, bạn sẽ nhìn nhận chính công cụ này qua một lăng kính khác: cảm giác thực tế khi sử dụng nó như thế nào?

#### Feedback
#### Góp ý

> **EN:**
> As you progress through the course, we'd love to hear from you about how you are using concepts from the course in your work, plus any feedback you may have. Share your feedback [here](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform?usp=header).

**VI:** Trong quá trình học khóa học này, chúng tôi rất mong nhận được chia sẻ từ bạn về cách bạn áp dụng các khái niệm đã học vào công việc, cũng như bất kỳ góp ý nào bạn muốn gửi gắm. Hãy chia sẻ phản hồi của bạn [tại đây](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform?usp=header).

#### Acknowledgments and license
#### Ghi nhận và giấy phép

> **EN:**
> *Copyright 2026 Anthropic. This course was developed in partnership with CodePath, building on the AI Fluency Framework developed by Prof. Rick Dakan (Ringling College of Art and Design) and Prof. Joseph Feller (University College Cork). Released under the CC BY-NC-SA 4.0 license.*

**VI:** *Bản quyền 2026 Anthropic. Khóa học này được phát triển với sự hợp tác của CodePath, dựa trên Khung năng lực sử dụng AI (AI Fluency Framework) do GS. Rick Dakan (Ringling College of Art and Design) và GS. Joseph Feller (University College Cork) xây dựng. Phát hành theo giấy phép CC BY-NC-SA 4.0.*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** You've now built something with AI. It runs. The tests pass. But so what?

**VI:** Giờ bạn đã dùng AI xây dựng được một sản phẩm rồi. Nó chạy được. Các bài test đều vượt qua. Nhưng rồi sao nữa?

> **EN:** Think about the project we've been building. Did it handle a scenario where a patient's estimated wait time suddenly jumps from 10 minutes to 90? Did it account and solve for different patient needs? Did it build in historical biases from the existing data? A working product and a good product are not always the same thing. And when AI can produce a working product in minutes, your ability to tell the difference becomes the most valuable skill in the room.

**VI:** Hãy nghĩ về dự án mà chúng ta đang xây dựng. Liệu nó có xử lý được tình huống thời gian chờ dự kiến của một bệnh nhân đột ngột nhảy từ 10 phút lên 90 phút không? Nó có tính đến và giải quyết được các nhu cầu khác nhau của từng bệnh nhân không? Nó có vô tình mang theo những thiên kiến lịch sử từ dữ liệu sẵn có không? Một sản phẩm chạy được và một sản phẩm tốt không phải lúc nào cũng giống nhau. Và khi AI có thể tạo ra một sản phẩm chạy được chỉ trong vài phút, khả năng phân biệt được hai điều đó trở thành kỹ năng giá trị nhất của bạn.

> **EN:** This module gives you a structure for that judgment. Five lenses and five questions to ask of anything that AI builds.

**VI:** Học phần này cung cấp cho bạn một khung tư duy cho sự phán đoán đó: năm lăng kính và năm câu hỏi cần đặt ra với bất kỳ thứ gì do AI xây dựng.

> **EN:** The first lens is functional integrity. Does it actually work? Bugs, errors, security holes. This is where most code review stops. It's necessary, but it's not close to sufficient.

**VI:** Lăng kính đầu tiên là tính toàn vẹn chức năng. Nó có thực sự hoạt động đúng không? Bug, lỗi, lỗ hổng bảo mật. Đây là điểm mà hầu hết các buổi review code thường dừng lại. Điều này là cần thiết, nhưng còn lâu mới đủ.

> **EN:** In our project example, AI built sound logic to display wait times, but did it account for patient priority? What about conflicting data points and determining which one to display? When building, consider the full gamut of functional tests: unit tests, integration tests, regression tests, edge cases, end-to-end.

**VI:** Trong dự án ví dụ của chúng ta, AI đã viết logic ổn để hiển thị thời gian chờ, nhưng nó có tính đến mức độ ưu tiên của bệnh nhân không? Còn trường hợp các điểm dữ liệu mâu thuẫn nhau thì sao, làm sao xác định nên hiển thị giá trị nào? Khi xây dựng, hãy cân nhắc đầy đủ các loại kiểm thử chức năng: unit test, integration test, regression test, các edge case (trường hợp biên) và kiểm thử end-to-end.

> **EN:** And here's a habit that matters. AI should be building tests alongside the code, not after it. When you prompt, ask it to write test cases in the very same pass, then build in regular checkpoints. A test suite that hasn't been run is not a safety net. It's just a false sense of security.

**VI:** Và đây là một thói quen rất quan trọng. AI nên viết test song song với code, chứ không phải viết sau. Khi viết prompt, hãy yêu cầu AI tạo các test case ngay trong cùng một lượt, rồi thiết lập các điểm kiểm tra định kỳ. Một bộ test chưa từng được chạy không phải là lưới an toàn; nó chỉ tạo ra cảm giác an tâm giả tạo.

> **EN:** The second lens is production readiness. Does it actually work well? Performance, scalability, reliability, what happens under load? What happens when hundreds of people try to refresh at the same time?

**VI:** Lăng kính thứ hai là mức độ sẵn sàng cho production. Nó có thực sự vận hành tốt không? Hiệu năng, khả năng mở rộng, độ tin cậy — điều gì sẽ xảy ra khi hệ thống chịu tải cao? Điều gì xảy ra khi hàng trăm người cùng làm mới trang một lúc?

> **EN:** AI has specific blind spots here. So how do you verify this in your building process? A few concrete moves: ask AI to stress test its own output, have it generate production scenarios, and check how the code handles them. Ask it explicitly, "What production assumptions does this code make?" You'll surface things that were missed in the first pass.

**VI:** AI có những điểm mù khá rõ ở khía cạnh này. Vậy bạn kiểm chứng điều đó trong quy trình xây dựng như thế nào? Có vài bước cụ thể: yêu cầu AI tự kiểm thử sức chịu đựng (stress test) đối với đầu ra của chính nó, bảo nó tạo ra các kịch bản thực tế trên môi trường production và kiểm tra xem code xử lý ra sao. Hãy hỏi thẳng: "Đoạn code này đang đưa ra những giả định nào về môi trường production?" Bạn sẽ phát hiện ra những vấn đề bị bỏ sót ở lượt đầu tiên.

> **EN:** In your project, did the code account for when the API call takes five seconds too long? Does the display freeze, show stale data, or fail gracefully? AI doesn't think about that. That's with you.

**VI:** Trong dự án của bạn, code có tính đến trường hợp một lời gọi API mất thêm tận năm giây mới phản hồi không? Giao diện lúc đó có bị đơ, hiển thị dữ liệu cũ hay xử lý lỗi một cách êm đẹp? AI không tự nghĩ đến chuyện đó đâu. Phần đó nằm ở bạn.

> **EN:** The third lens is problem fit. Is it the right thing? Does it solve the user's actual problem? Or the problem the user thinks they have? Those can diverge, as you saw in the last lesson.

**VI:** Lăng kính thứ ba là mức độ phù hợp với bài toán. Đó có phải là thứ thực sự cần làm không? Nó có giải quyết đúng vấn đề thực tế của người dùng, hay chỉ giải quyết vấn đề mà người dùng tưởng mình đang gặp? Hai thứ đó có thể khác nhau, như bạn đã thấy ở bài học trước.

> **EN:** The patient asked about wait times, and at face value AI can build an estimated wait time display, but what the patient really needed to know was if there was a pediatrician available in the next 20 minutes, so they could assess if their child's fever is critical or not. AI solved the stated problem, but you need to check whether that's the real problem.

**VI:** Bệnh nhân hỏi về thời gian chờ, và xét trên bề mặt, AI có thể dựng ngay màn hình hiển thị thời gian chờ ước tính. Nhưng điều bệnh nhân thực sự cần biết là liệu có bác sĩ nhi khoa nào rảnh trong 20 phút tới hay không, để họ đánh giá xem cơn sốt của con mình có nguy kịch không. AI đã giải quyết đúng vấn đề được nêu ra, nhưng bạn cần kiểm tra xem đó có phải là vấn đề cốt lõi thực sự hay không.

> **EN:** The fourth lens is experience quality. Is it actually good? Is the experience clear, intuitive, accessible?

**VI:** Lăng kính thứ tư là chất lượng trải nghiệm. Sản phẩm có thực sự tốt không? Trải nghiệm có rõ ràng, trực quan và dễ tiếp cận không?

> **EN:** AI doesn't have taste, it has patterns. It will give you a competent interface that no one enjoys using. For a clinical wait time tool, that's not just an aesthetic problem, it's a patient safety issue. It's your job as the builder to notice this, and translate it into something concrete and fixable. We'll talk more about Experience Discernment in the next lesson.

**VI:** AI không có gu thẩm mỹ hay sự tinh tế, nó chỉ có các khuôn mẫu (pattern). Nó sẽ tạo cho bạn một giao diện tạm ổn về mặt chức năng nhưng chẳng ai muốn dùng. Với một công cụ theo dõi thời gian chờ ở phòng khám, đó không chỉ là vấn đề thẩm mỹ mà còn là vấn đề an toàn cho bệnh nhân. Với vai trò người xây dựng sản phẩm, bạn cần nhận ra điều này và chuyển hóa nó thành những điểm cụ thể có thể chỉnh sửa được. Chúng ta sẽ nói sâu hơn về Đánh giá trải nghiệm (Experience Discernment) ở bài học tiếp theo.

> **EN:** The fifth lens is responsible impact. Is it responsible? Bias? Privacy? Unintended consequences? Who could this harm? What does it assume about the user that might not be true?

**VI:** Lăng kính thứ năm là tác động có trách nhiệm. Sản phẩm có trách nhiệm không? Có thiên kiến, rủi ro quyền riêng tư hay hệ quả ngoài ý muốn nào không? Nó có thể gây hại cho ai? Nó đang ngầm giả định điều gì về người dùng mà thực tế có thể không đúng?

> **EN:** Let's look back at the clinical wait time tool. Is the algorithm estimating wait times trained on historical data. If that data reflects existing bias, systemic inequities contributing to longer wait times for certain demographics, the model may reproduce that same pattern. It won't flag it, it will just display a number.

**VI:** Hãy nhìn lại công cụ ước tính thời gian chờ tại phòng khám. Thuật toán ước tính thời gian chờ có được huấn luyện trên dữ liệu lịch sử không? Nếu dữ liệu đó phản ánh những thiên kiến sẵn có — chẳng hạn sự bất bình đẳng mang tính hệ thống khiến một số nhóm nhân khẩu học phải chờ lâu hơn — thì mô hình có thể tái tạo lại chính khuôn mẫu đó. Nó sẽ không tự cảnh báo mà chỉ hiển thị một con số.

> **EN:** Build guardrails. Ask AI to name its bias as it builds. And most importantly, question all assumptions.

**VI:** Hãy xây dựng các rào chắn an toàn (guardrails). Yêu cầu AI chỉ ra các thiên kiến tiềm ẩn ngay trong quá trình xây dựng. Và quan trọng nhất là luôn đặt câu hỏi với mọi giả định.

> **EN:** Most engineering education stops at the first two lenses, but builders need all five. And here's what you'll find when you start applying them. The biggest problems are almost never at lens 1. AI is good at producing code that runs. It needs your oversight to produce a product that matters.

**VI:** Hầu hết các chương trình đào tạo kỹ thuật thường dừng lại ở hai lăng kính đầu tiên, nhưng người xây dựng sản phẩm cần cả năm lăng kính. Và khi bắt đầu áp dụng chúng, bạn sẽ nhận ra một điều: những vấn đề lớn nhất hầu như không bao giờ nằm ở Lăng kính 1. AI rất giỏi viết ra đoạn code chạy được, nhưng nó cần sự giám sát của bạn để tạo nên một sản phẩm thực sự có giá trị.

> **EN:** One more thing, when you find something that isn't good enough, notice your own instinct. Do you reach in and fix it yourself, or do you go back and describe better what you needed? Neither is wrong, but the pattern tells you something about how you're working with AI, and whether you're building Discernment, or just building.

**VI:** Thêm một điều nữa: khi bạn phát hiện ra thứ gì đó chưa đủ tốt, hãy để ý phản xạ của chính mình. Bạn xắn tay vào tự sửa, hay quay lại mô tả rõ hơn điều mình cần? Không có cách nào là sai cả, nhưng thói quen đó sẽ cho bạn thấy cách bạn đang làm việc cùng AI, và liệu bạn đang rèn luyện năng lực đánh giá (Discernment) hay chỉ đơn thuần là tạo ra sản phẩm.

> **EN:** Alright, it's time to apply these lenses. Let's go.

**VI:** Được rồi, đã đến lúc áp dụng những lăng kính này vào thực tế. Bắt đầu thôi!
