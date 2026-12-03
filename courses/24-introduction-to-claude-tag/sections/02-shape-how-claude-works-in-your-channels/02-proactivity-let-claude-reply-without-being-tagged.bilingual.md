# 2.2 — Proactivity: let Claude reply without being tagged
**Tiêu đề (VI):** Tính chủ động: để Claude trả lời mà không cần gắn thẻ
- **Khóa học:** Introduction to Claude Tag · **Chương 2:** Shape how Claude works in your channels
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-claude-tag/proactivity-let-claude-reply-without-being-tagged
- **Bản tiếng Anh nguyên gốc:** [`02-proactivity-let-claude-reply-without-being-tagged.en.md`](./02-proactivity-let-claude-reply-without-being-tagged.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

## Keep one kind of work in each channel
## Chỉ giữ một loại công việc trong mỗi kênh

> **EN:**
> When you add Claude to a channel, what it knows comes from that channel: its history, the instructions and memory saved there, and the tools connected to it. Keep one kind of work in a channel, with the tools that fit it, and Claude learns that job well. That is what makes it a specialist for the channel.

**VI:** Khi bạn thêm Claude vào một kênh, những gì nó biết đều đến từ kênh đó: lịch sử trò chuyện, các hướng dẫn và bộ nhớ được lưu tại đó, cùng các công cụ được kết nối với kênh. Hãy giữ một loại công việc duy nhất trong mỗi kênh, đi kèm với các công cụ phù hợp, và Claude sẽ học rất tốt công việc đó. Đó chính là điều biến nó thành một chuyên gia riêng cho kênh.

## Let Claude reply without being tagged
## Để Claude trả lời mà không cần gắn thẻ

> **EN:**
> Claude reads the channel continuously, so it can recognize when a message asks something it can answer or describes work it can pick up. With [proactivity controls](https://claude.com/docs/claude-tag/users/when-claude-responds) you can let it reply to those messages without anyone @-mentioning it. A focused channel is what makes this useful: when the channel is about one job, Claude can tell which messages are its work and which to leave alone.

**VI:** Claude đọc nội dung trong kênh một cách liên tục, nên nó có thể nhận ra khi nào một tin nhắn đặt câu hỏi mà nó trả lời được hoặc mô tả công việc mà nó có thể tiếp nhận. Với [các tùy chọn kiểm soát tính chủ động](https://claude.com/docs/claude-tag/users/when-claude-responds), bạn có thể cho phép Claude phản hồi những tin nhắn đó mà không cần ai phải gắn thẻ (@-mention). Một kênh tập trung vào một mục đích là yếu tố giúp tính năng này trở nên hữu ích: khi kênh chỉ xoay quanh một công việc, Claude có thể phân biệt được tin nhắn nào là việc của mình và tin nhắn nào nên bỏ qua.

> **EN:**
> - When [automatic replies](https://claude.com/docs/claude-tag/users/when-claude-responds) are on for the channel, Claude weighs each message and decides whether to jump in.

**VI:** - Khi tính năng [trả lời tự động](https://claude.com/docs/claude-tag/users/when-claude-responds) được bật cho kênh, Claude sẽ cân nhắc từng tin nhắn và quyết định xem có nên tham gia hay không.

> **EN:**
> - You can tell Claude how to do this by instructing it in the channel. For instance, specify which messages deserve a reply without a direct tag and what messages to stay out of.

**VI:** - Bạn có thể chỉ dẫn cho Claude cách thực hiện bằng cách hướng dẫn trực tiếp trong kênh. Ví dụ: nêu rõ những tin nhắn nào cần trả lời dù không gắn thẻ trực tiếp và những tin nhắn nào cần đứng ngoài.

> **EN:**
> @Claude remember for this channel: when someone posts an account name or asks about an open item, reply even if nobody tagged you. Stay out of scheduling and social chatter.

**VI:** @Claude hãy ghi nhớ cho kênh này: khi có ai đó đăng tên tài khoản hoặc hỏi về một đầu việc đang mở, hãy trả lời ngay cả khi không ai gắn thẻ bạn. Đừng tham gia vào việc lên lịch và trò chuyện phiếm.

> **EN:**
> Copy prompt

**VI:** Sao chép prompt

> **EN:**
> Claude saves the line to the channel's notes and [weighs it when deciding whether to reply](https://claude.com/docs/claude-tag/users/prompt-library#shape-how-the-channel-works).

**VI:** Claude sẽ lưu dòng hướng dẫn này vào phần ghi chú của kênh và [cân nhắc nó khi quyết định có nên trả lời hay không](https://claude.com/docs/claude-tag/users/prompt-library#shape-how-the-channel-works).

## When Claude's untagged replies add value
## Khi nào việc Claude trả lời không cần gắn thẻ mang lại giá trị

> **EN:**
> You decide how proactive Claude is. Give it a job in the channel that says which messages to pick up, or simply tell it to chime in whenever it has something useful. A few common cases:

**VI:** Bạn là người quyết định mức độ chủ động của Claude. Hãy giao cho nó một công việc trong kênh quy định rõ những tin nhắn nào cần tiếp nhận, hoặc đơn giản là bảo nó lên tiếng bất cứ khi nào có thông tin hữu ích. Dưới đây là một vài trường hợp phổ biến:

> **EN:**
> - **A support or feedback channel:** Questions come in, and Claude answers them because it reads the channel’s knowledge base. There is no wait for a person to tag Claude, and the person asking gets an answer immediately.

**VI:** - **Kênh hỗ trợ hoặc phản hồi:** Khi có câu hỏi gửi đến, Claude sẽ trả lời ngay vì nó đọc được cơ sở tri thức (knowledge base) của kênh. Không cần chờ ai đó gắn thẻ Claude, và người hỏi sẽ nhận được câu trả lời tức thì.

> **EN:**
> - **A reference or policy channel:** Someone asks “what’s the onboarding process?” and Claude answers because it reads the policy doc. Again, no tag is needed and the answer is there.

**VI:** - **Kênh tra cứu hoặc chính sách:** Có người hỏi “quy trình onboarding là gì?” và Claude sẽ trả lời vì nó đọc được tài liệu chính sách. Một lần nữa, không cần gắn thẻ mà câu trả lời vẫn có ngay.

> **EN:**
> - **A project channel:** Someone asks “what did we decide about the API?” and Claude finds the decision and answers. Someone asks “how does that affect the mobile work?” and Claude connects the dots, speeding up the conversation by contributing without being asked.

**VI:** - **Kênh dự án:** Có người hỏi “chúng ta đã quyết định gì về API?” và Claude tìm lại quyết định đó để trả lời. Người khác hỏi tiếp “điều đó ảnh hưởng thế nào đến phần việc mobile?” và Claude tự kết nối các thông tin liên quan, giúp cuộc thảo luận diễn ra nhanh hơn nhờ chủ động đóng góp mà không cần ai yêu cầu.

> **EN:**
> - **An incident channel:** Claude reads the reports coming in, spots a pattern, and flags it. Claude’s pattern recognition helps the team without someone needing to tag it.

**VI:** - **Kênh xử lý sự cố:** Claude đọc các báo cáo gửi về, nhận diện ra một quy luật (pattern) và cảnh báo ngay. Khả năng nhận diện quy luật của Claude hỗ trợ cả nhóm mà không cần ai phải gắn thẻ.

### Give Claude a standing responsibility in a channel
### Giao cho Claude một trách nhiệm thường trực trong kênh

> **EN:**
> Beyond replying to one message at a time, you can hand Claude a job or standing responsibility. Instead of waiting for someone to ask, Claude works toward a larger goal on its own. It decides what needs doing and acts on it over days or weeks.

**VI:** Không chỉ dừng ở việc trả lời từng tin nhắn riêng lẻ, bạn có thể giao cho Claude một công việc hoặc trách nhiệm thường trực. Thay vì chờ ai đó hỏi, Claude sẽ tự mình làm việc hướng tới một mục tiêu lớn hơn. Nó tự quyết định những gì cần làm và hành động xuyên suốt nhiều ngày hoặc nhiều tuần.

> **EN:**
> Here are a few shapes this takes:

**VI:** Dưới đây là một vài hình thức phổ biến:

> **EN:**
> - **Coordination work:** A launch or event with many threads. Claude reads where decisions land, keeps trackers updated, reminds owners as dates approach, and flags what has slipped.

**VI:** - **Công việc điều phối:** Một đợt ra mắt hoặc sự kiện có nhiều thread thảo luận. Claude theo dõi nơi các quyết định được chốt, cập nhật bảng theo dõi (tracker), nhắc nhở người phụ trách khi gần đến hạn và gắn cờ những đầu việc bị trễ.

> **EN:**
> - **Owning an outcome:** A specific thing you want to accomplish or maintain, like a queue under a day old or a migration finished by qus owners as dates approach, and flags what has slipped.

**VI:** - **Chịu trách nhiệm về một kết quả:** Một mục tiêu cụ thể bạn muốn đạt được hoặc duy trì, chẳng hạn như giữ hàng đợi xử lý dưới một ngày hoặc hoàn thành quá trình di chuyển dữ liệu cho các chủ sở hữu khi đến gần hạn, đồng thời gắn cờ những đầu việc bị trễ.

> **EN:**
> - **Owning an outcome:** A specific thing you want to accomplish or maintain, like a queue under a day old or a migration finished by quarter end. Claude watches what affects it, acts on what it can move, and brings you the parts that need a decision with a recommendation.

**VI:** - **Chịu trách nhiệm về một kết quả:** Một mục tiêu cụ thể bạn muốn đạt được hoặc duy trì, chẳng hạn như giữ hàng đợi xử lý dưới một ngày hoặc hoàn thành quá trình di chuyển dữ liệu trước cuối quý. Claude theo dõi những yếu tố ảnh hưởng đến mục tiêu đó, tự xử lý những phần nó có thể thúc đẩy, và chuyển đến bạn những phần cần quyết định kèm theo đề xuất.

> **EN:**
> - **Continuity through change:** Work that runs for months while people rotate. Claude remembers what was decided and why, answers "where did we land on this," and points out when a new proposal contradicts an earlier call.

**VI:** - **Duy trì tính liên tục khi nhân sự thay đổi:** Những công việc kéo dài nhiều tháng trong khi nhân sự luân chuyển. Claude ghi nhớ những gì đã được quyết định và lý do đằng sau đó, trả lời câu hỏi "chúng ta đã chốt vấn đề này đến đâu rồi", đồng thời chỉ ra khi nào một đề xuất mới mâu thuẫn với quyết định trước đó.

> **EN:**
> Start by documenting your standard process, give it to Claude with automatic replies on, and Claude gets sharper as it runs.

**VI:** Hãy bắt đầu bằng việc tài liệu hóa quy trình chuẩn của bạn, giao nó cho Claude với chế độ trả lời tự động được bật, và Claude sẽ ngày càng nhạy bén hơn trong quá trình vận hành.

> **EN:**
> Y@Claude remember for this channel: from now on, you are responsible for triaging the engagement requests posted[triaging the engagement requests posted / watching the alerts posted / the first pass on vendor submissions posted / running the launch checklist for each release announced] here. For each one: check it against the account record in the CRM, tag whoever is on this week’s rotation[tag whoever is on this week’s rotation / tag the team lead / tag the owner the routing rules name], and record it in the request tracker with a link to the thread. If something is unclear or you are not confident, ask one clarifying question in the thread, then tag[ask one clarifying question in the thread, then tag / tag] .

**VI:** Y@Claude hãy ghi nhớ cho kênh này: từ giờ trở đi, bạn chịu trách nhiệm phân loại các yêu cầu tương tác được đăng[phân loại các yêu cầu tương tác được đăng / theo dõi các cảnh báo được đăng / rà soát bước đầu các hồ sơ nhà cung cấp được đăng / chạy danh sách kiểm tra ra mắt cho mỗi bản phát hành được công bố] tại đây. Với mỗi mục: đối chiếu với hồ sơ tài khoản trong CRM, gắn thẻ người đang trong ca trực tuần này[gắn thẻ người đang trong ca trực tuần này / gắn thẻ trưởng nhóm / gắn thẻ người phụ trách theo quy tắc điều phối], và ghi lại vào bảng theo dõi yêu cầu kèm liên kết đến thread đó. Nếu có điểm gì chưa rõ hoặc bạn chưa chắc chắn, hãy hỏi một câu làm rõ trong thread rồi gắn thẻ[hỏi một câu làm rõ trong thread rồi gắn thẻ / gắn thẻ] .

> **EN:**
> Underlined parts are yours to change.Copy message

**VI:** Các phần gạch chân là phần bạn có thể tùy chỉnh.Sao chép tin nhắn

> **EN:**
> Claude saves the job to the channel's notes. Once it works the way you want, add it to the channel's instructions from the Configure link. Instructions outrank memory ([lesson 6](/courses/introduction-to-claude-tag/refine-claudes-learning-through-feedback)).

**VI:** Claude sẽ lưu công việc này vào phần ghi chú của kênh. Khi mọi thứ đã hoạt động đúng như ý bạn, hãy thêm nó vào phần hướng dẫn của kênh thông qua liên kết Configure. Hướng dẫn (instructions) có độ ưu tiên cao hơn bộ nhớ ([bài 6](/courses/introduction-to-claude-tag/refine-claudes-learning-through-feedback)).

> **EN:**
> The [Building Effective Human-Agent Teams](/courses/building-effective-human-agent-teams/what-a-strong-team-looks-like) course covers how assigning clear roles to people and to Claude affects results, and how to manage a hand-off like this as a team. When you delegate at this level, it helps to think about how the instruction is written and what Claude should own (lessons [9](/courses/introduction-to-claude-tag/write-a-request-claude-can-work-with) and [10](/courses/introduction-to-claude-tag/expand-what-claude-owns)).

**VI:** Khóa học [Xây dựng đội ngũ Người-Agent hiệu quả](/courses/building-effective-human-agent-teams/what-a-strong-team-looks-like) trình bày cách việc phân công vai trò rõ ràng cho con người và cho Claude ảnh hưởng đến kết quả như thế nào, cũng như cách phối hợp quản lý quá trình bàn giao như thế này trong nhóm. Khi ủy quyền ở mức độ này, bạn nên cân nhắc kỹ cách viết hướng dẫn và phạm vi mà Claude nên phụ trách (bài [9](/courses/introduction-to-claude-tag/write-a-request-claude-can-work-with) và bài [10](/courses/introduction-to-claude-tag/expand-what-claude-owns)).

## Turn untagged replies off or on
## Bật hoặc tắt chế độ trả lời không cần gắn thẻ

> **EN:**
> If a channel gets noisy, first try adjusting Claude's instructions with more specific guidance. Then:

**VI:** Nếu kênh trở nên quá ồn ào, trước tiên hãy thử điều chỉnh hướng dẫn cho Claude với chỉ dẫn cụ thể hơn. Sau đó:

> **EN:**
> - **Turn it off:** `@Claude only respond when someone @-mentions you.`

**VI:** - **Tắt chế độ này:** `@Claude chỉ trả lời khi có ai đó gắn thẻ @ bạn.`

> **EN:**
> - **Refine what Claude responds to:** `@Claude answer questions about our decisions and the work we’re doing. Skip scheduling.`

**VI:** - **Tinh chỉnh phạm vi Claude phản hồi:** `@Claude hãy trả lời các câu hỏi về quyết định của nhóm và công việc chúng ta đang làm. Bỏ qua các nội dung về lên lịch.`

> **EN:**
> - **Quiet one thread:** `@Claude only respond when I @-mention you.` (sent in that thread)

**VI:** - **Tạm im lặng trong một thread:** `@Claude chỉ trả lời khi tôi gắn thẻ @ bạn.` (gửi trong chính thread đó)

> **EN:**
> The first one changes the channel's [Respond automatically setting](https://claude.com/docs/claude-tag/users/when-claude-responds#turn-automatic-replies-on-or-off) for everyone, and the second refines it through the channel's notes. Claude confirms the change. Where your organization has limited who can change a channel's settings, ask whoever manages Claude Tag for the channel. The same setting lives in the channel's settings, and [!mute](https://claude.com/docs/claude-tag/users/commands) in a thread quiets that thread only (`!unmute` reverses it).

**VI:** Lệnh đầu tiên thay đổi [cài đặt Tự động phản hồi (Respond automatically)](https://claude.com/docs/claude-tag/users/when-claude-responds#turn-automatic-replies-on-or-off) của kênh cho tất cả mọi người, còn lệnh thứ hai tinh chỉnh hành vi thông qua ghi chú của kênh. Claude sẽ xác nhận thay đổi này. Nếu tổ chức của bạn giới hạn quyền thay đổi cài đặt kênh, hãy nhờ người quản lý Claude Tag của kênh thực hiện. Cài đặt tương tự cũng nằm trong phần cài đặt của kênh, và lệnh [!mute](https://claude.com/docs/claude-tag/users/commands) trong một thread sẽ chỉ tắt tiếng riêng thread đó (`!unmute` sẽ đảo ngược lại).

> **EN:**
> To learn more, see [turn automatic replies on or off](https://claude.com/docs/claude-tag/users/when-claude-responds#turn-automatic-replies-on-or-off).

**VI:** Để tìm hiểu thêm, hãy xem mục [bật hoặc tắt trả lời tự động](https://claude.com/docs/claude-tag/users/when-claude-responds#turn-automatic-replies-on-or-off).

## Practice
## Thực hành

> **EN:**
> Tune Claude’s proactive replies

**VI:** Tinh chỉnh khả năng trả lời chủ động của Claude

> **EN:**
> Claude was added to #support-oncall yesterday with automatic replies on. Here is its first morning. The team wants to keep automatic replies and tune three things. One message at a time: see what Claude did, pick what you would do about it. Your picks build the message that tells Claude its job here.

**VI:** Claude đã được thêm vào kênh #support-oncall từ hôm qua với chế độ trả lời tự động đang bật. Đây là buổi sáng đầu tiên của nó. Nhóm muốn giữ chế độ trả lời tự động và tinh chỉnh ba điểm. Với từng tin nhắn một: hãy xem Claude đã làm gì và chọn cách bạn sẽ xử lý. Các lựa chọn của bạn sẽ tạo thành tin nhắn giao việc cho Claude tại kênh này.

> **EN:**
> 1 of 3

**VI:** 1 / 3

> **EN:**
> MMaya9:02 · #support-oncallWhat’s the escalation path for a P1 after hours?

**VI:** MMaya9:02 · #support-oncallQuy trình chuyển cấp (escalation) cho sự cố P1 ngoài giờ làm việc là gì?

> **EN:**
> No reply.

**VI:** Không có phản hồi.

> **EN:**
> Claude didn’t respond to a question the team wanted it to answer.

**VI:** Claude đã không phản hồi một câu hỏi mà nhóm muốn nó trả lời.

> **EN:**
> Tag Claude under Maya’s messageTell Claude that on-call and escalation questions are its to answer here, with the runbook linkedTurn automatic replies off and on again

**VI:** Gắn thẻ Claude bên dưới tin nhắn của MayaBảo Claude rằng các câu hỏi về trực chiến (on-call) và chuyển cấp tại đây là việc của nó, kèm theo đường dẫn runbookTắt rồi bật lại chế độ trả lời tự động

> **EN:**
> Next message

**VI:** Tin nhắn tiếp theo

> **EN:**
> Claude’s job in this channel, as you build it

**VI:** Công việc của Claude trong kênh này, theo cách bạn đang thiết lập

> **EN:**
> Y@Claude remember for this channel:

**VI:** Y@Claude hãy ghi nhớ cho kênh này:

> **EN:**
> Nothing yet.

**VI:** Chưa có gì.

## Try it
## Thử áp dụng

### Tell one channel what is worth replying to
### Cho một kênh biết những gì đáng để trả lời

> **EN:**
> In a channel where Claude has a written job, or one with only you and Claude · 10 minutes

**VI:** Trong một kênh mà Claude đã được giao việc bằng văn bản, hoặc một kênh chỉ có bạn và Claude · 10 phút

> **EN:**
> - Write the line: which messages deserve an untagged reply, and what to stay out of.

**VI:** - Viết dòng hướng dẫn: những tin nhắn nào cần trả lời dù không gắn thẻ, và những nội dung nào cần đứng ngoài.

> **EN:**
> - Send it as `@Claude remember for this channel: …`.

**VI:** - Gửi nội dung đó dưới dạng `@Claude hãy ghi nhớ cho kênh này: …`.

> **EN:**
> - Post one untagged message the line covers and one it excludes, and see which Claude answers.

**VI:** - Đăng một tin nhắn không gắn thẻ thuộc phạm vi hướng dẫn và một tin nhắn nằm ngoài phạm vi đó, rồi xem Claude trả lời tin nhắn nào.

> **EN:**
> **Done when:** Claude's next untagged reply fits your line.

**VI:** **Hoàn thành khi:** Câu trả lời không cần gắn thẻ tiếp theo của Claude khớp với quy tắc bạn đã đặt ra.

## Before you move on
## Trước khi tiếp tục

> **EN:**
> **Key takeaway:** a channel with one job makes a useful specialist, and a specialist can join in without a tag.

**VI:** **Điểm cốt lõi:** Một kênh tập trung vào một công việc sẽ tạo nên một chuyên gia hữu ích, và một chuyên gia có thể chủ động tham gia mà không cần phải gắn thẻ.

> **EN:**
> **After practicing:** You will have given Claude one line about what is worth replying to in a channel, and seen an untagged reply that fits it.

**VI:** **Sau khi thực hành:** Bạn sẽ giao cho Claude một dòng quy tắc về những gì đáng để trả lời trong kênh, và thấy được một phản hồi không cần gắn thẻ phù hợp với quy tắc đó.
