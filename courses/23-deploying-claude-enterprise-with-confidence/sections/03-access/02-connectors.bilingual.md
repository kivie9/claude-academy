# 3.2 — Connectors
**Tiêu đề (VI):** Connectors
- **Khóa học:** Deploying Claude Enterprise with Confidence: The five decisions that shape your rollout · **Chương 3:** Access
- **Link bài học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence/488162
- **Bản tiếng Anh nguyên gốc:** [`02-connectors.en.md`](./02-connectors.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 10 minutes*

**VI:** *Thời gian ước tính: 10 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau bài học này, bạn sẽ có thể:

> **EN:**
> - Name the three gates that allow connector usage and understand how to configure what you have control over

**VI:** - Nêu tên ba cổng kiểm soát (gate) cho phép sử dụng connector và hiểu cách cấu hình những phần bạn nắm quyền kiểm soát

> **EN:**
> - Explain how enterprise-managed authorization (EMA) lets you provision connector access centrally

**VI:** - Giải thích cách cơ chế ủy quyền do doanh nghiệp quản lý (enterprise-managed authorization - EMA) giúp bạn cấp quyền truy cập connector tập trung

> **EN:**
> - Explain read versus write access, and decide which connectors each group gets and at what depth

**VI:** - Giải thích sự khác biệt giữa quyền đọc và quyền ghi, đồng thời quyết định nhóm nào được cấp connector nào và ở mức độ nào

> **EN:**
> This is still the second of the five decisions, Access. You’ve decided which product surfaces and capabilities your groups can access; now you decide which tools and data sources Claude can reach.

**VI:** Đây vẫn là quyết định thứ hai trong năm quyết định: Quyền truy cập (Access). Bạn đã quyết định những bề mặt sản phẩm và tính năng nào các nhóm của bạn có thể truy cập; giờ là lúc quyết định những công cụ và nguồn dữ liệu nào Claude có thể kết nối tới.

## What a connector is
## Connector là gì

> **EN:**
> A connector gives Claude access to another application (your drive, your wiki, your ticket tracker) so members can bring their live work context into a conversation instead of pasting or uploading it in. That reach is the value and the risk at once, so connector access is controlled at three separate gates. It is also what can drive early adoption: a team that connects a tool early has live context to work with from day one, so enabling a first connector for a group is one of the higher-leverage moves in a rollout.

**VI:** Connector cấp cho Claude quyền truy cập vào một ứng dụng khác (ổ lưu trữ drive, wiki, hệ thống theo dõi ticket của bạn) để các thành viên có thể đưa ngữ cảnh công việc trực tiếp (live context) vào cuộc trò chuyện thay vì phải sao chép dán hoặc tải tệp lên. Phạm vi tiếp cận đó vừa là giá trị vừa là rủi ro, nên quyền truy cập connector được kiểm soát qua ba cổng riêng biệt. Đây cũng là yếu tố thúc đẩy việc áp dụng sớm: một nhóm kết nối công cụ sớm sẽ có ngay ngữ cảnh trực tiếp để làm việc từ ngày đầu tiên, vì vậy việc bật connector đầu tiên cho một nhóm là một trong những bước đi mang lại đòn bẩy cao nhất khi triển khai.

## The three gates
## Ba cổng kiểm soát

> **EN:**
> Between any connector and a member actually using it there are three gates, and all three must be open for Claude to be able to access the connector’s data.

**VI:** Giữa bất kỳ connector nào và việc một thành viên thực sự sử dụng được nó có ba cổng kiểm soát, và cả ba cổng đều phải mở thì Claude mới có thể truy cập dữ liệu của connector đó.

> **EN:**
> | | **Gate** | | **What it controls** | | **Set by** | | **If it’s closed** | |

**VI:** | | **Cổng kiểm soát** | | **Phạm vi kiểm soát** | | **Người thiết lập** | | **Nếu đóng** | |

> **EN:**
> | | **Organization gate** | | Whether the connector is available in your organization at all | | An Owner or Primary Owner | | Nobody sees the connector, regardless of role | |

**VI:** | | **Cổng tổ chức (Organization gate)** | | Connector đó có khả dụng trong tổ chức của bạn hay không | | Owner hoặc Primary Owner | | Không ai nhìn thấy connector đó, bất kể vai trò nào | |

> **EN:**
> | | **Role gate** | | Whether a group’s role includes the connector | | An Owner or Primary Owner | | Some groups have the connector; this member’s group doesn’t | |

**VI:** | | **Cổng vai trò (Role gate)** | | Vai trò của một nhóm có bao gồm connector đó hay không | | Owner hoặc Primary Owner | | Một số nhóm có connector này; nhóm của thành viên đó thì không | |

> **EN:**
> | | **Member gate** | | Whether this member has connected their own account, authorizing Claude to act as them | | The member | | The connector is granted, but not usable until this member connects their account | |

**VI:** | | **Cổng thành viên (Member gate)** | | Thành viên đó đã kết nối tài khoản của riêng họ để ủy quyền cho Claude hành động thay mình hay chưa | | Chính thành viên đó | | Connector đã được cấp, nhưng chưa thể sử dụng cho đến khi thành viên kết nối tài khoản | |

> **EN:**
> Each group’s connector access is set on its custom role’s Connectors tab. Custom roles that were already in place were set to “Always allow” on every connector, so members keep the access they had until you narrow a role; check each role’s Connectors tab. A role you create now starts at “Needs approval” (members confirm each call) on every connector.

**VI:** Quyền truy cập connector của mỗi nhóm được thiết lập trong tab Connectors của vai trò tùy chỉnh (custom role) tương ứng. Các vai trò tùy chỉnh đã có sẵn từ trước được đặt ở mức “Always allow” (Luôn cho phép) trên mọi connector, nên thành viên vẫn giữ nguyên quyền truy cập hiện có cho đến khi bạn thu hẹp vai trò đó; hãy kiểm tra tab Connectors của từng vai trò. Một vai trò bạn tạo mới hiện tại sẽ bắt đầu ở mức “Needs approval” (Cần phê duyệt — thành viên phải xác nhận mỗi lần gọi) trên mọi connector.

## What you control
## Những gì bạn kiểm soát

> **EN:**
> Within your two gates you hold three controls:

**VI:** Trong hai cổng thuộc quyền mình, bạn nắm ba quyền kiểm soát sau:

> **EN:**
> - The connectors you add to your organization.

**VI:** - Các connector bạn thêm vào tổ chức của mình.

> **EN:**
> - Per-group scoping: which groups get each one.

**VI:** - Phân quyền theo từng nhóm: nhóm nào được sử dụng connector nào.

> **EN:**
> - Where a connector offers it, the access depth: read-only or read-write. In the product, a connector’s write and delete tools are each set to “Always allow”, “Needs approval”, or “Blocked”, so blocking them holds it read-only.

**VI:** - Mức độ truy cập (nếu connector hỗ trợ): chỉ đọc (read-only) hoặc đọc-ghi (read-write). Trong sản phẩm, các công cụ ghi và xóa của một connector được đặt riêng lẻ ở trạng thái “Always allow” (Luôn cho phép), “Needs approval” (Cần phê duyệt) hoặc “Blocked” (Bị chặn), do đó chặn chúng sẽ giữ connector ở chế độ chỉ đọc.

> **EN:**
> When accessing a connector, Claude inherits the member’s own permissions from the connected service: if a member can’t access a specific file, channel, or record in the source system, that permission boundary carries through the connector too.

**VI:** Khi truy cập một connector, Claude kế thừa chính các quyền của thành viên từ dịch vụ được kết nối: nếu thành viên không thể truy cập một tệp, kênh hoặc bản ghi cụ thể trong hệ thống nguồn, ranh giới quyền hạn đó cũng được áp dụng qua connector.

> **EN:**
> Claude Code’s network reach, the allowed domains your platform lead sets in its managed settings (Lesson 6), is the same question applied to the network, so raise it in the same conversation as the connector list.

**VI:** Phạm vi mạng của Claude Code — tức các tên miền được phép mà trưởng nhóm nền tảng (platform lead) thiết lập trong phần cài đặt được quản lý (Bài 6) — thực chất là cùng một câu hỏi áp dụng ở tầng mạng, vì vậy hãy trao đổi về nó trong cùng cuộc thảo luận với danh sách connector.

## Enterprise-managed authorization
## Ủy quyền do doanh nghiệp quản lý (EMA)

> **EN:**
> By default, the third gate belongs to the member: they connect their own account, and you cannot do it for them. For most organizations that works, but it means you cannot guarantee a connector is actually live for the group you scoped it to.

**VI:** Theo mặc định, cổng thứ ba thuộc về thành viên: họ tự kết nối tài khoản của mình và bạn không thể làm thay họ. Với hầu hết tổ chức thì cách này hoạt động ổn, nhưng điều đó có nghĩa là bạn không thể đảm bảo connector thực sự đã hoạt động cho nhóm mà bạn đã phân quyền.

> **EN:**
> Enterprise-managed authorization (EMA) closes that gap. Instead of each member connecting their own account, you provision access centrally through your organization’s identity provider: once a connector is enabled, everyone in scope gets it automatically on their first login, with permissions inherited from their existing IdP groups and roles. Offboarding runs through the IdP either way. EMA is available only for connectors whose provider has built support for it, so some connectors on your list will still go through the member gate. [Authorize MCP connectors for your entire organization](https://support.claude.com/en/articles/15537633-authorize-mcp-connectors-for-your-entire-organization) covers what EMA does, which connectors and identity providers support it, and how to set it up (MCP is the open standard connectors are built on).

**VI:** Cơ chế ủy quyền do doanh nghiệp quản lý (Enterprise-managed authorization - EMA) lấp đầy khoảng trống đó. Thay vì từng thành viên tự kết nối tài khoản, bạn cấp quyền truy cập tập trung thông qua nhà cung cấp danh tính (IdP) của tổ chức: một khi connector được bật, mọi người trong phạm vi phân quyền sẽ tự động có sẵn connector ngay lần đăng nhập đầu tiên, với quyền hạn được kế thừa từ các nhóm và vai trò IdP hiện có. Quy trình thu hồi quyền khi nhân sự nghỉ việc (offboarding) đều đi qua IdP trong cả hai trường hợp. EMA chỉ khả dụng cho những connector mà nhà cung cấp đã xây dựng hỗ trợ, nên một số connector trong danh sách của bạn vẫn phải đi qua cổng thành viên. Bài viết [Authorize MCP connectors for your entire organization](https://support.claude.com/en/articles/15537633-authorize-mcp-connectors-for-your-entire-organization) trình bày chi tiết chức năng của EMA, những connector và nhà cung cấp danh tính nào hỗ trợ nó, cùng cách thiết lập (MCP là chuẩn mở làm nền tảng xây dựng các connector).

## Read and write access
## Quyền đọc và quyền ghi

> **EN:**
> Connector access comes in two levels, and they carry different amounts of risk. Read access, the lower-risk of the two, lets Claude see the system: fetch the doc, search the tracker, read the dashboard, etc. Write access lets Claude change it: file the ticket, edit the page, create a new entry, etc. Giving Claude write access means that Claude, acting as the member, can change or overwrite information (in Cowork and in the [unified Claude experience](https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization), a member still confirms each write unless Allow “Always allow” for connector tools is on) in the connected application. That’s why write access should get a different level of sign-off: consider having the data-risk owner you named in Lesson 2 approve write grants, so the risk is managed by the person who owns it.

**VI:** Quyền truy cập connector có hai cấp độ, đi kèm mức độ rủi ro khác nhau. Quyền đọc — cấp độ rủi ro thấp hơn — cho phép Claude xem hệ thống: lấy tài liệu, tìm kiếm trong hệ thống theo dõi, đọc bảng điều khiển, v.v. Quyền ghi cho phép Claude thay đổi dữ liệu: tạo ticket, chỉnh sửa trang, tạo bản ghi mới, v.v. Cấp quyền ghi đồng nghĩa với việc Claude, khi hành động thay cho thành viên, có thể thay đổi hoặc ghi đè thông tin trong ứng dụng được kết nối (trong Cowork và [trải nghiệm Claude hợp nhất](https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization), thành viên vẫn phải xác nhận từng thao tác ghi trừ khi tùy chọn Allow “Always allow” for connector tools được bật). Đó là lý do quyền ghi cần một mức phê duyệt khác: hãy cân nhắc để người chịu trách nhiệm rủi ro dữ liệu mà bạn đã chỉ định ở Bài 2 phê duyệt các yêu cầu cấp quyền ghi, nhằm đảm bảo rủi ro được quản lý bởi đúng người chịu trách nhiệm.

> **EN:**
> Connectors are the most visible change you will turn on: members notice the moment Claude can suddenly access data directly. Announce each connector as it is made available, and be clear about what does and doesn’t change for members: the connector is now available to them, but each member still chooses whether to turn it on. Route requests for new connectors through the access owner you named in Lesson 2.

**VI:** Connectors là thay đổi dễ nhận thấy nhất mà bạn sẽ kích hoạt: các thành viên nhận ra ngay khoảnh khắc Claude đột nhiên có thể truy cập trực tiếp dữ liệu của họ. Hãy thông báo mỗi khi một connector mới được cung cấp, và nêu rõ điều gì thay đổi và không thay đổi đối với thành viên: connector giờ đã khả dụng cho họ, nhưng từng thành viên vẫn tự chọn có bật nó lên hay không. Hãy chuyển các yêu cầu thêm connector mới qua người phụ trách quyền truy cập (access owner) mà bạn đã chỉ định ở Bài 2.

## Pluto’s connectors
## Các connector của Pluto

> **EN:**
> Pluto added its drive and its wiki for every group, read-only, and added the ticket tracker read-write for Engineering, whose workflow files tickets all day, with the risk owner’s sign-off on the write grant. Payments-eng (kept out of Engineering in Lesson 5) stays read-only, and a connector whose data sits outside its remit is left off that group entirely — the tighter posture Payments & Trust takes throughout.

**VI:** Pluto đã thêm drive và wiki ở chế độ chỉ đọc cho mọi nhóm, đồng thời thêm hệ thống theo dõi ticket ở chế độ đọc-ghi cho nhóm Engineering — nhóm có quy trình làm việc tạo ticket suốt cả ngày — với sự phê duyệt của người chịu trách nhiệm rủi ro cho quyền ghi đó. Nhóm Payments-eng (đã được tách khỏi Engineering ở Bài 5) vẫn giữ chế độ chỉ đọc, và bất kỳ connector nào chứa dữ liệu nằm ngoài phạm vi phụ trách của nhóm đều bị tắt hoàn toàn khỏi nhóm đó — thể hiện lập trường kiểm soát chặt chẽ hơn mà Payments & Trust luôn áp dụng.

> **EN:**
> The interactive widget below runs Pluto’s three gates for a single connector: open or close any gate and watch who controls it and what each member experiences.

**VI:** Tiện ích tương tác dưới đây mô phỏng ba cổng kiểm soát của Pluto cho một connector: hãy đóng hoặc mở bất kỳ cổng nào để xem ai nắm quyền kiểm soát cổng đó và từng thành viên sẽ trải nghiệm ra sao.

> **EN:**
> **Open or close any gate.** The connector reaches a member only where every gate above them is open.

**VI:** **Đóng hoặc mở bất kỳ cổng nào.** Connector chỉ tiếp cận được thành viên khi mọi cổng phía trên họ đều đang mở.

> **EN:**
> Pluto EnterpriseCustomer-data warehouse connector**Added

**VI:** Pluto EnterpriseConnector kho dữ liệu khách hàng**Đã thêm

> **EN:**
> B2BWrite tools: Always allowOpen

**VI:** B2BCông cụ ghi: Luôn cho phépMở

> **EN:**
> Payments & TrustWrite tools: Blocked · read-onlyOpen

**VI:** Payments & TrustCông cụ ghi: Bị chặn · chỉ đọcMở

> **EN:**
> OpsWrite tools: Needs approvalClosed

**VI:** OpsCông cụ ghi: Cần phê duyệtĐóng

> **EN:**
> D

**VI:** D

> **EN:**
> Dana

**VI:** Dana

> **EN:**
> connected

**VI:** đã kết nối

> **EN:**
> M

**VI:** M

> **EN:**
> Marco

**VI:** Marco

> **EN:**
> Connect

**VI:** Kết nối

> **EN:**
> P

**VI:** P

> **EN:**
> Priya

**VI:** Priya

> **EN:**
> Connect

**VI:** Kết nối

> **EN:**
> S

**VI:** S

> **EN:**
> Sam

**VI:** Sam

> **EN:**
> Connect

**VI:** Kết nối

> **EN:**
> L

**VI:** L

> **EN:**
> Lee

**VI:** Lee

> **EN:**
> no access

**VI:** không có quyền truy cập

> **EN:**
> N

**VI:** N

> **EN:**
> Nia

**VI:** Nia

> **EN:**
> no access

**VI:** không có quyền truy cập

> **EN:**
> Reaching 1** of 6 membersEnterprise-managed auth · org connects once for everyone

**VI:** Đang tiếp cận 1** trên 6 thành viênXác thực do doanh nghiệp quản lý · tổ chức kết nối một lần cho tất cả

## 1 · Your decision
## 1 · Quyết định của bạn

> **EN:**
> Which connectors does each group get, and at what depth: read-only or read-write, per tool?

**VI:** Mỗi nhóm được cấp những connector nào, và ở mức độ nào: chỉ đọc hay đọc-ghi cho từng công cụ?

## 2 · The choices you can make
## 2 · Các lựa chọn dành cho bạn

> **EN:**
> Connector access is ultimately a judgment call about risk: for each connector, ask which group’s work needs write access every week.

**VI:** Quyền truy cập connector xét cho cùng là một quyết định đánh giá về rủi ro: với mỗi connector, hãy tự hỏi công việc của nhóm nào thực sự cần quyền ghi hằng tuần.

> **EN:**
> | | **The choice** | | **When you’d choose it** | | **What it means and the impact it has** | |

**VI:** | | **Lựa chọn** | | **Khi nào nên chọn** | | **Ý nghĩa và tác động** | |

> **EN:**
> | | **Read-only, scoped to the groups whose work lives in that system** | | Most organizations land here unless the situation below applies. | | Read access is immediately useful: fetch and search create real value on their own. This avoids the question of what Claude is allowed to change in your systems while your organization learns what members actually do with the reach. The common pattern is that write comes later, once a workflow has demonstrated the need and the risk owner has signed off. | |

**VI:** | | **Chỉ đọc (read-only), giới hạn cho các nhóm có công việc gắn liền với hệ thống đó** | | Hầu hết tổ chức chọn phương án này trừ khi rơi vào tình huống bên dưới. | | Quyền đọc mang lại giá trị ngay lập tức: bản thân việc truy xuất và tìm kiếm đã tạo ra hiệu quả thực tế. Cách này giúp tránh phải giải quyết bài toán Claude được phép thay đổi gì trong hệ thống, trong lúc tổ chức quan sát xem thành viên thực sự sử dụng phạm vi kết nối đó như thế nào. Mô hình phổ biến là cấp quyền ghi sau, khi một quy trình làm việc đã chứng minh được nhu cầu và được người chịu trách nhiệm rủi ro phê duyệt. | |

> **EN:**
> | | **Write, phased in with sign-off** | | A group’s workflow clearly needs Claude writing into the system (filing tickets, updating pages), and its risk owner is comfortable with it. | | The group starts read-only like everyone else, then gets write once the need has shown itself and the risk owner has signed off. Claude can then change that system on members’ behalf, with the risk sitting with the owner who accepted it. | |

**VI:** | | **Cấp quyền ghi theo lộ trình kèm phê duyệt** | | Quy trình làm việc của nhóm rõ ràng cần Claude ghi dữ liệu vào hệ thống (tạo ticket, cập nhật trang) và người chịu trách nhiệm rủi ro chấp thuận điều đó. | | Nhóm bắt đầu với quyền chỉ đọc như mọi nhóm khác, rồi được cấp quyền ghi khi nhu cầu đã thể hiện rõ và có sự phê duyệt từ người chịu trách nhiệm rủi ro. Khi đó Claude có thể thay đổi hệ thống thay mặt thành viên, với trách nhiệm rủi ro thuộc về người đã phê duyệt. | |

## 3 · If you change this later
## 3 · Nếu bạn thay đổi quyết định sau này

> **EN:**
> Connector settings are freely reversible: the connectors you’ve added, each group’s scoping, and read-only versus read-write all move in your organization settings. Widening costs members nothing. Narrowing, however, ought to be handled with care: revoking write access or removing a connector breaks the workflows members built on it. It is best practice to announce any access changes so members are aware of them.

**VI:** Cài đặt connector hoàn toàn có thể đảo ngược: các connector bạn đã thêm, phạm vi phân quyền của từng nhóm, cũng như chế độ chỉ đọc hay đọc-ghi đều có thể điều chỉnh trong phần cài đặt tổ chức. Mở rộng quyền không gây bất tiện gì cho thành viên. Tuy nhiên, việc thu hẹp quyền cần được xử lý cẩn trọng: thu hồi quyền ghi hoặc gỡ bỏ một connector sẽ làm gián đoạn các quy trình làm việc mà thành viên đã xây dựng dựa trên đó. Thực hành tốt nhất là luôn thông báo trước mọi thay đổi về quyền truy cập để các thành viên nắm rõ.

## Set up resources
## Thiết lập tài nguyên

> **EN:**
> When you’ve made the call, set up your organization’s connectors. The connectors you add and each group’s connector scoping live with your groups and their role assignments in Organization settings, and, where you use EMA, that is where the member gate becomes yours to stand up centrally as well.

**VI:** Khi đã đưa ra quyết định, hãy thiết lập các Connectors cho tổ chức của bạn. Các Connectors bạn thêm vào và phạm vi áp dụng của từng nhóm sẽ nằm cùng với phần quản lý nhóm và phân quyền vai trò (role assignments) trong mục Organization settings; và khi sử dụng EMA, đó cũng là nơi bạn trực tiếp thiết lập lớp kiểm soát tập trung cho thành viên.

> **EN:**
> - **[Use connectors to extend Claude’s capabilities](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)**: what a connector is and does from the member side: the thing you are gating.

**VI:** - **[Sử dụng Connectors để mở rộng khả năng của Claude](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)**: Connector là gì và hoạt động ra sao từ góc độ thành viên — chính là đối tượng bạn đang kiểm soát quyền truy cập.

> **EN:**
> - **[Get started with custom connectors using remote MCP](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)**: how a custom connector is built and added, so you know what you are approving.

**VI:** - **[Bắt đầu với custom connector sử dụng remote MCP](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)**: cách xây dựng và thêm một custom connector, giúp bạn nắm rõ thứ mình đang phê duyệt.

> **EN:**
> - **[Set up role-based permissions on Enterprise plans](https://support.claude.com/en/articles/13930458-set-up-role-based-permissions-on-enterprise-plans)**: how custom roles control which connectors each group can use.

**VI:** - **[Thiết lập quyền dựa trên vai trò trên gói Enterprise](https://support.claude.com/en/articles/13930458-set-up-role-based-permissions-on-enterprise-plans)**: cách các vai trò tùy chỉnh (custom roles) kiểm soát những Connectors nào từng nhóm được phép sử dụng.

> **EN:**
> - **[Authorize MCP connectors for your entire organization](https://support.claude.com/en/articles/15537633-authorize-mcp-connectors-for-your-entire-organization)**: enterprise-managed authorization — what it does, which connectors and identity providers support it, and how to set it up.

**VI:** - **[Ủy quyền MCP connectors cho toàn tổ chức](https://support.claude.com/en/articles/15537633-authorize-mcp-connectors-for-your-entire-organization)**: cơ chế enterprise-managed authorization (ủy quyền do doanh nghiệp quản lý) — tác dụng, những Connectors và nhà cung cấp danh tính (identity providers) nào hỗ trợ, cùng cách thiết lập.

> **EN:**
> - **[Enterprise-managed authorization (MCP documentation)](https://modelcontextprotocol.io/extensions/auth/enterprise-managed-authorization)**: the standard behind EMA.

**VI:** - **[Enterprise-managed authorization (tài liệu MCP)](https://modelcontextprotocol.io/extensions/auth/enterprise-managed-authorization)**: tiêu chuẩn đứng sau EMA.

> **EN:**
> - **[Configure the sandboxed Bash tool](https://code.claude.com/docs/en/sandboxing)**: Claude Code’s network reach: the sandbox’s allowed domains in its managed settings, which your platform lead owns.

**VI:** - **[Cấu hình công cụ Bash chạy trong sandbox](https://code.claude.com/docs/en/sandboxing)**: phạm vi truy cập mạng của Claude Code — danh sách tên miền được phép trong sandbox tại phần cài đặt được quản lý (managed settings) do trưởng nhóm nền tảng (platform lead) của bạn phụ trách.

## Lesson activity
## Hoạt động bài học

> **EN:**
> Fill the connector table in your companion: connector, who gets it, and depth (read-only or read-write).

**VI:** Điền vào bảng connector trong tài liệu thực hành đi kèm: tên connector, nhóm đối tượng được cấp, và mức độ truy cập (chỉ đọc hoặc đọc-ghi).

> **EN:**
> **What to bring your risk owner:** every row with write access: the workflow that needs it, the group that carries it, and the read-versus-write risk framing from the section above.

**VI:** **Nội dung cần trao đổi với người chịu trách nhiệm quản lý rủi ro (risk owner):** mọi dòng có quyền ghi (write access) — bao gồm quy trình làm việc (workflow) cần quyền đó, nhóm người dùng nắm giữ quyền, và phần phân tích rủi ro giữa quyền đọc và quyền ghi từ mục trên.

> **EN:**
> → Record this in the work-along companion, section Lesson 7.

**VI:** → Ghi lại nội dung này vào tài liệu thực hành đi kèm (work-along companion), mục Lesson 7.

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

**VI:** Cùng kế hoạch triển khai đó ở định dạng PDF có thể điền trực tiếp. [Tải xuống](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

## What’s next
## Tiếp theo là gì

> **EN:**
> The next module, Governance, turns inward to how freely members customize Claude itself: the skills they build, how those skills are shared, and the organization instructions that shape Claude for everyone, along with the governance posture that covers all three.

**VI:** Học phần tiếp theo, Governance (Quản trị), sẽ đi sâu vào mức độ tự do của thành viên khi tùy chỉnh chính Claude: các Skills họ xây dựng, cách chia sẻ những Skills đó, cùng các chỉ dẫn cấp tổ chức (organization instructions) định hình hành vi của Claude cho mọi người và định hướng quản trị bao quát cả ba khía cạnh này.
