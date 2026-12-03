# 4.1 — Claude Code plan mode as the default starting point
**Tiêu đề (VI):** Dùng Plan mode của Claude Code làm điểm khởi đầu mặc định
- **Khóa học:** The AI-native SDLC playbook · **Chương 4:** Stage 3: Build
- **Link bài học gốc:** https://academy.claude.com/courses/ai-native-sdlc-playbook/plan-mode
- **Bản tiếng Anh nguyên gốc:** [`01-claude-code-plan-mode-as-the-default-starting-point.en.md`](./01-claude-code-plan-mode-as-the-default-starting-point.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Engineers start Claude Code sessions in plan mode, give Claude the approved `spec.md` from Stage 2: Design, and let it interview them, iterating on the plan until they are happy with it.

**VI:** Các kỹ sư bắt đầu phiên làm việc Claude Code trong Plan mode, đưa cho Claude tệp `spec.md` đã được phê duyệt từ Giai đoạn 2: Design, rồi để Claude đặt câu hỏi trao đổi và tinh chỉnh kế hoạch qua nhiều vòng lặp cho đến khi họ hài lòng.

## What changes
## Điểm thay đổi

> **EN:**
> | Traditional | AI-native |
> | --- | --- |
> | An engineer reads the design and starts writing code. How the change will be made, down to which files and which tests, stays in the engineer's head or at best in a ticket comment. Nobody else can review it. The first thing a reviewer sees is the finished diff, and by then rework is slow. | Work starts with a written plan that Claude produces in plan mode, where it can read the codebase without changing anything. The engineer corrects the plan before code is written, and the approved version is committed as `plan.md` for later stages to check against. |

**VI:** | Cách làm truyền thống | Cách làm AI-native |
| --- | --- |
| Kỹ sư đọc tài liệu thiết kế rồi bắt tay vào viết code ngay. Cách triển khai thay đổi — cụ thể đến từng tệp và từng bài test — chỉ nằm trong đầu kỹ sư hoặc cùng lắm là trong một bình luận trên ticket. Không ai khác có thể review trước. Thứ đầu tiên người review nhìn thấy là phần diff đã hoàn thiện, và đến lúc đó thì việc sửa lại rất mất thời gian. | Công việc bắt đầu bằng một bản kế hoạch văn bản do Claude tạo ra trong Plan mode — nơi Claude có thể đọc toàn bộ codebase mà không làm thay đổi bất kỳ thứ gì. Kỹ sư chỉnh sửa lại kế hoạch trước khi viết code, và phiên bản được duyệt sẽ được commit thành tệp `plan.md` để các giai đoạn sau đối chiếu. |

## Getting started
## Bắt đầu triển khai

> **EN:**
> - Prerequisites: The intent artifact (`intent.md` or `spec.md`) if one exists, and the `CLAUDE.md` file helps.

**VI:** - Điều kiện tiên quyết: Tài liệu đặc tả ý định (`intent.md` hoặc `spec.md`) nếu có, và có thêm tệp `CLAUDE.md` sẽ rất hữu ích.

> **EN:**
> - Infrastructure: Claude Code with access to the repository.

**VI:** - Hạ tầng: Claude Code có quyền truy cập vào repository.

## How to execute it
## Cách thực hiện

> **EN:**
> - The engineer starts the session in plan mode with Claude.

**VI:** - Kỹ sư bắt đầu phiên làm việc với Claude ở chế độ Plan mode.

> **EN:**
> - The engineer gives Claude the `intent.md` and the `spec.md` and asks for an implementation plan that names the files that change, the order of the work, and the tests that prove it.

**VI:** - Kỹ sư cung cấp cho Claude `intent.md` và `spec.md`, đồng thời yêu cầu lập một kế hoạch triển khai nêu rõ các tệp cần thay đổi, thứ tự thực hiện công việc và các bài test dùng để kiểm chứng.

> **EN:**
> - Interrogate the plan by asking what the change could break, which step is most risky, and what other options Claude chose not to do.

**VI:** - Chất vấn kế hoạch bằng cách hỏi xem thay đổi này có thể làm hỏng những phần nào, bước nào tiềm ẩn rủi ro cao nhất và những phương án nào khác mà Claude đã chọn bỏ qua.

> **EN:**
> - Iterate until an engineer who has never seen the conversation could implement the change from the plan alone.

**VI:** - Lặp lại quá trình tinh chỉnh cho đến khi một kỹ sư chưa từng xem qua cuộc hội thoại vẫn có thể triển khai thay đổi chỉ dựa vào bản kế hoạch đó.

> **EN:**
> - Commit the approved plan as `plan.md`. The plan joins the audit trail, and the PR review play (Stage 5: Deploy) checks the eventual diff against it.

**VI:** - Commit bản kế hoạch đã được phê duyệt dưới tên `plan.md`. Bản kế hoạch này sẽ trở thành một phần của nhật ký kiểm toán (audit trail), và quy trình review PR (Stage 5: Deploy) sẽ đối chiếu phần diff cuối cùng với nó.

> **EN:**
> - Accept the plan and let Claude implement. With a solid plan, the implementation is often a single pass.

**VI:** - Chấp nhận kế hoạch và để Claude triển khai. Với một kế hoạch chặt chẽ, quá trình triển khai thường hoàn tất chỉ trong một lượt.

> **EN:**
> - When implementation departs from the plan, update `plan.md` in the same commit. Consider using a hook to enforce synchronization between the two.

**VI:** - Khi quá trình triển khai đi chệch khỏi kế hoạch ban đầu, hãy cập nhật `plan.md` ngay trong cùng một commit. Cân nhắc sử dụng hook để bắt buộc đồng bộ giữa hai bên.

## What it looks like
## Minh họa thực tế

> **EN:**
> The plan below is for a change at an insurer: a panel in the customer portal that shows the status of a claim. The panel calls the portal's backend, `claims-api`, which reads from `claims-core`, an older internal system.

**VI:** Bản kế hoạch dưới đây dành cho một thay đổi tại một công ty bảo hiểm: bổ sung một bảng hiển thị trạng thái yêu cầu bồi thường (claim) trên cổng thông tin khách hàng. Bảng này gọi đến backend của cổng thông tin là `claims-api`, vốn đọc dữ liệu từ `claims-core` — một hệ thống nội bộ cũ hơn.

> **EN:**
> `plan.md`:

**VI:** `plan.md`:

> **EN:**
> markdown

**VI:** markdown

```
# Plan: claims status self-service (from intent.md and spec.md)

## Files that change

portal/src/claims/StatusPanel.tsx (new), claims-api/routes/status.py, claims-api/tests/test_status.py

## Order of work

1. Add the status endpoint behind existing auth (R1, R2, R3).
2. Panel against the endpoint, with the 60-second cache (R1, R4).
3. Wire into the portal nav.

## Risks

The claims-core API rate-limits at 50 rps; the panel must cache (spec concern 3).

## Proof

test_status.py covers the four claim states (R2) and fails on any extra field (R3); screenshot matches the approved mock.
```

> **EN:**
> R1 to R4 are the numbered requirements in `spec.md`, and concern 3 is a risk that `spec.md` flagged. Because the plan cites them, a reviewer can check the plan against the spec line by line.

**VI:** R1 đến R4 là các yêu cầu được đánh số trong `spec.md`, còn concern 3 là một rủi ro đã được `spec.md` gắn cờ cảnh báo. Vì bản kế hoạch có trích dẫn trực tiếp các mục này, người review có thể đối chiếu kế hoạch với tài liệu đặc tả theo từng dòng.

## Governance considerations
## Lưu ý về quản trị

> **EN:**
> Design review happens before any code is generated, when changing course is still a matter of editing a document. Plan mode enforces this itself, since Claude cannot edit files until the engineer accepts the plan. The plan and its revisions are logged along with who accepted it. Routine changes are approved by the engineer, and anything the organization classes as higher risk goes to a tech lead or architect.

**VI:** Quá trình review thiết kế diễn ra trước khi bất kỳ dòng code nào được sinh ra — thời điểm mà việc điều chỉnh hướng đi vẫn chỉ đơn giản là sửa một tài liệu. Bản thân Plan mode đã tự động thực thi quy tắc này, vì Claude không thể chỉnh sửa tệp cho đến khi kỹ sư chấp nhận kế hoạch. Bản kế hoạch cùng các phiên bản chỉnh sửa đều được lưu nhật ký kèm theo thông tin người phê duyệt. Những thay đổi thông thường sẽ do kỹ sư trực tiếp duyệt, còn bất kỳ thay đổi nào được tổ chức xếp vào nhóm rủi ro cao hơn sẽ được chuyển lên tech lead hoặc architect.

## How to measure it
## Cách đo lường

> **EN:**
> - Leading indicator: Share of changes that merge from the first implementation pass, and time from plan approval to merged PR with the required data within the PR metadata.

**VI:** - Chỉ số dẫn dắt (Leading indicator): Tỷ lệ các thay đổi được merge ngay từ lượt triển khai đầu tiên, và khoảng thời gian từ lúc kế hoạch được duyệt đến khi PR được merge với đầy đủ dữ liệu cần thiết trong metadata của PR.

> **EN:**
> - Lagging indicator: Rework cycles per change, again from the PR metadata, and how often the merged diff still matches the committed `plan.md`.

**VI:** - Chỉ số trễ (Lagging indicator): Số vòng lặp phải làm lại (rework) trên mỗi thay đổi — cũng lấy từ metadata của PR — và tần suất phần diff sau khi merge vẫn khớp với tệp `plan.md` đã commit.

## Claude Code in auto mode
## Claude Code ở chế độ Auto mode

> **EN:**
> Claude Code can also run in [auto mode](https://www.anthropic.com/engineering/claude-code-auto-mode), where the engineer iterates on and approves the plan, and Claude then applies each change without a per-edit prompt. As the guardrails from the later plays mature (a tuned `CLAUDE.md`, skills that encode policy, hooks that block unsafe actions, and a test suite Claude can run), auto mode becomes the default for routine work: a tight `spec.md`, a small blast radius, and code the tests already cover.

**VI:** Claude Code cũng có thể chạy ở chế độ [Auto mode](https://www.anthropic.com/engineering/claude-code-auto-mode), trong đó kỹ sư tinh chỉnh và phê duyệt kế hoạch, sau đó Claude sẽ áp dụng từng thay đổi mà không cần hỏi xác nhận cho mỗi lần chỉnh sửa. Khi các cơ chế bảo vệ (guardrails) từ những bước thực hành sau đã hoàn thiện (tệp `CLAUDE.md` được tinh chỉnh tốt, các skill mã hóa quy chuẩn, các hook chặn hành động không an toàn và một bộ test suite mà Claude có thể tự chạy), Auto mode sẽ trở thành lựa chọn mặc định cho các công việc thường nhật: có `spec.md` chặt chẽ, phạm vi ảnh hưởng (blast radius) nhỏ và phần code đã được bao phủ bởi test.

> **EN:**
> The shift is now away from the user watching the agent make the edits and reviewing actions, toward the review of artifacts after longer autonomous sessions. Auto mode further enables parallelism across individuals and the team when used with worktrees and is fundamental to running the SDLC autonomously and closing the loop as described in Stage 6: Maintain.

**VI:** Trọng tâm lúc này chuyển từ việc người dùng ngồi theo dõi agent chỉnh sửa và duyệt từng hành động sang việc review các tài liệu đầu ra (artifacts) sau những phiên tự hành kéo dài hơn. Hơn nữa, Auto mode cho phép chạy song song trên quy mô cá nhân lẫn cả nhóm khi kết hợp với worktrees, và đóng vai trò nền tảng để vận hành SDLC tự chủ cũng như khép kín vòng lặp như được mô tả trong Stage 6: Maintain.

## Legacy systems and the source of truth
## Hệ thống cũ và nguồn chân lý duy nhất (source of truth)

> **EN:**
> Existing SDLC processes likely already track artifacts, just not in Markdown files. Workitems may be in Jira, requirements in a tool with regulatory traceability built in, designs in Figma, and change approvals with a change board. Those systems are hard to displace because auditors and regulators already accept them and other teams depend on them, so the AI-native SDLC has to fit around what exists. For each artifact the process produces, one system should be named the source of truth and the others hold a copy or a link.

**VI:** Các quy trình SDLC hiện có nhiều khả năng đã theo dõi sẵn các artifact, chỉ là không lưu dưới dạng tệp Markdown. Các hạng mục công việc có thể nằm trên Jira, yêu cầu nghiệp vụ nằm trong công cụ tích hợp sẵn khả năng truy vết tuân thủ quy định, thiết kế nằm trên Figma, và việc phê duyệt thay đổi do một hội đồng kiểm soát thay đổi đảm nhận. Những hệ thống này rất khó thay thế vì kiểm toán viên và cơ quan quản lý đã công nhận chúng, đồng thời các nhóm khác cũng đang phụ thuộc vào chúng; do đó quy trình SDLC theo hướng AI-native cần thích nghi xung quanh hạ tầng hiện hữu. Với mỗi artifact mà quy trình tạo ra, cần chỉ định một hệ thống làm nguồn chân lý duy nhất (source of truth), còn các hệ thống khác chỉ lưu bản sao hoặc liên kết.

> **EN:**
> You can set up the configurations below to have one source of truth with the choice differing per artifact:

**VI:** Bạn có thể thiết lập các mô hình cấu hình dưới đây để đảm bảo có một nguồn chân lý duy nhất, với lựa chọn linh hoạt tùy theo từng loại artifact:

> **EN:**
> - The repo as the source of truth. The Markdown artifacts are the authoritative record, and the legacy system references files within commits. This can be one of the cleanest configurations for engineering-led organizations as all records live in one tool with one timestamp authority.

**VI:** - Lấy repository làm nguồn chân lý. Các artifact Markdown là bản ghi có thẩm quyền cao nhất, còn hệ thống cũ sẽ tham chiếu đến các tệp nằm trong commit. Đây có thể là một trong những cấu hình gọn gàng nhất đối với các tổ chức lấy kỹ thuật làm trọng tâm, vì toàn bộ bản ghi đều nằm chung trong một công cụ với một nguồn thời gian chuẩn duy nhất.

> **EN:**
> - The legacy system is the truth. Jira, ServiceNow, or the requirements tool holds the authoritative record, and the Markdown artifacts are working copies. Claude reads the record at the start of the session and writes the outcome back through a Model Context Protocol (MCP) connector in the same session that produced the spec or the plan.

**VI:** - Lấy hệ thống cũ làm nguồn chân lý. Jira, ServiceNow hoặc công cụ quản lý yêu cầu nắm giữ bản ghi chính thức, còn các artifact Markdown đóng vai trò bản sao làm việc. Claude sẽ đọc bản ghi ở đầu phiên và ghi kết quả ngược trở lại thông qua trình kết nối Model Context Protocol (MCP) ngay trong chính phiên tạo ra bản spec hoặc bản kế hoạch.

> **EN:**
> - Linkage as the minimum bar. All artifacts note the record ID, and all legacy records contain the commit SHA of the Markdown file. The linkage option is a good place to start when transitioning to the AI-native SDLC as there are two sources of truth.

**VI:** - Liên kết chéo làm tiêu chuẩn tối thiểu. Mọi artifact đều ghi chú ID của bản ghi tương ứng, và mọi bản ghi trên hệ thống cũ đều chứa commit SHA của tệp Markdown. Phương án liên kết này là điểm khởi đầu phù hợp khi mới chuyển đổi sang SDLC theo hướng AI-native, vì lúc này vẫn tồn tại song song hai nguồn chân lý.

> **EN:**
> Both the legacy system and the AI-native Markdown-first system can coexist so long as there is a link between the two or one is declared the source of truth.

**VI:** Cả hệ thống cũ lẫn hệ thống AI-native ưu tiên Markdown đều có thể cùng tồn tại, miễn là có liên kết giữa hai bên hoặc một bên được xác định rõ là nguồn chân lý duy nhất.
