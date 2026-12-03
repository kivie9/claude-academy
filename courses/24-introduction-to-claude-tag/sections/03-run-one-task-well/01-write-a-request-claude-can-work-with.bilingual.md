# 3.1 — Write a request Claude can work with
**Tiêu đề (VI):** Viết yêu cầu để Claude có thể xử lý
- **Khóa học:** Introduction to Claude Tag · **Chương 3:** Run one task well
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-claude-tag/write-a-request-claude-can-work-with
- **Bản tiếng Anh nguyên gốc:** [`01-write-a-request-claude-can-work-with.en.md`](./01-write-a-request-claude-can-work-with.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> You have now seen Claude reply on its own, run work on a schedule, and keep going while you are away, which means you can hand it larger jobs than a single question. That kind of work benefits from a different kind of instruction than a one-off ask.

**VI:** Giờ đây bạn đã thấy Claude có thể tự động phản hồi, chạy công việc theo lịch trình và tiếp tục xử lý khi bạn vắng mặt — nghĩa là bạn có thể giao cho Claude những công việc lớn hơn thay vì chỉ một câu hỏi đơn lẻ. Loại công việc đó sẽ hiệu quả hơn với một cách hướng dẫn khác so với một yêu cầu hỏi đáp một lần.

> **EN:**
> When you hand Claude a task or a responsibility rather than a question, think about what Claude would need to understand the work well enough to know when to step in, when it is done, and how to decide something when you are not around. This lesson walks through choosing the work, writing that request, and what to expect while Claude carries it out.

**VI:** Khi bạn giao cho Claude một tác vụ hoặc một đầu việc phụ trách thay vì chỉ một câu hỏi, hãy nghĩ xem Claude cần gì để hiểu công việc đủ rõ: khi nào cần tham gia, khi nào được coi là hoàn thành và cách đưa ra quyết định khi bạn không có mặt. Bài học này sẽ hướng dẫn bạn cách chọn công việc, viết yêu cầu đó và những điều cần kỳ vọng trong lúc Claude thực hiện.

## Step 1: Pick the work
## Bước 1: Chọn công việc

> **EN:**
> Before you write, think through what you want, what Claude can access, and how you'll know if it worked.

**VI:** Trước khi viết, hãy nghĩ kỹ về điều bạn muốn, những gì Claude có thể truy cập và cách bạn biết được liệu kết quả có đạt yêu cầu hay không.

> **EN:**
> - **Shift from step-by-step thinking to outcome thinking:** Picture delegating to someone who understands your workspace completely. What would you ask them to pull together or figure out?

**VI:** - **Chuyển từ tư duy từng bước sang tư duy theo kết quả:** Hãy hình dung bạn đang giao việc cho một người hiểu rõ toàn bộ workspace của bạn. Bạn sẽ nhờ họ tổng hợp hoặc tìm ra điều gì?

> **EN:**
> - **Consider the inputs your task needs and make sure Claude can reach them:** Does it have access to the tools, files, and threads the work depends on? If unsure, ask `@Claude what can you access from this channel?` If Claude doesn't have what it needs, either move the task to a channel that does or ask your admin to connect the tool ([lesson 5](/courses/introduction-to-claude-tag/pick-the-right-place-for-the-work)).

**VI:** - **Xem xét các dữ liệu đầu vào mà tác vụ cần và đảm bảo Claude có thể tiếp cận chúng:** Claude có quyền truy cập vào các công cụ, tệp tin và thread mà công việc phụ thuộc vào không? Nếu không chắc chắn, hãy hỏi `@Claude what can you access from this channel?` Nếu Claude chưa có những gì cần thiết, hãy chuyển tác vụ sang một channel có đủ quyền truy cập hoặc nhờ quản trị viên kết nối công cụ đó ([bài 5](/courses/introduction-to-claude-tag/pick-the-right-place-for-the-work)).

> **EN:**
> - **Think about who can see the work:** Check if the channel is appropriate. Sensitive work belongs in a private channel ([lesson 4](/courses/introduction-to-claude-tag/claude-in-a-private-channel)).

**VI:** - **Cân nhắc xem ai có thể nhìn thấy công việc này:** Kiểm tra xem channel hiện tại có phù hợp không. Những công việc nhạy cảm nên được thực hiện trong private channel ([bài 4](/courses/introduction-to-claude-tag/claude-in-a-private-channel)).

## Step 2: Write the request
## Bước 2: Viết yêu cầu

> **EN:**
> - **State the goal, then the process that matters:** Say what you're trying to accomplish and why, and what a good result looks like and where it will go. Add the steps or constraints you care about; for the rest, knowing the intent lets Claude make good calls on the details you didn't spell out.

**VI:** - **Nêu rõ mục tiêu, sau đó mới đến quy trình quan trọng:** Cho biết bạn đang cố gắng đạt được điều gì, tại sao, kết quả tốt trông như thế nào và nó sẽ được dùng ở đâu. Bổ sung các bước hoặc ràng buộc mà bạn quan tâm; với những phần còn lại, việc hiểu rõ mục đích sẽ giúp Claude tự đưa ra lựa chọn hợp lý cho những chi tiết bạn chưa nêu cụ thể.

> **EN:**
> - **Point to the inputs you want Claude to use in the task:** It can read the channel, search the workspace, and use that channel's connections or attached files. If you have an example of a good result, link or paste it, or tell Claude where to find it.

**VI:** - **Chỉ rõ các đầu vào bạn muốn Claude sử dụng cho tác vụ:** Claude có thể đọc nội dung trong channel, tìm kiếm trên toàn workspace và sử dụng các kết nối hoặc tệp đính kèm của channel đó. Nếu bạn có một ví dụ về kết quả tốt, hãy gắn link, dán trực tiếp hoặc chỉ cho Claude nơi tìm thấy nó.

> **EN:**
> - **Build in a way to check Claude's work:** Once you've thought about what success looks like, how will you be able to tell if Claude got it right? Think about ways you can ask Claude to verify the work, like giving it a rubric for what a good result looks like, linking its sources, or separating what it verified from what it inferred.

**VI:** - **Tích hợp sẵn cách kiểm tra kết quả của Claude:** Khi bạn đã hình dung ra thế nào là thành công, làm sao bạn biết Claude đã làm đúng? Hãy nghĩ cách yêu cầu Claude tự xác minh công việc, chẳng hạn như cung cấp tiêu chí đánh giá (rubric) cho một kết quả tốt, gắn link nguồn trích dẫn, hoặc tách bạch giữa thông tin đã kiểm chứng và thông tin suy luận.

> **EN:**
> - **Tell Claude what to prioritize:** State what you care about in a good response. Consider things like the audience, the level of polish, what to avoid, or which decisions to bring back to you. When Claude faces a choice you didn't expect, these help steer its judgment.

**VI:** - **Cho Claude biết cần ưu tiên điều gì:** Nêu rõ những yếu tố bạn coi trọng trong một câu trả lời tốt. Hãy cân nhắc các khía cạnh như đối tượng đọc, mức độ trau chuốt, những điều cần tránh hoặc những quyết định nào cần hỏi lại bạn. Khi Claude gặp phải tình huống lựa chọn ngoài dự kiến, những chỉ dẫn này sẽ giúp định hướng phán đoán của nó.

> **EN:**
> - **Say what form the result should take:** A short answer belongs in the thread or channel. If people will open it, revisit it, or pass it on, ask for a page. Claude publishes the dashboard, report, or prototype on claude.ai and posts the link; the whole channel can open it, and later requests in the thread update that same link.

**VI:** - **Nêu rõ định dạng kết quả mong muốn:** Một câu trả lời ngắn phù hợp để đăng trực tiếp trong thread hoặc channel. Nếu mọi người sẽ mở ra xem, quay lại tham khảo hoặc chia sẻ tiếp, hãy yêu cầu tạo một trang (page). Claude sẽ xuất bản dashboard, báo cáo hoặc prototype lên claude.ai rồi đăng link; cả channel đều có thể mở xem và các yêu cầu tiếp theo trong thread sẽ cập nhật ngay trên chính đường link đó.

> **EN:**
> For some tasks, you may want to write the request differently:

**VI:** Với một số tác vụ, bạn có thể muốn viết yêu cầu theo cách khác:

> **EN:**
> - **For big, complex tasks that need planning,** ask Claude to propose an outline of its plan so you can align on an approach before it starts.

**VI:** - **Đối với các tác vụ lớn, phức tạp cần lập kế hoạch,** hãy yêu cầu Claude đề xuất dàn ý kế hoạch trước để bạn thống nhất hướng tiếp cận trước khi bắt đầu.

> **EN:**
> - **When the work is exploratory or ambiguous,** say so. Give Claude the question and why it matters, then leave room for it to propose a few directions before deciding how to execute.

**VI:** - **Khi công việc mang tính thăm dò hoặc còn mơ hồ,** hãy nói rõ điều đó. Đưa cho Claude câu hỏi và lý do tại sao nó quan trọng, sau đó chừa không gian để Claude đề xuất một vài hướng đi trước khi quyết định cách thực thi.

> **EN:**
> - **For proactive or scheduled work,** tell Claude what it owns and where you decide. One way to do this is to [set a north star](https://claude.com/blog/building-effective-human-agent-teams): a person posts one ambitious, measurable goal in a channel Claude reads and pins it there. Claude in that channel can then propose work toward the goal on its own.

**VI:** - **Đối với công việc chủ động hoặc chạy theo lịch trình,** hãy nói rõ phần nào Claude tự chủ và phần nào do bạn quyết định. Một cách để làm điều này là [đặt mục tiêu kim chỉ nam](https://claude.com/blog/building-effective-human-agent-teams): một thành viên đăng một mục tiêu tham vọng, có thể đo lường vào channel mà Claude có quyền đọc rồi ghim tin nhắn đó lại. Sau đó, Claude trong channel đó có thể tự đề xuất các đầu việc hướng tới mục tiêu này.

> **EN:**
> To learn how to set up and run a human-agent team, see the [Building Effective Human-Agent Teams](/courses/building-effective-human-agent-teams) course. For exampleps://claude.com/docs/claude-tag/users/use-cases).

**VI:** Để tìm hiểu cách thiết lập và vận hành một đội ngũ người–agent, hãy xem khóa học [Building Effective Human-Agent Teams](/courses/building-effective-human-agent-teams). Ví dụps://claude.com/docs/claude-tag/users/use-cases).

> **EN:**
> What did the request leave out?

**VI:** Yêu cầu này đã bỏ sót điều gì?

> **EN:**
> Each case shows a request, Claude’s reply, and where the result fell short. Pick the part of the brief that would have changed it.

**VI:** Mỗi tình huống sẽ hiển thị một yêu cầu, phản hồi của Claude và điểm mà kết quả chưa đạt. Hãy chọn phần mô tả yêu cầu (brief) lẽ ra có thể thay đổi kết quả đó.

> **EN:**
> Case 1 of 3

**VI:** Tình huống 1 / 3

> **EN:**
> Y
> @Claude compare the three status-page vendors in this thread. Use the pricing PDFs Sam posted and lay it out like last year’s CDN comparison. Link every figure to its source, and post it here for me to take into the review.

**VI:** Y
@Claude hãy so sánh ba nhà cung cấp status-page trong thread này. Sử dụng các tệp PDF báo giá mà Sam đã đăng và trình bày theo bố cục của bảng so sánh CDN năm ngoái. Gắn link nguồn cho mọi số liệu và đăng tại đây để tôi mang vào buổi review.

> **EN:**
> ClaudeHere’s the comparison in last year’s layout, every figure linked to its source. All three are solid options depending on your priorities.
> status-page-vendors · comparison table

**VI:** ClaudeĐây là bảng so sánh theo bố cục năm ngoái, mọi số liệu đều đã được gắn link nguồn. Cả ba đều là những lựa chọn tốt tùy theo mức độ ưu tiên của bạn.
status-page-vendors · bảng so sánh

> **EN:**
> Where Claude fell shortThe table is accurate and well laid out, but it doesn’t recommend one. The team still has to work out which vendor to pick before Friday.

**VI:** Điểm Claude làm chưa tớiBảng so sánh chính xác và trình bày rõ ràng, nhưng lại không đề xuất chọn nhà cung cấp nào. Cả nhóm vẫn phải tự bàn xem nên chọn bên nào trước thứ Sáu.

> **EN:**
> Missing:What it’s forWhere to look, and an exampleA way to check itWhat comes back to you

**VI:** Phần còn thiếu:Mục đích sử dụngNơi cần tìm và ví dụ mẫuCách kiểm tra kết quảĐịnh dạng kết quả trả về

> **EN:**
> Next case

**VI:** Tình huống tiếp theo

## Step 3: Let Claude work
## Bước 3: Để Claude làm việc

> **EN:**
> Claude reacts to your message and posts a short note that it's started. It keeps working without you, and if you're working in a channel, anyone in it can jump in to add context or adjust Claude's plan. Everything stays in the thread, so anyone can pick up where you left off.

**VI:** Claude sẽ thả reaction vào tin nhắn của bạn và đăng một ghi chú ngắn báo rằng nó đã bắt đầu. Nó vẫn tiếp tục làm việc ngay cả khi không có bạn, và nếu bạn đang làm việc trong một channel, bất kỳ ai ở đó cũng có thể tham gia bổ sung ngữ cảnh hoặc điều chỉnh kế hoạch của Claude. Mọi thứ đều nằm gọn trong thread, nên ai cũng có thể tiếp nối công việc từ chỗ bạn đang làm.

> **EN:**
> You'll see:

**VI:** Bạn sẽ thấy:

> **EN:**
> - A progress checklist, edited in place: A longer task gets [one message that Claude updates as it works](https://claude.com/docs/claude-tag/concepts/how-it-works#how-the-checklist-updates). Those edits send no notification, so look for items ticked off since you last checked, or say in your request that you want a message at the bigger decision points and Claude will post one in the thread.

**VI:** - Danh sách kiểm tra tiến độ (checklist) được chỉnh sửa tại chỗ: Với tác vụ dài hơn, Claude sẽ dùng [một tin nhắn duy nhất và cập nhật dần trong lúc làm việc](https://claude.com/docs/claude-tag/concepts/how-it-works#how-the-checklist-updates). Các lần chỉnh sửa này không gửi thông báo, vì vậy hãy kiểm tra những mục đã được đánh dấu hoàn thành kể từ lần xem trước, hoặc nêu trong yêu cầu rằng bạn muốn nhận tin nhắn tại các điểm quyết định lớn để Claude đăng thông báo riêng vào thread.

> **EN:**
> - A new reply when Claude needs you or has a result: A question, a problem it cannot solve alone, or the finished work. Answer its questions in the thread.

**VI:** - Một phản hồi mới khi Claude cần bạn hoặc đã có kết quả: Đó có thể là một câu hỏi, một vấn đề Claude không thể tự giải quyết, hoặc công việc đã hoàn thành. Hãy trả lời các câu hỏi của Claude ngay trong thread.

> **EN:**
> - Quiet usually means working: If the work gets blocked, Claude usually says so in a reply rather than going silent.

**VI:** - Im lặng thường có nghĩa là đang làm việc: Nếu công việc bị tắc nghẽn, Claude thường sẽ phản hồi báo lại thay vì im lặng hoàn toàn.

> **EN:**
> Editing a message you already sent may not change what Claude does; send a [new reply instead](https://claude.com/docs/claude-tag/concepts/how-it-works#reply-in-the-thread-to-steer). Each top-level message starts a new task for Claude. Keep separate tasks in different threads, but remember that Claude's channel notes apply to every thread in the channel.

**VI:** Việc chỉnh sửa tin nhắn bạn đã gửi có thể không làm thay đổi hành động của Claude; thay vào đó, hãy gửi một [phản hồi mới](https://claude.com/docs/claude-tag/concepts/how-it-works#reply-in-the-thread-to-steer). Mỗi tin nhắn cấp cao nhất (top-level message) sẽ bắt đầu một tác vụ mới cho Claude. Hãy giữ các tác vụ riêng biệt trong những thread khác nhau, nhưng lưu ý rằng các ghi chú cấp channel của Claude được áp dụng cho mọi thread trong channel đó.

> **EN:**
> Claude is partway through the prep and you would rather get it as a linked doc than a long message. Pick where you would tell it.

**VI:** Claude đang chuẩn bị được một nửa và bạn muốn nhận kết quả dưới dạng một tài liệu gắn link thay vì một tin nhắn dài. Hãy chọn nơi bạn sẽ nhắn bảo Claude.

> **EN:**
> #call-prep

**VI:** #call-prep

> **EN:**
> Y
> You9:12@Claude prep me for the Acme renewal call at 2pm: open items, the last three calls, and support history. Post it in this thread.

**VI:** Y
Bạn9:12@Claude chuẩn bị giúp tôi cho cuộc gọi gia hạn với Acme lúc 2 giờ chiều: các đầu việc còn mở, ba cuộc gọi gần nhất và lịch sử hỗ trợ. Đăng kết quả vào thread này.

> **EN:**
> Claude9:13

**VI:** Claude9:13

> **EN:**
> - ✓Pulled open items from the CRM

**VI:** - ✓Đã lấy các đầu việc còn mở từ CRM

> **EN:**
> - ✓Summarized the last three calls

**VI:** - ✓Đã tóm tắt ba cuộc gọi gần nhất

> **EN:**
> - ✱Adding support history

**VI:** - ✱Đang bổ sung lịch sử hỗ trợ

> **EN:**
> - ○Post the prep in this thread

**VI:** - ○Đăng bản chuẩn bị vào thread này

> **EN:**
> Reply in the task’s threadunder Claude’s checklistEdit your original messagechange “in this thread” to “as a linked doc”Post a new message in the channel@Claude make that a doc instead

**VI:** Trả lời trong thread của tác vụbên dưới checklist của ClaudeChỉnh sửa tin nhắn gốc của bạnđổi “vào thread này” thành “dưới dạng tài liệu gắn link”Đăng một tin nhắn mới trong channel@Claude chuyển cái đó thành một tài liệu nhé

## Step 4: Review the result
## Bước 4: Rà soát kết quả

> **EN:**
> Review Claude's work before you use it, and look more closely when more is at stake. A result in a thread arrives without the dashboards or documents you would usually check it against. Because you built verification into the request, you can follow the links, files, or queries it cited to see how it reached its answer.

**VI:** Hãy rà soát kết quả của Claude trước khi sử dụng, và kiểm tra kỹ hơn khi mức độ quan trọng cao hơn. Một kết quả trả về trong thread sẽ không đi kèm sẵn các dashboard hay tài liệu mà bạn thường dùng để đối chiếu. Vì bạn đã tích hợp bước xác minh ngay trong yêu cầu, bạn có thể lần theo các đường link, tệp tin hoặc truy vấn mà Claude trích dẫn để xem nó đã đi đến câu trả lời bằng cách nào.

> **EN:**
> If a result needs adjusting, see what Claude actually did by reading its checklist. If you spot something that needs fixing:

**VI:** Nếu kết quả cần điều chỉnh, hãy xem Claude đã thực sự làm những gì bằng cách đọc checklist của nó. Nếu bạn phát hiện điểm cần sửa:

> **EN:**
> - If Claude looked in the wrong place or couldn't reach the right one, move the task to a channel with that tool or ask your admin to connect it.

**VI:** - Nếu Claude tìm nhầm chỗ hoặc không thể truy cập đúng nơi cần thiết, hãy chuyển tác vụ sang một channel có công cụ đó hoặc nhờ quản trị viên kết nối nó.

> **EN:**
> - If Claude's work is incomplete, ask which sources or channels it searched. It may have been blocked from some of the sources you would have wanted it to use, or stopped the task early.

**VI:** - Nếu kết quả của Claude chưa đầy đủ, hãy hỏi xem nó đã tìm kiếm ở những nguồn hoặc channel nào. Có thể nó đã bị chặn quyền truy cập vào một số nguồn bạn muốn dùng, hoặc đã dừng tác vụ sớm.

> **EN:**
> - If your request wasn't clear, reply and rewrite it. Include what you want, the form, what to prioritize, and where to look.

**VI:** - Nếu yêu cầu của bạn chưa rõ ràng, hãy trả lời và viết lại yêu cầu đó. Bao gồm điều bạn muốn, định dạng kết quả, những gì cần ưu tiên và nơi cần tìm.

> **EN:**
> - If Claude missed a pattern your team follows, including how you check work, save it to memory so everyone in the channel benefits going forward ([lesson 6](/courses/introduction-to-claude-tag/refine-claudes-learning-through-feedback)).

**VI:** - Nếu Claude bỏ sót một quy chuẩn mà nhóm bạn tuân theo, bao gồm cả cách bạn kiểm tra công việc, hãy lưu quy chuẩn đó vào bộ nhớ (memory) để mọi người trong channel đều được hưởng lợi về sau ([bài 6](/courses/introduction-to-claude-tag/refine-claudes-learning-through-feedback)).

> **EN:**
> > If you run into other errors, visit the [troubleshooting page](https://claude.com/docs/claude-tag/users/troubleshooting) or contact your admin. [`@Claude !help`](https://claude.com/docs/claude-tag/users/commands#see-the-commands-available-to-you) lists the commands you can send in a thread.

**VI:** > Nếu gặp các lỗi khác, hãy truy cập [trang khắc phục sự cố](https://claude.com/docs/claude-tag/users/troubleshooting) hoặc liên hệ quản trị viên của bạn. [`@Claude !help`](https://claude.com/docs/claude-tag/users/commands#see-the-commands-available-to-you) sẽ liệt kê các lệnh bạn có thể gửi trong một thread.

## Try it
## Thực hành

### Run one real task through all four steps
### Thực hiện một tác vụ thực tế qua cả bốn bước

> **EN:**
> In your workspace · 15 minutes

**VI:** Trong workspace của bạn · 15 phút

> **EN:**
> - Pick a task and confirm Claude can reach what it needs: `@Claude what c

**VI:** - Chọn một tác vụ và xác nhận Claude có thể tiếp cận những gì nó cần: `@Claude what c

---

> **EN:**
> ### Interactive Exercises
> - **Exercise 1:** {"aria": "- group \"Interactive exercise\":\n  - text: What did the request leave out? · Each case shows a request, Claude’s reply, and where the result fell short. Pick the part of the brief that would have changed it. · Case 1 of 3 · @Claude compare the three status-page vendors in this thread. Use the pricing PDFs Sam posted and lay it out like last year’s CDN comparison. Link every figure to its source, and post it here for me to take into the review. · Claude Here’s the comparison in last year’s layout, every figure linked to its source. All three are solid options depending on your priorities. · status-page-vendors · comparison table · Where Claude fell short The table is accurate and well laid out, but it doesn’t recommend one. The team still has to work out which vendor to pick before Friday.\n  - 'group \"Case 1: what was missing\"':\n    - text: \"Missing:\"\n    - button \"What it’s for\" [ref=e61] [cursor=pointer] [offscreen]\n    - button \"Where to look, and an example\" [ref=e62] [cursor=pointer] [offscreen]\n    - button \"A way to check it\" [ref=e63] [cursor=pointer] [offscreen]\n    - button \"What comes back to you\" [ref=e64] [cursor=pointer] [offscreen]\n  - button \"Next case\" [disabled] [ref=e65] [cursor=pointer] [offscreen]", "index": 0, "text": "What did the request leave out?\nEach case shows a request, Claude’s reply, and where the result fell short. Pick the part of the brief that would have changed it.\nCase 1 of 3\n@Claude compare the three status-page vendors in this thread. Use the pricing PDFs Sam posted and lay it out like last year’s CDN comparison. Link every figure to its source, and post it here for me to take into the review.\nClaudeHere’s the comparison in last year’s layout, every figure linked to its source. All three are solid options depending on your priorities.\nstatus-page-vendors · comparison table\nWhere Claude fell shortThe table is accurate and well laid out, but it doesn’t recommend one. The team still has to work out which vendor to pick before Friday.\nMissing:What it’s forWhere to look, and an exampleA way to check itWhat comes back to you\nNext case"}
> - **Exercise 2:** {"aria": "- group \"Interactive exercise\":\n  - text: \"Claude is partway through the prep and you would rather get it as a linked doc than a long message. Pick where you would tell it. · #call-prep\"\n  - generic:\n    - text: \"You 9:12 @Claude prep me for the Acme renewal call at 2pm: open items, the last three calls, and support history. Post it in this thread. · Claude 9:13\"\n    - listitem: Pulled open items from the CRM\n    - listitem: Summarized the last three calls\n    - listitem: Adding support history\n    - listitem: Post the prep in this thread\n  - group \"Where would you tell Claude?\":\n    - button \"Reply in the task’s thread under Claude’s checklist\" [ref=e66] [cursor=pointer] [offscreen]\n    - button \"Edit your original message change “in this thread” to “as a linked doc”\" [ref=e67] [cursor=pointer] [offscreen]\n    - button \"Post a new message in the channel @Claude make that a doc instead\" [ref=e68] [cursor=pointer] [offscreen]", "index": 1, "text": "Claude is partway through the prep and you would rather get it as a linked doc than a long message. Pick where you would tell it.\n#call-prep\nYou9:12@Claude prep me for the Acme renewal call at 2pm: open items, the last three calls, and support history. Post it in this thread.\nClaude9:13\nPulled open items from the CRM\nSummarized the last three calls\nAdding support history\nPost the prep in this thread\nReply in the task’s threadunder Claude’s checklistEdit your original messagechange “in this thread” to “as a linked doc”Post a new message in the channel@Claude make that a doc instead"}

**VI:** ### Bài tập tương tác
- **Bài tập 1:** {"aria": "- group \"Bài tập tương tác\":\n  - text: Yêu cầu đã bỏ sót điều gì? · Mỗi tình huống hiển thị một yêu cầu, câu trả lời của Claude và điểm mà kết quả chưa đạt. Hãy chọn phần của bản mô tả yêu cầu (brief) đáng lẽ sẽ thay đổi kết quả đó. · Tình huống 1 / 3 · @Claude hãy so sánh ba nhà cung cấp trang trạng thái (status-page) trong thread này. Sử dụng các file PDF báo giá mà Sam đã đăng và trình bày theo bố cục bảng so sánh CDN năm ngoái. Gắn link nguồn cho mọi số liệu, rồi đăng tại đây để tôi mang vào buổi rà soát. · Claude Đây là bảng so sánh theo bố cục năm ngoái, mọi số liệu đều đã được gắn link nguồn. Cả ba đều là những lựa chọn tốt tùy thuộc vào mức độ ưu tiên của bạn. · status-page-vendors · bảng so sánh · Điểm Claude chưa đạt Bảng so sánh chính xác và trình bày rõ ràng, nhưng lại không đề xuất một lựa chọn nào. Nhóm vẫn phải tự tìm cách chốt nhà cung cấp trước thứ Sáu.\n  - 'group \"Tình huống 1: phần còn thiếu\"':\n    - text: \"Còn thiếu:\"\n    - button \"Mục đích sử dụng\" [ref=e61] [cursor=pointer] [offscreen]\n    - button \"Nơi cần tìm và ví dụ mẫu\" [ref=e62] [cursor=pointer] [offscreen]\n    - button \"Cách kiểm chứng\" [ref=e63] [cursor=pointer] [offscreen]\n    - button \"Định dạng kết quả trả về\" [ref=e64] [cursor=pointer] [offscreen]\n  - button \"Tình huống tiếp theo\" [disabled] [ref=e65] [cursor=pointer] [offscreen]", "index": 0, "text": "Yêu cầu đã bỏ sót điều gì?\nMỗi tình huống hiển thị một yêu cầu, câu trả lời của Claude và điểm mà kết quả chưa đạt. Hãy chọn phần của bản mô tả yêu cầu (brief) đáng lẽ sẽ thay đổi kết quả đó.\nTình huống 1 / 3\n@Claude hãy so sánh ba nhà cung cấp trang trạng thái (status-page) trong thread này. Sử dụng các file PDF báo giá mà Sam đã đăng và trình bày theo bố cục bảng so sánh CDN năm ngoái. Gắn link nguồn cho mọi số liệu, rồi đăng tại đây để tôi mang vào buổi rà soát.\nClaude Đây là bảng so sánh theo bố cục năm ngoái, mọi số liệu đều đã được gắn link nguồn. Cả ba đều là những lựa chọn tốt tùy thuộc vào mức độ ưu tiên của bạn.\nstatus-page-vendors · bảng so sánh\nĐiểm Claude chưa đạt Bảng so sánh chính xác và trình bày rõ ràng, nhưng lại không đề xuất một lựa chọn nào. Nhóm vẫn phải tự tìm cách chốt nhà cung cấp trước thứ Sáu.\nCòn thiếu: Mục đích sử dụng | Nơi cần tìm và ví dụ mẫu | Cách kiểm chứng | Định dạng kết quả trả về\nTình huống tiếp theo"}
- **Bài tập 2:** {"aria": "- group \"Bài tập tương tác\":\n  - text: \"Claude đang thực hiện dở phần chuẩn bị và bạn muốn nhận kết quả dưới dạng một tài liệu được gắn link thay vì một tin nhắn dài. Hãy chọn nơi bạn sẽ nhắn cho Claude. · #call-prep\"\n  - generic:\n    - text: \"Bạn 9:12 @Claude giúp tôi chuẩn bị cho cuộc gọi gia hạn hợp đồng với Acme lúc 2 giờ chiều: các đầu việc còn tồn đọng, ba cuộc gọi gần nhất và lịch sử hỗ trợ. Đăng kết quả ngay trong thread này nhé. · Claude 9:13\"\n    - listitem: Đã lấy các đầu việc còn tồn đọng từ CRM\n    - listitem: Đã tóm tắt ba cuộc gọi gần nhất\n    - listitem: Đang bổ sung lịch sử hỗ trợ\n    - listitem: Đăng phần chuẩn bị trong thread này\n  - group \"Bạn sẽ nhắn cho Claude ở đâu?\":\n    - button \"Trả lời trong thread của tác vụ ngay dưới danh sách kiểm tra của Claude\" [ref=e66] [cursor=pointer] [offscreen]\n    - button \"Chỉnh sửa tin nhắn gốc của bạn, đổi “trong thread này” thành “dưới dạng một tài liệu được gắn link”\" [ref=e67] [cursor=pointer] [offscreen]\n    - button \"Đăng một tin nhắn mới trong kênh @Claude chuyển phần đó thành tài liệu nhé\" [ref=e68] [cursor=pointer] [offscreen]", "index": 1, "text": "Claude đang thực hiện dở phần chuẩn bị và bạn muốn nhận kết quả dưới dạng một tài liệu được gắn link thay vì một tin nhắn dài. Hãy chọn nơi bạn sẽ nhắn cho Claude.\n#call-prep\nBạn 9:12 @Claude giúp tôi chuẩn bị cho cuộc gọi gia hạn hợp đồng với Acme lúc 2 giờ chiều: các đầu việc còn tồn đọng, ba cuộc gọi gần nhất và lịch sử hỗ trợ. Đăng kết quả ngay trong thread này nhé.\nClaude 9:13\nĐã lấy các đầu việc còn tồn đọng từ CRM\nĐã tóm tắt ba cuộc gọi gần nhất\nĐang bổ sung lịch sử hỗ trợ\nĐăng phần chuẩn bị trong thread này\nTrả lời trong thread của tác vụ ngay dưới danh sách kiểm tra của Claude | Chỉnh sửa tin nhắn gốc của bạn, đổi “trong thread này” thành “dưới dạng một tài liệu được gắn link” | Đăng một tin nhắn mới trong kênh @Claude chuyển phần đó thành tài liệu nhé"}
