# 1.3 — Prerequisites
**Tiêu đề (VI):** Điều kiện tiên quyết
- **Khóa học:** Deploying Claude Enterprise with Confidence: The five decisions that shape your rollout · **Chương 1:** The Plan
- **Link bài học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence/488156
- **Bản tiếng Anh nguyên gốc:** [`03-prerequisites.en.md`](./03-prerequisites.en.md)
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
> - Locate the three places you’ll work from as an admin and what you’ll do in each

**VI:** - Xác định ba nơi bạn sẽ làm việc với vai trò admin và những việc cần làm ở mỗi nơi

> **EN:**
> - Identify the different roles in a Claude Enterprise organization

**VI:** - Nhận diện các vai trò khác nhau trong một tổ chức Claude Enterprise

> **EN:**
> - Confirm the six prerequisites your group structure depends on, and which four are must-dos before setup

**VI:** - Xác nhận sáu điều kiện tiên quyết mà cấu trúc nhóm phụ thuộc vào, và xác định bốn điều kiện bắt buộc trước khi thiết lập

> **EN:**
> You’ve named the owners and stakeholders for each decision. Before you actually make the first one, you’ll cover three areas of groundwork, taking each in turn:

**VI:** Bạn đã chỉ định những người phụ trách và các bên liên quan cho từng quyết định. Trước khi thực sự đưa ra quyết định đầu tiên, bạn sẽ lần lượt tìm hiểu ba phần nền tảng sau:

> **EN:**
> - **Where you’ll be working:** the three places you’ll administer Claude Enterprise.

**VI:** - **Nơi bạn sẽ làm việc:** ba khu vực bạn dùng để quản trị Claude Enterprise.

> **EN:**
> - **Who can do what:** the roles that gate every action in your organization settings.

**VI:** - **Ai có thể làm gì:** các vai trò kiểm soát quyền thực hiện mọi thao tác trong phần cài đặt tổ chức.

> **EN:**
> - **The prerequisite check:** six items to confirm before you choose a group structure, then domain claiming, a setting you can’t undo.

**VI:** - **Kiểm tra điều kiện tiên quyết:** sáu hạng mục cần xác nhận trước khi chọn cấu trúc nhóm, sau đó là xác nhận quyền sở hữu tên miền (domain claiming) — một thiết lập không thể hoàn tác.

> **EN:**
> Your identity team may already have much of this in place for other systems. Your task here is to know what still needs to be in place and who owns getting it there.

**VI:** Đội ngũ quản lý danh tính (identity team) của bạn có thể đã chuẩn bị sẵn phần lớn các hạng mục này cho những hệ thống khác. Nhiệm vụ của bạn ở đây là nắm rõ những gì vẫn còn thiếu và ai là người chịu trách nhiệm hoàn thiện.

## Where you’ll be working
## Nơi bạn sẽ làm việc

> **EN:**
> You administer Claude Enterprise from three places. Knowing which holds what keeps you from fruitlessly hunting for settings. A fourth, Claude Code’s managed settings, belongs to your platform lead (Lesson 6).

**VI:** Bạn quản trị Claude Enterprise từ ba nơi. Biết rõ nơi nào chứa thiết lập gì sẽ giúp bạn không mất công tìm kiếm vô ích. Khu vực thứ tư — các thiết lập được quản lý (managed settings) của Claude Code — thuộc quyền phụ trách của trưởng nhóm nền tảng (Bài 6).

> **EN:**
> - **Organization settings**: most of the controls in this course — groups and roles, connectors, governance, spend, and visibility. You go here to change what a group is allowed to do.

**VI:** - **Organization settings (Cài đặt tổ chức)**: chứa phần lớn các tùy chọn kiểm soát trong khóa học này — nhóm và vai trò, Connectors, quản trị dữ liệu, chi tiêu và mức độ hiển thị. Bạn vào đây để thay đổi những gì một nhóm được phép làm.

> **EN:**
> - **Your identity provider (IdP), such as Okta, Microsoft Entra ID, or equivalent: group definitions and membership**, which Claude reads through the identity sync. You go here to change who is in a group.

**VI:** - **Nhà cung cấp danh tính (IdP) của bạn, chẳng hạn như Okta, Microsoft Entra ID hoặc tương đương: định nghĩa nhóm và danh sách thành viên**, những thông tin mà Claude đọc qua đồng bộ danh tính (identity sync). Bạn vào đây để thay đổi ai thuộc nhóm nào.

