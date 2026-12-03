# 7.2 — When a new product arrives
**Tiêu đề (VI):** Khi một sản phẩm mới ra mắt
- **Khóa học:** Deploying Claude Enterprise with Confidence: The five decisions that shape your rollout · **Chương 7:** Your rollout
- **Link bài học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence/488173
- **Bản tiếng Anh nguyên gốc:** [`02-when-a-new-product-arrives.en.md`](./02-when-a-new-product-arrives.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 7 minutes*

**VI:** *Thời lượng dự kiến: 7 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau bài học này, bạn sẽ có thể:

> **EN:**
> - Explain which parts of your configuration carry over to a new product automatically

**VI:** - Giải thích những phần cấu hình nào tự động được kế thừa sang một sản phẩm mới

> **EN:**
> - Walk the three questions you re-run for the arrival of any new Claude surface

**VI:** - Thực hành quy trình ba câu hỏi cần rà soát lại mỗi khi có một nền tảng (surface) Claude mới ra mắt

> **EN:**
> - Answer the three questions on a surface you don’t use yet

**VI:** - Trả lời ba câu hỏi này cho một nền tảng bạn chưa sử dụng

> **EN:**
> New products arrive regularly, and you may find yourself facing these decisions once again. This lesson walks through the process for a new arrival: what carries over on its own, and the three questions you re-run per product.

**VI:** Các sản phẩm mới ra mắt thường xuyên, và có thể bạn sẽ lại phải đứng trước những quyết định quen thuộc này. Bài học này sẽ hướng dẫn quy trình tiếp nhận một sản phẩm mới: phần nào tự động được kế thừa, và ba câu hỏi bạn cần rà soát lại cho từng sản phẩm.

## What carries over
## Những gì được kế thừa

> **EN:**
> Most of your structure carries over unchanged, because it reflects your objectives, not the state of the products. That covers:

**VI:** Phần lớn cấu trúc hiện tại của bạn sẽ được giữ nguyên, vì nó phản ánh mục tiêu của tổ chức chứ không phụ thuộc vào trạng thái của từng sản phẩm. Cụ thể bao gồm:

> **EN:**
> - Your organization boundary (Lesson 4)

**VI:** - Ranh giới tổ chức của bạn (Bài 4)

> **EN:**
> - Your groups and roles (Lesson 5)

**VI:** - Các nhóm và vai trò của bạn (Bài 5)

> **EN:**
> - Your governance posture (Lesson 8)

**VI:** - Định hướng quản trị của bạn (Bài 8)

> **EN:**
> - Your caps (Lesson 9)

**VI:** - Các hạn mức (caps) của bạn (Bài 9)

> **EN:**
> - Your visibility pieces (Lesson 11)

**VI:** - Các thành phần giám sát và hiển thị dữ liệu của bạn (Bài 11)

> **EN:**
> Re-check those settings against anything new about the surface: the carry-over is the typical outcome, not a guarantee.

**VI:** Hãy kiểm tra lại các thiết lập đó đối chiếu với bất kỳ điểm mới nào của nền tảng này: việc kế thừa tự động là kịch bản phổ biến, nhưng không phải là điều chắc chắn tuyệt đối.

> **EN:**
> The edge case is a genuinely new kind of product, one that works somewhere your controls do not currently look; it can add a question of its own, the way agent surfaces added task-scoping to spend guidance. The three questions below cover everything else.

**VI:** Trường hợp ngoại lệ là một loại sản phẩm hoàn toàn mới, hoạt động ở một phạm vi mà các cơ chế kiểm soát hiện tại của bạn chưa bao quát tới; khi đó có thể phát sinh thêm câu hỏi riêng, tương tự như cách các nền tảng agent (agent surface) trước đây đã bổ sung yếu tố giới hạn phạm vi tác vụ vào hướng dẫn chi tiêu. Với mọi trường hợp còn lại, ba câu hỏi dưới đây đã bao quát đầy đủ.

## The three questions
## Ba câu hỏi cần rà soát

> **EN:**
> - **Who gets it?** This is the Lesson 6 decision, replayed: consider which groups’ daily work calls for it, and in what phase.

**VI:** - **Ai sẽ được sử dụng?** Đây là quyết định ở Bài 6 được áp dụng lại: hãy xem xét công việc hằng ngày của nhóm nào thực sự cần đến sản phẩm này, và nên triển khai theo giai đoạn nào.

> **EN:**
> - **What does it carry?** Does it bring settings or connectors of its own, so those earlier lessons re-run for it, or will it require more specific grants?

**VI:** - **Sản phẩm đi kèm những thiết lập gì?** Liệu nó có đi kèm các thiết lập hay Connectors riêng khiến bạn phải rà soát lại các bài học trước, hay sẽ cần cấp quyền chi tiết hơn?

> **EN:**
> - **Does it move risk?** Does it give Claude a new kind of reach: into a new class of data, or with a new degree of autonomy, or in front of new people? If it does, the risk owner should be consulted.

**VI:** - **Sản phẩm có làm thay đổi mức độ rủi ro không?** Liệu nó có mở rộng tầm tiếp cận của Claude theo một cách mới: chạm tới một loại dữ liệu mới, có mức độ tự chủ mới, hay tiếp xúc với nhóm người dùng mới không? Nếu có, bạn cần tham vấn người phụ trách quản lý rủi ro (risk owner).

## Pluto’s latest arrival: Claude Tag
## Sản phẩm mới nhất tại Pluto: Claude Tag

> **EN:**
> Pluto is considering a rollout of Claude Tag, a way for teams to work with Claude inside Slack, in beta on the Team and Enterprise plans.

**VI:** Pluto đang cân nhắc triển khai Claude Tag — tính năng giúp các nhóm làm việc với Claude ngay trong Slack, hiện đang ở giai đoạn beta cho gói Team và Enterprise.

> **EN:**
> - **Setup and use**: a Primary Owner or Owner sets it up, adds it to a first set of channels, and connects it to the tools, data, and codebases they choose; members can then add Claude to other channels and tag Claude there to delegate tasks while they focus on other work, and Claude builds context from the channels it’s in.

**VI:** - **Thiết lập và sử dụng**: Primary Owner hoặc Owner sẽ thiết lập, thêm Claude Tag vào nhóm các kênh (channel) đầu tiên, rồi kết nối với các công cụ, dữ liệu và codebase mà họ lựa chọn; sau đó, các thành viên có thể thêm Claude vào các kênh khác và tag Claude để giao việc trong khi tập trung làm công việc khác, đồng thời Claude sẽ tích lũy ngữ cảnh từ các kênh mà nó tham gia.

> **EN:**
> - **In a channel**: Claude Tag works under its own identity rather than as the person who tagged it, with the access attached to that channel’s scope, so everyone in the channel gets the same capability; a member can also let it use their own connectors for their own tasks, and the results post where the whole channel can see them.

**VI:** - **Trong kênh (channel)**: Claude Tag hoạt động dưới danh tính riêng thay vì danh tính của người đã tag nó, với quyền truy cập gắn theo phạm vi của kênh đó, nhờ vậy mọi người trong kênh đều có năng lực sử dụng như nhau; thành viên cũng có thể cho phép nó dùng các Connectors cá nhân của mình cho tác vụ riêng, và kết quả sẽ được đăng công khai để cả kênh cùng xem.

> **EN:**
> - **In direct messages and the assistant panel**: Claude carries the member’s own account capabilities, and the usage counts against the member’s own seat and its limits rather than the Claude Tag balance; group DMs, and by default one-to-one DMs from members without a Claude account (other than Slack guests), for a limited time per member, bill to the organization like a channel.

**VI:** - **Trong tin nhắn trực tiếp (DM) và bảng điều khiển trợ lý (assistant panel)**: Claude mang theo các năng lực từ chính tài khoản của thành viên đó, và mức sử dụng được tính vào suất (seat) cũng như hạn mức của cá nhân thành viên thay vì hạn mức của Claude Tag; các cuộc trò chuyện DM nhóm, và theo mặc định là DM một-một từ những thành viên chưa có tài khoản Claude (ngoại trừ Slack guest) trong một khoảng thời gian giới hạn cho mỗi thành viên, sẽ được tính phí cho tổ chức tương tự như trong kênh.

> **EN:**
> Pluto is four months into its Claude Enterprise rollout and ran Claude Tag through the three questions:

**VI:** Pluto đã triển khai Claude Enterprise được bốn tháng và áp dụng quy trình ba câu hỏi cho Claude Tag:

> **EN:**
> | Question | What Pluto decided | How it relates to Pluto’s objectives |
> | --- | --- | --- |
> | Who gets it? | By default anyone in the Slack workspace can use Claude Tag, even without a Claude account, so Pluto turned on the role restriction to grant it by role, like any other surface (Lesson 6; every built-in role includes it, so only a custom role without it keeps a member group out), and switched Claude on only in the channels of the units whose work already runs in Slack threads | The surface goes where the groups’ daily work already happens, rather than to every channel |
> | What does it carry? | Configured fresh for the channels that got it, because it is channel-scoped and little carries over from the per-member setup (your organization’s model access still applies); channel usage is billed to the organization rather than to individual seats, with its own limits and no upper bound until one is set, so the spend owner set those alongside the existing caps | Channel-scoped access is new, so the earlier per-member grants can’t cover it; organization-level billing keeps it on the spend owner’s review rather than under member caps |
> | Does it move risk? | Yes: as the beta stands, Claude carries the channel’s access no matter who is talking to it, so Pluto kept the default that blocks Claude in channels with a guest present, which also keeps it out of channels shared with other companies through Slack Connect, and kept Claude Tag off for Payments & Trust, its regulated group, the same tighter posture it holds elsewhere; the risk owner signed the choice | Guest and Slack Connect channels put people outside the organization in front of Claude’s channel-scoped access — the kind of new reach that goes to the risk owner |

**VI:** | Câu hỏi | Quyết định của Pluto | Mối liên hệ với mục tiêu của Pluto |
| --- | --- | --- |
| Ai sẽ được sử dụng? | Theo mặc định, bất kỳ ai trong workspace Slack đều có thể dùng Claude Tag ngay cả khi không có tài khoản Claude, vì vậy Pluto đã bật giới hạn theo vai trò (role restriction) để cấp quyền theo vai trò như mọi nền tảng khác (Bài 6; mọi vai trò dựng sẵn đều bao gồm quyền này, nên chỉ một vai trò tùy chỉnh không có quyền này mới chặn được một nhóm thành viên), và chỉ bật Claude trong các kênh thuộc những đơn vị vốn đã xử lý công việc qua các luồng trao đổi (thread) trên Slack | Nền tảng mới được đưa đến đúng nơi công việc hằng ngày của các nhóm đang diễn ra, thay vì mở tràn lan cho mọi kênh |
| Sản phẩm đi kèm những thiết lập gì? | Được cấu hình mới cho những kênh được cấp quyền, vì nó gắn theo phạm vi kênh và kế thừa rất ít từ cấu hình theo từng thành viên (quyền truy cập model ở cấp tổ chức vẫn được áp dụng); mức sử dụng trong kênh được tính phí cho tổ chức thay vì từng suất cá nhân, có hạn mức riêng và không có ngưỡng trần cho tới khi được thiết lập, nên người phụ trách chi tiêu (spend owner) đã thiết lập các ngưỡng này song song với những hạn mức hiện có | Quyền truy cập theo phạm vi kênh là cơ chế mới nên các thiết lập cấp quyền theo từng thành viên trước đó không thể bao phủ được; việc tính phí ở cấp tổ chức giúp khoản này nằm trong tầm rà soát của người phụ trách chi tiêu thay vì tính vào hạn mức thành viên |
| Sản phẩm có làm thay đổi mức độ rủi ro không? | Có: ở phiên bản beta hiện tại, Claude giữ nguyên quyền truy cập của kênh bất kể ai đang trò chuyện với nó, nên Pluto đã giữ thiết lập mặc định chặn Claude trong các kênh có khách (guest) tham gia — điều này cũng ngăn Claude xuất hiện trong các kênh chia sẻ với công ty khác qua Slack Connect — đồng thời tiếp tục tắt Claude Tag đối với Payments & Trust, nhóm chịu quản lý chặt chẽ nhất của họ, giữ nguyên định hướng kiểm soát nghiêm ngặt như ở các nền tảng khác; người phụ trách quản lý rủi ro đã ký duyệt lựa chọn này | Các kênh có khách và Slack Connect đặt những người ngoài tổ chức trước quyền truy cập theo phạm vi kênh của Claude — đây chính là dạng mở rộng tầm tiếp cận mới cần chuyển cho người phụ trách quản lý rủi ro |

> **EN:**
> The interactive widget below runs Claude Tag through the three questions at Pluto and shows which of Pluto’s existing decisions reopen while the rest carry over.

**VI:** Công cụ tương tác dưới đây mô phỏng việc đưa Claude Tag qua ba câu hỏi tại Pluto và chỉ ra những quyết định nào hiện có của Pluto cần mở lại để xem xét, trong khi các quyết định còn lại được kế thừa.

> **EN:**
> Claude Tag arrives at Pluto: Claude inside Slack, scoped to a channel rather than a member. **Change any of the three answers** and watch which of the five decisions reopen.

**VI:** Claude Tag ra mắt tại Pluto: Claude ngay trong Slack, giới hạn theo phạm vi kênh thay vì theo thành viên. **Hãy thay đổi bất kỳ câu trả lời nào trong ba câu hỏi** và quan sát xem quyết định nào trong năm quyết định sẽ cần xem lại.

> **EN:**
> The three questions

**VI:** Ba câu hỏi

> **EN:**
> 1 · Who gets it? The role decision, once you turn on role restriction **Some groups first Every group

**VI:** 1 · Ai sẽ được sử dụng? Quyết định phân quyền theo vai trò, sau khi bạn bật giới hạn theo vai trò **Một số nhóm trước Tất cả các nhóm

> **EN:**
> 2 · Does it carry its own settings? Settings that mostly start fresh rather than carrying over from the per-member setup: only your organization’s model access and, once access is restricted to roles, the “Claude Tag in Slack” role capability carry over Yes, its own No, on/off only

**VI:** 2 · Sản phẩm có mang theo thiết lập riêng không? Các thiết lập phần lớn bắt đầu lại từ đầu thay vì kế thừa từ cấu hình theo thành viên: chỉ quyền truy cập model của tổ chức và — khi quyền truy cập đã được giới hạn theo vai trò — năng lực vai trò “Claude Tag in Slack” được kế thừa Có, có thiết lập riêng Không, chỉ bật/tắt

> **EN:**
> 3 · Does it change any group’s risk? New reach: new data, new autonomy, new people Yes, for a group No

**VI:** 3 · Sản phẩm có làm thay đổi rủi ro của nhóm nào không? Tầm tiếp cận mới: dữ liệu mới, mức độ tự chủ mới, nhóm người dùng mới Có, đối với một nhóm Không

> **EN:**
> Pluto’s five decisions

**VI:** Năm quyết định của Pluto

> **EN:**
> 1 Structure & Identity Carries over

**VI:** 1 Cấu trúc & Danh tính Kế thừa

> **EN:**
> Claude Tag lives inside the organization and groups already defined; nothing here reopens for a new surface.

**VI:** Claude Tag vận hành trong phạm vi tổ chức và các nhóm đã được định nghĩa sẵn; không có nội dung nào ở đây cần xem lại khi thêm một nền tảng mới.

> **EN:**
> 2 Access Reopens

**VI:** 2 Quyền truy cập Cần xem lại

> **EN:**
> A role grant, group by group: the units already working in Slack threads first, the rest phased. The group whose risk moved gets its connector answers rechecked for this surface.

**VI:** Cấp quyền theo vai trò, lần lượt từng nhóm: ưu tiên các đơn vị vốn đang làm việc trên các thread của Slack trước, các nhóm còn lại triển khai theo giai đoạn. Nhóm có mức độ rủi ro thay đổi sẽ được rà soát lại các câu trả lời về Connectors cho nền tảng này.

> **EN:**
> 3 Governance Reopens

**VI:** 3 Quản trị Cần xem lại

> **EN:**
> Payments & Trust stays off Claude Tag entirely — the same tighter posture it holds elsewhere — and Pluto kept the default that blocks Claude in channels with a guest present or shared with another company (the “How should Claude work in channels with guests” setting, default “Restrict”); the risk owner signed the choice.

**VI:** Payments & Trust hoàn toàn không sử dụng Claude Tag — giữ nguyên định hướng kiểm soát chặt chẽ như ở các nền tảng khác — và Pluto giữ nguyên thiết lập mặc định chặn Claude trong các kênh có khách tham gia hoặc được chia sẻ với công ty khác (thiết lập “How should Claude work in channels with guests”, mặc định là “Restrict”); người phụ trách quản lý rủi ro đã ký duyệt lựa chọn này.

> **EN:**
> 4 Spend Reopens

**VI:** 4 Chi tiêu Cần xem lại

> **EN:**
> Most channel-scoped settings don’t carry over from the per-member setup; Claude Tag carries its own limits, with no cap on the invoice until a limit is set, so the spend owner set those.

**VI:** Phần lớn các thiết lập theo phạm vi kênh không kế thừa từ cấu hình theo thành viên; Claude Tag có các hạn mức riêng, và hóa đơn sẽ không có ngưỡng trần cho tới khi hạn mức được thiết lập, vì vậy người phụ trách chi tiêu đã thiết lập các giới hạn đó.

> **EN:**
> 5 Visibility Carries over

**VI:** 5 Khả năng giám sát Kế thừa

> **EN:**
> Its events flow to the destinations already configured. Confirm this new surface is inside their scope, once.

**VI:** Các sự kiện của sản phẩm sẽ chảy về các đích nhận đã cấu hình sẵn. Chỉ cần xác nhận một lần rằng nền tảng mới này nằm trong phạm vi của chúng.

> **EN:**
> Claude Tag at Pluto: 3** reopen, 2 carry over. One admin session, not a rebuild.

**VI:** Claude Tag tại Pluto: 3** quyết định cần xem lại, 2 quyết định được kế thừa. Chỉ cần một phiên rà soát quản trị, không cần xây dựng lại từ đầu.

> **EN:**
> Carries-over is the common case, not a promise: a genuinely new kind of surface can still add a question of its own.

**VI:** Việc kế thừa tự động là trường hợp phổ biến chứ không phải cam kết tuyệt đối: một loại nền tảng hoàn toàn mới vẫn có thể phát sinh thêm câu hỏi riêng.

## Set up resources
## Tài nguyên thiết lập

> **EN:**
> To learn more about Claude Tag and where to go when a new surface rolls out, you can start with the resources below.

**VI:** Để tìm hiểu thêm về Claude Tag cũng như nơi cần tra cứu khi có một nền tảng mới ra mắt, bạn có thể bắt đầu với các tài nguyên dưới đây.

> **EN:**
> - **[What is Claude Tag?](https://support.claude.com/en/articles/15594475-what-is-claude-tag)**: what the surface does and the admin controls it ships with.

**VI:** - **[Claude Tag là gì?](https://support.claude.com/en/articles/15594475-what-is-claude-tag)**: chức năng của nền tảng này và các tùy chọn kiểm soát dành cho quản trị viên đi kèm.

> **EN:**
> - **[Work with Claude Tag](https://claude.com/docs/claude-tag/overview)**: the product overview in the docs: what the surface does, how admin-governed access works, and the entry point to the rest of the Claude Tag documentation.

**VI:** - **[Làm việc với Claude Tag](https://claude.com/docs/claude-tag/overview)**: tổng quan sản phẩm trong tài liệu hướng dẫn: chức năng của nền tảng, cách hoạt động của cơ chế truy cập do quản trị viên kiểm soát, và điểm khởi đầu cho phần còn lại của tài liệu Claude Tag.

> **EN:**
> - **[Set up Claude Tag](https://claude.com/docs/claude-tag/admins/setup-overview)**: the admin setup overview and the entry point to the full Claude Tag admin set: per-channel access, restrictions, spend limits, and migration.

**VI:** - **[Thiết lập Claude Tag](https://claude.com/docs/claude-tag/admins/setup-overview)**: tổng quan thiết lập dành cho quản trị viên và điểm khởi đầu cho bộ tài liệu quản trị Claude Tag đầy đủ: quyền truy cập theo từng kênh, các giới hạn, hạn mức chi tiêu và chuyển đổi dữ liệu.

> **EN:**
> - **[Manage model access for your organization](https://support.claude.com/en/articles/15694740-manage-model-access-for-your-organization)**: the organization-wide and per-role model settings. Claude Tag channels follow the organization-wide settings, not any member’s own model access.

**VI:** - **[Quản lý quyền truy cập model cho tổ chức của bạn](https://support.claude.com/en/articles/15694740-manage-model-access-for-your-organization)**: các thiết lập model ở cấp toàn tổ chức và theo từng vai trò. Các kênh dùng Claude Tag tuân theo thiết lập toàn tổ chức, không dùng quyền truy cập model riêng của từng thành viên.

> **EN:**
> - **[Capabilities (Team and Enterprise plans)](https://support.claude.com/en/collections/9811414-capabilities)**: the collection where a new product’s article lands when it arrives.

**VI:** - **[Capabilities (gói Team và Enterprise)](https://support.claude.com/en/collections/9811414-capabilities)**: danh mục nơi bài viết hướng dẫn của một sản phẩm mới sẽ xuất hiện khi ra mắt.

## Lesson activity
## Hoạt động trong bài học

> **EN:**
> Pick one Claude surface your organization does not use today, and run the three questions in your companion. If your organization already uses every surface, review the interactive above for what the next one will ask of you.

**VI:** Hãy chọn một nền tảng Claude mà tổ chức của bạn hiện chưa sử dụng và áp dụng ba câu hỏi trên vào tài liệu hướng dẫn thực hành (work-along companion) của bạn. Nếu tổ chức bạn đã sử dụng tất cả các nền tảng, hãy xem lại phần tương tác ở trên để nắm những gì sản phẩm tiếp theo sẽ yêu cầu bạn cân nhắc.

> **EN:**
> → Record this in the work-along companion, section Lesson 14.

**VI:** → Ghi lại nội dung này vào tài liệu hướng dẫn thực hành (work-along companion), mục Bài 14.

## Downloads
## Tài liệu tải xuống

> **EN:**
> - ### Work-along companion (Word)
>  The editable Word version of the rollout plan you fill in lesson by lesson.

**VI:** - ### Tài liệu hướng dẫn thực hành (Word)
 Phiên bản Word có thể chỉnh sửa của kế hoạch triển khai để bạn điền dần qua từng bài học.

> **EN:**
> [Download](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

**VI:** [Tải xuống](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

> **EN:**
> - ### Work-along companion (PDF)
>  The same rollout plan as a fillable PDF.

**VI:** - ### Tài liệu thực hành kèm theo (PDF)
 Cùng một kế hoạch triển khai dưới dạng PDF có thể điền trực tiếp.

> **EN:**
> [Download](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

**VI:** [Tải xuống](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

## What’s next
## Tiếp theo là gì

> **EN:**
> The course closes with a short quiz that checks the concepts have landed. Your completed companion, not a score, is the evidence you’re ready.

**VI:** Khóa học kết thúc bằng một bài kiểm tra ngắn để đảm bảo bạn đã nắm vững các khái niệm. Tài liệu thực hành bạn đã hoàn thành — chứ không phải điểm số — mới là minh chứng cho thấy bạn đã sẵn sàng.
