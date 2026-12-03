# 1.1 — Five decisions and the frame
**Tiêu đề (VI):** Năm quyết định và khung triển khai
- **Khóa học:** Deploying Claude Enterprise with Confidence: The five decisions that shape your rollout · **Chương 1:** The Plan
- **Link bài học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence/488154
- **Bản tiếng Anh nguyên gốc:** [`01-five-decisions-and-the-frame.en.md`](./01-five-decisions-and-the-frame.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 8 minutes*

**VI:** *Thời lượng ước tính: 8 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau bài học này, bạn sẽ có thể:

> **EN:**
> - Name the five decisions of a Claude Enterprise rollout

**VI:** - Gọi tên được năm quyết định trong quá trình triển khai Claude Enterprise

> **EN:**
> - Write your rollout objective: what success looks like, and any constraints

**VI:** - Viết được mục tiêu triển khai: thế nào là thành công và những ràng buộc đi kèm

> **EN:**
> - Start your work-along companion, the decision record that becomes your rollout plan

**VI:** - Bắt đầu sử dụng tài liệu đồng hành (work-along companion) — bản ghi quyết định sẽ trở thành kế hoạch triển khai của bạn

> **EN:**
> If you’re here, you’re leading or assisting with the rollout of Claude Enterprise at your company. This course is written for that person: the admin, specifically the Owner, since the five decisions ahead are organization-wide settings that take Owner-level access. Every “you” in these lessons assumes you are in that seat. This course walks you through the five decisions that form the foundation of every company’s Claude rollout. The aim is to assemble the rollout plan as you go along.

**VI:** Nếu bạn đang đọc bài này, hẳn bạn đang trực tiếp dẫn dắt hoặc hỗ trợ việc triển khai Claude Enterprise tại công ty mình. Khóa học này được viết dành cho đúng vị trí đó: quản trị viên, cụ thể là Owner (Chủ sở hữu), bởi năm quyết định sắp tới đều là các thiết lập cấp tổ chức đòi hỏi quyền truy cập mức Owner. Mọi chữ “bạn” trong các bài học này đều mặc định bạn đang ở vai trò đó. Khóa học sẽ dẫn dắt bạn qua năm quyết định đặt nền móng cho mọi kế hoạch triển khai Claude tại doanh nghiệp, với mục tiêu từng bước hoàn thiện kế hoạch triển khai ngay trong quá trình học.

> **EN:**
> Rolling out Claude Enterprise across your company is much more than just putting a tool behind single sign-on. Done well, this rollout can transform how your teams work, and the decisions in this course will help you do so according to your company’s unique objectives.

**VI:** Triển khai Claude Enterprise trên toàn công ty không đơn thuần là đặt một công cụ phía sau hệ thống single sign-on (đăng nhập một lần). Nếu làm đúng cách, quá trình này có thể chuyển đổi cách các nhóm của bạn làm việc, và những quyết định trong khóa học này sẽ giúp bạn thực hiện điều đó phù hợp với các mục tiêu riêng của công ty.

> **EN:**
> One note on scope: this course focuses on judgment, not mechanics. For step-by-step setup, each lesson links out to help center articles.

**VI:** Một lưu ý về phạm vi: khóa học này tập trung vào tư duy ra quyết định, không đi sâu vào thao tác kỹ thuật. Để xem hướng dẫn thiết lập từng bước, mỗi bài học đều có liên kết tới các bài viết trong trung tâm trợ giúp.

## The five decisions
## Năm quyết định cốt lõi

> **EN:**
> Every enterprise rollout answers the same five questions:

**VI:** Mọi kế hoạch triển khai ở quy mô doanh nghiệp đều cần trả lời năm câu hỏi giống nhau:

> **EN:**
> - **Structure & Identity (Lessons 4 and 5):** How many organizations do you run, and which groups live inside them? Every other control scopes to the groups you define here.

**VI:** - **Cấu trúc & Danh tính (Bài 4 và 5):** Bạn vận hành bao nhiêu tổ chức, và những nhóm nào nằm bên trong đó? Mọi cơ chế kiểm soát khác đều gắn phạm vi theo các nhóm bạn định nghĩa tại đây.

> **EN:**
> - **Access (Lessons 6 and 7):** Which surfaces (the places members use Claude) and connectors does each group get? That reach depends on the groups existing.

**VI:** - **Quyền truy cập (Bài 6 và 7):** Mỗi nhóm được cấp những bề mặt tương tác (surfaces — nơi thành viên sử dụng Claude) và Connectors nào? Phạm vi tiếp cận đó phụ thuộc vào các nhóm đã được thiết lập trước đó.

> **EN:**
> - **Governance (Lesson 8):** Who can build and share customizations, and how freely? The answer depends on what access already reaches.

**VI:** - **Quản trị (Bài 8):** Ai có thể xây dựng và chia sẻ các tùy chỉnh, và ở mức độ tự do nào? Câu trả lời phụ thuộc vào phạm vi quyền truy cập hiện có.

> **EN:**
> - **Spend (Lessons 9 and 10):** Where do caps sit, and who owns the escalation? Caps attach to groups and get tuned once usage appears.

**VI:** - **Chi tiêu (Bài 9 và 10):** Hạn mức được đặt ở đâu, và ai chịu trách nhiệm xử lý khi cần nâng hạn mức? Hạn mức được gắn theo nhóm và sẽ được tinh chỉnh sau khi có dữ liệu sử dụng thực tế.

> **EN:**
> - **Visibility (Lessons 11 and 12):** What can you measure, and how long is data kept? Visibility is how you measure the outcomes of the other four decisions.

**VI:** - **Khả năng giám sát (Bài 11 và 12):** Bạn có thể đo lường những gì, và dữ liệu được lưu giữ trong bao lâu? Khả năng giám sát là cách bạn đo lường kết quả của bốn quyết định còn lại.

> **EN:**
> These decisions should be made in this order because each decision scopes the ones after it.

**VI:** Các quyết định này nên được đưa ra theo đúng thứ tự trên, bởi mỗi quyết định sẽ định hình phạm vi cho những quyết định theo sau nó.

## Four settings that are hard to undo
## Bốn thiết lập khó hoàn tác

> **EN:**
> Four settings require a bit of extra care to help your rollout go smoothly:

**VI:** Có bốn thiết lập đòi hỏi bạn cân nhắc kỹ hơn một chút để quá trình triển khai diễn ra suôn sẻ:

> **EN:**
> - **Domain claiming (Lesson 3):** this setting brings the personal accounts on your email domain into your organization; once on, it can’t be reversed.

**VI:** - **Xác nhận quyền sở hữu tên miền — Domain claiming (Bài 3):** thiết lập này đưa các tài khoản cá nhân dùng tên miền email công ty vào tổ chức của bạn; một khi đã bật, thiết lập này không thể đảo ngược.

> **EN:**
> - **Organization topology (how many organizations you run) (Lesson 4):** merging or splitting organizations later means re-provisioning every affected member.

**VI:** - **Cấu trúc liên kết tổ chức — số lượng tổ chức bạn vận hành (Bài 4):** việc gộp hoặc tách các tổ chức về sau đồng nghĩa với việc phải cấp phát lại tài khoản (re-provision) cho toàn bộ thành viên bị ảnh hưởng.

> **EN:**
> - **Group structure (Lesson 5):** most of your controls attach to groups; changing a live IdP-group-to-role mapping shifts access for every member it covers.

**VI:** - **Cấu trúc nhóm (Bài 5):** phần lớn các kiểm soát của bạn gắn liền với nhóm; thay đổi một ánh xạ nhóm IdP sang vai trò (IdP-group-to-role mapping) đang hoạt động sẽ làm thay đổi quyền truy cập của mọi thành viên thuộc ánh xạ đó.

> **EN:**
> - **Data retention (Lesson 11):** you can change the retention period whenever you like, but conversations already deleted under a shorter window are gone for good.

**VI:** - **Lưu giữ dữ liệu — Data retention (Bài 11):** bạn có thể thay đổi thời hạn lưu giữ bất cứ lúc nào, nhưng những cuộc hội thoại đã bị xóa theo khoảng thời gian ngắn hơn trước đó sẽ mất vĩnh viễn.

> **EN:**
> The interactive widget below maps the five decisions and flags where these four settings live. You’ll review this map in Lesson 13, once all five decisions are made, to see what changing any one of them sets off.

**VI:** Tiện ích tương tác bên dưới minh họa bản đồ năm quyết định và đánh dấu vị trí của bốn thiết lập này. Bạn sẽ xem lại bản đồ này ở Bài 13, sau khi đã hoàn tất cả năm quyết định, để thấy việc thay đổi bất kỳ quyết định nào sẽ kéo theo tác động gì.

> **EN:**
> **Click a decision** to see the question it asks, what depends on it, and what to watch out for.

**VI:** **Nhấp vào một quyết định** để xem câu hỏi đặt ra, những gì phụ thuộc vào nó và những điều cần lưu ý.

> **EN:**
> ⚑ marks a setting that is costly to change later. Everything else you can adjust.

**VI:** ⚑ đánh dấu thiết lập tốn kém nếu thay đổi về sau. Mọi thiết lập khác bạn đều có thể điều chỉnh.

> **EN:**
> **1Structure & Identity⚑3

**VI:** **1Cấu trúc & Danh tính⚑3

> **EN:**
> 2Access3Governance4Spend

**VI:** 2Quyền truy cập3Quản trị4Chi tiêu

> **EN:**
> 5Visibility⚑1

**VI:** 5Khả năng giám sát⚑1

> **EN:**
> Structure & Identity is the root. The other four inherit the groups it defines.

**VI:** Cấu trúc & Danh tính là gốc rễ. Bốn quyết định còn lại kế thừa các nhóm do phần này định nghĩa.

> **EN:**
> The questionHow many organizations do you run, and which groups live inside them?

**VI:** Câu hỏi: Bạn vận hành bao nhiêu tổ chức, và những nhóm nào nằm bên trong đó?

> **EN:**
> What depends on itAccess, Governance, Spend, and Visibility — all four.** Change the structure and every decision below re-attaches.

**VI:** Những gì phụ thuộc vào nó: Quyền truy cập, Quản trị, Chi tiêu và Khả năng giám sát — cả bốn yếu tố.** Thay đổi cấu trúc thì mọi quyết định bên dưới đều phải gắn lại.

> **EN:**
> ⚑ Costly to change later
> - Organization topology Lesson 4 Merging or splitting organizations later means re-provisioning every affected member.

**VI:** ⚑ Tốn kém nếu thay đổi về sau
- Cấu trúc liên kết tổ chức Bài 4 Gộp hoặc tách tổ chức về sau đồng nghĩa với việc phải cấp phát lại tài khoản cho toàn bộ thành viên bị ảnh hưởng.

> **EN:**
> - Domain claiming Lesson 3 The one truly irreversible setting: once on, it can’t be turned off.

**VI:** - Xác nhận quyền sở hữu tên miền Bài 3 Thiết lập duy nhất thực sự không thể đảo ngược: một khi đã bật, không thể tắt lại được.

> **EN:**
> - Group structure Lesson 5 Changing a live mapping changes access for every affected member; reversing it is a second mass change, not an undo.

**VI:** - Cấu trúc nhóm Bài 5 Thay đổi một ánh xạ đang hoạt động sẽ làm thay đổi quyền truy cập của mọi thành viên bị ảnh hưởng; việc đảo ngược thực chất là một đợt thay đổi hàng loạt thứ hai, chứ không phải thao tác hoàn tác.

## The frame you will use for every decision
## Bộ khung bạn sẽ dùng cho mọi quyết định

> **EN:**
> Every lesson that sets a configuration decision (Lessons 4 to 11) follows the same three steps, under the same three headings, in this order:

**VI:** Mỗi bài học thiết lập một quyết định cấu hình (từ Bài 4 đến Bài 11) đều đi theo cùng ba bước, dưới cùng ba tiêu đề, theo đúng thứ tự sau:

> **EN:**
> **1 · Your decision:** what you are deciding, stated in a sentence or two.

**VI:** **1 · Quyết định của bạn:** điều bạn đang quyết định, được tóm tắt trong một hoặc hai câu.

> **EN:**
> **2 · The choices you can make:** the options in front of you, laid out plainly, and what points you toward one over another.

**VI:** **2 · Các lựa chọn bạn có thể đưa ra:** những phương án trước mắt được trình bày rõ ràng, cùng các yếu tố giúp bạn nghiêng về phương án này thay vì phương án khác.

> **EN:**
> **3 · If you change this later:** what to consider before you reverse the decision, for you as the admin and for your members. Every decision carries this slot; where a change is cheap, it says so in a sentence.

**VI:** **3 · Nếu bạn thay đổi điều này về sau:** những gì cần cân nhắc trước khi đảo ngược quyết định, đối với cả bạn trên cương vị quản trị viên lẫn các thành viên. Mọi quyết định đều có mục này; nếu việc thay đổi dễ dàng và ít tốn kém, mục này sẽ nêu rõ chỉ trong một câu.

## Your rollout objective
## Mục tiêu triển khai của bạn

> **EN:**
> Instead of starting with settings, the first move is to determine what your company is truly trying to achieve with Claude Enterprise. For many companies the answer is broad transformation: a new way of working, everywhere. For others the mandate is narrower, such as enablement for a specific team, a specific workflow, or a commitment leadership has already made. Whatever the answer, the same five decisions apply. Your objective shapes how you make them.

**VI:** Thay vì bắt đầu ngay bằng các thiết lập, bước đầu tiên là xác định điều công ty bạn thực sự muốn đạt được với Claude Enterprise. Với nhiều công ty, câu trả lời là chuyển đổi trên diện rộng: một phương thức làm việc mới ở mọi bộ phận. Với số khác, nhiệm vụ tập trung hơn, chẳng hạn như trang bị cho một nhóm cụ thể, một quy trình cụ thể, hoặc hiện thực hóa một cam kết mà ban lãnh đạo đã đề ra. Dù câu trả lời là gì, năm quyết định vẫn giống nhau, nhưng mục tiêu sẽ định hướng cách bạn lựa chọn từng quyết định đó.

> **EN:**
> A useful rollout objective has two halves. The first half is what success looks like. The second is any constraints that are particular to your company or its teams. Whatever the size of your company, you should identify a single company-wide ambition. Be specific — what does it look like and how will you communicate this vision to your employees? Unit-level nuance enters later, through rollout phasing and the audiences you measure for, not through per-unit goals. You’ll start the course with this objective, and then add to it as you get more insights.

**VI:** Một mục tiêu triển khai hữu ích gồm hai vế. Vế đầu tiên mô tả thế nào là thành công. Vế thứ hai nêu rõ mọi ràng buộc đặc thù của công ty hoặc các nhóm. Dù quy mô công ty lớn hay nhỏ, bạn nên xác định một khát vọng chung ở cấp toàn công ty. Hãy thật cụ thể — điều đó trông như thế nào và bạn sẽ truyền đạt tầm nhìn này tới nhân viên ra sao? Sự khác biệt ở cấp từng đơn vị sẽ được đưa vào sau, thông qua lộ trình triển khai theo giai đoạn và nhóm đối tượng bạn đo lường, chứ không phải qua các mục tiêu tách lẻ cho từng đơn vị. Bạn sẽ bắt đầu khóa học với mục tiêu này, rồi bổ sung thêm khi thu nhận được nhiều góc nhìn mới.

## Pluto: the example you will follow
## Pluto: ví dụ xuyên suốt bạn sẽ theo dõi

> **EN:**
> Pluto is a fictional example company that will run throughout the course as a way to illustrate the types of decisions you’ll need to make as you deploy Claude Enterprise. Pluto runs five business units: Retail, B2B, Payments & Trust, Platform, and Ops. Payments & Trust operates under financial regulation. It has both ordinary teams and a regulated one, so you can see how those constraints inform decision-making.

**VI:** Pluto là một công ty giả định sẽ xuyên suốt khóa học nhằm minh họa các dạng quyết định bạn cần đưa ra khi triển khai Claude Enterprise. Pluto vận hành năm đơn vị kinh doanh: Retail, B2B, Payments & Trust, Platform và Ops. Trong đó, Payments & Trust hoạt động dưới các quy định quản lý tài chính. Nhờ có cả các nhóm thông thường lẫn một nhóm chịu quản lý chặt chẽ, bạn sẽ thấy các ràng buộc đó tác động ra sao đến quá trình ra quyết định.

> **EN:**
> Pluto’s rollout objective is for every one of Pluto’s five business units to use Claude in its daily work by the end of the quarter, measured as weekly active usage in each unit, without a single security escalation from Payments & Trust. The first half is the company-wide ambition, specific and tangible. The second is the constraint that must hold. When a choice would get Pluto to broad adoption faster but risks that escalation, Pluto takes the slower path. In every decision-focused lesson, you will learn the concept, see how Pluto applied it, and then apply it to your own company in the activity.

**VI:** Mục tiêu triển khai của Pluto là giúp cả năm đơn vị kinh doanh đưa Claude vào công việc hằng ngày trước khi kết thúc quý — được đo lường bằng mức sử dụng hoạt động hằng tuần (weekly active usage) tại mỗi đơn vị — mà không phát sinh bất kỳ sự cố leo thang bảo mật nào từ Payments & Trust. Vế đầu tiên là khát vọng chung toàn công ty, cụ thể và đo đếm được. Vế thứ hai là ràng buộc bắt buộc phải giữ vững. Khi một lựa chọn giúp Pluto đạt mức độ phổ cập nhanh hơn nhưng lại tiềm ẩn nguy cơ gây ra sự cố bảo mật đó, Pluto sẽ chọn lộ trình chậm mà chắc hơn. Trong mỗi bài học tập trung vào quyết định, bạn sẽ học khái niệm, xem cách Pluto áp dụng, rồi vận dụng cho chính công ty mình trong phần thực hành.

## Your companion
## Tài liệu đồng hành của bạn

> **EN:**
> The work-along companion is the document you fill in as you work through this course. It is a rollout plan with one section per lesson, grouped under the same five decisions: each lesson ends with you recording either your decision or the context you will take to its owner. It is a record you can walk your stakeholders through at kickoff, and the one you come back to as the rollout moves. Download the work-along companion now and fill it in as you go.

**VI:** Tài liệu đồng hành là văn bản bạn sẽ điền dần trong suốt quá trình học khóa học này. Đây là bản kế hoạch triển khai gồm một mục cho mỗi bài học, được gom nhóm theo đúng năm quyết định: cuối mỗi bài, bạn sẽ ghi lại quyết định của mình hoặc bối cảnh cần mang tới trao đổi với người phụ trách quyết định đó. Đây là bản ghi bạn có thể dùng để rà soát cùng các bên liên quan tại buổi khởi động, và cũng là tài liệu bạn quay lại đối chiếu khi quá trình triển khai tiến triển. Hãy tải tài liệu đồng hành ngay bây giờ và điền vào dần theo tiến độ học.

## Lesson activity
## Hoạt động cuối bài

> **EN:**
> Determine your company’s rollout objective now, including the company-wide ambition you’re after and the constraint that must hold on the way there. You’ll enter it in the intake questionnaire in the next lesson, and hold every one of the five decisions against it.

**VI:** Hãy xác định mục tiêu triển khai của công ty bạn ngay lúc này, bao gồm khát vọng chung toàn công ty bạn hướng tới và ràng buộc bắt buộc phải bảo đảm trên hành trình đó. Bạn sẽ nhập mục tiêu này vào bảng câu hỏi tiếp nhận thông tin (intake questionnaire) ở bài học tiếp theo, và dùng nó làm thước đo đối chiếu cho cả năm quyết định.

> **EN:**
> → Record this in the work-along companion, section Lesson 1.

**VI:** → Ghi lại nội dung này vào tài liệu đồng hành, mục Lesson 1.

## Downloads
## Tải xuống

> **EN:**
> - ### Work-along companion (Word)

**VI:** - ### Tài liệu đồng hành (Word)

> **EN:**
> The editable Word version of the rollout plan you fill in lesson by lesson. [Download](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

**VI:** Phiên bản Word có thể chỉnh sửa của kế hoạch triển khai để bạn điền theo từng bài học. [Tải xuống](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

> **EN:**
> - ### Work-along companion (PDF)

**VI:** - ### Tài liệu đồng hành (PDF)

> **EN:**
> The same rollout plan as a fillable PDF. [Download](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

**VI:** Cùng bản kế hoạch triển khai đó ở định dạng PDF có thể điền trực tiếp. [Tải xuống](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

## What’s next
## Tiếp theo là gì

> **EN:**
> Before you make any of the five decisions, you need to know who owns each one. In the next lesson, you’ll name an owner for every decision, and run the intake questionnaire that surfaces the calls you will bring to a stakeholder.

**VI:** Trước khi đưa ra bất kỳ quyết định nào trong năm quyết định trên, bạn cần biết ai là người chịu trách nhiệm cho từng quyết định đó. Ở bài học tiếp theo, bạn sẽ chỉ định người phụ trách cho mọi quyết định và hoàn thành bảng câu hỏi tiếp nhận thông tin giúp làm rõ những nội dung cần trao đổi với các bên liên quan.
