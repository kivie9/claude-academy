# 4.1 — Trust It: Verifying Unsupervised Runs
**Tiêu đề (VI):** Kiểm chứng để tin cậy: Xác minh các phiên chạy không giám sát
- **Khóa học:** Claude Code in Action · **Chương 4:** Verify and Share
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-code-in-action/486938
- **Bản tiếng Anh nguyên gốc:** [`01-trust-it-verifying-unsupervised-runs.en.md`](./01-trust-it-verifying-unsupervised-runs.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> You handed Claude a task and let it run without watching every step. Now it
> says it's done. Before you ship that work, you need a way to check
> something you didn't even supervise. That check is what makes hands-off
> Claude Code safe to rely on.

**VI:** Bạn giao cho Claude một tác vụ và để nó tự chạy mà không theo sát từng bước. Giờ nó báo đã xong. Trước khi đưa thành quả đó vào sử dụng, bạn cần một cách để kiểm tra những gì mình đã không trực tiếp giám sát. Chính bước kiểm tra đó mới giúp bạn yên tâm giao việc cho Claude Code chạy tự động.

> **EN:**
> The idea here is simple: verify in proportion to how much rope you gave the
> run. If you watched the messages scroll by in a short session, a quick
> glance is enough. But an unattended run, or a job that fired in continuous
> integration with nobody in the loop, needs a real check. No one saw what
> happened, so you have to reconstruct it after the fact.

**VI:** Ý tưởng ở đây rất đơn giản: mức độ xác minh phải tương xứng với mức độ tự do bạn đã trao cho phiên chạy. Nếu bạn theo dõi từng dòng thông báo chạy qua trong một phiên ngắn, chỉ cần lướt nhanh là đủ. Nhưng với một phiên chạy không người giám sát, hay một job kích hoạt trong hệ thống tích hợp liên tục (CI) mà không có ai trực tiếp kiểm soát, bạn cần một quy trình kiểm tra thực sự nghiêm túc. Vì không ai tận mắt chứng kiến những gì đã diễn ra, bạn buộc phải rà soát lại mọi thứ sau khi phiên chạy kết thúc.

> **EN:**
> Here's a way to picture it. The less you watched, the more you verify.

**VI:** Hãy hình dung thế này: bạn càng ít theo dõi trong lúc chạy, bạn càng phải xác minh kỹ sau khi xong.

## Keep unattended runs in auto mode
## Duy trì auto mode cho các phiên chạy không giám sát

> **EN:**
> When a run goes unattended at work, keep it in auto mode rather than bypass permissions. In auto mode, the classifier still reviews most actions for danger. That's a safety net worth keeping.

**VI:** Khi một phiên chạy diễn ra không có người giám sát tại nơi làm việc, hãy giữ nó ở auto mode thay vì bỏ qua bước cấp quyền. Trong auto mode, bộ phân loại (classifier) vẫn rà soát hầu hết các hành động để phát hiện rủi ro nguy hiểm. Đó là lớp bảo vệ rất đáng để duy trì.

> **EN:**
> But be clear about what that net does and doesn't do. The classifier never judges whether the code is actually correct. It only flags dangerous actions. So your verification bar stays exactly where it was. Set that bar based on how unsupervised the run was.

**VI:** Nhưng hãy hiểu rõ giới hạn của lớp bảo vệ đó. Bộ phân loại không bao giờ đánh giá xem code có thực sự đúng logic hay không — nó chỉ gắn cờ những hành động nguy hiểm. Vì vậy, tiêu chuẩn xác minh của bạn vẫn không hề giảm bớt. Hãy đặt ngưỡng kiểm tra tương ứng với mức độ thiếu giám sát của phiên chạy.

## Start with the diff, not the summary
## Bắt đầu từ bản diff, đừng bắt đầu từ phần tóm tắt

> **EN:**
> Don't start with Claude's summary of what it did. Start with the diff itself.

**VI:** Đừng vội đọc bản tóm tắt của Claude về những gì nó đã làm. Hãy bắt đầu trực tiếp từ chính bản diff.

> **EN:**
> - Run `/code-review` to walk the changes and flag issues.

**VI:** - Chạy `/code-review` để rà soát toàn bộ các thay đổi và đánh dấu các vấn đề tiềm ẩn.

> **EN:**
> - Then put your own eyes on `git diff`.

**VI:** - Sau đó tự mình kiểm tra kỹ `git diff`.

> **EN:**
> The trap is a tidy summary that reads perfectly fine, while the actual diff touched a file you honestly didn't expect it to touch. The summary won't tell you that. The diff will.

**VI:** Cái bẫy nằm ở chỗ bản tóm tắt trông rất gọn gàng và hợp lý, nhưng trong diff thực tế lại động chạm vào một file mà bạn hoàn toàn không ngờ tới. Bản tóm tắt sẽ không nói cho bạn biết điều đó, nhưng diff thì có.

> **EN:**
> So read what changed. Read the files that were part of the plan first, then look for anything outside it. A clean write-up is not proof of clean code.

**VI:** Vì vậy, hãy đọc kỹ những gì đã thay đổi. Trước tiên hãy xem các file nằm trong kế hoạch, rồi kiểm tra xem có thay đổi nào lọt ra ngoài phạm vi đó không. Một báo cáo viết mượt mà không đồng nghĩa với code sạch và chuẩn.

## Turn tests into a gate, not a promise
## Biến test thành chốt chặn thực sự, không phải lời hứa suông

> **EN:**
> The real gate on an unsupervised run is whether the tests passed, and whether Claude actually ran them or only claimed that it did. Don't leave that to trust. Wire it as a hook so Claude can't skip it.

**VI:** Thước đo thực sự cho một phiên chạy không giám sát là các bài test có pass hay không, và liệu Claude có thực sự chạy chúng hay chỉ nói suông rằng mình đã chạy. Đừng phó mặc điều đó cho niềm tin. Hãy gắn nó thành một hook để Claude không thể bỏ qua.

> **EN:**
> A couple of hooks do the job:

**VI:** Một vài hook sau sẽ đảm nhiệm tốt việc này:

> **EN:**
> - A **stop hook** that runs your tests and refuses to end the turn on a failure.

**VI:** - Một **stop hook** chạy bộ test của bạn và từ chối kết thúc lượt chạy nếu có test thất bại.

> **EN:**
> - A **post-tool-use hook** that lints and type checks after every edit.

**VI:** - Một **post-tool-use hook** thực hiện lint và kiểm tra kiểu dữ liệu (type check) sau mỗi lần chỉnh sửa.

> **EN:**
> The key detail is the exit code. A hook that exits with `exit 2` feeds the failure straight back to Claude. Claude reads that failure and fixes it without you asking. Best of all, the check fires on every run, whether or not you remember to ask for it.

**VI:** Chi tiết mấu chốt nằm ở exit code (mã thoát). Một hook thoát với `exit 2` sẽ đẩy thẳng thông báo lỗi ngược lại cho Claude. Claude đọc lỗi đó và tự sửa mà không cần bạn nhắc. Tuyệt vời nhất là bước kiểm tra này luôn tự động kích hoạt ở mọi phiên chạy, bất kể bạn có nhớ yêu cầu hay không.

## Get a cold second opinion
## Tham khảo một góc nhìn thứ hai hoàn toàn khách quan

> **EN:**
> The sub-agent code review you'd run before a pull request works here too. Point it at an unsupervised run.

**VI:** Quy trình review code bằng subagent mà bạn thường chạy trước khi tạo pull request cũng áp dụng hiệu quả ở đây. Hãy trỏ nó vào kết quả của phiên chạy không giám sát.

> **EN:**
> Open a fresh session or sub-agent and have it review the changed code with no memory of how the code was built. Because it has no stake in the approach, it catches the things the original run talked itself past. A second reviewer with fresh eyes finds what the author rationalized away.

**VI:** Hãy mở một phiên mới hoặc gọi một subagent độc lập để review phần code đã thay đổi mà không mang theo bất kỳ ngữ cảnh nào về quá trình viết code trước đó. Vì không bị ràng buộc bởi hướng tiếp cận ban đầu, nó sẽ phát hiện ra những điểm mà phiên chạy gốc đã tự thuyết phục mình cho qua. Một người review thứ hai với cái nhìn hoàn toàn mới sẽ tìm thấy những lỗi mà tác giả đã vô tình hợp lý hóa.

## Putting it together
## Tổng kết lại

> **EN:**
> Make the check as serious as the run was unsupervised:

**VI:** Hãy kiểm tra kỹ lưỡng tương xứng với mức độ bạn thả tay không giám sát:

> **EN:**
> - Read the diff yourself.

**VI:** - Tự mình đọc kỹ bản diff.

> **EN:**
> - Turn the tests into a hook that gates the turn.

**VI:** - Biến bộ test thành một hook làm chốt chặn kết thúc lượt chạy.

> **EN:**
> - Verify headless runs by their JSON result and exit code.

**VI:** - Xác minh các phiên chạy headless thông qua kết quả JSON và exit code của chúng.

> **EN:**
> - Get a cold second opinion on anything that matters.

**VI:** - Nhờ một góc nhìn thứ hai khách quan đánh giá lại bất kỳ thay đổi nào quan trọng.

> **EN:**
> Do that, and "Claude did it while I wasn't looking" no longer takes faith.

**VI:** Làm được như vậy, việc "Claude tự xử lý trong lúc tôi không để mắt tới" sẽ không còn là chuyện phải đặt cược bằng niềm tin nữa.
