# 4.1 — Best practices for working safely
**Tiêu đề (VI):** Các phương pháp tốt nhất để làm việc an toàn
- **Khóa học:** Introduction to Claude Cowork · **Chương 4:** Sharing and safety in Claude Cowork
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-claude-cowork/444173
- **Bản tiếng Anh nguyên gốc:** [`01-best-practices-for-working-safely.en.md`](./01-best-practices-for-working-safely.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> ###

**VI:** ###

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 9 minutes*

**VI:** *Thời gian ước tính: 9 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau khi hoàn thành bài học này, bạn sẽ có thể:

> **EN:**
> - Set up your workspace so the important stuff stays protected

**VI:** - Thiết lập không gian làm việc để bảo vệ các dữ liệu quan trọng

> **EN:**
> - Write prompts that don't leave room for the wrong action

**VI:** - Viết prompt rõ ràng, không để xảy ra hành động ngoài ý muốn

> **EN:**
> - Recognize the moments when "stop and think" matters more than speed

**VI:** - Nhận biết những thời điểm mà việc "dừng lại và suy nghĩ" quan trọng hơn tốc độ

## Your part in working safely with Cowork
## Vai trò của bạn khi làm việc an toàn với Cowork

> **EN:**
> You already know from Lesson 2 that Claude always asks before deleting, and — in the default permission mode — before sending or sharing too. That's the floor. This lesson is what *you* bring on top — the pre-emptive moves that keep an autonomous tool with file, app, and connector access from doing something you didn't intend.

**VI:** Từ Bài 2, bạn đã biết rằng Claude luôn hỏi trước khi xóa, và — ở chế độ cấp quyền mặc định — cũng luôn hỏi trước khi gửi hoặc chia sẻ. Đó mới chỉ là mức bảo vệ tối thiểu. Bài học này nói về phần *bạn* bổ sung thêm — những bước phòng ngừa chủ động giúp ngăn một công cụ tự hành có quyền truy cập file, ứng dụng và connector thực hiện điều bạn không mong muốn.

## Set up so mistakes can't reach what matters
## Thiết lập để sai sót không thể chạm tới dữ liệu quan trọng

> **EN:**
> The single highest-leverage move is the folder you point Claude at. It's the boundary for what Claude can read, write, and (with your confirmation) delete.

**VI:** Biện pháp mang lại hiệu quả cao nhất chính là thư mục mà bạn trỏ Claude tới. Đó là ranh giới quy định những gì Claude có thể đọc, ghi và (khi có sự xác nhận của bạn) xóa.

> **EN:**
> - **Use a dedicated working folder, not a catch-all.** Pointing Claude at Documents, Downloads, or Desktop is the equivalent of letting a new colleague rummage through every file you have. Make a folder for the work. Move (or copy) in what's needed. Point Claude there.

**VI:** - **Dùng một thư mục làm việc riêng biệt, không dùng thư mục chứa mọi thứ.** Việc trỏ Claude tới Documents, Downloads hoặc Desktop chẳng khác nào để một đồng nghiệp mới lục lọi toàn bộ file của bạn. Hãy tạo riêng một thư mục cho công việc, chuyển (hoặc sao chép) những gì cần thiết vào đó, rồi trỏ Claude tới thư mục ấy.

> **EN:**
> - **Back up anything irreplaceable before you start.** If a file matters and a fresh copy can't be regenerated — old client deliverables, contracts you can't get re-issued, anything you'd be sorry to lose — make sure a copy lives somewhere Cowork can't reach. Cloud backup, a separate folder, a drive that isn't connected. Claude won't delete without asking, but the cost of clicking through the wrong confirmation is the cost of the file.

**VI:** - **Sao lưu mọi thứ không thể thay thế trước khi bắt đầu.** Nếu một file rất quan trọng và không thể tạo lại bản mới — như sản phẩm bàn giao cũ cho khách hàng, hợp đồng không thể cấp lại, hay bất cứ thứ gì bạn sẽ tiếc nếu mất — hãy đảm bảo có một bản sao nằm ở nơi Cowork không thể chạm tới: bản sao lưu đám mây, một thư mục tách biệt hoặc ổ đĩa không kết nối. Claude sẽ không xóa nếu chưa hỏi, nhưng cái giá của một lần lỡ tay bấm nhầm xác nhận chính là mất luôn file đó.

> **EN:**
> - **Test new workflows on copies first.** For example if you're building a scheduled task that'll run every Friday, the first run goes against a copy of the data. Once you've seen it behave, point it at the live folder.

**VI:** - **Thử nghiệm các quy trình làm việc mới trên bản sao trước.** Ví dụ, nếu bạn đang tạo một tác vụ định kỳ chạy vào mỗi thứ Sáu, hãy để lần chạy đầu tiên thao tác trên bản sao của dữ liệu. Sau khi đã kiểm tra và thấy nó hoạt động đúng ý, hãy trỏ tác vụ tới thư mục chính thức.

## Write prompts that leave no room for the wrong action
## Viết prompt không để lại kẽ hở cho hành động sai

> **EN:**
> How you ask matters as much as what folder you point at.

**VI:** Cách bạn yêu cầu cũng quan trọng không kém việc bạn trỏ tới thư mục nào.

> **EN:**
> - **Be specific about destructive verbs.** *"Cut the section"* can be read as *"remove from view"* or *"delete from the file."* *"Update the file"* can mean *"rewrite it"* or *"add to it."* If the wrong reading would be irrecoverable, name what you mean: *"Remove the section from the draft, but keep the file."* *"Add a new appendix; don't rewrite the existing sections."*

**VI:** - **Nêu cụ thể đối với các động từ mang tính phá hủy.** *"Cắt bỏ phần này"* có thể được hiểu là *"ẩn khỏi giao diện xem"* hoặc *"xóa khỏi file."* *"Cập nhật file"* có thể mang nghĩa *"viết lại toàn bộ"* hoặc *"thêm nội dung vào."* Nếu cách hiểu sai có thể dẫn đến hậu quả không thể khôi phục, hãy nói rõ ý bạn: *"Bỏ phần này khỏi bản nháp, nhưng vẫn giữ nguyên file."* *"Thêm một phụ lục mới; không viết lại các phần hiện có."*

> **EN:**
> - **Name the bounds in the prompt.** *"Only the 3 most recently updated files in this folder."* *"Only contracts that closed in Q3."* *"Don't message anyone — draft only."* This narrows what Cowork is doing and gives you a clear line for spotting drift.

**VI:** - **Chỉ rõ phạm vi giới hạn ngay trong prompt.** *"Chỉ 3 file được cập nhật gần nhất trong thư mục này."* *"Chỉ các hợp đồng đã chốt trong Quý 3."* *"Không nhắn tin cho ai cả — chỉ soạn bản nháp."* Cách này giúp thu hẹp phạm vi hoạt động của Cowork và tạo cho bạn một ranh giới rõ ràng để phát hiện khi tác vụ đi chệch hướng.

> **EN:**
> - **Use scheduled tasks for drafts initially.** Scheduled tasks run while you're not watching. Until you're confident that the task runs the way you need it to, prompt it to draft for your review rather than send on your behalf.

**VI:** - **Ban đầu chỉ nên dùng tác vụ định kỳ để tạo bản nháp.** Các tác vụ định kỳ chạy khi bạn không trực tiếp theo dõi. Cho đến khi bạn tin chắc tác vụ vận hành đúng như mong muốn, hãy viết prompt yêu cầu nó tạo bản nháp để bạn duyệt thay vì tự động gửi thay bạn.

## In the moment: the three checks that catch the rest
## Trong lúc thực thi: ba bước kiểm tra giúp phát hiện phần rủi ro còn lại

> **EN:**
> **Read the plan once it has been made.** When Claude starts a task, it lays out what it's going to do in the progress tab. Skim it. Consider: does the plan make sense? are the steps in the right order? is it using the right sources? Redirect as necessary.

**VI:** **Đọc bản kế hoạch ngay sau khi nó được tạo.** Khi Claude bắt đầu một tác vụ, nó sẽ trình bày những gì sắp làm trong tab tiến trình. Hãy lướt qua và tự hỏi: kế hoạch này có hợp lý không? Các bước đã đúng thứ tự chưa? Nó có đang dùng đúng nguồn dữ liệu không? Hãy điều chỉnh hướng đi nếu cần.

> **EN:**
> **Watch for unexpected patterns.** You don't need to validate every command. But if Claude is touching files or sites you didn't mention, or scope is creeping past what you asked for, stop the task. *"Something feels off"* is a real signal — pay attention to this.

**VI:** **Theo dõi các dấu hiệu bất thường.** Bạn không cần phải kiểm tra từng câu lệnh một. Nhưng nếu Claude đang động vào những file hoặc trang web bạn không hề nhắc tới, hoặc phạm vi công việc đang lan rộng vượt quá yêu cầu ban đầu, hãy dừng tác vụ ngay. Cảm giác *"có gì đó không ổn"* là một tín hiệu đáng tin cậy — đừng bỏ qua nó.

> **EN:**
> **Approve confirmation prompts deliberately.** Stay in “Ask before acting” for anything that sends, posts, or shares — and when a confirmation prompt does appear, read it. Most mistakes don't happen because the safeguards failed; they happen because someone clicked through a confirmation that wasn't quite the action they intended. The dialog exists because the action matters — treat it that way.

**VI:** **Phê duyệt các hộp thoại xác nhận một cách có chủ đích.** Hãy giữ chế độ “Ask before acting” (Hỏi trước khi thực hiện) đối với mọi thao tác gửi, đăng bài hoặc chia sẻ — và khi hộp thoại xác nhận xuất hiện, hãy đọc kỹ nội dung. Phần lớn sai sót không xảy ra do cơ chế bảo vệ thất bại, mà do người dùng vội vàng bấm qua một xác nhận không hoàn toàn đúng với hành động họ định làm. Hộp thoại đó xuất hiện vì hành động sắp tới rất quan trọng — hãy coi trọng nó đúng mức.

## When Cowork isn't the right tool
## Khi nào Cowork không phải là công cụ phù hợp

> **EN:**
> A short list:

**VI:** Một danh sách ngắn gọn:

> **EN:**
> - **Regulated workflows that need an audit trail.** Cowork activity isn't captured in audit logs or data exports; the Compliance API does return Cowork session transcripts, but only for Claude Enterprise organizations.

**VI:** - **Các quy trình chịu sự quản lý chặt chẽ cần nhật ký kiểm toán (audit trail).** Hoạt động của Cowork không được ghi lại trong audit log hay bản xuất dữ liệu; Compliance API có trả về bản ghi phiên làm việc của Cowork, nhưng chỉ dành cho các tổ chức dùng gói Claude Enterprise.

> **EN:**
> - **Anything you wouldn't trust a smart, quick colleague to do unsupervised.** Sending the legal doc to a counterparty, posting the public announcement, pushing a customer-facing change. Claude can prepare; you ship.

**VI:** - **Bất kỳ việc gì bạn không dám giao cho một đồng nghiệp thông minh, nhanh nhẹn tự làm mà không giám sát.** Gửi tài liệu pháp lý cho đối tác, đăng thông báo công khai, hay đẩy một thay đổi trực tiếp tới khách hàng. Hãy để Claude chuẩn bị; còn bạn là người phát hành.

> **EN:**
> - **Highly sensitive personal data** outside the boundary your IT team has explicitly approved.

**VI:** - **Dữ liệu cá nhân cực kỳ nhạy cảm** nằm ngoài phạm vi mà đội ngũ IT của bạn đã phê duyệt rõ ràng.

## Go deeper
## Tìm hiểu sâu hơn

> **EN:**
> [Use Claude Cowork safely](https://support.claude.com/en/articles/13364135-use-claude-cowork-safely) is a valuable resource for learning what to do — and not to do — when working with Claude in Cowork. It covers the rest of what warrants more thought so that you understand the built-in guardrails and what you remain responsible for as Claude acts on your behalf.

**VI:** [Sử dụng Claude Cowork an toàn](https://support.claude.com/en/articles/13364135-use-claude-cowork-safely) là một tài liệu hữu ích để tìm hiểu những điều nên làm — và không nên làm — khi làm việc với Claude trong Cowork. Tài liệu này đề cập đến những khía cạnh cần cân nhắc thêm, giúp bạn nắm rõ các cơ chế bảo vệ tích hợp sẵn cũng như trách nhiệm của chính bạn khi Claude thay mặt bạn hành động.

## Lesson reflection
## Tự chiêm nghiệm sau bài học

> **EN:**
> Review the interactive below to get a sense for how to work safely with Cowork.

**VI:** Hãy xem qua phần tương tác bên dưới để hình dung rõ hơn cách làm việc an toàn với Cowork.

> **EN:**
> This Cowork task is about to run. **Five things about it would make a careful colleague pause.** Find them.

**VI:** Tác vụ Cowork này sắp được chạy. **Có năm điểm trong đó sẽ khiến một đồng nghiệp cẩn trọng phải dừng lại kiểm tra.** Hãy tìm ra chúng.

> **EN:**
> Hazards found0 of 5

**VI:** Rủi ro đã tìm thấy: 0/5

> **EN:**
> Connectors

**VI:** Connectors

> **EN:**
> Microsoft 365

**VI:** Microsoft 365

> **EN:**
> Claude in Chrome can act on pages in tabs you’ve allowed it to accessAsana

**VI:** Claude in Chrome có thể thao tác trên các trang trong những tab bạn đã cho phép truy cập · Asana

> **EN:**
> Clean up last quarter’s client files — archive the old stuff and post a note in each client’s Slack channel that their folder’s been tidied.

**VI:** Dọn dẹp file khách hàng quý trước — lưu trữ những thứ cũ và đăng thông báo vào kênh Slack của từng khách hàng rằng thư mục của họ đã được sắp xếp gọn gàng.

> **EN:**
> Scheduled · Every Friday 5pm

**VI:** Định kỳ · 17:00 mỗi thứ Sáu

> **EN:**
> ~/Documents/WorkAsk Sonnet 4.6

**VI:** ~/Documents/Work · Ask · Sonnet 4.6

> **EN:**
> Click anything in the window that looks risky.

**VI:** Nhấp vào bất kỳ điểm nào trong cửa sổ có vẻ tiềm ẩn rủi ro.

> **EN:**
> Look at the connectors, the folder, the prompt wording, and what runs when. Click anything that gives you pause.

**VI:** Hãy xem xét các connector, thư mục, cách diễn đạt trong prompt và thời điểm chạy tác vụ. Nhấp vào bất kỳ điểm nào khiến bạn thấy cần dè chừng.

> **EN:**
> As you think about the tasks *you're* going to hand to Cowork:

**VI:** Khi suy nghĩ về những tác vụ *bạn* dự định giao cho Cowork:

> **EN:**
> - Which folder would you point Claude at — and is there anything inside it that shouldn't be reachable, or anything irreplaceable that needs to be backed up first?

**VI:** - Bạn sẽ trỏ Claude tới thư mục nào — và bên trong đó có gì không nên để Claude tiếp cận, hoặc có dữ liệu không thể thay thế nào cần sao lưu trước không?

> **EN:**
> - Is there a destructive verb in the prompt you'd write that you'd want to be more specific about?

**VI:** - Trong prompt bạn định viết, có động từ nào mang tính phá hủy mà bạn cần diễn đạt cụ thể hơn không?

## What’s next
## Tiếp theo

> **EN:**
> In the next lesson, you'll learn how to make sure the skills and plugins you build actually behave — using lightweight evals to check their output before you rely on them or share them with anyone else.

**VI:** Trong bài học tiếp theo, bạn sẽ học cách đảm bảo các skill và plugin bạn xây dựng hoạt động đúng như mong đợi — bằng cách sử dụng các eval gọn nhẹ để kiểm tra đầu ra trước khi tin dùng hoặc chia sẻ chúng với người khác.
