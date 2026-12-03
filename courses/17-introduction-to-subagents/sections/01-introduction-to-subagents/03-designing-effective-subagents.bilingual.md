# 1.3 — Designing effective subagents
**Tiêu đề (VI):** Thiết kế subagent hiệu quả
- **Khóa học:** Introduction to subagents · **Chương 1:** Introduction to subagents
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-subagents/designing-effective-subagents
- **Bản tiếng Anh nguyên gốc:** [`03-designing-effective-subagents.en.md`](./03-designing-effective-subagents.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Now that you know how to create subagents, let's look at the patterns that
> make them actually effective. A subagent that's poorly configured will
> wander, run too long, or produce output the main agent can't use. The fixes
> come down to four things: writing good descriptions, defining an output
> format, reporting obstacles, and limiting tool access.

**VI:** Bây giờ khi bạn đã biết cách tạo subagent, hãy cùng xem các mẫu thiết kế (pattern) giúp chúng thực sự hoạt động hiệu quả. Một subagent được cấu hình kém sẽ dễ đi lạc hướng, chạy quá lâu hoặc tạo ra kết quả mà agent chính không thể sử dụng được. Cách khắc phục gói gọn trong bốn yếu tố: viết mô tả tốt, định nghĩa định dạng đầu ra, báo cáo trở ngại và giới hạn quyền truy cập tool.

## How Subagent Config Data Gets Used
## Cách dữ liệu cấu hình subagent được sử dụng

> **EN:**
> When you send a message to the main context window agent, the name and description of every available subagent are included in the system prompt. This is how the main agent decides which subagent to launch and when. If you want better control over when a subagent gets triggered automatically, the name and description are what you should tweak.

**VI:** Khi bạn gửi tin nhắn cho agent ở **context window** (cửa sổ ngữ cảnh) chính, tên và mô tả của mọi subagent khả dụng đều được đưa vào system prompt. Đây là cách agent chính quyết định nên khởi chạy subagent nào và vào lúc nào. Nếu bạn muốn kiểm soát tốt hơn thời điểm một subagent được kích hoạt tự động, tên và mô tả chính là những thứ bạn cần tinh chỉnh.

> **EN:**
> The description also plays a second role. When the main agent launches a subagent, it writes an input prompt to kick off the task. It uses the description as guidance for writing that prompt. So the description doesn't just control *when* a subagent runs -- it shapes *what the subagent is told to do*.

**VI:** Phần mô tả còn đóng một vai trò thứ hai. Khi agent chính khởi chạy một subagent, nó sẽ viết một input prompt để bắt đầu tác vụ và sử dụng phần mô tả đó làm hướng dẫn viết prompt. Vì vậy, phần mô tả không chỉ kiểm soát *khi nào* subagent chạy — mà còn định hình *những gì subagent được yêu cầu thực hiện*.

![](https://academy.claude.com/assets/media/2fcc14069266c3a5217bd46e7407da1656fac5dc032f8c9074036a43f568031a.png)

## Writing Descriptions That Shape Input Prompts
## Viết mô tả để định hình input prompt

> **EN:**
> Consider a code review subagent. With a generic description, the main agent might write an input prompt like "use git diff to find the current changes." That's vague. The subagent has to figure out which files matter on its own.

**VI:** Hãy xét một subagent review code. Với một mô tả chung chung, agent chính có thể viết một input prompt đại loại như "sử dụng git diff để tìm các thay đổi hiện tại". Điều đó khá mơ hồ, buộc subagent phải tự mò xem những file nào là quan trọng.

> **EN:**
> If you update the description to include something like "You must tell the agent precisely which files you want it to review," the main agent will now write a much more specific input prompt that lists the actual files to review.

**VI:** Nếu bạn cập nhật phần mô tả để bổ sung nội dung như "Bạn phải cho agent biết chính xác những file nào bạn muốn nó review", agent chính lúc này sẽ viết một input prompt cụ thể hơn nhiều, liệt kê rõ các file thực tế cần review.

> **EN:**
> This same technique works across different types of subagents. For example, adding "return sources that can be cited" to a web search subagent's description causes the main agent to include that instruction when delegating the task.

**VI:** Kỹ thuật tương tự này cũng hiệu quả với nhiều loại subagent khác nhau. Chẳng hạn, việc thêm "trả về các nguồn có thể trích dẫn" vào mô tả của một subagent tìm kiếm web sẽ khiến agent chính đính kèm chỉ dẫn đó khi giao tác vụ.

![](https://academy.claude.com/assets/media/f4fe08b1f4b26e41dfdbea4d9d501308854b86bb58f1132bb45d9ddfa567b3da.png)

## Defining an Output Format
## Định nghĩa định dạng đầu ra

> **EN:**
> The single most important improvement you can make to a subagent is defining an output format in its system prompt. This does two things:

**VI:** Cải tiến quan trọng nhất bạn có thể thực hiện cho một subagent là định nghĩa định dạng đầu ra trong system prompt của nó. Việc này mang lại hai lợi ích:

> **EN:**
> - It creates natural stopping points -- the subagent knows it's done when it has filled in each section of the format.

**VI:** - Tạo ra các điểm dừng tự nhiên — subagent biết mình đã hoàn thành khi điền đầy đủ từng mục trong định dạng.

> **EN:**
> - It prevents the subagent from running too long. Without a defined output, subagents struggle to decide when enough research has been done and tend to run much longer than necessary.

**VI:** - Ngăn subagent chạy quá lâu. Nếu không có đầu ra được định nghĩa trước, các subagent rất khó quyết định khi nào việc nghiên cứu đã đủ và thường có xu hướng chạy lâu hơn mức cần thiết.

> **EN:**
> Here's an example of a structured output format for a code review subagent:

**VI:** Dưới đây là một ví dụ về định dạng đầu ra có cấu trúc cho subagent review code:

> **EN:**
> Provide your review in a structured format:

**VI:** Hãy cung cấp phần review của bạn theo định dạng có cấu trúc sau:

> **EN:**
> - Summary: Brief overview of what you reviewed and overall assessment

**VI:** - Tóm tắt: Tổng quan ngắn gọn về những gì bạn đã review và đánh giá chung

> **EN:**
> - Critical Issues: Any security vulnerabilities, data integrity risks, or logic errors that must be fixed immediately

**VI:** - Vấn đề nghiêm trọng: Mọi lỗ hổng bảo mật, rủi ro toàn vẹn dữ liệu hoặc lỗi logic cần phải sửa ngay lập tức

> **EN:**
> - Major Issues: Quality problems, architecture misalignment, or significant performance concerns

**VI:** - Vấn đề lớn: Các vấn đề về chất lượng, sự sai lệch kiến trúc hoặc mối lo ngại đáng kể về hiệu năng

> **EN:**
> - Minor Issues: Style inconsistencies, documentation gaps, or minor optimizations

**VI:** - Vấn đề nhỏ: Sự thiếu nhất quán về style, thiếu hụt tài liệu hoặc các tối ưu hóa nhỏ

> **EN:**
> - Recommendations: Suggestions for improvement, refactoring opportunities, or best practices to apply

**VI:** - Đề xuất: Gợi ý cải thiện, cơ hội tái cấu trúc (refactoring) hoặc các phương pháp hay nhất (best practice) nên áp dụng

> **EN:**
> - Approval Status: Clear statement of whether the code is ready to merge/deploy or requires changes

**VI:** - Trạng thái phê duyệt: Nêu rõ code đã sẵn sàng để merge/deploy hay cần chỉnh sửa thêm

> **EN:**
> [Open in Claude Code](claude://code/new?q=Provide%20your%20review%20in%20a%20structured%20format%3A%0A%0ASummary%3A%20Brief%20overview%20of%20what%20you%20reviewed%20and%20overall%20assessment%0A%0ACritical%20Issues%3A%20Any%20security%20vulnerabilities%2C%20data%20integrity%20risks%2C%20or%20logic%20errors%20that%20must%20be%20fixed%20immediately%0A%0AMajor%20Issues%3A%20Quality%20problems%2C%20architecture%20misalignment%2C%20or%20significant%20performance%20concerns%0A%0AMinor%20Issues%3A%20Style%20inconsistencies%2C%20documentation%20gaps%2C%20or%20minor%20optimizations%0A%0ARecommendations%3A%20Suggestions%20for%20improvement%2C%20refactoring%20opportunities%2C%20or%20best%20practices%20to%20apply%0A%0AApproval%20Status%3A%20Clear%20statement%20of%20whether%20the%20code%20is%20ready%20to%20merge%2Fdeploy%20or%20requires%20changes)

**VI:** [Mở trong Claude Code](claude://code/new?q=Provide%20your%20review%20in%20a%20structured%20format%3A%0A%0ASummary%3A%20Brief%20overview%20of%20what%20you%20reviewed%20and%20overall%20assessment%0A%0ACritical%20Issues%3A%20Any%20security%20vulnerabilities%2C%20data%20integrity%20risks%2C%20or%20logic%20errors%20that%20must%20be%20fixed%20immediately%0A%0AMajor%20Issues%3A%20Quality%20problems%2C%20architecture%20misalignment%2C%20or%20significant%20performance%20concerns%0A%0AMinor%20Issues%3A%20Style%20inconsistencies%2C%20documentation%20gaps%2C%20or%20minor%20optimizations%0A%0ARecommendations%3A%20Suggestions%20for%20improvement%2C%20refactoring%20opportunities%2C%20or%20best%20practices%20to%20apply%0A%0AApproval%20Status%3A%20Clear%20statement%20of%20whether%20the%20code%20is%20ready%20to%20merge%2Fdeploy%20or%20requires%20changes)

> **EN:**
> This format gives the subagent a clear checklist to work through. Once every section is filled in, the subagent knows it can stop.

**VI:** Định dạng này cung cấp cho subagent một danh sách kiểm tra (checklist) rõ ràng để làm việc. Khi mọi mục đều đã được điền xong, subagent biết mình có thể dừng lại.

## Reporting Obstacles
## Báo cáo trở ngại

> **EN:**
> When a subagent discovers a workaround during its work -- like solving a dependency issue or finding that a certain command needs particular flags -- those details need to appear in the summary it returns. If they don't, the main thread has to rediscover the same solutions on its own, which wastes time and tokens.

**VI:** Khi một subagent tìm ra cách giải quyết tạm thời (workaround) trong lúc làm việc — như xử lý lỗi dependency hoặc phát hiện một lệnh nào đó cần các cờ (flag) đặc biệt — những chi tiết này cần phải xuất hiện trong bản tóm tắt mà nó trả về. Nếu không, luồng chính sẽ phải tự mình tìm lại các giải pháp đó từ đầu, gây lãng phí thời gian và token.

> **EN:**
> The kinds of things you want surfaced include:

**VI:** Những thông tin bạn muốn được báo cáo lại bao gồm:

> **EN:**
> - Setup issues or environment quirks

**VI:** - Vấn đề cài đặt hoặc đặc thù của môi trường (environment quirks)

> **EN:**
> - Workarounds discovered during the task

**VI:** - Các cách giải quyết tạm thời (workaround) phát hiện được trong quá trình làm tác vụ

> **EN:**
> - Commands that needed special flags or configuration

**VI:** - Các câu lệnh cần cờ (flag) hoặc cấu hình đặc biệt

> **EN:**
> - Dependencies or imports that caused problems

**VI:** - Các dependency hoặc import gây ra sự cố

> **EN:**
> The way to get this information is to explicitly ask for it in the output format. Adding an "Obstacles Encountered" section to your output template surfaces this information reliably.

**VI:** Cách để thu thập thông tin này là yêu cầu rõ ràng trong định dạng đầu ra. Việc thêm mục "Các trở ngại gặp phải" vào mẫu đầu ra giúp đảm bảo thông tin này luôn được đưa lên một cách đáng tin cậy.

> **EN:**
> - Obstacles Encountered: Report any obstacles encountered during the review process. This can be: setup issues, workarounds discovered or environment quirks. Report commands that needed a special flag or configuration. Report dependencies or imports that caused problems.

**VI:** - Các trở ngại gặp phải: Báo cáo mọi trở ngại gặp phải trong quá trình review. Đó có thể là: vấn đề cài đặt, cách giải quyết tạm thời phát hiện được hoặc đặc thù của môi trường. Báo cáo các câu lệnh cần cờ hoặc cấu hình đặc biệt. Báo cáo các dependency hoặc import gây ra sự cố.

> **EN:**
> [Open in Claude Code](claude://code/new?q=Obstacles%20Encountered%3A%20Report%20any%20obstacles%20encountered%20during%20the%20review%20process.%20This%20can%20be%3A%20setup%20issues%2C%20workarounds%20discovered%20or%20environment%20quirks.%20Report%20commands%20that%20needed%20a%20special%20flag%20or%20configuration.%20Report%20dependencies%20or%20imports%20that%20caused%20problems.)

**VI:** [Mở trong Claude Code](claude://code/new?q=Obstacles%20Encountered%3A%20Report%20any%20obstacles%20encountered%20during%20the%20review%20process.%20This%20can%20be%3A%20setup%20issues%2C%20workarounds%20discovered%20or%20environment%20quirks.%20Report%20commands%20that%20needed%20a%20special%20flag%20or%20configuration.%20Report%20dependencies%20or%20imports%20that%20caused%20problems.)

![](https://academy.claude.com/assets/media/47a3f8e30cbe3a2e61f145839f14c0846d93952730d5253938ba9ee266ac5c0f.png)

## Limiting Tool Access
## Giới hạn quyền truy cập tool

> **EN:**
> Not every subagent needs access to every tool. Think about what a subagent actually needs to do, and only give it the tools required for that job. This does two things: it prevents unintended side effects, and it makes each subagent's role clearer when you have several of them.

**VI:** Không phải subagent nào cũng cần truy cập mọi tool. Hãy cân nhắc xem một subagent thực sự cần làm gì và chỉ cấp cho nó những tool cần thiết cho công việc đó. Điều này mang lại hai lợi ích: ngăn ngừa các tác dụng phụ ngoài ý muốn và làm rõ vai trò của từng subagent khi bạn có nhiều subagent khác nhau.

> **EN:**
> Here's how to think about tool access for common subagent types:

**VI:** Dưới đây là cách xác định quyền truy cập tool cho các loại subagent phổ biến:

> **EN:**
> - **Research / read-only subagent** -- Only needs `Glob`, `Grep`, and `Read`. Cannot accidentally modify files.

**VI:** - **Subagent nghiên cứu / chỉ đọc (read-only)** — Chỉ cần `Glob`, `Grep` và `Read`. Không thể vô tình sửa đổi file.

> **EN:**
> - **Code reviewer** -- Needs `Bash` access to run `git diff` and see what changed, but still doesn't need `Edit` or `Write`.

**VI:** - **Subagent review code** — Cần quyền `Bash` để chạy `git diff` và xem những gì đã thay đổi, nhưng vẫn không cần `Edit` hay `Write`.

> **EN:**
> - **Styling / code modification agent** -- This is where you give `Edit` and `Write` access, because the subagent's job is to actually change your code.

**VI:** - **Agent chỉnh sửa style / thay đổi code** — Đây là lúc bạn cấp quyền `Edit` và `Write`, vì nhiệm vụ của subagent này là trực tiếp thay đổi code của bạn.

## Putting It All Together
## Tổng kết lại

> **EN:**
> Effective subagents share four characteristics:

**VI:** Các subagent hiệu quả đều có chung bốn đặc điểm:

> **EN:**
> - **Specific descriptions** -- The description controls when the subagent is launched and what instructions it receives. Write it to steer both.

**VI:** - **Mô tả cụ thể** — Phần mô tả kiểm soát thời điểm subagent được khởi chạy và các chỉ dẫn nó nhận được. Hãy viết mô tả để định hướng cả hai yếu tố này.

> **EN:**
> - **Structured output** -- Define an output format in the system prompt so the subagent knows when it's done and returns information the main thread can use.

**VI:** - **Đầu ra có cấu trúc** — Định nghĩa định dạng đầu ra trong system prompt để subagent biết khi nào hoàn thành và trả về thông tin mà luồng chính có thể sử dụng.

> **EN:**
> - **Obstacle reporting** -- Include a section in the output format for workarounds, quirks, and problems so the main thread doesn't have to rediscover them.

**VI:** - **Báo cáo trở ngại** — Đưa vào định dạng đầu ra một mục cho các cách giải quyết tạm thời, đặc thù môi trường và sự cố để luồng chính không phải mất công tìm hiểu lại từ đầu.

> **EN:**
> - **Limited tool access** -- Only give a subagent the tools it actually needs. Read-only for research, bash for reviewers, edit/write only for agents that should change code.

**VI:** - **Giới hạn quyền truy cập tool** — Chỉ cấp cho subagent những tool nó thực sự cần. Chỉ đọc cho việc nghiên cứu, bash cho người review, và chỉ cấp edit/write cho các agent có nhiệm vụ thay đổi code.

> **EN:**
> Each of these patterns is simple on its own, but together they turn a subagent from something that vaguely tries to help into a focused, predictable worker that finishes on time and reports back clearly.

**VI:** Mỗi mẫu thiết kế này tuy đơn giản khi đứng riêng lẻ, nhưng khi kết hợp lại chúng sẽ biến một subagent từ chỗ chỉ cố gắng hỗ trợ một cách mơ hồ thành một cộng sự tập trung, dễ dự đoán, hoàn thành đúng hạn và báo cáo lại kết quả rõ ràng.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** Now that you know how to create subagents, let's look at patterns that lead to effective subagents.

**VI:** Bây giờ khi bạn đã biết cách tạo subagent, hãy cùng xem các mẫu thiết kế giúp tạo ra những subagent hiệu quả.

> **EN:** First, let's get a better idea of how some of the data in the subagent config file is used. Whenever you send a message to the main context window agent, the name and description of each subagent is included in the system prompt. So if you want to better control when the main agent launches a subagent automatically, you should modify the name and description.

**VI:** Trước tiên, hãy hiểu rõ hơn cách một số dữ liệu trong file cấu hình subagent được sử dụng. Bất cứ khi nào bạn gửi tin nhắn cho agent ở context window chính, tên và mô tả của từng subagent đều được đưa vào system prompt. Vì vậy, nếu muốn kiểm soát tốt hơn thời điểm agent chính tự động khởi chạy một subagent, bạn nên điều chỉnh tên và mô tả.

> **EN:** Next, remember that when a subagent is launched, the main agent writes an input prompt. When writing this input prompt, it uses the description as guidance. So if you want to better control when the main agent launches a subagent automatically, you should modify the name and description.

**VI:** Tiếp theo, hãy nhớ rằng khi một subagent được khởi chạy, agent chính sẽ viết một input prompt. Khi viết input prompt này, nó dùng phần mô tả làm tài liệu hướng dẫn. Vì vậy, nếu bạn muốn kiểm soát tốt hơn thời điểm agent chính tự động khởi chạy một subagent, bạn nên điều chỉnh tên và mô tả.

> **EN:** Let's consider our review subagent again. Right now, when the main agent runs the subagent, the subagent is given an input prompt telling it to use git diff to find the current changes. If we wanted the main agent to more reliably tell the subagent exactly which files to review, we would update the description: "You must tell the agent precisely which files you want it to review." Now, if we ask Claude to run the code reviewer agent, we'll see a different input.

**VI:** Hãy xem lại subagent review của chúng ta. Hiện tại, khi agent chính chạy subagent này, subagent nhận được một input prompt yêu cầu dùng git diff để tìm các thay đổi hiện tại. Nếu chúng ta muốn agent chính chỉ rõ một cách đáng tin cậy hơn chính xác những file nào cần review cho subagent, ta sẽ cập nhật phần mô tả: "Bạn phải cho agent biết chính xác những file nào bạn muốn nó review." Lúc này, nếu yêu cầu Claude chạy agent review code, chúng ta sẽ thấy một input khác hẳn.

> **EN:** You can also influence what the main thread tells the subagent through the description. So adding "return sources that can be cited" to a web search subagent's description causes the main thread to include that instruction when delegating the task.

**VI:** Bạn cũng có thể tác động đến những gì luồng chính yêu cầu subagent thực hiện thông qua phần mô tả. Vì vậy, việc thêm "trả về các nguồn có thể trích dẫn" vào mô tả của một subagent tìm kiếm web sẽ khiến luồng chính đính kèm chỉ dẫn đó khi giao tác vụ.

> **EN:** The most important improvement that you can make is defining an output format in the system prompt. This creates natural stopping points for the subagent. Without a defined output format, subagents struggle to decide when enough research has been done, and they tend to run much longer than subagents are given an output format.

**VI:** Cải tiến quan trọng nhất mà bạn có thể thực hiện là định nghĩa một định dạng đầu ra trong system prompt. Điều này tạo ra các điểm dừng tự nhiên cho subagent. Nếu không có định dạng đầu ra rõ ràng, subagent sẽ gặp khó khăn trong việc quyết định khi nào đã tìm hiểu đủ và có xu hướng chạy lâu hơn nhiều so với những subagent được cung cấp sẵn định dạng đầu ra.

> **EN:** When a subagent discovers a workaround to some issue like solving a dependency issue or finding that a certain command needs particular flags, these details should appear in the summary. Otherwise, the main thread has to rediscover the same solutions. Obstacles encountered: any setup issues, workarounds discovered, or environment quirks, commands that needed special flags or configuration, dependencies or imports that cause problems. Explicitly asking for obstacle reporting in the output format surfaces this information.

**VI:** Khi một subagent tìm ra giải pháp tạm thời (workaround) cho một sự cố nào đó, chẳng hạn như khắc phục lỗi dependency hoặc phát hiện một lệnh cần các flag cụ thể, những chi tiết này nên xuất hiện trong phần tóm tắt. Nếu không, luồng chính sẽ phải tự dò tìm lại các giải pháp tương tự. Các trở ngại gặp phải: bất kỳ lỗi thiết lập, workaround đã tìm ra hoặc đặc điểm bất thường của môi trường, các lệnh cần flag hoặc cấu hình đặc biệt, các dependency hoặc import gây ra sự cố. Việc yêu cầu rõ ràng phải báo cáo trở ngại trong định dạng đầu ra sẽ giúp làm nổi bật những thông tin này.

> **EN:** A read-only subagent using just glob, grep, read cannot accidentally modify files. This constraint clarifies the subagent's role and prevents unintended side effects. So think about what subagents actually need to do. If it's just researching, it only needs to read files, so keep it read-only. That way it can't accidentally modify anything while exploring. A reviewer needs to run git diff to see what changed, so give it bash access, but it still doesn't need to edit files. Only give edit and write to subagents that should actually change your code, like a styling agent applying CSS updates. This also helps clarify what each subagent is for when you have several of them.

**VI:** Một subagent chỉ đọc (read-only) khi chỉ dùng glob, grep, read sẽ không thể vô tình chỉnh sửa file. Giới hạn này làm rõ vai trò của subagent và ngăn chặn các tác dụng phụ ngoài ý muốn. Vì vậy, hãy cân nhắc xem các subagent thực sự cần làm gì. Nếu chỉ để nghiên cứu, nó chỉ cần đọc file, nên hãy giữ ở chế độ chỉ đọc. Nhờ đó, nó không thể vô tình thay đổi bất cứ thứ gì trong lúc khám phá. Một reviewer cần chạy git diff để xem những gì đã thay đổi, nên hãy cấp cho nó quyền truy cập bash, nhưng nó vẫn không cần chỉnh sửa file. Chỉ cấp quyền edit và write cho những subagent thực sự cần thay đổi mã nguồn của bạn, chẳng hạn như một styling agent áp dụng các cập nhật CSS. Điều này cũng giúp phân định rõ mục đích của từng subagent khi bạn có nhiều subagent.

> **EN:** So effective subagents use structured output, report obstacles, have specific descriptions, and limit tool access.

**VI:** Như vậy, các subagent hiệu quả sẽ sử dụng đầu ra có cấu trúc, báo cáo trở ngại, có mô tả cụ thể và giới hạn quyền truy cập công cụ.
