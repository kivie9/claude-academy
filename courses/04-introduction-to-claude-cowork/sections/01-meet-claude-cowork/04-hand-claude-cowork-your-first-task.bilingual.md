# 1.4 — Hand Claude Cowork your first task
**Tiêu đề (VI):** Giao nhiệm vụ đầu tiên cho Claude Cowork
- **Khóa học:** Introduction to Claude Cowork · **Chương 1:** Meet Claude Cowork
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-claude-cowork/the-task-loop
- **Bản tiếng Anh nguyên gốc:** [`04-hand-claude-cowork-your-first-task.en.md`](./04-hand-claude-cowork-your-first-task.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> ###

**VI:** ###

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 24 minutes*

**VI:** *Thời lượng ước tính: 24 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau khi hoàn thành bài học này, bạn sẽ có thể:

> **EN:**
> - Walk a Cowork task end-to-end: through delegation, mid-task steering, and final review

**VI:** - Thực hiện một tác vụ Cowork từ đầu đến cuối (end-to-end): từ giao việc, điều hướng giữa chừng cho đến rà soát kết quả cuối cùng

> **EN:**
> - Respond to Cowork's clarifying questions in a way that produces better output

**VI:** - Trả lời các câu hỏi làm rõ của Cowork theo cách giúp tạo ra kết quả đầu ra tốt hơn

> **EN:**
> - Course-correct when Claude heads in the wrong direction

**VI:** - Điều chỉnh hướng đi kịp thời khi Claude đi chệch hướng

## Watch one go end-to-end
## Xem quy trình thực tế từ đầu đến cuối

> **EN:**
> This video walks through a single, real piece of work from delegation to
> deliverable: the prompt, the clarifying questions Claude asks, the moment
> the user reroutes mid-task, and the finished result at the end. Notice the
> rhythm — it's less like prompting a chatbot and more like briefing a smart
> colleague who's about to disappear into a task and come back with something
> done.

**VI:** Video này trình bày một công việc thực tế xuyên suốt từ lúc giao việc đến khi ra thành phẩm: câu prompt, những câu hỏi làm rõ của Claude, thời điểm người dùng điều hướng lại giữa chừng và kết quả hoàn chỉnh ở cuối quy trình. Hãy chú ý nhịp làm việc — nó ít giống việc nhắn lệnh cho một chatbot mà giống như việc giao đầu bài cho một đồng nghiệp thông minh, người sẽ tập trung xử lý công việc rồi quay lại với sản phẩm đã hoàn thành.

### Key takeaways
### Điểm cốt lõi cần nhớ

> **EN:**
> - **Claude asks before it commits.** Most non-trivial tasks start with a clarifying question or two. The questions are how Claude closes context gaps before the work starts, not friction in the way.

**VI:** - **Claude sẽ hỏi trước khi bắt tay vào làm.** Hầu hết các tác vụ phức tạp đều bắt đầu bằng một hoặc hai câu hỏi làm rõ. Đây là cách Claude lấp đầy những khoảng trống ngữ cảnh trước khi làm việc, chứ không phải sự rườm rà cản trở.

> **EN:**
> - **You can steer mid-task.** If Claude is heading in the wrong direction, jump in. You don't have to wait for it to finish and start over.

**VI:** - **Bạn có thể điều hướng giữa chừng.** Nếu thấy Claude đang đi sai hướng, hãy can thiệp ngay. Bạn không cần phải đợi nó làm xong rồi mới bắt đầu lại từ đầu.

> **EN:**
> - **The finished deliverable is the artifact, not the chat.** Claude makes changes 
> to the files on your computer. Your job at the end is to review it the way you'd review a colleague's work.

**VI:** - **Thành phẩm cuối cùng là tệp kết quả (artifact), không phải đoạn chat.** Claude sẽ chỉnh sửa trực tiếp các tệp trên máy tính của bạn. Nhiệm vụ của bạn ở bước cuối là rà soát lại giống như cách bạn kiểm tra bài làm của một đồng nghiệp.

## Delegate your first task
## Giao nhiệm vụ đầu tiên của bạn

> **EN:**
> You picked a task in previous lessons. Now is when it leaves your plate. Open Claude, choose where the context for the task lives (a folder on your computer if you're in the desktop app, otherwise a project), turn on any connectors that hold relevant context for the task, and write your prompt.

**VI:** Bạn đã chọn một tác vụ ở các bài học trước. Giờ là lúc giao nó ra khỏi tay bạn. Hãy mở Claude, chọn nơi chứa ngữ cảnh cho tác vụ (một thư mục trên máy tính nếu bạn dùng ứng dụng desktop, hoặc một Project nếu không), bật các Connectors chứa ngữ cảnh liên quan đến tác vụ và viết prompt của bạn.

> **EN:**
> A good Cowork prompt does three things:

**VI:** Một prompt tốt cho Cowork cần đáp ứng ba yếu tố:

> **EN:**
> - **Names the deliverable.** "A one-page brief," "a slide for the QBR," "a ranked list with notes per candidate." Specifics about format and length save you a regenerate.

**VI:** - **Nêu rõ sản phẩm đầu ra.** "Một bản tóm tắt một trang", "một slide cho buổi họp QBR", "một danh sách xếp hạng kèm ghi chú cho từng ứng viên". Việc chỉ rõ định dạng và độ dài sẽ giúp bạn đỡ mất công tạo lại.

> **EN:**
> - **Names the inputs.** Which folder, which channels, which date range, which application. Cowork is only as good as the context you point it at.

**VI:** - **Nêu rõ dữ liệu đầu vào.** Thư mục nào, kênh nào, khoảng thời gian nào, ứng dụng nào. Cowork chỉ làm tốt ngang tầm với ngữ cảnh mà bạn chỉ định cho nó.

> **EN:**
> - **Names additional specifics or nuances Claude would need to get the job done.** *"I want to see base, best, and worst case scenarios that also account for the 3 new locations we opened in Q3 last year."* That sentence directs Claude on the type of output you're looking for, and provides key insights from your expertise that Claude might not see.

**VI:** - **Nêu rõ các chi tiết bổ sung hoặc sắc thái đặc thù mà Claude cần biết để hoàn thành công việc.** *"Tôi muốn xem các kịch bản cơ sở, khả quan nhất và xấu nhất, trong đó có tính đến 3 địa điểm mới mà chúng tôi đã mở vào Q3 năm ngoái."* Câu này định hướng cho Claude về loại kết quả bạn đang tìm kiếm, đồng thời cung cấp những thông tin chuyên môn quan trọng mà Claude có thể không tự nhận ra.

> **EN:**
> Build an example Cowork prompt in the interactive below.

**VI:** Hãy tự xây dựng một prompt mẫu cho Cowork trong phần tương tác dưới đây.

> **EN:**
> Build the prompt

**VI:** Xây dựng prompt

> **EN:**
> Deliverable

**VI:** Sản phẩm đầu ra

> **EN:**
> four-page memoslide for the QBRranked list with notes

**VI:** bản ghi nhớ 4 trang · slide cho buổi họp QBR · danh sách xếp hạng kèm ghi chú

> **EN:**
> Inputs

**VI:** Dữ liệu đầu vào

> **EN:**
> Q3 Competitive Review folderlast quarter’s memo as format referenceanalyst-call PDFs only

**VI:** Thư mục Q3 Competitive Review · bản ghi nhớ quý trước làm mẫu định dạng · chỉ dùng các tệp PDF cuộc gọi phân tích

> **EN:**
> Nuance

**VI:** Chi tiết đặc thù

> **EN:**
> for the executive team at the leadership offsite — help them decide on the new pricing tierlead with the recommendationflag anything we can’t verify

**VI:** dành cho ban điều hành tại buổi họp chiến lược — giúp họ quyết định gói giá mới · mở đầu bằng đề xuất chính · đánh dấu mọi thông tin chưa thể kiểm chứng

> **EN:**
> Write a message…

**VI:** Nhập tin nhắn…

> **EN:**
> Ask Sonnet 4.6

**VI:** Hỏi Sonnet 4.6

> **EN:**
> Leave a row empty and Cowork will usually ask you for it.

**VI:** Nếu bạn bỏ trống một hàng, Cowork thường sẽ hỏi lại bạn thông tin đó.

> **EN:**
> If you're used to prompting a chatbot, this will feel like more upfront work — it is. The trade is that more of the back-and-forth happens upfront, before Claude starts, instead of across five rounds of "actually, can you also..."

**VI:** Nếu bạn đã quen nhắn lệnh cho chatbot, cách này sẽ có cảm giác tốn công chuẩn bị ban đầu hơn — đúng là như vậy. Đổi lại, phần lớn quá trình trao đổi qua lại diễn ra ngay từ đầu trước khi Claude bắt tay vào làm, thay vì kéo dài qua năm lượt chỉnh sửa kiểu "à mà bạn có thể thêm..."

## Answer the clarifying questions
## Trả lời các câu hỏi làm rõ

> **EN:**
> Claude asks questions to clarify any ambiguities about your objectives before it gets into the work. When you're chatting, you collaborate as you go — context shows up turn by turn. When you delegate to Cowork, Claude goes off and returns with a completed artifact. Anything that might trip it up — any gaps in its understanding — comes up through the questions before it dives in.

**VI:** Claude sẽ đặt câu hỏi để làm rõ mọi điểm còn mơ hồ về mục tiêu của bạn trước khi bắt đầu làm việc. Khi chat thông thường, bạn phối hợp từng bước — ngữ cảnh xuất hiện qua từng lượt trao đổi. Còn khi giao việc cho Cowork, Claude sẽ tự xử lý và quay lại với một artifact hoàn chỉnh. Bất kỳ điều gì có thể khiến nó vướng mắc — tức những khoảng trống trong mức độ hiểu bài — đều được đưa ra thành câu hỏi trước khi nó bắt tay vào thực hiện.

> **EN:**
> Most are easy: Claude presents a couple of options and you click the one that fits. If none of the options fit, you can answer in your own words.

**VI:** Phần lớn các câu hỏi rất đơn giản: Claude đưa ra vài lựa chọn và bạn chỉ cần nhấp vào phương án phù hợp. Nếu không có lựa chọn nào khớp, bạn có thể tự trả lời bằng lời của mình.

> **EN:**
> Below are some examples of the questions you might receive from Cowork after submitting the prompt you built above.

**VI:** Dưới đây là một số ví dụ về các câu hỏi bạn có thể nhận được từ Cowork sau khi gửi prompt vừa tạo ở trên.

> **EN:**
> Cowork is asking you a few things

**VI:** Cowork đang hỏi bạn một vài điều

### I see two memos in this folder — *Q2-board-memo.docx* and *Q2-board-memo-FINAL.docx*. **Which should I match?**
### Tôi thấy có hai bản ghi nhớ trong thư mục này — *Q2-board-memo.docx* và *Q2-board-memo-FINAL.docx*. **Tôi nên bám theo bản nào?**

> **EN:**
> 1 of 4

**VI:** 1 / 4

> **EN:**
> 1Q2-board-memo-FINAL.docx (Recommended)2Q2-board-memo.docx3Either — they’re close enough

**VI:** 1. Q2-board-memo-FINAL.docx (Khuyên dùng) · 2. Q2-board-memo.docx · 3. Bản nào cũng được — cả hai khá giống nhau

> **EN:**
> Skip

**VI:** Bỏ qua

> **EN:**
> ↑↓ to navigateEnter to selectEsc to skip

**VI:** ↑↓ để di chuyển · Enter để chọn · Esc để bỏ qua

> **EN:**
> Pick an answer to see what it tells Cowork.

**VI:** Chọn một câu trả lời để xem điều đó truyền đạt gì cho Cowork.

## Steer mid-task
## Điều hướng giữa chừng

> **EN:**
> Watch Cowork's plan and progress as it works. If it's going off-track — wrong source, wrong format, wrong tone — interrupt. You can also stop the run if it's substantially off, refine the prompt, and start again with what you've learned. Most people's instinct from chatting is to wait until the response is done and then regenerate. Resist that. Cowork is built for course corrections, and the cost of a redirect is low.

**VI:** Hãy theo dõi kế hoạch và tiến độ của Cowork trong lúc nó làm việc. Nếu thấy nó đang đi chệch hướng — sai nguồn, sai định dạng, sai giọng văn — hãy ngắt ngang ngay. Bạn cũng có thể dừng hẳn lượt chạy nếu nó lệch hướng quá nhiều, tinh chỉnh lại prompt và chạy lại dựa trên những gì bạn vừa rút kinh nghiệm. Thói quen của hầu hết mọi người khi dùng chat là đợi phản hồi xong xuôi rồi mới tạo lại. Hãy bỏ thói quen đó. Cowork được thiết kế để điều chỉnh hướng đi ngay trong quá trình chạy, và chi phí để chuyển hướng là rất thấp.

> **EN:**
> Steer the example task below and see how Claude responds.

**VI:** Hãy thử điều hướng tác vụ mẫu dưới đây và xem cách Claude phản hồi.

> **EN:**
> Steer mid-task

**VI:** Điều hướng giữa chừng

> **EN:**
> Help me draft the Q3 competitive memo for the leadership offsite.

**VI:** Hãy giúp tôi soạn bản ghi nhớ phân tích cạnh tranh Q3 cho buổi họp chiến lược của ban lãnh đạo.

> **EN:**
> I’ll read the analyst-call PDFs and last quarter’s memo, cross-reference each competitor’s pricing changes against our positioning notes, then draft against the Q2 board-memo template.

**VI:** Tôi sẽ đọc các tệp PDF cuộc gọi phân tích và bản ghi nhớ quý trước, đối chiếu các thay đổi về giá của từng đối thủ với ghi chú định vị của chúng ta, sau đó soạn thảo theo mẫu bản ghi nhớ hội đồng Q2.

> **EN:**
> Read 3 files, searched 2 folders›

**VI:** Đã đọc 3 tệp, tìm kiếm 2 thư mục ›

> **EN:**
> Writing draft · section 2 of 4›

**VI:** Đang viết bản nháp · phần 2 / 4 ›

> **EN:**
> Progress

**VI:** Tiến độ

> **EN:**
> Read source PDFs and last quarter’s memo

**VI:** Đọc các tệp PDF nguồn và bản ghi nhớ quý trước

> **EN:**
> Cross-reference pricing changes

**VI:** Đối chiếu các thay đổi về giá

> **EN:**
> Outline three competitor moves

**VI:** Phác thảo ba động thái của đối thủ

> **EN:**
> 4Drafting against Q2 board-memo template

**VI:** 4. Đang soạn thảo theo mẫu bản ghi nhớ hội đồng Q2

> **EN:**
> 5Review against original prompt

**VI:** 5. Rà soát lại theo prompt ban đầu

> **EN:**
> Write a message… (click Send to steer mid-task)

**VI:** Nhập tin nhắn… (nhấp Gửi để điều hướng giữa chừng)

> **EN:**
> Send

**VI:** Gửi

> **EN:**
> Reset

**VI:** Đặt lại

## Review the finished deliverable
## Rà soát thành phẩm cuối cùng

> **EN:**
> When Claude is done, you can preview the file in the app. The file is also in your folder, so you can open it up and see it there.

**VI:** Khi Claude hoàn tất, bạn có thể xem trước tệp ngay trong ứng dụng. Tệp đó cũng nằm sẵn trong thư mục của bạn, nên bạn có thể mở trực tiếp để kiểm tra.

> **EN:**
> Review it the way you'd read a draft from someone you trust but don't yet fully know — with your discernment turned on. Things to check, especially the first few times:

**VI:** Hãy rà soát bản nháp đó như cách bạn đọc bài của một người bạn tin tưởng nhưng chưa hoàn toàn hiểu rõ năng lực — tức là luôn giữ sự tỉnh táo và đánh giá kỹ lưỡng. Những điều cần kiểm tra, đặc biệt trong vài lần đầu:

> **EN:**
> - **Does it meet the actual objective?** Or did it produce something subtly different from what you asked for?

**VI:** - **Nó có đáp ứng đúng mục tiêu thực tế không?** Hay nó lại tạo ra thứ gì đó hơi khác so với yêu cầu của bạn?

> **EN:**
> - **Are the facts accurate?** If Claude references facts or figures, confirm they're correct by reviewing the source material. Start by asking Claude to identify the docs it pulled from, then check them yourself.

**VI:** - **Các thông tin thực tế có chính xác không?** Nếu Claude trích dẫn sự kiện hoặc số liệu, hãy đối chiếu lại với tài liệu gốc để xác nhận tính chính xác. Bắt đầu bằng cách yêu cầu Claude chỉ rõ những tài liệu nó đã lấy thông tin, sau đó tự mình kiểm tra lại.

> **EN:**
> - **Does anything sound made up?** A specific date, name, or quote that you can't trace to an input is a flag, not a feature.

**VI:** - **Có chi tiết nào nghe như bịa đặt không?** Một ngày tháng, tên riêng hoặc trích dẫn cụ thể mà bạn không thể truy xuất từ dữ liệu đầu vào là một dấu hiệu cảnh báo, chứ không phải điểm cộng.

> **EN:**
> If the draft is mostly right, tell Claude what to change rather than starting over. Claude remembers the conversation and edits faster than it regenerates.

**VI:** Nếu bản nháp nhìn chung đã ổn, hãy chỉ cho Claude biết cần sửa chỗ nào thay vì làm lại từ đầu. Claude ghi nhớ ngữ cảnh cuộc trò chuyện và chỉnh sửa nhanh hơn nhiều so với việc tạo lại toàn bộ.

> **EN:**
> If the draft is wrong in a load-bearing way, the prompt was missing the load-bearing piece of context. Point Claude to the new context and ask it to make adjustments.

**VI:** Nếu bản nháp sai ở phần cốt lõi, nghĩa là prompt ban đầu đã thiếu mảnh ghép ngữ cảnh then chốt. Hãy chỉ cho Claude ngữ cảnh mới đó và yêu cầu nó điều chỉnh lại.

## Try it now
## Thực hành ngay

> **EN:**
> Take the task you identified in Lesson 3 — or pick one now. Hand it to Cowork using the process you just walked through — name the deliverable, the inputs, and any nuance; answer the clarifying questions specifically; steer if it drifts; review the result with your discernment on. The first run is the one that teaches you the most.

**VI:** Hãy lấy tác vụ bạn đã xác định ở Bài 3 — hoặc chọn một tác vụ ngay bây giờ. Giao nó cho Cowork theo đúng quy trình bạn vừa tìm hiểu: nêu rõ sản phẩm đầu ra, dữ liệu đầu vào và các chi tiết đặc thù; trả lời cụ thể các câu hỏi làm rõ; điều hướng nếu thấy lệch hướng; và rà soát kết quả một cách tỉnh táo. Lần chạy đầu tiên chính là lần mang lại cho bạn nhiều bài học nhất.

## What’s next
## Tiếp theo là gì

> **EN:**
> You've now done it once. In Module 2, you'll start making Cowork *yours* — keeping the context that worked, the workflows you want repeated, and the expertise your team relies on, so you don't re-supply it every time you start a task.

**VI:** Vậy là bạn đã thực hiện xong một lần. Ở Học phần 2, bạn sẽ bắt đầu biến Cowork thành công cụ *của riêng mình* — lưu giữ những ngữ cảnh hiệu quả, các quy trình làm việc muốn lặp lại và kiến thức chuyên môn mà nhóm bạn tin dùng, để không phải cung cấp lại từ đầu mỗi khi bắt đầu một tác vụ.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** Correction: The video's list of plans leaves out Ultra. The word in brackets, at 0:30, corrects what the video says.

**VI:** Đính chính: Danh sách các gói dịch vụ được nhắc trong video còn thiếu gói Ultra. Từ nằm trong dấu ngoặc vuông ở mốc 0:30 dùng để hiệu đính lại lời nói trong video.

> **EN:** Claude Cowork meets you where your work happens, and allows you to delegate complete tasks to Claude. If it's on your computer, Claude can find and edit it. If it's in the cloud, Claude connects through services like Google Drive, Notion, and Slack. If it's in the browser, Claude is there too through Claude in Chrome. Describe what you need done and Claude does it. You can watch it work, steer when it matters, or step away and come back to the results.

**VI:** Claude Cowork hiện diện ngay tại nơi công việc của bạn diễn ra và cho phép bạn giao trọn vẹn các tác vụ cho Claude. Nếu tài liệu nằm trên máy tính, Claude có thể tìm và chỉnh sửa nó. Nếu nằm trên đám mây, Claude kết nối thông qua các dịch vụ như Google Drive, Notion và Slack. Nếu ở trên trình duyệt, Claude cũng có mặt nhờ Claude in Chrome. Bạn chỉ cần mô tả việc cần làm và Claude sẽ thực hiện. Bạn có thể theo dõi quá trình làm việc, điều hướng khi cần thiết, hoặc rời đi và quay lại nhận kết quả.

> **EN:** Claude Cowork is generally available in the Claude Desktop app on macOS and Windows for Pro, Max, [Ultra,] Team, and Enterprise users. To get started, open Claude Desktop and click the Cowork tab. In a regular Claude chat, you work with Claude step-by-step. In Cowork, you hand off tasks and Claude handles the rest while you focus on other work.

**VI:** Claude Cowork đã chính thức khả dụng trong ứng dụng Claude Desktop trên macOS và Windows dành cho người dùng các gói Pro, Max, [Ultra,] Team và Enterprise. Để bắt đầu, hãy mở Claude Desktop và nhấp vào thẻ Cowork. Trong một cuộc trò chuyện Claude thông thường, bạn làm việc cùng Claude theo từng bước. Còn trong Cowork, bạn bàn giao tác vụ và Claude sẽ lo phần còn lại trong khi bạn tập trung vào các công việc khác.

> **EN:** First, give Claude access to a folder on your computer. Select the folder directory or project you want Claude to operate in. It asks permission before making changes to your file system. Claude can now read, create, and edit files in that folder directly. You can favorite the folders you go to most or select multiple folders to connect disparate data sources.

**VI:** Đầu tiên, hãy cấp cho Claude quyền truy cập vào một thư mục trên máy tính của bạn. Chọn đường dẫn thư mục hoặc Project mà bạn muốn Claude thao tác. Hệ thống sẽ xin phép trước khi thực hiện thay đổi trên hệ thống tệp của bạn. Giờ đây, Claude có thể đọc, tạo và chỉnh sửa trực tiếp các tệp trong thư mục đó. Bạn có thể đánh dấu yêu thích những thư mục hay dùng nhất hoặc chọn nhiều thư mục để kết nối các nguồn dữ liệu rời rạc.

> **EN:** Second, connect your tools. Cowork supports connectors that link Claude to services. These let Claude pull context from where your work already lives.

**VI:** Thứ hai, hãy kết nối các công cụ của bạn. Cowork hỗ trợ các Connectors giúp liên kết Claude với nhiều dịch vụ khác nhau. Nhờ đó, Claude có thể lấy ngữ cảnh trực tiếp từ nơi công việc của bạn vốn đang lưu trữ.

> **EN:** Third, if you've set up Claude in Chrome, Cowork can use it for browser-based tasks: reading web pages, extracting data from sites, and navigating across tabs.

**VI:** Thứ ba, nếu bạn đã thiết lập Claude in Chrome, Cowork có thể sử dụng công cụ này cho các tác vụ trên trình duyệt như đọc trang web, trích xuất dữ liệu từ các trang và điều hướng qua lại giữa các thẻ (tab).

> **EN:** Under Settings, you can also click the Cowork tab and set global instructions that apply to every session, like context about your role or directions to create files as Word docs instead of markdown.

**VI:** Trong phần Settings, bạn cũng có thể nhấn vào tab Cowork để thiết lập các hướng dẫn chung áp dụng cho mọi phiên làm việc, chẳng hạn như ngữ cảnh về vai trò của bạn hoặc yêu cầu tạo file dưới dạng tài liệu Word thay vì markdown.

> **EN:** One thing to keep in mind, your Cowork sessions are stored locally on your device. And the desktop app needs to stay open while Claude is working on a task.

**VI:** Có một điều cần lưu ý là các phiên Cowork của bạn được lưu cục bộ trên thiết bị, và ứng dụng desktop cần luôn được mở trong suốt quá trình Claude thực hiện tác vụ.

> **EN:** Let's start with something really simple to show how Claude can work directly with your local files. You have a Downloads folder full of months of accumulated files: PDFs, spreadsheets, screenshots, and duplicates. Just a ton of random stuff. You connect it and tell Claude, "Organize my Downloads folder. Scan the contents and propose a plan." "Categories to create, how files should be sorted, naming conventions to apply, and files to flag for a review or deletion." "Show me the plan before making changes."

**VI:** Hãy bắt đầu với một ví dụ thật đơn giản để thấy cách Claude làm việc trực tiếp với các file cục bộ của bạn. Giả sử bạn có một thư mục Downloads chứa đầy đủ các loại file tích tụ qua nhiều tháng: PDF, bảng tính, ảnh chụp màn hình và các file trùng lặp — đủ thứ lộn xộn. Bạn kết nối thư mục đó và yêu cầu Claude: "Hãy sắp xếp lại thư mục Downloads của tôi. Quét toàn bộ nội dung và đề xuất một kế hoạch." "Bao gồm các danh mục cần tạo, cách phân loại file, quy ước đặt tên cần áp dụng và những file cần đánh dấu để xem xét hoặc xóa." "Hãy cho tôi xem kế hoạch trước khi thực hiện thay đổi."

> **EN:** Claude comes back with a proposed structure: documents, spreadsheets, presentations, images, and a duplicates folder collecting redundant copies. It suggests date-based naming conventions and flags four files that look like duplicates for review.

**VI:** Claude phản hồi với một cấu trúc đề xuất gồm các thư mục: tài liệu, bảng tính, bài thuyết trình, hình ảnh và một thư mục chứa các bản sao trùng lặp. Công cụ này cũng gợi ý quy ước đặt tên theo ngày và đánh dấu bốn file có dấu hiệu trùng lặp để bạn xem xét.

> **EN:** You look at the flagged duplicates and notice two of them are actually different versions you want to keep. You tell Claude, "Move those two to a review folder instead of deleting them and go ahead with the rest of the plan." Claude adjusts and continues on.

**VI:** Bạn kiểm tra các file bị đánh dấu trùng lặp và nhận ra có hai file thực chất là các phiên bản khác nhau mà bạn muốn giữ lại. Bạn nói với Claude: "Hãy chuyển hai file đó vào một thư mục chờ xem xét thay vì xóa chúng, rồi tiếp tục thực hiện phần còn lại của kế hoạch." Claude điều chỉnh lại và tiếp tục xử lý.

> **EN:** As Claude works, you can watch the progress in the top right corner. You can click on each task to see details or ask questions. Files actually move on your machine. When it finishes, your Downloads folder is organized, renamed, and cleaned up.

**VI:** Trong lúc Claude làm việc, bạn có thể theo dõi tiến độ ở góc trên bên phải. Bạn có thể nhấn vào từng tác vụ để xem chi tiết hoặc đặt câu hỏi. Các file thực sự được di chuyển trực tiếp trên máy của bạn. Khi hoàn tất, thư mục Downloads của bạn đã được sắp xếp gọn gàng, đổi tên và dọn dẹp sạch sẽ.

> **EN:** In a regular chat, Claude could describe how to organize your files. In Cowork, Claude does it.

**VI:** Trong một cuộc trò chuyện thông thường, Claude chỉ có thể mô tả cách sắp xếp file cho bạn. Còn trong Cowork, Claude trực tiếp thực hiện điều đó.

> **EN:** That's the core Cowork loop. Claude proposes a plan and waits for your approval before taking action. You can adjust the plan, redirect the approach, or tell Claude to skip certain steps. Once you approve, Claude executes directly in your file system.

**VI:** Đó chính là vòng lặp cốt lõi của Cowork. Claude đề xuất kế hoạch và chờ bạn phê duyệt trước khi hành động. Bạn có thể điều chỉnh kế hoạch, đổi hướng tiếp cận hoặc yêu cầu Claude bỏ qua một số bước nhất định. Sau khi bạn phê duyệt, Claude sẽ thực thi trực tiếp trên hệ thống file của bạn.

> **EN:** Start with tasks that have clear boundaries, like this one, and always review what Claude produces. You're delegating the work, not the judgment.

**VI:** Hãy bắt đầu với những tác vụ có phạm vi rõ ràng như ví dụ này, và luôn kiểm tra lại kết quả mà Claude tạo ra. Bạn đang ủy quyền phần việc thực thi, chứ không phải quyền đánh giá và quyết định.
