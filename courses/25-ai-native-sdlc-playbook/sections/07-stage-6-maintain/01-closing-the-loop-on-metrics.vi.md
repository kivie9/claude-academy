# 7.1 — Khép kín vòng lặp dựa trên metrics

- **Khóa học:** Cẩm nang SDLC AI-native · **Chương 7:** Giai đoạn 6: Bảo trì
- **Link bài học gốc:** https://academy.claude.com/courses/ai-native-sdlc-playbook/closing-the-loop-on-metrics
- **Bản tiếng Anh gốc:** [`01-closing-the-loop-on-metrics.en.md`](./01-closing-the-loop-on-metrics.en.md)

---

Trong khi mọi giai đoạn trước đó đều cần một người khởi phát, Giai đoạn 6 chuyển trọng tâm sang việc vận hành Claude một cách tự chủ để khép kín vòng lặp. Ví dụ, một monitoring agent (agent giám sát) chạy liên tục có thể dựa trên một ticket báo lỗi vừa được tạo để lập `intent.md`, rồi chạy xuyên suốt các pha yêu cầu, lập kế hoạch, xây dựng, kiểm thử và rà soát. Giai đoạn 6: Maintain (Vận hành & Bảo trì) chạy ở chế độ headless, với một cổng kiểm tra độ tin cậy độc lập (independent confidence gate) giữa các giai đoạn — có thể là bước kiểm tra tất định (deterministic check) hoặc một agent phản biện rà soát — để quyết định xem kết quả của giai đoạn trước có tiếp tục đi tiếp hay cần chuyển lên cho con người xử lý.

## Những gì thay đổi

| Truyền thống | AI-native |\n| --- | --- |\n| Bảo trì là một pha phản ứng bị động. Mọi ticket hoặc sự cố đều phải chờ có người xử lý và khởi động lại quy trình. Một cảnh báo reo lúc 3 giờ sáng có thể bị bỏ lỡ, một ticket có thể nằm chờ trong backlog cho đến khi có người nhận, và các hành động sau hậu kiểm (post-mortem) thậm chí không bao giờ chạm tới codebase nếu một sự cố khẩn cấp khác bùng phát trước đó. | Một trigger như sự cố vượt dải kiểm soát (control band), một ticket, một tin nhắn trên kênh trao đổi hoặc một lịch chạy định kỳ sẽ gọi Claude mà không cần con người can thiệp vào luồng kích hoạt. Claude tự chẩn đoán, chỉ hành động qua các lộ trình được kiểm soát (gated routes), và ghi lại những gì tìm được thành `intent.md` để đi tiếp qua các giai đoạn đã mô tả ở trên. Con người chỉ cần phân loại (triage) và rà soát công việc đó, không còn phải tự tay khởi động nữa. |

Một script tất định theo dõi môi trường production và gọi Claude khi một control band bị vượt ngưỡng. Việc giám sát ngưỡng vi phạm là một ví dụ điển hình cho mô hình vận hành vòng lặp tự chủ, trong khi phần Claude Tag (public beta) ở cuối giai đoạn này sẽ đề cập đến các công việc đến từ những kênh khác nhau.

## Control band (dải kiểm soát) là gì

**Control band** (dải kiểm soát) là một khoảng giá trị xoay quanh mức bình thường của một chỉ số (metric), mà script phát hiện sẽ lấy làm giá trị trung bình của các số đo theo giờ trong 30 ngày gần nhất. Script cũng tính toán sigma (σ) — tức độ lệch chuẩn, hay mức độ các số đo thường dao động xa khỏi giá trị trung bình đến đâu. Dải 1σ kết thúc tại giá trị trung bình cộng một σ, dải 2σ tại giá trị trung bình cộng hai σ, và cứ thế tiếp tục.

Nếu các số đo của một chỉ số ổn định tuân theo phân phối chuẩn (hình chuông), thì khoảng 1/6 số lần đo sẽ vượt mức 1σ, 1/44 vượt mức 2σ và 1/740 vượt mức 3σ. Với 720 lần đo mỗi tháng, chỉ riêng yếu tố ngẫu nhiên đã tạo ra khoảng bốn lần mỗi ngày vượt 1σ, 16 lần mỗi tháng vượt 2σ và một lần mỗi tháng vượt 3σ. Đó là lý do tầng 1σ chỉ ghi log, và ngay cả tầng 3σ — vốn vẫn có thể bị nhiễu ngẫu nhiên kích hoạt khoảng mỗi tháng một lần — cũng bị giới hạn trong các lộ trình có cổng kiểm soát.