> **EN:**
> - **Claude Console:** API keys and developer access, run as a separate organization with its own admin model. You go here to manage API access, which the settings above don’t govern.

**VI:** - **Claude Console:** quản lý API key và quyền truy cập cho lập trình viên, vận hành như một tổ chức riêng biệt với mô hình quản trị riêng. Bạn vào đây để quản lý quyền truy cập API — phần mà các cài đặt nêu trên không chi phối.

> **EN:**
> A common mix-up is between the first two: if your groups sync, you change membership in your identity provider and permissions in Organization settings.

**VI:** Một nhầm lẫn phổ biến xảy ra giữa hai nơi đầu tiên: nếu các nhóm của bạn được đồng bộ, bạn thay đổi thành viên trong IdP và thay đổi quyền hạn trong Organization settings.

## Who can do what
## Ai có thể làm gì

> **EN:**
> Every member holds a role, one of the four built-in roles (Primary Owner, Owner, Admin, User) or a custom role you define, and every action in your organization settings is gated by them. The exact capabilities that sit with each built-in role shift as the product evolves. See the [Roles and permissions](https://support.claude.com/en/articles/9267276-roles-and-permissions) article for the current capability matrix. Lesson 5 covers the full role picture of User, Admin, and custom roles as part of the group design. The admin side matters now, because it determines who can actually enact the decisions this course walks through.

**VI:** Mỗi thành viên đều nắm giữ một vai trò — thuộc một trong bốn vai trò tích hợp sẵn (Primary Owner, Owner, Admin, User) hoặc một vai trò tùy chỉnh do bạn định nghĩa — và mọi thao tác trong phần cài đặt tổ chức đều được kiểm soát bởi các vai trò này. Quyền hạn cụ thể gắn với từng vai trò tích hợp sẵn có thể thay đổi theo quá trình phát triển của sản phẩm. Xem bài viết [Roles and permissions](https://support.claude.com/en/articles/9267276-roles-and-permissions) để biết ma trận quyền hạn hiện tại. Bài 5 sẽ trình bày bức tranh đầy đủ về User, Admin và các vai trò tùy chỉnh trong phần thiết kế nhóm. Lúc này, khía cạnh quản trị (admin) là điều quan trọng nhất, vì nó quyết định ai có quyền thực thi những quyết định mà khóa học này hướng dẫn.

## The prerequisite check
## Kiểm tra điều kiện tiên quyết

> **EN:**
> The first decision that you’ll make is Structure & Identity. This is the decision that requires the most work to change later, so you want to make sure you’re adequately prepared for it. There are six prerequisites you should have in place before you choose a group structure. Four are must-dos: three block group setup outright, and one is your insurance against locking yourself out. The other two can run in parallel.

**VI:** Quyết định đầu tiên bạn sẽ đưa ra là về Cấu trúc & Danh tính (Structure & Identity). Đây là quyết định tốn nhiều công sức nhất nếu muốn thay đổi về sau, vì vậy bạn cần chuẩn bị thật kỹ lưỡng. Có sáu điều kiện tiên quyết bạn nên hoàn tất trước khi chọn cấu trúc nhóm. Bốn điều kiện là bắt buộc: ba điều kiện sẽ chặn hoàn toàn việc thiết lập nhóm nếu chưa xong, và một điều kiện đóng vai trò bảo hiểm để tránh tự khóa chính mình khỏi hệ thống. Hai điều kiện còn lại có thể thực hiện song song.

> **EN:**
> | | **Prerequisite** | | **Why it matters** | | **Must-do before setup?** | |

**VI:** | | **Điều kiện tiên quyết** | | **Tại sao quan trọng** | | **Bắt buộc trước khi thiết lập?** | |

> **EN:**
> | | At least two members are assigned the Owner role directly, not through a group; if you use IdP role mappings, they are in the group mapped to Owner before you save it | | Keeps a misconfigured group sync from locking your own team out of the settings that would fix it | | Yes: your lockout insurance; do it before you configure single sign-on | |

**VI:** | | Có ít nhất hai thành viên được gán vai trò Owner trực tiếp, không qua nhóm; nếu dùng ánh xạ vai trò từ IdP, họ phải nằm sẵn trong nhóm được ánh xạ tới Owner trước khi bạn lưu cấu hình | | Ngăn việc cấu hình đồng bộ nhóm bị sai khiến chính đội ngũ của bạn bị khóa khỏi phần cài đặt dùng để sửa lỗi đó | | Có: bảo hiểm chống khóa tài khoản; hãy làm trước khi cấu hình single sign-on | |

> **EN:**
> | | Your domain is verified | | Single sign-on can’t be configured until the domain is verified | | Yes: blocks group setup | |

**VI:** | | Tên miền (domain) của bạn đã được xác minh | | Không thể cấu hình single sign-on cho đến khi tên miền được xác minh | | Có: chặn việc thiết lập nhóm | |

> **EN:**
> | | The identity provider connection is configured and single sign-on is enforced | | Claude reads groups from your IdP; no connection, no sync | | Yes: blocks group setup | |

**VI:** | | Kết nối tới IdP đã được cấu hình và single sign-on đã được áp dụng bắt buộc | | Claude đọc danh sách nhóm từ IdP của bạn; không có kết nối thì không thể đồng bộ | | Có: chặn việc thiết lập nhóm | |

> **EN:**
> | | The provisioning app is set up in your identity provider | | This is the IdP side of the sync; without it, groups don’t push | | Yes: blocks group setup | |

**VI:** | | Ứng dụng cấp phát tài khoản (provisioning app) đã được thiết lập trong IdP | | Đây là phía IdP của quá trình đồng bộ; thiếu nó thì các nhóm sẽ không được đẩy sang | | Có: chặn việc thiết lập nhóm | |

> **EN:**
> | | You have a naming convention for the Claude groups you’ll create | | Easy to agree on before groups exist; renaming later just needs a resync | | No: can run in parallel | |

**VI:** | | Bạn đã có quy ước đặt tên cho các nhóm Claude sắp tạo | | Dễ thống nhất trước khi tạo nhóm; đổi tên về sau chỉ cần đồng bộ lại | | Không: có thể làm song song | |

> **EN:**
> | | The billing owner is identified | | Needed for the contract and for the spend decisions (Lessons 9 and 10) | | No: not needed until the spend decisions | |

**VI:** | | Đã xác định người phụ trách thanh toán (billing owner) | | Cần cho hợp đồng và các quyết định về chi tiêu (Bài 9 và Bài 10) | | Không: chưa cần cho đến khi đưa ra các quyết định về chi tiêu | |

## A closer look at lockout insurance and domain claiming
## Tìm hiểu kỹ hơn về bảo hiểm chống khóa tài khoản và xác nhận quyền sở hữu tên miền

> **EN:**
> Lockout insurance deserves a closer look than the table gives it, and so does a setting that comes after the prerequisites: domain claiming.

**VI:** Bảo hiểm chống khóa tài khoản xứng đáng được xem xét kỹ hơn so với bảng tóm tắt, và một thiết lập đi sau các điều kiện tiên quyết cũng vậy: xác nhận quyền sở hữu tên miền (domain claiming).

> **EN:**
> Regarding lockout insurance, you should give at least two members the Owner role. Without IdP role mappings, assign them directly by name, so a group-sync error can’t take admin access away. With IdP role mappings, put those same people in the group mapped to Owner before you save the mapping. Once mappings are on, a direct assignment alone won’t restore your access; only the Primary Owner, who is never auto-removed, can.

**VI:** Về bảo hiểm chống khóa tài khoản, bạn nên cấp vai trò Owner cho ít nhất hai thành viên. Nếu không dùng ánh xạ vai trò từ IdP, hãy gán trực tiếp theo tên để lỗi đồng bộ nhóm không thể tước mất quyền admin. Nếu có dùng ánh xạ vai trò từ IdP, hãy đưa những người này vào nhóm được ánh xạ tới Owner trước khi bạn lưu thiết lập ánh xạ. Một khi ánh xạ đã bật, chỉ riêng việc gán trực tiếp sẽ không thể khôi phục quyền truy cập cho bạn; chỉ có Primary Owner — người không bao giờ bị tự động xóa — mới làm được điều đó.

> **EN:**
> The Primary Owner deserves special attention because it holds actions no other role can perform, and a couple of them come back later in the course. Give each admin the least-powerful role that covers their job, and keep the Primary Owner out of day-to-day admin duty. If the Primary Owner isn’t you, find out now who should hold this role.

**VI:** Vai trò Primary Owner cần được chú ý đặc biệt vì nó nắm giữ những thao tác mà không vai trò nào khác thực hiện được, và một vài trong số đó sẽ xuất hiện lại ở các phần sau của khóa học. Hãy cấp cho mỗi admin vai trò có quyền hạn tối thiểu đủ để đáp ứng công việc của họ, và tránh dùng Primary Owner cho các tác vụ quản trị hằng ngày. Nếu bạn không phải là Primary Owner, hãy xác định ngay từ bây giờ ai là người nên giữ vai trò này.

> **EN:**
> Then there’s domain claiming. People at your company may have already been using Claude on a non-Enterprise account that they signed up for using a work email before your organization existed in Claude. Until you claim your domain, those accounts sit outside your organization, as does everything the members do in them. Verifying the domain proves you own it; claiming is the separate step that moves the personal accounts already on your domain into your organization and sends anyone who signs up on it later straight into your organization through single sign-on. Once the claim’s 30-day window closes, no personal accounts remain on the domain. The help center’s [domain-claiming](https://support.claude.com/en/articles/14625619-claim-and-migrate-accounts-on-your-domain) and [account-migration](https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization) articles carry the exact steps.

**VI:** Tiếp theo là xác nhận quyền sở hữu tên miền (domain claiming). Nhân sự trong công ty bạn có thể đã dùng Claude bằng tài khoản không thuộc gói Enterprise — đăng ký bằng email công việc trước khi tổ chức của bạn được tạo trên Claude. Cho đến khi bạn thực hiện domain claiming, các tài khoản đó vẫn nằm ngoài tổ chức của bạn, cùng với toàn bộ hoạt động của thành viên trên đó. Xác minh tên miền (verifying) chứng minh bạn là chủ sở hữu; còn domain claiming là bước riêng biệt giúp chuyển các tài khoản cá nhân đang dùng tên miền của bạn vào tổ chức, đồng thời đưa bất kỳ ai đăng ký mới bằng tên miền này sau đó đi thẳng vào tổ chức thông qua single sign-on. Khi khung thời gian 30 ngày của quá trình này kết thúc, sẽ không còn tài khoản cá nhân nào tồn tại trên tên miền nữa. Các bài viết về [xác nhận quyền sở hữu tên miền](https://support.claude.com/en/articles/14625619-claim-and-migrate-accounts-on-your-domain) và [di chuyển tài khoản](https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization) trên trung tâm trợ giúp có hướng dẫn chi tiết từng bước.

> **EN:**
> Domain claiming is optional, and it comes after the prerequisites for a reason: turning it on requires these to be in place first, so that everyone on the domain has a way to sign in once their account moves:

**VI:** Domain claiming là tùy chọn không bắt buộc và được thực hiện sau các điều kiện tiên quyết vì một lý do rõ ràng: để bật tính năng này, các yếu tố sau phải sẵn sàng trước nhằm đảm bảo mọi người trên tên miền đều có cách đăng nhập sau khi tài khoản được chuyển đổi:

> **EN:**
> - Your domain is verified

**VI:** - Tên miền của bạn đã được xác minh

> **EN:**
> - “Restrict organization creation” is on

**VI:** - Tùy chọn “Restrict organization creation” (Hạn chế tạo tổ chức) đã được bật

> **EN:**
> - Single sign-on is enforced (not just configured)

**VI:** - Single sign-on đã được áp dụng bắt buộc (không chỉ dừng ở mức đã cấu hình)

> **EN:**
> - Provisioning is live

**VI:** - Cơ chế cấp phát tài khoản (provisioning) đã đi vào hoạt động

> **EN:**
> “Restrict organization creation” is worth turning on even if you never claim. It becomes available once your domain is verified, and it stops anyone from creating new personal accounts or organizations on it, including Claude Console organizations.

**VI:** “Restrict organization creation” rất đáng để bật ngay cả khi bạn không bao giờ thực hiện domain claiming. Tùy chọn này khả dụng ngay sau khi tên miền được xác minh, và nó ngăn mọi người tạo tài khoản cá nhân hoặc tổ chức mới trên tên miền đó, bao gồm cả các tổ chức Claude Console.

> **EN:**
> A few callouts to note before you turn claiming on:

**VI:** Một vài lưu ý quan trọng trước khi bạn bật domain claiming:

> **EN:**
> - Anyone on the domain who isn’t in your identity provider is locked out once the claim starts, and their personal account is deactivated when the 30-day window closes, so add them to your identity provider before you initiate the claim.

**VI:** - Bất kỳ ai dùng tên miền này nhưng chưa có trong IdP của bạn sẽ bị khóa quyền truy cập ngay khi quá trình claim bắt đầu, và tài khoản cá nhân của họ sẽ bị vô hiệu hóa khi hết thời hạn 30 ngày — vì vậy hãy thêm họ vào IdP trước khi khởi chạy.

> **EN:**
> - **It cannot be reversed.**

**VI:** - **Thao tác này không thể hoàn tác.**

> **EN:**
> - Members who already hold a personal account on your domain get a 30-day migration window, starting when you initiate the claim.

**VI:** - Các thành viên đã có sẵn tài khoản cá nhân trên tên miền của bạn sẽ có khung thời gian chuyển đổi 30 ngày, tính từ lúc bạn bắt đầu kích hoạt.

> **EN:**
> - Each of them chooses between bringing their existing conversations and projects into your organization, or starting fresh. If your organization has HIPAA readiness or customer-managed encryption keys turned on, starting fresh is the only option: nothing from a personal account moves over. Either way, custom skills don’t transfer in a personal-account migration, so they should export any they want to keep before migrating. Connected-app authorizations are revoked, so each app is reconnected from their organization account, and any custom connectors re-added there, subject to your organization’s policy; the help center’s [list of what moves](https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization#h_4e63ef6e87) has the rest. Anyone who hasn’t chosen when the window closes starts fresh by default.

**VI:** - Mỗi người sẽ chọn giữa việc mang các cuộc hội thoại và Projects hiện có vào tổ chức của bạn, hoặc bắt đầu lại từ đầu. Nếu tổ chức của bạn bật chế độ tuân thủ HIPAA hoặc khóa mã hóa do khách hàng tự quản lý (customer-managed encryption keys), bắt đầu lại từ đầu là lựa chọn duy nhất: không có dữ liệu nào từ tài khoản cá nhân được chuyển sang. Dù chọn cách nào, các custom skill cũng không được chuyển theo khi di chuyển tài khoản cá nhân, nên họ cần xuất (export) những skill muốn giữ lại trước khi chuyển đổi. Quyền ủy quyền cho các ứng dụng đã kết nối sẽ bị thu hồi, vì vậy từng ứng dụng phải được kết nối lại từ tài khoản tổ chức, và mọi custom connector cũng cần được thêm lại tại đó tùy theo chính sách của tổ chức; xem [danh sách những mục được chuyển](https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization#h_4e63ef6e87) trên trung tâm trợ giúp để biết phần còn lại. Bất kỳ ai chưa đưa ra lựa chọn khi hết thời hạn 30 ngày sẽ mặc định bắt đầu lại từ đầu.

> **EN:**
> - The original personal account is deactivated in every case.

**VI:** - Tài khoản cá nhân ban đầu sẽ bị vô hiệu hóa trong mọi trường hợp.

> **EN:**
> Your role here is to make this transition as smooth as possible: forewarn those members before you initiate, so nobody discovers the change only after their old account is gone. Consider sharing the following:

**VI:** Vai trò của bạn ở đây là giúp quá trình chuyển đổi diễn ra suôn sẻ nhất có thể: hãy thông báo trước cho các thành viên đó trước khi kích hoạt, để không ai bất ngờ nhận ra thay đổi chỉ sau khi tài khoản cũ của họ đã biến mất. Bạn có thể cân nhắc chia sẻ thông tin sau:

> **EN:**
> | | **Message** | | **What to say** | |

**VI:** | | **Nội dung** | | **Thông điệp cần truyền đạt** | |

> **EN:**
> | | **What’s happening** | | On [date] we’re bringing accounts on the [company] email domain into the company’s Claude organization. From that date you have a 30-day window to move your account. | |

**VI:** | | **Chuyện gì đang diễn ra** | | Vào ngày [date], chúng ta sẽ đưa các tài khoản sử dụng tên miền email [company] vào tổ chức Claude của công ty. Kể từ ngày đó, bạn có thời hạn 30 ngày để chuyển đổi tài khoản của mình. | |

> **EN:**
> | | **The choice to make** | | Bring your existing conversations and projects into the company’s Claude organization, or start fresh. Either way, custom skills and connected apps won’t carry over, so save anything you rely on first. | |

**VI:** | | **Lựa chọn cần thực hiện** | | Chuyển các cuộc hội thoại và Projects hiện có của bạn vào tổ chức Claude của công ty, hoặc bắt đầu lại từ đầu. Dù chọn cách nào, các custom skill và ứng dụng đã kết nối cũng sẽ không được chuyển sang, vì vậy hãy lưu lại trước bất kỳ thứ gì bạn đang dùng thường xuyên. | |

> **EN:**
> | | **The details of the transition** | | When the 30-day window closes you start fresh by default, and your current personal account is deactivated. | |

**VI:** | | **Chi tiết quá trình chuyển đổi** | | Khi hết thời hạn 30 ngày, hệ thống sẽ mặc định cho bạn bắt đầu mới và tài khoản cá nhân hiện tại của bạn sẽ bị vô hiệu hóa. | |

> **EN:**
> | | **What to expect** | | A reminder with your deadline arrives by email and in the product. | |

**VI:** | | **Những gì sẽ diễn ra** | | Một thông báo nhắc nhở kèm hạn chót sẽ được gửi qua email và hiển thị trong sản phẩm. | |

> **EN:**
> | | **Questions** | | Contact [admin or help channel] for any questions. | |

**VI:** | | **Giải đáp thắc mắc** | | Liên hệ [quản trị viên hoặc kênh hỗ trợ] nếu bạn có bất kỳ câu hỏi nào. | |

> **EN:**
> In an organization with HIPAA readiness or customer-managed encryption keys turned on, replace “The choice to make” with: “Nothing moves over from your personal account, so save anything you rely on first.”

**VI:** Trong tổ chức có bật tính năng tuân thủ HIPAA (HIPAA readiness) hoặc khóa mã hóa do khách hàng tự quản lý (customer-managed encryption keys), hãy thay mục “Lựa chọn cần thực hiện” bằng: “Sẽ không có dữ liệu nào được chuyển từ tài khoản cá nhân sang, vì vậy hãy lưu lại trước bất kỳ thứ gì bạn đang dùng.”

## Pluto’s prerequisites
## Các điều kiện tiên quyết của Pluto

> **EN:**
> With the prerequisites in place, Pluto chose to turn on domain claiming, and it was the deployment team’s one real hurdle: about forty members, mostly engineers, were already using Claude on Pluto’s email domain (the IT lead sent the notice above two weeks before initiating the claim), and every one of them had moved into Pluto’s organization by the time the 30-day window closed. The identity team verified the domain and connected single sign-on in the first week, the admin roles sit with the IT lead, and the Primary Owner role stays with the CIO, deliberately out of daily use. The identity team also stood up the provisioning app. Two directly assigned Owners and the group naming convention sit with the IT lead, and the billing owner is the CFO’s delegate.

**VI:** Khi các điều kiện tiên quyết đã sẵn sàng, Pluto quyết định bật tính năng xác nhận quyền sở hữu tên miền (domain claiming), và đây cũng là trở ngại thực sự duy nhất của đội ngũ triển khai: khoảng 40 thành viên, phần lớn là kỹ sư, đã sử dụng Claude bằng tên miền email của Pluto (trưởng bộ phận IT đã gửi thông báo nêu trên hai tuần trước khi bắt đầu xác nhận tên miền), và tất cả đều đã chuyển vào tổ chức của Pluto trước khi hết thời hạn 30 ngày. Đội ngũ quản lý danh tính đã xác minh tên miền và kết nối đăng nhập một lần (single sign-on - SSO) ngay trong tuần đầu tiên; các vai trò quản trị (admin) thuộc về trưởng bộ phận IT, còn vai trò Primary Owner do CIO nắm giữ và chủ đích không dùng trong công việc hằng ngày. Đội ngũ danh tính cũng đã thiết lập ứng dụng cấp phát tài khoản (provisioning app). Hai vai trò Owner được chỉ định trực tiếp cùng quy ước đặt tên nhóm do trưởng bộ phận IT phụ trách, và người phụ trách thanh toán (billing owner) là người được CFO ủy quyền.

## Set up resources
## Tài liệu hướng dẫn thiết lập

> **EN:**
> These articles cover the groundwork above: SSO, provisioning, the roles matrix, and domain claiming, including what your members with personal accounts will see.

**VI:** Các bài viết sau đây bao quát những bước nền tảng nêu trên: SSO, cấp phát tài khoản (provisioning), ma trận phân quyền và xác nhận quyền sở hữu tên miền, bao gồm cả những gì các thành viên có tài khoản cá nhân sẽ thấy.

> **EN:**
> - **[Claim and migrate accounts on your domain](https://support.claude.com/en/articles/14625619-claim-and-migrate-accounts-on-your-domain)**: the requirements and steps to claim your domain.

**VI:** - **[Xác nhận quyền sở hữu tên miền và chuyển đổi tài khoản](https://support.claude.com/en/articles/14625619-claim-and-migrate-accounts-on-your-domain)**: các yêu cầu và từng bước để xác nhận quyền sở hữu tên miền của bạn.

> **EN:**
> - **[Respond to an Enterprise domain claim on your Claude account](https://support.claude.com/en/articles/14625626-respond-to-an-enterprise-domain-claim-on-your-claude-account)**: what your members with personal accounts see, so you can forewarn them.

**VI:** - **[Phản hồi yêu cầu xác nhận tên miền Enterprise trên tài khoản Claude của bạn](https://support.claude.com/en/articles/14625626-respond-to-an-enterprise-domain-claim-on-your-claude-account)**: giao diện và thông báo mà các thành viên có tài khoản cá nhân sẽ thấy, giúp bạn báo trước cho họ.

> **EN:**
> - **[Move your personal Claude account to a Team or Enterprise organization](https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization)**: what happens to a member’s skills, connected apps, and history when they migrate.

**VI:** - **[Chuyển tài khoản Claude cá nhân sang tổ chức Team hoặc Enterprise](https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization)**: điều gì xảy ra với các skill, ứng dụng đã kết nối và lịch sử của thành viên khi họ chuyển đổi tài khoản.

> **EN:**
> - **[Roles and permissions](https://support.claude.com/en/articles/9267276-roles-and-permissions)**: the current capability matrix for each built-in role.

**VI:** - **[Vai trò và quyền hạn](https://support.claude.com/en/articles/9267276-roles-and-permissions)**: ma trận quyền hạn hiện tại cho từng vai trò tích hợp sẵn.

> **EN:**
> - **[Set up single sign-on (SSO)](https://support.claude.com/en/articles/13132885-set-up-single-sign-on-sso)**: verifying your domain and configuring SSO, which you must enforce, not just configure, before you claim your domain.

**VI:** - **[Thiết lập đăng nhập một lần (SSO)](https://support.claude.com/en/articles/13132885-set-up-single-sign-on-sso)**: xác minh tên miền và cấu hình SSO — lưu ý bạn phải bật thực thi bắt buộc (enforce), chứ không chỉ dừng ở mức cấu hình, trước khi xác nhận quyền sở hữu tên miền.

> **EN:**
> - **[Set up JIT or SCIM provisioning](https://support.claude.com/en/articles/13133195-set-up-jit-or-scim-provisioning)**: the provisioning that has to be live so everyone on your domain has a way in.

**VI:** - **[Thiết lập cấp phát tài khoản JIT hoặc SCIM](https://support.claude.com/en/articles/13133195-set-up-jit-or-scim-provisioning)**: cơ chế cấp phát tài khoản phải được kích hoạt sẵn sàng để mọi người dùng thuộc tên miền của bạn đều có thể truy cập.

## Lesson activity
## Hoạt động bài học

> **EN:**
> The interactive widget below tracks the six prerequisites: mark each in place or not yet, and copy the result into your companion.

**VI:** Tiện ích tương tác bên dưới giúp theo dõi sáu điều kiện tiên quyết: hãy đánh dấu từng mục là đã sẵn sàng hoặc chưa, rồi sao chép kết quả vào tài liệu hướng dẫn thực hành (work-along companion) của bạn.

> **EN:**
> **Mark each prerequisite** in place or not yet. Four are must-dos before you set up groups; the other two can run in parallel.

**VI:** **Đánh dấu từng điều kiện tiên quyết** là đã sẵn sàng hoặc chưa. Có bốn mục bắt buộc phải hoàn thành trước khi bạn thiết lập nhóm; hai mục còn lại có thể triển khai song song.

> **EN:**
> At least two Owners assigned directly by name (with IdP role mappings: in the group mapped to Owner)

**VI:** Ít nhất hai Owner được chỉ định trực tiếp theo tên (nếu dùng ánh xạ vai trò từ IdP: nằm trong nhóm được ánh xạ tới vai trò Owner)

> **EN:**
> Your lockout insurance: a bad group sync can’t lock your team out of the settings that fix it.

**VI:** Lớp bảo vệ chống bị khóa quyền truy cập: một lỗi đồng bộ nhóm sẽ không thể khóa đội ngũ của bạn khỏi các phần cài đặt cần thiết để khắc phục lỗi đó.

> **EN:**
> In placeNot yet

**VI:** Đã sẵn sàngChưa sẵn sàng

> **EN:**
> Domain verified

**VI:** Đã xác minh tên miền

> **EN:**
> Single sign-on can’t be configured until the domain is verified.

**VI:** Không thể cấu hình đăng nhập một lần (SSO) cho đến khi tên miền được xác minh.

> **EN:**
> In placeNot yet

**VI:** Đã sẵn sàngChưa sẵn sàng

> **EN:**
> Identity provider connection configured and single sign-on enforced

**VI:** Đã cấu hình kết nối nhà cung cấp danh tính (IdP) và bật bắt buộc đăng nhập một lần (SSO)

> **EN:**
> Claude reads groups from your IdP; no connection, no sync.

**VI:** Claude đọc danh sách nhóm từ IdP của bạn; không có kết nối thì không thể đồng bộ.

> **EN:**
> In placeNot yet

**VI:** Đã sẵn sàngChưa sẵn sàng

> **EN:**
> Provisioning app set up in your identity provider

**VI:** Đã thiết lập ứng dụng cấp phát tài khoản (provisioning app) trong nhà cung cấp danh tính

> **EN:**
> The IdP side of the sync; without it, groups don’t push.

**VI:** Đây là phía IdP của quá trình đồng bộ; nếu thiếu thành phần này, các nhóm sẽ không được đẩy sang.

> **EN:**
> In placeNot yet

**VI:** Đã sẵn sàngChưa sẵn sàng

> **EN:**
> Naming convention for your Claude groups

**VI:** Quy ước đặt tên cho các nhóm Claude của bạn

> **EN:**
> Easy to agree before groups exist; renaming later just needs a resync.

**VI:** Dễ thống nhất trước khi tạo nhóm; nếu đổi tên sau này chỉ cần đồng bộ lại.

> **EN:**
> In placeNot yet

**VI:** Đã sẵn sàngChưa sẵn sàng

> **EN:**
> Billing owner identified

**VI:** Đã xác định người phụ trách thanh toán (billing owner)

> **EN:**
> Needed for the contract and the spend decisions, not for structure.

**VI:** Cần thiết cho hợp đồng và các quyết định chi tiêu, không ảnh hưởng đến cấu trúc nhóm.

> **EN:**
> In placeNot yet

**VI:** Đã sẵn sàngChưa sẵn sàng

> **EN:**
> Mark the four must-dos to read the verdict.Copy for your companion

**VI:** Đánh dấu đủ bốn mục bắt buộc để xem kết luận.Sao chép cho tài liệu thực hành

> **EN:**
> Run down the six prerequisites and, for each, answer two questions: What is its current status, and who at your company owns getting it done? Any hard block that isn’t in place, and any prerequisite with no owner, must be resolved before you begin deciding settings.

**VI:** Hãy rà soát lần lượt sáu điều kiện tiên quyết và trả lời hai câu hỏi cho từng mục: Trạng thái hiện tại là gì và ai tại công ty bạn chịu trách nhiệm hoàn thành? Bất kỳ rào cản cứng nào chưa sẵn sàng và bất kỳ điều kiện tiên quyết nào chưa có người phụ trách đều phải được giải quyết trước khi bạn bắt đầu quyết định các thiết lập.

> **EN:**
> → Record this in the work-along companion, section Lesson 3.

**VI:** → Ghi lại nội dung này vào tài liệu hướng dẫn thực hành (work-along companion), mục Lesson 3.

## Downloads
## Tài liệu tải xuống

> **EN:**
> - ### Work-along companion (Word)

**VI:** - ### Tài liệu hướng dẫn thực hành (Word)

> **EN:**
> The editable Word version of the rollout plan you fill in lesson by lesson. [Download](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

**VI:** Phiên bản Word có thể chỉnh sửa của kế hoạch triển khai mà bạn sẽ điền qua từng bài học. [Tải xuống](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

> **EN:**
> - ### Work-along companion (PDF)

**VI:** - ### Tài liệu hướng dẫn thực hành (PDF)

> **EN:**
> The same rollout plan as a fillable PDF. [Download](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

**VI:** Cùng mẫu kế hoạch triển khai đó ở định dạng PDF có thể điền trực tiếp. [Tải xuống](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

## What’s next
## Tiếp theo là gì

> **EN:**
> In the next module, you will decide how many Claude Enterprise organizations you run, and design your groups.

**VI:** Trong học phần tiếp theo, bạn sẽ quyết định số lượng tổ chức Claude Enterprise cần vận hành và thiết kế các nhóm của mình.
