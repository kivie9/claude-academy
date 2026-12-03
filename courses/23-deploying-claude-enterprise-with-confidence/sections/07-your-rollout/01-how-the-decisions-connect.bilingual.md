# 7.1 — How the decisions connect
**Tiêu đề (VI):** Cách các quyết định liên kết với nhau
- **Khóa học:** Deploying Claude Enterprise with Confidence: The five decisions that shape your rollout · **Chương 7:** Your rollout
- **Link bài học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence/488172
- **Bản tiếng Anh nguyên gốc:** [`01-how-the-decisions-connect.en.md`](./01-how-the-decisions-connect.en.md)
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
> - Review how your five decisions relate to your rollout objective

**VI:** - Xem xét lại mối liên hệ giữa năm quyết định của bạn với mục tiêu triển khai (rollout objective)

> **EN:**
> - Predict how a change to one setting cascades across the other decisions

**VI:** - Dự đoán cách một thay đổi ở một thiết lập sẽ tạo hiệu ứng dây chuyền sang các quyết định khác

> **EN:**
> - Turn your completed companion into the rollout plan you walk your stakeholders through at kickoff

**VI:** - Biến tài liệu đồng hành đã hoàn thiện của bạn thành kế hoạch triển khai để trình bày với các bên liên quan tại buổi khởi động (kickoff)

> **EN:**
> By now you should be well on your way to having concrete decisions for your Claude Enterprise deployment: they’ll either be made, or packaged and sitting with their owners. This lesson allows you to look at your decisions next to Pluto’s, consider what changing any one of them would set off, and reflect on how a regulated function’s answers hold together.

**VI:** Đến lúc này, hẳn bạn đã có trong tay những quyết định cụ thể cho việc triển khai Claude Enterprise: chúng đã được chốt, hoặc đã được tổng hợp và gửi tới người phụ trách. Bài học này giúp bạn đặt các quyết định của mình cạnh phương án của Pluto, cân nhắc xem việc thay đổi bất kỳ quyết định nào sẽ kéo theo điều gì, và nhìn lại cách các lựa chọn cho một bộ phận chịu sự quản lý chặt chẽ (regulated function) gắn kết với nhau thành một thể thống nhất.

## Your five answers
## Năm câu trả lời của bạn

> **EN:**
> If you recall, Pluto’s objective from Lesson 1 was to have every business unit using Claude in its daily work by the end of the quarter, measured as weekly active usage in each unit, without a single security escalation from Payments & Trust. The column on the right (“Tie to the objective”) reads each of Pluto’s answers against this objective.

**VI:** Nếu bạn còn nhớ, mục tiêu của Pluto từ Bài học 1 là đưa mọi đơn vị kinh doanh vào sử dụng Claude trong công việc hằng ngày vào cuối quý — đo lường bằng số người dùng hoạt động hằng tuần ở từng đơn vị — mà không phát sinh bất kỳ sự cố leo thang bảo mật (security escalation) nào từ Payments & Trust. Cột bên phải (“Liên hệ với mục tiêu”) đối chiếu từng câu trả lời của Pluto với mục tiêu này.

> **EN:**
> Open your companion and review your entry for each decision as you go down the table. The table mirrors the companion’s decision record with Pluto’s answers filled in for comparison.

**VI:** Hãy mở tài liệu đồng hành của bạn và rà soát lại phần ghi chép cho từng quyết định khi đọc hết bảng dưới đây. Bảng này phản ánh đúng bản ghi quyết định trong tài liệu đồng hành, với các câu trả lời của Pluto được điền sẵn để bạn đối chiếu.

> **EN:**
> | Decision | Pluto’s answer | Tie to the objective |
> | --- | --- | --- |
> | 1 · Structure & Identity Lessons 4 and 5 | • One organization• Groups aligned with the org chart, plus a cross-unit Engineering group• A dedicated payments-eng group | One organization keeps all five units in one rollout and one usage pool; the payments-eng group isolates the regulated function’s settings without a second organization. |
> | 2 · Access Lessons 6 and 7 | • Claude chat and Claude Cowork for every group• Claude Code for Engineering and Platform first (payments-eng waited until visibility reporting was in place)• Connectors scoped per group, read-only for payments-eng | Chat and Cowork everywhere puts Claude in every unit’s daily work; holding Claude Code and write-access connectors back for payments-eng protects the no-escalation constraint without significantly impacting adoption. |
> | 3 · Governance Lesson 8 | • Open build, reviewed spread for most groups• Approve-first for Payments & Trust | Open building lets the four ordinary units spread what works; approve-first review keeps Payments & Trust’s customizations from becoming the escalation. |
> | 4 · Spend Lessons 9 and 10 | • Organization ceiling• Group caps sized to typical usage• Per-member overrides for the handful of Platform engineers running well above the group, after the first usage review• A mid-range default model• Monthly review of spend caps and requests | Spend caps sized to typical usage keep members working instead of paused, so adoption isn’t throttled; the monthly review moves the settings, not just the caps, when spend climbs. |
> | 5 · Visibility Lessons 11 and 12 | • Compliance API into the existing security review• Telemetry to the observability stack• Organization-wide retention set to the shorter window Payments & Trust requires• Adoption read group by group | The record is on before members are in, so a Payments & Trust question gets evidence instead of an escalation; group-by-group reads show whether every unit is on track by quarter’s end. |

