# 2.3 — Permission Modes
**Tiêu đề (VI):** Chế độ phân quyền
- **Khóa học:** Claude Code in Action · **Chương 2:** Configure Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-code-in-action/486932
- **Bản tiếng Anh nguyên gốc:** [`03-permission-modes.en.md`](./03-permission-modes.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Permission modes let you decide once what Claude is allowed to run without
> stopping to ask you. Instead of approving every action one prompt at a
> time, you pick a mode that matches the job and let Claude work at the level
> of trust you're comfortable with.

**VI:** Các chế độ phân quyền (permission mode) cho phép bạn thiết lập một lần những gì Claude được phép chạy mà không cần dừng lại hỏi bạn. Thay vì phải phê duyệt từng hành động một sau mỗi lần nhắc xác nhận, bạn chỉ cần chọn chế độ phù hợp với công việc và để Claude hoạt động ở mức độ tin cậy mà bạn cảm thấy thoải mái.

> **EN:**
> You've already met a few of these modes. Every time you hit shift-tab, you
> cycle through them: manual, accept edits, and plan. Those cover the
> everyday, hands-on work. The rest of the modes are where hands-off Claude
> Code really lives, and the one to reach for there is auto.

**VI:** Bạn đã làm quen với một vài chế độ trong số này. Mỗi lần nhấn shift-tab, bạn sẽ chuyển vòng qua các chế độ: manual, accept edits và plan. Những chế độ đó phục vụ cho công việc thao tác trực tiếp hằng ngày. Các chế độ còn lại là nơi Claude Code thực sự phát huy khả năng tự vận hành hoàn toàn, và lựa chọn tiêu biểu cho trường hợp này là auto.

## The six permission modes
## Sáu chế độ phân quyền

> **EN:**
> Here's the full set. Each mode draws a different line between what runs freely and what needs your sign-off.

**VI:** Dưới đây là danh sách đầy đủ. Mỗi chế độ đặt ra một ranh giới khác nhau giữa những gì được chạy tự do và những gì cần bạn phê duyệt.

> **EN:**
> - **Manual** reads only, without prompting. Everything else asks first.

**VI:** - **Manual** chỉ cho phép đọc mà không hỏi xác nhận. Mọi thao tác khác đều phải hỏi bạn trước.

> **EN:**
> - **Accept edits** runs reads, file edits, and common file system bash commands without asking. This is for iterating on code that you review after the fact.

**VI:** - **Accept edits** tự động chạy các thao tác đọc, chỉnh sửa file và những lệnh bash phổ biến trên hệ thống file mà không cần hỏi. Chế độ này phù hợp khi bạn lặp nhanh trên mã nguồn và sẽ review lại sau.

> **EN:**
> - **Plan** researches and proposes changes without editing anything. Reads run freely, and when auto mode is available, auto's classifier reviews the commands Claude runs to explore and lets the approved ones run without a prompt.

**VI:** - **Plan** nghiên cứu và đề xuất thay đổi mà không chỉnh sửa bất kỳ thứ gì. Các thao tác đọc chạy tự do, và khi có sẵn Auto mode, bộ phân loại (classifier) của Auto mode sẽ kiểm tra các lệnh mà Claude dùng để khám phá và cho phép các lệnh được chấp thuận chạy mà không cần hỏi xác nhận.

> **EN:**
> - **Auto** accepts everything, with a separate classifier model reviewing most actions before they run.

**VI:** - **Auto** chấp nhận mọi thao tác, đi kèm một mô hình classifier (bộ phân loại) riêng biệt kiểm tra phần lớn hành động trước khi chúng được thực thi.

> **EN:**
> - **Don't ask** allows file reads inside your working directories and pre-approved tools. Anything that would prompt is auto-denied.

**VI:** - **Don't ask** cho phép đọc file trong các thư mục làm việc của bạn và dùng các tool đã được phê duyệt trước. Bất kỳ thao tác nào cần hỏi xác nhận sẽ tự động bị từ chối.

> **EN:**
> - **Bypass permissions** skips all checks. This is the equivalent of the dangerously-skip-permissions flag. Only run it inside an isolated container or virtual machine.

**VI:** - **Bypass permissions** bỏ qua mọi bước kiểm tra. Chế độ này tương đương với cờ dangerously-skip-permissions. Chỉ nên chạy chế độ này bên trong container hoặc máy ảo được cô lập.

## Cycling with shift-tab
## Chuyển đổi chế độ bằng shift-tab

> **EN:**
> You don't need to memorize a command for each mode. Press shift-tab to cycle through the everyday ones: manual, accept edits, plan, and auto. The status bar at the bottom always shows which mode you're currently in, so you can glance down and know exactly what Claude is allowed to do.

**VI:** Bạn không cần phải ghi nhớ câu lệnh cho từng chế độ. Hãy nhấn shift-tab để chuyển vòng qua các chế độ dùng hằng ngày: manual, accept edits, plan và auto. Thanh trạng thái ở phía dưới luôn hiển thị chế độ hiện tại, giúp bạn liếc nhanh là biết chính xác Claude đang được phép làm gì.

## How auto mode works
## Cách hoạt động của Auto mode

> **EN:**
> Auto is the hands-off mode. Claude runs on its own, but before most actions execute, a separate classifier model reviews them. The classifier guards intent. It's watching for moves that escalate beyond what you actually asked for.

**VI:** Auto là chế độ tự vận hành hoàn toàn. Claude tự chạy công việc của mình, nhưng trước khi hầu hết các hành động được thực thi, một mô hình classifier riêng sẽ kiểm tra chúng. Classifier đóng vai trò kiểm soát ý định, theo dõi những bước đi leo thang vượt quá phạm vi những gì bạn thực sự yêu cầu.

> **EN:**
> Here's the kind of thing it's designed to block:

**VI:** Dưới đây là những loại hành động mà classifier được thiết kế để chặn:

> **EN:**
> - Production deploys and migrations

**VI:** - Các thao tác deploy và migration lên môi trường production

> **EN:**
> - Force pushing, or piping downloaded code straight into a shell

**VI:** - Force push, hoặc pipe trực tiếp mã tải về vào shell

> **EN:**
> - Sending sensitive data to external endpoints

**VI:** - Gửi dữ liệu nhạy cảm đến các endpoint bên ngoài

> **EN:**
> - Irreversibly destroying files that existed before the session

**VI:** - Phá hủy không thể khôi phục những file đã tồn tại trước phiên làm việc

> **EN:**
> And it waves through the everyday work: local edits in your project, installing dependencies from your lock file, read-only requests, and pushing to your own branch.

**VI:** Ngược lại, nó cho qua các tác vụ thường ngày: chỉnh sửa cục bộ trong dự án, cài đặt dependency từ lock file, các yêu cầu chỉ đọc (read-only) và push lên branch của chính bạn.

## What the classifier can't do
## Những gì classifier không thể làm

> **EN:**
> The classifier checks intent, not correctness. It won't catch whether the code actually works. So if you ask Claude to refactor authentication and it writes broken authentication, the classifier waves it through, because broken isn't dangerous.

**VI:** Classifier kiểm tra ý định chứ không kiểm tra tính đúng đắn. Nó không thể phát hiện liệu mã nguồn có thực sự chạy được hay không. Vì vậy, nếu bạn yêu cầu Claude refactor phần xác thực và Claude viết ra đoạn code xác thực bị lỗi, classifier vẫn cho qua, vì code lỗi không đồng nghĩa với nguy hiểm.

> **EN:**
> That's why you pair auto mode with a stop hook that runs your tests. The two work together:

**VI:** Đó là lý do bạn nên kết hợp Auto mode với một stop hook để chạy các bài kiểm thử (test). Hai cơ chế này phối hợp với nhau như sau:

> **EN:**
> - Auto mode watches what Claude is *trying* to do while it runs.

**VI:** - Auto mode giám sát những gì Claude *đang cố gắng* thực hiện trong lúc chạy.

> **EN:**
> - The stop hook confirms the code actually runs once Claude finishes.

**VI:** - Stop hook xác nhận rằng code thực sự chạy được sau khi Claude hoàn tất.

> **EN:**
> One guards intent before most actions, the other guards correctness after. Auto mode's guardrails are still evolving, so check the docs for the current block and allow lists.

**VI:** Một bên kiểm soát ý định trước phần lớn các hành động, bên còn lại kiểm soát tính đúng đắn sau đó. Các rào chắn bảo vệ (guardrail) của Auto mode vẫn đang tiếp tục được hoàn thiện, vì vậy hãy kiểm tra tài liệu để xem danh sách chặn và danh sách cho phép hiện hành.

## Don't ask, for unattended runs
## Don't ask: dành cho các tác vụ chạy không người giám sát

> **EN:**
> Don't ask is the right move whenever no human is around to approve prompts: CI pipelines, scheduled jobs, overnight batches. Claude still runs what needs no approval in Manual mode, such as file reads inside your working directories, plus the tools you pre-approved. Anything that would otherwise prompt gets auto-denied. That's the whole point. Your pipeline keeps moving instead of hanging on an approval no one is there to give.

**VI:** Don't ask là lựa chọn phù hợp mỗi khi không có người túc trực để phê duyệt các yêu cầu xác nhận: chẳng hạn như CI pipeline, tác vụ chạy theo lịch (scheduled job), hay xử lý hàng loạt qua đêm. Claude vẫn chạy những thao tác không cần phê duyệt ở chế độ Manual — như đọc file trong các thư mục làm việc của bạn — cùng với các tool bạn đã phê duyệt trước. Mọi thao tác khác lẽ ra phải hỏi xác nhận sẽ tự động bị từ chối. Đó chính là mục đích cốt lõi: pipeline của bạn vẫn tiếp tục chạy thay vì bị treo chờ một lượt phê duyệt mà không có ai ở đó để nhấn đồng ý.

## Match the mode to the job
## Chọn chế độ phù hợp với công việc

> **EN:**
> There are several permission modes, and you reach the everyday ones by cycling shift-tab. To sum it up:

**VI:** Có nhiều chế độ phân quyền khác nhau, và bạn có thể chuyển đổi giữa các chế độ dùng hằng ngày bằng shift-tab. Tóm lại:

> **EN:**
> - **Auto** is the hands-off mode. The classifier checks intent before most actions, and a stop hook checks correctness after.

**VI:** - **Auto** là chế độ tự vận hành hoàn toàn. Classifier kiểm tra ý định trước phần lớn các hành động, còn stop hook kiểm tra tính đúng đắn sau khi hoàn tất.

> **EN:**
> - **Don't ask** covers unattended pipelines where no one is there to approve.

**VI:** - **Don't ask** phục vụ các pipeline chạy không người giám sát, nơi không có ai để phê duyệt.

> **EN:**
> - **Bypass permissions** belongs only inside isolated containers and VMs.

**VI:** - **Bypass permissions** chỉ nên dùng bên trong các container và máy ảo (VM) được cô lập.

> **EN:**
> Pick the mode that fits what you're doing, and let Claude run at that level.

**VI:** Hãy chọn chế độ phù hợp với công việc bạn đang làm và để Claude vận hành ở mức phân quyền tương ứng.
