# 2.1 — Refine Claude's work through memory and instructions
**Tiêu đề (VI):** Cải thiện kết quả làm việc của Claude qua memory và hướng dẫn
- **Khóa học:** Introduction to Claude Tag · **Chương 2:** Shape how Claude works in your channels
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-claude-tag/refine-claudes-learning-through-feedback
- **Bản tiếng Anh nguyên gốc:** [`01-refine-claude-s-work-through-memory-and-instructions.en.md`](./01-refine-claude-s-work-through-memory-and-instructions.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

## How Claude learns, and how to give feedback
## Cách Claude học hỏi và cách bạn đưa ra phản hồi

> **EN:**
> When you correct Claude or tell it how your team works, you usually want that to apply next time too, not only in the thread you are in. Claude Tag has two places for things that should last:

**VI:** Khi bạn chỉnh sửa cho Claude hoặc hướng dẫn cách làm việc của nhóm, thường bạn sẽ muốn điều đó được áp dụng cho cả những lần sau chứ không chỉ riêng trong thread hiện tại. Claude Tag có hai nơi lưu giữ những thông tin cần duy trì lâu dài:

> **EN:**
> - **Memory:** notes Claude writes down about the channel and your work. You can also add to them by telling Claude in a message.

**VI:** - **Memory (bộ nhớ):** những ghi chú mà Claude tự lưu lại về kênh và công việc của bạn. Bạn cũng có thể bổ sung thêm bằng cách nhắn trực tiếp cho Claude.

> **EN:**
> - **Channel instructions:** rules a person types into the channel's settings page. Claude follows them in every thread.

**VI:** - **Channel instructions (hướng dẫn kênh):** các quy tắc do thành viên nhập vào trang cài đặt của kênh. Claude sẽ tuân theo các quy tắc này trong mọi thread.

> **EN:**
> |  | Memory | Channel instructions |
> | --- | --- | --- |
> | What it is | Notes Claude keeps about the channel | Rules a person writes for the channel |
> | How you change it | Tell Claude in a message | Edit the channel’s settings page (Configure, under any Claude reply) |
> | Use it for | Things Claude picks up as it works: corrections, preferences, who owns what | Rules for every thread: the channel’s purpose, tone, when to reply, what never to do |

**VI:** |  | Memory | Channel instructions |\n| --- | --- | --- |\n| Bản chất | Ghi chú Claude lưu lại về kênh | Quy tắc do thành viên viết riêng cho kênh |\n| Cách thay đổi | Nhắn trực tiếp cho Claude | Chỉnh sửa trên trang cài đặt của kênh (Configure bên dưới bất kỳ phản hồi nào của Claude) |\n| Mục đích sử dụng | Những gì Claude ghi nhận trong quá trình làm việc: các điểm chỉnh sửa, sở thích/ưu tiên, phân công phụ trách | Quy tắc áp dụng cho mọi thread: mục đích của kênh, giọng văn, khi nào cần phản hồi, những điều tuyệt đối không được làm |

> **EN:**
> If a note and an instruction disagree, Claude follows the instruction.

**VI:** Nếu một ghi chú trong memory mâu thuẫn với một hướng dẫn kênh, Claude sẽ ưu tiên làm theo hướng dẫn.

> **EN:**
> *For a deeper dive on what Claude learns, see [what Claude remembers](https://claude.com/docs/claude-tag/users/memory).*

**VI:** *Để tìm hiểu sâu hơn về những gì Claude học được, hãy xem [những gì Claude ghi nhớ](https://claude.com/docs/claude-tag/users/memory).*

### Memory
### Memory

> **EN:**
> Memory is Claude's notes about your channel. When you tell Claude something that should apply next time too, like a correction, a preference, or who owns what, it saves a note. It also saves notes on its own as it works. In later threads, Claude reads these notes before it answers. Anyone in the channel can ask Claude to add, change, or delete a note. Each note is scoped either to one channel or to the whole workspace:

**VI:** Memory là tập hợp các ghi chú của Claude về kênh của bạn. Khi bạn nói với Claude điều gì đó cần áp dụng cho cả lần sau — chẳng hạn như một điểm cần sửa, sở thích làm việc hoặc ai phụ trách việc gì — Claude sẽ lưu lại thành ghi chú. Nó cũng tự động lưu ghi chú trong lúc làm việc. Ở các thread sau đó, Claude sẽ đọc lại các ghi chú này trước khi trả lời. Bất kỳ ai trong kênh đều có thể yêu cầu Claude thêm, sửa hoặc xóa ghi chú. Mỗi ghi chú có phạm vi áp dụng cho một kênh cụ thể hoặc toàn bộ workspace:

> **EN:**
> - **To add a note:** `@Claude remember for this channel: …`

**VI:** - **Để thêm ghi chú:** `@Claude remember for this channel: …`

> **EN:**
> - **Channel notes** apply in that channel only. Claude keeps a separate set of notes for each channel. In your DM, Claude also keeps notes, and those stay with that DM and are not used in any channel.

**VI:** - **Ghi chú theo kênh (Channel notes)** chỉ áp dụng trong kênh đó. Claude lưu một bộ ghi chú riêng biệt cho từng kênh. Trong tin nhắn trực tiếp (DM) của bạn, Claude cũng lưu ghi chú riêng, và những ghi chú này chỉ nằm trong DM đó chứ không được dùng ở bất kỳ kênh nào khác.

> **EN:**
> - **Workspace notes** apply in every channel. Claude saves one only from a public channel, and only for things everyone should know, like a company-wide naming rule. See [what Claude remembers](https://claude.com/docs/claude-tag/users/memory).

**VI:** - **Ghi chú toàn workspace (Workspace notes)** áp dụng cho mọi kênh. Claude chỉ lưu loại ghi chú này từ một kênh công khai và chỉ dành cho những thông tin mà tất cả mọi người cần biết, chẳng hạn như quy tắc đặt tên chung của công ty. Xem thêm tại [những gì Claude ghi nhớ](https://claude.com/docs/claude-tag/users/memory).

### How to keep memory useful over time
### Cách giữ cho memory luôn hữu ích theo thời gian

> **EN:**
> Claude keeps adding notes as it works, so notes can go out of date as your organization changes. At any time, you can ask Claude to show, correct, or update them:

**VI:** Claude liên tục bổ sung ghi chú trong quá trình làm việc, nên các ghi chú có thể bị lỗi thời khi tổ chức của bạn có thay đổi. Bất cứ lúc nào, bạn cũng có thể yêu cầu Claude hiển thị, chỉnh sửa hoặc cập nhật chúng:

> **EN:**
> - To [see what it has picked up](https://claude.com/docs/claude-tag/users/memory#check-and-correct-what-claude-tag-remembers): `@Claude what do you remember about this channel?`

**VI:** - Để [xem những gì Claude đã ghi nhận](https://claude.com/docs/claude-tag/users/memory#check-and-correct-what-claude-tag-remembers): `@Claude what do you remember about this channel?`

> **EN:**
> - If something is wrong, correct it: `@Claude remember for this channel: [corrected version]`

**VI:** - Nếu có thông tin sai, hãy đính chính: `@Claude remember for this channel: [corrected version]`

> **EN:**
> - If something is stale, remove it: `@Claude that’s outdated, forget the entry about [topic].`

**VI:** - Nếu có thông tin đã cũ, hãy xóa đi: `@Claude that’s outdated, forget the entry about [topic].`

> **EN:**
> Owners of your Claude organization can also [view, edit, and delete](https://claude.com/docs/claude-tag/users/memory#check-and-correct-what-claude-tag-remembers) a channel's notes and the workspace notes in Claude Tag's admin settings on claude.ai.

**VI:** Chủ sở hữu (Owner) tổ chức Claude của bạn cũng có thể [xem, chỉnh sửa và xóa](https://claude.com/docs/claude-tag/users/memory#check-and-correct-what-claude-tag-remembers) ghi chú của từng kênh và ghi chú toàn workspace trong phần cài đặt quản trị của Claude Tag trên claude.ai.

### Channel instructions
### Channel instructions

> **EN:**
> Channel instructions are rules someone on your team types into the channel's settings page, for example: "This channel handles billing questions. Keep replies short. Never contact customers directly." Claude reads them at the start of every thread. They are guidance Claude follows closely, not a hard lock: for anything that must never happen, use a setting or an access control rather than a sentence.

**VI:** Channel instructions là các quy tắc do một thành viên trong nhóm nhập vào trang cài đặt của kênh, ví dụ: "Kênh này xử lý các câu hỏi về thanh toán. Trả lời ngắn gọn. Không bao giờ liên hệ trực tiếp với khách hàng." Claude sẽ đọc các quy tắc này khi bắt đầu mỗi thread. Đây là những định hướng mà Claude tuân thủ chặt chẽ, chứ không phải cơ chế khóa cứng: với bất kỳ điều gì tuyệt đối không được phép xảy ra, hãy dùng thiết lập hệ thống hoặc cơ chế kiểm soát quyền truy cập (access control) thay vì chỉ viết bằng một câu hướng dẫn.

> **EN:**
> - **Good uses:** the channel's purpose, what to reply to without being tagged, tone and length, which sources to answer from, where to file things.

**VI:** - **Các trường hợp sử dụng phù hợp:** mục đích của kênh, những nội dung cần trả lời mà không cần được tag, giọng văn và độ dài, nguồn dữ liệu dùng để trả lời, và nơi lưu trữ tài liệu.

> **EN:**
> - **Where to edit them:** click [Configure](https://claude.com/docs/claude-tag/users/good-habits#configure-claude-for-a-channel) under any Claude reply. Usually anyone in the channel with a Claude account at your organization can edit them; an admin can [lock the page](/tutorials/claude-tag-admin-guide#configure-page). If it is locked, ask whoever manages Claude Tag for your channel.

**VI:** - **Nơi chỉnh sửa:** nhấp vào [Configure](https://claude.com/docs/claude-tag/users/good-habits#configure-claude-for-a-channel) bên dưới bất kỳ phản hồi nào của Claude. Thông thường, bất kỳ ai trong kênh có tài khoản Claude thuộc tổ chức của bạn đều có thể chỉnh sửa; quản trị viên có thể [khóa trang này](/tutorials/claude-tag-admin-guide#configure-page). Nếu trang bị khóa, hãy liên hệ người quản lý Claude Tag cho kênh của bạn.

> **EN:**
> - **Also on that page:** the [How Claude participates](https://claude.com/docs/claude-tag/users/when-claude-responds#turn-automatic-replies-on-or-off) setting, which controls whether Claude replies without being tagged ([lesson 7](/courses/introduction-to-claude-tag/proactivity-let-claude-reply-without-being-tagged)), and the list of connected tools, which only admins and [channel managers](/tutorials/claude-tag-admin-guide#who-can-do-what) can change.

**VI:** - **Các mục khác trên cùng trang:** thiết lập [How Claude participates](https://claude.com/docs/claude-tag/users/when-claude-responds#turn-automatic-replies-on-or-off) dùng để kiểm soát việc Claude có trả lời khi không được tag hay không ([bài học 7](/courses/introduction-to-claude-tag/proactivity-let-claude-reply-without-being-tagged)), cùng danh sách các công cụ đã kết nối — phần này chỉ quản trị viên và [người quản lý kênh](/tutorials/claude-tag-admin-guide#who-can-do-what) mới có quyền thay đổi.

> **EN:**
> - Changes apply to new threads, so test in a fresh one.

**VI:** - Các thay đổi sẽ áp dụng cho những thread mới, vì vậy hãy kiểm tra thử trong một thread mới.

> **EN:**
> - **For more:** see [how to set channel instructions](https://claude.com/docs/claude-tag/users/good-habits#configure-claude-for-a-channel).

**VI:** - **Tìm hiểu thêm:** xem [cách thiết lập hướng dẫn kênh](https://claude.com/docs/claude-tag/users/good-habits#configure-claude-for-a-channel).

> **EN:**
> You will see the whole page, with what sits beside the instructions, in [lesson 10](/courses/introduction-to-claude-tag/expand-what-claude-owns).

**VI:** Bạn sẽ được xem toàn bộ trang cài đặt này, bao gồm cả những mục đi kèm với phần hướng dẫn, trong [bài học 10](/courses/introduction-to-claude-tag/expand-what-claude-owns).

> **EN:**
> Example channel instructions for a bug triaging channel:

**VI:** Ví dụ về channel instructions cho một kênh phân loại lỗi (bug triaging):

```
This channel triages customer bug reports for the billing service.
When a new message contains an error ID, start a thread:
- look the error up in the monitoring tool
- link the dashboard
- propose an owner
Otherwise stay quiet unless tagged.
Keep replies under six lines; link to logs rather than pasting them.
File confirmed bugs in the tracker with the label from-chat.
Investigation is read-only; never touch production.
```

> **EN:**
> **Memory can hold a rule too; it just [holds it more loosely](https://claude.com/docs/claude-tag/users/memory#make-an-instruction-stick) than instructions do.** Some feedback, like formatting and voice rules, can live in either place. To try a rule out quickly, tell Claude "remember for this channel: keep replies under six lines" in the channel: it saves it to memory and follows it.

**VI:** **Memory cũng có thể lưu quy tắc; chỉ là mức độ ràng buộc sẽ [linh hoạt hơn](https://claude.com/docs/claude-tag/users/memory#make-an-instruction-stick) so với channel instructions.** Một số phản hồi, như quy tắc về định dạng và giọng văn, có thể đặt ở một trong hai nơi. Để thử nghiệm nhanh một quy tắc, bạn chỉ cần nhắn trong kênh cho Claude: "remember for this channel: keep replies under six lines" — Claude sẽ lưu vào memory và làm theo.

### To recap
### Tóm tắt lại

> **EN:**
> **Memory** holds what Claude learns as it goes and the rules you are trying out. **Channel instructions** hold the rules that have proven themselves and must apply in every thread. When a rule you tried in memory has settled, move it to the channel's instructions. If you don't have edit access to the instructions, ask whoever manages Claude Tag for the channel to promote it.

**VI:** **Memory** lưu giữ những gì Claude học được trong quá trình làm việc và các quy tắc bạn đang thử nghiệm. **Channel instructions** lưu giữ các quy tắc đã được kiểm chứng hiệu quả và bắt buộc áp dụng trong mọi thread. Khi một quy tắc bạn thử nghiệm trong memory đã ổn định, hãy chuyển nó sang phần channel instructions. Nếu bạn không có quyền chỉnh sửa phần hướng dẫn này, hãy nhờ người quản lý Claude Tag của kênh đưa quy tắc đó lên.

> **EN:**
> > Check your own setup Asking @Claude what do you remember here? in the channel shows the memory. Opening the channel's settings shows whether you can edit the instructions.

**VI:** > Kiểm tra thiết lập của bạn: Hỏi @Claude what do you remember here? trong kênh sẽ hiển thị memory. Mở phần cài đặt của kênh sẽ cho biết bạn có thể chỉnh sửa hướng dẫn hay không.

## Improving Claude's results
## Cải thiện kết quả của Claude

> **EN:**
> Now that you know how memory and instructionheck your own setup Asking @Claude what do you remember here? in the channel shows the memory. Opening the channel's settings shows whether you can edit the instructions.

**VI:** Giờ bạn đã biết cách hoạt động của memory và hướng dẫn kiểm tra thiết lập của bạn: Hỏi @Claude what do you remember here? trong kênh sẽ hiển thị memory. Mở phần cài đặt của kênh sẽ cho biết bạn có thể chỉnh sửa hướng dẫn hay không.

## Improving Claude's results
## Cải thiện kết quả của Claude

> **EN:**
> Now that you know how memory and instructions work, when Claude's results are not what you expected you can usually spot the cause, and each cause has a fix:

**VI:** Giờ bạn đã nắm được cách memory và hướng dẫn hoạt động, khi kết quả của Claude chưa như kỳ vọng, bạn thường có thể nhận ra ngay nguyên nhân, và mỗi nguyên nhân đều có cách khắc phục:

> **EN:**
> | If you notice | Likely cause | What to do |
> | --- | --- | --- |
> | Replies feel thin or generic | Claude lacks access to the tools your work lives in | Ask whoever manages Claude Tag for the channel to [connect them to this channel](/tutorials/claude-tag-admin-guide#access-editor). Your own connectors can cover your requests, where it’s available to your organization. |
> | Claude answers things it should leave alone | Claude lacks clarity on its job or role in this channel | Give Claude a job in [channel instructions](https://claude.com/docs/claude-tag/users/good-habits#configure-claude-for-a-channel) |
> | The same correction keeps coming up | It was said once in a thread, without saying it was for the channel going forward | Say “[remember for this channel](https://claude.com/docs/claude-tag/users/memory)” |
> | Claude doesn’t respond in this channel | It is not turned on for this channel | Ask whoever manages Claude Tag to turn it on here ([when Claude responds](https://claude.com/docs/claude-tag/users/when-claude-responds)) |

**VI:** | Dấu hiệu nhận thấy | Nguyên nhân có thể | Cách khắc phục |\n| --- | --- | --- |\n| Phản hồi sơ sài hoặc chung chung | Claude thiếu quyền truy cập vào các công cụ chứa dữ liệu công việc của bạn | Nhờ người quản lý Claude Tag của kênh [kết nối các công cụ đó vào kênh này](/tutorials/claude-tag-admin-guide#access-editor). Các Connectors của riêng bạn cũng có thể đáp ứng yêu cầu của bạn, nếu tính năng này khả dụng cho tổ chức của bạn. |\n| Claude trả lời cả những nội dung đáng lẽ nên bỏ qua | Claude chưa rõ nhiệm vụ hoặc vai trò của mình trong kênh này | Giao cho Claude một vai trò cụ thể trong [channel instructions](https://claude.com/docs/claude-tag/users/good-habits#configure-claude-for-a-channel) |\n| Cùng một lỗi vẫn lặp đi lặp lại dù đã sửa | Bạn mới nhắc một lần trong một thread mà chưa nói rõ đây là quy tắc áp dụng lâu dài cho cả kênh | Hãy dùng câu “[remember for this channel](https://claude.com/docs/claude-tag/users/memory)” |\n| Claude không phản hồi trong kênh này | Tính năng chưa được bật cho kênh này | Nhờ người quản lý Claude Tag bật tính năng cho kênh này ([khi nào Claude phản hồi](https://claude.com/docs/claude-tag/users/when-claude-responds)) |

## Practice
## Thực hành

> **EN:**
> Practice tailoring Claude’s response to a request by responding in the thread, and see how Claude uses memory to apply the improvements next time.

**VI:** Thực hành điều chỉnh phản hồi của Claude cho một yêu cầu bằng cách trả lời ngay trong thread, và xem cách Claude dùng memory để áp dụng những cải thiện đó vào lần tiếp theo.

> **EN:**
> #call-prep

**VI:** #call-prep

> **EN:**
> Today

**VI:** Hôm nay

> **EN:**
> MMarcus1:10 PM

**VI:** MMarcus1:10 PM

> **EN:**
> @Claude prep me for the Acme renewal call at 2

**VI:** @Claude chuẩn bị giúp tôi cho cuộc gọi gia hạn hợp đồng với Acme lúc 2 giờ

> **EN:**
> Claude1:11 PM

**VI:** Claude1:11 PM

> **EN:**
> Here’s your prep for the Acme renewal call at 2:00.**Account.** Acme Logistics, customer since 2023, $84k ARR, renewal closes Sep 30. They expanded from 40 to 65 seats in March.**People.** Rosa Ortiz (RevOps) is the champion; a new CFO, Martin Hale, joined in July and has not met us.**Usage.** Up 22% quarter over quarter, strongest in the routing module. Two support escalations in August, both resolved within SLA.**History.** In June they floated a 2-year term for a discount; we sent pricing on the 18th and have not heard back.…5 more lines · talking points, history, open items (the blocker is last)

**VI:** Dưới đây là phần chuẩn bị cho cuộc gọi gia hạn hợp đồng với Acme lúc 2:00.**Khách hàng (Account).** Acme Logistics, là khách hàng từ năm 2023, ARR 84.000 USD, hạn chốt gia hạn là 30/9. Họ đã mở rộng từ 40 lên 65 tài khoản vào tháng 3.**Nhân sự.** Rosa Ortiz (RevOps) là người ủng hộ chính (champion); CFO mới là Martin Hale mới gia nhập vào tháng 7 và chưa từng gặp chúng ta.**Mức độ sử dụng.** Tăng 22% theo quý, mạnh nhất ở module điều phối (routing). Có hai sự cố hỗ trợ leo thang trong tháng 8, cả hai đều đã được xử lý đúng hạn SLA.**Lịch sử.** Vào tháng 6, họ đề xuất ký hợp đồng 2 năm để được chiết khấu; chúng ta đã gửi bảng giá vào ngày 18 nhưng chưa nhận được phản hồi.…còn 5 dòng nữa · các điểm cần trao đổi, lịch sử, các đầu việc đang mở (vấn đề cản trở nằm ở cuối)

> **EN:**
> > Channel notes Nothing saved yet What Claude saved for #call-prep. To see it in Slack, ask “what do you remember here?” To remove one, say “forget …”.

**VI:** > Ghi chú kênh Chưa có nội dung nào được lưu Những gì Claude đã lưu cho #call-prep. Để xem trong Slack, hãy hỏi “what do you remember here?”. Để xóa một mục, hãy nhắn “forget …”.

> **EN:**
> Pick something to tell Claude

**VI:** Chọn một nội dung để nhắn cho Claude

> **EN:**
> @Claude shorter, please@Claude remember for responses in this channel, keep replies in a casual tone, under six lines, as bullets with the blocker in bold@Claude when you prep a brief here, also check #legal-review for open redlines@Claude no need to reply when someone just says thanks in here

**VI:** @Claude ngắn gọn hơn nhé@Claude hãy ghi nhớ đối với các phản hồi trong kênh này, giữ giọng văn tự nhiên, dưới sáu dòng, trình bày dạng gạch đầu dòng và in đậm vấn đề cản trở@Claude khi bạn chuẩn bị tóm tắt ở đây, hãy kiểm tra thêm #legal-review để xem các nội dung pháp lý đang chờ chỉnh sửa@Claude không cần trả lời khi có người chỉ nhắn cảm ơn trong kênh này

> **EN:**
> Next morning

**VI:** Sáng hôm sau

## Try it
## Thử ngay

### Save a pattern and see how it shapes Claude's work
### Lưu một mẫu quy tắc và xem nó định hình cách làm việc của Claude như thế nào

> **EN:**
> In your workspace · 5 minutes

**VI:** Trong workspace của bạn · 5 phút

> **EN:**
> - Ask `@Claude what do you remember about this channel?` to see what it has already learned.

**VI:** - Hỏi `@Claude bạn nhớ gì về channel này?` để xem Claude đã học được những gì.

> **EN:**
> - Pick one task your team does regularly. Work with Claude on it and notice where its approach doesn't match how your team actually thinks.

**VI:** - Chọn một tác vụ mà nhóm bạn thường xuyên thực hiện. Làm việc cùng Claude trên tác vụ đó và chú ý những điểm mà cách tiếp cận của Claude chưa khớp với cách nhóm bạn thực sự tư duy.

> **EN:**
> - Name the principle it missed: "We always check what we shipped before recommending something new." "We prioritize by impact to retention, not just effort."

**VI:** - Chỉ rõ nguyên tắc mà Claude đã bỏ sót: "Chúng tôi luôn kiểm tra những gì đã phát hành trước khi đề xuất điều gì mới." "Chúng tôi ưu tiên theo mức độ tác động đến khả năng giữ chân người dùng (retention), chứ không chỉ theo công sức bỏ ra."

> **EN:**
> - Save it to memory: `@Claude remember for this channel: [pattern]`.

**VI:** - Lưu nguyên tắc đó vào memory: `@Claude hãy ghi nhớ cho channel này: [quy tắc]`.

> **EN:**
> - Give Claude similar work again in a new thread. If the change doesn't land right, update the memory or try a different way of stating it.

**VI:** - Giao lại cho Claude một công việc tương tự trong một thread mới. Nếu sự thay đổi chưa đạt được kết quả như ý, hãy cập nhật lại memory hoặc thử cách diễn đạt khác.

> **EN:**
> **Done when:** you've added something to memory and watched how Claude's next answers shift.

**VI:** **Hoàn thành khi:** bạn đã thêm một nội dung vào memory và quan sát thấy các câu trả lời tiếp theo của Claude thay đổi ra sao.

## Before you move on
## Trước khi chuyển sang phần tiếp theo

> **EN:**
> **Key takeaway:** say it in the channel; promote what must hold every time into instructions.

**VI:** **Điểm cốt lõi:** hãy trao đổi ngay trong channel; đưa những nguyên tắc luôn phải áp dụng vào instructions.

> **EN:**
> **After practicing:** You will have saved one correction to the channel's notes and seen it show up in Claude's next answer, and you will know whether you can edit this channel's instructions.

**VI:** **Sau khi thực hành:** Bạn sẽ lưu được một điều chỉnh vào ghi chú của channel, thấy nó thể hiện trong câu trả lời tiếp theo của Claude, và biết được liệu bạn có quyền chỉnh sửa instructions của channel này hay không.