**VI:** | Quyết định | Câu trả lời của Pluto | Liên hệ với mục tiêu |\n| --- | --- | --- |\n| 1 · Cấu trúc & Danh tính (Structure & Identity) Bài học 4 và 5 | • Một organization (tổ chức) duy nhất• Các nhóm (group) bám sát sơ đồ tổ chức, cộng thêm một nhóm Engineering liên đơn vị• Một nhóm `payments-eng` tách riêng | Một organization duy nhất giúp giữ cả năm đơn vị trong cùng một đợt triển khai và dùng chung một hạn mức sử dụng; nhóm `payments-eng` giúp cô lập thiết lập của bộ phận chịu quy định chặt chẽ mà không cần tạo thêm organization thứ hai. |\n| 2 · Quyền truy cập (Access) Bài học 6 và 7 | • Claude chat và Claude Cowork cho mọi nhóm• Triển khai Claude Code cho Engineering và Platform trước (`payments-eng` chờ đến khi có báo cáo giám sát)• Connectors phân quyền theo từng nhóm, chỉ cho phép đọc (read-only) đối với `payments-eng` | Việc mở Claude chat và Claude Cowork ở mọi nơi giúp đưa Claude vào công việc hằng ngày của từng đơn vị; tạm giữ Claude Code và các connector có quyền ghi đối với `payments-eng` giúp bảo vệ yêu cầu không để xảy ra sự cố leo thang bảo mật mà không ảnh hưởng đáng kể đến tỷ lệ tiếp nhận. |\n| 3 · Quản trị (Governance) Bài học 8 | • Tự do xây dựng, chia sẻ có xét duyệt cho đa số các nhóm• Phê duyệt trước (approve-first) cho Payments & Trust | Cho phép tự do xây dựng giúp bốn đơn vị thông thường lan tỏa những giải pháp hiệu quả; quy trình phê duyệt trước ngăn các tùy chỉnh của Payments & Trust trở thành nguồn gây sự cố leo thang bảo mật. |\n| 4 · Chi phí (Spend) Bài học 9 và 10 | • Giới hạn trần toàn organization• Hạn mức theo nhóm được định cỡ theo mức sử dụng thông thường• Ngoại lệ theo từng thành viên cho một số kỹ sư Platform có mức dùng cao hơn hẳn nhóm, áp dụng sau lần rà soát mức sử dụng đầu tiên• Một model mặc định ở tầm trung• Rà soát hằng tháng đối với hạn mức chi tiêu và các yêu cầu tăng hạn mức | Hạn mức chi tiêu định cỡ theo mức dùng thông thường giúp thành viên tiếp tục làm việc mà không bị ngắt quãng, nhờ đó việc tiếp nhận không bị bóp nghẹt; việc rà soát hằng tháng giúp điều chỉnh các thiết lập chứ không chỉ tăng hạn mức khi chi phí leo thang. |\n| 5 · Khả năng giám sát (Visibility) Bài học 11 và 12 | • Đưa Compliance API vào quy trình rà soát bảo mật hiện có• Gửi telemetry tới hệ thống observability (giám sát hệ thống)• Thiết lập thời gian lưu trữ (retention) toàn organization theo khung thời gian ngắn hơn mà Payments & Trust yêu cầu• Theo dõi mức độ tiếp nhận theo từng nhóm | Hệ thống ghi nhận được bật trước khi thành viên tham gia, nhờ vậy khi Payments & Trust có câu hỏi sẽ có ngay bằng chứng đối chiếu thay vì biến thành sự cố leo thang; việc theo dõi theo từng nhóm cho thấy mọi đơn vị có đang đi đúng tiến độ vào cuối quý hay không. |

