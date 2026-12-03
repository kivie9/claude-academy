# 3.2 — Description & building great things
**Tiêu đề (VI):** Mô tả & xây dựng những sản phẩm tuyệt vời
- **Khóa học:** AI Fluency for Builders · **Chương 3:** The 4D framework for builders
- **Link bài học gốc:** https://academy.claude.com/courses/ai-fluency-for-builders/description-building-great-things
- **Bản tiếng Anh nguyên gốc:** [`02-description-and-building-great-things.en.md`](./02-description-and-building-great-things.en.md)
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
> - *Translate a user need to precise AI instruction using the Description Chain*

**VI:** - *Chuyển hóa nhu cầu người dùng thành chỉ dẫn chính xác cho AI bằng Chuỗi Mô tả (Description Chain)*

> **EN:**
> - *Spot when a description failure cascades and trace it back to the link that broke*

**VI:** - *Nhận diện khi lỗi mô tả gây hiệu ứng dây chuyền và truy ngược về mắt xích đã đứt gãy*

> **EN:**
> - *Express intent through tests that tell AI exactly what success looks like*

**VI:** - *Diễn đạt ý định thông qua các bài kiểm thử (test) cho AI biết chính xác kết quả thành công là gì*

## Describing what users need
## Mô tả những gì người dùng cần

> **EN:**
> *(5 minutes)*

**VI:** *(5 phút)*

> **EN:**
> Most AI training teaches you to write better prompts. That’s necessary but not sufficient for building great products. This lesson maps the full Description Chain: the path from a messy human need to a precise instruction AI can act on, with the builder as the translator at every step.

**VI:** Phần lớn các khóa đào tạo AI chỉ dạy bạn cách viết prompt tốt hơn. Điều đó là cần thiết nhưng chưa đủ để xây dựng những sản phẩm xuất sắc. Bài học này phác họa trọn vẹn Chuỗi Mô tả (Description Chain): hành trình từ một nhu cầu ngổn ngang của con người thành chỉ dẫn chính xác mà AI có thể thực thi, trong đó người xây dựng đóng vai trò là người biên dịch ở mọi bước.