Các quy tắc Western Electric, trích từ một sổ tay kiểm soát chất lượng năm 1956, giúp bắt được hiện tượng trôi chậm (slow drift) vốn có thể không bao giờ vượt qua ngưỡng 3σ. Chúng gắn cờ khi có bốn trong năm lần đo gần nhất vượt quá 1σ, hoặc tám lần liên tiếp cao hơn giá trị trung bình.

## Bắt đầu

- Điều kiện tiên quyết: `intent.md` để cung cấp cho vòng lặp một đầu ra có cấu trúc nhằm khởi động lại quy trình. Quy trình review PR được tăng tốc bằng Claude, hook đóng vai trò ranh giới hành động (action boundary), và một lộ trình rollback cho CI/CD (được kích hoạt bởi tầng tự chủ cao nhất).

- Hạ tầng: Một kho lưu trữ metrics mà script phát hiện có thể truy vấn (Prometheus, API của hệ thống CI, hoặc các công cụ tương đương), quyền đọc repository, cách thức chạy Claude Code ở chế độ non-interactive trong CI, hoặc [Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview) cho một service tiếp nhận webhook.

## Cách triển khai

- Chủ sở hữu service (service owner) hoặc platform engineer chọn một chỉ số có đường cơ sở trượt (rolling baseline) ổn định, chẳng hạn như tỷ lệ test CI thất bại, tỷ lệ lỗi 5xx sau khi deploy, hoặc thời gian hoàn tất vòng đời PR (PR cycle time).

- Họ viết script phát hiện, thường tính giá trị trung bình và độ lệch chuẩn trên một cửa sổ trượt (rolling window) kèm các quy tắc (Western Electric hoặc tương tự) để các dải kiểm soát bắt được cả sự trôi chậm lẫn các đỉnh đột biến. Script này được quản lý phiên bản (version controlled) và viết unit test đầy đủ, đồng thời quá trình phát hiện giữ nguyên tính tất định hoàn toàn, không có sự tham gia của model.

- Các tầng phản hồi được định nghĩa trong tệp cấu hình có quản lý phiên bản (`bands.yaml` bên dưới). Ở mức 1σ, script chỉ ghi log; ở mức 2σ, nó gọi Claude ở chế độ chỉ đọc để chẩn đoán; và ở mức 3σ, Claude có thể hành động, nhưng chỉ bằng cách mở một PR đưa vào cổng rà soát (review gate) hoặc kích hoạt một runbook đã được phê duyệt trước. Một quy tắc phát hiện trôi chậm (drift rule) được tính tương đương mức 2σ.

- Lớp kích hoạt (trigger layer) có thể là một workflow chạy theo lịch trong GitHub hoặc GitLab, một webhook từ hệ thống giám sát hiện có, hoặc một cron job bên trong mạng nội bộ. Claude chạy ở trạng thái stateless, dưới dạng một bước non-interactive trên CI runner hoặc một service dùng Agent SDK trong container có sandbox; phần hướng dẫn về CI/CD sẽ trình bày chi tiết các tùy chọn triển khai và truy cập model. Vì lượt chạy mang tính stateless và non-interactive, một vòng lặp có thể bắt đầu và kết thúc mà không cần bất kỳ ai tự tay kích hoạt.

- Agent ghi chẩn đoán của mình thành `intent.md` theo định dạng của Giai đoạn 1: Plan, bao gồm hiện tượng bất thường cùng bằng chứng, kết quả đề xuất, các hệ thống bị ảnh hưởng và mọi câu hỏi còn bỏ ngỏ. Từ đó, phát hiện này đi qua pipeline như mọi đầu việc khác.

- Chủ sở hữu service hoặc kỹ sư trực sự cố (on-call engineer) phân loại hàng đợi, chuyển các phát hiện liên quan đến sản phẩm cho product owner. Chọn sửa ngay, lên lịch xử lý hoặc bỏ qua (dismiss). Các lượt bỏ qua giúp tinh chỉnh lại dải kiểm soát và giảm nhiễu.

- Khi bản sửa lỗi được phát hành, hãy bổ sung một eval cho sự cố đó (theo hướng dẫn continuous evals) để đảm bảo các vấn đề tương tự sẽ được phòng ngừa về sau.

## Minh họa thực tế

Ví dụ, một tệp `bands.yaml` giám sát tỷ lệ test CI thất bại:

yaml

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

Phần còn lại của ví dụ này áp dụng chính tệp đó cho một chỉ số trên môi trường production, và chỉ thay đổi dòng đầu tiên thành `metric: status_5xx_rate`. Chỉ số này là tỷ lệ lỗi 5xx trên endpoint kiểm tra trạng thái bồi thường (claim status) của một công ty bảo hiểm.

> Đọc thêm: Script phát hiện bất thường