> **EN:**
> Where your answer differs from Pluto’s, that’s your organization’s unique characteristics showing through: trace the difference back to the rollout objective you wrote in Lesson 1. If you find it challenging to explain the decision, it’s worth a second look before you share with your stakeholders.

**VI:** Ở những điểm câu trả lời của bạn khác với Pluto, đó chính là nơi đặc thù của tổ chức bạn thể hiện rõ: hãy đối chiếu sự khác biệt đó ngược lại với mục tiêu triển khai bạn đã viết ở Bài học 1. Nếu bạn thấy khó giải thích cho một quyết định nào đó, bạn nên xem xét lại trước khi chia sẻ với các bên liên quan.

## Predict a cascade
## Dự đoán hiệu ứng dây chuyền

> **EN:**
> Structure comes first, the other decisions attach their settings to the groups it defines, and Visibility reads across all of it. Now that you know what each setting is, the map has a second use: predicting what changes below a setting when you change it.

**VI:** Cấu trúc đi trước, các quyết định khác gắn thiết lập của chúng vào các nhóm do cấu trúc định nghĩa, còn Khả năng giám sát thì đọc dữ liệu xuyên suốt toàn bộ hệ thống. Giờ đây khi bạn đã hiểu từng thiết lập, bản đồ quyết định còn có công dụng thứ hai: dự đoán những gì ở tầng dưới sẽ thay đổi khi bạn chỉnh sửa một thiết lập.

> **EN:**
> Add a group at Pluto, for instance, and it needs a surface grant (Lesson 6), a connector scope (Lesson 7), a cap (Lesson 9), and a dashboard filter (Lesson 12) before anyone in it goes live.

**VI:** Chẳng hạn tại Pluto, nếu thêm một nhóm mới, nhóm đó cần được cấp quyền giao diện (surface grant - Bài học 6), phạm vi connector (Bài học 7), hạn mức chi tiêu (Bài học 9) và bộ lọc trên dashboard (Bài học 12) trước khi bất kỳ ai trong nhóm bắt đầu sử dụng chính thức.

> **EN:**
> The interactive widget below runs one change through the decision map and shows what changes downstream, from where it starts to what it reaches.

**VI:** Tiện ích tương tác bên dưới chạy một thay đổi qua bản đồ quyết định và hiển thị những gì thay đổi ở tuyến sau, từ điểm khởi phát đến những phần bị tác động.

> **EN:**
> **Pick a change**, one per decision. The map marks where it starts and each decision it ripples to.

**VI:** **Chọn một thay đổi**, mỗi quyết định một lựa chọn. Bản đồ sẽ đánh dấu điểm khởi phát và từng quyết định chịu tác động lan tỏa.

> **EN:**
> ** 1 Move a member from B2B into payments-eng 2 Add a connector with write tools for B2B 3 Loosen the posture: reviewed to fully open 4 Lower the Engineering group’s cap 5 Turn the Compliance API on

**VI:** ** 1 Chuyển một thành viên từ B2B sang payments-eng 2 Thêm một connector có công cụ ghi cho B2B 3 Nới lỏng cơ chế quản trị: từ được duyệt sang mở hoàn toàn 4 Hạ hạn mức của nhóm Engineering 5 Bật Compliance API

> **EN:**
> 1 Structure & Identity

**VI:** 1 Cấu trúc & Danh tính

> **EN:**
> Groups and who sits in them

**VI:** Các nhóm và thành viên trong từng nhóm

> **EN:**
> Starts here Their group changes, and their role changes with it.

**VI:** Bắt đầu tại đây Nhóm của họ thay đổi, và vai trò của họ cũng thay đổi theo.

> **EN:**
> 2 Access

**VI:** 2 Quyền truy cập

> **EN:**
> Surfaces and connectors

**VI:** Các giao diện và connectors

> **EN:**
> Ripples here Their surfaces and connectors switch to payments-eng’s: read-only connectors, Claude Code held back.

**VI:** Lan tỏa tới đây Các giao diện và connectors của họ chuyển sang cấu hình của payments-eng: connectors chỉ đọc, tạm giữ Claude Code.

> **EN:**
> 3 Governance

**VI:** 3 Quản trị

> **EN:**
> Customization posture

**VI:** Cơ chế tùy chỉnh

> **EN:**
> Ripples here They now build under payments-eng’s approve-first posture.

**VI:** Lan tỏa tới đây Giờ đây họ xây dựng dưới cơ chế phê duyệt trước của payments-eng.

> **EN:**
> 4 Spend

**VI:** 4 Chi phí

> **EN:**
> Caps and overrides

**VI:** Hạn mức và ngoại lệ

> **EN:**
> Ripples here They inherit payments-eng’s per-member cap, not B2B’s.

