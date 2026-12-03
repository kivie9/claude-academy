# 6.1 — Visibility: what you can measure
**Tiêu đề (VI):** Khả năng giám sát: những gì bạn có thể đo lường
- **Khóa học:** Deploying Claude Enterprise with Confidence: The five decisions that shape your rollout · **Chương 6:** Visibility
- **Link bài học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence/488169
- **Bản tiếng Anh nguyên gốc:** [`01-visibility-what-you-can-measure.en.md`](./01-visibility-what-you-can-measure.en.md)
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
> - Explain what the Compliance API records, what it doesn’t, and how it differs from audit logs and full data exports

**VI:** - Giải thích được những gì Compliance API ghi lại, những gì nó không ghi, và sự khác biệt giữa nó với audit log (nhật ký kiểm toán) và tính năng xuất toàn bộ dữ liệu

> **EN:**
> - Decide whether to route OpenTelemetry export to your observability stack as an operational complement to the Compliance API

**VI:** - Quyết định xem có nên định tuyến dữ liệu xuất OpenTelemetry tới hệ thống observability của bạn để bổ sung góc độ vận hành cho Compliance API hay không

> **EN:**
> - Choose a retention window matched to your existing data policy and propose inference hooks for content that shouldn’t reach Claude at all

**VI:** - Lựa chọn thời hạn lưu trữ (retention window) phù hợp với chính sách dữ liệu hiện có của bạn và đề xuất sử dụng inference hook cho những nội dung hoàn toàn không nên gửi tới Claude

> **EN:**
> This is the fifth of the five decisions, Visibility. You’ve set what your rollout costs. This lesson covers visibility: the three pieces (the Compliance API, OpenTelemetry, and retention) and the one decision among them that’s hard to walk back.

**VI:** Đây là quyết định thứ năm trong năm quyết định: Khả năng giám sát (Visibility). Bạn đã thiết lập xong chi phí cho đợt triển khai của mình. Bài học này trình bày về khả năng giám sát: ba thành phần chính (Compliance API, OpenTelemetry và thời hạn lưu trữ) cùng một quyết định trong số đó rất khó đảo ngược.

## What visibility is for
## Mục đích của khả năng giám sát

> **EN:**
> The first four decisions you made configure what Claude does. Visibility is how you determine whether they’re working. Visibility also lets you answer specific after-the-fact questions with evidence: Which members touched a particular account? What did Claude produce in a sensitive conversation? How long is that conversation kept? These answers can only come from records you were already keeping.

**VI:** Bốn quyết định đầu tiên bạn đưa ra dùng để cấu hình cách Claude hoạt động. Khả năng giám sát là cách bạn xác định xem các cấu hình đó có đang phát huy hiệu quả hay không. Khả năng giám sát cũng giúp bạn trả lời các câu hỏi cụ thể sau khi sự việc xảy ra dựa trên bằng chứng xác thực: Những thành viên nào đã thao tác với một tài khoản cụ thể? Claude đã tạo ra nội dung gì trong một cuộc hội thoại nhạy cảm? Cuộc hội thoại đó được lưu giữ trong bao lâu? Những câu trả lời này chỉ có thể lấy từ các bản ghi mà bạn đã chủ động lưu lại trước đó.

> **EN:**
> That’s why you set visibility up before members get access, not after: the stretch between first access and the day you turn recording on leaves gaps in the record that can’t be filled in later. Three pieces give you the coverage: the Compliance API (conversation content, plus audit log events), OpenTelemetry (how the surfaces are running), and retention (how long content is kept). Some of that record is captured only while the Compliance API is on: activity feed events, and transcripts of sessions on members’ machines, such as Cowork and Claude Code.

**VI:** Đó là lý do bạn cần thiết lập khả năng giám sát trước khi cấp quyền truy cập cho các thành viên, chứ không phải sau đó: khoảng thời gian từ lúc truy cập lần đầu đến ngày bạn bật tính năng ghi nhận sẽ để lại những khoảng trống trong bản ghi mà sau này không thể bù đắp được. Ba thành phần mang lại phạm vi bao phủ cho bạn gồm: Compliance API (nội dung hội thoại kèm theo các sự kiện audit log), OpenTelemetry (tình trạng vận hành của các bề mặt sử dụng) và chính sách lưu trữ (thời gian lưu giữ nội dung). Một phần dữ liệu trong bản ghi đó chỉ được thu thập khi Compliance API đang bật: các sự kiện trên activity feed (bảng tin hoạt động) và bản ghi phiên làm việc (transcript) trên máy của thành viên, chẳng hạn như Cowork và Claude Code.

## The Compliance API: your record of conversation content
## Compliance API: bản ghi nội dung hội thoại của bạn

