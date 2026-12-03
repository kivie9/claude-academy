# 4.1 — Governing customizations
**Tiêu đề (VI):** Quản trị các tùy chỉnh
- **Khóa học:** Deploying Claude Enterprise with Confidence: The five decisions that shape your rollout · **Chương 4:** Governance
- **Link bài học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence/488164
- **Bản tiếng Anh nguyên gốc:** [`01-governing-customizations.en.md`](./01-governing-customizations.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 11 minutes*

**VI:** *Thời gian ước tính: 11 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau bài học này, bạn sẽ có thể:

> **EN:**
> - Describe the customizations you govern (skills and plugins, projects, and organization instructions)

**VI:** - Mô tả các loại tùy chỉnh (customizations) mà bạn quản trị (skills và plugins, projects, và organization instructions)

> **EN:**
> - Explain why customizations need governance and how the settings that enforce a posture work together

**VI:** - Giải thích lý do các tùy chỉnh cần được quản trị và cách các thiết lập thực thi một quy chế quản trị (posture) phối hợp với nhau

> **EN:**
> - Choose your governance posture, including whether one posture covers the whole organization, and recognize the signals that it doesn’t fit

**VI:** - Lựa chọn quy chế quản trị của bạn, bao gồm việc xác định xem một quy chế chung có phù hợp cho toàn tổ chức hay không, và nhận biết các dấu hiệu cho thấy quy chế đó không còn phù hợp

> **EN:**
> This is the third of the five decisions, Governance. You’ve decided what Claude can reach. Now you’ll learn about the customizations that change how Claude works, and how those changes can cascade across your organization. Skills, shared setups, and the always-on guidance your organization gives Claude all sit here because they answer one question at different layers: how much of what one member sets up can reach others?

**VI:** Đây là quyết định thứ ba trong năm quyết định: Quản trị (Governance). Bạn đã xác định những gì Claude có thể truy cập. Giờ đây, bạn sẽ tìm hiểu về các tùy chỉnh làm thay đổi cách Claude hoạt động và cách những thay đổi đó có thể lan tỏa khắp tổ chức của bạn. Skills, các thiết lập dùng chung và những hướng dẫn luôn bật (always-on) mà tổ chức cung cấp cho Claude đều nằm ở đây vì chúng cùng trả lời một câu hỏi ở các tầng khác nhau: phần thiết lập của một thành viên có thể tiếp cận đến những người khác ở mức độ nào?

## User customizations and organization instructions
## Tùy chỉnh người dùng và hướng dẫn cấp tổ chức

> **EN:**
> This lesson focuses on three types of customizations. The sections below unpack each one, then take up the posture (your organization’s rule for who may create, share, and scale them) that governs how far they spread.

**VI:** Bài học này tập trung vào ba loại tùy chỉnh. Các phần dưới đây sẽ phân tích từng loại, sau đó đi sâu vào quy chế quản trị (posture — quy tắc của tổ chức về việc ai được phép tạo, chia sẻ và mở rộng quy mô chúng) nhằm kiểm soát phạm vi lan tỏa của các tùy chỉnh này.

> **EN:**
> - **Skills and plugins**
>  A [skill](https://support.claude.com/en/articles/12512176-what-are-skills) is a folder of instructions, scripts, and resources that Claude loads when a task calls for it. In practice it packages a workflow so Claude runs it the same way every time: a first-pass contract reviewer your legal team runs against its own playbook, a summary formatter that writes in your voice, or an incident postmortem in your template. With a skill, Claude already knows your conventions, so nobody re-explains them in every conversation.
>  A [plugin](https://support.claude.com/en/articles/13837440-use-plugins-in-claude) bundles skills with other components (connectors, sub-agents) so a whole toolkit installs at once; the same posture covers skills and plugins, so the rest of this lesson says “customizations” for the family. A plugin can’t give a member a connector or capability their groups don’t include; it works with what’s already there.

**VI:** - **Skills và plugins**
 Một [skill](https://support.claude.com/en/articles/12512176-what-are-skills) là một thư mục chứa các hướng dẫn, script và tài nguyên mà Claude nạp vào khi tác vụ cần đến. Trên thực tế, nó đóng gói một quy trình làm việc (workflow) để Claude thực hiện nhất quán mọi lúc: chẳng hạn như trình rà soát hợp đồng bước đầu mà đội ngũ pháp lý chạy theo bộ quy chuẩn riêng, công cụ định dạng bản tóm tắt theo văn phong của bạn, hoặc mẫu báo cáo phân tích sự cố (postmortem) theo đúng template của tổ chức. Nhờ có skill, Claude đã nắm sẵn các quy ước của bạn, nên không ai phải giải thích lại chúng trong mỗi cuộc hội thoại.
 Một [plugin](https://support.claude.com/en/articles/13837440-use-plugins-in-claude) đóng gói các skills cùng với những thành phần khác (connectors, subagents) để cài đặt trọn bộ công cụ cùng một lúc; cùng một quy chế quản trị sẽ áp dụng cho cả skills và plugins, vì vậy phần còn lại của bài học sẽ dùng thuật ngữ “tùy chỉnh” (customizations) để chỉ chung nhóm này. Một plugin không thể cấp cho thành viên một connector hay tính năng (capability) mà nhóm (group) của họ chưa được cấp quyền; nó chỉ hoạt động trên những gì đã có sẵn.

> **EN:**
> - **Projects**
>  A [project](https://support.claude.com/en/articles/9517075-what-are-projects) is a workspace with its own context and files, which persist for everyone working in it. Projects sharing decides whether a project one member builds can be shared with others in your organization, and how widely. Turning “Public projects” off makes every public project private, so anyone who wasn’t added to one loses access. No one can make a new one public, though sharing with named people or groups continues. Sharing a project with a group is in beta, so the granularity you see may differ from another organization’s; the setting itself is the posture choice.

**VI:** - **Projects**
 Một [project](https://support.claude.com/en/articles/9517075-what-are-projects) là một không gian làm việc có ngữ cảnh (context) và tệp tin riêng, được lưu giữ xuyên suốt cho tất cả mọi người cùng làm việc trong đó. Thiết lập chia sẻ Projects quyết định xem một project do thành viên tạo ra có thể được chia sẻ với những người khác trong tổ chức hay không và ở phạm vi rộng đến đâu. Khi tắt tùy chọn “Public projects”, mọi project công khai sẽ chuyển sang chế độ riêng tư, đồng nghĩa những người chưa được thêm vào project sẽ mất quyền truy cập. Không ai có thể tạo mới một project công khai nữa, dù việc chia sẻ với các cá nhân hoặc nhóm (group) được chỉ định vẫn tiếp tục hoạt động. Tính năng chia sẻ project với một nhóm hiện đang ở giai đoạn beta, nên mức độ chi tiết bạn thấy có thể khác với tổ chức khác; bản thân thiết lập này chính là lựa chọn quy chế quản trị của bạn.

> **EN:**
> - **Organization instructions**
>  [Organization instructions](https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide) are a block of guidance included in your members’ conversations with Claude on the surfaces that support it: your organization’s always-on context. Use it to give Claude standing facts and standing instructions: who your organization is and how it’s structured, the tone for customer-facing writing, or a rule for every session, such as citing the source document whenever Claude quotes internal material. Pluto’s version appears later in this lesson.

**VI:** - **Organization instructions**
 [Organization instructions](https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide) (Hướng dẫn cấp tổ chức) là một khối nội dung chỉ dẫn được tự động đính kèm vào các cuộc hội thoại của thành viên với Claude trên những nền tảng (surfaces) có hỗ trợ: đây chính là ngữ cảnh luôn bật của tổ chức bạn. Hãy dùng tính năng này để cung cấp cho Claude các thông tin cố định và quy tắc thường trực: tổ chức của bạn là ai và có cơ cấu ra sao, giọng điệu khi viết tài liệu hướng tới khách hàng, hoặc một quy tắc cho mọi phiên làm việc, chẳng hạn như yêu cầu trích dẫn tài liệu nguồn mỗi khi Claude dẫn lại tư liệu nội bộ. Phiên bản của Pluto sẽ xuất hiện ở phần sau của bài học này.

## Why customizations need governance
## Tại sao các tùy chỉnh cần được quản trị

> **EN:**
> The ability to share customization adds real value to members’ experience of working with Claude. A skill one member builds can codify a workflow a team already runs, so it spreads in a form that is more uniform and often faster and higher quality. Members can also build workflows that didn’t exist before Claude and scale those across your organization.

**VI:** Khả năng chia sẻ tùy chỉnh mang lại giá trị thực tiễn rõ rệt cho trải nghiệm làm việc với Claude của các thành viên. Một skill do một thành viên xây dựng có thể chuẩn hóa quy trình mà đội ngũ đang vận hành, giúp nó lan tỏa dưới dạng đồng nhất hơn, thường nhanh hơn và đạt chất lượng cao hơn. Các thành viên cũng có thể tạo ra những quy trình chưa từng tồn tại trước khi có Claude và nhân rộng chúng trên toàn tổ chức.

> **EN:**
> The flip side is sprawl: left ungoverned, your organization could end up with tens of near-duplicate skills, untested workflows spreading to teams that assume they were reviewed, or sensitive data made accessible by sharing a project organization-wide. Governance is how you keep the spread deliberate, and deciding who you allow to make and scale customizations is the heart of it.

**VI:** Mặt trái của việc này là sự bùng phát mất kiểm soát (sprawl): nếu không được quản trị, tổ chức của bạn có thể rơi vào tình trạng có hàng chục skills gần như trùng lặp, các quy trình chưa qua kiểm thử lan sang những đội nhóm cứ ngỡ chúng đã được thẩm định, hoặc dữ liệu nhạy cảm bị lộ quyền truy cập do một project được chia sẻ toàn tổ chức. Quản trị là cách bạn kiểm soát sự lan tỏa một cách có chủ đích, và trọng tâm của nó là quyết định xem bạn cho phép ai tạo mới và nhân rộng các tùy chỉnh.

> **EN:**
> Governance comes down to three questions:

**VI:** Việc quản trị xoay quanh ba câu hỏi cốt lõi:

> **EN:**
> - What customizations are allowed to do when they run?

**VI:** - Các tùy chỉnh được phép làm gì khi chúng chạy?

> **EN:**
> - Who can create them, and who can use them?

**VI:** - Ai có thể tạo chúng, và ai có thể sử dụng chúng?

> **EN:**
> - How do they move from the member who built them to everyone else?

**VI:** - Chúng được chuyển từ thành viên xây dựng đến những người khác bằng cách nào?

## What customizations can do when they run
## Những gì các tùy chỉnh có thể làm khi chạy

> **EN:**
> What a skill is allowed to do when it runs depends on capabilities: some skills run code, some search the web, some read files. A skill only runs when the capability it needs is on, so when you enable a capability, check both toggles together: the capability and the skills your teams will rely on that need it. Skills require code execution: in Organization settings you turn on the Cloud code execution and file creation setting (some consoles still show it as Code execution and file creation) as well as Skills before members can use a skill at all. Leave a capability a skill depends on switched off organization-wide and the skill your finance team wants (say, a research summarizer) won’t be available at all.

**VI:** Những gì một skill được phép thực hiện khi chạy phụ thuộc vào các tính năng (capabilities) được bật: một số skills chạy code, số khác tìm kiếm web hoặc đọc tệp tin. Một skill chỉ chạy được khi tính năng mà nó cần đang ở trạng thái bật, vì vậy khi kích hoạt một tính năng, hãy kiểm tra đồng thời cả hai nút bật/tắt: tính năng đó và các skills mà đội ngũ của bạn cần dùng có phụ thuộc vào nó. Skills yêu cầu quyền thực thi code: trong Organization settings, bạn cần bật thiết lập Cloud code execution and file creation (một số bảng điều khiển vẫn hiển thị là Code execution and file creation) cùng với Skills trước khi thành viên có thể sử dụng bất kỳ skill nào. Nếu bạn tắt một tính năng mà skill phụ thuộc trên toàn tổ chức, skill mà đội ngũ tài chính muốn dùng (ví dụ: công cụ tóm tắt nghiên cứu) sẽ hoàn toàn không khả dụng.

## Who can create and use them
## Ai có thể tạo và sử dụng chúng

> **EN:**
> Whether members can create and use skills is an organization-wide setting. It’s one of the handful of settings that sit above your groups rather than attaching to one, though a custom role’s Create skills capability decides who can build, and its sharing capabilities decide who can share. Distribution can attach to a group, though: a skill bundled into a plugin can be assigned to a specific group, so only that group sees it.

**VI:** Việc thành viên có thể tạo và sử dụng skills hay không là một thiết lập cấp toàn tổ chức. Đây là một trong số ít các thiết lập nằm ở tầng cao hơn các nhóm (groups) thay vì gắn vào một nhóm cụ thể, mặc dù quyền Create skills của một vai trò tùy chỉnh (custom role) sẽ quyết định ai được phép xây dựng, còn các quyền chia sẻ của vai trò đó sẽ quyết định ai được phép chia sẻ. Tuy nhiên, việc phân phối vẫn có thể gắn với từng nhóm: một skill được đóng gói vào plugin có thể được gán cho một nhóm cụ thể, nhờ đó chỉ nhóm đó mới nhìn thấy nó.

## How they move to everyone else
## Cách chúng đến tay những người khác

> **EN:**
> How a skill spreads is governed by four separate distribution controls, which make up your posture:

**VI:** Cách một skill lan tỏa được kiểm soát bởi bốn cơ chế phân phối riêng biệt, tạo nên quy chế quản trị của bạn:

> **EN:**
> - **Owner provisioning**: an Owner uploads a skill and it reaches every member’s skills list, enabled by default (members can toggle it off for themselves). Only Owners, and anyone whose role has Libraries set to “Can manage”, can add or remove these.

**VI:** - **Cấp phát bởi Owner (Owner provisioning)**: Owner tải lên một skill và nó sẽ xuất hiện trong danh sách skills của mọi thành viên ở trạng thái bật mặc định (thành viên có thể tự tắt đối với tài khoản của mình). Chỉ các Owner, và bất kỳ ai có vai trò được đặt quyền Libraries là “Can manage”, mới có thể thêm hoặc xóa những skills này.

> **EN:**
> - **Skill sharing (on by default unless your organization has set a skills preference)**: members share a skill, or a plugin they made, directly with specific colleagues, who can use it but not edit it.

**VI:** - **Chia sẻ Skill (Skill sharing — bật mặc định trừ khi tổ chức của bạn đã thiết lập tùy chọn riêng cho skills)**: thành viên chia sẻ trực tiếp một skill hoặc plugin do họ tạo với những đồng nghiệp cụ thể; người nhận có thể sử dụng nhưng không thể chỉnh sửa.

> **EN:**
> - **Share with groups (off by default)**: members share a skill or plugin with an entire group that has “Share resources with this group” on.

**VI:** - **Chia sẻ với nhóm (Share with groups — tắt mặc định)**: thành viên chia sẻ một skill hoặc plugin với toàn bộ một nhóm có bật thiết lập “Share resources with this group”.

> **EN:**
> - **Publishing (“Off”, “Requires review”, or “Open”)**: members submit a skill or plugin to the organization library, where it can reach the whole organization (at review, the approver chooses whether everyone or specific groups get it). With “Off”, members can’t submit, though Owners can still add skills for the whole organization directly. With “Requires review”, each submission and each later version waits for an Owner, or anyone whose role has Libraries set to “Can manage”, to approve it; no one can approve their own. With “Open”, submissions can publish without review. If no one in your organization has chosen a Publishing value, a default applies, and it isn’t the same for every organization, so check which one you have.

**VI:** - **Xuất bản (Publishing — “Off”, “Requires review”, hoặc “Open”)**: thành viên gửi một skill hoặc plugin lên thư viện tổ chức (organization library), nơi nó có thể tiếp cận toàn bộ tổ chức (khi xét duyệt, người phê duyệt sẽ chọn cấp cho tất cả mọi người hay chỉ các nhóm cụ thể). Với “Off”, thành viên không thể gửi lên, dù Owner vẫn có thể trực tiếp thêm skills cho toàn tổ chức. Với “Requires review”, mỗi lần gửi và mỗi phiên bản cập nhật sau đó đều phải chờ Owner, hoặc người có vai trò đặt quyền Libraries là “Can manage”, phê duyệt; không ai được tự phê duyệt bản gửi của chính mình. Với “Open”, các bản gửi có thể xuất bản ngay mà không cần xét duyệt. Nếu chưa ai trong tổ chức của bạn chọn giá trị cho Publishing, hệ thống sẽ áp dụng một giá trị mặc định và giá trị này không giống nhau ở mọi tổ chức, vì vậy hãy kiểm tra xem tổ chức bạn đang dùng mức nào.

## Pluto’s governance
## Mô hình quản trị của Pluto

> **EN:**
> Pluto runs a split posture: members in most groups build freely and share within their group, and anything headed beyond the group goes through a named reviewer in that group; Payments & Trust runs tighter, so nothing built there is shared at all until it’s approved (approve-first), a rule Pluto enforces through its reviewer and its policy; a custom role can also switch off skill sharing and project sharing for one group’s members, if you want the product to hold part of a rule like this. Pluto’s organization instructions name Pluto, its five business units, and its house style for customer-facing writing. They read: “You are assisting Pluto, a fintech with five business units: Retail, B2B, Payments & Trust, Platform, and Ops. Customer-facing writing is plain and short, in Pluto’s house style.”

**VI:** Pluto áp dụng một quy chế quản trị phân tách (split posture): thành viên ở hầu hết các nhóm có thể tự do xây dựng và chia sẻ trong phạm vi nhóm của mình, còn bất kỳ tùy chỉnh nào muốn đưa ra ngoài nhóm đều phải qua một người xét duyệt (reviewer) được chỉ định trong nhóm đó; riêng nhóm Payments & Trust áp dụng chặt chẽ hơn, nên mọi thứ được tạo ở đây hoàn toàn không được chia sẻ cho đến khi được phê duyệt (approve-first), một quy tắc mà Pluto thực thi thông qua người xét duyệt và chính sách nội bộ; một vai trò tùy chỉnh (custom role) cũng có thể tắt tính năng chia sẻ skill và chia sẻ project đối với thành viên của một nhóm nếu bạn muốn hệ thống trực tiếp ràng buộc một phần quy tắc như vậy. Phần Organization instructions của Pluto nêu rõ tên Pluto, năm đơn vị kinh doanh và văn phong chuẩn khi viết cho khách hàng. Nội dung như sau: “Bạn đang hỗ trợ Pluto, một công ty fintech với năm đơn vị kinh doanh: Retail, B2B, Payments & Trust, Platform và Ops. Văn phong viết cho khách hàng cần rõ ràng, ngắn gọn, theo đúng phong cách chuẩn của Pluto.”

> **EN:**
> The interactive widget below follows one skill through the build-review-publish loop: switch between the postures — Pluto’s open build with reviewed spread for most groups, approve-first for Payments & Trust — and watch where the review gate sits.

**VI:** Tiện ích tương tác dưới đây theo dõi một skill đi qua vòng lặp xây dựng – xét duyệt – xuất bản: hãy chuyển đổi giữa các quy chế quản trị — chế độ tự do xây dựng kèm xét duyệt khi lan tỏa của Pluto cho hầu hết các nhóm, và chế độ phê duyệt trước (approve-first) cho Payments & Trust — để quan sát vị trí đặt cổng xét duyệt (review gate).

> **EN:**
> **Switch the posture** and watch where the review gate sits and which Skill it stops.

**VI:** **Chuyển đổi quy chế quản trị** và quan sát vị trí đặt cổng xét duyệt cũng như Skill nào bị chặn lại.

> **EN:**
> Open build, reviewed spread · Pluto (most groups)Approve-first · Payments & TrustCentralizedFully open

**VI:** Tự do xây dựng, lan tỏa có xét duyệt · Pluto (hầu hết các nhóm) | Phê duyệt trước · Payments & Trust | Tập trung hóa | Hoàn toàn mở

> **EN:**
> Skill

**VI:** Skill

> **EN:**
> BuildAny member

**VI:** Xây dựng · Bất kỳ thành viên nào

> **EN:**
> VetAny member

**VI:** Kiểm tra sơ bộ · Bất kỳ thành viên nào

> **EN:**
> PromoteNamed reviewer

**VI:** Đề xuất mở rộng · Người xét duyệt được chỉ định

> **EN:**
> SpreadAny member

**VI:** Lan tỏa · Bất kỳ thành viên nào

> **EN:**
> Review gate

**VI:** Cổng xét duyệt

> **EN:**
> notes-formatterbuilt by a member

**VI:** notes-formatter · do một thành viên xây dựng

> **EN:**
> pricing-helperbuilt by a member

**VI:** pricing-helper · do một thành viên xây dựng

> **EN:**
> customer-data-lookupbuilt by a member · reaches regulated data

**VI:** customer-data-lookup · do một thành viên xây dựng · tiếp cận dữ liệu thuộc diện quản lý

> **EN:**
> Sent back for changes

**VI:** Trả lại để chỉnh sửa

> **EN:**
> refund-handlerbuilt by a member

**VI:** refund-handler · do một thành viên xây dựng

> **EN:**
> **Passed this stage**Stopped at the gate**Never reached

**VI:** **Đã qua giai đoạn này** · Bị chặn tại cổng xét duyệt · **Chưa từng đạt tới**

## 1 · Your decision
## 1 · Quyết định của bạn

> **EN:**
> Your customization posture: how freely do members create and share skills, plugins, and projects, and does one posture cover the whole organization?

**VI:** Chính sách tùy biến của bạn: các thành viên được tự do tạo và chia sẻ skill, plugin và project đến mức nào, và liệu một chính sách duy nhất có phù hợp cho toàn bộ tổ chức hay không?

## 2 · The choices you can make
## 2 · Các lựa chọn dành cho bạn

> **EN:**
> There isn’t a single posture most companies share here; the posture tracks how your company already handles the tools its own people build. Three postures cover most cases:

**VI:** Không có một chính sách chung nào mà hầu hết các công ty đều áp dụng ở đây; chính sách này sẽ đi theo cách công ty bạn đang quản lý các công cụ do chính nhân sự nội bộ xây dựng. Ba mô hình chính sách sau bao quát hầu hết các trường hợp:

> **EN:**
> | | **The choice** | | **When you’d choose it** | | **What it means and the impact it has** | |

**VI:** | | **Lựa chọn** | | **Khi nào nên chọn** | | **Ý nghĩa và tác động** | |

> **EN:**
> | | **Open build, reviewed spread** | | You want members to experiment and build freely, and you have a CoE or champions group that can vet what spreads beyond the builder. | | Anyone can build customizations for themselves, but promoting one to the whole organization goes through a review first. Members keep experimenting freely, and with Publishing set to Requires review, nothing a member submits reaches the organization library until a reviewer approves it.**Settings**: Skill sharing on, Publishing set to Requires review. | |

**VI:** | | **Tự do xây dựng, kiểm duyệt khi phổ biến** | | Bạn muốn các thành viên thoải mái thử nghiệm và xây dựng, đồng thời bạn có một nhóm CoE (Center of Excellence) hoặc nhóm tiên phong đủ năng lực thẩm định những gì được lan tỏa ra ngoài phạm vi người tạo. | | Ai cũng có thể tự xây dựng các tùy biến cho riêng mình, nhưng việc đưa một tùy biến lên phạm vi toàn tổ chức phải trải qua khâu kiểm duyệt trước. Các thành viên vẫn tiếp tục thử nghiệm tự do, và khi Publishing được đặt thành Requires review, mọi nội dung thành viên gửi lên sẽ chưa thể vào thư viện tổ chức cho đến khi có người kiểm duyệt phê duyệt.**Cài đặt**: Bật Skill sharing, đặt Publishing thành Requires review. | |

> **EN:**
> | | **Centralized** | | A staffed central team already owns how the tools your people build get made and scaled, and you want Claude customizations to run through it. | | A staffed team builds and vets everything; members install from what is published to the organization. Everything in use meets your standards; the trade is slower spread.**Settings**: Skill sharing off, Publishing set to Off; Owner provisioning only. | |

**VI:** | | **Tập trung** | | Bạn đã có sẵn một đội ngũ chuyên trách quản lý quy trình tạo lập và mở rộng các công cụ nội bộ, và bạn muốn các tùy biến Claude cũng đi theo quy trình đó. | | Một đội ngũ chuyên trách sẽ xây dựng và thẩm định toàn bộ; các thành viên chỉ cài đặt từ những gì đã được phát hành cho tổ chức. Mọi thứ đưa vào sử dụng đều đáp ứng đúng tiêu chuẩn của bạn; đánh đổi lại là tốc độ lan tỏa chậm hơn.**Cài đặt**: Tắt Skill sharing, đặt Publishing thành Off; chỉ Owner mới có quyền cấp phát. | |

> **EN:**
> | | **Fully open** | | A small or high-trust organization where members would sanity-check each other’s work anyway and formal review would only slow them down. | | Anyone builds, shares, and installs; vetting is social rather than procedural. Nothing gates the spread.**Settings**: all sharing on, Publishing set to Open. | |

**VI:** | | **Mở hoàn toàn** | | Phù hợp với tổ chức quy mô nhỏ hoặc có mức độ tin cậy cao, nơi các thành viên vốn tự kiểm tra chéo công việc của nhau và quy trình kiểm duyệt chính thức chỉ làm chậm tiến độ. | | Bất kỳ ai cũng có thể xây dựng, chia sẻ và cài đặt; việc thẩm định dựa trên sự tin cậy giữa các thành viên thay vì quy trình bắt buộc. Không có rào cản nào chặn việc phổ biến.**Cài đặt**: Bật toàn bộ tính năng chia sẻ, đặt Publishing thành Open. | |

## 3 · If you change this later
## 3 · Nếu bạn thay đổi lựa chọn này sau này

> **EN:**
> Most posture settings are freely reversible: change one and it applies from that point, with no undo work. The two directions aren’t equal, though. Loosening is free — allow more building and sharing, and members gain room. Tightening is the direction to be deliberate about, and two settings behave in opposite ways. Turning off “Public projects” reaches what is already there: public projects become private, and they stay private if you turn it back on. A stricter Publishing setting doesn’t remove anything already published, which stays in the organization library until an Owner removes it, so review the skills in heavy use against the new rule and remove any that don’t meet it.

**VI:** Hầu hết các thiết lập chính sách đều có thể đảo ngược dễ dàng: chỉ cần thay đổi một thiết lập và nó sẽ áp dụng từ thời điểm đó trở đi mà không cần thao tác hoàn tác thủ công. Tuy nhiên, hai chiều thay đổi không tác động giống nhau. Nới lỏng thì hoàn toàn thoải mái — cho phép xây dựng và chia sẻ nhiều hơn thì thành viên sẽ có thêm không gian sáng tạo. Siết chặt mới là chiều bạn cần cân nhắc kỹ lưỡng, và có hai thiết lập hoạt động theo hướng trái ngược nhau. Việc tắt “Public projects” sẽ tác động ngược lên các project đang có sẵn: các project công khai sẽ chuyển thành riêng tư, và chúng vẫn giữ trạng thái riêng tư ngay cả khi bạn bật lại tính năng này. Ngược lại, một thiết lập Publishing chặt chẽ hơn sẽ không xóa bất kỳ nội dung nào đã được phát hành trước đó — chúng vẫn nằm trong thư viện tổ chức cho đến khi Owner gỡ bỏ — vì vậy bạn cần rà soát các skill đang được sử dụng phổ biến theo quy định mới và gỡ bỏ những skill không đạt chuẩn.

## Set up resources
## Tài nguyên thiết lập

> **EN:**
> When you’ve made the call, the create-and-share settings, code execution, projects sharing, and organization instructions live in Organization settings.

**VI:** Khi bạn đã đưa ra quyết định, các thiết lập về tạo và chia sẻ, thực thi mã (code execution), chia sẻ project và chỉ dẫn cấp tổ chức (organization instructions) đều nằm trong phần Organization settings.

> **EN:**
> - **[What are skills?](https://support.claude.com/en/articles/12512176-what-are-skills)**: what a skill is and does from the member side, before you set the posture that governs them.

**VI:** - **[Skill là gì?](https://support.claude.com/en/articles/12512176-what-are-skills)**: giải thích skill là gì và hoạt động ra sao từ góc độ thành viên, trước khi bạn thiết lập chính sách quản trị cho chúng.

> **EN:**
> - **[Provision and manage skills for your organization](https://support.claude.com/en/articles/13119606-provision-and-manage-skills-for-your-organization)**: creating, enabling, and governing skills, including the organization-wide sharing and Publishing settings you set here.

**VI:** - **[Cấp phát và quản lý skill cho tổ chức của bạn](https://support.claude.com/en/articles/13119606-provision-and-manage-skills-for-your-organization)**: hướng dẫn tạo, kích hoạt và quản trị skill, bao gồm các thiết lập chia sẻ toàn tổ chức và Publishing mà bạn cấu hình tại đây.

> **EN:**
> - **[What are projects?](https://support.claude.com/en/articles/9517075-what-are-projects)**: what a project is and holds, so you can decide how far it should share.

**VI:** - **[Project là gì?](https://support.claude.com/en/articles/9517075-what-are-projects)**: tìm hiểu project là gì và chứa những gì, giúp bạn quyết định phạm vi chia sẻ phù hợp.

> **EN:**
> - **[Manage project visibility and sharing](https://support.claude.com/en/articles/9519189-manage-project-visibility-and-sharing)**: the project-sharing settings that live in Organization settings.

**VI:** - **[Quản lý quyền hiển thị và chia sẻ project](https://support.claude.com/en/articles/9519189-manage-project-visibility-and-sharing)**: các thiết lập chia sẻ project nằm trong Organization settings.

> **EN:**
> - **[Control project sharing for your organization](https://support.claude.com/en/articles/9927533-control-project-sharing-for-your-organization)**: what turning “Share projects” or “Public projects” off does, and how to set project sharing by role.

**VI:** - **[Kiểm soát chia sẻ project cho tổ chức của bạn](https://support.claude.com/en/articles/9927533-control-project-sharing-for-your-organization)**: tác động khi tắt “Share projects” hoặc “Public projects”, và cách thiết lập quyền chia sẻ project theo vai trò.

> **EN:**
> - **[Set organization instructions](https://support.claude.com/en/articles/14546867-set-organization-instructions)**: where the instructions live, who can set them, and the character limit.

**VI:** - **[Thiết lập chỉ dẫn cấp tổ chức](https://support.claude.com/en/articles/14546867-set-organization-instructions)**: vị trí thiết lập các chỉ dẫn, ai có quyền cấu hình và giới hạn ký tự.

> **EN:**
> - **[Claude Enterprise consumption guide](https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide)**: the organization instructions section: the standing guidance every conversation carries.

**VI:** - **[Hướng dẫn sử dụng Claude Enterprise](https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide)**: phần organization instructions — những chỉ dẫn thường trực đi kèm trong mọi cuộc hội thoại.

> **EN:**
> - **[Scaling workflows with Claude Cowork at your organization](https://academy.claude.com/tutorials/scaling-workflows-with-claude-cowork-at-your-organization)**: what scaled sharing looks like in practice, from the Claude tutorial library.

**VI:** - **[Mở rộng quy trình làm việc với Claude Cowork tại tổ chức của bạn](https://academy.claude.com/tutorials/scaling-workflows-with-claude-cowork-at-your-organization)**: mô hình chia sẻ quy mô lớn trong thực tế, từ thư viện hướng dẫn của Claude.

## Lesson activity
## Hoạt động bài học

> **EN:**
> **What to bring your governance owner and your security lead**: the posture you chose, the reviewer for customizations before they spread organization-wide and for which groups, and whether code execution stays on and for whom. If the posture isn’t yours alone to set, this is the brief for them.

**VI:** **Những nội dung cần trao đổi với người phụ trách quản trị (governance owner) và trưởng bộ phận bảo mật (security lead)**: chính sách bạn đã chọn, ai là người kiểm duyệt các tùy biến trước khi phổ biến toàn tổ chức và áp dụng cho những nhóm nào, cũng như việc có bật thực thi mã (code execution) hay không và dành cho đối tượng nào. Nếu bạn không phải người duy nhất có quyền quyết định chính sách này, đây chính là bản tóm tắt để trình bày với họ.

> **EN:**
> Before you record a posture, check it against three questions you can already answer:

**VI:** Trước khi ghi nhận chính sách, hãy đối chiếu với ba câu hỏi mà bạn đã có thể tự trả lời ngay lúc này:

> **EN:**
> - Which of the three postures matches how your company handles the tools its own people build today, and does any regulated group need a tighter posture than the rest?

**VI:** - Chính sách nào trong ba lựa chọn phù hợp nhất với cách công ty bạn đang quản lý các công cụ do nhân sự nội bộ tự xây dựng hiện nay, và liệu có nhóm bộ phận chịu quy định nghiêm ngặt nào cần áp dụng chính sách chặt chẽ hơn phần còn lại không?

> **EN:**
> - If your posture has a review gate, who is the reviewer, and for which groups?

**VI:** - Nếu chính sách của bạn có khâu kiểm duyệt, ai sẽ là người kiểm duyệt và phụ trách cho những nhóm nào?

> **EN:**
> - What should your organization instructions say: the two or three lines every conversation should carry about who you are and the standards Claude should follow?

**VI:** - Phần chỉ dẫn cấp tổ chức nên viết gì: hai hoặc ba dòng mà mọi cuộc hội thoại cần mang theo để giới thiệu tổ chức của bạn là ai và những tiêu chuẩn mà Claude cần tuân thủ?

> **EN:**
> → Record this in the work-along companion, section Lesson 8.

**VI:** → Ghi lại nội dung này vào tài liệu thực hành đi kèm (work-along companion), mục Lesson 8.

## Downloads
## Tài liệu tải xuống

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
> Members can now build and share within the bounds you set. The next module, Spend, turns to what that activity costs: where spend caps sit across your organization, and who owns each one when a member reaches it.

**VI:** Giờ đây, các thành viên đã có thể xây dựng và chia sẻ trong phạm vi bạn thiết lập. Học phần tiếp theo, Chi tiêu (Spend), sẽ chuyển sang khía cạnh chi phí của các hoạt động đó: nơi đặt các hạn mức chi tiêu (spend cap) trong toàn tổ chức và ai là người xử lý khi một thành viên chạm ngưỡng hạn mức.