**VI:** Lan tỏa tới đây Họ kế thừa hạn mức theo từng thành viên của payments-eng, thay vì của B2B.

> **EN:**
> 5 Visibility

**VI:** 5 Khả năng giám sát

> **EN:**
> Reporting, audit, retention

**VI:** Báo cáo, kiểm toán (audit), lưu trữ

> **EN:**
> Ripples here Audit records the move and each setting that shifted with it.

**VI:** Lan tỏa tới đây Nhật ký kiểm toán ghi lại việc chuyển nhóm và từng thiết lập đã thay đổi theo.

> **EN:**
> Reaches 5** of 5 starts ripples to The widest footprint: a root change carries every setting attached to the group.

**VI:** Ảnh hưởng 5** trên 5 bắt đầu lan tỏa tới Phạm vi tác động rộng nhất: một thay đổi ở gốc kéo theo mọi thiết lập gắn với nhóm đó.

## Regulated functions: one posture, not five exceptions
## Các bộ phận chịu quản lý chặt chẽ: một chính sách thống nhất, không phải năm ngoại lệ rời rạc

> **EN:**
> If you have a regulated function, this section is the check that its five answers form one posture rather than five separate exceptions; Pluto’s Payments & Trust is the worked example.

**VI:** Nếu tổ chức bạn có một bộ phận chịu sự quản lý chặt chẽ, phần này là bước kiểm tra xem năm câu trả lời của bộ phận đó có hợp thành một chính sách thống nhất thay vì năm ngoại lệ tách rời hay không; Payments & Trust của Pluto chính là ví dụ minh họa cụ thể.

> **EN:**
> - **Structure**: its members sit in their own group, so the union rule gives them nothing broader than their own group’s role (Lesson 5).

**VI:** - **Cấu trúc**: các thành viên thuộc bộ phận này nằm trong nhóm riêng của họ, nhờ đó quy tắc hợp nhất (union rule) không cấp cho họ quyền nào rộng hơn vai trò của chính nhóm họ (Bài học 5).

> **EN:**
> - **Access**: the same surfaces as their neighbors, with Claude Code held until visibility reporting is in place (Lesson 6), and connectors read-only (Lesson 7).

**VI:** - **Quyền truy cập**: có cùng các giao diện như các nhóm lân cận, nhưng tạm giữ Claude Code cho đến khi hệ thống báo cáo giám sát đi vào hoạt động (Bài học 6), và các connector chỉ có quyền đọc (Bài học 7).

> **EN:**
> - **Governance**: approve-first, while the rest of Pluto builds freely and shares within the group, with a reviewer for anything beyond it (Lesson 8).

**VI:** - **Quản trị**: phê duyệt trước, trong khi phần còn lại của Pluto được tự do xây dựng và chia sẻ nội bộ nhóm, chỉ cần người xét duyệt cho những gì chia sẻ ra ngoài nhóm (Bài học 8).

> **EN:**
> - **Spend**: a group cap sized like any other group’s, with every increase request getting a look before it’s approved (Lesson 9).

**VI:** - **Chi phí**: hạn mức nhóm được định cỡ như mọi nhóm khác, nhưng mọi yêu cầu tăng hạn mức đều được rà soát trước khi phê duyệt (Bài học 9).

> **EN:**
> - **Visibility**: they are the reason Pluto’s organization-wide retention window is the shorter one, with the Compliance API on and a named reader in the security review (Lesson 11).

**VI:** - **Khả năng giám sát**: chính bộ phận này là lý do khung thời gian lưu trữ toàn organization của Pluto được đặt ở mức ngắn hơn, với Compliance API được bật và có người phụ trách đọc dữ liệu được chỉ định rõ trong quy trình rà soát bảo mật (Bài học 11).

> **EN:**
> Re-read those entries in your companion as a set. One group handled through the ordinary system, with no special machinery: that is why it holds. If your whole organization is regulated, that set is your baseline.

**VI:** Hãy đọc lại những mục đó trong tài liệu đồng hành của bạn như một bộ hoàn chỉnh. Một nhóm được vận hành xuyên suốt bằng hệ thống thông thường, không cần cơ chế đặc biệt nào: đó là lý do bộ thiết lập này đứng vững. Nếu toàn bộ tổ chức của bạn đều chịu quản lý chặt chẽ, bộ thiết lập đó chính là mức chuẩn (baseline) của bạn.

## Set up resources
## Tài nguyên thiết lập

> **EN:**
> When a decision needs a second look before the kickoff, the article behind every setting in this course lives in one of these two collections.

