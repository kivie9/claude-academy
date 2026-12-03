# 6.2 — Adoption signals
**Tiêu đề (VI):** Tín hiệu mức độ áp dụng
- **Khóa học:** Deploying Claude Enterprise with Confidence: The five decisions that shape your rollout · **Chương 6:** Visibility
- **Link bài học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence/488170
- **Bản tiếng Anh nguyên gốc:** [`02-adoption-signals.en.md`](./02-adoption-signals.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 7 minutes*

**VI:** *Thời lượng ước tính: 7 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau bài học này, bạn sẽ có thể:

> **EN:**
> - Read and interpret adoption signals your dashboard shows, and determine what each can and can’t tell you

**VI:** - Đọc và diễn giải các tín hiệu mức độ áp dụng trên bảng điều khiển (dashboard), đồng thời xác định mỗi tín hiệu có thể và không thể cho bạn biết điều gì

> **EN:**
> - Interpret each signal by asking how many members use Claude and how much they rely on it

**VI:** - Diễn giải từng tín hiệu bằng cách đặt câu hỏi: có bao nhiêu thành viên sử dụng Claude và họ phụ thuộc vào nó ở mức độ nào

> **EN:**
> - Set the pace goal you’ll measure your rollout against

**VI:** - Đặt mục tiêu tốc độ (pace goal) làm thước đo cho quá trình triển khai của bạn

> **EN:**
> This is still the fifth of the five decisions, Visibility. You’ve set up the record of what happened. This lesson covers the other question visibility can help to answer: Is the rollout meeting its objective? Your analytics (the dashboard, Analytics chat, and the Analytics API covered in Lesson 10) report what members actually do with Claude, and you read those numbers against your rollout objective to see whether adoption is spreading or stalling in a few groups.

**VI:** Đây vẫn là quyết định thứ năm trong năm quyết định: Khả năng quan sát (Visibility). Bạn đã thiết lập phần ghi nhận những gì đã xảy ra. Bài học này đề cập đến câu hỏi còn lại mà khả năng quan sát giúp trả lời: Quá trình triển khai có đang đạt được mục tiêu đề ra hay không? Dữ liệu phân tích của bạn (dashboard, Analytics chat và Analytics API được đề cập ở Bài 10) phản ánh những gì thành viên thực sự làm với Claude, và bạn đối chiếu các con số đó với mục tiêu triển khai để xem việc áp dụng đang lan tỏa hay bị chững lại ở một vài nhóm.

> **EN:**
> Breadth and depth measure adoption: whether Claude usage is taking hold and how much members rely on it. They are leading indicators you act on that tell you Claude is being used, not what that use produced. To see what the usage is delivering, pair these signals with the outcomes of the work itself. A high count can be one enthusiastic team, and a low one can be a team that was never properly enabled. Read these as diagnostics rather than proofs — a low number tells you where to look, not what you’ll find.

**VI:** Chiều rộng (breadth) và chiều sâu (depth) dùng để đo lường mức độ áp dụng: liệu việc sử dụng Claude có đang bén rễ hay không và các thành viên phụ thuộc vào nó nhiều đến mức nào. Đây là các chỉ báo sớm để bạn hành động, cho biết Claude đang được sử dụng chứ không cho biết việc sử dụng đó đã tạo ra kết quả gì. Để thấy được giá trị mà việc sử dụng mang lại, hãy kết hợp các tín hiệu này với kết quả đầu ra của chính công việc đó. Một con số cao có thể chỉ đến từ một nhóm đầy nhiệt huyết, còn một con số thấp có thể là do một nhóm chưa từng được hướng dẫn kích hoạt đúng cách. Hãy xem các chỉ số này như công cụ chẩn đoán thay vì bằng chứng kết luận — một con số thấp chỉ cho bạn biết nên tìm kiếm ở đâu, chứ không cho biết bạn sẽ tìm thấy nguyên nhân gì.

## The common signals, and how to read them
## Các tín hiệu phổ biến và cách đọc hiểu

> **EN:**
> The dashboard shows more numbers than any one lesson could list, so this lesson focuses on the signals you’ll meet most often and ways to consider interpreting them. Each signal here is one of two kinds: breadth or depth. When a number is low, ask which kind it is, then look where that kind of problem lives.

**VI:** Dashboard hiển thị nhiều số liệu hơn mức một bài học có thể liệt kê, vì vậy bài này tập trung vào những tín hiệu bạn sẽ gặp thường xuyên nhất cùng các hướng tiếp cận để diễn giải chúng. Mỗi tín hiệu ở đây thuộc một trong hai loại: chiều rộng hoặc chiều sâu. Khi một chỉ số ở mức thấp, hãy xác định xem nó thuộc loại nào, sau đó tìm kiếm ở đúng nơi mà loại vấn đề đó thường phát sinh.

> **EN:**
> | Signal | What it tells you | When it’s low, look at |
> | --- | --- | --- |
> | Active members, by group (breadth) | Whether adoption is spread across your groups or concentrated in one | Access and awareness: does that group have Claude, and has it been properly enabled? |
> | Members returning week over week (breadth) | Whether members come back or try Claude once and stop | Onboarding and expectations: what did the first session promise? |
> | Chats per active member (depth) | How much each active member relies on Claude | Fit: do this group’s surfaces and connectors match their workflows? |
> | Skills and/or projects in use (depth) | Whether work is compounding into workflows others reuse | Your governance posture: is it letting transformative work spread? |
> | Connector use (depth) | Which of your tools matter and how much Claude acts inside them | Your connector scope from Lesson 7: does it allow connectors to create value in members’ workflows? |

**VI:** | Tín hiệu | Ý nghĩa cho bạn biết | Khi chỉ số thấp, hãy kiểm tra |
| --- | --- | --- |
| Thành viên hoạt động theo nhóm (chiều rộng) | Liệu việc áp dụng đang lan tỏa khắp các nhóm hay chỉ tập trung ở một nhóm | Quyền truy cập và mức độ nhận biết: nhóm đó đã có quyền dùng Claude chưa và đã được hướng dẫn triển khai đúng cách chưa? |
| Thành viên quay lại theo từng tuần (chiều rộng) | Liệu thành viên có quay lại hay chỉ dùng thử Claude một lần rồi thôi | Quá trình làm quen (onboarding) và kỳ vọng: phiên sử dụng đầu tiên đã hứa hẹn điều gì? |
| Số lượt chat trên mỗi thành viên hoạt động (chiều sâu) | Mức độ phụ thuộc vào Claude của từng thành viên đang hoạt động | Mức độ phù hợp: các bề mặt làm việc (surfaces) và Connectors của nhóm này có khớp với quy trình làm việc của họ không? |
| Số lượng Skills và/hoặc Projects đang được sử dụng (chiều sâu) | Liệu công việc có đang tích lũy thành các quy trình để người khác tái sử dụng hay không | Định hướng quản trị của bạn: liệu nó có đang cho phép các cách làm đột phá được lan tỏa không? |
| Mức độ sử dụng Connector (chiều sâu) | Những công cụ nào của bạn thực sự quan trọng và Claude đang thao tác bên trong chúng nhiều đến mức nào | Phạm vi Connector từ Bài 7: liệu phạm vi đó có cho phép Connectors tạo ra giá trị trong quy trình làm việc của thành viên không? |

> **EN:**
> For the group-by-group view this lesson relies on, use the group breakdowns from Lesson 10 (the Analytics API by group, or the spend CSV joined to your group mapping). If some members have the unified Claude experience, their chat and Cowork usage is reported under `Chat and Cowork unified`, so [include it](https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization) before you read a group’s depth as low. None of these numbers are a target to manage; they’re diagnostics. The month you turn a diagnostic into a quota, members optimize for the number instead of the work.

**VI:** Để có góc nhìn theo từng nhóm mà bài học này sử dụng, hãy dùng các phân tích chi tiết theo nhóm từ Bài 10 (Analytics API theo nhóm, hoặc tệp CSV chi phí được ghép nối với bảng ánh xạ nhóm của bạn). Nếu một số thành viên đang dùng trải nghiệm Claude hợp nhất, mức sử dụng chat và Cowork của họ sẽ được báo cáo dưới mục `Chat and Cowork unified`, vì vậy hãy [tính cả mục này vào](https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization) trước khi kết luận chiều sâu của một nhóm là thấp. Không có con số nào trong số này là chỉ tiêu để quản lý ép buộc; chúng chỉ là công cụ chẩn đoán. Ngay trong tháng bạn biến một chỉ số chẩn đoán thành hạn mức (quota), các thành viên sẽ tối ưu hóa cho con số đó thay vì cho công việc thực chất.

> **EN:**
> The interactive widget below is a way to think a number through: it hands you a dashboard shape and traces it to every cause that could produce it — usually more than one — to see what it can tell you, and what it can’t.

**VI:** Tiện ích tương tác bên dưới là một cách giúp bạn suy luận thấu đáo về một con số: nó đưa ra cho bạn một dạng biểu đồ trên dashboard và lần ngược về mọi nguyên nhân có thể tạo ra dạng biểu đồ đó — thường là nhiều hơn một nguyên nhân — để thấy nó có thể cho bạn biết điều gì và không thể cho bạn biết điều gì.

> **EN:**
> **Pick a shape** a dashboard hands you — each is a breadth or a depth signal. The map draws it to every cause that could produce it — usually more than one.

**VI:** **Chọn một dạng biểu đồ** mà dashboard hiển thị cho bạn — mỗi dạng là một tín hiệu chiều rộng hoặc chiều sâu. Bản đồ sẽ nối nó tới mọi nguyên nhân có thể tạo ra nó — thường là nhiều hơn một nguyên nhân.

> **EN:**
> The shape on the dashboard Pick one

**VI:** Dạng biểu đồ trên dashboard Chọn một mục

> **EN:**
> Flat and low from day one Breadth Spike, then decay Breadth High total, one team carrying it Breadth Many first sessions, few second Breadth Heavy use, but only in a few members Depth Steady climb everywhere Breadth + depth

**VI:** Đi ngang và ở mức thấp ngay từ ngày đầu Chiều rộng Tăng vọt rồi suy giảm Chiều rộng Tổng số cao nhưng chỉ một nhóm gánh phần lớn Chiều rộng Nhiều phiên đầu tiên, ít phiên thứ hai Chiều rộng Sử dụng chuyên sâu, nhưng chỉ ở một vài thành viên Chiều sâu Tăng đều đặn ở mọi nơi Chiều rộng + chiều sâu

> **EN:**
> - Access

**VI:** - Quyền truy cập

> **EN:**
> they can’t reach it

**VI:** họ không thể truy cập được

> **EN:**
> - Awareness

**VI:** - Mức độ nhận biết

> **EN:**
> they were never told, or never enabled

**VI:** họ chưa từng được thông báo hoặc chưa được hướng dẫn kích hoạt

> **EN:**
> - Fit

**VI:** - Mức độ phù hợp

> **EN:**
> the surfaces and connectors don’t match their work

**VI:** các bề mặt làm việc và Connectors không khớp với công việc của họ

> **EN:**
> - Trust

**VI:** - Niềm tin

> **EN:**
> unsure it works, or unsure it’s allowed

**VI:** không chắc công cụ có hiệu quả không, hoặc không chắc có được phép dùng không

> **EN:**
> - Healthy

**VI:** - Tín hiệu lành mạnh

> **EN:**
> nothing to chase

**VI:** không có vấn đề gì cần xử lý

> **EN:**
> Illustrative, not comprehensive: shapes and causes are examples; yours depend on your own analyses and norms.

**VI:** Mang tính minh họa, không bao hàm toàn bộ: các dạng biểu đồ và nguyên nhân chỉ là ví dụ; trường hợp của bạn phụ thuộc vào các phân tích và tiêu chuẩn riêng của tổ chức.

## Pluto’s adoption read
## Cách Pluto đọc tín hiệu mức độ áp dụng

> **EN:**
> Pluto’s pace goal: every unit returning weekly by quarter’s end, read monthly on active members by group. Four weeks in, Pluto’s dashboard shows most groups active and climbing, but Ops flat at about ten percent of its members active. Flat Ops is a breadth signal, so Pluto looks at access and awareness rather than assuming the rollout failed, and asks the Ops lead. The cause is simple: most of Ops is field staff who haven’t had their team enablement session yet because of competing priorities. They either don’t know Claude exists or haven’t been trained to use it. The fix is usually enablement, not a settings change: a replay of the company workshop or a targeted session. Same count, and the interpretation would have been the opposite for a team that once had access and stopped coming back.

**VI:** Mục tiêu tốc độ của Pluto: mọi đơn vị đều quay lại sử dụng hằng tuần vào cuối quý, được theo dõi hằng tháng qua chỉ số thành viên hoạt động theo nhóm. Sau bốn tuần, dashboard của Pluto cho thấy hầu hết các nhóm đều hoạt động và đang tăng trưởng, nhưng nhóm Vận hành (Ops) lại đi ngang ở mức khoảng mười phần trăm thành viên hoạt động. Việc nhóm Ops đi ngang là một tín hiệu chiều rộng, vì vậy Pluto xem xét quyền truy cập và mức độ nhận biết thay vì vội kết luận quá trình triển khai đã thất bại, và trao đổi trực tiếp với trưởng nhóm Ops. Nguyên nhân hóa ra rất đơn giản: phần lớn nhân sự Ops là nhân viên hiện trường chưa được tham gia buổi hướng dẫn kích hoạt dành riêng cho nhóm do vướng các ưu tiên công việc khác. Họ hoặc không biết đến sự tồn tại của Claude, hoặc chưa được đào tạo cách sử dụng. Cách khắc phục thường nằm ở việc đào tạo kích hoạt (enablement), chứ không phải thay đổi cài đặt: tổ chức xem lại bản ghi hội thảo toàn công ty hoặc mở một buổi hướng dẫn riêng theo nhóm. Với cùng một con số đó, cách diễn giải sẽ hoàn toàn trái ngược nếu đây là một nhóm từng có quyền truy cập nhưng sau đó ngừng quay lại.

## Set up resources
## Tài nguyên thiết lập

> **EN:**
> The signals in this lesson live in three distinct locations; these articles cover reading each.

**VI:** Các tín hiệu trong bài học này nằm ở ba vị trí tách biệt; các bài viết dưới đây hướng dẫn cách đọc từng nguồn.

> **EN:**
> - **[View usage analytics for Team and Enterprise plans](https://support.claude.com/en/articles/12883420-view-usage-analytics-for-team-and-enterprise-plans)**: the adoption and usage read the admin dashboard gives you.

**VI:** - **[View usage analytics for Team and Enterprise plans](https://support.claude.com/en/articles/12883420-view-usage-analytics-for-team-and-enterprise-plans)**: cách đọc chỉ số áp dụng và sử dụng mà dashboard quản trị cung cấp cho bạn.

> **EN:**
> - **[Analytics APIs (Claude Platform Docs)](https://platform.claude.com/docs/en/manage-claude/analytics-api)**: pulling the same signals into your own reporting.

**VI:** - **[Analytics APIs (Claude Platform Docs)](https://platform.claude.com/docs/en/manage-claude/analytics-api)**: kéo chính các tín hiệu đó vào hệ thống báo cáo riêng của bạn.

> **EN:**
> - **[Claude Enterprise consumption guide](https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide)**: Analytics chat, and how to read the numbers behind the signals.

**VI:** - **[Claude Enterprise consumption guide](https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide)**: tính năng Analytics chat và cách đọc các con số đằng sau từng tín hiệu.

## Lesson activity
## Hoạt động bài học

> **EN:**
> In Lesson 1 you wrote your rollout objective, which included what success looks like and any constraints. You may not be able to measure adoption yet if your members haven’t been given access to Claude, but this is the moment to decide *what* you’ll measure.

**VI:** Ở Bài 1, bạn đã viết mục tiêu triển khai của mình, bao gồm hình dung về thành công và các ràng buộc đi kèm. Có thể bạn chưa đo lường được mức độ áp dụng ngay lúc này nếu các thành viên chưa được cấp quyền truy cập Claude, nhưng đây là thời điểm để quyết định *những gì* bạn sẽ đo lường.

> **EN:**
> - Set the pace goal that will tell you, month by month, whether you’re on the way there: which groups should be active by when, and what breadth and depth would count as on track versus behind.

**VI:** - Đặt mục tiêu tốc độ giúp bạn biết qua từng tháng liệu mình có đang đi đúng hướng hay không: những nhóm nào cần hoạt động trước thời điểm nào, và mức chiều rộng cũng như chiều sâu ra sao sẽ được tính là đúng tiến độ so với bị chậm trễ.

> **EN:**
> - Make the pace goal concrete against a signal you’ll actually be able to read. “Every granted group returning weekly within eight weeks” is a pace; “good adoption soon” is a wish.

**VI:** - Cụ thể hóa mục tiêu tốc độ gắn với một tín hiệu bạn thực sự có thể đọc được. “Mọi nhóm đã được cấp quyền đều quay lại hằng tuần trong vòng tám tuần” là một mục tiêu tốc độ; “sớm đạt mức độ áp dụng tốt” chỉ là một mong ước.

> **EN:**
> - Choose one group you’d most expect to lag, and decide now what a flat number there would prompt you to do first.

**VI:** - Chọn một nhóm mà bạn dự đoán có khả năng chậm nhịp nhất, và quyết định ngay từ bây giờ xem một con số đi ngang ở nhóm đó sẽ thúc đẩy bạn thực hiện bước đầu tiên nào.

> **EN:**
> - Finalize these checkpoints with your stakeholders rather than alone, since unit leaders own what their teams can absorb, and treat this as the draft you bring them.

**VI:** - Chốt các cột mốc kiểm tra này cùng với các bên liên quan thay vì tự quyết một mình, vì lãnh đạo từng đơn vị mới nắm rõ mức độ tiếp nhận của đội ngũ họ, và hãy coi đây là bản nháp bạn mang ra thảo luận cùng họ.

> **EN:**
> - Once members are in and the dashboard has signal, come back and read it against this goal.

**VI:** - Khi các thành viên đã bắt đầu sử dụng và dashboard đã có tín hiệu, hãy quay lại và đối chiếu các số liệu đó với mục tiêu này.

> **EN:**
> → Record this in the work-along companion, section Lesson 12.

**VI:** → Ghi lại nội dung này vào tài liệu đồng hành (work-along companion), mục Bài 12.

## Downloads
## Tải xuống

> **EN:**
> - ### Work-along companion (Word)
>  The editable Word version of the rollout plan you fill in lesson by lesson.

**VI:** - ### Tài liệu đồng hành — Work-along companion (Word)
 Phiên bản Word có thể chỉnh sửa của kế hoạch triển khai mà bạn sẽ điền dần qua từng bài học.

> **EN:**
> [Download](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

**VI:** [Tải xuống](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

> **EN:**
> - ### Work-along companion (PDF)
>  The same rollout plan as a fillable PDF.

**VI:** - ### Tài liệu đồng hành — Work-along companion (PDF)
 Cùng bản kế hoạch triển khai đó ở định dạng PDF có thể điền trực tiếp.

> **EN:**
> [Download](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

**VI:** [Tải xuống](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

## What’s next
## Tiếp theo là gì

> **EN:**
> The next module, Your rollout, pulls your five decisions together on one map: your five answers in a single table beside Pluto’s, the way one decision cascades into the others, and the four settings worth confirming in one place before you go live.

**VI:** Học phần tiếp theo, Kế hoạch triển khai của bạn (Your rollout), tổng hợp cả năm quyết định của bạn trên cùng một bản đồ: năm câu trả lời của bạn đặt trong một bảng duy nhất bên cạnh ví dụ của Pluto, cách một quyết định kéo theo tác động dây chuyền lên các quyết định khác, và bốn thiết lập đáng kiểm tra lại tại một chỗ trước khi chính thức đưa vào vận hành.
