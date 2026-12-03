# 1.1 — Steering Long Sessions
**Tiêu đề (VI):** Điều hướng các phiên làm việc dài
- **Khóa học:** Claude Code in Action · **Chương 1:** Steer the Work
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-code-in-action/486901
- **Bản tiếng Anh nguyên gốc:** [`01-steering-long-sessions.en.md`](./01-steering-long-sessions.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Prompting Claude to knock out a quick task is easy. You ask, it works, you
> check the result. But long tasks are a different game. Refactoring across a
> dozen files or building out a new feature can take hours. And the more you
> have to steer Claude along the way, the longer it drags on.

**VI:** Việc prompt Claude để xử lý nhanh một tác vụ nhỏ khá đơn giản: bạn yêu cầu, Claude thực hiện, rồi bạn kiểm tra kết quả. Nhưng những tác vụ dài lại là một câu chuyện khác. Việc refactor trên hàng chục file hay xây dựng một tính năng mới có thể mất hàng giờ. Và bạn càng phải điều hướng Claude nhiều trong suốt quá trình đó, mọi thứ lại càng kéo dài thêm.

> **EN:**
> The good news is that you have a lot of tools to help Claude during these
> long sessions. It really comes down to two habits: scope the work before
> Claude starts, and steer it while it runs. Let's walk through both.

**VI:** Tin vui là bạn có rất nhiều công cụ để hỗ trợ Claude trong những phiên làm việc dài như vậy. Mấu chốt thực ra nằm ở hai thói quen: xác định phạm vi công việc trước khi Claude bắt đầu và điều hướng nó trong khi đang chạy. Hãy cùng đi qua cả hai thói quen này.

## Scope the work first with plan mode
## Xác định phạm vi trước bằng Plan mode

> **EN:**
> Before Claude writes a single line, get it to lay out a plan. In plan mode, Claude does its research without editing your source files. It reads the code, figures out what needs to change, and hands you a plan to review.

**VI:** Trước khi Claude viết bất kỳ dòng code nào, hãy để nó lập một kế hoạch. Trong Plan mode, Claude sẽ nghiên cứu mà không chỉnh sửa các file mã nguồn của bạn. Nó đọc code, xác định những gì cần thay đổi và đưa cho bạn một bản kế hoạch để rà soát.

> **EN:**
> When you get that plan, actually read it. Don't skim it. The more thorough the plan, the fewer surprises you'll hit once Claude starts executing. If something's off or missing, just ask Claude to add it where you want. Iterating on a plan is much faster than letting Claude run and hoping for the best, then cleaning up the mess.

**VI:** Khi nhận được bản kế hoạch đó, hãy thực sự đọc kỹ chứ đừng chỉ lướt qua. Kế hoạch càng chi tiết, bạn sẽ càng ít gặp bất ngờ khi Claude bắt đầu thực thi. Nếu có điểm nào chưa ổn hoặc còn thiếu, cứ yêu cầu Claude bổ sung vào đúng chỗ bạn muốn. Việc tinh chỉnh trên kế hoạch nhanh hơn nhiều so với việc để Claude chạy đại rồi cầu may, để sau đó phải đi dọn dẹp hậu quả.

## Steer while Claude works
## Điều hướng trong khi Claude làm việc

> **EN:**
> Once Claude is running, you have a few ways to keep it pointed in the right direction. The first is compaction.

**VI:** Khi Claude đã bắt đầu chạy, bạn có một vài cách để giữ nó đi đúng hướng. Cách đầu tiên là nén ngữ cảnh (compaction).

### Compact
### Compact

> **EN:**
> Compact summarizes your conversation, uses that summary as the new context, and deletes the old messages. This frees up your context window so Claude can keep going. The risk is that something important gets dropped in the summary, and Claude drifts off course.

**VI:** Compact sẽ tóm tắt cuộc hội thoại của bạn, dùng bản tóm tắt đó làm ngữ cảnh mới và xóa các tin nhắn cũ. Việc này giúp giải phóng **context window** (cửa sổ ngữ cảnh) để Claude có thể tiếp tục làm việc. Rủi ro là một thông tin quan trọng nào đó có thể bị bỏ sót trong bản tóm tắt, khiến Claude đi chệch hướng.

> **EN:**
> So don't just run `/compact` on its own. Add instructions after the command to tell Claude how to summarize. For example, if you finished debugging a while back and now you only care about some API changes, say so:

**VI:** Vì vậy, đừng chỉ chạy lệnh `/compact` một mình. Hãy thêm chỉ dẫn phía sau lệnh để cho Claude biết cần tóm tắt như thế nào. Ví dụ, nếu bạn đã debug xong từ trước đó và giờ chỉ quan tâm đến một vài thay đổi về API, hãy nói rõ điều đó:

> **EN:**
> `/compact Focus on the --version flag implementation`

**VI:** `/compact Tập trung vào phần triển khai flag --version`

> **EN:**
> Anything you write after the command shapes what the summary keeps. That's your steering wheel for context.

**VI:** Bất cứ điều gì bạn viết sau lệnh sẽ định hình những nội dung được giữ lại trong bản tóm tắt. Đó chính là tay lái của bạn để điều khiển ngữ cảnh.

### Rewind
### Rewind

> **EN:**
> When Claude heads down the wrong path, you don't have to prompt your way back out. Rewind takes you to your last checkpoint. Every user prompt creates a checkpoint you can revert to. To open the menu, double tap escape on an empty prompt.

**VI:** Khi Claude đi sai hướng, bạn không cần phải prompt vòng vo để kéo nó quay lại. Rewind giúp bạn quay về checkpoint gần nhất. Mỗi prompt của người dùng đều tạo ra một checkpoint để bạn có thể hoàn nguyên. Để mở menu này, hãy nhấn đúp phím Escape khi ô nhập prompt đang trống.

> **EN:**
> From the rewind menu you get a few options:

**VI:** Từ menu Rewind, bạn sẽ có một vài tùy chọn:

> **EN:**
> - **Restore code and conversation** - roll back both together.

**VI:** - **Restore code and conversation** - hoàn nguyên cả code lẫn cuộc hội thoại cùng lúc.

> **EN:**
> - **Restore conversation** - roll back just the chat.

**VI:** - **Restore conversation** - chỉ hoàn nguyên phần trò chuyện.

> **EN:**
> - **Restore code** - roll back just the files.

**VI:** - **Restore code** - chỉ hoàn nguyên các file.

> **EN:**
> - **Summarize from here** - summarizes everything after the checkpoint. Great if you had a side conversation and just want to free up some space.

**VI:** - **Summarize from here** - tóm tắt mọi thứ sau checkpoint. Rất hữu ích nếu bạn vừa có một đoạn trao đổi bên lề và chỉ muốn giải phóng bớt dung lượng.

> **EN:**
> - **Summarize up to here** - summarizes everything before the checkpoint. Great when you had a long setup phase you want to compress, but you want to keep the implementation parts intact.

**VI:** - **Summarize up to here** - tóm tắt mọi thứ trước checkpoint. Rất phù hợp khi bạn có một giai đoạn thiết lập dài cần nén gọn lại, nhưng vẫn muốn giữ nguyên vẹn phần triển khai.

## Let Claude run more autonomously
## Để Claude chạy tự chủ hơn

> **EN:**
> Everything so far assumes you're hands-on, watching and correcting. If you want something more autonomous, there's goal and loop.

**VI:** Tất cả những cách trên đều giả định rằng bạn đang trực tiếp theo dõi và chỉnh sửa. Nếu muốn Claude hoạt động tự chủ hơn, bạn có thể dùng Goal và Loop.

### Goal
### Goal

> **EN:**
> Goal sets a completion condition. You describe what "done" looks like, and Claude keeps working across turns until a fast evaluator confirms those conditions are met. It won't just stop the first time it thinks it's finished.

**VI:** Goal thiết lập một điều kiện hoàn thành. Bạn mô tả trạng thái "xong" trông như thế nào, và Claude sẽ tiếp tục làm việc qua nhiều lượt cho đến khi một trình đánh giá (evaluator) nhanh xác nhận các điều kiện đó đã được đáp ứng. Nó sẽ không dừng lại ngay ở lần đầu tiên tự cho rằng mình đã làm xong.

> **EN:**
> For example:

**VI:** Ví dụ:

> **EN:**
> `/goal all tests in src/billing pass, and the type checker reports zero errors`

**VI:** `/goal tất cả bài test trong src/billing đều pass và type checker báo không có lỗi nào`

> **EN:**
> To cancel it, run `/goal clear`. One important constraint: the evaluator only reads the transcript. So your condition has to be checkable from the output Claude actually produces, like the results of a test run.

**VI:** Để hủy mục tiêu này, hãy chạy `/goal clear`. Có một ràng buộc quan trọng: trình đánh giá chỉ đọc bản ghi hội thoại (transcript). Vì vậy, điều kiện của bạn phải có thể kiểm tra được từ kết quả đầu ra mà Claude thực sự tạo ra, chẳng hạn như kết quả của một lần chạy test.

### Loop
### Loop

> **EN:**
> Loop runs a prompt on an interval between turns, either fixed or self-paced. Use it to poll something external, like a CI run or a deploy, and act when the state changes.

**VI:** Loop chạy một prompt theo chu kỳ giữa các lượt, có thể là cố định hoặc tự điều chỉnh nhịp độ. Hãy dùng tính năng này để kiểm tra định kỳ một tác vụ bên ngoài, như một lượt chạy CI hoặc quá trình deploy, và hành động khi trạng thái thay đổi.

> **EN:**
> To stop a self-paced loop while it waits for its next run, press escape. A loop on a fixed interval keeps running until you ask Claude to cancel it or seven days pass.

**VI:** Để dừng một vòng lặp tự điều chỉnh nhịp độ khi nó đang chờ lượt chạy tiếp theo, hãy nhấn phím Escape. Một vòng lặp theo chu kỳ cố định sẽ tiếp tục chạy cho đến khi bạn yêu cầu Claude hủy hoặc sau 7 ngày.

## Run parallel work with worktrees
## Chạy công việc song song với worktrees

> **EN:**
> The steering metaphor so far assumes one steering wheel in one car. But when you're running multiple agents on the same codebase, you don't want two steering wheels in one car. That's unsafe. Two Claude sessions fighting over the same files leads to conflicts.

**VI:** Hình ảnh ví von về tay lái từ đầu đến giờ mặc định rằng chỉ có một vô-lăng trên một chiếc xe. Nhưng khi bạn chạy nhiều agent trên cùng một codebase, bạn chắc chắn không muốn có hai vô-lăng trên cùng một xe. Điều đó không an toàn. Hai phiên Claude tranh giành cùng một tập file sẽ dẫn đến xung đột.

> **EN:**
> That's where worktrees come in. Instead of sessions stepping on each other, each one gets its own independent file tree.

**VI:** Đó là lúc worktree phát huy tác dụng. Thay vì các phiên làm việc giẫm chân lên nhau, mỗi phiên sẽ có một cây thư mục độc lập riêng.

> **EN:**
> Because each agent has its own tree, they can't clobber each other's changes. When a session exits, a clean worktree is automatically removed.

**VI:** Vì mỗi agent có cây thư mục riêng, chúng không thể ghi đè lên thay đổi của nhau. Khi một phiên kết thúc, một worktree sạch sẽ tự động được xóa bỏ.

> **EN:**
> There's one helpful file to know about. A `.worktreeinclude` file at the repo root lists git-ignored files to copy into each worktree. This is useful for things like an environment variable file or a local config that you need in every worktree but don't want to commit to version control.

**VI:** Có một file hữu ích bạn nên biết: file `.worktreeinclude` ở thư mục gốc của repository liệt kê các file đang bị git ignore để sao chép vào từng worktree. Điều này rất tiện cho những thứ như file biến môi trường hay cấu hình cục bộ mà bạn cần có trong mọi worktree nhưng không muốn commit vào hệ thống quản lý phiên bản.

## Putting it together
## Tổng kết lại

> **EN:**
> Handling long Claude Code sessions comes down to a handful of habits:

**VI:** Việc xử lý các phiên làm việc dài với Claude Code gói gọn trong một vài thói quen sau:

> **EN:**
> - Scope your work first, then steer.

**VI:** - Xác định phạm vi công việc trước, rồi mới điều hướng.

> **EN:**
> - Direct your compaction so the summary keeps what matters.

**VI:** - Định hướng quá trình nén ngữ cảnh để bản tóm tắt giữ lại những gì quan trọng.

> **EN:**
> - Use the rewind menu to course correct when Claude drifts.

**VI:** - Dùng menu Rewind để chỉnh lại hướng đi khi Claude bị lệch.

> **EN:**
> - Set a goal when you can describe "done" better than you can describe the steps.

**VI:** - Đặt một Goal khi bạn mô tả được trạng thái "xong" rõ ràng hơn là mô tả từng bước thực hiện.

> **EN:**
> - Run parallel work in worktrees.

**VI:** - Chạy các công việc song song trong các worktree.

> **EN:**
> Do that, and you can trust a long run without babysitting every step of it.

**VI:** Làm được như vậy, bạn có thể yên tâm để phiên làm việc chạy dài mà không cần phải canh chừng từng bước một.