> **EN:**
> The Compliance API is the content-carrying record. It covers Claude chat and extends to Cowork and Claude Code sessions on your organization’s existing Compliance Access Key and settings, so there is nothing extra to integrate. Check which plans it’s available on in the help center’s [Compliance API article](https://support.claude.com/en/articles/13015708-access-the-compliance-api), and which apps’ sessions it records in [Retrieve session transcripts](https://platform.claude.com/docs/en/manage-claude/compliance-sessions) on Claude Platform Docs. It carries activity feed events, chat data, and file content, so it can answer “what was said” and “what was shared,” not just “who logged in when.” Whether it meets a specific legal or regulatory requirement is your legal and compliance owners’ call. Integrate it with the CASB, DLP, eDiscovery, and SIEM tools you already run — many of those vendors have built integrations on the Compliance API, listed in [Get started with Claude Compliance API integrations](https://support.claude.com/en/articles/15167101-get-started-with-claude-compliance-api-integrations).

**VI:** Compliance API là bản ghi chứa nội dung. Nó bao phủ Claude chat và mở rộng sang các phiên Cowork và Claude Code dựa trên Compliance Access Key cùng các thiết lập hiện có của tổ chức bạn, nên không cần tích hợp thêm gì khác. Hãy kiểm tra các gói dịch vụ hỗ trợ tính năng này trong [bài viết về Compliance API](https://support.claude.com/en/articles/13015708-access-the-compliance-api) trên trung tâm trợ giúp, và xem phiên của những ứng dụng nào được ghi lại trong mục [Retrieve session transcripts](https://platform.claude.com/docs/en/manage-claude/compliance-sessions) trên Claude Platform Docs. API này chứa các sự kiện activity feed, dữ liệu trò chuyện và nội dung tệp, nhờ vậy nó có thể trả lời “đã nói những gì” và “đã chia sẻ những gì”, chứ không chỉ “ai đã đăng nhập lúc nào”. Việc dữ liệu này có đáp ứng một yêu cầu pháp lý hay quy định cụ thể nào không sẽ do bộ phận pháp chế và tuân thủ của bạn quyết định. Hãy tích hợp nó với các công cụ CASB, DLP, eDiscovery và SIEM mà bạn đang vận hành — nhiều nhà cung cấp trong số đó đã xây dựng sẵn tích hợp trên nền Compliance API, được liệt kê trong bài viết [Bắt đầu với các tích hợp Claude Compliance API](https://support.claude.com/en/articles/15167101-get-started-with-claude-compliance-api-integrations).

> **EN:**
> The Compliance API is easy to confuse with two other records:

**VI:** Compliance API rất dễ bị nhầm lẫn với hai loại bản ghi khác:

> **EN:**
> - **Audit logs are metadata-only.** They record events (who did what when: admin and member actions) with no prompts and no completions. The Compliance API includes audit log events too, so one record carries both, but the distinction still matters: when someone asks for content, metadata alone is the wrong answer.

**VI:** - **Audit log chỉ chứa metadata.** Chúng ghi lại các sự kiện (ai đã làm gì, vào lúc nào: thao tác của quản trị viên và thành viên) mà không lưu prompt hay câu trả lời (completion). Compliance API cũng bao gồm cả các sự kiện audit log, nên một bản ghi có thể chứa cả hai, nhưng việc phân biệt vẫn rất quan trọng: khi ai đó yêu cầu xem nội dung, chỉ cung cấp metadata là không đúng trọng tâm.

> **EN:**
> - **Full data exports are a separate Primary Owner capability**, for pulling your organization’s data wholesale rather than reviewing it case by case.

**VI:** - **Xuất toàn bộ dữ liệu (Full data exports) là một chức năng riêng biệt của Primary Owner**, dùng để trích xuất toàn bộ dữ liệu của tổ chức cùng lúc thay vì rà soát theo từng trường hợp cụ thể.

> **EN:**
> The Primary Owner enables the Compliance API. Access keys are scoped when they’re created: a Primary Owner key can cover every organization under the parent, while an Owner key covers that Owner’s organization only. A Primary Owner can also create a key scoped to a single organization (a child of the parent), not only a parent-wide one — scope is a per-key choice at creation, not fixed by role. The decision that matters after that is who reads it: a record no one reviews isn’t actually a control. Many companies already have a place where security logs go (a SIEM or your security tooling’s central collection point) with an owner who reviews them. Route the Compliance API there, and Claude becomes one more source in a review process that already exists.

**VI:** Primary Owner là người bật Compliance API. Phạm vi (scope) của các access key được xác định ngay khi tạo: key của Primary Owner có thể bao phủ mọi tổ chức trực thuộc tổ chức mẹ, trong khi key của Owner chỉ bao phủ riêng tổ chức của Owner đó. Primary Owner cũng có thể tạo một key giới hạn phạm vi cho một tổ chức đơn lẻ (tổ chức con trực thuộc tổ chức mẹ), chứ không bắt buộc phải bao phủ toàn bộ cấp tổ chức mẹ — phạm vi là lựa chọn cho từng key tại thời điểm tạo, chứ không cố định theo vai trò. Quyết định quan trọng tiếp theo là ai sẽ đọc dữ liệu đó: một bản ghi không có ai kiểm tra thì thực chất không phải là một biện pháp kiểm soát. Nhiều công ty đã có sẵn nơi tập trung log bảo mật (như hệ thống SIEM hoặc điểm thu thập trung tâm của bộ công cụ bảo mật) cùng người phụ trách rà soát chúng. Hãy định tuyến Compliance API về đó, và Claude sẽ trở thành một nguồn dữ liệu nữa trong quy trình rà soát vốn đã vận hành sẵn.

## OpenTelemetry: how the surfaces are running
## OpenTelemetry: cách các bề mặt sử dụng đang vận hành

> **EN:**
> OpenTelemetry export sends operational telemetry to your observability stack: usage patterns and performance, and on some surfaces conversation content. Claude Code has a documented opt-in for logging prompts if your engineering team turns it on; by default its telemetry is operational data. In current versions of Claude Desktop, Cowork’s export carries only metadata: prompt text, Claude’s responses, and tool inputs are off by default, and the otlpContentCapture device policy turns them on. Some older versions send that content unless the policy is set to metadata only (see [Cowork monitoring](https://claude.com/docs/cowork/monitoring) for how), and the metadata always includes members’ email addresses and the paths of folders they connect, so filter those in your collector if your organization requires it. Treat OpenTelemetry as “how it’s running,” complementary to the Compliance API’s “what was said,” and optional: the Compliance API, not telemetry, is the record to rely on for content. If your platform team already runs an observability stack, this is a routing task for them.

**VI:** Tính năng xuất OpenTelemetry gửi dữ liệu telemetry (đo lường từ xa) về vận hành tới hệ thống observability của bạn: bao gồm các mẫu hình sử dụng và hiệu năng, và trên một số bề mặt là cả nội dung hội thoại. Claude Code có tùy chọn đăng ký (opt-in) được ghi rõ trong tài liệu để ghi log prompt nếu đội ngũ kỹ thuật của bạn bật nó lên; theo mặc định, telemetry của nó chỉ là dữ liệu vận hành. Trong các phiên bản Claude Desktop hiện tại, dữ liệu xuất của Cowork chỉ mang metadata: văn bản prompt, phản hồi của Claude và đầu vào của tool mặc định bị tắt, và chính sách thiết bị otlpContentCapture sẽ bật chúng lên. Một số phiên bản cũ hơn sẽ gửi cả nội dung đó trừ khi chính sách được đặt thành chỉ gửi metadata (xem [Giám sát Cowork](https://claude.com/docs/cowork/monitoring) để biết cách cấu hình), và phần metadata luôn bao gồm địa chỉ email của thành viên cùng đường dẫn các thư mục họ kết nối, vì vậy hãy lọc bỏ chúng tại collector nếu tổ chức của bạn yêu cầu. Hãy xem OpenTelemetry là dữ liệu cho biết “hệ thống đang chạy thế nào”, đóng vai trò bổ trợ cho góc nhìn “nội dung đã trao đổi là gì” của Compliance API, và mang tính tùy chọn: bản ghi đáng tin cậy cho nội dung là Compliance API, chứ không phải telemetry. Nếu đội ngũ nền tảng (platform team) của bạn đã vận hành sẵn một hệ thống observability, đây chỉ là một tác vụ định tuyến dành cho họ.

## Retention: how long content is kept
## Thời hạn lưu trữ (Retention): nội dung được giữ lại trong bao lâu

> **EN:**
> Retention is how long conversation content is kept before deletion. Left at the default, content is kept indefinitely until you or your members delete it. If you set a custom retention window instead, content is deleted automatically on your schedule, and for a chat kept inside a project, the project’s window applies instead of the chat’s. For when the retention clock starts and what a custom window doesn’t cover, see [custom data retention](https://support.claude.com/en/articles/10440198-configure-custom-data-retention-controls-for-enterprise-plans) and, if your organization uses the unified Claude experience, [its setup article](https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization). The shortest custom window is 30 days. This setting has no zero-retention option.

**VI:** Thời hạn lưu trữ (retention) là khoảng thời gian nội dung hội thoại được giữ lại trước khi bị xóa. Nếu giữ ở mức mặc định, nội dung sẽ được lưu giữ vô thời hạn cho đến khi bạn hoặc thành viên của bạn xóa đi. Ngược lại, nếu bạn thiết lập một khung thời gian lưu trữ tùy chỉnh, nội dung sẽ tự động bị xóa theo lịch của bạn, và đối với đoạn chat nằm trong một Project, thời hạn của Project sẽ được áp dụng thay cho thời hạn của đoạn chat. Để biết khi nào bộ đếm thời gian lưu trữ bắt đầu tính và những gì khung thời gian tùy chỉnh không bao phủ, hãy xem bài viết [kiểm soát lưu trữ dữ liệu tùy chỉnh](https://support.claude.com/en/articles/10440198-configure-custom-data-retention-controls-for-enterprise-plans) và, nếu tổ chức của bạn sử dụng trải nghiệm Claude hợp nhất, hãy xem [bài viết hướng dẫn thiết lập của nó](https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization). Khung thời gian tùy chỉnh ngắn nhất là 30 ngày. Thiết lập này không có tùy chọn lưu trữ bằng không (zero-retention).

> **EN:**
> Activity feed events and session transcripts reached through the Compliance API follow their own retention model:

**VI:** Các sự kiện trên activity feed và bản ghi phiên làm việc truy xuất qua Compliance API tuân theo mô hình lưu trữ riêng:

> **EN:**
> - Activity feed: six years regardless of the window you set.

**VI:** - Activity feed: sáu năm, bất kể khung thời gian bạn thiết lập là bao lâu.

> **EN:**
> - Remote session transcripts (Cowork sessions started on claude.ai on the web or mobile, which run in the cloud in Anthropic-managed environments, and each run of a Cowork scheduled task in the cloud): six years, unless a member deletes the session sooner.

**VI:** - Bản ghi phiên làm việc từ xa (các phiên Cowork được khởi tạo trên claude.ai bản web hoặc di động, chạy trên đám mây trong các môi trường do Anthropic quản lý, cùng mỗi lần chạy của tác vụ Cowork theo lịch trên đám mây): sáu năm, trừ khi thành viên xóa phiên đó sớm hơn.

> **EN:**
> - Local session transcripts from Cowork and Claude Code: your custom window when you set a finite one, or six years when you don’t; in organizations with HIPAA readiness enabled, 30 days from capture, even if your custom window is longer.

**VI:** - Bản ghi phiên làm việc cục bộ từ Cowork và Claude Code: áp dụng khung thời gian tùy chỉnh của bạn nếu bạn đặt một khoảng hữu hạn, hoặc sáu năm nếu bạn không đặt; tại các tổ chức đã bật chế độ sẵn sàng tuân thủ HIPAA (HIPAA readiness), thời hạn là 30 ngày kể từ lúc ghi nhận, ngay cả khi khung thời gian tùy chỉnh của bạn dài hơn.

> **EN:**
> Chat, file, and project content follows the window you set, so a short window limits what members keep and what the Compliance API can return.

**VI:** Nội dung chat, tệp và Project tuân theo khung thời gian bạn thiết lập, vì vậy một khung thời gian ngắn sẽ giới hạn cả những gì thành viên giữ lại được lẫn những gì Compliance API có thể trả về.

> **EN:**
> Retention is an organization-wide setting, so choose it against the data-governance policy your company already has for this class of content, and involve whoever owns that policy, so the number is approved before you set it. If a regulated function needs a shorter window than the rest of your organization would like, the shorter window is what everyone gets, so name that trade-off to the affected teams so they’re aware.

**VI:** Thời hạn lưu trữ là thiết lập áp dụng trên toàn tổ chức, vì vậy hãy lựa chọn con số này đối chiếu với chính sách quản trị dữ liệu mà công ty bạn đã có cho loại nội dung tương ứng, đồng thời trao đổi với người phụ trách chính sách đó để được phê duyệt trước khi cài đặt. Nếu một bộ phận chịu sự quản lý nghiêm ngặt cần thời hạn ngắn hơn mức các bộ phận còn lại trong tổ chức mong muốn, toàn bộ tổ chức sẽ phải áp dụng chung thời hạn ngắn hơn đó — vì vậy hãy nêu rõ sự đánh đổi này với các đội ngũ bị ảnh hưởng để họ nắm được.

> **EN:**
> One proposal to bring to that conversation is inference hooks: every prompt from Claude chat, Cowork, and Claude Code goes to a server your security team or their vendor operates for an allow-or-deny decision before Claude answers, so content that shouldn’t reach Claude at all is blocked at the door rather than governed by retention after the fact. The help center’s [Inference hooks overview](https://support.claude.com/en/articles/16059458-inference-hooks-overview) covers what they are and who can turn them on.

**VI:** Một đề xuất đáng đưa vào cuộc trao đổi đó là inference hook: mọi prompt từ Claude chat, Cowork và Claude Code sẽ đi qua một máy chủ do đội ngũ bảo mật hoặc nhà cung cấp của họ vận hành để đưa ra quyết định cho phép hay từ chối trước khi Claude trả lời, nhờ vậy những nội dung hoàn toàn không nên gửi tới Claude sẽ bị chặn ngay từ cửa vào thay vì phải xử lý bằng chính sách lưu trữ sau khi sự việc đã xảy ra. Bài viết [Tổng quan về Inference hooks](https://support.claude.com/en/articles/16059458-inference-hooks-overview) trên trung tâm trợ giúp trình bày rõ chúng là gì và ai có quyền bật tính năng này.

> **EN:**
> The interactive widget below shows how each of these decisions affects your ability to answer questions about your data after the fact.

**VI:** Tiện ích tương tác bên dưới minh họa cách mỗi quyết định này ảnh hưởng đến khả năng bạn trả lời các câu hỏi về dữ liệu của mình sau khi sự việc đã xảy ra.

> **EN:**
> **Switch a source off** and watch which questions you can no longer answer.

**VI:** **Hãy tắt thử một nguồn dữ liệu** và quan sát xem những câu hỏi nào bạn sẽ không còn trả lời được nữa.

> **EN:**
> Audit log Who did what, when. Metadata only; its events also come through the Compliance API. Always on

**VI:** Audit log Ai đã làm gì, vào lúc nào. Chỉ chứa metadata; các sự kiện của nó cũng đi qua Compliance API. Luôn bật

> **EN:**
> Compliance API Chat, Cowork, and Claude Code session content. The Primary Owner enables it; access keys are scoped. **

**VI:** Compliance API Nội dung phiên làm việc của Chat, Cowork và Claude Code. Primary Owner là người bật tính năng này; các access key được phân chia phạm vi. **

> **EN:**
> OpenTelemetry export How Cowork and Claude Code are running. Current Claude Desktop versions send only Cowork metadata, including members’ emails and folder paths, unless a device setting adds content; on first-party deployments, some older versions send prompts, responses, and tool inputs unless that setting is set to [] (metadata only) on a version that supports it. Claude Code logs prompts only by opt-in.

**VI:** Xuất dữ liệu OpenTelemetry Cách Cowork và Claude Code đang vận hành. Các phiên bản Claude Desktop hiện tại chỉ gửi metadata của Cowork, bao gồm email thành viên và đường dẫn thư mục, trừ khi có thiết lập trên thiết bị bổ sung thêm nội dung; trên các bản triển khai chính chủ (first-party deployments), một số phiên bản cũ hơn có gửi prompt, phản hồi và đầu vào của tool, trừ khi thiết lập đó được đặt thành [] (chỉ metadata) trên phiên bản có hỗ trợ. Claude Code chỉ ghi log prompt khi bật tùy chọn tham gia (opt-in).

> **EN:**
> Retention window How far back content still exists. Default: no limit. 90 days 6 mo No limit

**VI:** Thời hạn lưu trữ (Retention window) Nội dung còn được giữ lại trong bao lâu tính từ hiện tại. Mặc định: không giới hạn. 90 ngày 6 tháng Không giới hạn

> **EN:**
> Who changed the retention setting last quarter, and when?

**VI:** Ai đã thay đổi thiết lập lưu trữ vào quý trước và vào thời điểm nào?

> **EN:**
> Audit log Answerable

**VI:** Nhật ký kiểm tra (Audit log) Có thể trả lời

> **EN:**
> Was Cowork slow for one group last Tuesday?

**VI:** Thứ Ba tuần trước, Cowork có bị chậm đối với một nhóm người dùng nào đó không?

> **EN:**
> OpenTelemetry Answerable

**VI:** OpenTelemetry Có thể trả lời

> **EN:**
> What exactly did Claude say in a member’s chat two days ago**?

**VI:** Chính xác thì Claude đã nói gì trong cuộc trò chuyện của một thành viên cách đây hai ngày**?

> **EN:**
> Compliance API Answerable

**VI:** Compliance API Có thể trả lời

> **EN:**
> A regulator asks for a chat from **five months ago**.

**VI:** Cơ quan quản lý yêu cầu trích xuất một cuộc trò chuyện từ **năm tháng trước**.

> **EN:**
> Retention ≥ 5 mo Compliance API Answerable

**VI:** Thời hạn lưu trữ ≥ 5 tháng Compliance API Có thể trả lời

> **EN:**
> Legal needs a project file a member uploaded **ten months ago**.

**VI:** Bộ phận Pháp chế cần một tệp dự án do thành viên tải lên **mười tháng trước**.

> **EN:**
> Retention ≥ 10 mo Compliance API Answerable

**VI:** Thời hạn lưu trữ ≥ 10 tháng Compliance API Có thể trả lời

> **EN:**
> What did an engineer type into Claude Code last month?

**VI:** Một kỹ sư đã nhập gì vào Claude Code vào tháng trước?

> **EN:**
> Compliance API Answerable

**VI:** Compliance API Có thể trả lời

## Pluto’s visibility
## Khả năng giám sát tại Pluto

> **EN:**
> Pluto’s Primary Owner enabled the Compliance API before general rollout and routed it into the security review Pluto already runs, so a named reviewer reads it as part of an existing process. Cowork and Claude Code sessions fall under the Compliance API’s coverage, and their operational telemetry exports to the observability stack that Platform already runs. And because Payments & Trust required a shorter window than the other units would have chosen, the risk owner set the organization-wide retention to that shorter number. The reviewer pulls whatever Pluto must keep past that window into Pluto’s own archive before it’s deleted, because the Compliance API can’t return chats, files, or local session transcripts that retention has removed.

**VI:** Primary Owner (Chủ sở hữu chính) của Pluto đã bật Compliance API trước khi triển khai đại trà và định tuyến dữ liệu đó vào quy trình rà soát bảo mật mà Pluto đang vận hành sẵn, nhờ vậy một người rà soát được chỉ định sẽ đọc dữ liệu này như một phần của quy trình hiện có. Các phiên làm việc của Cowork và Claude Code đều nằm trong phạm vi bao phủ của Compliance API, còn dữ liệu telemetry vận hành của chúng được xuất sang hệ thống observability mà đội Platform đang vận hành. Và vì bộ phận Payments & Trust yêu cầu thời hạn lưu trữ ngắn hơn mức các đơn vị khác lựa chọn, người phụ trách rủi ro đã đặt thời hạn lưu trữ cho toàn tổ chức theo con số ngắn hơn đó. Người rà soát sẽ kéo bất kỳ dữ liệu nào Pluto cần giữ quá thời hạn đó về kho lưu trữ riêng của Pluto trước khi dữ liệu bị xóa, vì Compliance API không thể trả về các cuộc trò chuyện, tệp tin hoặc bản ghi phiên cục bộ (local session transcript) đã bị chính sách lưu trữ xóa bỏ.

## 1 · Your decision
## 1 · Quyết định của bạn

> **EN:**
> What retention window do you set, and is the Compliance API on and routed to a reviewer?

**VI:** Bạn sẽ đặt thời hạn lưu trữ là bao lâu, và liệu Compliance API có được bật cũng như định tuyến tới một người rà soát hay không?

## 2 · The choices you can make
## 2 · Các lựa chọn dành cho bạn

> **EN:**
> | The choice | When you’d choose it | What it means and the impact it has |
> | --- | --- | --- |
> | Match your existing data policy, Compliance API on | The default. You have a data-governance policy for this class of content and a security/compliance review process a named reviewer already runs. | Retention set to whatever your data-governance policy already says for this class of content. Compliance API on and routed to the review you already run. |
> | Regulated posture, Compliance API expected | You handle regulated data. | Compliance API moves from optional to expected. The retention window is typically set organization-wide against your regulatory and contractual obligations rather than your general data policy — that call sits with your risk owner. The whole organization gets the regulated group’s number. |
> | Compliance API off, condition documented | No review process exists and none is planned. | Leave the Compliance API off for now and write down the condition that turns it on. Note that until it’s on, questions about that period have no activity feed events or local session transcripts to draw on. |

**VI:** | Lựa chọn | Khi nào nên chọn | Ý nghĩa và tác động |\n| --- | --- | --- |\n| Theo chính sách dữ liệu hiện có, bật Compliance API | Mặc định. Bạn đã có chính sách quản trị dữ liệu cho nhóm nội dung này và có quy trình rà soát bảo mật/tuân thủ do một người rà soát được chỉ định vận hành sẵn. | Thời hạn lưu trữ được đặt theo đúng quy định hiện có trong chính sách quản trị dữ liệu của bạn cho nhóm nội dung này. Compliance API được bật và định tuyến vào quy trình rà soát bạn đang chạy sẵn. |\n| Trạng thái dữ liệu chịu quản lý (Regulated posture), bắt buộc kỳ vọng Compliance API | Bạn xử lý dữ liệu chịu sự điều chỉnh của quy định pháp lý. | Compliance API chuyển từ tùy chọn sang mặc định cần có. Thời hạn lưu trữ thường được thiết lập trên toàn tổ chức dựa trên các nghĩa vụ pháp lý và hợp đồng thay vì chính sách dữ liệu chung — quyết định này thuộc về người phụ trách rủi ro. Toàn bộ tổ chức sẽ áp dụng con số của nhóm chịu quản lý. |\n| Tắt Compliance API, ghi nhận rõ điều kiện kích hoạt | Chưa có quy trình rà soát nào và cũng chưa có kế hoạch xây dựng. | Tạm thời tắt Compliance API và ghi lại bằng văn bản điều kiện để bật nó lên trong tương lai. Lưu ý rằng khi chưa bật, mọi câu hỏi về giai đoạn đó sẽ không có sự kiện trên activity feed hay bản ghi phiên cục bộ để truy xuất. |

> **EN:**
> If part of your company’s data must be fully separated from the rest, that isn’t a retention setting: it’s the separate-organization question from Lesson 4, so route it back there rather than trying to solve it here.

**VI:** Nếu một phần dữ liệu của công ty bạn bắt buộc phải tách biệt hoàn toàn khỏi phần còn lại, đó không phải là thiết lập về thời hạn lưu trữ: đó là bài toán tách tổ chức riêng (separate-organization) từ Bài 4, vì vậy hãy đưa vấn đề đó quay lại bài học trước thay vì cố gắng giải quyết tại đây.

## 3 · If you change this later
## 3 · Nếu bạn thay đổi thiết lập này sau này

> **EN:**
> The Compliance API and OpenTelemetry are toggles and destinations you can change any time, though any stretch with the Compliance API off leaves the same gaps as turning it on late. Retention is different in kind: the setting moves freely, but the content it deletes doesn’t come back. Shortening the window later erases history your members had built up under the old one. So agree on the window once, before members accumulate work under a number you’ll want to change.

**VI:** Compliance API và OpenTelemetry là các công tắc bật/tắt và đích xuất dữ liệu mà bạn có thể thay đổi bất cứ lúc nào, dù bất kỳ khoảng thời gian nào tắt Compliance API cũng sẽ để lại khoảng trống dữ liệu tương tự như việc bật muộn. Thời hạn lưu trữ lại mang bản chất khác: bạn có thể chỉnh thông số này thoải mái, nhưng nội dung đã bị xóa thì không thể khôi phục lại. Việc rút ngắn thời hạn lưu trữ về sau sẽ xóa sạch lịch sử mà các thành viên đã tạo ra theo thiết lập cũ. Do đó, hãy thống nhất dứt điểm thời hạn này một lần, trước khi các thành viên tích lũy công việc dưới một con số mà sau này bạn lại muốn thay đổi.

## Set up resources
## Tài liệu thiết lập

> **EN:**
> When you’ve made the call, retention and the Compliance API are set in Organization settings, and the Primary Owner turns the Compliance API on.

**VI:** Khi bạn đã chốt quyết định, thời hạn lưu trữ và Compliance API được thiết lập trong phần cài đặt tổ chức (Organization settings), và Primary Owner sẽ là người bật Compliance API.

> **EN:**
> - **[Configure custom data retention controls for Enterprise plans](https://support.claude.com/en/articles/10440198-configure-custom-data-retention-controls-for-enterprise-plans)**: setting your organization-wide retention window.

**VI:** - **[Configure custom data retention controls for Enterprise plans](https://support.claude.com/en/articles/10440198-configure-custom-data-retention-controls-for-enterprise-plans)**: thiết lập thời hạn lưu trữ trên toàn tổ chức.

> **EN:**
> - **[Access the Compliance API](https://support.claude.com/en/articles/13015708-access-the-compliance-api)**: enabling the record and routing it into the review you already run.

**VI:** - **[Access the Compliance API](https://support.claude.com/en/articles/13015708-access-the-compliance-api)**: kích hoạt bản ghi dữ liệu và định tuyến vào quy trình rà soát bạn đang vận hành sẵn.

> **EN:**
> - **[Access audit logs](https://support.claude.com/en/articles/9970975-access-audit-logs)**: the record of admin and member actions, which you pull through the Compliance API alongside the conversation record.

**VI:** - **[Access audit logs](https://support.claude.com/en/articles/9970975-access-audit-logs)**: bản ghi các hành động của quản trị viên và thành viên, được trích xuất qua Compliance API song song với bản ghi cuộc trò chuyện.

> **EN:**
> - **[View usage analytics for Team and Enterprise plans](https://support.claude.com/en/articles/12883420-view-usage-analytics-for-team-and-enterprise-plans)**: the adoption read (Lesson 12).

**VI:** - **[View usage analytics for Team and Enterprise plans](https://support.claude.com/en/articles/12883420-view-usage-analytics-for-team-and-enterprise-plans)**: cách đọc chỉ số mức độ tiếp nhận sử dụng (Bài 12).

> **EN:**
> - **[Cowork monitoring](https://claude.com/docs/cowork/monitoring)**: what Cowork’s export carries, and the device setting that decides whether it includes prompts, responses, and tool inputs.

**VI:** - **[Cowork monitoring](https://claude.com/docs/cowork/monitoring)**: dữ liệu xuất của Cowork bao gồm những gì, và thiết lập trên thiết bị quyết định xem dữ liệu đó có bao gồm prompt, phản hồi và đầu vào của tool hay không.

> **EN:**
> - **[Monitoring](https://code.claude.com/docs/en/monitoring-usage)**: enabling and configuring OpenTelemetry export for Claude Code.

**VI:** - **[Monitoring](https://code.claude.com/docs/en/monitoring-usage)**: bật và cấu hình xuất dữ liệu OpenTelemetry cho Claude Code.

> **EN:**
> - **[Inference hooks overview](https://support.claude.com/en/articles/16059458-inference-hooks-overview)**: proposing a pre-answer allow-or-deny gate for content that shouldn’t reach Claude at all.

**VI:** - **[Inference hooks overview](https://support.claude.com/en/articles/16059458-inference-hooks-overview)**: đề xuất cơ chế kiểm duyệt cho phép hoặc từ chối (allow-or-deny gate) trước khi trả lời đối với những nội dung hoàn toàn không được phép gửi tới Claude.

> **EN:**
> - **[Get started with Claude Compliance API integrations](https://support.claude.com/en/articles/15167101-get-started-with-claude-compliance-api-integrations)**: the CASB, DLP, eDiscovery, and SIEM integrations vendors have built on the Compliance API.

**VI:** - **[Get started with Claude Compliance API integrations](https://support.claude.com/en/articles/15167101-get-started-with-claude-compliance-api-integrations)**: các tích hợp CASB, DLP, eDiscovery và SIEM mà các nhà cung cấp đã xây dựng trên nền tảng Compliance API.

## Lesson activity
## Hoạt động bài học

> **EN:**
> This is one of the two decisions that usually escalates, so the companion section doubles as the brief you hand the visibility owner from Lesson 2. The risk lead makes the call for this one. Assemble it in four parts:

**VI:** Đây là một trong hai quyết định thường cần chuyển lên cấp trên phê duyệt, vì vậy mục tương ứng trong tài liệu hướng dẫn thực hành (work-along companion) cũng kiêm luôn bản tóm tắt để bạn gửi cho người phụ trách khả năng giám sát (visibility owner) đã xác định ở Bài 2. Trưởng bộ phận quản lý rủi ro (risk lead) sẽ là người đưa ra quyết định cho phần này. Hãy tổng hợp bản tóm tắt theo bốn phần:

> **EN:**
> - The three pieces (conversation content, operational telemetry, retention), the process at your company it plugs into, and the person who owns that process. Any piece with no existing process is one where you’d be building a review process from scratch. Flag it before rollout, because those take the longest to stand up.

**VI:** - Ba thành phần (nội dung cuộc trò chuyện, telemetry vận hành, thời hạn lưu trữ), quy trình tương ứng tại công ty bạn mà từng thành phần sẽ kết nối vào, và người chịu trách nhiệm cho quy trình đó. Bất kỳ thành phần nào chưa có quy trình sẵn đều đồng nghĩa với việc bạn sẽ phải xây dựng quy trình rà soát từ đầu. Hãy gắn cờ cảnh báo trước khi triển khai, vì đây là hạng mục mất nhiều thời gian thiết lập nhất.

> **EN:**
> - Your recommended retention window and the existing policy it matches.

**VI:** - Thời hạn lưu trữ bạn đề xuất và chính sách hiện có tương ứng với mức đó.

> **EN:**
> - Your Compliance API recommendation, with the name of whoever would read it.

**VI:** - Đề xuất của bạn về Compliance API, kèm tên người sẽ đọc dữ liệu này.

> **EN:**
> - Where telemetry lands.

**VI:** - Nơi dữ liệu telemetry được gửi về.

> **EN:**
> **What to bring your visibility owner**: the three pieces, your retention recommendation, your Compliance API recommendation and who would read it, and where telemetry lands. Hand it to the visibility owner you named in Lesson 2, and record their call when it comes back.

**VI:** **Những gì cần gửi cho người phụ trách khả năng giám sát**: ba thành phần trên, đề xuất thời hạn lưu trữ, đề xuất về Compliance API kèm người sẽ đọc dữ liệu, và đích lưu trữ telemetry. Hãy chuyển bản tổng hợp này cho người phụ trách bạn đã chỉ định ở Bài 2 và ghi lại quyết định của họ khi có phản hồi.

> **EN:**
> → Record this in the work-along companion, section Lesson 11.

**VI:** → Ghi lại nội dung này vào tài liệu hướng dẫn thực hành (work-along companion), mục Bài 11.

## Downloads
## Tài liệu tải xuống

> **EN:**
> - ### Work-along companion (Word)
>  The editable Word version of the rollout plan you fill in lesson by lesson.

**VI:** - ### Tài liệu hướng dẫn thực hành (Word)\n Phiên bản Word có thể chỉnh sửa của kế hoạch triển khai để bạn điền dần qua từng bài học.

> **EN:**
> [Download](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

**VI:** [Tải xuống](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

> **EN:**
> - ### Work-along companion (PDF)
>  The same rollout plan as a fillable PDF.

**VI:** - ### Tài liệu hướng dẫn thực hành (PDF)\n Cùng bản kế hoạch triển khai đó ở định dạng PDF có thể điền trực tiếp.

> **EN:**
> [Download](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

**VI:** [Tải xuống](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

## What’s next
## Tiếp theo là gì

> **EN:**
> You can now prove what happened. Whether the rollout is *working* is a different question with a different answer: the adoption signals your analytics report, read against the rollout objective you set in Lesson 1. The next lesson shows you how to read them, where they can mislead you, and how to set the pace goal that gives your objective a timeline.

**VI:** Giờ đây bạn đã có thể chứng minh những gì đã diễn ra. Còn việc đợt triển khai có *phát huy hiệu quả* hay không lại là một câu hỏi khác với câu trả lời khác: đó là các tín hiệu về mức độ tiếp nhận sử dụng (adoption) mà hệ thống phân tích báo cáo lại, được đối chiếu với mục tiêu triển khai bạn đã đặt ra ở Bài 1. Bài học tiếp theo sẽ hướng dẫn bạn cách đọc các chỉ số này, những điểm dễ gây hiểu lầm và cách đặt mục tiêu tiến độ để gắn mốc thời gian cụ thể cho mục tiêu của bạn.