Tác vụ định kỳ chạy script mỗi giờ sẽ tra cứu tầng (tier) được in ra trong `bands.yaml` và khởi chạy Claude với các tool hoặc lộ trình của tầng đó. Với tầng `propose`, điều này đồng nghĩa một danh sách cho phép (allowlist) gồm `gh pr create` và duy nhất lệnh kích hoạt runbook.

Khách hàng xem trạng thái bồi thường trong một bảng điều khiển trên cổng thông tin, và bảng này lưu cache mỗi câu trả lời trong 60 giây. Giả sử một bản phát hành lúc 13:52 đặt thời gian cache đó về 0.

Lúc này, mọi lượt xem trang đều đi thẳng tới `claims-core`, hệ thống cũ đứng sau endpoint đó. Hệ thống này chỉ cho phép 50 request mỗi giây và bắt đầu từ chối các yêu cầu. Đến 14:00, script in ra:

json

```
{"tier": "3sigma", "rule": "reading above 3 sigma", "reading": 1.9, "mean": 0.2, "sigma": 0.02}
```

Tầng 3σ ánh xạ tới `propose`, giới hạn agent chỉ được dùng hai lộ trình đã liệt kê. Vì một bản phát hành vừa diễn ra vài phút trước khi vượt ngưỡng, agent chạy runbook `rollback-deploy` đã được phê duyệt từ trước. Sau đó, nó ghi lại những gì tìm được thành `intent.md`, theo đúng định dạng mà con người sử dụng ở Giai đoạn 1:

markdown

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

Khi bản sửa lỗi được phát hành, sự cố này để lại một eval như trong bước 7 ở trên. Eval cung cấp cho agent chính yêu cầu đã dẫn đến sự cố và sẽ đánh trượt nếu cache bị mất. Trong đó, `from` là commit mà lượt chạy bắt đầu, còn `may_change` liệt kê các thư mục mà agent được phép chạm vào:

json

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

## Các yếu tố quản trị

Ranh giới giữa các tầng được thực thi từ cấu hình có quản lý phiên bản, với các quyền hạn và thiết lập được quản lý (managed settings) từ chối quyền truy cập trực tiếp vào production. Mọi lượt gọi, phát hiện và quyết định phân loại đều được ghi log kèm dấu thời gian. Chủ sở hữu service phân loại và phê duyệt các phát hiện, các thay đổi tạo ra đều đi qua cổng review PR thông thường, và những runbook mà agent được phép kích hoạt đều đã được phê duyệt trước.

## Cách đo lường

- Chỉ số dẫn dắt (Leading indicator): Thời gian từ lúc vượt dải kiểm soát đến khi có `intent.md` trong hàng đợi phân loại, so với thời gian trước đây từ lúc xảy ra sự cố đến khi có hành động sau hậu kiểm (post-mortem). Log của script phát hiện đã lưu sẵn dấu thời gian vượt ngưỡng và tầng của sự cố.

- Chỉ số trễ (Lagging indicator): Tỷ lệ các phát hiện trở thành bản sửa lỗi được merge (đối chiếu hàng đợi phân loại với lịch sử PR thực tế), và số lần lặp lại các sự cố cùng loại — vốn phải giảm xuống khi các bản sửa lỗi bổ sung thêm test case vào bộ eval.

### Ví dụ

- Khi tỷ lệ test CI thất bại vượt 3σ, agent sẽ cách ly (quarantine) bài test không ổn định (flaky test) hoặc mở một PR hoàn tác (revert PR), và cổng review sẽ quyết định.

- Khi tỷ lệ lỗi 5xx sau deploy vượt 3σ kèm theo một lần triển khai trong cửa sổ thời gian đó, agent sẽ kích hoạt pipeline rollback sẵn có.

- Khi thời gian vòng đời PR (PR cycle time) kích hoạt quy tắc phát hiện trôi chậm, agent sẽ viết một báo cáo gửi cho ban lãnh đạo kỹ thuật, cho thấy harness này hoạt động hiệu quả cho cả các chỉ số quy trình lẫn chỉ số production.

## Claude trực sự cố với Claude Tag

Sự cố cũng có thể đến từ các phương thức khác như ứng dụng giao tiếp nội bộ, ví dụ Slack hoặc Microsoft Teams. Sự cố có thể là một tin nhắn Slack lúc 10 giờ tối yêu cầu sửa gấp trên kênh xử lý sự cố và giờ đây có thể được hành động ngay lập tức. [Claude Tag](https://www.anthropic.com/news/introducing-claude-tag) (hiện đang ở giai đoạn public beta trên Slack) biến Claude thành một thành viên trong các kênh đó dưới danh tính riêng của mình

---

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