**VI:** Khi một quyết định cần được rà soát lại trước buổi khởi động, bài viết hướng dẫn phía sau từng thiết lập trong khóa học này đều nằm trong một trong hai bộ tài liệu sau.

> **EN:**
> - **[Team and Enterprise plans](https://support.claude.com/en/collections/9387370-team-and-enterprise-plans)**: the full set of Team and Enterprise admin articles, for re-reading any one decision.

**VI:** - **[Các gói Team và Enterprise](https://support.claude.com/en/collections/9387370-team-and-enterprise-plans)**: trọn bộ bài viết quản trị cho gói Team và Enterprise, để bạn đọc lại chi tiết về từng quyết định.

> **EN:**
> - **[Admin management](https://support.claude.com/en/collections/9811449-admin-management)**: the how-to articles behind the settings you now revisit.

**VI:** - **[Quản lý dành cho quản trị viên](https://support.claude.com/en/collections/9811449-admin-management)**: các bài viết hướng dẫn thực hiện phía sau những thiết lập bạn vừa rà soát.

## Lesson activity
## Hoạt động trong bài học

> **EN:**
> Three more steps turn your companion into the rollout plan you bring to your stakeholder kickoff.

**VI:** Ba bước nữa sẽ biến tài liệu đồng hành của bạn thành kế hoạch triển khai để mang tới buổi khởi động cùng các bên liên quan.

> **EN:**
> - **Review the hard-to-undo settings:** confirm each of the four (domain claiming, how many organizations, the group mapping, retention) on your companion’s Lesson 13 checklist is either decided, or on an owner’s desk with a decide-by date.

**VI:** - **Rà soát các thiết lập khó hoàn tác:** xác nhận từng mục trong bốn thiết lập (xác nhận quyền sở hữu tên miền, số lượng organization, ánh xạ nhóm, thời gian lưu trữ) trên danh sách kiểm tra Bài học 13 của tài liệu đồng hành đã được quyết định xong, hoặc đang nằm trên bàn người phụ trách kèm thời hạn chốt.

> **EN:**
> - **Close any open items:** for each decision still open, write what is blocking it, what it takes to unblock, and a decide-by date. An owner’s name alone is not a plan; an open item with none of these is where a rollout stalls.

**VI:** - **Đóng các đầu mục còn bỏ ngỏ:** với mỗi quyết định vẫn đang mở, hãy ghi rõ điều gì đang cản trở, cần làm gì để tháo gỡ và thời hạn chốt quyết định. Chỉ có tên người phụ trách thôi chưa phải là kế hoạch; một đầu mục bỏ ngỏ thiếu những thông tin này chính là nơi quá trình triển khai bị chững lại.

> **EN:**
> - **Sequence the plan:** the companion lists the order (structure, then access, governance, spend, visibility on, then go-live by group); put an owner and a start date on each step.

**VI:** - **Sắp xếp trình tự kế hoạch:** tài liệu đồng hành đã liệt kê thứ tự thực hiện (cấu trúc, rồi đến quyền truy cập, quản trị, chi phí, bật khả năng giám sát, rồi mới đưa từng nhóm vào vận hành chính thức); hãy gán người phụ trách và ngày bắt đầu cho từng bước.

> **EN:**
> → Record this in the work-along companion, section Lesson 13.

**VI:** → Ghi lại nội dung này vào tài liệu đồng hành thực hành, mục Bài học 13.

## Downloads
## Tải xuống

> **EN:**
> - ### Work-along companion (Word)
>  The editable Word version of the rollout plan you fill in lesson by lesson.

**VI:** - ### Tài liệu đồng hành (Word)\n Phiên bản Word có thể chỉnh sửa của kế hoạch triển khai để bạn điền qua từng bài học.

> **EN:**
> [Download](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

**VI:** [Tải xuống](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

> **EN:**
> - ### Work-along companion (PDF)
>  The same rollout plan as a fillable PDF.

**VI:** - ### Tài liệu đồng hành (PDF)\n Cùng bản kế hoạch triển khai đó ở định dạng PDF có thể điền trực tiếp.

> **EN:**
> [Download](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

**VI:** [Tải xuống](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

## What’s next
## Tiếp theo là gì

> **EN:**
> The final lesson covers what happens when a new surface arrives: which of your answers carry over as they are, and which decisions you’ll run again.

**VI:** Bài học cuối cùng sẽ đề cập đến những gì diễn ra khi một giao diện mới xuất hiện: câu trả lời nào của bạn được giữ nguyên như cũ, và quyết định nào bạn sẽ cần rà soát lại từ đầu.
