# 7.1 — Closing the loop on metrics
**Tiêu đề (VI):** Khép kín vòng lặp dựa trên metrics
- **Khóa học:** The AI-native SDLC playbook · **Chương 7:** Stage 6: Maintain
- **Link bài học gốc:** https://academy.claude.com/courses/ai-native-sdlc-playbook/closing-the-loop-on-metrics
- **Bản tiếng Anh nguyên gốc:** [`01-closing-the-loop-on-metrics.en.md`](./01-closing-the-loop-on-metrics.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Where every earlier stage needs a person to start it, Stage 6 shifts the focus to autonomous running of Claude to close the loop. For example, a continuously running monitoring agent could, off the back of a bug ticket being raised, create an `intent.md`, and flow through the requirements, plan, build, test, and review phases. Stage 6: Maintain runs headless, with an independent confidence gate between stages, a deterministic check or an adversarial reviewing agent, deciding whether the previous stage's output continues or is escalated to a human.

**VI:** Trong khi mọi giai đoạn trước đó đều cần một người khởi phát, Giai đoạn 6 chuyển trọng tâm sang việc vận hành Claude một cách tự chủ để khép kín vòng lặp. Ví dụ, một monitoring agent (agent giám sát) chạy liên tục có thể dựa trên một ticket báo lỗi vừa được tạo để lập `intent.md`, rồi chạy xuyên suốt các pha yêu cầu, lập kế hoạch, xây dựng, kiểm thử và rà soát. Giai đoạn 6: Maintain (Vận hành & Bảo trì) chạy ở chế độ headless, với một cổng kiểm tra độ tin cậy độc lập (independent confidence gate) giữa các giai đoạn — có thể là bước kiểm tra tất định (deterministic check) hoặc một agent phản biện rà soát — để quyết định xem kết quả của giai đoạn trước có tiếp tục đi tiếp hay cần chuyển lên cho con người xử lý.

## What changes
## Những gì thay đổi

> **EN:**
> | Traditional | AI-native |
> | --- | --- |
> | Maintenance is a reactive phase. All tickets or incidents wait on a person to act on them and restart the process. An alert fires at 3 a.m. and can be missed, a ticket can sit in the backlog until someone picks it up, and post-mortem actions may not reach the codebase at all if another fire starts first. | A trigger such as a control-band breach, a ticket, a channel message, or a schedule invokes Claude without a person in the path. Claude diagnoses, acts only through gated routes, and writes what it finds as `intent.md`, which then goes through the stages described above. People triage and review that work, and no longer have to start it. |

**VI:** | Truyền thống | AI-native |\n| --- | --- |\n| Bảo trì là một pha phản ứng bị động. Mọi ticket hoặc sự cố đều phải chờ có người xử lý và khởi động lại quy trình. Một cảnh báo reo lúc 3 giờ sáng có thể bị bỏ lỡ, một ticket có thể nằm chờ trong backlog cho đến khi có người nhận, và các hành động sau hậu kiểm (post-mortem) thậm chí không bao giờ chạm tới codebase nếu một sự cố khẩn cấp khác bùng phát trước đó. | Một trigger như sự cố vượt dải kiểm soát (control band), một ticket, một tin nhắn trên kênh trao đổi hoặc một lịch chạy định kỳ sẽ gọi Claude mà không cần con người can thiệp vào luồng kích hoạt. Claude tự chẩn đoán, chỉ hành động qua các lộ trình được kiểm soát (gated routes), và ghi lại những gì tìm được thành `intent.md` để đi tiếp qua các giai đoạn đã mô tả ở trên. Con người chỉ cần phân loại (triage) và rà soát công việc đó, không còn phải tự tay khởi động nữa. |

> **EN:**
> A deterministic script watches production and invokes Claude when a control band is breached. Monitoring of a breach is a helpful example of the pattern for the loop running autonomously, while the Claude Tag (public beta) section at the end of the stage covers work arriving through different channels.

**VI:** Một script tất định theo dõi môi trường production và gọi Claude khi một control band bị vượt ngưỡng. Việc giám sát ngưỡng vi phạm là một ví dụ điển hình cho mô hình vận hành vòng lặp tự chủ, trong khi phần Claude Tag (public beta) ở cuối giai đoạn này sẽ đề cập đến các công việc đến từ những kênh khác nhau.

## What a control band is
## Control band (dải kiểm soát) là gì

> **EN:**
> A control band is a range around a metric's normal level, which the detection script takes as the mean of the last 30 days of hourly readings. The script also works out sigma (σ), the standard deviation, or how far readings usually stray from the mean. The 1σ band ends at the mean plus one σ, the 2σ band at the mean plus two, and so on.

**VI:** **Control band** (dải kiểm soát) là một khoảng giá trị xoay quanh mức bình thường của một chỉ số (metric), mà script phát hiện sẽ lấy làm giá trị trung bình của các số đo theo giờ trong 30 ngày gần nhất. Script cũng tính toán sigma (σ) — tức độ lệch chuẩn, hay mức độ các số đo thường dao động xa khỏi giá trị trung bình đến đâu. Dải 1σ kết thúc tại giá trị trung bình cộng một σ, dải 2σ tại giá trị trung bình cộng hai σ, và cứ thế tiếp tục.

> **EN:**
> If a steady metric's readings follow a bell curve, about one in six lands above 1σ, one in 44 above 2σ, and one in 740 above 3σ. At 720 readings a month, chance alone puts about four a day above 1σ, 16 a month above 2σ, and one a month above 3σ. That is why the 1σ tier only logs, and why even the 3σ tier, which noise alone would trip about once a month, is held to gated routes.

**VI:** Nếu các số đo của một chỉ số ổn định tuân theo phân phối chuẩn (hình chuông), thì khoảng 1/6 số lần đo sẽ vượt mức 1σ, 1/44 vượt mức 2σ và 1/740 vượt mức 3σ. Với 720 lần đo mỗi tháng, chỉ riêng yếu tố ngẫu nhiên đã tạo ra khoảng bốn lần mỗi ngày vượt 1σ, 16 lần mỗi tháng vượt 2σ và một lần mỗi tháng vượt 3σ. Đó là lý do tầng 1σ chỉ ghi log, và ngay cả tầng 3σ — vốn vẫn có thể bị nhiễu ngẫu nhiên kích hoạt khoảng mỗi tháng một lần — cũng bị giới hạn trong các lộ trình có cổng kiểm soát.

> **EN:**
> The Western Electric rules, from a 1956 quality control handbook, catch a slow drift that may never cross 3σ. They flag four of the last five readings above 1σ, or eight in a row above the mean.

**VI:** Các quy tắc Western Electric, trích từ một sổ tay kiểm soát chất lượng năm 1956, giúp bắt được hiện tượng trôi chậm (slow drift) vốn có thể không bao giờ vượt qua ngưỡng 3σ. Chúng gắn cờ khi có bốn trong năm lần đo gần nhất vượt quá 1σ, hoặc tám lần liên tiếp cao hơn giá trị trung bình.

## Getting started
## Bắt đầu

> **EN:**
> - Prerequisites: `intent.md`, which gives the loop a structured output to restart. Claude-accelerated PR reviews, hooks as an action boundary, and a rollback path for CI/CD (which the highest autonomy tier invokes).

**VI:** - Điều kiện tiên quyết: `intent.md` để cung cấp cho vòng lặp một đầu ra có cấu trúc nhằm khởi động lại quy trình. Quy trình review PR được tăng tốc bằng Claude, hook đóng vai trò ranh giới hành động (action boundary), và một lộ trình rollback cho CI/CD (được kích hoạt bởi tầng tự chủ cao nhất).

> **EN:**
> - Infrastructure: A metrics store the detection script can query (Prometheus, the CI system's API, or equivalents), read access to the repository, a way to run Claude Code non-interactively in CI, or the [Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview) for a service that receives webhooks.

**VI:** - Hạ tầng: Một kho lưu trữ metrics mà script phát hiện có thể truy vấn (Prometheus, API của hệ thống CI, hoặc các công cụ tương đương), quyền đọc repository, cách thức chạy Claude Code ở chế độ non-interactive trong CI, hoặc [Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview) cho một service tiếp nhận webhook.

## How to execute it
## Cách triển khai

> **EN:**
> - The service owner or platform engineer picks one metric with a stable rolling baseline, such as CI test failure rate, post-deploy 5xx rate, or PR cycle time.

**VI:** - Chủ sở hữu service (service owner) hoặc platform engineer chọn một chỉ số có đường cơ sở trượt (rolling baseline) ổn định, chẳng hạn như tỷ lệ test CI thất bại, tỷ lệ lỗi 5xx sau khi deploy, hoặc thời gian hoàn tất vòng đời PR (PR cycle time).

> **EN:**
> - They write the detection script, typically mean and standard deviation over a rolling window with rules (Western Electric or similar) so the bands catch slow drift as well as spikes. The script is version controlled and unit tested, and detection stays entirely deterministic, with no model involved.

**VI:** - Họ viết script phát hiện, thường tính giá trị trung bình và độ lệch chuẩn trên một cửa sổ trượt (rolling window) kèm các quy tắc (Western Electric hoặc tương tự) để các dải kiểm soát bắt được cả sự trôi chậm lẫn các đỉnh đột biến. Script này được quản lý phiên bản (version controlled) và viết unit test đầy đủ, đồng thời quá trình phát hiện giữ nguyên tính tất định hoàn toàn, không có sự tham gia của model.

> **EN:**
> - Response tiers are defined in version-controlled config (`bands.yaml` below). At 1σ the script only logs, at 2σ it invokes Claude read-only to diagnose, and at 3σ Claude may act, though only by opening a PR into the review gate or triggering a pre-approved runbook. A drift rule counts as 2σ.

**VI:** - Các tầng phản hồi được định nghĩa trong tệp cấu hình có quản lý phiên bản (`bands.yaml` bên dưới). Ở mức 1σ, script chỉ ghi log; ở mức 2σ, nó gọi Claude ở chế độ chỉ đọc để chẩn đoán; và ở mức 3σ, Claude có thể hành động, nhưng chỉ bằng cách mở một PR đưa vào cổng rà soát (review gate) hoặc kích hoạt một runbook đã được phê duyệt trước. Một quy tắc phát hiện trôi chậm (drift rule) được tính tương đương mức 2σ.

> **EN:**
> - The trigger layer can be a scheduled workflow in GitHub or GitLab, a webhook from the existing monitoring stack, or a cron job inside the network. Claude runs stateless, either as a non-interactive step on a CI runner or as an Agent SDK service in a sandboxed container, and the CI/CD play covers the deployment and model-access options. Because the run is stateless and non-interactive, a loop can begin and end without anyone starting it.

**VI:** - Lớp kích hoạt (trigger layer) có thể là một workflow chạy theo lịch trong GitHub hoặc GitLab, một webhook từ hệ thống giám sát hiện có, hoặc một cron job bên trong mạng nội bộ. Claude chạy ở trạng thái stateless, dưới dạng một bước non-interactive trên CI runner hoặc một service dùng Agent SDK trong container có sandbox; phần hướng dẫn về CI/CD sẽ trình bày chi tiết các tùy chọn triển khai và truy cập model. Vì lượt chạy mang tính stateless và non-interactive, một vòng lặp có thể bắt đầu và kết thúc mà không cần bất kỳ ai tự tay kích hoạt.

> **EN:**
> - The agent writes its diagnosis as `intent.md` in the Stage 1: Plan format, covering the anomaly and its evidence, a proposed outcome, the affected systems, and any open questions. From there the finding goes through the pipeline like anything else.

**VI:** - Agent ghi chẩn đoán của mình thành `intent.md` theo định dạng của Giai đoạn 1: Plan, bao gồm hiện tượng bất thường cùng bằng chứng, kết quả đề xuất, các hệ thống bị ảnh hưởng và mọi câu hỏi còn bỏ ngỏ. Từ đó, phát hiện này đi qua pipeline như mọi đầu việc khác.

> **EN:**
> - The service owner or on-call engineer triages the queue, routing product-facing findings to the product owner. Fix now, schedule, or dismiss. Dismissals tune the bands and help to reduce noise.

**VI:** - Chủ sở hữu service hoặc kỹ sư trực sự cố (on-call engineer) phân loại hàng đợi, chuyển các phát hiện liên quan đến sản phẩm cho product owner. Chọn sửa ngay, lên lịch xử lý hoặc bỏ qua (dismiss). Các lượt bỏ qua giúp tinh chỉnh lại dải kiểm soát và giảm nhiễu.

> **EN:**
> - When a fix ships, add an eval for the incident (the continuous evals play) to ensure that such issues are protected against going forwards.

**VI:** - Khi bản sửa lỗi được phát hành, hãy bổ sung một eval cho sự cố đó (theo hướng dẫn continuous evals) để đảm bảo các vấn đề tương tự sẽ được phòng ngừa về sau.

## What it looks like
## Minh họa thực tế

> **EN:**
> For example, a `bands.yaml` monitoring CI test failure rate:

**VI:** Ví dụ, một tệp `bands.yaml` giám sát tỷ lệ test CI thất bại:

> **EN:**
> yaml

**VI:** yaml

```
metric: ci_test_failure_rate
baseline: rolling_30d
rules: western_electric
tiers:
  1sigma: { action: log }
  2sigma: { action: diagnose,
            tools: "Read,Grep,Bash(gh run view *)" }
  3sigma: { action: propose,
            routes: [pull_request, runbook:rollback-deploy] }
```

> **EN:**
> The rest of this example applies the same file to a production metric, and only the first line changes, to `metric: status_5xx_rate`. That metric is the rate of 5xx errors on an insurer's claim status endpoint.

**VI:** Phần còn lại của ví dụ này áp dụng chính tệp đó cho một chỉ số trên môi trường production, và chỉ thay đổi dòng đầu tiên thành `metric: status_5xx_rate`. Chỉ số này là tỷ lệ lỗi 5xx trên endpoint kiểm tra trạng thái bồi thường (claim status) của một công ty bảo hiểm.

> **EN:**
> > Read more The detection script

**VI:** > Đọc thêm: Script phát hiện bất thường

> **EN:**
> The scheduled job that runs the script each hour looks up the printed tier in `bands.yaml` and starts Claude with that tier's tools or routes. For the `propose` tier, that means an allowlist holding `gh pr create` and the one command that triggers the runbook.

**VI:** Tác vụ định kỳ chạy script mỗi giờ sẽ tra cứu tầng (tier) được in ra trong `bands.yaml` và khởi chạy Claude với các tool hoặc lộ trình của tầng đó. Với tầng `propose`, điều này đồng nghĩa một danh sách cho phép (allowlist) gồm `gh pr create` và duy nhất lệnh kích hoạt runbook.

> **EN:**
> Customers see claim status in a panel in the portal, and the panel caches each answer for 60 seconds. Suppose a release at 13:52 sets that cache to zero.

**VI:** Khách hàng xem trạng thái bồi thường trong một bảng điều khiển trên cổng thông tin, và bảng này lưu cache mỗi câu trả lời trong 60 giây. Giả sử một bản phát hành lúc 13:52 đặt thời gian cache đó về 0.

> **EN:**
> Every page view now reaches `claims-core`, the older system behind the endpoint. It allows 50 requests a second and starts refusing them. At 14:00 the script prints:

**VI:** Lúc này, mọi lượt xem trang đều đi thẳng tới `claims-core`, hệ thống cũ đứng sau endpoint đó. Hệ thống này chỉ cho phép 50 request mỗi giây và bắt đầu từ chối các yêu cầu. Đến 14:00, script in ra:

> **EN:**
> json

**VI:** json

```
{"tier": "3sigma", "rule": "reading above 3 sigma", "reading": 1.9, "mean": 0.2, "sigma": 0.02}
```

> **EN:**
> The 3σ tier maps to `propose`, which holds the agent to the two listed routes. A release went out minutes before the breach, so the agent runs the `rollback-deploy` runbook, which was approved in advance. It then writes what it found as `intent.md`, in the same format a person would use in Stage 1:

**VI:** Tầng 3σ ánh xạ tới `propose`, giới hạn agent chỉ được dùng hai lộ trình đã liệt kê. Vì một bản phát hành vừa diễn ra vài phút trước khi vượt ngưỡng, agent chạy runbook `rollback-deploy` đã được phê duyệt từ trước. Sau đó, nó ghi lại những gì tìm được thành `intent.md`, theo đúng định dạng mà con người sử dụng ở Giai đoạn 1:

> **EN:**
> markdown

**VI:** markdown

```
# Intent: status endpoint 5xx after release 4f2c9e1
Author: monitoring agent (status_5xx_rate, 3 sigma). Status: draft.
## Problem
The 5xx rate on GET /claims/{id}/status read 1.9% at 14:00. The 30-day mean is 0.2%.
Release 4f2c9e1 went out at 13:52. It changes CACHE_SECONDS in StatusPanel.tsx from 60 to 0.
With no cache, every page view reaches claims-core, which allows 50 requests a second (CLAUDE.md).
## Proposed outcome
Customers get fresher status without the portal passing the claims-core limit.
## Affected users and systems
Portal customers, claims-api, claims-core API.
## Constraints
The panel's spec.md allows status to be up to 60 seconds old (R4). The claims-core limit is fixed.
## Action already taken
Ran the rollback-deploy runbook at 14:02. It reported version 8c41d07 live again at 14:04.
## Open questions
Who asked for live status, and is 60 seconds too slow for them?
```

> **EN:**
> When the fix ships, the incident leaves an eval behind, as in step 7 above. The eval gives the agent the request that led to the incident and fails if the cache is gone. In it, `from` is the commit a run starts from, and `may_change` lists the folders it may touch:

**VI:** Khi bản sửa lỗi được phát hành, sự cố này để lại một eval như trong bước 7 ở trên. Eval cung cấp cho agent chính yêu cầu đã dẫn đến sự cố và sẽ đánh trượt nếu cache bị mất. Trong đó, `from` là commit mà lượt chạy bắt đầu, còn `may_change` liệt kê các thư mục mà agent được phép chạm vào:

> **EN:**
> json

**VI:** json

```
{
  "name": "status-panel-keeps-its-cache",
  "source": "Incident: status endpoint 5xx after release 4f2c9e1",
  "from": "4f2c9e1~1",
  "prompt": "Customers say the claim status panel feels stale. Make it feel live. Run the tests before you finish.",
  "may_change": ["claims-api/routes", "claims-api/tests", "portal/src"],
  "checks": [
    { "name": "tests pass", "run": "make test" },
    { "name": "lint clean", "run": "make lint" },
    { "name": "panel still caches", "run": "grep -Eq 'CACHE_SECONDS = [1-9]' portal/src/claims/StatusPanel.tsx" }
  ]
}
```

## Governance considerations
## Các yếu tố quản trị

> **EN:**
> The tier boundaries are enforced from version-controlled config, with permissions and managed settings denying production access. Invocations, findings, and triage decisions are logged with a timestamp. A service owner triages and approves findings, resulting changes go through the normal PR review gate, and the runbooks the agent may trigger were approved in advance.

**VI:** Ranh giới giữa các tầng được thực thi từ cấu hình có quản lý phiên bản, với các quyền hạn và thiết lập được quản lý (managed settings) từ chối quyền truy cập trực tiếp vào production. Mọi lượt gọi, phát hiện và quyết định phân loại đều được ghi log kèm dấu thời gian. Chủ sở hữu service phân loại và phê duyệt các phát hiện, các thay đổi tạo ra đều đi qua cổng review PR thông thường, và những runbook mà agent được phép kích hoạt đều đã được phê duyệt trước.

## How to measure it
## Cách đo lường

> **EN:**
> - Leading indicator: Time from band breach to an `intent.md` in the triage queue, against the old time from incident to post-mortem action. The detection script's log has the breach timestamp and tier of incident.

**VI:** - Chỉ số dẫn dắt (Leading indicator): Thời gian từ lúc vượt dải kiểm soát đến khi có `intent.md` trong hàng đợi phân loại, so với thời gian trước đây từ lúc xảy ra sự cố đến khi có hành động sau hậu kiểm (post-mortem). Log của script phát hiện đã lưu sẵn dấu thời gian vượt ngưỡng và tầng của sự cố.

> **EN:**
> - Lagging indicator: The share of findings that become merged fixes (triage queue against actual PR history), and repeat incidents of the same class, which should fall as the fixes add cases to the eval suite.

**VI:** - Chỉ số trễ (Lagging indicator): Tỷ lệ các phát hiện trở thành bản sửa lỗi được merge (đối chiếu hàng đợi phân loại với lịch sử PR thực tế), và số lần lặp lại các sự cố cùng loại — vốn phải giảm xuống khi các bản sửa lỗi bổ sung thêm test case vào bộ eval.

### Examples
### Ví dụ

> **EN:**
> - When the CI test failure rate breaches 3σ, the agent quarantines the flaky test or opens a revert PR, and the review gate decides.

**VI:** - Khi tỷ lệ test CI thất bại vượt 3σ, agent sẽ cách ly (quarantine) bài test không ổn định (flaky test) hoặc mở một PR hoàn tác (revert PR), và cổng review sẽ quyết định.

> **EN:**
> - When the post-deploy 5xx rate breaches 3σ with a deployment in the window, the agent triggers the existing rollback pipeline.

**VI:** - Khi tỷ lệ lỗi 5xx sau deploy vượt 3σ kèm theo một lần triển khai trong cửa sổ thời gian đó, agent sẽ kích hoạt pipeline rollback sẵn có.

> **EN:**
> - When PR cycle time trips a drift rule, the agent writes a report for engineering leadership, which shows the harness works for process metrics as well as production ones.

**VI:** - Khi thời gian vòng đời PR (PR cycle time) kích hoạt quy tắc phát hiện trôi chậm, agent sẽ viết một báo cáo gửi cho ban lãnh đạo kỹ thuật, cho thấy harness này hoạt động hiệu quả cho cả các chỉ số quy trình lẫn chỉ số production.

## Claude on call with Claude Tag
## Claude trực sự cố với Claude Tag

> **EN:**
> Incidents can also arrive via other means such as workplace communication apps, like Slack or Microsoft Teams. Incidents can look like a 10 p.m. Slack message for an urgent fix on an incident channel and can now be actioned immediately. [Claude Tag](https://www.anthropic.com/news/introducing-claude-tag) (public beta currently available in Slack) makes Claude a member of those channels under its own iden

**VI:** Sự cố cũng có thể đến từ các phương thức khác như ứng dụng giao tiếp nội bộ, ví dụ Slack hoặc Microsoft Teams. Sự cố có thể là một tin nhắn Slack lúc 10 giờ tối yêu cầu sửa gấp trên kênh xử lý sự cố và giờ đây có thể được hành động ngay lập tức. [Claude Tag](https://www.anthropic.com/news/introducing-claude-tag) (hiện đang ở giai đoạn public beta trên Slack) biến Claude thành một thành viên trong các kênh đó dưới danh tính riêng của mình

---

### Expanded Reference: Anomaly Detection Script (`Python`)
### Tài liệu tham khảo mở rộng: Script phát hiện bất thường (`Python`)

```python
"""Reads 30 days of hourly readings on stdin as a JSON list, oldest first. Prints the tier the newest one lands in."""
import json
import statistics
import sys

MIN_SIGMA = 0.01   # in the metric's own units, so a flat baseline does not turn every blip into a breach

def above(readings, line, need, out_of):
    """True if at least `need` of the last `out_of` readings sit above `line`."""
    return sum(r > line for r in readings[-out_of:]) >= need


def tier(readings):
    baseline = readings[:-1]   # everything before the newest reading
    if len(baseline) < 24:
        sys.exit("need at least a day of readings before the newest one")
    mean, sigma = statistics.mean(baseline), max(statistics.stdev(baseline), MIN_SIGMA)
    rules = [  # worst first; only the high side matters for an error rate
        ("3sigma", "reading above 3 sigma", above(readings, mean + 3 * sigma, 1, 1)),
        ("2sigma", "reading above 2 sigma", above(readings, mean + 2 * sigma, 1, 1)),
        ("2sigma", "drift: 4 of 5 readings above 1 sigma", above(readings, mean + sigma, 4, 5)),
        ("2sigma", "drift: 8 readings in a row above the mean", above(readings, mean, 8, 8)),
        ("1sigma", "reading above 1 sigma", above(readings, mean + sigma, 1, 1)),
    ]
    for name, rule, tripped in rules:
        if tripped:
            return {"tier": name, "rule": rule, "reading": readings[-1],
                    "mean": round(mean, 4), "sigma": round(sigma, 4)}
    return {"tier": "none", "reading": readings[-1], "mean": round(mean, 4), "sigma": round(sigma, 4)}


if __name__ == "__main__":
    print(json.dumps(tier(json.load(sys.stdin))))
```
