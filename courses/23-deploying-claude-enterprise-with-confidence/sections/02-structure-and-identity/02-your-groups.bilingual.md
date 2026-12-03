# 2.2 — Your groups
**Tiêu đề (VI):** Các nhóm của bạn
- **Khóa học:** Deploying Claude Enterprise with Confidence: The five decisions that shape your rollout · **Chương 2:** Structure & Identity
- **Link bài học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence/488159
- **Bản tiếng Anh nguyên gốc:** [`02-your-groups.en.md`](./02-your-groups.en.md)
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
> - Explain what a group is and how nearly every later control attaches to groups rather than to individual members

**VI:** - Giải thích khái niệm nhóm (group) và cách hầu hết mọi cơ chế kiểm soát về sau đều gắn với nhóm thay vì từng thành viên riêng lẻ

> **EN:**
> - Predict what a member gets when they belong to two groups, and how to restrict capabilities purposefully

**VI:** - Dự đoán quyền hạn mà một thành viên nhận được khi thuộc về hai nhóm, cũng như cách giới hạn các khả năng một cách có chủ đích

> **EN:**
> - Choose the pattern your groups will follow, and know what it costs to change the mapping once members are working with Claude

**VI:** - Chọn mô hình tổ chức nhóm phù hợp và nắm rõ chi phí khi thay đổi ánh xạ (mapping) sau khi các thành viên đã bắt đầu làm việc với Claude

> **EN:**
> This is still the first of the five decisions, Structure & Identity. You’ve set the organization boundary. Now you can move on to what goes into it: your groups and the roles they carry. Groups are the unit that nearly every later decision attaches to.

**VI:** Nội dung này vẫn nằm trong quyết định đầu tiên trong năm quyết định: Cấu trúc & Danh tính (Structure & Identity). Bạn đã thiết lập xong ranh giới tổ chức. Giờ đây, bạn có thể chuyển sang phần bên trong ranh giới đó: các nhóm và những vai trò (role) mà chúng nắm giữ. Nhóm chính là đơn vị mà hầu hết mọi quyết định tiếp theo sẽ gắn vào.

## Groups are the unit nearly every control attaches to
## Nhóm là đơn vị mà hầu hết mọi cơ chế kiểm soát gắn vào

> **EN:**
> Everything else in this module follows from what a group is and what it carries.

**VI:** Mọi nội dung còn lại trong học phần này đều xuất phát từ bản chất của nhóm và những gì nhóm đó mang theo.

> **EN:**
> - **A group is a named set of members.**
>  Your identity provider already sorts your members into groups, and Claude reads them automatically from the SCIM sync. You may have anywhere from hundreds to tens of thousands of members, so configuring one member at a time doesn’t scale. Groups let you configure capabilities for many members at once instead of one at a time.

**VI:** - **Nhóm là một tập hợp thành viên được đặt tên.**
 Nhà cung cấp danh tính (identity provider) của bạn đã phân loại sẵn các thành viên vào từng nhóm, và Claude tự động đọc chúng thông qua đồng bộ SCIM. Tổ chức của bạn có thể có từ vài trăm đến hàng chục nghìn thành viên, nên việc cấu hình từng người một sẽ không thể mở rộng. Nhóm cho phép bạn cấu hình các khả năng cho nhiều thành viên cùng lúc thay vì thao tác từng người.

> **EN:**
> - **One group structure spans every surface your contract covers.**
>  You build a single group structure, not one per surface (e.g., Cowork or Claude Code). The role you attach to a group applies across each of Claude’s surfaces, so what that role grants in one product doesn’t have to be remade for the next.

**VI:** - **Một cấu trúc nhóm duy nhất bao phủ mọi nền tảng trong hợp đồng của bạn.**
 Bạn chỉ xây dựng một cấu trúc nhóm chung, không phải mỗi nền tảng một cấu trúc riêng (ví dụ: Cowork hay Claude Code). Vai trò bạn gắn cho một nhóm sẽ được áp dụng trên tất cả các bề mặt sản phẩm của Claude, nên những quyền mà vai trò đó cấp ở một sản phẩm sẽ không cần phải thiết lập lại cho sản phẩm khác.

> **EN:**
> - **Almost every setting in the four decisions ahead attaches to a group:**
>  Nearly everything you configure, you configure for a group; a handful of settings are organization-wide ceilings instead, and the lessons flag those where they come up.

