# 6.1 — AI in the PR review loop
**Tiêu đề (VI):** AI trong vòng lặp review PR
- **Khóa học:** The AI-native SDLC playbook · **Chương 6:** Stage 5: Deploy
- **Link bài học gốc:** https://academy.claude.com/courses/ai-native-sdlc-playbook/ai-in-the-pr-review-loop
- **Bản tiếng Anh nguyên gốc:** [`01-ai-in-the-pr-review-loop.en.md`](./01-ai-in-the-pr-review-loop.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Claude both gives and receives reviews. It reviews incoming PRs against the organization's policies and addresses review comments on its own PRs. This allows engineers to focus on behavior in their PR review, which boils down to judging intent and risk.

**VI:** Claude vừa thực hiện review vừa tiếp nhận review. Nó rà soát các PR gửi đến theo chính sách của tổ chức và xử lý các bình luận review trên chính những PR do mình tạo. Nhờ đó, kỹ sư có thể tập trung vào hành vi của thay đổi khi review PR — cốt lõi là đánh giá mục đích và mức độ rủi ro.

## What changes
## Điều gì thay đổi

> **EN:**
> | Traditional | AI-native |
> | --- | --- |
> | Review capacity is planned around human output. A PR waits for a reviewer to read all of it, review quality varies with the reviewer's load, and the author chases while the backlog grows. | All PRs get an identical set of review passes, with findings ranked by severity. Human attention moves up a level, to whether the change does what the plan intended and whether the risk is acceptable. |

**VI:** | Cách truyền thống | Cách tiếp cận AI-native |
| --- | --- |
| Năng lực review được hoạch định dựa trên sức người. Một PR phải chờ người review đọc toàn bộ thay đổi, chất lượng review dao động theo khối lượng công việc của người đó, còn tác giả thì phải đi đôn đốc trong khi backlog ngày càng phình to. | Mọi PR đều đi qua cùng một bộ lượt rà soát đồng nhất, với các phát hiện được xếp hạng theo mức độ nghiêm trọng. Sự tập trung của con người được nâng lên một bậc: xem thay đổi có thực hiện đúng ý đồ của bản kế hoạch hay không và rủi ro có chấp nhận được không. |

## Getting started
## Bắt đầu triển khai

> **EN:**
> - Prerequisites: An updated `CLAUDE.md` file from Stage 3: Build, skills, if the review passes are to enforce written policies, and defined subagents.

**VI:** - Điều kiện tiên quyết: Một file `CLAUDE.md` đã được cập nhật từ Giai đoạn 3: Xây dựng (Build), các skill nếu các lượt review cần thực thi các chính sách đã quy định, và các subagent đã được định nghĩa.

> **EN:**
> - Infrastructure: A repo with the Claude integration installed, either the managed [Code Review](https://code.claude.com/docs/en/code-review) service enabled by an Owner of your Claude organization or the claude-code-action running in your own CI, with model calls through Amazon Bedrock, Google Cloud's Vertex AI, or Microsoft Foundry where needed (the CI/CD play covers the deployment options). You also need branch protection that requires a code owner's approval, as Governance considerations explains.

**VI:** - Hạ tầng: Một repo đã cài đặt tích hợp Claude — có thể là dịch vụ được quản lý [Code Review](https://code.claude.com/docs/en/code-review) do Owner của tổ chức Claude bật lên, hoặc claude-code-action chạy trên hệ thống CI của riêng bạn, với các lời gọi model đi qua Amazon Bedrock, Vertex AI của Google Cloud hoặc Microsoft Foundry khi cần (chiến lược CI/CD sẽ trình bày các tùy chọn triển khai). Bạn cũng cần bật bảo vệ nhánh (branch protection) yêu cầu phê duyệt từ code owner, như phần Cân nhắc về quản trị sẽ giải thích.

## How to execute it
## Cách thực hiện

> **EN:**
> - The managed Code Review service is the fastest start. An Owner of your Claude organization enables it and selects repositories. Run the review in your own CI with the claude-code-action when you need control of the pipeline or want API calls routed through your own cloud agreement (the CI/CD play covers that plumbing).

**VI:** - Dịch vụ Code Review được quản lý là cách khởi đầu nhanh nhất. Owner của tổ chức Claude chỉ cần bật dịch vụ và chọn các repository. Hãy chạy review trên CI riêng bằng claude-code-action khi bạn cần kiểm soát pipeline hoặc muốn định tuyến các lời gọi API thông qua hợp đồng cloud của riêng mình (chiến lược CI/CD sẽ đề cập phần thiết lập hạ tầng đó).

> **EN:**
> - The tech lead writes the review policy as `REVIEW.md` at the repo root, divided into the passes the organization cares about: bugs and logical errors; security and vulnerabilities; compliance against the spec (`spec.md` from the requirements play), the implementation plan (`plan.md` from the plan mode play), and design principles. `REVIEW.md` also defines what counts as Important as opposed to a Nit, and what to skip.

**VI:** - Tech lead viết chính sách review trong file `REVIEW.md` ở thư mục gốc của repo, chia theo các lượt rà soát mà tổ chức quan tâm: lỗi và sai sót logic; bảo mật và lỗ hổng; mức độ tuân thủ spec (`spec.md` từ chiến lược yêu cầu), kế hoạch triển khai (`plan.md` từ chiến lược Plan mode) và các nguyên tắc thiết kế. `REVIEW.md` cũng định nghĩa tiêu chí phân biệt giữa mức Important và Nit, đồng thời nêu rõ những phần cần bỏ qua.

> **EN:**
> - The tech lead sets the human threshold. Findings do not approve or block a PR on their own, and branch protection still requires approval from a code owner. A platform engineer who wants to gate merges on findings can read the severity counts that the check run publishes as a machine-readable tally.

**VI:** - Tech lead thiết lập ngưỡng can thiệp của con người. Bản thân các phát hiện không tự động phê duyệt hay chặn PR, và quy tắc bảo vệ nhánh vẫn yêu cầu phê duyệt từ code owner. Nếu kỹ sư nền tảng muốn đặt điều kiện chặn merge dựa trên các phát hiện, họ có thể đọc số lượng theo mức độ nghiêm trọng mà check run công bố dưới dạng bảng tổng hợp máy đọc được.

> **EN:**
> - When a reviewer or the author tags `@claude` on a review comment, Claude addresses the comment and pushes the fix. The PR thread records both the request and the change. This fix loop runs through the claude-code-action. In the managed service, commenting `@claude review` requests a fresh review instead. For PRs Claude opened, go further and let Claude babysit the PR to merge. Teams wrap the loop in a custom slash command that sweeps the unresolved review comments and failing checks on the PR, addresses them, and pushes the fixes, until the PR is green and waiting only on code owner approval.

**VI:** - Khi người review hoặc tác giả gắn thẻ `@claude` trong một bình luận review, Claude sẽ xử lý bình luận đó và push bản sửa lỗi. Luồng thảo luận của PR lưu lại cả yêu cầu lẫn thay đổi đã thực hiện. Vòng lặp sửa lỗi này chạy thông qua claude-code-action. Ở dịch vụ được quản lý, việc bình luận `@claude review` sẽ yêu cầu một lượt review mới. Với các PR do Claude mở, hãy tiến thêm một bước bằng cách để Claude theo dõi PR cho đến khi sẵn sàng merge. Các nhóm thường đóng gói vòng lặp này thành một slash command tùy chỉnh để quét qua các bình luận review chưa giải quyết và các bước kiểm tra bị lỗi trên PR, xử lý chúng và push bản sửa lỗi, cho đến khi PR đạt trạng thái xanh và chỉ còn chờ code owner phê duyệt.

> **EN:**
> - Review findings feed back into `CLAUDE.md`. When a review flags a mistake for the second time, the correction goes into `CLAUDE.md` as part of that review, and because review reads `CLAUDE.md`, the mistake is caught from the next PR onwards. Review also flags when a change has made `CLAUDE.md` outdated.

**VI:** - Các phát hiện từ quá trình review được cập nhật ngược lại vào `CLAUDE.md`. Khi một lỗi bị gắn cờ lần thứ hai trong quá trình review, quy tắc khắc phục sẽ được bổ sung vào `CLAUDE.md` ngay trong lượt review đó; và vì quá trình review có đọc `CLAUDE.md`, lỗi tương tự sẽ bị bắt ngay từ PR tiếp theo trở đi. Quá trình review cũng cảnh báo khi một thay đổi khiến nội dung trong `CLAUDE.md` trở nên lỗi thời.

> **EN:**
> - Once a month the tech lead tunes the setup by rating findings so the reviewer improves and by capping Nit volume in `REVIEW.md`. Generated paths and anything CI already enforces are excluded.

**VI:** - Mỗi tháng một lần, tech lead tinh chỉnh cấu hình bằng cách đánh giá các phát hiện để bộ review cải thiện chất lượng và giới hạn số lượng Nit trong `REVIEW.md`. Các đường dẫn mã tự động sinh và những quy tắc mà CI đã kiểm tra sẵn sẽ được loại trừ.

## What it looks like
## Minh họa thực tế

> **EN:**
> `REVIEW.md`:

**VI:** `REVIEW.md`:

> **EN:**
> markdown

**VI:** markdown

```
# Review instructions
## Passes
Run three passes and tag each finding with its pass:
- Bugs: logic errors, broken edge cases, subtle regressions
- Security: injection risks, authentication gaps, PII in logs
- Compliance: the change matches spec.md, plan.md and our design principles
## What Important means here
Reserve Important for findings that would break behavior, leak data
or breach a policy. Style and naming are nits.
## Cap the nits
Report at most five nits per review; summarize the rest as a count.
## Do not report
Generated files under src/gen/ and anything CI already enforces.
```

> **EN:**
> This example is what the check run lists for a pull request that adds a claim status panel to an insurer's customer portal, where `claims-core` is the older internal system behind the portal's backend:

**VI:** Ví dụ dưới đây cho thấy danh sách kết quả mà check run liệt kê cho một pull request thêm bảng trạng thái bồi thường vào cổng khách hàng của một công ty bảo hiểm, trong đó `claims-core` là hệ thống nội bộ cũ đứng sau backend của cổng này:

> **EN:**
> | Severity | File:Line | Issue |
> | --- | --- | --- |
> | Important | `portal/src/claims/StatusPanel.tsx:22` | Compliance: the panel fetches on every render. `plan.md` says it must cache, because claims-core allows 50 requests a second |
> | Important | `claims-api/routes/status.py:31` | Security: the error path logs the whole claims-core response, which includes `policy_holder_name` |
> | Nit | `claims-api/tests/test_status.py:8` | Bugs: no test covers a `paid` claim with no expected date |

**VI:** | Mức độ | File:Dòng | Vấn đề |
| --- | --- | --- |
| Important | `portal/src/claims/StatusPanel.tsx:22` | Tuân thủ: panel gọi dữ liệu ở mỗi lần render. `plan.md` quy định phải cache vì claims-core chỉ cho phép tối đa 50 request mỗi giây |
| Important | `claims-api/routes/status.py:31` | Bảo mật: nhánh xử lý lỗi ghi log toàn bộ phản hồi từ claims-core, bao gồm cả `policy_holder_name` |
| Nit | `claims-api/tests/test_status.py:8` | Lỗi: chưa có test bao phủ trường hợp yêu cầu bồi thường ở trạng thái `paid` nhưng không có ngày dự kiến |

> **EN:**
> The first finding exists only because the compliance pass reads the committed `plan.md`, which a reviewer looking at the diff alone would not have open.

**VI:** Phát hiện đầu tiên chỉ xuất hiện nhờ lượt rà soát tuân thủ có đọc file `plan.md` đã được commit — điều mà một người review chỉ nhìn vào phần diff đơn thuần sẽ không mở ra kiểm tra.

## Governance considerations
## Cân nhắc về quản trị

> **EN:**
> Separation of duties holds only if branch protection requires a person's approval. A plain count of required approvals isn't enough, because GitHub can count a bot's approving review toward it. So require review from [code owners](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners), give every path an owner, and make sure those owners are people. Also dismiss approvals when new commits are pushed, turn off bypass, and keep code owners' credentials away from agents. With those in place, approval comes from a human, informed by the findings. The review policy in `REVIEW.md` is applied to all PRs, and findings, fixes, ratings, and approvals are logged in the PR history, so the PR is the audit record.

**VI:** Nguyên tắc phân tách nhiệm vụ chỉ được đảm bảo nếu quy tắc bảo vệ nhánh yêu cầu sự phê duyệt của con người. Chỉ đếm số lượng phê duyệt tối thiểu thôi là chưa đủ, vì GitHub có thể tính cả lượt phê duyệt của bot vào con số đó. Vì vậy, hãy yêu cầu review từ [code owners](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners), gán người phụ trách cho mọi đường dẫn và đảm bảo các code owner đó đều là người thật. Ngoài ra, cần tự động hủy các phê duyệt cũ khi có commit mới được push lên, tắt quyền bỏ qua quy tắc (bypass), và tuyệt đối không để agent tiếp cận thông tin xác thực của code owner. Khi các biện pháp này được thiết lập, quyết định phê duyệt luôn đến từ con người dựa trên thông tin từ các phát hiện. Chính sách review trong `REVIEW.md` được áp dụng cho mọi PR, còn các phát hiện, bản sửa lỗi, đánh giá và phê duyệt đều được ghi lại trong lịch sử PR — biến chính PR thành bản lưu kiểm toán (audit record).

## How to measure it
## Cách đo lường hiệu quả

> **EN:**
> - Leading indicator: Time to first review, which should fall to minutes, and the share of review comments resolved without a human touching the branch, with data stored directly on Git.

**VI:** - Chỉ số sớm (Leading indicator): Thời gian chờ lượt review đầu tiên — cần giảm xuống còn tính bằng phút — và tỷ lệ bình luận review được giải quyết mà không cần con người chạm vào nhánh, với dữ liệu được lưu trực tiếp trên Git.

> **EN:**
> - Lagging indicator: Defects and vulnerabilities caught before merge set against those escaping to production, from the PR history and the incident tracker.

**VI:** - Chỉ số trễ (Lagging indicator): Số lỗi và lỗ hổng bảo mật được phát hiện trước khi merge đối chiếu với số lỗi lọt ra môi trường production, trích xuất từ lịch sử PR và hệ thống theo dõi sự cố.