> **EN:**
> [Embedded: iframe](https://www.youtube.com/embed/wotzFHTKQ9Q)

**VI:** [Nhúng: iframe](https://www.youtube.com/embed/wotzFHTKQ9Q)

#### Key takeaways
#### Điểm chính cần nhớ

> **EN:**
> - The **Description Chain** connects user voice to requirement to technical spec to AI instruction. Prompt engineering is only one link.

**VI:** - **Chuỗi Mô tả (Description Chain)** kết nối tiếng nói người dùng với yêu cầu sản phẩm, đặc tả kỹ thuật và chỉ dẫn cho AI. Prompt engineering chỉ là một mắt xích trong đó.

> **EN:**
> - **The builder is the translator** at every step. AI cannot hear what the user did not say.

**VI:** - **Người xây dựng là người biên dịch** ở mọi bước. AI không thể nghe được những điều người dùng không nói ra.

> **EN:**
> - **Code that works but the product doesn’t** is a description failure. Find which link broke upstream.

**VI:** - **Code chạy được nhưng sản phẩm thì không** chính là lỗi mô tả. Hãy tìm xem mắt xích nào ở thượng nguồn đã bị đứt.

> **EN:**
> - **Tests are the most precise form of description.** A passing test with an unhappy user means you described the wrong intent.

**VI:** - **Test là hình thức mô tả chính xác nhất.** Một bài test đạt nhưng người dùng vẫn không hài lòng nghĩa là bạn đã mô tả sai ý định.

> **EN:**
> - Every step involves **judgment calls** the previous phase did not make for you.

**VI:** - Mỗi bước đều đòi hỏi **những phán đoán chuyên môn** mà giai đoạn trước chưa đưa ra thay cho bạn.

## Exercise
## Bài tập thực hành

### The Clinic Wait Time Project, Part 2
### Dự án Thời gian chờ tại Phòng khám, Phần 2

> **EN:**
> You’re picking up exactly where the last lesson left off. Pull out your problem brief, your delegation plan, and your acceptance tests.

**VI:** Bạn sẽ tiếp tục ngay từ điểm dừng của bài học trước. Hãy lấy ra bản tóm tắt vấn đề (problem brief), kế hoạch ủy thác (delegation plan) và các bài kiểm thử chấp nhận (acceptance test) của bạn.

### Step 1: Write the product requirement
### Bước 1: Viết yêu cầu sản phẩm

> **EN:**
> One paragraph. Take the user need from your problem brief and scope it into something measurable. Every adjective should be a decision you can defend. If you write “fast,” write how fast. If you write “simple,” describe what simple means for a patient checking from a phone in a parking lot.

**VI:** Viết trong một đoạn văn. Hãy lấy nhu cầu người dùng từ bản tóm tắt vấn đề và định phạm vi thành những tiêu chí đo lường được. Mỗi tính từ bạn dùng phải tương ứng với một quyết định có thể bảo vệ được. Nếu bạn viết “nhanh”, hãy nêu rõ nhanh đến mức nào. Nếu bạn viết “đơn giản”, hãy mô tả cụ thể đơn giản có nghĩa là gì đối với một bệnh nhân đang tra cứu bằng điện thoại ngay tại bãi đỗ xe.

### Step 2: Write the technical spec
### Bước 2: Viết đặc tả kỹ thuật

> **EN:**
> Half a page. Describe what gets built and how it’s structured. Name the pieces. Name how they talk to each other. Use AI in augmentation mode here: share your product requirement, ask it to propose a technical approach, then push back on anything that doesn’t fit your constraints.

**VI:** Viết khoảng nửa trang. Hãy mô tả những gì sẽ được xây dựng và cấu trúc của nó. Gọi tên các thành phần và cách chúng giao tiếp với nhau. Ở bước này, hãy dùng AI theo chế độ hỗ trợ tăng cường (augmentation mode): chia sẻ yêu cầu sản phẩm của bạn, nhờ AI đề xuất phương án kỹ thuật, rồi phản biện lại bất kỳ điểm nào không phù hợp với các ràng buộc của bạn.

### Step 3: Tighten your tests
### Bước 3: Siết chặt các bài test

> **EN:**
> Revisit your acceptance tests from the previous lesson. Rewrite them so each one is something code could pass or fail. Add at least two edge cases: what happens when the clinic is closed, when there’s no data, when the wait time is zero.

**VI:** Xem lại các bài kiểm thử chấp nhận từ bài học trước. Viết lại sao cho mỗi bài test đều là một tiêu chí mà code có thể kiểm tra đạt hoặc không đạt. Bổ sung ít nhất hai trường hợp biên (edge case): điều gì xảy ra khi phòng khám đóng cửa, khi không có dữ liệu, và khi thời gian chờ bằng 0.

### Step 4: Write your AI prompts and build
### Bước 4: Viết prompt cho AI và xây dựng sản phẩm

> **EN:**
> Write the instructions that turn your spec into working code. Include your constraints, your stack choices, and your tests. Build the first version.

**VI:** Viết các chỉ dẫn để biến bản đặc tả thành code chạy được. Đưa vào đầy đủ các ràng buộc, lựa chọn tech stack và các bài test của bạn. Sau đó, xây dựng phiên bản đầu tiên.

### Step 5: Demo it
### Bước 5: Chạy thử nghiệm (Demo)

> **EN:**
> Find a partner. They play a clinic patient — they’ve got a sick kid and ten minutes. Hand them your build and watch them use it. Don’t explain anything. Don’t help.

**VI:** Tìm một người đồng hành đóng vai bệnh nhân đến phòng khám — họ đang có con nhỏ bị ốm và chỉ có mười phút. Đưa cho họ sản phẩm bạn vừa xây dựng và quan sát cách họ sử dụng. Đừng giải thích bất cứ điều gì. Cũng đừng hỗ trợ.

> **EN:**
> Did the tests pass? Is the patient satisfied? If those answers don’t match, which link in the chain would you go back to?

**VI:** Các bài test có đạt không? Bệnh nhân có hài lòng không? Nếu hai câu trả lời đó không khớp nhau, bạn sẽ quay lại xem xét mắt xích nào trong chuỗi?

## Lesson reflection
## Chiêm nghiệm sau bài học

> **EN:**
> - Which translation in the Description Chain feels most natural? Which do you tend to rush through?

**VI:** - Bước chuyển đổi nào trong Chuỗi Mô tả mang lại cảm giác tự nhiên nhất với bạn? Bước nào bạn thường có xu hướng làm qua loa cho nhanh?

> **EN:**
> - In your Clinic demo, where was the biggest gap between what you intended and what your partner experienced?

**VI:** - Trong buổi demo dự án Phòng khám, khoảng cách lớn nhất giữa điều bạn dự định và trải nghiệm thực tế của người đóng vai bệnh nhân nằm ở đâu?

## What's next
## Bước tiếp theo

> **EN:**
> In the next lesson, we move from description to discernment. You’ve built something and the code runs — now the question is whether it’s actually good.

**VI:** Trong bài học tiếp theo, chúng ta sẽ chuyển từ năng lực mô tả (description) sang năng lực thẩm định (discernment). Bạn đã xây dựng xong sản phẩm và code đã chạy — câu hỏi tiếp theo là liệu sản phẩm đó có thực sự tốt hay không.

#### Feedback
#### Góp ý

> **EN:**
> As you progress through the course, we’d love to hear from you about how you are using concepts from the course in your work, plus any feedback you may have. Share your feedback [here](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform?usp=header).

**VI:** Trong quá trình học khóa học này, chúng tôi rất mong nhận được chia sẻ từ bạn về cách bạn áp dụng các khái niệm trong khóa học vào công việc, cũng như mọi góp ý khác. Hãy gửi phản hồi của bạn [tại đây](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform?usp=header).

#### Acknowledgments and license
#### Ghi nhận và giấy phép

> **EN:**
> *Copyright 2026 Anthropic. This course was developed in partnership with CodePath, building on the AI Fluency Framework developed by Prof. Rick Dakan (Ringling College of Art and Design) and Prof. Joseph Feller (University College Cork). Released under the CC BY-NC-SA 4.0 license.*

**VI:** *Bản quyền 2026 thuộc về Anthropic. Khóa học này được phát triển với sự hợp tác cùng CodePath, dựa trên Khung Năng lực Sử dụng AI (AI Fluency Framework) do GS. Rick Dakan (Ringling College of Art and Design) và GS. Joseph Feller (University College Cork) xây dựng. Phát hành theo giấy phép CC BY-NC-SA 4.0.*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** So in the last module, you spent real time understanding the problem before touching any tools. You wrote the problem brief. You wrote acceptance tests. You decided what you keep, and then what you delegate to AI. But now, you have to turn all of that into something, something that AI can actually act on.

**VI:** Ở học phần trước, bạn đã dành thời gian nghiêm túc để thấu hiểu vấn đề trước khi chạm vào bất kỳ công cụ nào. Bạn đã viết bản tóm tắt vấn đề. Bạn đã viết các bài kiểm thử chấp nhận. Bạn đã quyết định phần nào mình tự giữ lại và phần nào ủy thác cho AI. Nhưng giờ đây, bạn phải biến toàn bộ những thứ đó thành một thứ cụ thể — thứ mà AI thực sự có thể hành động dựa trên đó.

> **EN:** Most AI training treats 'Description' as prompt engineering. We're going to approach this task differently by considering all the aspects of Description that will help you solve the problem you've clearly defined. Description is a high-level competency that will remain relevant, outlasting tips and tricks that may change from model to model.

**VI:** Phần lớn các chương trình đào tạo AI xem “Mô tả” (Description) đồng nghĩa với prompt engineering. Chúng ta sẽ tiếp cận nhiệm vụ này theo cách khác, bằng việc xem xét toàn bộ các khía cạnh của việc Mô tả giúp bạn giải quyết bài toán mà mình đã định nghĩa rõ ràng. Mô tả là một năng lực cấp cao có giá trị bền vững, tồn tại lâu dài hơn nhiều so với các mẹo vặt vốn có thể thay đổi từ model này sang model khác.

> **EN:** Recall the six capabilities in the builder's toolkit. Before implementation, we have to define the user need. Here's the full picture. Four steps directly tied to the capabilities in your toolkit, with the builder as the translator and the heart of each step. Let's use the project you're already working on.

**VI:** Hãy nhớ lại sáu năng lực trong bộ công cụ của người xây dựng. Trước khi triển khai, chúng ta phải xác định nhu cầu người dùng. Đây là bức tranh toàn cảnh: bốn bước gắn trực tiếp với các năng lực trong bộ công cụ của bạn, với người xây dựng đóng vai trò người biên dịch và là trung tâm của từng bước. Hãy cùng áp dụng ngay vào dự án bạn đang thực hiện.

> **EN:** The first step is user voice. This is what a real person actually says. For example, "I want to see wait times before I go to the clinic." Notice the tone, the emotion. It carries context the speaker didn't say out loud. That it's been two hours already. They have a kid in the car, and they're deciding between this clinic and urgent care across town. Use your own empathy to connect and observe with what goes unsaid by the user.

**VI:** Bước đầu tiên là tiếng nói người dùng (user voice). Đây là những gì một người thật sự thốt ra. Ví dụ: “Tôi muốn xem thời gian chờ trước khi đến phòng khám.” Hãy chú ý đến giọng điệu và cảm xúc đằng sau đó. Nó mang theo những bối cảnh mà người nói không nói thành lời: rằng họ đã phải chờ đợi hai tiếng đồng hồ rồi, họ đang có con nhỏ ngồi trong xe, và họ đang phân vân giữa phòng khám này với khoa cấp cứu ở đầu bên kia thành phố. Hãy dùng sự đồng cảm của chính bạn để kết nối và quan sát những điều chưa được người dùng nói ra.

> **EN:** User voice is just raw material. It's true, and it's not yet buildable. So the second part is product requirement. This is where you take that raw user need, and you scope it into something measurable. Patients, for example, can view estimated wait times via a mobile-friendly webpage, perhaps updated every five minutes. You see what you did there? You've made decisions. Mobile-friendly, not an app. Estimated, not exact. Every five minutes, not real time. Each is a key judgment call that you made based on what you learned in your own empathy work. Ensuring that there are very clear, concrete criteria helps the AI do its job better when it gets to the implementation step.

**VI:** Tiếng nói người dùng mới chỉ là nguyên liệu thô. Nó chân thực, nhưng chưa thể đem đi lập trình ngay được. Vì vậy, phần thứ hai là yêu cầu sản phẩm (product requirement). Đây là lúc bạn lấy nhu cầu thô đó của người dùng và thu gọn phạm vi thành thứ đo lường được. Chẳng hạn: bệnh nhân có thể xem thời gian chờ ước tính qua một trang web thân thiện với di động, được cập nhật mỗi năm phút. Bạn thấy mình vừa làm gì không? Bạn đã đưa ra các quyết định. Thân thiện với di động, chứ không phải một ứng dụng riêng. Ước tính, chứ không phải chính xác tuyệt đối. Cập nhật mỗi năm phút, chứ không phải theo thời gian thực. Mỗi lựa chọn đều là một phán đoán quan trọng bạn đưa ra dựa trên những gì bạn thấu hiểu được từ quá trình đồng cảm. Việc đảm bảo có các tiêu chí rõ ràng và cụ thể sẽ giúp AI làm tốt hơn công việc của mình khi bước vào giai đoạn triển khai.

> **EN:** The third piece is the technical spec. Now you're getting into the real building. A web app, for example, that pulls a clinic API for wait data and displays it with a responsive UI, refreshing on a five minute interval. That is implementable. An engineer could actually read that and start building. So could an AI. But notice it still leaves room. Which stack? How errors get handled? What happens when the API goes down?

**VI:** Mảnh ghép thứ ba là đặc tả kỹ thuật (technical spec). Lúc này bạn đã thực sự bước vào giai đoạn xây dựng. Ví dụ: một ứng dụng web gọi API của phòng khám để lấy dữ liệu thời gian chờ, hiển thị bằng giao diện responsive và tự động làm mới theo chu kỳ năm phút. Mô tả đó có thể triển khai được ngay. Một kỹ sư hoàn toàn có thể đọc nó và bắt tay vào xây dựng. AI cũng vậy. Tuy nhiên, hãy lưu ý rằng nó vẫn còn những khoảng trống: dùng tech stack nào? Xử lý lỗi ra sao? Điều gì xảy ra khi API gặp sự cố?

> **EN:** The fourth step is AI instruction. Specific, contextualized with constraints, and edge cases clearly defined. The stack you're using and the shape of the data. What to do when there's no data. The test that it has to pass. It's critical that you give the AI specific things it can verify. This helps it work more effectively, and for longer.

**VI:** Bước thứ tư là chỉ dẫn cho AI (AI instruction). Cụ thể, gắn với ngữ cảnh cùng các ràng buộc và các trường hợp biên (edge case) được định nghĩa rõ ràng. Stack bạn sử dụng và cấu trúc dữ liệu ra sao. Cần làm gì khi không có dữ liệu. Những bài test mà code phải vượt qua. Điều cốt yếu là bạn phải cung cấp cho AI những tiêu chí cụ thể để nó tự kiểm chứng. Điều này giúp AI làm việc hiệu quả hơn và duy trì chất lượng lâu hơn.

> **EN:** So here's why this matters. Builders who think about carefully describing all aspects of the problem get the best results with AI. The more thoughtful the Description, the better the output. AI can't hear what the user didn't say. AI can't decide that estimated is the right requirement, because exact times would make the clinic staff anxious about being held to them. It can't know that responsiveness matters because patients are checking wait times while they're en route. You know those things. Your job is to carry them intact as you describe what you need to the AI.

**VI:** Đây là lý do tại sao điều này lại quan trọng. Những người xây dựng chịu khó suy nghĩ kỹ lưỡng để mô tả mọi khía cạnh của vấn đề sẽ thu được kết quả tốt nhất từ AI. Mô tả càng thấu đáo, đầu ra càng chất lượng. AI không thể nghe được những điều người dùng không nói ra. AI không thể tự quyết định rằng “ước tính” mới là yêu cầu phù hợp, bởi vì đưa ra thời gian chính xác tuyệt đối sẽ khiến nhân viên phòng khám áp lực vì bị ràng buộc vào con số đó. AI cũng không thể tự biết giao diện responsive lại quan trọng vì bệnh nhân đang tra cứu thời gian chờ ngay trên đường di chuyển. Chính bạn là người biết những điều đó. Nhiệm vụ của bạn là truyền tải trọn vẹn chúng khi mô tả những gì bạn cần cho AI.

> **EN:** Sometimes the translation breaks, and when it does, you get a specific type of failure. Code that works, but the product doesn't. The test might pass, but the user is still frustrated. That's not a bug, that's a Description failure, and it usually lives upstream of the prompt.

**VI:** Đôi khi quá trình chuyển ngữ này bị đứt gãy, và khi đó, bạn sẽ gặp một dạng thất bại rất đặc trưng: code vẫn chạy đúng, nhưng sản phẩm thì không dùng được. Các bài test có thể vượt qua hết, nhưng người dùng vẫn bực bội. Đó không phải là bug kỹ thuật, đó là lỗi mô tả, và nguyên nhân thường nằm ở các bước trước khi viết prompt.

> **EN:** So a big part of your job as a builder is actually forensic. When the thing you built misses the mark, you trace it back. Was it a user understanding failure, where you never really heard what they needed in the first place? Was it a requirement failure, where you heard them, but then you scoped it wrong? Was it a spec failure, where the requirement was actually right, but the technical translation lost something? Or a prompt failure, where everything upstream was solid, and you just instructed the AI poorly?

**VI:** Vì vậy, một phần lớn công việc của người xây dựng thực chất giống như điều tra truy vết. Khi thứ bạn tạo ra không đạt kỳ vọng, bạn phải lần ngược lại dấu vết. Đó có phải là lỗi thấu hiểu người dùng, khi ngay từ đầu bạn đã không thực sự lắng nghe điều họ cần? Hay là lỗi yêu cầu sản phẩm, khi bạn đã nghe đúng nhưng lại định phạm vi sai? Hay là lỗi đặc tả kỹ thuật, khi yêu cầu vốn dĩ đã đúng nhưng bước chuyển đổi sang kỹ thuật lại làm rơi rớt mất điều gì đó? Hay chỉ đơn giản là lỗi prompt, khi mọi thứ ở thượng nguồn đều đã vững chắc, chỉ là bạn chỉ dẫn cho AI chưa tốt?

> **EN:** So one more idea before we build. Your acceptance tests from the last module are a form of Description too, maybe the most powerful kind. A well-written test is a description of intent that can't be misread because it either passes, or it doesn't. When you hand AI a set of tests alongside your prompt, you're not just telling it what to build, you're telling it how you'll know if it succeeded. That changes what you get back.

**VI:** Có thêm một ý tưởng nữa trước khi chúng ta bắt tay vào xây dựng. Các bài kiểm thử chấp nhận (acceptance test) từ học phần trước cũng là một dạng Mô tả — thậm chí có thể là dạng mạnh mẽ nhất. Một bài test được viết tốt là bản mô tả ý định không thể bị hiểu sai, bởi vì kết quả chỉ có đạt hoặc không đạt. Khi bạn đưa cho AI một bộ test kèm theo prompt, bạn không chỉ nói cho nó biết cần xây dựng cái gì, mà còn cho nó biết cách bạn sẽ đánh giá xem nó đã thành công hay chưa. Điều đó sẽ thay đổi hoàn toàn chất lượng kết quả bạn nhận lại.

> **EN:** So in this module, you're going to write detailed descriptions for AI with your clinic project. Product requirements, technical specs, tests, prompts, and then for the first time in this course, we're going to build. You'll demo what you build to someone playing a clinic patient, and you'll ask two questions. First, did the test pass? And second, is the user satisfied? If the answer to the first is yes and the second is no, that's not a failure. That's the most useful thing that can happen to you in this module. It means your test described the wrong thing, and now you know exactly where in the chain to look.

**VI:** Vậy trong học phần này, bạn sẽ viết các mô tả chi tiết cho AI cho dự án phòng khám của mình: yêu cầu sản phẩm, đặc tả kỹ thuật, các bài test, các prompt, rồi lần đầu tiên trong khóa học này, chúng ta sẽ bắt tay vào xây dựng. Bạn sẽ demo những gì mình xây dựng cho một người đóng vai bệnh nhân của phòng khám, và bạn sẽ đặt ra hai câu hỏi. Thứ nhất, bài test có đạt không? Và thứ hai, người dùng có hài lòng không? Nếu câu trả lời cho câu thứ nhất là có và câu thứ hai là không, thì đó không phải là thất bại. Đó chính là điều hữu ích nhất có thể xảy ra với bạn trong học phần này. Điều đó có nghĩa là bài test của bạn đã mô tả sai thứ cần kiểm tra, và giờ bạn biết chính xác phải xem lại ở đâu trong chuỗi quy trình.

> **EN:** Let's get to it.

**VI:** Hãy bắt đầu thôi.
