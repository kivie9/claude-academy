# 2.1 — One organization or many
**Tiêu đề (VI):** Một hay nhiều tổ chức
- **Khóa học:** Deploying Claude Enterprise with Confidence: The five decisions that shape your rollout · **Chương 2:** Structure & Identity
- **Link bài học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence/488158
- **Bản tiếng Anh nguyên gốc:** [`01-one-organization-or-many.en.md`](./01-one-organization-or-many.en.md)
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
> - Explain what a Claude organization is and what lives inside its boundary

**VI:** - Giải thích **organization** (tổ chức) trong Claude là gì và những gì nằm trong phạm vi của nó

> **EN:**
> - Decide how many organizations your company runs

**VI:** - Quyết định số lượng tổ chức mà công ty bạn sẽ vận hành

> **EN:**
> - Weigh what it would cost to split or merge organizations once members are working

**VI:** - Cân nhắc chi phí khi tách hoặc gộp các tổ chức sau khi các thành viên đã bắt đầu làm việc

> **EN:**
> - Explain how members arrive in the organization you land on, through just-in-time provisioning or directory sync

**VI:** - Giải thích cách thành viên được thêm vào tổ chức bạn chọn thông qua cấp phát tài khoản tức thời (just-in-time provisioning) hoặc đồng bộ thư mục (directory sync)

> **EN:**
> This is the first of the five decisions, Structure & Identity. You’ve confirmed your prerequisites. Now you are ready to make that decision, the one every other decision sits inside: how many Claude organizations you run. First you’ll pin down what an organization is in Claude Enterprise, then you’ll actually make the call, then you’ll set up provisioning, which is how members actually arrive in the organization you land on.

**VI:** Đây là quyết định đầu tiên trong năm quyết định: Cấu trúc & Danh tính (Structure & Identity). Bạn đã xác nhận các điều kiện tiên quyết. Giờ là lúc đưa ra quyết định làm nền tảng cho mọi quyết định khác: công ty bạn sẽ vận hành bao nhiêu tổ chức Claude. Trước tiên, bạn sẽ xác định rõ khái niệm tổ chức trong Claude Enterprise, sau đó đưa ra lựa chọn cụ thể, và cuối cùng thiết lập cơ chế cấp phát tài khoản (provisioning) — cách các thành viên thực sự được thêm vào tổ chức mà bạn đã chọn.

## What an organization is
## Tổ chức là gì

