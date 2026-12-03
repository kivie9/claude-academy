# 1.4 — Using subagents effectively
**Tiêu đề (VI):** Sử dụng subagent hiệu quả
- **Khóa học:** Introduction to subagents · **Chương 1:** Introduction to subagents
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-subagents/using-subagents-effectively
- **Bản tiếng Anh nguyên gốc:** [`04-using-subagents-effectively.en.md`](./04-using-subagents-effectively.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> You know how to create subagents and design them well. Now the question is:
> when do they actually help, and when do they get in the way? The difference
> comes down to one thing -- whether the intermediate work matters to your
> main thread.

**VI:** Bạn đã biết cách tạo subagent và thiết kế chúng cho tốt. Giờ câu hỏi đặt ra là:
khi nào chúng thực sự hữu ích, và khi nào chúng gây cản trở? Sự khác biệt
quy về một điều duy nhất — liệu quá trình xử lý trung gian có quan trọng đối với
luồng chính của bạn hay không.

## When subagents shine
## Khi nào subagent phát huy thế mạnh

> **EN:**
> Subagents work best when the exploration is separate from the execution. If each step in a task depends on what the previous step discovered, you want that work in your main thread. But if you just need an answer and don't care about the journey, delegate it.

**VI:** Subagent hoạt động tốt nhất khi quá trình tìm hiểu tách biệt với quá trình thực thi. Nếu mỗi bước trong một tác vụ phụ thuộc vào những gì bước trước vừa phát hiện, bạn nên giữ công việc đó ở luồng chính. Nhưng nếu bạn chỉ cần câu trả lời mà không cần bận tâm đến hành trình tìm ra nó, hãy giao việc đó cho subagent.

> **EN:**
> Subagents excel at tasks where:

**VI:** Subagent đặc biệt hiệu quả với những tác vụ mà:

> **EN:**
> - You need a result, not a play-by-play of how it was found

**VI:** - Bạn chỉ cần kết quả, không cần tường thuật chi tiết từng bước tìm ra nó

> **EN:**
> - The exploratory work would clutter your main thread's context

**VI:** - Quá trình tìm hiểu sẽ làm rối context của luồng chính

> **EN:**
> - The task benefits from a fresh perspective or a custom system prompt

**VI:** - Tác vụ cần một góc nhìn mới hoặc một system prompt tùy chỉnh

## Research tasks
## Tác vụ nghiên cứu

> **EN:**
> Research is the classic subagent use case. Consider investigating how authentication works in an unfamiliar codebase. Your main thread needs to know *where* the JWT is validated, but it doesn't need to see every file that was searched along the way.

**VI:** Nghiên cứu là trường hợp sử dụng kinh điển của subagent. Hãy thử hình dung việc tìm hiểu cách xác thực hoạt động trong một codebase lạ. Luồng chính của bạn cần biết JWT được xác thực *ở đâu*, nhưng không cần phải xem từng file đã được tìm kiếm trong suốt quá trình đó.

> **EN:**
> A research subagent can read dozens of files, trace through function calls, and explore different code paths. All that exploration stays in the subagent's context. Your main thread receives a clean summary like:

**VI:** Một research subagent có thể đọc hàng chục file, lần theo các lời gọi hàm và khám phá nhiều nhánh code khác nhau. Toàn bộ quá trình tìm hiểu đó nằm gọn trong context của subagent. Luồng chính của bạn nhận về một bản tóm tắt gọn gàng như sau:

```
JWT validation happens in middleware/auth.js line 42,
called from the Express router in route/api.js

```

> **EN:**
> The subagent did the heavy lifting. Your main thread gets exactly what it needs to move forward.

**VI:** Subagent đã gánh vác phần việc nặng nhọc. Luồng chính của bạn nhận được chính xác những gì cần thiết để đi tiếp.

## Code Reviews
## Code review

> **EN:**
> Claude reviews code more effectively when the code is presented as being authored by someone else. If you built a feature over many turns with your main thread, asking that same thread to review it often produces weak feedback. Claude was involved in creating it, so it has trouble seeing it with fresh eyes.

**VI:** Claude review code hiệu quả hơn khi đoạn code đó được trình bày như do người khác viết. Nếu bạn xây dựng một tính năng qua nhiều lượt trao đổi ở luồng chính, việc yêu cầu chính luồng đó review lại thường cho ra phản hồi thiếu sắc bén. Vì Claude đã tham gia tạo ra đoạn code đó nên nó khó nhìn nhận lại với một góc nhìn mới mẻ.

> **EN:**
> A reviewer subagent sees the changes in a separate context. It runs `git diff`, reads the modified files, and applies its specialized review criteria without the history of how the code was written. This separation also lets you encode project-specific review standards in the subagent's system prompt, ensuring consistent review criteria across the team.

**VI:** Một reviewer subagent sẽ xem xét các thay đổi trong một context tách biệt. Nó chạy `git diff`, đọc các file đã chỉnh sửa và áp dụng bộ tiêu chí review chuyên biệt mà không bị ảnh hưởng bởi lịch sử cách đoạn code đó được viết ra. Sự tách biệt này cũng cho phép bạn đưa các tiêu chuẩn review riêng của dự án vào system prompt của subagent, đảm bảo tiêu chí review nhất quán trong toàn đội ngũ.

## Custom System Prompts
## System prompt tùy chỉnh

> **EN:**
> Claude Code's default system prompt emphasizes concise, code-focused responses. That works great for coding, but not for everything.

**VI:** System prompt mặc định của Claude Code nhấn mạnh vào câu trả lời ngắn gọn, tập trung vào code. Điều này rất hiệu quả cho việc lập trình, nhưng không phù hợp với mọi tác vụ.

> **EN:**
> Here are two cases where a custom system prompt makes the subagent genuinely better than the main thread:

**VI:** Dưới đây là hai trường hợp mà một system prompt tùy chỉnh giúp subagent thực sự làm tốt hơn luồng chính:

> **EN:**
> - **Copywriting subagent** -- Give it instructions about tone, audience, and style. Claude Code's default prompt tends toward concise technical writing, which really isn't what you want for a landing page or email campaign. A copywriting subagent can have completely different instructions about voice and structure.

**VI:** - **Copywriting subagent** — Cung cấp cho nó hướng dẫn về giọng văn, đối tượng độc giả và phong cách. Prompt mặc định của Claude Code có xu hướng viết theo kiểu kỹ thuật ngắn gọn, điều mà bạn chắc chắn không muốn dùng cho một trang landing page hay chiến dịch email. Một copywriting subagent có thể có những chỉ dẫn hoàn toàn khác về giọng điệu và cấu trúc.

> **EN:**
> - **Styling subagent** -- Tell it in its system prompt to read your design system files first, so it knows your color variables, spacing conventions, and component patterns before it starts writing any CSS.

**VI:** - **Styling subagent** — Chỉ dẫn trong system prompt của nó phải đọc các file design system trước, để nó nắm rõ các biến màu sắc, quy ước khoảng cách và pattern của các component trước khi bắt đầu viết bất kỳ dòng CSS nào.

## When Subagents Hurt
## Khi nào subagent gây phản tác dụng

> **EN:**
> The overhead of launching a subagent -- hiding its work from the main thread and compressing its findings into a summary -- only makes sense when the subagent does something the main thread can't. There are three common anti-patterns to watch out for.

**VI:** Chi phí phát sinh khi khởi chạy một subagent — ẩn quá trình làm việc khỏi luồng chính và nén các phát hiện của nó thành một bản tóm tắt — chỉ thực sự hợp lý khi subagent làm được điều mà luồng chính không thể. Có ba anti-pattern phổ biến mà bạn cần tránh.

### Expert Claims
### Tự nhận là chuyên gia

> **EN:**
> Subagents that claim expertise rarely help. Prompts like "you are a Python expert" or "you are a Kubernetes specialist" add no value because Claude already has that knowledge. There's nothing a so-called expert subagent can do that your main thread can't do directly.

**VI:** Những subagent tự nhận có chuyên môn sâu hiếm khi giúp ích. Các prompt kiểu "you are a Python expert" hay "you are a Kubernetes specialist" không mang lại giá trị gia tăng nào vì Claude vốn đã có sẵn kiến thức đó. Chẳng có điều gì một subagent gắn mác chuyên gia làm được mà luồng chính của bạn không thể làm trực tiếp.

### Sequential Pipelines
### Pipeline tuần tự

> **EN:**
> Sequential subagent pipelines create problems. Consider a three-agent flow: one to reproduce a bug, one to debug it, and one to fix it. Pipelines work when tasks are truly independent. They fail when each step depends on discoveries from the previous step -- and bug fixing almost always does. Information gets lost in the handoff between agents.

**VI:** Các pipeline gồm nhiều subagent chạy nối tiếp thường gây ra vấn đề. Hãy xét một quy trình ba agent: một để tái hiện lỗi, một để debug, và một để sửa lỗi. Pipeline chỉ hiệu quả khi các tác vụ thực sự độc lập với nhau. Chúng thất bại khi mỗi bước phụ thuộc vào những phát hiện từ bước trước — và việc sửa lỗi hầu như lúc nào cũng như vậy. Thông tin sẽ bị rơi rớt trong quá trình chuyển giao giữa các agent.

### Test Runners
### Subagent chạy test

> **EN:**
> Test runner subagents tend to hide information you need. When tests fail, you want the full output to diagnose issues. A subagent that returns "tests failed" forces you to create additional debug scripts to get details that would have been visible in direct output. Testing has shown that the test runner pattern performed worst among all configurations.

**VI:** Các subagent chuyên chạy test thường che giấu những thông tin bạn đang cần. Khi test thất bại, bạn muốn xem toàn bộ output để chẩn đoán vấn đề. Một subagent chỉ trả về "tests failed" sẽ buộc bạn phải viết thêm các script debug khác để lấy những chi tiết vốn đã hiển thị rõ ràng nếu chạy trực tiếp. Thực tế kiểm thử cho thấy mô hình test runner cho hiệu quả kém nhất trong tất cả các cấu hình.

## The Decision Rule
## Quy tắc ra quyết định

> **EN:**
> When you're deciding whether to use a subagent, ask yourself one question: **does the intermediate work matter?**

**VI:** Khi cân nhắc có nên dùng subagent hay không, hãy tự hỏi một câu: **quá trình xử lý trung gian có quan trọng không?**

> **EN:**
> If the answer is no -- you just need the final result -- delegate it to a subagent. If the answer is yes -- you need to see and react to what's happening along the way -- keep it in your main thread.

**VI:** Nếu câu trả lời là không — bạn chỉ cần kết quả cuối cùng — hãy giao cho subagent. Nếu câu trả lời là có — bạn cần theo dõi và phản ứng với những gì đang diễn ra trong quá trình thực hiện — hãy giữ nó ở luồng chính.

> **EN:**
> Use subagents for:

**VI:** Nên dùng subagent cho:

> **EN:**
> - Research and exploration

**VI:** - Nghiên cứu và tìm hiểu

> **EN:**
> - Code reviews

**VI:** - Code review

> **EN:**
> - Tasks that need a custom system prompt

**VI:** - Các tác vụ cần system prompt tùy chỉnh

> **EN:**
> Avoid subagents for:

**VI:** Tránh dùng subagent cho:

> **EN:**
> - "Expert" personas that don't add real capability

**VI:** - Các vai diễn "chuyên gia" không bổ sung năng lực thực sự nào

> **EN:**
> - Multi-step pipelines where each step depends on the last

**VI:** - Pipeline nhiều bước mà mỗi bước phụ thuộc vào bước trước

> **EN:**
> - Running tests where you need full output for debugging

**VI:** - Chạy test khi bạn cần toàn bộ output để debug

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** You know how to create subagents and design them well. Now, let's cover when they actually help and when they get in the way.

**VI:** Bạn đã biết cách tạo subagent và thiết kế chúng cho tốt. Giờ hãy cùng tìm hiểu khi nào chúng thực sự giúp ích và khi nào chúng gây cản trở.

> **EN:** Simply put, the difference comes down to whether the intermediate work matters to your main thread. When exploration is separate from execution, subagents shine. When each step depends on what the previous step discovered, well, information gets lost in the handoff process.

**VI:** Nói một cách đơn giản, sự khác biệt nằm ở việc quá trình xử lý trung gian có quan trọng với luồng chính của bạn hay không. Khi việc tìm hiểu tách biệt với việc thực thi, subagent phát huy rất tốt. Còn khi mỗi bước phụ thuộc vào phát hiện của bước trước, thông tin sẽ bị thất lạc trong quá trình chuyển giao.

> **EN:** Subagents excel at research tasks where you just need an answer, not the journey. Consider investigating how authentication works in an unfamiliar codebase. Well, the main thread might need to know where is the JWT validated, but doesn't need to see every file that was searched. A research subagent can read dozens of files, trace through function calls, and explore different code paths. All that exploration stays in the subagent's context. Your main thread receives "JWT validation happens in middleware/auth.js at line 42, called from the Express router and routes/api.js," or something like that.

**VI:** Subagent rất mạnh ở các tác vụ nghiên cứu, nơi bạn chỉ cần câu trả lời chứ không cần xem cả hành trình tìm kiếm. Hãy hình dung bạn cần tìm hiểu cách xác thực hoạt động trong một codebase lạ. Luồng chính có thể cần biết JWT được xác thực ở đâu, nhưng không cần xem từng file đã được tìm qua. Một research subagent có thể đọc hàng chục file, lần theo các lời gọi hàm và dò xét nhiều nhánh code khác nhau. Toàn bộ quá trình tìm hiểu đó nằm lại trong context của subagent. Luồng chính của bạn sẽ nhận được câu trả lời kiểu như "Việc xác thực JWT diễn ra tại middleware/auth.js dòng 42, được gọi từ Express router và routes/api.js," hoặc đại loại vậy.

> **EN:** Code reviews work more effectively when the code is presented as being authored by someone else. If you build a feature over many turns with your main thread, asking the main thread to then review it often doesn't give the best feedback. Claude was involved in creating it, so it has trouble seeing it with fresh eyes. A reviewer subagent sees the changes in a separate context. It runs git diff, reads the modified files, and applies its specialized review criteria without the history of how the code was written. And this separation also lets you encode project-specific review standards in the subagent system prompt, ensuring consistent review criteria across the team.

**VI:** Việc review code đạt hiệu quả cao hơn khi đoạn code được nhìn nhận như do người khác viết. Nếu bạn xây dựng một tính năng qua nhiều lượt trao đổi trên luồng chính, rồi nhờ chính luồng đó review lại thì phản hồi thường không tốt lắm. Vì Claude đã tham gia tạo ra nó nên khó nhìn nhận lại với đôi mắt mới mẻ. Một reviewer subagent sẽ xem các thay đổi trong một context riêng biệt. Nó chạy git diff, đọc các file đã sửa và áp dụng các tiêu chí review chuyên biệt mà không bị vướng bận bởi lịch sử quá trình viết code. Sự tách biệt này cũng cho phép bạn đưa các tiêu chuẩn review riêng của dự án vào system prompt của subagent, giúp đảm bảo tiêu chí review đồng nhất cho cả team.

> **EN:** Claude Code's default system prompt emphasizes concise, code-focused responses. And this works great for coding, but not for everything. So run a copywriting subagent with instructions about tone, audience, and style. This will produce better marketing text than the main thread would. Claude Code's default prompt tends towards concise, technical writing, which really isn't what you want for a landing page or email campaign, unless you want to put your customers to sleep. A copywriting subagent can have completely different instructions about voice and structure.

**VI:** System prompt mặc định của Claude Code chú trọng vào các phản hồi ngắn gọn, tập trung vào code. Điều này rất hiệu quả cho việc code, nhưng không phải cho mọi thứ. Vì vậy, hãy chạy một copywriting subagent với các hướng dẫn về giọng văn, đối tượng mục tiêu và phong cách. Nó sẽ tạo ra nội dung marketing tốt hơn so với luồng chính. Prompt mặc định của Claude Code có xu hướng viết ngắn gọn mang tính kỹ thuật, thứ mà bạn chắc chắn không muốn dùng cho landing page hay chiến dịch email, trừ khi bạn muốn làm khách hàng ngủ gật. Một copywriting subagent có thể có những hướng dẫn hoàn toàn khác về giọng điệu và cấu trúc.

> **EN:** A styling subagent that @mentions your design system files will apply consistent CSS patterns. When the subagent runs, those files load into the context automatically, so it knows your color variables, spacing conventions, and component patterns before it even starts writing any CSS.

**VI:** Một styling subagent được @mention tới các file design system của bạn sẽ áp dụng các CSS pattern nhất quán. Khi subagent chạy, các file đó tự động được nạp vào context, nhờ vậy nó nắm được các biến màu sắc, quy ước khoảng cách và component pattern của bạn ngay cả trước khi bắt đầu viết bất kỳ đoạn CSS nào.

> **EN:** Subagents that claim expertise rarely help. Prompts like "you are a Python expert" or "you are a Kubernetes specialist" add no value because Claude already has that knowledge. The overhead of launching a subagent, losing visibility into its work, and compressing its findings into a summary only makes sense when the subagent does something that the main thread can't—like applying a custom system prompt or keeping exploratory work isolated.

**VI:** Những subagent tự nhận là chuyên gia hiếm khi mang lại lợi ích. Các prompt như "you are a Python expert" hay "you are a Kubernetes specialist" không thêm giá trị gì vì Claude đã có sẵn kiến thức đó rồi. Chi phí phát sinh từ việc khởi chạy subagent, mất khả năng theo dõi trực tiếp công việc của nó và phải nén kết quả thành một bản tóm tắt chỉ có ý nghĩa khi subagent làm được điều mà luồng chính không làm được — chẳng hạn như áp dụng một system prompt tùy chỉnh hoặc cô lập quá trình tìm hiểu.

> **EN:** Sequential subagent pipelines create problems. Consider a three-agent flow: one to reproduce a bug, one to debug it, and one to fix it. Pipelines work when tasks are truly independent. They fail when each step depends on discoveries from the previous step.

**VI:** Các pipeline subagent tuần tự thường tạo ra rắc rối. Hãy thử nghĩ đến một luồng ba agent: một để tái hiện bug, một để debug và một để sửa bug. Pipeline chỉ hoạt động tốt khi các tác vụ thực sự độc lập. Chúng sẽ thất bại khi mỗi bước đều phụ thuộc vào những phát hiện của bước trước đó.

> **EN:** Test-runner subagents tend to hide information you need. When tests fail, you want the full output to diagnose issues. A subagent that returns "tests failed" forces you to create additional debug scripts to get details that would have been visible in direct output. Testing has shown that the test-runner pattern performed worst among all configurations.

**VI:** Các subagent chạy test thường giấu đi những thông tin bạn cần. Khi test lỗi, bạn muốn thấy toàn bộ output để chẩn đoán nguyên nhân. Một subagent chỉ trả về "tests failed" sẽ buộc bạn phải tạo thêm các script debug khác để lấy những chi tiết vốn đã hiển thị rõ nếu xem output trực tiếp. Thử nghiệm thực tế cho thấy mô hình test-runner có hiệu quả kém nhất trong tất cả các cấu hình.

> **EN:** Across the series, we covered how subagents work as isolated threads that return summaries, how to create them with the /agents command, and how to design them with structured outputs and specific descriptions. Use them for research, reviews, and tasks needing custom system prompts. But avoid them for expert claims, multi-step pipelines, and test runners.

**VI:** Xuyên suốt loạt bài này, chúng ta đã tìm hiểu cách các subagent hoạt động như những luồng tách biệt chỉ trả về bản tóm tắt, cách tạo chúng bằng lệnh /agents, và cách thiết kế chúng với đầu ra có cấu trúc cùng phần mô tả cụ thể. Hãy dùng chúng cho việc nghiên cứu, rà soát (review) và các tác vụ cần system prompt tùy chỉnh. Tuy nhiên, hãy tránh dùng chúng cho các tuyên bố mang tính chuyên gia, pipeline nhiều bước và trình chạy kiểm thử (test runner).

> **EN:** The key question: does the intermediate work matter? If not, then delegate it.

**VI:** Câu hỏi then chốt: quá trình xử lý trung gian có quan trọng không? Nếu không, hãy ủy quyền việc đó.
