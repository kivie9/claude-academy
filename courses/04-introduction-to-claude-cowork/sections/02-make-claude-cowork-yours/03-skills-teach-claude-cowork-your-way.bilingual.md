# 2.3 — Skills: Teach Claude Cowork your way
**Tiêu đề (VI):** Skills: Hướng dẫn Claude Cowork làm việc theo cách của bạn
- **Khóa học:** Introduction to Claude Cowork · **Chương 2:** Make Claude Cowork yours
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-claude-cowork/444170
- **Bản tiếng Anh nguyên gốc:** [`03-skills-teach-claude-cowork-your-way.en.md`](./03-skills-teach-claude-cowork-your-way.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> ###

**VI:** ###

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 12 minutes*

**VI:** *Thời gian ước tính: 12 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau bài học này, bạn sẽ có thể:

> **EN:**
> - Define a skill and explain how Claude uses one

**VI:** - Định nghĩa được khái niệm skill và giải thích cách Claude sử dụng skill

> **EN:**
> - Recognize the four building blocks a skill can include

**VI:** - Nhận biết được bốn thành phần cấu thành mà một skill có thể bao gồm

> **EN:**
> - Build a skill from one of your own recurring processes

**VI:** - Xây dựng được một skill từ một trong những quy trình lặp đi lặp lại của riêng bạn

## What a skill actually is
## Thực chất skill là gì

> **EN:**
> A skill is a reusable playbook — a folder of files and resources — that teaches Claude how to do a specific kind of work the way you'd want it done. When you start a task that matches the skill, Claude loads the playbook and follows it.

**VI:** Skill là một sổ tay hướng dẫn có thể tái sử dụng — một thư mục chứa các tệp và tài nguyên — giúp dạy Claude cách thực hiện một loại công việc cụ thể đúng theo cách bạn mong muốn. Khi bạn bắt đầu một tác vụ khớp với skill đó, Claude sẽ nạp sổ tay này và làm theo.

> **EN:**
> Skills are automatically used during the task right when you need them. You don't have to invoke them by name; Claude notices when a task matches a skill you have installed and loads it automatically. You can also be explicit (*"use the board memo drafting skill"*) when you want to.

**VI:** Các skill sẽ tự động được sử dụng trong quá trình xử lý tác vụ ngay khi bạn cần. Bạn không cần gọi tên chúng; Claude sẽ nhận biết khi nào một tác vụ khớp với skill bạn đã cài đặt và tự động nạp nó. Bạn cũng có thể chỉ định rõ ràng (*"hãy dùng skill soạn bản ghi nhớ hội đồng quản trị"*) nếu muốn.

## What’s inside a skill
## Bên trong một skill có gì

> **EN:**
> A skill is more than a long instruction. The four kinds of files a skill can include — and how they work together — are how you encode a real process well enough that Claude can run it like your team would:

**VI:** Một skill không chỉ là một bản hướng dẫn dài. Bốn loại tệp mà một skill có thể bao gồm — cùng cách chúng phối hợp với nhau — chính là cách bạn quy chuẩn hóa một quy trình thực tế đủ rõ ràng để Claude có thể vận hành nó giống như đội ngũ của bạn:

> **EN:**
> - **Instructions** (the SKILL.md file). The brief that tells Claude what the skill does, when to use it, and how to do it. Write it the way you'd write a runbook for a new colleague
>  — specific enough that they can do the work.

**VI:** - **Instructions** (tệp SKILL.md). Bản hướng dẫn cho Claude biết skill này làm gì, khi nào cần dùng và cách thực hiện. Hãy viết nó giống như khi bạn viết một tài liệu quy trình vận hành (runbook) cho một đồng nghiệp mới\n — đủ cụ thể để họ có thể tự làm được việc.

> **EN:**
> - **Assets.** Logos, brand templates, slide masters, fonts. The raw materials the skill uses to produce real-looking output.

**VI:** - **Assets.** Logo, mẫu thương hiệu, slide mẫu (slide master), phông chữ. Đây là những tài nguyên thô mà skill dùng để tạo ra thành phẩm trông chân thực.

> **EN:**
> - **References.** Examples of good output, style guides, clause libraries, the past work you'd hand a new teammate as the bar to match. References are how Claude learns what "good" looks like for this kind of work.

**VI:** - **References.** Các ví dụ về đầu ra đạt chuẩn, hướng dẫn văn phong, thư viện điều khoản, hay những sản phẩm trước đây mà bạn sẽ đưa cho thành viên mới làm thước đo chất lượng. References là cách Claude học được thế nào là "tốt" đối với loại công việc này.

> **EN:**
> - **Scripts.** Small pieces of code Claude can run for the parts of the process that should happen the same way every time — a variance calculation, a structured comparison, a chart formatter, a doc reformatter.

**VI:** - **Scripts.** Những đoạn mã nhỏ mà Claude có thể chạy cho các phần việc trong quy trình cần diễn ra giống hệt nhau mỗi lần — chẳng hạn như tính toán chênh lệch (variance calculation), so sánh có cấu trúc, định dạng biểu đồ hay định dạng lại tài liệu.

> **EN:**
> A skill can use any combination of these. Some skills are just a SKILL.md file with instructions, and that's perfectly fine for some processes. Others have a SKILL.md plus a brand asset folder. Others have all four. The mix follows the work: include what needs to be included, nothing more.

**VI:** Một skill có thể kết hợp bất kỳ thành phần nào trong số này. Có những skill chỉ gồm một tệp SKILL.md chứa hướng dẫn, và điều đó hoàn toàn phù hợp với một số quy trình. Những skill khác lại có SKILL.md kèm thư mục tài nguyên thương hiệu, hoặc có đầy đủ cả bốn thành phần. Sự kết hợp tùy thuộc vào công việc: chỉ đưa vào những gì thực sự cần thiết, không dư thừa.

> **EN:**
> Below are three examples of skills. Click through each to get a sense for their application and makeup.

**VI:** Dưới đây là ba ví dụ về skill. Hãy nhấp qua từng ví dụ để hình dung cách ứng dụng và cấu trúc của chúng.

> **EN:**
> Inside a skill

**VI:** Bên trong một skill

> **EN:**
> A skill is a folder. **What goes inside depends on the process.** Switch between three examples:

**VI:** Skill là một thư mục. **Những gì bên trong tùy thuộc vào quy trình.** Chuyển đổi giữa ba ví dụ:

> **EN:**
> meeting-recapboard-memovariance-analysis

**VI:** meeting-recapboard-memovariance-analysis

> **EN:**
> meeting-recap/

**VI:** meeting-recap/

> **EN:**
> SKILL.md

**VI:** SKILL.md

> **EN:**
> Click SKILL.md in the meeting-recap folder to see what it does.

**VI:** Nhấp vào SKILL.md trong thư mục meeting-recap để xem chức năng của nó.

> **EN:**
> This is what makes skills so useful for codifying how your team works. Cowork is a coworker that can act on your behalf — and skills are how you get it to do the work the way it should be done. The instructions tell it what to do; the assets give it the raw materials; the references show it what good looks like; the scripts let it run the repeatable parts the same way every time.

**VI:** Đây chính là điều khiến skill trở nên cực kỳ hữu ích để chuẩn hóa cách làm việc của đội ngũ bạn. Cowork giống như một đồng nghiệp có thể thay bạn hành động — và skill là cách bạn giúp nó thực hiện công việc đúng chuẩn mực. Instructions cho nó biết cần làm gì; assets cung cấp tài nguyên thô; references chỉ ra thế nào là kết quả tốt; còn scripts giúp nó chạy các phần lặp lại giống hệt nhau qua từng lần.

## Build a skill with Claude
## Xây dựng skill cùng Claude

> **EN:**
> The fastest way to build a skill is with Claude.

**VI:** Cách nhanh nhất để xây dựng một skill là làm cùng Claude.

> **EN:**
> Start a new conversation in Cowork and say something like:

**VI:** Hãy bắt đầu một cuộc trò chuyện mới trong Cowork và nói đại ý như sau:

> **EN:**
> I want to build a skill for [the recurring process you're tired of re-explaining]. Walk me through what you need to know.

**VI:** Tôi muốn xây dựng một skill cho [quy trình lặp đi lặp lại mà bạn đã chán ngấy việc phải giải thích lại]. Hãy hỏi tôi những thông tin bạn cần biết.

> **EN:**
> [Open in Cowork](https://claude.ai/new?surface=cowork&q=I%20want%20to%20build%20a%20skill%20for%20%5Bthe%20recurring%20process%20you%27re%20tired%20of%20re-explaining%5D.%20Walk%20me%20through%20what%20you%20need%20to%20know.)

**VI:** [Mở trong Cowork](https://claude.ai/new?surface=cowork&q=I%20want%20to%20build%20a%20skill%20for%20%5Bthe%20recurring%20process%20you%27re%20tired%20of%20re-explaining%5D.%20Walk%20me%20through%20what%20you%20need%20to%20know.)

> **EN:**
> Claude will ask a few questions: what the skill should do, when it should trigger, what good output looks like, what resources it should use to inform the skill. Answer as specifically as you can — point at real examples of the work, real templates, real prior outputs. The output is a skill folder with the SKILL.md and any assets, references, and scripts the skill needs, ready to install.

**VI:** Claude sẽ hỏi một vài câu: skill này cần làm gì, khi nào nó nên được kích hoạt, đầu ra đạt chuẩn trông như thế nào, và nó nên dùng những tài nguyên nào làm cơ sở. Hãy trả lời càng cụ thể càng tốt — chỉ rõ các ví dụ công việc thực tế, các mẫu thật và các sản phẩm đầu ra trước đây. Kết quả nhận được sẽ là một thư mục skill gồm tệp SKILL.md cùng mọi tệp assets, references và scripts cần thiết, sẵn sàng để cài đặt.

> **EN:**
> Once it's installed, you can find the skill in **Customize**. If you want to make any changes to the skill, you can just provide Claude with the correction and ask it to update the skill. *"Add a step that flags any deal over $100K that slipped two stages — that always matters."* Claude updates the skill in place.

**VI:** Sau khi cài đặt, bạn có thể tìm thấy skill đó trong mục **Customize**. Nếu muốn điều chỉnh bất kỳ điểm nào của skill, bạn chỉ cần đưa ra phần chỉnh sửa cho Claude và yêu cầu cập nhật lại skill. *"Thêm một bước gắn cờ mọi thương vụ trên $100K bị trượt hai giai đoạn — việc này luôn rất quan trọng."* Claude sẽ cập nhật trực tiếp vào skill đó.

> **EN:**
> Skills work the same way inside any conversation, including conversations inside a project. So a skill you build for variance analysis will show up whenever variance analysis is the task — whether you're working in your default Cowork session or inside a specific finance project.

**VI:** Các skill hoạt động tương tự nhau trong mọi cuộc trò chuyện, kể cả những cuộc trò chuyện nằm trong một project. Vì vậy, một skill bạn tạo cho việc phân tích chênh lệch (variance analysis) sẽ xuất hiện bất cứ khi nào tác vụ liên quan đến phân tích chênh lệch — dù bạn đang làm việc trong phiên Cowork mặc định hay trong một project tài chính cụ thể.

## Lesson reflection
## Suy ngẫm sau bài học

> **EN:**
> Think of one process you repeat — a report you run, a format you always use, a checklist you follow. Jot it down. That's your first skill candidate. You don't need to build it now. Come back and build it with Claude when you have time.

**VI:** Hãy nghĩ về một quy trình bạn thường xuyên lặp lại — một báo cáo bạn hay chạy, một định dạng bạn luôn sử dụng, hoặc một danh sách kiểm tra (checklist) bạn hay làm theo. Hãy ghi chú nó lại. Đó chính là ứng viên skill đầu tiên của bạn. Bạn chưa cần xây dựng nó ngay lúc này. Hãy quay lại và cùng Claude tạo ra nó khi bạn có thời gian.

## What’s next
## Tiếp theo

> **EN:**
> Skills package your specific workflows so anyone on your team can run them and get the same quality result. Plugins bundle several skills and connectors into one installable package built around a job. That's the next lesson.

**VI:** Skills đóng gói các quy trình làm việc cụ thể của bạn để bất kỳ ai trong đội ngũ cũng có thể chạy và đạt được chất lượng kết quả đồng nhất. Trong khi đó, Plugins gộp nhiều skill và connectors thành một gói có thể cài đặt, được xây dựng xoay quanh một vai trò công việc. Đó sẽ là nội dung của bài học tiếp theo.