> **EN:**
> In Claude Enterprise, an organization is the boundary around your members, groups, settings, and data, and each contract with Anthropic creates at least one. Organizations don’t share content: projects, conversations, artifacts, and custom skills made in one aren’t reachable from another, and organization settings in one don’t apply in another. Organizations can share sign-in, though: several can link under one parent organization and share its identity provider, domain verification, single sign-on, and provisioning, while billing and usage tracking stay with each organization. See [the parent organization note](https://support.claude.com/en/articles/10276682-important-considerations-before-enabling-single-sign-on-sso-and-jit-scim-provisioning) for more.

**VI:** Trong Claude Enterprise, **organization** (tổ chức) là ranh giới bao quanh các thành viên, nhóm (group), thiết lập và dữ liệu của bạn; mỗi hợp đồng với Anthropic sẽ tạo ra ít nhất một tổ chức. Các tổ chức không chia sẻ nội dung với nhau: các **Projects**, cuộc hội thoại, **Artifacts** và **Skills** tùy chỉnh được tạo ở tổ chức này sẽ không thể truy cập từ tổ chức khác, và các thiết lập cấp tổ chức ở nơi này cũng không áp dụng sang nơi khác. Tuy nhiên, các tổ chức có thể dùng chung hệ thống đăng nhập: nhiều tổ chức có thể liên kết dưới một tổ chức mẹ (parent organization) để chia sẻ nhà cung cấp danh tính (identity provider), xác minh tên miền, đăng nhập một lần (SSO) và cơ chế cấp phát tài khoản, trong khi việc thanh toán và theo dõi mức sử dụng vẫn tách biệt theo từng tổ chức. Xem thêm tại [lưu ý về tổ chức mẹ](https://support.claude.com/en/articles/10276682-important-considerations-before-enabling-single-sign-on-sso-and-jit-scim-provisioning).

> **EN:**
> From here on, “organization” refers to that boundary in Claude. The company you work for is “your company.”

**VI:** Từ đây trở đi, “tổ chức” dùng để chỉ ranh giới đó trong Claude, còn doanh nghiệp nơi bạn làm việc được gọi là “công ty của bạn”.

## Pluto’s topology
## Mô hình tổ chức của Pluto

> **EN:**
> Pluto has five business units but one Anthropic contract, one identity provider, and no need to keep any unit, even the regulated Payments & Trust, from the others’ data, so it runs one organization. Payments & Trust needs tighter controls than the rest, and Pluto meets that with groups and permissions inside the one organization rather than splitting it into an organization of its own.

**VI:** Pluto có năm đơn vị kinh doanh nhưng chỉ có một hợp đồng với Anthropic, một nhà cung cấp danh tính, và không có nhu cầu ngăn cách dữ liệu của bất kỳ đơn vị nào — kể cả đơn vị chịu quản lý chặt chẽ là Payments & Trust — khỏi các đơn vị còn lại, nên họ chỉ vận hành một tổ chức duy nhất. Payments & Trust cần các biện pháp kiểm soát chặt chẽ hơn phần còn lại, và Pluto đáp ứng điều đó bằng nhóm và phân quyền ngay bên trong một tổ chức thay vì tách thành một tổ chức riêng.

> **EN:**
> The interactive widget below lets you set the three inputs to your company’s answers and shows how changing any one of them moves the recommendation between one organization and several.

**VI:** Công cụ tương tác bên dưới cho phép bạn thiết lập ba thông số đầu vào theo tình hình thực tế của công ty bạn và minh họa cách thay đổi từng thông số sẽ điều chỉnh khuyến nghị giữa một tổ chức hay nhiều tổ chức.

> **EN:**
> One organization is the default. **Name any part of your company that hits a trigger** — each one becomes its own organization.

**VI:** Một tổ chức là lựa chọn mặc định. **Hãy liệt kê bất kỳ bộ phận nào trong công ty bạn chạm phải điều kiện tách** — mỗi bộ phận đó sẽ trở thành một tổ chức riêng.

> **EN:**
> Must sign its own contract with Anthropic*a separate legal agreement, not a cost center**

**VI:** Phải ký hợp đồng riêng với Anthropic*một thỏa thuận pháp lý độc lập, không phải trung tâm chi phí (cost center)**

> **EN:**
> Identity provider can’t join your main sign-ina separate tenant that won’t federate**

**VI:** Nhà cung cấp danh tính không thể gộp vào hệ thống đăng nhập chính — một tenant riêng không thể liên kết (federate)**

> **EN:**
> Must be provably walled off from the resta regulator or contract demands a wall, not tighter settings*

**VI:** Phải được cô lập có bằng chứng rõ ràng khỏi phần còn lại — cơ quan quản lý hoặc hợp đồng yêu cầu tách biệt hoàn toàn, không chỉ siết chặt thiết lập*

> **EN:**
> Primary organizationYour organizationeverything that doesn’t need its own wall

**VI:** Tổ chức chính — Tổ chức của bạn — mọi bộ phận không cần tường ngăn riêng

> **EN:**
> **1** organizationCopy for your companion

**VI:** **1** tổ chức — Sao chép vào tài liệu đồng hành của bạn

## 1 · Your decision
## 1 · Quyết định của bạn

> **EN:**
> How many Claude organizations does your company run: one, or more than one?

**VI:** Công ty bạn sẽ vận hành bao nhiêu tổ chức Claude: một, hay nhiều hơn một?

## 2 · The choices you can make
## 2 · Các lựa chọn bạn có thể đưa ra

> **EN:**
> | | **The choice** | | **When you’d choose it** | | **What it means and the impact it has** | |

**VI:** | | **Lựa chọn** | | **Khi nào nên chọn** | | **Ý nghĩa và tác động** | |

> **EN:**
> | | **One Claude Enterprise organization** | | If none of the three situations below is true of your company. | | Your controls live in one place, your groups do the internal separation, and every later decision gets made once instead of once per organization.Separate spend caps, connector settings, or a stricter posture for one unit are group-and-role work inside the one organization — not reasons to split. | |

**VI:** | | **Một tổ chức Claude Enterprise** | | Khi không có tình huống nào trong ba tình huống bên dưới đúng với công ty của bạn. | | Toàn bộ kiểm soát tập trung ở một nơi, việc phân tách nội bộ do các nhóm đảm nhiệm, và mọi quyết định sau này chỉ cần thực hiện một lần thay vì lặp lại cho từng tổ chức. Hạn mức chi tiêu riêng, thiết lập **Connectors** hoặc chính sách bảo mật chặt chẽ hơn cho một đơn vị đều là việc phân nhóm và phân quyền bên trong cùng một tổ chức — không phải lý do để tách tổ chức. | |

> **EN:**
> | | **Several organizations, split along contract lines** | | Business units need separate contracts with Anthropic, not just separate cost centers on one bill. | | Run one organization per separate contract, and treat each as its own rollout: the five decisions repeat per organization. | |

**VI:** | | **Nhiều tổ chức, tách theo hợp đồng** | | Các đơn vị kinh doanh cần ký hợp đồng riêng với Anthropic, chứ không chỉ tách trung tâm chi phí trên cùng một hóa đơn. | | Vận hành một tổ chức cho mỗi hợp đồng riêng biệt và coi mỗi tổ chức như một đợt triển khai độc lập: năm quyết định sẽ được lặp lại cho từng tổ chức. | |

> **EN:**
> | | **Several organizations, split along identity lines** | | You run distinct identity providers (e.g., one unit on Okta and another on Microsoft Entra ID) that can’t be joined into one shared sign-in. | | Same as above: one organization per identity boundary, each configured on its own. | |

**VI:** | | **Nhiều tổ chức, tách theo ranh giới danh tính** | | Bạn vận hành các nhà cung cấp danh tính khác nhau (ví dụ: một đơn vị dùng Okta và đơn vị khác dùng Microsoft Entra ID) mà không thể hợp nhất vào một hệ thống đăng nhập dùng chung. | | Tương tự như trên: mỗi ranh giới danh tính là một tổ chức và được cấu hình độc lập. | |

> **EN:**
> | | **Several organizations, split along a data-isolation line** | | One part of the company must be walled off from another’s data, by regulation or contract. | | Same as above, with the boundary drawn where the isolation requirement is, once your compliance owner confirms an organization boundary satisfies it. | |

**VI:** | | **Nhiều tổ chức, tách theo yêu cầu cô lập dữ liệu** | | Một bộ phận của công ty bắt buộc phải tách biệt hoàn toàn khỏi dữ liệu của bộ phận khác theo quy định pháp lý hoặc hợp đồng. | | Tương tự như trên, với ranh giới được đặt tại đúng vị trí có yêu cầu cô lập, sau khi người phụ trách tuân thủ (compliance owner) xác nhận rằng ranh giới cấp tổ chức đáp ứng được yêu cầu đó. | |

## 3 · If you change this later
## 3 · Nếu bạn thay đổi quyết định này sau này

> **EN:**
> Merging or splitting two organizations requires a full rebuild. Because nothing crosses the organization boundary, splitting one organization into two means standing up a second organization, sorting out domain verification across both, and re-provisioning the members who move. Merging two organizations into one runs into the same wall from the other side. Both are disruptive for the people affected, so weigh this before you commit to the change.

**VI:** Việc gộp hoặc tách hai tổ chức đòi hỏi phải xây dựng lại từ đầu. Vì không có dữ liệu nào đi qua được ranh giới tổ chức, việc tách một tổ chức thành hai đồng nghĩa với việc phải dựng tổ chức thứ hai, xử lý xác minh tên miền cho cả hai bên và cấp phát lại tài khoản cho những thành viên chuyển sang. Gộp hai tổ chức thành một cũng vấp phải rào cản tương tự theo chiều ngược lại. Cả hai đều gây gián đoạn cho những người bị ảnh hưởng, vì vậy hãy cân nhắc kỹ trước khi chốt thay đổi.

> **EN:**
> Adding a separate second organization later is cheaper than pulling apart one organization you consolidated too much.

**VI:** Việc bổ sung thêm một tổ chức thứ hai tách biệt về sau sẽ ít tốn kém hơn so với việc tách rời một tổ chức mà bạn đã gộp quá mức ngay từ đầu.

## Set up resources
## Tài liệu thiết lập

> **EN:**
> With your organization boundary set, you determine the preferred way to provision members at your organization. Both paths run through the identity provider you set up as a prerequisite. Just-in-time (JIT) provisioning creates a member the first time they sign in. Directory sync (SCIM) pushes members, and their group memberships, from your directory ahead of time. With JIT alone, groups don’t sync; you create and maintain them by hand, and the group decision in Lesson 5 reads the same either way.

**VI:** Khi đã xác định xong ranh giới tổ chức, bạn cần chọn phương thức phù hợp để cấp phát tài khoản thành viên cho tổ chức của mình. Cả hai hướng đều đi qua nhà cung cấp danh tính mà bạn đã thiết lập ở bước điều kiện tiên quyết. Cấp phát tức thời (**Just-in-time provisioning — JIT**) sẽ tự động tạo tài khoản thành viên ngay trong lần đăng nhập đầu tiên của họ. Đồng bộ thư mục (**Directory sync — SCIM**) đẩy sẵn danh sách thành viên cùng thông tin thuộc nhóm của họ từ hệ thống thư mục sang Claude. Nếu chỉ dùng JIT, các nhóm sẽ không tự động đồng bộ; bạn phải tạo và duy trì thủ công, dù vậy quyết định về nhóm ở Bài 5 vẫn không thay đổi ở cả hai cách.

> **EN:**
> Directory sync automates the group structure and provisioning, so when people change teams in the directory, Claude follows. That matters for everything after this lesson: a control is only as accurate as the membership list underneath it. If your directory is already accurate, sync keeps your Claude groups matched to it with no manual upkeep.

**VI:** Đồng bộ thư mục tự động hóa cả cấu trúc nhóm lẫn việc cấp phát tài khoản, vì vậy khi nhân sự chuyển đội nhóm trong thư mục, Claude cũng tự động cập nhật theo. Điều này rất quan trọng cho toàn bộ các phần sau bài học này: một cơ chế kiểm soát chỉ chính xác ngang với danh sách thành viên bên dưới nó. Nếu dữ liệu thư mục của bạn vốn đã chuẩn xác, tính năng đồng bộ sẽ giữ cho các nhóm trên Claude luôn khớp với thư mục mà không cần bảo trì thủ công.

> **EN:**
> - **[Important considerations before enabling SSO and JIT/SCIM provisioning](https://support.claude.com/en/articles/10276682-important-considerations-before-enabling-single-sign-on-sso-and-jit-scim-provisioning)**: what to check before you turn provisioning on, including the parent organization note.

**VI:** - **[Những lưu ý quan trọng trước khi bật SSO và cấp phát JIT/SCIM](https://support.claude.com/en/articles/10276682-important-considerations-before-enabling-single-sign-on-sso-and-jit-scim-provisioning)**: những điều cần kiểm tra trước khi bật tính năng cấp phát tài khoản, bao gồm cả lưu ý về tổ chức mẹ.

> **EN:**
> - **[How SCIM sync works for Enterprise organizations](https://support.claude.com/en/articles/14499648-how-scim-sync-works-for-enterprise-organizations)**: how directory sync carries members and their group memberships into the organization.

**VI:** - **[Cách đồng bộ SCIM hoạt động đối với các tổ chức Enterprise](https://support.claude.com/en/articles/14499648-how-scim-sync-works-for-enterprise-organizations)**: cách đồng bộ thư mục đưa thông tin thành viên và quyền thành viên nhóm vào tổ chức.

> **EN:**
> - **[Set up JIT or SCIM provisioning](https://support.claude.com/en/articles/13133195-set-up-jit-or-scim-provisioning)**: the steps for both provisioning paths.

**VI:** - **[Thiết lập cấp phát JIT hoặc SCIM](https://support.claude.com/en/articles/13133195-set-up-jit-or-scim-provisioning)**: các bước cấu hình cho cả hai phương thức cấp phát tài khoản.

> **EN:**
> - **[Set up single sign-on (SSO)](https://support.claude.com/en/articles/13132885-set-up-single-sign-on-sso)**: the SSO configuration each organization needs in place before provisioning turns on.

**VI:** - **[Thiết lập đăng nhập một lần (SSO)](https://support.claude.com/en/articles/13132885-set-up-single-sign-on-sso)**: cấu hình SSO mà mỗi tổ chức cần hoàn tất trước khi bật tính năng cấp phát tài khoản.

## Lesson activity
## Hoạt động trong bài học

> **EN:**
> Use the interactive above as your workspace: set each of the three inputs to your company’s answer and read the recommendation. Then decide your count: one organization or many, and, if many, which input draws each wall and where it goes.

**VI:** Hãy sử dụng công cụ tương tác phía trên làm không gian làm việc của bạn: thiết lập từng thông số trong ba thông số đầu vào theo câu trả lời của công ty bạn và đọc khuyến nghị. Sau đó, quyết định số lượng tổ chức: một hay nhiều, và nếu chọn nhiều tổ chức, hãy xác định thông số nào tạo nên từng ranh giới tách biệt và ranh giới đó nằm ở đâu.

> **EN:**
> If the decision isn’t yours alone (a subsidiary’s counsel, a data-residency ruling, an identity team that owns your directory), the companion section doubles as the brief you hand the owner: the three inputs above, plus where you landed, and why.

**VI:** Nếu quyết định này không chỉ do một mình bạn đưa ra (cần sự tham gia của bộ phận pháp chế công ty con, quy định về lưu trú dữ liệu, hoặc đội ngũ quản lý danh tính đang nắm giữ thư mục của bạn), phần tài liệu đồng hành cũng đóng vai trò như bản tóm tắt để bạn gửi cho người phụ trách: bao gồm ba thông số đầu vào ở trên, lựa chọn bạn đề xuất và lý do.

> **EN:**
> → Record this in the work-along companion, section Lesson 4.

**VI:** → Ghi lại nội dung này vào tài liệu đồng hành thực hành (work-along companion), mục Bài 4.

## Downloads
## Tài liệu tải xuống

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

**VI:** Cùng kế hoạch triển khai đó ở định dạng PDF có thể điền trực tiếp. [Tải xuống](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

## What’s next
## Tiếp theo là gì

> **EN:**
> The next lesson covers what a group is, what a member gets when they belong to two groups (the union rule), and how to choose the pattern your groups follow.

**VI:** Bài học tiếp theo sẽ trình bày khái niệm nhóm (group), quyền lợi một thành viên nhận được khi thuộc đồng thời hai nhóm (quy tắc hợp — union rule), và cách lựa chọn mô hình phân nhóm phù hợp.
