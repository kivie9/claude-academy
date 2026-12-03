# 6.3 — CI/CD integration and deployment
**Tiêu đề (VI):** Tích hợp CI/CD và triển khai
- **Khóa học:** The AI-native SDLC playbook · **Chương 6:** Stage 5: Deploy
- **Link bài học gốc:** https://academy.claude.com/courses/ai-native-sdlc-playbook/ci-cd-integration-and-deployment
- **Bản tiếng Anh nguyên gốc:** [`03-ci-cd-integration-and-deployment.en.md`](./03-ci-cd-integration-and-deployment.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Run Claude Code non-interactively inside the CI/CD pipeline, sandbox the execution so long-running agents run safely, expose deployment through MCP integrations, and rehearse the rollback paths before the agent ever needs them.

**VI:** Chạy Claude Code ở chế độ không tương tác bên trong pipeline CI/CD, đưa quá trình thực thi vào sandbox để các agent chạy dài hoạt động an toàn, cung cấp khả năng triển khai thông qua các tích hợp MCP và diễn tập trước các luồng rollback trước khi agent thực sự cần đến chúng.

## What changes
## Những gì thay đổi

> **EN:**
> | Traditional | AI-native |
> | --- | --- |
> | Pipelines run deterministic scripts, and anything that needs judgment waits for a human: for example, triaging the flaky test, writing the changelog, or working out why the build broke. Deployment and rollback are runbooks a human follows under pressure. | Claude runs non-interactively inside the pipeline for the judgment steps, in a sandbox with scoped credentials. Deployment tooling is exposed to the agent through MCP, so the workflow that wrote and tested the change can also ship it and roll it back, inside gates the organization defines per environment. |

**VI:** | Truyền thống | AI-native |
| --- | --- |
| Các pipeline chạy những script xác định, và bất cứ việc gì cần phán đoán đều phải chờ con người xử lý: ví dụ như phân loại test chạy chập chờn (flaky test), viết changelog hoặc tìm hiểu nguyên nhân build lỗi. Triển khai và rollback là những runbook mà con người phải làm theo dưới áp lực. | Claude chạy không tương tác bên trong pipeline cho các bước cần phán đoán, trong một sandbox với thông tin xác thực được giới hạn phạm vi. Công cụ triển khai được cung cấp cho agent thông qua MCP, nhờ đó chính workflow đã viết và kiểm thử thay đổi cũng có thể phát hành và rollback thay đổi đó, nằm trong các cổng kiểm soát (gate) mà tổ chức định nghĩa cho từng môi trường. |

## Getting started
## Bắt đầu

> **EN:**
> - Prerequisites: AI in the PR review loop and hooks as approval gates, because the gates must exist before automation accelerates anything through them.

**VI:** - Điều kiện tiên quyết: Đưa AI vào vòng lặp review PR và dùng hook làm cổng phê duyệt (approval gate), vì các cổng kiểm soát phải tồn tại trước khi tự động hóa đẩy nhanh mọi thứ đi qua chúng.

> **EN:**
> - Infrastructure: A CI platform with the claude-code-action installed, or any runner that can call `claude -p`; model access through the API, or Amazon Bedrock, Microsoft Foundry, or Vertex AI where traffic must stay on the organization's cloud agreement; MCP servers for the deployment targets; a sandbox profile for agent jobs with no standing production credentials.

**VI:** - Hạ tầng: Một nền tảng CI đã cài đặt claude-code-action, hoặc bất kỳ runner nào có thể gọi `claude -p`; quyền truy cập model qua API, hoặc Amazon Bedrock, Microsoft Foundry hay Vertex AI khi lưu lượng phải nằm trong thỏa thuận cloud của tổ chức; các MCP server cho các môi trường đích triển khai; một cấu hình sandbox cho các job của agent không chứa thông tin xác thực production cố định.

## How to execute it
## Cách thực hiện

> **EN:**
> - The platform engineer starts with read-only judgment steps. Use `claude -p` in a pipeline job to triage a failed build, summarize a flaky test, or draft the changelog.

**VI:** - Kỹ sư nền tảng bắt đầu với các bước phán đoán chỉ đọc (read-only). Dùng `claude -p` trong một pipeline job để phân loại lỗi build, tóm tắt một flaky test hoặc soạn thảo changelog.

> **EN:**
> - Add write steps behind the existing gates for jobs like fixing lint, updating generated docs, or addressing review comments via the `@claude` mentions. Anything the agent writes arrives as a PR through branch protection, and the agent has no route to push to main.

**VI:** - Thêm các bước ghi đằng sau các cổng kiểm soát hiện có cho những tác vụ như sửa lỗi lint, cập nhật tài liệu được sinh tự động, hoặc xử lý nhận xét review thông qua lượt nhắc `@claude`. Mọi thứ agent viết đều đi qua PR nhờ cơ chế branch protection, và agent không có đường nào để push thẳng lên main.

> **EN:**
> - Execution is sandboxed. Agent jobs run in containers under a network policy with short-lived scoped tokens, and hold no production credentials by default.

**VI:** - Quá trình thực thi được cách ly trong sandbox. Các job của agent chạy trong container theo chính sách mạng với các token ngắn hạn có giới hạn phạm vi, và mặc định không nắm giữ thông tin xác thực production.

> **EN:**
> - Expose deployment through MCP. Deploy, status, and rollback become tools, scoped per environment, so the agent's deployment powers are an allowlist rather than a shell script with credentials.

**VI:** - Cung cấp khả năng triển khai qua MCP. Deploy, status và rollback trở thành các tool được giới hạn phạm vi theo từng môi trường, nhờ đó quyền triển khai của agent là một allowlist chứ không phải một shell script chứa thông tin xác thực.

> **EN:**
> - Tier the autonomy by environment. In development, the agent deploys freely. In production, the agent prepares the release and the release manager authorizes it, and a hook enforces the production gate. Staging sits somewhere in the middle.

**VI:** - Phân tầng mức độ tự chủ theo môi trường. Ở môi trường development, agent triển khai tự do. Ở môi trường production, agent chuẩn bị bản phát hành còn release manager phê duyệt, và một hook sẽ thực thi cổng kiểm soát production. Staging nằm ở mức trung gian giữa hai môi trường này.

> **EN:**
> - Rollback should be the most rehearsed path in the pipeline, a single command that the agent can run and that is exercised regularly in staging. The closing the loop play (Stage 6: Maintain) calls this rollback when a control band is breached, so it has to be proven in advance.

**VI:** - Rollback phải là luồng được diễn tập kỹ nhất trong pipeline: một câu lệnh duy nhất mà agent có thể chạy và được thực hành thường xuyên trên staging. Chiến lược khép kín vòng lặp (Giai đoạn 6: Duy trì) sẽ gọi lệnh rollback này khi một ngưỡng kiểm soát bị vi phạm, nên nó phải được kiểm chứng từ trước.

## What it looks like
## Hình dung thực tế

> **EN:**
> Pipeline step:

**VI:** Bước trong pipeline:

> **EN:**
> yaml

**VI:** yaml

```
- name: Triage failed build
  if: failure()
  run: >
    claude -p "Read the build log at out/build.log. Identify the most
    likely cause, say whether the failure looks flaky or real, and write a
    three-line summary for the PR thread." >> triage.md
```

> **EN:**
> The rest of this example is an insurer's customer portal, with deployment exposed as tools and one MCP server per environment. A rule that allows an MCP tool names the server and the tool, not the tool's arguments. So a separate server per environment is what lets an allowlist tell staging from production. The servers are set up in the project's `.mcp.json`:

**VI:** Phần còn lại của ví dụ này là cổng thông tin khách hàng của một công ty bảo hiểm, với hoạt động triển khai được cung cấp dưới dạng các tool và mỗi môi trường có một MCP server riêng. Một quy tắc cho phép dùng MCP tool sẽ chỉ định tên server và tên tool, chứ không chỉ định tham số của tool. Vì vậy, việc tách riêng một server cho mỗi môi trường là cách giúp allowlist phân biệt được staging với production. Các server được thiết lập trong tệp `.mcp.json` của dự án:

> **EN:**
> json

**VI:** json

```
{
  "mcpServers": {
    "deploy-dev": {
      "type": "http",
      "url": "https://deploy.example.com/mcp/dev",
      "headers": { "Authorization": "Bearer ${DEPLOY_DEV_TOKEN}" }
    },
    "deploy-staging": {
      "type": "http",
      "url": "https://deploy.example.com/mcp/staging",
      "headers": { "Authorization": "Bearer ${DEPLOY_STAGING_TOKEN}" }
    },
    "deploy-prod": {
      "type": "http",
      "url": "https://deploy.example.com/mcp/prod",
      "headers": { "Authorization": "Bearer ${DEPLOY_PROD_TOKEN}" }
    }
  }
}
```

> **EN:**
> Every server offers the same three tools:

**VI:** Mỗi server đều cung cấp ba tool giống nhau:

> **EN:**
> | Tool | Input | Returns |
> | --- | --- | --- |
> | `release` | `version`, and in production a `ticket` | The release ID, once the rollout finishes |
> | `status` | None | Waits until five minutes after the last release, then returns each endpoint's 5xx rate over that time |
> | `rollback` | None | The version that is live again |

**VI:** | Tool | Đầu vào | Giá trị trả về |
| --- | --- | --- |
| `release` | `version`, và trên production có thêm `ticket` | ID bản phát hành, sau khi quá trình rollout hoàn tất |
| `status` | Không có | Chờ đến năm phút sau lần phát hành gần nhất, rồi trả về tỷ lệ lỗi 5xx của từng endpoint trong khoảng thời gian đó |
| `rollback` | Không có | Phiên bản đang hoạt động trở lại |

> **EN:**
> The staging job runs on a push to `main` and pre-approves the staging server's three tools and no others. It holds the staging token only, so the other two servers get no valid token and refuse the job. This is the pipeline step for the staging job:

**VI:** Job staging chạy khi có lượt push lên `main` và phê duyệt trước ba tool của server staging mà không cấp phép tool nào khác. Job này chỉ giữ token của staging, nên hai server còn lại không nhận được token hợp lệ và sẽ từ chối job. Đây là bước trong pipeline dành cho job staging:

> **EN:**
> yaml

**VI:** yaml

```
- name: Release to staging and roll back if it is unhealthy
  env:
    ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
    DEPLOY_STAGING_TOKEN: ${{ secrets.DEPLOY_STAGING_TOKEN }}   # no other environment's token
  run: >
    claude -p "Release version ${{ github.sha }} of the claims portal to staging,
    then call status. If the 5xx rate on any endpoint is over 1%, roll back.
    Finish with three lines for the release notes: what you released, what status
    reported, and whether you rolled back."
    --allowedTools "mcp__deploy-staging__release,mcp__deploy-staging__status,mcp__deploy-staging__rollback"
    --permission-mode dontAsk >> release-notes.md
```

> **EN:**
> In `dontAsk` mode Claude Code denies any call that would otherwise prompt, so a deployment tool off the list is refused and the job never waits for an answer.

**VI:** Ở chế độ `dontAsk`, Claude Code sẽ từ chối mọi lệnh gọi vốn cần hỏi xác nhận, nhờ vậy một tool triển khai nằm ngoài danh sách sẽ bị chặn và job không bao giờ bị treo chờ câu trả lời.

> **EN:**
> One `PreToolUse` hook on the `release` tools decides per environment. It is written out in the hooks as approval gates play, and it gives three tiers:

**VI:** Một `PreToolUse` hook gắn trên các tool `release` sẽ quyết định theo từng môi trường. Hook này được viết theo phương thức dùng hook làm cổng phê duyệt, và chia thành ba tầng:

> **EN:**
> | Environment | Tools on the allowlist | What happens to `release` | Who approves |
> | --- | --- | --- | --- |
> | Dev | `release`, `status`, `rollback` | The hook allows it | Nobody |
> | Staging | `release`, `status`, `rollback` | The hook asks, or allows it from the pipeline on `main` | The engineer, or the approved merge |
> | Production | `status`, `rollback` | Denied unless the hook allows it | The release manager, through the change ticket |

**VI:** | Môi trường | Các tool trong allowlist | Điều gì xảy ra với `release` | Ai phê duyệt |
| --- | --- | --- | --- |
| Dev | `release`, `status`, `rollback` | Hook cho phép chạy | Không cần ai |
| Staging | `release`, `status`, `rollback` | Hook sẽ hỏi, hoặc cho phép nếu chạy từ pipeline trên `main` | Kỹ sư, hoặc lượt merge đã được phê duyệt |
| Production | `status`, `rollback` | Bị từ chối trừ khi hook cho phép | Release manager, thông qua ticket thay đổi |

> **EN:**
> In production, `dontAsk` mode still runs a call that a `PreToolUse` hook approves, so with `release` off the allowlist the hook's `allow` is the only way through. Production therefore fails closed, because a release is denied if the hook fails to run. `rollback` stays on the allowlist because it is a runbook approved in advance.

**VI:** Trên production, chế độ `dontAsk` vẫn thực thi lệnh gọi nếu được `PreToolUse` hook phê duyệt, nên khi `release` nằm ngoài allowlist thì phản hồi `allow` của hook là con đường duy nhất để đi qua. Do đó, production áp dụng cơ chế fail-closed (đóng mặc định khi lỗi), vì bản phát hành sẽ bị từ chối nếu hook không chạy được. `rollback` vẫn nằm trong allowlist vì đây là runbook đã được phê duyệt trước.

> **EN:**
> If the runner carries managed settings with `allowManagedHooksOnly`, the hook has to be defined in the managed settings, and with `allowManagedMcpServersOnly` the servers have to be on the managed allowlist. With `allowManagedPermissionRulesOnly`, Claude Code ignores `--allowedTools`, so the tools the job needs have to be allowed in the managed settings.

**VI:** Nếu runner có cấu hình quản trị (managed settings) bật `allowManagedHooksOnly`, hook phải được định nghĩa trong managed settings; và với `allowManagedMcpServersOnly`, các server phải nằm trong allowlist được quản trị. Với `allowManagedPermissionRulesOnly`, Claude Code sẽ bỏ qua `--allowedTools`, nên các tool mà job cần phải được cấp phép trong managed settings.

## Governance considerations
## Các yếu tố quản trị

> **EN:**
> The governing principle is that the agent may act up to the production gate and cannot pass it. The controls below enforce this principle.

**VI:** Nguyên tắc quản trị cốt lõi là agent có thể hành động cho tới sát cổng kiểm soát production nhưng không thể tự vượt qua nó. Các biện pháp kiểm soát dưới đây thực thi nguyên tắc này.

> **EN:**
> - Branch protection turns anything the agent writes into a PR, with no direct path to main.

**VI:** - Branch protection biến mọi thứ agent viết thành một PR, không có đường đi trực tiếp vào main.

> **EN:**
> - The production deploy hook blocks the release until a named release manager authorizes it. Each non-interactive run acts under the agent's own identity, so the pipeline log separates what the agent did from what the engineer who triggered it did.

**VI:** - Hook triển khai production chặn bản phát hành cho đến khi một release manager được chỉ định đứng ra phê duyệt. Mỗi lần chạy không tương tác đều hoạt động dưới danh tính riêng của agent, nên nhật ký pipeline tách bạch rõ ràng phần việc agent đã làm với phần việc của kỹ sư đã kích hoạt nó.

> **EN:**
> - Per-environment permission tiers set how much the agent may do on the way to the gate.

**VI:** - Các tầng phân quyền theo từng môi trường quy định mức độ agent được phép làm trên đường tiến tới cổng kiểm soát.

## How to measure it
## Cách đo lường

> **EN:**
> - Leading indicator: The share of pipeline failures triaged without paging a human, taken from the CI/CD pipeline logs.

**VI:** - Chỉ số dẫn dắt (Leading indicator): Tỷ lệ các lỗi pipeline được phân loại mà không cần gọi nhân sự trực xử lý, lấy từ nhật ký pipeline CI/CD.

> **EN:**
> - Lagging indicator: DevOps Research and Assessment (DORA) measures, which the CI system and deployment tooling already emit.

**VI:** - Chỉ số kết quả (Lagging indicator): Các chỉ số DevOps Research and Assessment (DORA) vốn đã được hệ thống CI và công cụ triển khai xuất ra sẵn.
