# 5.1 — Spend caps
**Tiêu đề (VI):** Hạn mức chi tiêu
- **Khóa học:** Deploying Claude Enterprise with Confidence: The five decisions that shape your rollout · **Chương 5:** Spend
- **Link bài học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence/488166
- **Bản tiếng Anh nguyên gốc:** [`01-spend-caps.en.md`](./01-spend-caps.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 9 minutes*

**VI:** *Thời gian ước tính: 9 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau bài học này, bạn sẽ có thể:

> **EN:**
> - Describe the three spend cap levels and predict which one applies to a given member

**VI:** - Mô tả được ba cấp độ hạn mức chi tiêu (spend cap) và dự đoán được hạn mức nào sẽ áp dụng cho một thành viên cụ thể

> **EN:**
> - Explain what a member experiences at a cap and who can approve their request for more

**VI:** - Giải thích được điều gì xảy ra với thành viên khi chạm hạn mức và ai có quyền phê duyệt yêu cầu tăng thêm hạn mức của họ

> **EN:**
> - Decide where caps sit for your organization and who owns the escalation

**VI:** - Quyết định được mức đặt các hạn mức cho tổ chức của bạn và ai là người phụ trách xử lý yêu cầu chuyển cấp (escalation)

> **EN:**
> This is the fourth of the five decisions, Spend. You’ve set the rules for what members build. This lesson covers spend caps: the three levels they sit at, what happens when a member hits one, and who owns the escalation.

**VI:** Đây là quyết định thứ tư trong năm quyết định trọng tâm: Chi tiêu (Spend). Bạn đã thiết lập các quy tắc cho những gì thành viên có thể xây dựng. Bài học này sẽ đề cập đến hạn mức chi tiêu (spend cap): ba cấp độ của hạn mức, điều gì xảy ra khi thành viên chạm ngưỡng, và ai là người phụ trách xử lý các yêu cầu chuyển cấp (escalation).

## What caps are and where they sit
## Hạn mức chi tiêu là gì và nằm ở đâu

> **EN:**
> Spend caps come in three levels, from widest to narrowest:

**VI:** Hạn mức chi tiêu gồm ba cấp độ, từ phạm vi rộng nhất đến hẹp nhất:

> **EN:**
> - **The organization ceiling:** the total your organization can draw in a given month; no group cap or per-member override lets anyone draw beyond it.

**VI:** - **Mức trần toàn tổ chức (organization ceiling):** tổng mức chi tiêu mà tổ chức của bạn có thể sử dụng trong một tháng bất kỳ; không có hạn mức nhóm hay ngoại lệ cho từng thành viên (per-member override) nào cho phép chi tiêu vượt quá mức này.

> **EN:**
> - **Group caps: per-member limits that every member of a group inherits, sized to that group’s typical usage.**

**VI:** - **Hạn mức nhóm (group cap): giới hạn áp dụng cho từng thành viên mà mọi thành viên trong nhóm đều kế thừa, được định cỡ theo mức sử dụng thông thường của nhóm đó.**

> **EN:**
> - **Per-member overrides**: a specific member’s own limit, set individually, above or below their group’s number.

**VI:** - **Ngoại lệ cho từng thành viên (per-member override)**: giới hạn riêng của một thành viên cụ thể, được thiết lập riêng lẻ, có thể cao hơn hoặc thấp hơn mức của nhóm.

> **EN:**
> Under the group caps sits a seat default limit, set under Spending defaults — the number a member gets before setting any group cap or override. When a member belongs to two groups that both carry a cap, one organization-wide setting (Member limit from groups, under Spending defaults) decides which applies, and you choose whether the higher or the lower group cap wins. The seat default counts in that comparison too, so with “Higher group limit” a seat default above a group’s cap is the number that member gets. Set it deliberately, because unlike the permissions union rule from Lesson 5, where the broader grant always wins, here the decision is yours.

**VI:** Bên dưới các hạn mức nhóm là hạn mức mặc định cho mỗi tài khoản (seat default limit), được thiết lập trong mục Spending defaults — đây là mức thành viên nhận được trước khi có bất kỳ hạn mức nhóm hay ngoại lệ nào. Khi một thành viên thuộc về hai nhóm đều có hạn mức, một thiết lập chung cho toàn tổ chức (Member limit from groups, trong mục Spending defaults) sẽ quyết định mức nào được áp dụng, và bạn có thể chọn ưu tiên hạn mức nhóm cao hơn hay thấp hơn. Hạn mức mặc định của tài khoản cũng được tính vào phép so sánh này, vì vậy nếu chọn “Higher group limit” (hạn mức nhóm cao hơn), mức mặc định cao hơn hạn mức của nhóm sẽ trở thành giới hạn của thành viên đó. Hãy cân nhắc kỹ khi thiết lập giá trị này, vì không giống như quy tắc hợp nhất quyền (permissions union) ở Bài 5 — nơi quyền rộng hơn luôn được ưu tiên — ở đây quyết định nằm ở bạn.

## How caps work in practice
## Cách hạn mức hoạt động trong thực tế

> **EN:**
> When a member hits their cap, their usage is paused. A pause is not an outage, and no work is queued to run later. The member can’t use Claude beyond the cap until their limit resets with the new month, or until an approved request lifts it. The member also sees an in-app prompt to request more. The request lands on the Usage page in Organization settings, where Owners, Primary Owners, and anyone whose custom role has Billing set to “Can manage” can approve or deny it.

**VI:** Khi một thành viên chạm hạn mức, quyền sử dụng của họ sẽ bị tạm dừng. Trạng thái tạm dừng này không phải là sự cố gián đoạn dịch vụ, và cũng không có tác vụ nào được đưa vào hàng đợi để chạy sau. Thành viên đó không thể tiếp tục dùng Claude vượt quá hạn mức cho đến khi giới hạn được đặt lại vào tháng mới, hoặc cho đến khi yêu cầu nâng hạn mức được phê duyệt. Họ cũng sẽ thấy một thông báo ngay trong ứng dụng cho phép gửi yêu cầu xin thêm hạn mức. Yêu cầu này sẽ xuất hiện trên trang Usage trong Organization settings, nơi Owners, Primary Owners và bất kỳ ai có vai trò tùy chỉnh (custom role) với quyền Billing được đặt là “Can manage” đều có thể phê duyệt hoặc từ chối.

> **EN:**
> One thing to watch for at scale: the people who can approve requests often aren’t the people who own the budget, so in-product requests can sometimes wait days for a decision. If your budget owner is on a custom role, a role with Billing set to “Can manage” lets them decide directly; give that permission only to a role held by the people who should approve spend. Large organizations commonly route cap increase requests through their own ticketing instead — the Spend Limits API can list, approve, and deny requests as well as set limits.

**VI:** Một điểm cần lưu ý khi triển khai ở quy mô lớn: những người có quyền phê duyệt yêu cầu thường không phải là người nắm ngân sách, nên các yêu cầu gửi trực tiếp trong sản phẩm đôi khi phải chờ nhiều ngày mới có quyết định. Nếu người quản lý ngân sách đang dùng vai trò tùy chỉnh, một vai trò có quyền Billing đặt thành “Can manage” sẽ cho phép họ tự quyết định trực tiếp; hãy chỉ cấp quyền này cho vai trò của những người thực sự chịu trách nhiệm phê duyệt chi tiêu. Các tổ chức lớn thường điều hướng yêu cầu tăng hạn mức qua hệ thống ticketing nội bộ của họ — Spend Limits API hỗ trợ liệt kê, phê duyệt và từ chối yêu cầu cũng như thiết lập các giới hạn.

> **EN:**
> Rather than setting caps one member at a time, use the group cap as your scale mechanism: size it to the group’s typical usage and let membership do the assignment. A group cap is not a pooled budget the group shares, and it is not necessarily proportional to headcount — it answers “how much does one member of this group typically need?” Overrides are for specific exceptions, such as the analyst who runs a heavy monthly data analysis job with Claude Code. This gives the analyst what they need without raising the cap for the entire group that contains them.

**VI:** Thay vì đặt hạn mức cho từng người một, hãy sử dụng hạn mức nhóm làm cơ chế mở rộng quy mô: định cỡ hạn mức theo mức sử dụng thông thường của nhóm rồi để việc phân nhóm tự động gán giới hạn cho thành viên. Hạn mức nhóm không phải là một quỹ ngân sách dùng chung cho cả nhóm, và cũng không nhất thiết tỷ lệ thuận với số lượng nhân sự — nó trả lời cho câu hỏi: “một thành viên trong nhóm này thường cần bao nhiêu?”. Các ngoại lệ (override) chỉ dành cho những trường hợp cá biệt, chẳng hạn một chuyên viên phân tích cần chạy tác vụ phân tích dữ liệu nặng hàng tháng bằng Claude Code. Cách này đáp ứng đúng nhu cầu của chuyên viên đó mà không làm tăng hạn mức cho toàn bộ nhóm chứa họ.

> **EN:**
> Where per-member overrides multiply, the Spend Limits API, part of the Claude Enterprise Admin API (in public beta), sets them programmatically, so a platform team doesn’t have to set each one by hand. Group caps stay in your organization settings. If the list of overrides keeps growing, treat that as a signal that those members need a group of their own, not a longer exception list.

**VI:** Khi số lượng ngoại lệ theo từng thành viên tăng nhiều, Spend Limits API — một phần của Claude Enterprise Admin API (đang ở giai đoạn public beta) — cho phép thiết lập chúng bằng mã lệnh, giúp đội ngũ platform không phải chỉnh sửa thủ công từng người. Hạn mức nhóm vẫn được quản lý trong cài đặt tổ chức (organization settings). Nếu danh sách ngoại lệ cứ tiếp tục dài ra, hãy coi đó là tín hiệu cho thấy những thành viên ấy cần một nhóm riêng, chứ không phải một danh sách ngoại lệ dài hơn.

## Pluto’s caps
## Hạn mức tại Pluto

> **EN:**
> Pluto set an organization ceiling from the budget owner’s number and group caps sized to each unit’s typical member. After the first month’s usage review, the handful of Platform engineers whose Claude Code work ran well above the group’s typical usage got per-member overrides rather than a higher Platform cap. Raising the group cap would have lifted the ceiling for every engineer, including the ones already well within it, so the overrides target just the outliers who need the extra room. Payments & Trust reviews every request that touches its group.

**VI:** Pluto thiết lập mức trần toàn tổ chức dựa trên con số của người nắm ngân sách, cùng các hạn mức nhóm được định cỡ theo thành viên điển hình của từng bộ phận. Sau đợt rà soát mức sử dụng tháng đầu tiên, một số ít kỹ sư thuộc nhóm Platform có khối lượng công việc trên Claude Code vượt xa mức thông thường của nhóm đã được cấp ngoại lệ riêng thay vì tăng hạn mức chung của nhóm Platform. Việc nâng hạn mức nhóm sẽ làm tăng giới hạn cho mọi kỹ sư, kể cả những người đang sử dụng rất thoải mái trong ngưỡng cũ, vì vậy các ngoại lệ chỉ nhắm đúng vào những trường hợp đặc biệt thực sự cần thêm dư địa. Nhóm Payments & Trust sẽ trực tiếp xem xét mọi yêu cầu liên quan đến nhóm của mình.

> **EN:**
> The interactive widget below shows how a group cap and a per-member override combine for one member, and which cap your Member limit from groups setting applies when she belongs to two groups.

**VI:** Tiện ích tương tác dưới đây minh họa cách hạn mức nhóm và ngoại lệ cho từng thành viên kết hợp với nhau cho một thành viên, cũng như hạn mức nào sẽ được thiết lập Member limit from groups áp dụng khi cô ấy thuộc về hai nhóm.

> **EN:**
> The bar is one member’s spending limit; the two ticks are the group caps. **Pick a case** and watch the bar move against them.

**VI:** Thanh ngang biểu thị giới hạn chi tiêu của một thành viên; hai vạch đánh dấu là hạn mức của các nhóm. **Hãy chọn một trường hợp** và quan sát sự thay đổi của thanh giới hạn so với hai vạch đó.

> **EN:**
> No override — group cap appliesDevin · EngineeringOverride below the capSam · contractor, EngineeringOverride above the capPriya · PlatformIn two groups — your Member limit from groups setting decidesMaya · Engineering + Platform

**VI:** Không có ngoại lệ — áp dụng hạn mức nhómDevin · EngineeringNgoại lệ thấp hơn hạn mứcSam · nhân sự hợp đồng, EngineeringNgoại lệ cao hơn hạn mứcPriya · PlatformThuộc hai nhóm — thiết lập Member limit from groups quyết địnhMaya · Engineering + Platform

> **EN:**
> Engineering cap$400

**VI:** Hạn mức Engineering$400

> **EN:**
> Platform cap$600

**VI:** Hạn mức Platform$600

> **EN:**
> $400

**VI:** $400

> **EN:**
> No override, so his limit is the Engineering cap: $400.

**VI:** Không có ngoại lệ, nên giới hạn của anh ấy chính là hạn mức nhóm Engineering: $400.

> **EN:**
> member’s spending limitadded by an overrideremoved by an override

**VI:** giới hạn chi tiêu của thành viênđược cộng thêm bởi ngoại lệbị giảm bớt bởi ngoại lệ

> **EN:**
> Illustrative numbers, not a forecast. A group cap is a per-member limit each member inherits, never a shared budget.

**VI:** Các con số chỉ mang tính minh họa, không phải dự báo. Hạn mức nhóm là giới hạn riêng cho từng thành viên được kế thừa từ nhóm, tuyệt đối không phải ngân sách dùng chung.

## 1 · Your decision
## 1 · Quyết định của bạn

> **EN:**
> Where do caps sit for your organization (the ceiling, the group caps, any day-one overrides), and who owns the escalation when a member hits one?

**VI:** Các hạn mức cho tổ chức của bạn sẽ được đặt ở mức nào (mức trần toàn tổ chức, các hạn mức nhóm, và bất kỳ ngoại lệ nào ngay từ ngày đầu), và ai sẽ phụ trách xử lý chuyển cấp khi thành viên chạm hạn mức?

## 2 · The choices you can make
## 2 · Các lựa chọn dành cho bạn

> **EN:**
> This decision is a judgment call, not a toggle. You have to make the call on both how you set your caps and who owns the escalation once they’re set. Weigh the considerations under each together.

**VI:** Đây là một quyết định cần sự cân nhắc đánh giá, chứ không đơn thuần là một nút bật/tắt. Bạn phải tự đưa ra quyết định cho cả hai khía cạnh: cách thiết lập các hạn mức và ai là người phụ trách xử lý chuyển cấp sau khi hạn mức đã được đặt. Hãy cân nhắc đồng thời các yếu tố dưới đây cho từng phần.

> **EN:**
> You can lean on the [Claude Enterprise consumption guide](https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide)’s tier structure rather than inventing your own. It recommends defining consumption tiers by role type before rollout (light, standard, and power) so caps are assigned and adjusted consistently. Agentic work can consume more per session than a quick chat: Claude Code, Cowork, and a chat in the [unified Claude experience](https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization) that moves into a Cowork cloud session.

**VI:** Bạn có thể dựa vào cấu trúc phân tầng trong [hướng dẫn mức tiêu thụ trên Claude Enterprise](https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide) thay vì tự xây dựng từ đầu. Tài liệu này khuyến nghị xác định các bậc tiêu thụ theo loại vai trò trước khi triển khai (nhẹ, tiêu chuẩn và chuyên sâu — light, standard, power) để việc gán và điều chỉnh hạn mức diễn ra nhất quán. Các tác vụ mang tính agent (agentic) có thể tiêu thụ nhiều hơn trong mỗi phiên làm việc so với một cuộc trò chuyện nhanh: bao gồm Claude Code, Cowork, và một cuộc trò chuyện trong [trải nghiệm Claude hợp nhất](https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization) khi được chuyển sang phiên Cowork trên đám mây.

> **EN:**
> Put a number on each tier from your own usage history or your account team’s sizing guidance if you have one, record the date you set it, and treat it as the opening number you adjust against your own usage rather than a target. Two things bound the number you land on: the organization ceiling your budget owner holds, and the surfaces each group actually gets from Lesson 6.

**VI:** Hãy gán một con số cho mỗi bậc dựa trên lịch sử sử dụng thực tế của tổ chức hoặc hướng dẫn định cỡ từ đội ngũ phụ trách tài khoản (nếu có), ghi lại ngày bạn thiết lập, và xem đó là con số khởi điểm để điều chỉnh dần theo mức dùng thực tế chứ không phải một mục tiêu cố định. Có hai yếu tố giới hạn con số cuối cùng bạn chọn: mức trần toàn tổ chức do người nắm ngân sách quy định, và các bề mặt công cụ (surface) mà từng nhóm thực sự được cấp ở Bài 6.

> **EN:**
> Setting a cap comes down to three considerations, plus one constraint if you prepay, each weighed against how much usage history you have and the shape of the group’s work:

**VI:** Việc thiết lập hạn mức xoay quanh ba yếu tố cân nhắc, cộng thêm một ràng buộc nếu bạn trả trước, mỗi yếu tố đều được đánh giá dựa trên lượng dữ liệu lịch sử sử dụng bạn đang có và đặc thù công việc của nhóm:

> **EN:**
> - **Sized to typical usage:** the typical fit. Group caps sized to each group’s typical member, with membership doing the assignment.

**VI:** - **Định cỡ theo mức sử dụng thông thường:** phương án phù hợp nhất trong đa số trường hợp. Hạn mức nhóm được thiết kế theo nhu cầu của một thành viên điển hình trong từng nhóm, và việc phân nhóm sẽ tự động thực hiện phần gán hạn mức.

> **EN:**
> - **Tight, raised on evidence:** when usage is genuinely unknown (no history, new surfaces), start tight and treat each request as the usage evidence you need to rightsize the budget. Raising on evidence means re-basing a group’s cap to observed usage once the first month backs it up, rather than approving small increments repeatedly.

**VI:** - **Bắt đầu chặt chẽ, tăng dần theo dữ liệu thực tế:** khi bạn thực sự chưa rõ mức sử dụng (chưa có dữ liệu lịch sử, mới mở các bề mặt công cụ mới), hãy đặt hạn mức khởi điểm chặt và coi mỗi yêu cầu tăng thêm là bằng chứng thực tế giúp bạn căn chỉnh lại ngân sách cho phù hợp. Tăng theo dữ liệu thực tế nghĩa là điều chỉnh lại mức nền cho hạn mức của nhóm dựa trên mức dùng ghi nhận được sau tháng đầu tiên, thay vì liên tục phê duyệt những khoản tăng nhỏ lẻ.

> **EN:**
> - **Planned room for spiky work:** a group with month-end analyses or seasonal load gets a higher cap or overrides you set for the spike and remove afterward, instead of repeated emergency approvals.

**VI:** - **Dự phòng dư địa cho các đợt cao điểm:** một nhóm có các đợt phân tích cuối tháng hoặc khối lượng công việc mang tính mùa vụ nên được cấp hạn mức cao hơn, hoặc áp dụng các ngoại lệ thiết lập riêng cho giai đoạn cao điểm rồi gỡ bỏ sau đó, thay vì phải xử lý hàng loạt phê duyệt khẩn cấp.

> **EN:**
> - **If you prepay usage credits:** the ceiling is your remaining prepaid credit. At zero, usage pauses organization-wide until credits are added, so the budget owner is on every ceiling change.

**VI:** - **Nếu bạn trả trước tín dụng sử dụng (usage credits):** mức trần chính là số tín dụng trả trước còn lại của bạn. Khi về 0, việc sử dụng sẽ tạm dừng trên toàn tổ chức cho đến khi bạn nạp thêm tín dụng, vì vậy người nắm ngân sách cần tham gia vào mọi thay đổi liên quan đến mức trần.

> **EN:**
> Decide the escalation split when you set the caps, not after the first request lands. Name who approves routine requests, from the approvers listed above, and agree on the approval range with the budget owner up front; anything that would move a group cap or the ceiling is the budget owner’s call, with your usage story attached. Members knowing the loop exists matters more than the exact split.

**VI:** Hãy phân định rõ trách nhiệm xử lý chuyển cấp ngay tại thời điểm thiết lập hạn mức, chứ đừng đợi đến khi yêu cầu đầu tiên xuất hiện. Chỉ định rõ ai là người phê duyệt các yêu cầu thông thường — từ danh sách những người có quyền phê duyệt nêu trên — và thống nhất trước phạm vi được phép duyệt với người nắm ngân sách; bất kỳ thay đổi nào làm dịch chuyển hạn mức nhóm hoặc mức trần toàn tổ chức đều thuộc quyền quyết định của người nắm ngân sách, kèm theo số liệu giải trình về mức độ sử dụng của bạn. Việc thành viên biết rằng quy trình xử lý này tồn tại quan trọng hơn ranh giới phân chia chi tiết.

## 3 · If you change this later
## 3 · Nếu bạn thay đổi sau này

> **EN:**
> Caps can be changed freely; each change applies from that point.

**VI:** Bạn có thể thay đổi các hạn mức một cách linh hoạt; mỗi thay đổi sẽ có hiệu lực kể từ thời điểm cập nhật.

## Set up resources
## Tài nguyên thiết lập

> **EN:**
> When you’ve made the call, you’ll set the ceiling, group caps, and any overrides in your organization settings.

**VI:** Sau khi đã chốt phương án, bạn sẽ thiết lập mức trần, hạn mức nhóm và các ngoại lệ (nếu có) trong cài đặt tổ chức (organization settings).

> **EN:**
> - **[Manage groups and group spend limits on Enterprise plans](https://support.claude.com/en/articles/13799932-manage-groups-and-group-spend-limits-on-enterprise-plans)**: setting a cap on a group, and where that cap sits.

**VI:** - **[Quản lý nhóm và giới hạn chi tiêu của nhóm trên gói Enterprise](https://support.claude.com/en/articles/13799932-manage-groups-and-group-spend-limits-on-enterprise-plans)**: cách thiết lập hạn mức cho một nhóm và vị trí cấu hình hạn mức đó.

> **EN:**
> - **[Manage usage credits for Team and seat-based Enterprise plans](https://support.claude.com/en/articles/12005970-manage-usage-credits-for-team-and-seat-based-enterprise-plans)**: the organization-wide credit pool your caps draw against if you prepay credits.

**VI:** - **[Quản lý credit sử dụng cho gói Team và gói Enterprise theo seat](https://support.claude.com/en/articles/12005970-manage-usage-credits-for-team-and-seat-based-enterprise-plans)**: quỹ credit toàn tổ chức mà các giới hạn chi tiêu của bạn sẽ trừ vào nếu bạn thanh toán trước credit.

> **EN:**
> - **[How usage and length limits work](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)**: the model- and plan-level limits that sit under any cap you set.

**VI:** - **[Cách thức hoạt động của giới hạn mức sử dụng và độ dài](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)**: các giới hạn ở cấp độ model và gói dịch vụ nằm bên dưới mọi giới hạn chi tiêu bạn thiết lập.

## Lesson activity
## Hoạt động bài học

> **EN:**
> In many organizations the budget owner commits these numbers; if that’s your case, the companion section doubles as the brief you hand the budget owner. In your companion, draft:

**VI:** Ở nhiều tổ chức, người phụ trách ngân sách sẽ chốt các con số này; nếu tổ chức của bạn cũng vậy, phần tương ứng trong tài liệu thực hành đi kèm sẽ kiêm luôn bản tóm tắt để bạn gửi cho họ. Trong tài liệu thực hành đi kèm, hãy phác thảo:

> **EN:**
> - The cap table: the ceiling, the per-group numbers, and the tier you picked for each group, with why that tier.

**VI:** - Bảng giới hạn chi tiêu: mức trần tổng, con số cho từng nhóm và cấp độ (tier) bạn đã chọn cho mỗi nhóm kèm lý do chọn cấp độ đó.

> **EN:**
> - The members, if any, you already expect will need overrides.

**VI:** - Các thành viên (nếu có) mà bạn dự kiến trước sẽ cần cấp quyền vượt mức giới hạn.

> **EN:**
> - The escalation split: what you approve same-day, what goes to the budget owner.

**VI:** - Phân cấp phê duyệt: phần nào bạn tự phê duyệt ngay trong ngày, phần nào cần chuyển lên người phụ trách ngân sách.

> **EN:**
> - Which cap wins when a member is in two capped groups.

**VI:** - Giới hạn nào được ưu tiên áp dụng khi một thành viên thuộc hai nhóm đều có đặt giới hạn chi tiêu.

> **EN:**
> - Your organization’s usage history (if available), shared alongside the table so the reasoning behind each cap arrives with the ask.

**VI:** - Lịch sử sử dụng của tổ chức (nếu có), chia sẻ kèm theo bảng này để cơ sở lập luận cho từng mức giới hạn đi cùng luôn với đề xuất.

> **EN:**
> **What to bring your budget owner**: the cap table, the overrides you expect, the escalation split, and the usage history behind them.

**VI:** **Những gì cần trình lên người phụ trách ngân sách**: bảng giới hạn chi tiêu, các trường hợp dự kiến cần vượt giới hạn, cơ chế phân cấp phê duyệt và lịch sử sử dụng làm căn cứ.

> **EN:**
> → Record this in the work-along companion, section Lesson 9.

**VI:** → Ghi lại nội dung này vào tài liệu thực hành đi kèm, mục Lesson 9.

## Downloads
## Tài liệu tải về

> **EN:**
> - ### Work-along companion (Word)

**VI:** - ### Tài liệu thực hành đi kèm (Word)

> **EN:**
> The editable Word version of the rollout plan you fill in lesson by lesson. [Download](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

**VI:** Phiên bản Word có thể chỉnh sửa của kế hoạch triển khai để bạn điền dần qua từng bài học. [Tải xuống](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

> **EN:**
> - ### Work-along companion (PDF)

**VI:** - ### Tài liệu thực hành đi kèm (PDF)

> **EN:**
> The same rollout plan as a fillable PDF. [Download](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

**VI:** Cùng bản kế hoạch triển khai đó ở định dạng PDF có thể điền trực tiếp. [Tải xuống](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

## What’s next
## Tiếp theo là gì

> **EN:**
> The next lesson covers how you’re billed and the settings that move spend without touching a single cap, so that when a request lands, raising the number is your last option instead of your first.

**VI:** Bài học tiếp theo sẽ đề cập đến cách bạn được tính phí và các thiết lập giúp điều chỉnh chi tiêu mà không cần đụng tới bất kỳ giới hạn nào, nhờ vậy khi có yêu cầu tăng mức sử dụng, việc nâng con số giới hạn sẽ là lựa chọn cuối cùng thay vì lựa chọn đầu tiên của bạn.