**VI:** - **Hầu như mọi thiết lập trong bốn quyết định tiếp theo đều gắn với một nhóm:**
 Gần như mọi thứ bạn cấu hình đều được áp dụng cho cấp nhóm; chỉ một số ít thiết lập đóng vai trò là mức trần toàn tổ chức, và các bài học sẽ chỉ rõ những trường hợp đó khi đề cập đến.

> **EN:**
> If you later find yourself wanting to scope a control to a specific subset (“just these three members,” “everyone except contractors”), that’s likely the structure telling you your organization needs another group.

**VI:** Nếu sau này bạn muốn giới hạn một cơ chế kiểm soát cho một tập con cụ thể (“chỉ ba thành viên này”, “mọi người trừ nhân sự hợp đồng”), đó thường là dấu hiệu cho thấy cấu trúc tổ chức của bạn cần thêm một nhóm mới.

## How RBAC works: members, groups, roles
## Cách hoạt động của RBAC: thành viên, nhóm, vai trò

> **EN:**
> Claude Enterprise uses role-based access control (RBAC). There are three parts to this:

**VI:** Claude Enterprise sử dụng cơ chế kiểm soát truy cập dựa trên vai trò — RBAC (role-based access control). Cơ chế này gồm ba thành phần:

> **EN:**
> - **Members:** your people.

**VI:** - **Thành viên (Members):** nhân sự trong tổ chức của bạn.

> **EN:**
> - **Groups:** named sets of members, synced from your identity provider (IdP) over SCIM or, if you don’t sync, created by hand in Organization settings.

**VI:** - **Nhóm (Groups):** các tập hợp thành viên được đặt tên, đồng bộ từ nhà cung cấp danh tính (IdP) qua SCIM hoặc, nếu không đồng bộ, được tạo thủ công trong Organization settings (Cài đặt tổ chức).

> **EN:**
> - **Roles:** sets of permissions you attach to a group. Every member on a custom role gets what the roles on their groups grant.

**VI:** - **Vai trò (Roles):** các tập quyền hạn bạn gắn vào một nhóm. Mọi thành viên sử dụng custom role (vai trò tùy chỉnh) đều nhận được những quyền mà các vai trò trên nhóm của họ cấp.

> **EN:**
> You set access by role, not member by member. To see what a member can do, review the roles on their groups. Change a role, and every member of that group changes at once.

**VI:** Bạn thiết lập quyền truy cập theo vai trò, không phải theo từng thành viên. Để biết một thành viên có thể làm gì, hãy xem các vai trò gắn với những nhóm mà họ thuộc về. Khi bạn thay đổi một vai trò, quyền của mọi thành viên trong nhóm đó sẽ thay đổi đồng loạt.

> **EN:**
> There are three kinds of roles:

**VI:** Có ba loại vai trò:

