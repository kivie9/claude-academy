# 2.2 — Verification Skills
**Tiêu đề (VI):** Skill kiểm chứng
- **Khóa học:** Claude Code in Action · **Chương 2:** Configure Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-code-in-action/486930
- **Bản tiếng Anh nguyên gốc:** [`02-verification-skills.en.md`](./02-verification-skills.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> As your project grows, you start noticing the same work happening over and
> over. You already know skills are a good way to automate repeated work. In
> this lesson we look at one specific job that skills are great for:
> verifying your own work. If there's one skill worth building first, this
> is it.

**VI:** Khi dự án lớn dần, bạn bắt đầu nhận ra những công việc giống hệt nhau cứ lặp đi lặp lại. Bạn đã biết skill là cách hiệu quả để tự động hóa các tác vụ lặp lại. Trong bài học này, chúng ta sẽ tìm hiểu một công việc cụ thể mà skill phát huy tác dụng rất tốt: tự kiểm chứng thành quả công việc của bạn. Nếu chỉ chọn một skill đáng xây dựng đầu tiên, thì chính là skill này.

## Why a verification skill is the one to build first
## Tại sao nên xây dựng skill kiểm chứng đầu tiên

> **EN:**
> Think about how you normally check Claude's work. You ask it to refactor something, it finishes, and then you have to remember to double-check it. Maybe you ask it to run the tests. Maybe you read the diff yourself. The problem is that the checking depends on you remembering to ask for it. Skip that step once and bad code slips through.

**VI:** Hãy nghĩ về cách bạn thường kiểm tra công việc của Claude. Bạn yêu cầu Claude refactor (tái cấu trúc) một đoạn mã, Claude làm xong, rồi bạn phải tự nhớ để kiểm tra lại. Có thể bạn bảo Claude chạy test. Có thể bạn tự đọc diff. Vấn đề là việc kiểm tra lại phụ thuộc vào việc bạn có nhớ để yêu cầu hay không. Chỉ cần bỏ qua bước đó một lần là code lỗi sẽ lọt qua ngay.

> **EN:**
> A verification skill removes that dependency. Here's the shape of it. You ask Claude to refactor something. When it finishes, the change matches the skill's description, so the skill fires on its own. From there it:

**VI:** Một skill kiểm chứng sẽ loại bỏ sự phụ thuộc đó. Cách hoạt động của nó như sau. Bạn yêu cầu Claude refactor một thứ gì đó. Khi hoàn tất, thay đổi đó khớp với phần mô tả của skill nên skill sẽ tự động kích hoạt. Từ đó, nó sẽ:

> **EN:**
> - Runs the test suite.

**VI:** - Chạy toàn bộ test suite.

> **EN:**
> - Reads the diff.

**VI:** - Đọc phần diff.

> **EN:**
> - Checks that no test was weakened just to make things pass.

**VI:** - Kiểm tra để đảm bảo không có test nào bị nới lỏng chỉ để chạy qua.

> **EN:**
> - Reports pass or fail, with the evidence attached.

**VI:** - Báo cáo đạt hay không đạt, kèm theo bằng chứng cụ thể.

> **EN:**
> The whole flow runs without you asking. The description on the skill is what triggers it, and once triggered it walks the same steps every time.

**VI:** Toàn bộ luồng này tự chạy mà bạn không cần phải nhắc. Chính phần mô tả của skill sẽ kích hoạt nó, và một khi đã kích hoạt, nó luôn đi qua đúng các bước như nhau mỗi lần.

> **EN:**
> Notice the last check in that chain. It's not enough to run the tests and see green. A test can be quietly loosened so it passes no matter what. So the skill reads the diff and confirms tests weren't weakened. "Done" isn't "the code looks right" from reading the diff alone. Done is the gates being run and observed, with the results stated explicitly.

**VI:** Hãy chú ý bước kiểm tra cuối trong chuỗi đó. Chỉ chạy test và thấy kết quả xanh thôi là chưa đủ. Một bài test có thể bị âm thầm nới lỏng để luôn vượt qua bất kể đúng sai. Vì vậy, skill cần đọc diff và xác nhận rằng các bài test không bị làm yếu đi. "Hoàn thành" không có nghĩa là "code trông có vẻ ổn" chỉ qua việc đọc diff. Hoàn thành nghĩa là các cổng kiểm tra (gate) đều đã được chạy, được quan sát trực tiếp và kết quả được nêu rõ ràng.

> **EN:**
> This same shape carries any procedure your team repeats. A release checklist. A migration recipe. A pre-PR check. The rule of thumb: if you've typed the same multi-step instruction twice, that's a skill.

**VI:** Mô hình tương tự này áp dụng được cho mọi quy trình mà nhóm bạn lặp đi lặp lại. Danh sách kiểm tra trước khi phát hành. Quy trình migration. Bước kiểm tra trước khi tạo PR. Nguyên tắc chung là: nếu bạn đã phải gõ cùng một chỉ dẫn nhiều bước đến lần thứ hai, hãy biến nó thành một skill.

## A skill folder can hold more than instructions
## Thư mục skill có thể chứa nhiều thứ hơn là chỉ dẫn

> **EN:**
> A skill isn't just a single `SKILL.md` file. The folder around it can carry other things, and this is what makes skills useful for verification.

**VI:** Một skill không chỉ là một file `SKILL.md` đơn lẻ. Thư mục chứa nó có thể lưu thêm các thành phần khác, và đây chính là điều giúp skill trở nên hữu ích cho việc kiểm chứng.

> **EN:**
> - Drop a `reference.md` next to `SKILL.md` for detailed material, then link to it from `SKILL.md`. Claude reads it only when it needs that depth. Your main file stays short.

**VI:** - Đặt một file `reference.md` cạnh `SKILL.md` để chứa tài liệu chi tiết, rồi dẫn link tới đó từ `SKILL.md`. Claude chỉ đọc file này khi cần đến thông tin chuyên sâu đó. Nhờ vậy, file chính của bạn luôn gọn gàng.

> **EN:**
> - Put scripts in the folder too. Claude executes them rather than loading their contents into context. That means a skill can carry its own tooling, like a `check.sh` that runs all the gates.

**VI:** - Bạn cũng có thể đặt script vào trong thư mục đó. Claude sẽ thực thi chúng thay vì nạp toàn bộ nội dung script vào context. Điều đó có nghĩa là một skill có thể mang theo bộ công cụ riêng, chẳng hạn như file `check.sh` chạy tất cả các bước kiểm tra.

> **EN:**
> The takeaway: keep `SKILL.md` itself lean. Push the heavy material (the long explanations and the executable scripts) into side files. The lean file describes what to do. The side files hold the depth and the tools.

**VI:** Điểm cốt lõi cần nhớ: hãy giữ cho chính file `SKILL.md` thật tinh gọn. Đẩy những phần nặng (các giải thích dài dòng và script thực thi) sang các file phụ bên cạnh. File tinh gọn mô tả việc cần làm, còn các file phụ nắm giữ chiều sâu kiến thức và công cụ.

## Which instruction surface owns which rule
## Nơi đặt chỉ dẫn nào phụ trách loại quy tắc nào

> **EN:**
> By now you've got three places to put instructions, and it's easy to mix them up. Here's a quick way to keep them straight.

**VI:** Đến đây, bạn đã có ba nơi khác nhau để đặt chỉ dẫn và rất dễ nhầm lẫn giữa chúng. Dưới đây là cách phân biệt nhanh để bạn dùng cho đúng.

> **EN:**
> Conventions that apply all the time, things like naming rules or where files go, belong in your `CLAUDE.md` file. Procedures and reference material tied to a particular kind of task belong in a skill.

**VI:** Những quy ước áp dụng xuyên suốt mọi lúc, chẳng hạn như quy tắc đặt tên hay vị trí lưu file, thuộc về file `CLAUDE.md`. Các quy trình và tài liệu tham khảo gắn với một loại tác vụ cụ thể thuộc về một skill.

> **EN:**
> There's a third case. A rule that Claude must not be able to skip belongs in a hook, not in either of the above. That's because `CLAUDE.md` and skills are both instructions that Claude follows, while a hook is code that actually runs. If skipping the rule isn't acceptable, don't leave it up to instruction-following.

**VI:** Vẫn còn trường hợp thứ ba. Một quy tắc mà Claude tuyệt đối không được phép bỏ qua phải đặt trong hook, chứ không phải hai nơi trên. Lý do là `CLAUDE.md` và skill đều là những chỉ dẫn để Claude tuân theo, còn hook là mã thực thi thực sự chạy. Nếu việc bỏ qua quy tắc là không thể chấp nhận, đừng phó mặc nó cho việc tuân thủ chỉ dẫn.

## The recap
## Tóm tắt

> **EN:**
> A skill is a folder with a `SKILL.md` inside it: a name, a description that triggers it, and the procedure itself. Only the descriptions load into context until a skill is needed, so there's little cost to packaging every procedure you repeat.

**VI:** Một skill là một thư mục chứa file `SKILL.md` bên trong: gồm tên, phần mô tả dùng để kích hoạt, và chính quy trình thực hiện. Chỉ phần mô tả được nạp vào context cho đến khi skill thực sự cần dùng, nên việc đóng gói mọi quy trình bạn thường lặp lại gần như không tốn thêm chi phí.

> **EN:**
> Start with verification. Build the skill, check it into your project's `.claude/skills`, and now the whole team inherits the same move. Everyone's work gets checked the same way, automatically, without anyone having to remember to ask.

**VI:** Hãy bắt đầu với việc kiểm chứng. Xây dựng skill đó, đưa nó vào thư mục `.claude/skills` của dự án, và từ giờ cả nhóm đều thừa hưởng cùng một quy trình chuẩn. Công việc của mọi người đều được kiểm tra theo cùng một cách, hoàn toàn tự động, mà không ai phải tự nhớ để nhắc nữa.
