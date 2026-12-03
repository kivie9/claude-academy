# 3.1 — Surfaces each group gets
**Tiêu đề (VI):** Các surface mỗi nhóm được cấp
- **Khóa học:** Deploying Claude Enterprise with Confidence: The five decisions that shape your rollout · **Chương 3:** Access
- **Link bài học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence/488161
- **Bản tiếng Anh nguyên gốc:** [`01-surfaces-each-group-gets.en.md`](./01-surfaces-each-group-gets.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 12 minutes*

**VI:** *Thời gian ước tính: 12 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau bài học này, bạn sẽ có thể:

> **EN:**
> - Set the model defaults and the effort caps, organization-wide and per role

**VI:** - Thiết lập model mặc định và mức giới hạn effort, ở cấp độ tổ chức và theo từng role

> **EN:**
> - Grant a surface to a group through its roles

**VI:** - Cấp một surface cho nhóm thông qua các role của nhóm đó

> **EN:**
> - Decide which surfaces each group gets, and when to phase them in

**VI:** - Quyết định nhóm nào được nhận những surface nào và thời điểm triển khai theo từng giai đoạn

> **EN:**
> This is the second of the five decisions, Access. You’ve created your groups. Now you grant them access to different Claude surfaces. A surface is a place your members use Claude, and your Claude Enterprise contract can include several (e.g., Claude chat, Claude Cowork, Claude Code, Claude for Microsoft 365).

**VI:** Đây là quyết định thứ hai trong năm quyết định: Quyền truy cập (Access). Bạn đã tạo xong các nhóm. Bây giờ, bạn cần cấp cho họ quyền truy cập vào các surface (bề mặt làm việc) khác nhau của Claude. Một surface là nơi thành viên của bạn sử dụng Claude, và hợp đồng Claude Enterprise của bạn có thể bao gồm nhiều surface (ví dụ: Claude chat, Claude Cowork, Claude Code, Claude for Microsoft 365).

> **EN:**
> Under most Claude Enterprise contracts, every surface the contract covers is available for your organization to switch on. Who can then use it depends on their role: members on the built-in roles get every surface that is on; a Custom-role member gets a surface only when you grant it. The work is deciding who gets which, and when, so that a surface reaches a group when your rollout strategy calls for it, rather than switching everything on at once. Two mechanics come before that decision: how a grant reaches a group, and the models these surfaces run on.

**VI:** Theo hầu hết hợp đồng Claude Enterprise, mọi surface nằm trong phạm vi hợp đồng đều sẵn sàng để tổ chức của bạn bật lên. Ai được phép sử dụng sẽ phụ thuộc vào role của họ: thành viên dùng các role tích hợp sẵn (built-in role) sẽ nhận được mọi surface đang bật; thành viên dùng Custom role chỉ nhận được surface khi bạn cấp quyền. Công việc của bạn là quyết định ai nhận được gì và vào lúc nào, sao cho mỗi surface đến đúng nhóm vào thời điểm chiến lược triển khai yêu cầu, thay vì bật tất cả cùng một lúc. Trước khi đưa ra quyết định đó, có hai cơ chế bạn cần nắm: cách quyền truy cập được cấp tới một nhóm và các model vận hành những surface này.

## How access is granted
## Cách quyền truy cập được cấp

> **EN:**
> Two layers decide whether a group can use a surface, and both must allow it.

**VI:** Có hai lớp quyết định xem một nhóm có thể sử dụng surface hay không, và cả hai đều phải cho phép.

> **EN:**
> - **The organization-wide toggle is the ceiling:** each surface has an on/off switch for the whole organization. Off means nobody has it, regardless of what their role allows.

**VI:** - **Công tắc toàn tổ chức là mức trần:** mỗi surface đều có một công tắc bật/tắt chung cho toàn bộ tổ chức. Tắt nghĩa là không ai có quyền dùng, bất kể role của họ cho phép những gì.

> **EN:**
> - **The role grant decides who has access under that ceiling:** once a surface is on organization-wide, you grant it to the roles attached to the groups that should have it. Attach the surface to a group’s role, and every Custom-role member of the group gets it (Lesson 5); leave it off the role, and that group doesn’t gain access to the surface.

**VI:** - **Quyền cấp theo role quyết định ai được truy cập bên dưới mức trần đó:** một khi surface đã được bật trên toàn tổ chức, bạn cấp surface đó cho các role gắn với những nhóm cần sử dụng. Gắn surface vào role của một nhóm thì mọi thành viên dùng Custom role trong nhóm đó sẽ nhận được surface (Bài 5); nếu không gắn vào role, nhóm đó sẽ không có quyền truy cập vào surface.

> **EN:**
> The interactive widget below shows the chain end to end: members land in a group, and the role applied to the group is what turns their access on.

**VI:** Tiện ích tương tác bên dưới minh họa chuỗi luồng từ đầu đến cuối: thành viên được đưa vào một nhóm, và chính role được áp dụng cho nhóm đó sẽ bật quyền truy cập cho họ.

### Members
### Thành viên

> **EN:**
> People join a group two ways: synced from your identity provider (SCIM), or added by an admin.

**VI:** Mọi người tham gia vào nhóm theo hai cách: đồng bộ từ nhà cung cấp danh tính (SCIM) của bạn, hoặc do quản trị viên thêm vào.

> **EN:**
> Group

**VI:** Nhóm

## Platform
## Platform

> **EN:**
> MMayavia SCIM syncPPriyaadded by an admin5 more, via SCIM sync

**VI:** MMaya qua đồng bộ SCIM PPriya được quản trị viên thêm 5 người khác, qua đồng bộ SCIM

> **EN:**
> They can usenothing yet

**VI:** Họ chưa thể sử dụng gì

### Role
### Role

> **EN:**
> Carries the permissions:**Chat · Cowork · Claude Code**

**VI:** Mang các quyền:**Chat · Cowork · Claude Code**

> **EN:**
> **Apply to Platform

**VI:** **Áp dụng cho Platform

> **EN:**
> Platform’s seven members are all on the Custom role**, so without a role grant the group just holds people: none of them can use anything yet. Flip the role on.

**VI:** Tất cả bảy thành viên của Platform đều đang dùng Custom role**, nên khi chưa được cấp quyền qua role, nhóm này chỉ đơn thuần tập hợp người dùng lại: chưa ai trong số họ dùng được gì cả. Hãy bật role lên.

> **EN:**
> Claude Code takes the same grant as any other surface: on for the organization, then attached to the roles of the groups that use it. Because it runs inside your engineering environment, it also carries a boundary configuration the other surfaces don’t have.

**VI:** Claude Code nhận quyền theo cơ chế tương tự mọi surface khác: bật cho toàn tổ chức, sau đó gắn vào role của các nhóm sử dụng nó. Vì chạy trực tiếp bên trong môi trường kỹ thuật của bạn, Claude Code còn đi kèm một cấu hình ranh giới mà các surface khác không có.

> **EN:**
> Those boundaries live in Claude Code’s managed settings, usually written by the platform or engineering lead who knows each team’s repositories, not by you. So when you grant Claude Code to a group, you decide which groups get it, and your platform lead configures which files, commands, and network destinations it can reach for each. Those managed settings can also pin Claude Code’s default model, though the models available to it stay governed on the Models page in your organization settings.

**VI:** Những ranh giới này nằm trong phần managed settings (cài đặt được quản lý) của Claude Code, thường do trưởng nhóm nền tảng (platform lead) hoặc trưởng nhóm kỹ thuật — người nắm rõ các repository của từng đội — thiết lập thay vì bạn. Do đó, khi cấp Claude Code cho một nhóm, bạn quyết định nhóm nào được dùng, còn trưởng nhóm nền tảng sẽ cấu hình những file, câu lệnh và đích mạng (network destination) nào Claude Code được phép tiếp cận ở từng nhóm. Các managed settings này cũng có thể cố định model mặc định cho Claude Code, dù danh sách model khả dụng vẫn do trang Models trong phần cài đặt tổ chức của bạn quản lý.

## Models: what a group’s conversations run on
## Models: các cuộc trò chuyện của một nhóm chạy trên model nào

> **EN:**
> Every new conversation starts on a default model, on every surface that supports it, and you control that default. Out of the box it adheres to Anthropic’s default, which updates as models are released and retired. Where your chosen model isn’t available in a product, that product falls back to the recommendation.

**VI:** Mỗi cuộc trò chuyện mới đều bắt đầu trên một model mặc định ở mọi surface hỗ trợ tính năng này, và bạn là người kiểm soát model mặc định đó. Ngay từ đầu, hệ thống tuân theo mặc định của Anthropic — mặc định này tự động cập nhật khi có model mới ra mắt hoặc model cũ ngừng hoạt động. Ở những sản phẩm không hỗ trợ model bạn chọn, sản phẩm đó sẽ tự lùi về model được khuyến nghị.

> **EN:**
> To set the default yourself, choose an organization default:

**VI:** Để tự thiết lập mặc định, hãy chọn một model mặc định cho tổ chức:

> **EN:**
> - It holds through model releases until you change it. An Owner, Primary Owner, or a custom role with the Identity & Access permission can set it.

**VI:** - Lựa chọn này được giữ nguyên qua các đợt phát hành model mới cho đến khi bạn thay đổi. Owner, Primary Owner hoặc một custom role có quyền Identity & Access có thể thiết lập nó.

> **EN:**
> - Members can still switch models in their own conversations. That choice carries to their next one until you change the organization default, which resets those selections.

**VI:** - Thành viên vẫn có thể chuyển đổi model trong cuộc trò chuyện riêng của họ. Lựa chọn đó được giữ sang cuộc trò chuyện tiếp theo cho đến khi bạn thay đổi model mặc định của tổ chức — thao tác này sẽ đặt lại các lựa chọn cá nhân đó.

> **EN:**
> - A custom role can carry its own default model, overriding the organization default for its members.

**VI:** - Một custom role có thể có model mặc định riêng, ghi đè lên mặc định của tổ chức đối với các thành viên thuộc role đó.

> **EN:**
> - Alongside a default model, for the organization or for a role, you can set a default effort level, and a beta setting starts every new conversation on those defaults.

**VI:** - Bên cạnh model mặc định, đối với toàn tổ chức hoặc từng role, bạn có thể đặt mức effort (mức độ nỗ lực suy luận) mặc định, và một thiết lập beta sẽ khởi chạy mọi cuộc trò chuyện mới theo đúng các giá trị mặc định đó.

> **EN:**
> You can also limit which models members can reach and how much effort they can pick. Effort is how much work the model puts into a response; higher effort costs more tokens. Both limits work at two levels. Organization-wide, you turn each model on or off for everyone and set an effort cap on each model that applies to every member; no custom role can allow more than that model’s cap. Per role, you can narrow further: give a custom role a subset of models and its members see only those in the picker (Haiku models are always available and can’t be turned off), and cap the highest effort level they can pick on each model. Role-level limits apply only to Custom roles (Lesson 5). You can find resources on [choosing between models](https://academy.claude.com/tutorials/choosing-the-right-claude-model) and [model effort](https://academy.claude.com/tutorials/how-to-select-the-right-effort-setting-for-claude-cowork-and-chat) on Claude Academy.

**VI:** Bạn cũng có thể giới hạn những model mà thành viên được phép sử dụng và mức effort tối đa họ có thể chọn. Effort là mức độ công sức mà model bỏ ra cho một câu trả lời; effort càng cao thì càng tốn nhiều token. Cả hai giới hạn này hoạt động ở hai cấp độ. Ở cấp tổ chức, bạn bật hoặc tắt từng model cho tất cả mọi người và đặt mức trần effort cho từng model áp dụng chung cho mọi thành viên; không một custom role nào được phép vượt quá mức trần đó của model. Ở cấp độ từng role, bạn có thể thu hẹp hơn nữa: chỉ cấp cho một custom role một tập con các model để thành viên chỉ thấy các model đó trong bộ chọn (các model Haiku luôn khả dụng và không thể tắt), đồng thời đặt mức trần effort cao nhất họ được chọn trên từng model. Giới hạn ở cấp role chỉ áp dụng cho Custom role (Bài 5). Bạn có thể tham khảo tài liệu về [lựa chọn giữa các model](https://academy.claude.com/tutorials/choosing-the-right-claude-model) và [effort của model](https://academy.claude.com/tutorials/how-to-select-the-right-effort-setting-for-claude-cowork-and-chat) trên Claude Academy.

> **EN:**
> There are two main reasons to update the model default or restrict models for your organization:

**VI:** Có hai lý do chính để bạn cập nhật model mặc định hoặc giới hạn model cho tổ chức của mình:

> **EN:**
> - **Spend:** Models use tokens differently, so they cost different amounts to run. The most capable model is usually the most expensive place for routine work to happen. The help center’s article on [how usage and length limits work](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work) covers how those limits differ by plan and model. Because most members run the model they see when they start a new task, the default steers most of your spend, and a model restriction caps what a group can spend per interaction. Lesson 10 goes into more detail on both as spend levers.

**VI:** - **Chi phí:** Các model tiêu thụ token khác nhau nên chi phí vận hành cũng khác nhau. Model có năng lực cao nhất thường là lựa chọn đắt đỏ nhất nếu dùng cho các công việc thường ngày. Bài viết trên trung tâm trợ giúp về [cách hoạt động của giới hạn sử dụng và độ dài](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work) giải thích sự khác biệt của các giới hạn này theo từng gói và từng model. Vì phần lớn thành viên chạy luôn model họ thấy khi bắt đầu tác vụ mới, model mặc định sẽ điều hướng phần lớn chi phí của bạn, còn giới hạn model giúp khống chế mức chi tiêu tối đa của một nhóm trên mỗi lượt tương tác. Bài 10 sẽ đi sâu hơn vào cả hai cơ chế này như những đòn bẩy kiểm soát chi phí.

> **EN:**
> - **Task fit:** Coding teams, for example, may get more out of the most capable model as their starting point, while a team doing routine drafting may not need that level of capability. The default is set by role, so each group starts on the model that fits its work, and a restriction keeps a costly model out of the picker for a group that won’t gain significant benefit from it.

**VI:** - **Mức độ phù hợp với tác vụ:** Chẳng hạn, các đội lập trình có thể tận dụng nhiều hơn từ model mạnh nhất làm điểm xuất phát, trong khi một đội chỉ soạn thảo văn bản thông thường có thể không cần tới mức năng lực đó. Model mặc định được thiết lập theo từng role để mỗi nhóm bắt đầu trên model phù hợp với công việc của mình, còn giới hạn model giữ cho những model đắt đỏ không xuất hiện trong bộ chọn của các nhóm không thu được lợi ích đáng kể từ chúng.

## Pluto’s surfaces
## Các surface của Pluto

> **EN:**
> Pluto gives Claude chat and Claude Cowork to every group, because its objective is broad daily use. Claude Code goes to Engineering and Platform, whose daily work is writing code. Payments-eng waits for Claude Code until Pluto’s visibility reporting is in place, which keeps Pluto’s constraint — no security escalation from Payments & Trust — intact. The remaining surfaces phase in group by group as the work calls for them.

**VI:** Pluto cấp Claude chat và Claude Cowork cho mọi nhóm, vì mục tiêu của công ty là phổ cập việc sử dụng hằng ngày trên diện rộng. Claude Code được cấp cho Engineering và Platform — những bộ phận có công việc hằng ngày là viết code. Payments-eng phải chờ trước khi nhận Claude Code cho tới khi hệ thống báo cáo khả năng hiển thị (visibility reporting) của Pluto được triển khai xong, qua đó giữ nguyên ràng buộc của Pluto là không để phát sinh cảnh báo leo thang bảo mật từ Payments & Trust. Các surface còn lại được đưa vào theo từng nhóm khi công việc thực sự cần tới.

> **EN:**
> The interactive widget below fills Pluto’s grid step by step (broad surfaces first, then the specialized ones) and stops at the one grant that can’t turn on yet, with the reason.

**VI:** Tiện ích tương tác bên dưới sẽ điền dần vào bảng ma trận của Pluto theo từng bước (các surface phổ thông trước, sau đó đến các surface chuyên biệt) và dừng lại ở quyền cấp chưa thể bật lên kèm theo lý do.

> **EN:**
> **Step through Pluto’s plan** and watch which surfaces switch on for which groups.

**VI:** **Đi qua từng bước trong kế hoạch của Pluto** và quan sát xem những surface nào được bật lên cho những nhóm nào.

> **EN:**
> | | Group | | Chat | | Claude Cowork | | Claude Code | | Claude for Microsoft 365 | |

**VI:** | | Nhóm | | Chat | | Claude Cowork | | Claude Code | | Claude for Microsoft 365 | |

> **EN:**
> | | Retail business unit | | off | | off | | off | | off | |

**VI:** | | Đơn vị kinh doanh Retail | | tắt | | tắt | | tắt | | tắt | |

> **EN:**
> | | B2B business unit | | off | | off | | off | | off | |

**VI:** | | Đơn vị kinh doanh B2B | | tắt | | tắt | | tắt | | tắt | |

> **EN:**
> | | Payments & Trust regulated business unit | | off | | off | | off | | off | |

**VI:** | | Đơn vị kinh doanh được quản lý chặt Payments & Trust | | tắt | | tắt | | tắt | | tắt | |

> **EN:**
> | | Platform business unit | | off | | off | | off | | off | |

**VI:** | | Đơn vị kinh doanh Platform | | tắt | | tắt | | tắt | | tắt | |

> **EN:**
> | | Ops business unit | | off | | off | | off | | off | |

**VI:** | | Đơn vị kinh doanh Ops | | tắt | | tắt | | tắt | | tắt | |

> **EN:**
> | | Engineering cross-unit group | | off | | off | | off | | off | |

**VI:** | | Nhóm liên đơn vị Engineering | | tắt | | tắt | | tắt | | tắt | |

> **EN:**
> | | payments-eng Engineering carve-out | | off | | off | | off | | off | |

**VI:** | | Nhóm tách riêng payments-eng thuộc Engineering | | tắt | | tắt | | tắt | | tắt | |

> **EN:**
> OnOffBlocked — hover for why

**VI:** BậtTắtBị chặn — di chuột để xem lý do

> **EN:**
> Everything starts off.

**VI:** Mọi thứ đều bắt đầu ở trạng thái tắt.

> **EN:**
> BackNext

**VI:** Quay lạiTiếp theo

## 1 · Your decision
## 1 · Quyết định của bạn

> **EN:**
> Which surfaces does each group get, and when do you phase them in?

**VI:** Mỗi nhóm nhận được những surface nào và bạn triển khai chúng theo lộ trình khi nào?

## 2 · The choices you can make
## 2 · Các lựa chọn bạn có thể cân nhắc

> **EN:**
> This decision is a judgment call rather than a mechanical rule. There are two main considerations:

**VI:** Quyết định này dựa trên đánh giá thực tế hơn là một quy tắc máy móc. Có hai yếu tố chính cần cân nhắc:

> **EN:**
> - **Whether the surface changes the group’s daily work:** grant on what the group needs and will use, not on what your contract happens to cover.

**VI:** - **Liệu surface đó có làm thay đổi công việc hằng ngày của nhóm hay không:** hãy cấp quyền dựa trên những gì nhóm thực sự cần và sẽ sử dụng, chứ không phải dựa trên những gì hợp đồng của bạn tình cờ có sẵn.

> **EN:**
> - **Whether your rollout objective calls for holding a surface back:** piloting Claude with one team before giving members access, or waiting on a review before a group gets a surface.

**VI:** - **Liệu mục tiêu triển khai của bạn có đòi hỏi giữ lại một surface hay không:** chẳng hạn như chạy thử nghiệm (pilot) Claude với một nhóm trước khi mở quyền cho thành viên, hoặc chờ hoàn tất một bước rà soát trước khi cấp surface cho nhóm.

> **EN:**
> | | **The choice** | | **When you’d choose it** | | **What it means and the impact it has** | |

**VI:** | | **Lựa chọn** | | **Khi nào bạn nên chọn** | | **Ý nghĩa và tác động** | |

> **EN:**
> | | **Broad first, specialized where needed** | | Your rollout objective doesn’t call for holding a surface back, and only some groups’ daily work calls for the specialized surfaces. | | Grant the general-purpose surfaces where most members get their first value; holding specialized ones back keeps you from configuring boundaries for groups that would never use them. | |

**VI:** | | **Diện rộng trước, chuyên biệt khi cần** | | Mục tiêu triển khai của bạn không đòi hỏi phải giữ lại surface nào, và chỉ công việc hằng ngày của một số nhóm mới cần tới các surface chuyên biệt. | | Cấp các surface đa dụng ở nơi phần lớn thành viên nhận được giá trị đầu tiên; giữ lại các surface chuyên biệt giúp bạn tránh phải cấu hình ranh giới cho những nhóm sẽ chẳng bao giờ dùng đến chúng. | |

> **EN:**
> | | **Pilot, then widen** | | Your rollout objective calls for testing Claude with one team before giving members access. | | Grant the surfaces to the pilot group alone and widen from there. What you learn from the pilot shapes the broad rollout; the other groups wait until your objective says widen. | |

**VI:** | | **Thử nghiệm trước, mở rộng sau** | | Mục tiêu triển khai của bạn yêu cầu thử nghiệm Claude với một nhóm trước khi cấp quyền truy cập cho các thành viên. | | Chỉ cấp các giao diện cho nhóm thử nghiệm và mở rộng dần từ đó. Những gì bạn rút ra từ giai đoạn thử nghiệm sẽ định hình quá trình triển khai diện rộng; các nhóm khác sẽ chờ đến khi mục tiêu triển khai cho phép mở rộng. | |

> **EN:**
> | | **Phased in behind a review** | | A constraint (the second half of your rollout objective) means a group must wait for a surface until a review clears. | | The grant simply phases in after the review clears; the group gets the surface then — the constraint stays intact while the group waits. | |

**VI:** | | **Triển khai theo giai đoạn sau khi xét duyệt** | | Một ràng buộc (nửa sau trong mục tiêu triển khai của bạn) đòi hỏi một nhóm phải chờ đến khi hoàn tất xét duyệt mới được dùng một giao diện. | | Quyền truy cập chỉ đơn giản được mở theo giai đoạn sau khi xét duyệt hoàn tất; khi đó nhóm mới nhận được giao diện — ràng buộc vẫn được giữ nguyên trong thời gian nhóm chờ đợi. | |

## 3 · If you change this later
## 3 · Nếu bạn thay đổi điều này về sau

> **EN:**
> Granting a surface later is cheap: it’s a role setting you can add any time. The expensive direction is taking one away: a group that has built its workflows on a surface loses a tool it relies on, mid-work, and revoking it is a change you’ll have to manage with those members.

**VI:** Cấp thêm giao diện về sau rất đơn giản: đó chỉ là một thiết lập vai trò (role) mà bạn có thể bổ sung bất cứ lúc nào. Chiều ngược lại mới tốn kém — thu hồi quyền: một nhóm đã xây dựng quy trình làm việc dựa trên giao diện đó sẽ mất đi công cụ họ đang phụ thuộc ngay giữa lúc làm việc, và việc thu hồi sẽ trở thành một thay đổi mà bạn phải đứng ra xử lý cùng các thành viên đó.

## Set up resources
## Tài nguyên thiết lập

> **EN:**
> When you’ve made the call, you’ll grant each surface through your organization’s roles. For any group getting Claude Code, loop in your platform lead at the same time, so the boundary configuration is ready when access is.

**VI:** Sau khi đã đưa ra quyết định, bạn sẽ cấp quyền từng giao diện thông qua các vai trò (role) trong tổ chức. Với bất kỳ nhóm nào được cấp Claude Code, hãy phối hợp ngay với trưởng nhóm nền tảng (platform lead) để cấu hình giới hạn phạm vi sẵn sàng ngay khi quyền truy cập được mở.

> **EN:**
> - **[Set up role-based permissions on Enterprise plans](https://support.claude.com/en/articles/13930458-set-up-role-based-permissions-on-enterprise-plans)**: granting a surface to a group through its role.

**VI:** - **[Thiết lập quyền theo vai trò trên các gói Enterprise](https://support.claude.com/en/articles/13930458-set-up-role-based-permissions-on-enterprise-plans)**: cách cấp giao diện cho một nhóm thông qua vai trò của nhóm đó.

> **EN:**
> - **[Manage model access for your organization](https://support.claude.com/en/articles/15694740-manage-model-access-for-your-organization)**: organization-wide model access and effort caps, the per-role version of each, and which products those settings cover.

**VI:** - **[Quản lý quyền truy cập model cho tổ chức](https://support.claude.com/en/articles/15694740-manage-model-access-for-your-organization)**: quyền truy cập model và mức giới hạn effort (mức độ suy luận) trên toàn tổ chức, thiết lập tương ứng theo từng vai trò, cùng phạm vi sản phẩm chịu ảnh hưởng.

> **EN:**
> - **[Set a default model for your organization](https://support.claude.com/en/articles/15330088-set-a-default-model-for-your-organization)**: the organization default model and default effort level, per-role default models, and how the same default can resolve to different models by surface.

**VI:** - **[Thiết lập model mặc định cho tổ chức](https://support.claude.com/en/articles/15330088-set-a-default-model-for-your-organization)**: model mặc định và mức effort mặc định của tổ chức, model mặc định theo từng vai trò, và cách cùng một thiết lập mặc định có thể ánh xạ sang các model khác nhau tùy giao diện.

> **EN:**
> - **[Choosing between models](https://academy.claude.com/tutorials/choosing-the-right-claude-model)**: guidance on model selection, from Claude Academy.

**VI:** - **[Lựa chọn giữa các model](https://academy.claude.com/tutorials/choosing-the-right-claude-model)**: hướng dẫn chọn model từ Claude Academy.

> **EN:**
> - **[Model effort](https://academy.claude.com/tutorials/how-to-select-the-right-effort-setting-for-claude-cowork-and-chat)**: guidance on effort levels, from Claude Academy.

**VI:** - **[Mức effort của model](https://academy.claude.com/tutorials/how-to-select-the-right-effort-setting-for-claude-cowork-and-chat)**: hướng dẫn về các mức effort từ Claude Academy.

> **EN:**
> - **[How usage and length limits work](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)**: how limits differ by plan and model.

**VI:** - **[Cách hoạt động của giới hạn sử dụng và độ dài](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)**: sự khác biệt về giới hạn theo gói dịch vụ và model.

> **EN:**
> - **[Claude Code managed settings](https://code.claude.com/docs/en/managed-settings)**: the boundary configuration your platform lead owns.

**VI:** - **[Thiết lập quản lý tập trung cho Claude Code (managed settings)](https://code.claude.com/docs/en/managed-settings)**: cấu hình giới hạn phạm vi do trưởng nhóm nền tảng phụ trách.

## Lesson activity
## Hoạt động bài học

> **EN:**
> For each of your groups, mark the surfaces it gets on day one and the ones you’ll phase in later, and why. List separately every group getting Claude Code: that grant travels with a boundary-configuration task for your platform lead.

**VI:** Với từng nhóm của bạn, hãy đánh dấu các giao diện được cấp ngay từ ngày đầu tiên, các giao diện sẽ triển khai theo giai đoạn sau đó, kèm theo lý do. Liệt kê riêng mọi nhóm được cấp Claude Code: quyền truy cập này luôn đi kèm một đầu việc cấu hình giới hạn phạm vi cho trưởng nhóm nền tảng.

> **EN:**
> **What to bring your platform lead and budget owner:** for your platform lead, the list of groups getting Claude Code and what each group’s code touches; for the budget owner, a heads-up if you’re setting per-role default models, since that’s where the spend settings (Lesson 10) begin.

**VI:** **Thông tin cần trao đổi với trưởng nhóm nền tảng và người phụ trách ngân sách:** với trưởng nhóm nền tảng, hãy cung cấp danh sách các nhóm được cấp Claude Code và phạm vi mã nguồn mà từng nhóm tiếp xúc; với người phụ trách ngân sách, hãy báo trước nếu bạn thiết lập model mặc định theo từng vai trò, vì đó là điểm khởi đầu của các cấu hình chi phí (Bài 10).

> **EN:**
> → Record this in the work-along companion, section Lesson 6.

**VI:** → Ghi lại nội dung này vào tài liệu thực hành đi kèm (work-along companion), mục Bài 6.

## Downloads
## Tài liệu tải xuống

> **EN:**
> - ### Work-along companion (Word)

**VI:** - ### Tài liệu thực hành đi kèm (Word)

> **EN:**
> The editable Word version of the rollout plan you fill in lesson by lesson. [Download](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

**VI:** Phiên bản Word có thể chỉnh sửa của kế hoạch triển khai mà bạn sẽ điền qua từng bài học. [Tải xuống](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

> **EN:**
> - ### Work-along companion (PDF)

**VI:** - ### Tài liệu thực hành đi kèm (PDF)

> **EN:**
> The same rollout plan as a fillable PDF. [Download](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

**VI:** Cũng là kế hoạch triển khai đó ở định dạng PDF có thể điền trực tiếp. [Tải xuống](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

## What’s next
## Tiếp theo là gì

> **EN:**
> Your groups can reach their surfaces. The next question is what Claude can reach on their behalf: the connectors that let it read from and act on your organization’s tools. The next lesson covers the three gates that decide whether a connector works for a member, and the one control worth deciding tool by tool: read-only or read-write.

**VI:** Các nhóm của bạn đã có thể truy cập vào các giao diện của mình. Câu hỏi tiếp theo là Claude có thể truy cập những gì thay mặt họ: đó là các connector cho phép Claude đọc dữ liệu và thao tác trên các công cụ của tổ chức. Bài học tiếp theo sẽ đề cập đến ba lớp kiểm soát quyết định một connector có hoạt động với thành viên hay không, cùng một tùy chọn đáng cân nhắc cho từng công cụ: chỉ đọc (read-only) hay đọc-ghi (read-write).
