# 4.2 — Validating skills for plugins
**Tiêu đề (VI):** Xác thực skill cho plugin
- **Khóa học:** Introduction to Claude Cowork · **Chương 4:** Sharing and safety in Claude Cowork
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-claude-cowork/485949
- **Bản tiếng Anh nguyên gốc:** [`02-validating-skills-for-plugins.en.md`](./02-validating-skills-for-plugins.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Những gì bạn sẽ học

> **EN:**
> *Estimated time: 8 minutes*

**VI:** *Thời lượng ước tính: 8 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau bài học này, bạn sẽ có thể:

> **EN:**
> - Explain what an eval is and why it matters before you share or rely on a skill

**VI:** - Giải thích được eval là gì và vì sao nó quan trọng trước khi bạn chia sẻ hoặc tin cậy vào một skill

> **EN:**
> - Run a lightweight eval through skill-creator

**VI:** - Chạy một eval gọn nhẹ thông qua skill-creator

## Why this matters
## Tại sao điều này quan trọng

> **EN:**
> When you build a skill or bundle them into a plugin, you're essentially building a small product that other people will use. And like anything you'd hand to a colleague — a template, a spreadsheet model, a checklist — it's worth a test drive before it leaves your desk.

**VI:** Khi bạn xây dựng một skill hoặc đóng gói chúng thành một plugin, về cơ bản bạn đang tạo ra một sản phẩm nhỏ để người khác sử dụng. Và giống như bất kỳ thứ gì bạn gửi cho đồng nghiệp — một biểu mẫu, một mô hình bảng tính hay một danh sách kiểm tra — bạn đều nên chạy thử trước khi bàn giao.

> **EN:**
> When you use a skill you built, you know how to work around any issues or failures. You know exactly what to ask it, what files to give it, and what the answer is supposed to look like. A teammate doesn't have any of that. They might phrase the request a little differently, hand it slightly different inputs, or hit an edge case — an unusual-but-real situation, like a request that's just outside what the skill was designed for. That's where skills tend to stumble, and the person using it won't know why.

**VI:** Khi tự dùng skill do mình tạo ra, bạn biết cách xoay xở nếu có lỗi hoặc trục trặc. Bạn biết chính xác cần hỏi gì, đưa file nào và câu trả lời trông phải ra sao. Đồng đội của bạn thì không có những thông tin đó. Họ có thể diễn đạt yêu cầu hơi khác đi, cung cấp đầu vào khác một chút, hoặc gặp phải một edge case (trường hợp biên) — tình huống hiếm gặp nhưng có thật, chẳng hạn một yêu cầu nằm ngay sát ngoài phạm vi thiết kế của skill. Đó là lúc skill dễ vấp lỗi, còn người dùng thì chẳng hiểu vì sao.

> **EN:**
> Testing a skill with evals — short for evaluations — is how you catch those stumbles before someone else does. Don't let the word intimidate you. An eval is just a try-out: a realistic request goes in, you look at what comes out, and you tell Claude what to fix. No code, no test scripts — just your judgment about whether the result is good enough to put your name on.

**VI:** Kiểm thử skill bằng eval (viết tắt của evaluation — đánh giá) là cách bạn phát hiện sớm những lỗi đó trước khi người khác gặp phải. Đừng để thuật ngữ này làm bạn e ngại. Một eval đơn giản chỉ là một lần chạy thử: bạn đưa vào một yêu cầu thực tế, xem kết quả trả về và nói cho Claude biết cần sửa gì. Không cần viết code, không cần script kiểm thử — chỉ cần đánh giá của chính bạn xem kết quả đã đủ tốt để tự tin sử dụng hay chưa.

## How the eval system works
## Cách hệ thống eval hoạt động

> **EN:**
> When you build a skill with skill-creator — Claude's built-in helper for creating skills — it walks you through evals as part of the process. Here's what that actually looks like.

**VI:** Khi bạn xây dựng skill bằng skill-creator — công cụ hỗ trợ tích hợp sẵn của Claude để tạo skill — nó sẽ dẫn dắt bạn thực hiện eval như một phần của quy trình. Dưới đây là cách quy trình đó diễn ra trên thực tế.

> **EN:**
> Skill-creator comes up with two or more realistic prompts someone might use with your skill. For each prompt, it produces a pair of outputs:

**VI:** Skill-creator sẽ đề xuất từ hai prompt thực tế trở lên mà người dùng có thể nhập khi sử dụng skill của bạn. Với mỗi prompt, nó tạo ra một cặp kết quả đầu ra:

> **EN:**
> - One where Claude uses your skill

**VI:** - Một kết quả khi Claude sử dụng skill của bạn

> **EN:**
> - One where Claude answers the same prompt *without* your skill

**VI:** - Một kết quả khi Claude trả lời cùng prompt đó *mà không dùng* skill của bạn

> **EN:**
> That second one is the comparison point. It's there so you can see, side by side, what difference your skill is actually making — not just "is this output okay," but "is this output better than what Claude would have done on its own."

**VI:** Kết quả thứ hai đóng vai trò làm điểm đối chiếu. Nó giúp bạn đặt hai phiên bản cạnh nhau để thấy skill của bạn thực sự tạo ra khác biệt gì — không chỉ là "kết quả này ổn chưa", mà là "kết quả này có tốt hơn những gì Claude tự làm khi không có skill không".

> **EN:**
> Review each pair and give feedback in plain English, right on the review page. As you read each pair, you're really just answering two questions:

**VI:** Hãy xem xét từng cặp và góp ý bằng ngôn ngữ tự nhiên ngay trên trang đánh giá. Khi đọc từng cặp kết quả, thực chất bạn chỉ cần trả lời hai câu hỏi:

> **EN:**
> - Is the skill version the one I'd use? If yes, great — note what made it better so the skill keeps doing that.

**VI:** - Phiên bản có dùng skill có phải là bản tôi sẽ chọn dùng không? Nếu có, tuyệt vời — hãy ghi chú điều gì khiến nó tốt hơn để skill tiếp tục phát huy.

> **EN:**
> - If not, what's missing or off? Be specific. "The tone is too formal" or "it skipped the executive summary" gives Claude something to act on; "this isn't quite right" doesn't.

**VI:** - Nếu không, nó đang thiếu hoặc lệch ở đâu? Hãy nêu thật cụ thể. Những nhận xét như "giọng văn quá trang trọng" hay "đã bỏ sót phần tóm tắt điều hành" giúp Claude biết phải sửa gì; còn "bản này chưa ổn lắm" thì không.

> **EN:**
> Once you submit your feedback, Claude revises the skill for you based on what you said.

**VI:** Sau khi bạn gửi phản hồi, Claude sẽ tự động chỉnh sửa skill dựa trên những gì bạn đã góp ý.

## Iterate on the skill
## Cải tiến lặp lại cho skill

> **EN:**
> Your feedback is the fix. Once you submit it, Claude updates the skill — rewriting the instructions, adjusting the examples, tightening what it asks for — and you can run the same prompts again to see if the change stuck.

**VI:** Phản hồi của bạn chính là bản sửa lỗi. Ngay khi bạn gửi góp ý, Claude sẽ cập nhật skill — viết lại hướng dẫn, điều chỉnh ví dụ, siết chặt các yêu cầu — và bạn có thể chạy lại chính những prompt đó để xem thay đổi đã phát huy tác dụng chưa.

> **EN:**
> Change one thing at a time. If the first round showed the skill was too wordy *and* missing a section, pick the one that matters more, fix it, re-run, then come back for another review. You'll be able to tell what actually moved the needle. If you're still not happy with the outputs after the revision, run it again — it's a loop, not a one-time gate. Most skills are ready after one or two rounds. The bar for shipping a skill — to yourself, to a teammate — isn't perfect evals. It's that the cases you care about pass meaningfully better than the baseline, and that you've named the cases you don't yet handle.

**VI:** Mỗi lần chỉ nên thay đổi một thứ. Nếu vòng đầu tiên cho thấy skill vừa quá dài dòng *lại vừa* thiếu một mục, hãy chọn vấn đề quan trọng hơn để sửa trước, chạy lại, rồi quay lại đánh giá tiếp. Nhờ vậy bạn sẽ biết rõ thay đổi nào thực sự tạo ra hiệu quả. Nếu sau khi chỉnh sửa bạn vẫn chưa hài lòng với kết quả, hãy chạy lại lần nữa — đây là một vòng lặp, không phải cánh cổng chỉ qua một lần. Hầu hết skill đều sẵn sàng sau một hoặc hai vòng. Tiêu chuẩn để đưa một skill vào sử dụng — cho chính bạn hay cho đồng đội — không phải là đạt điểm eval tuyệt đối, mà là các trường hợp bạn quan tâm đạt kết quả tốt hơn rõ rệt so với mức cơ sở, đồng thời bạn đã nhận diện được những trường hợp skill chưa xử lý.

> **EN:**
> And if the outputs already look great on the first pass? You're done. Evals aren't a hoop to jump through — they're there for when you need confidence, not ceremony.

**VI:** Còn nếu kết quả đã ổn ngay từ lần chạy đầu tiên? Vậy là xong. Eval không phải là thủ tục rườm rà bắt buộc phải vượt qua — nó tồn tại để giúp bạn yên tâm về chất lượng, không phải để làm màu.

## Try it now
## Thực hành ngay

> **EN:**
> Step through a mock eval review below — three prompts, each with a with-skill and a without-skill output side by side.

**VI:** Hãy thử đi qua một bài đánh giá eval mô phỏng dưới đây — gồm ba prompt, mỗi prompt đặt song song hai kết quả: có skill và không có skill.

> **EN:**
> Read an eval

**VI:** Đọc một eval

> **EN:**
> An eval is just two outputs side by side, with a few rules of what “good” looks like. **Your job is to pick which one you’d actually send** — and tell Claude what to change.

**VI:** Một eval chỉ đơn giản là hai kết quả đặt cạnh nhau, kèm theo vài quy tắc xác định thế nào là “đạt chuẩn”. **Nhiệm vụ của bạn là chọn ra bản mà bạn thực sự muốn gửi đi** — và nói cho Claude biết cần thay đổi điều gì.

> **EN:**
> **1** of 3

**VI:** **1** / 3

> **EN:**
> Typical case

**VI:** Trường hợp điển hình

### Recap a regular team sync
### Tóm tắt cuộc họp đồng bộ định kỳ của nhóm

> **EN:**
> Prompt

**VI:** Prompt

> **EN:**
> Write the recap for today’s product sync. Notes are in `notes/2026-05-01-product-sync.md`.

**VI:** Hãy viết bản tóm tắt cho buổi họp đồng bộ sản phẩm hôm nay. Ghi chú nằm trong `notes/2026-05-01-product-sync.md`.

> **EN:**
> With skill✓✓✓✓4/4

**VI:** Có skill✓✓✓✓4/4

> **EN:**
> Product sync — recap

**VI:** Họp đồng bộ sản phẩm — tóm tắt

> **EN:**
> Decisions

**VI:** Các quyết định

> **EN:**
> - Ship the new onboarding flow to 10% of new sign-ups starting Monday.
> - Pause the in-app tour redesign until after launch.

**VI:** - Triển khai luồng onboarding mới cho 10% người dùng đăng ký mới bắt đầu từ thứ Hai.\n- Tạm dừng việc thiết kế lại phần hướng dẫn trong ứng dụng cho đến sau khi ra mắt.

> **EN:**
> Action items

**VI:** Việc cần làm

> **EN:**
> - Maya — finalize the rollout plan by Fri May 9.
> - Devon — instrument the new flow for activation rate by Wed May 7.
> - Priya — draft the announcement post by Mon May 12.

**VI:** - Maya — hoàn thiện kế hoạch triển khai trước thứ Sáu, 09/05.\n- Devon — gắn đo lường tỷ lệ kích hoạt cho luồng mới trước thứ Tư, 07/05.\n- Priya — soạn bản nháp bài thông báo trước thứ Hai, 12/05.

> **EN:**
> Open questions

**VI:** Câu hỏi còn bỏ ngỏ

> **EN:**
> - *Do we need legal sign-off on the new copy before 10%?*

**VI:** - *Chúng ta có cần bộ phận pháp chế phê duyệt nội dung văn bản mới trước khi mở rộng lên 10% không?*

> **EN:**
> House rules

**VI:** Quy tắc nội bộ

> **EN:**
> - ✓Leads with decisions
> - ✓Every action item has an owner and a date
> - ✓Open questions called out
> - ✓Under 150 words

**VI:** - ✓Mở đầu bằng các quyết định\n- ✓Mỗi việc cần làm đều có người phụ trách và hạn chót\n- ✓Làm rõ các câu hỏi còn bỏ ngỏ\n- ✓Dưới 150 từ

> **EN:**
> Without skill×××✓1/4

**VI:** Không có skill×××✓1/4

> **EN:**
> Product sync recap

**VI:** Tóm tắt họp đồng bộ sản phẩm

> **EN:**
> The team had a productive discussion about the new onboarding flow this morning. After reviewing the latest mockups, the group decided to move ahead with a 10% rollout starting next Monday. The in-app tour redesign came up but the consensus was to revisit it after launch.

**VI:** Sáng nay cả nhóm đã có buổi thảo luận hiệu quả về luồng onboarding mới. Sau khi xem xét các bản mẫu thiết kế mới nhất, cả nhóm thống nhất triển khai thử nghiệm cho 10% người dùng bắt đầu từ thứ Hai tới. Chủ đề thiết kế lại phần hướng dẫn trong ứng dụng cũng được nhắc đến nhưng mọi người đồng thuận sẽ xem xét lại sau khi ra mắt.

> **EN:**
> Maya offered to finalize the rollout plan and Devon mentioned he’d look at the instrumentation. Priya is going to draft something for the announcement. There was also some back and forth about whether legal needs to weigh in on the new copy — the team didn’t reach a conclusion on that.

**VI:** Maya đề xuất sẽ hoàn thiện kế hoạch triển khai và Devon cho biết anh ấy sẽ xem phần gắn đo lường. Priya sẽ soạn thảo nội dung cho bài thông báo. Cũng có vài trao đổi qua lại về việc liệu bộ phận pháp chế có cần xem xét nội dung văn bản mới hay không — nhóm vẫn chưa đi đến kết luận về vấn đề này.

> **EN:**
> Overall *a productive meeting with clear next steps*.

**VI:** Nhìn chung *đây là một cuộc họp hiệu quả với các bước tiếp theo rõ ràng*.

> **EN:**
> House rules

**VI:** Quy tắc nội bộ

> **EN:**
> - ×Leads with decisions
> - ×Every action item has an owner and a date
> - ×Open questions called out
> - ✓Under 150 words

**VI:** - ×Mở đầu bằng các quyết định\n- ×Mỗi việc cần làm đều có người phụ trách và hạn chót\n- ×Làm rõ các câu hỏi còn bỏ ngỏ\n- ✓Dưới 150 từ

> **EN:**
> Which one would you send?

**VI:** Bạn sẽ gửi bản nào?

> **EN:**
> I’d send this oneI’d send this one

**VI:** Tôi sẽ gửi bản nàyTôi sẽ gửi bản này

> **EN:**
> One thing you’d tell Claude to change

**VI:** Một điều bạn muốn bảo Claude thay đổi

> **EN:**
> For each pair: pick the version you'd actually send, and write one line of feedback you'd give Claude. That's the whole loop.

**VI:** Với mỗi cặp: hãy chọn phiên bản bạn thực sự muốn gửi và viết một dòng góp ý gửi cho Claude. Toàn bộ vòng lặp chỉ có vậy.

## What’s next
## Tiếp theo

> **EN:**
> In the next lesson, you'll move from "this works for me" to "this works for the team" — the patterns and choices that turn personal workflows into shared infrastructure.

**VI:** Trong bài học tiếp theo, bạn sẽ chuyển từ "chạy tốt cho riêng tôi" sang "chạy tốt cho cả nhóm" — những mẫu thiết kế và lựa chọn giúp biến quy trình cá nhân thành hạ tầng dùng chung.