> **EN:**
> - **Admin roles (Primary Owner, Owner, Admin):** who can change settings, such as inviting members, editing caps, and viewing billing (the last two are Owner-and-above). An Admin can manage members but not billing; an Owner can take most admin actions, but not a few reserved for the Primary Owner, such as exporting your organization’s data and handing the Primary Owner role to someone else; check [Roles and permissions](https://support.claude.com/en/articles/9267276-roles-and-permissions) for the full list before you decide who holds the Primary Owner role.

**VI:** - **Vai trò quản trị (Primary Owner, Owner, Admin):** quyết định ai có thể thay đổi các thiết lập, chẳng hạn như mời thành viên, chỉnh sửa hạn mức sử dụng (cap) và xem thanh toán (hai quyền sau yêu cầu từ cấp Owner trở lên). Một Admin có thể quản lý thành viên nhưng không xem được thông tin thanh toán; một Owner có thể thực hiện hầu hết các tác vụ quản trị, ngoại trừ một số quyền dành riêng cho Primary Owner như xuất dữ liệu của tổ chức và chuyển giao vai trò Primary Owner cho người khác; hãy kiểm tra tài liệu [Roles and permissions](https://support.claude.com/en/articles/9267276-roles-and-permissions) để xem danh sách đầy đủ trước khi quyết định ai sẽ giữ vai trò Primary Owner.

> **EN:**
> - **User roles (User):** what members can do in Claude, including capabilities, model access, and which tools Claude may use on their behalf. Most of this course scopes these through custom roles (see below).

**VI:** - **Vai trò người dùng (User):** quyết định những gì thành viên có thể làm trong Claude, bao gồm các khả năng (capabilities), quyền truy cập model và những công cụ mà Claude được phép sử dụng thay mặt họ. Phần lớn khóa học này sẽ giới hạn các quyền này thông qua custom role (xem bên dưới).

> **EN:**
> - **Custom roles:** a permission set you define when the built-in roles don’t fit. It can carry admin or user permissions.

**VI:** - **Custom roles (Vai trò tùy chỉnh):** tập quyền hạn do bạn tự định nghĩa khi các vai trò tích hợp sẵn không đáp ứng đúng nhu cầu. Vai trò này có thể chứa quyền quản trị hoặc quyền người dùng.

> **EN:**
> A custom role sets four kinds of access, each of which it can hold differently from the organization-wide default:

**VI:** Một custom role thiết lập bốn loại quyền truy cập, và mỗi loại đều có thể được cấu hình khác với mặc định toàn tổ chức:

> **EN:**
> - **Capabilities:** which features are on, for example Claude Code and Cowork.

**VI:** - **Khả năng (Capabilities):** những tính năng nào được bật, ví dụ như Claude Code và Cowork.

> **EN:**
> - **Model access:** which Claude models the group can use.

**VI:** - **Quyền truy cập model (Model access):** những model Claude nào mà nhóm có thể sử dụng.

> **EN:**
> - **Connector permissions:** which connectors the group reaches, and whether it can write through them.

**VI:** - **Quyền đối với Connector (Connector permissions):** nhóm có thể truy cập những connector nào và có được phép ghi dữ liệu thông qua chúng hay không.

> **EN:**
> - **Admin permissions:** for a custom admin role, which admin actions it may perform.

**VI:** - **Quyền quản trị (Admin permissions):** đối với custom admin role, vai trò đó được phép thực hiện những tác vụ quản trị nào.

> **EN:**
> These take effect only for members on a custom role; members on a built-in role keep every surface, model, and connector enabled organization-wide. Setting the role to Custom, by hand or through your IdP role mapping, is part of this lesson’s hand-off.

**VI:** Các thiết lập này chỉ có hiệu lực đối với thành viên sử dụng custom role; những thành viên dùng vai trò tích hợp sẵn vẫn giữ toàn bộ bề mặt sản phẩm, model và connector đang được bật trên phạm vi toàn tổ chức. Việc chuyển vai trò sang Custom — bằng cách chỉnh thủ công hoặc thông qua ánh xạ vai trò trên IdP — là một phần công việc bàn giao của bài học này.

> **EN:**
> When a member belongs to more than one group, their permissions are the union of every group’s role. If any group grants a capability, the member has it, and a narrower group cannot remove what a broader one grants. To hold a tighter boundary, put those members in their own group with its own role, and keep them out of the broad group that carries the sensitive permission.

**VI:** Khi một thành viên thuộc về nhiều hơn một nhóm, quyền hạn của họ là phép hợp (union) của vai trò từ tất cả các nhóm đó. Nếu bất kỳ nhóm nào cấp một khả năng, thành viên sẽ có khả năng đó, và một nhóm hẹp hơn không thể tước bỏ quyền mà một nhóm rộng hơn đã cấp. Để giữ ranh giới chặt chẽ hơn, hãy đặt những thành viên đó vào một nhóm riêng với vai trò riêng, đồng thời đưa họ ra khỏi nhóm rộng đang nắm giữ quyền nhạy cảm.

## Pluto’s groups
## Các nhóm của Pluto

> **EN:**
> Pluto’s group structure is the hybrid pattern: it mirrors its organization chart, one group per business unit plus a cross-unit Engineering group, everywhere except Payments & Trust, whose engineers would otherwise inherit Engineering’s broad connector access through the union. So Pluto added a dedicated payments-eng group with its own role, and its payments engineers sit there rather than in the broad Engineering group, ensuring they only obtain the permissions they need.

**VI:** Cấu trúc nhóm của Pluto đi theo mô hình kết hợp (hybrid): nó phản ánh sơ đồ tổ chức với một nhóm cho mỗi đơn vị kinh doanh cộng thêm một nhóm Engineering liên đơn vị — áp dụng ở mọi nơi ngoại trừ Payments & Trust, vì nếu không, các kỹ sư tại đây sẽ kế thừa quyền truy cập connector rộng của Engineering thông qua quy tắc phép hợp. Do đó, Pluto đã tạo thêm một nhóm payments-eng chuyên biệt với vai trò riêng, và các kỹ sư mảng thanh toán được xếp vào nhóm này thay vì nhóm Engineering chung, đảm bảo họ chỉ nhận đúng những quyền cần thiết.

> **EN:**
> The interactive widget below puts one member in two of Pluto’s groups and shows what she actually gets under the union rule.

**VI:** Tiện ích tương tác bên dưới đặt một thành viên vào hai nhóm của Pluto và minh họa những gì cô ấy thực sự nhận được theo quy tắc phép hợp.

> **EN:**
> Dana is an engineer on Payments & Trust, so she’s in both groups. **Click a region** to see what a member placed there gets.

**VI:** Dana là kỹ sư thuộc bộ phận Payments & Trust, nên cô ấy nằm trong cả hai nhóm. **Nhấp vào một vùng** để xem thành viên được đặt tại đó sẽ nhận được những gì.

> **EN:**
> Both groups — Dana5 + 4 → **7** distinct

**VI:** Cả hai nhóm — Dana5 + 4 → **7** quyền riêng biệt

> **EN:**
> ****Chat****File uploads**Claude Code**GitHub connector**Web search**Ledger tool (read-only)**Shared Projects

**VI:** ****Chat****Tải tệp lên**Claude Code**GitHub connector**Tìm kiếm web**Công cụ Ledger (chỉ đọc)**Shared Projects

> **EN:**
> **Engineering grants it**payments-eng grants it

**VI:** **Engineering cấp quyền này**payments-eng cấp quyền này

> **EN:**
> The union only adds. payments-eng removes nothing Engineering granted.

**VI:** Phép hợp chỉ cộng thêm. payments-eng không loại bỏ bất kỳ quyền nào mà Engineering đã cấp.

## 1 · Your decision
## 1 · Quyết định của bạn

> **EN:**
> Which group pattern do your controls attach to: what are your groups, and which of the later controls (surfaces, connectors, governance, caps) does each carry?

**VI:** Các cơ chế kiểm soát của bạn sẽ gắn với mô hình nhóm nào: tổ chức của bạn có những nhóm nào, và mỗi nhóm sẽ mang theo những cơ chế kiểm soát nào về sau (bề mặt sản phẩm, connector, quản trị, hạn mức)?

## 2 · The choices you can make
## 2 · Các lựa chọn dành cho bạn

> **EN:**
> | | **The choice** | | **When you’d choose it** | | **What it means and the impact it has** | |

**VI:** | | **Lựa chọn** | | **Khi nào nên chọn** | | **Ý nghĩa và tác động** | |

> **EN:**
> | | **Mirror your company’s org chart** | | Controls only need to vary by department rather than by risk. The shape typically already exists in your identity provider. | | One Claude group per department or team. All later controls land on department lines. A risk boundary that cuts across departments has no group to attach to until you add one. | |

**VI:** | | **Phản ánh sơ đồ tổ chức công ty** | | Các cơ chế kiểm soát chỉ cần thay đổi theo phòng ban chứ không theo mức độ rủi ro. Cấu trúc này thường đã có sẵn trong nhà cung cấp danh tính của bạn. | | Mỗi phòng ban hoặc nhóm làm việc tương ứng một nhóm trên Claude. Mọi cơ chế kiểm soát về sau đều áp dụng theo ranh giới phòng ban. Một ranh giới rủi ro xuyên suốt nhiều phòng ban sẽ chưa có nhóm để gắn vào cho đến khi bạn tạo thêm. | |

> **EN:**
> | | **Tier by risk** | | A regulated function needs at least one control (usually connectors, governance, or visibility) tighter than its parent department — a boundary department groups alone can’t express. | | A small number of groups that cut across departments by how sensitive the work is. Controls attach by sensitivity rather than department, so an everyday control that varies by department has no group shaped for it. | |

**VI:** | | **Phân tầng theo mức độ rủi ro** | | Một bộ phận chịu quản lý chặt chẽ cần ít nhất một cơ chế kiểm soát (thường là connector, quản trị hoặc khả năng hiển thị) siết chặt hơn phòng ban mẹ — ranh giới mà chỉ riêng các nhóm theo phòng ban không thể diễn tả được. | | Một số ít nhóm cắt ngang các phòng ban dựa trên mức độ nhạy cảm của công việc. Cơ chế kiểm soát gắn theo mức độ nhạy cảm thay vì phòng ban, nên các kiểm soát thường ngày vốn khác nhau theo từng phòng ban sẽ không có nhóm phù hợp để áp dụng. | |

> **EN:**
> | | **Hybrid approach** | | Everyday controls fit the department shape, but a boundary doesn’t fit inside any department. Companies that need a risk boundary typically end up here. | | Department groups for the everyday controls, plus a dedicated group carved out where the boundary sits. Each control lands on a group shaped for it — just keep the carved-out members out of the broad group, since the union rule can’t take a permission away. | |

**VI:** | | **Phương pháp kết hợp (Hybrid)** | | Các cơ chế kiểm soát thường ngày khớp với cấu trúc phòng ban, nhưng có một ranh giới không nằm gọn trong bất kỳ phòng ban nào. Các công ty cần ranh giới rủi ro thường sẽ chọn mô hình này. | | Dùng nhóm theo phòng ban cho các kiểm soát thường ngày, kết hợp tách riêng một nhóm chuyên biệt tại vị trí có ranh giới. Mỗi cơ chế kiểm soát đều gắn đúng với một nhóm phù hợp — chỉ cần đảm bảo giữ các thành viên được tách riêng nằm ngoài nhóm rộng, vì quy tắc phép hợp không thể thu hồi quyền. | |

## 3 · If you change this later
## 3 · Nếu bạn thay đổi quyết định này về sau

> **EN:**
> The group structure itself is low stakes to change. You can add a group, rename one, or change the role attached to it. The mapping is what to treat with care: the rule that membership in an IdP group grants a role in Claude. Once a mapping is live, changing it changes access for every member it covers, and reversing it means a second mass change, not a simple undo.

**VI:** Bản thân cấu trúc nhóm có rủi ro thay đổi thấp. Bạn có thể thêm nhóm, đổi tên nhóm hoặc thay đổi vai trò gắn với nhóm đó. Điều cần thận trọng chính là phần ánh xạ (mapping): quy tắc quy định rằng tư cách thành viên trong một nhóm IdP sẽ cấp một vai trò tương ứng trên Claude. Một khi ánh xạ đã đi vào hoạt động, việc thay đổi nó sẽ làm thay đổi quyền truy cập của toàn bộ thành viên thuộc phạm vi ánh xạ đó, và để hoàn tác thì bạn phải thực hiện một đợt thay đổi hàng loạt lần thứ hai chứ không thể hoàn tác đơn giản.

## Set up resources
## Tài nguyên thiết lập

> **EN:**
> When you’ve made the call, groups and their role assignments live in Organization settings, while membership itself syncs from your identity provider.

**VI:** Sau khi đã chốt phương án, các nhóm và việc gán vai trò sẽ nằm trong Organization settings (Cài đặt tổ chức), còn danh sách thành viên sẽ được đồng bộ từ nhà cung cấp danh tính của bạn.

> **EN:**
> - **[Manage groups and group spend limits on Enterprise plans](https://support.claude.com/en/articles/13799932-manage-groups-and-group-spend-limits-on-enterprise-plans)**: creating groups and attaching roles.

**VI:** - **[Quản lý nhóm và giới hạn chi tiêu của nhóm trên gói Enterprise](https://support.claude.com/en/articles/13799932-manage-groups-and-group-spend-limits-on-enterprise-plans)**: cách tạo nhóm và gắn vai trò.

> **EN:**
> - **[Manage custom roles on Enterprise plans](https://support.claude.com/en/articles/13930452-manage-custom-roles-on-enterprise-plans)**: defining a role when the built-in ones don’t fit.

**VI:** - **[Quản lý vai trò tùy chỉnh trên gói Enterprise](https://support.claude.com/en/articles/13930452-manage-custom-roles-on-enterprise-plans)**: cách định nghĩa vai trò khi các vai trò tích hợp sẵn không phù hợp.

> **EN:**
> - **[Roles and permissions](https://support.claude.com/en/articles/9267276-roles-and-permissions)**: what each built-in role grants, so a group holds the role that matches the reach you intend.

**VI:** - **[Vai trò và quyền hạn](https://support.claude.com/en/articles/9267276-roles-and-permissions)**: những quyền mà từng vai trò tích hợp sẵn cấp phát, giúp đảm bảo mỗi nhóm giữ đúng vai trò khớp với phạm vi bạn dự định.

> **EN:**
> - **[Set up role-based permissions on Enterprise plans](https://support.claude.com/en/articles/13930458-set-up-role-based-permissions-on-enterprise-plans)**: attaching a role’s permissions to a group.

**VI:** - **[Thiết lập quyền dựa trên vai trò trên gói Enterprise](https://support.claude.com/en/articles/13930458-set-up-role-based-permissions-on-enterprise-plans)**: cách gắn quyền hạn của một vai trò vào nhóm.

> **EN:**
> - **[How SCIM sync works for Enterprise organizations](https://support.claude.com/en/articles/14499648-how-scim-sync-works-for-enterprise-organizations)**: how synced directory groups keep membership current with no manual upkeep.

**VI:** - **[Cách hoạt động của đồng bộ SCIM cho tổ chức Enterprise](https://support.claude.com/en/articles/14499648-how-scim-sync-works-for-enterprise-organizations)**: cách các nhóm thư mục được đồng bộ luôn giữ danh sách thành viên cập nhật mà không cần bảo trì thủ công.

## Lesson activity
## Hoạt động bài học

> **EN:**
> Sketch your groups against the union rule: list each group and what its role grants, then name the members or functions that must be tightly bounded and the dedicated group that bounds them. If you have a regulated function, confirm its members are correctly restricted.

**VI:** Phác thảo các nhóm của bạn theo quy tắc hợp (union rule): liệt kê từng nhóm và các quyền mà role của nhóm đó cấp, sau đó nêu tên những thành viên hoặc bộ phận chức năng cần được giới hạn chặt chẽ cùng nhóm chuyên biệt áp dụng giới hạn cho họ. Nếu tổ chức có bộ phận chịu quy định quản lý nghiêm ngặt, hãy xác nhận các thành viên trong đó đã được hạn chế quyền đúng mức.

> **EN:**
> **What to bring your identity team:** the pattern you chose, the rule that turns your IdP groups into Claude groups (plus any exception), any group whose role differs from your standard custom role, and which IdP group maps to the Custom role. If provisioning isn’t yours to run, this is the brief you hand them.

**VI:** **Nội dung cần trao đổi với đội ngũ quản lý danh tính:** mô hình bạn đã chọn, quy tắc chuyển đổi các nhóm IdP thành nhóm Claude (kèm mọi ngoại lệ), bất kỳ nhóm nào có role khác với custom role tiêu chuẩn của bạn, và nhóm IdP nào ánh xạ sang vai trò Custom. Nếu bạn không trực tiếp phụ trách cấp phép truy cập (provisioning), đây chính là bản tóm tắt yêu cầu để bàn giao cho họ.

> **EN:**
> → Record this in the work-along companion, section Lesson 5.

**VI:** → Ghi lại nội dung này vào tài liệu đồng hành thực hành (work-along companion), mục Lesson 5.

## Downloads
## Tài liệu tải về

> **EN:**
> - ### Work-along companion (Word)

**VI:** - ### Tài liệu đồng hành thực hành (Word)

> **EN:**
> The editable Word version of the rollout plan you fill in lesson by lesson. [Download](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

**VI:** Phiên bản Word có thể chỉnh sửa của kế hoạch triển khai để bạn điền dần qua từng bài học. [Tải xuống](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

> **EN:**
> - ### Work-along companion (PDF)

**VI:** - ### Tài liệu đồng hành thực hành (PDF)

> **EN:**
> The same rollout plan as a fillable PDF. [Download](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

**VI:** Cùng bản kế hoạch triển khai đó ở định dạng PDF có thể điền trực tiếp. [Tải xuống](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

## What’s next
## Tiếp theo là gì

> **EN:**
> The next lesson covers which Claude surfaces you’ll grant to each group, along with how to phase that access and how the model defaults, organization-wide and per role, decide what each group runs on.

**VI:** Bài học tiếp theo sẽ đề cập đến việc cấp quyền sử dụng các giao diện Claude nào cho từng nhóm, cách phân giai đoạn cấp quyền truy cập đó, cũng như cách các cấu hình model mặc định — ở cấp độ toàn tổ chức và theo từng role — quyết định model mà mỗi nhóm sẽ sử dụng.
