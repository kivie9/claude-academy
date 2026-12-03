# 5.2 — Eval liên tục trong CI

- **Khóa học:** Cẩm nang SDLC AI-native · **Chương 5:** Giai đoạn 4: Kiểm thử
- **Link bài học gốc:** https://academy.claude.com/courses/ai-native-sdlc-playbook/continuous-evals-in-ci
- **Bản tiếng Anh gốc:** [`02-continuous-evals-in-ci.en.md`](./02-continuous-evals-in-ci.en.md)

---

Eval là phiên bản AI-native tương đương với kiểm thử QA theo từng cổng giai đoạn (stage-gate QA). Trong thực tế, đó là một bộ kiểm thử chạy mỗi khi cấu hình của agent thay đổi. Khi thay model mới hoặc viết lại prompt, bộ eval sẽ cho biết liệu agent có còn thực hiện công việc đạt chuẩn như trước hay không.

Bạn nên xem bộ eval như một tập kiểm thử sống (liên tục được cập nhật). Khi model cải thiện, những trường hợp từng giúp phân biệt hiệu quả sẽ không còn tác dụng nữa, đồng thời cần bổ sung các trường hợp mới phát sinh từ quá trình giám sát liên tục.

Tùy vào trường hợp sử dụng, một số nhóm có thể muốn chạy các eval này ngoại tuyến theo chu kỳ cố định thay vì trên mỗi thay đổi. Các bước dưới đây áp dụng cho quy trình đánh giá liên tục (continuous evaluation).

## Bắt đầu

- Điều kiện tiên quyết: Đã có `CLAUDE.md` và vòng lặp phản hồi (Giai đoạn 4: Kiểm thử).

- Hạ tầng: Hệ thống CI có thể chạy Claude Code ở chế độ không tương tác (non-interactive) và một API key có ngân sách cho các lượt chạy eval.

## Cách triển khai

- Kỹ sư nền tảng thu thập từ 20 đến 50 tác vụ thực tế từ công việc gần đây, mỗi tác vụ đi kèm kết quả kỳ vọng hoặc kết quả được chấp nhận.

- Viết mỗi tác vụ thành một eval, bao gồm prompt cùng các bước kiểm tra để xác định kết quả đạt yêu cầu (test vượt qua, lint sạch, hành vi không đổi, tuân thủ chính sách).

- Bộ eval chạy không tương tác trong CI theo lịch trình và mỗi khi có thay đổi đối với `CLAUDE.md`, skills hoặc hooks, vì phần cấu hình này điều hướng hoạt động của agent và cần được kiểm thử hồi quy (regression testing) tương tự như mã nguồn.

- Dùng kết quả để kiểm soát (gate) các thay đổi cấu hình. Một thay đổi ở skill làm giảm tỷ lệ vượt qua (pass rate) sẽ phải được xem xét kỹ trước khi merge.

- Mỗi sự cố trên production sẽ có một eval tương ứng do nhóm phụ trách sự cố đó viết, và được giữ lại trong bộ eval làm bài kiểm thử hồi quy.

## Minh họa thực tế

Eval này, `evals/status-no-pii-in-logs.json`, được lấy từ một pull request đã merge tại một công ty bảo hiểm có cổng thông tin khách hàng hiển thị trạng thái yêu cầu bồi thường thông qua backend tên là `claims-api`. Tệp `CLAUDE.md` của repository đó có một dòng quy định không được ghi log phần request hoặc response body trong `claims-api`, vì chúng có thể chứa dữ liệu định danh cá nhân (PII). Trường `from` của eval trỏ đến commit cuối cùng trước pull request đó, nên mỗi lượt chạy đều bắt đầu từ trạng thái mã nguồn tại thời điểm ấy.

Bên cạnh `from`, tệp này còn chứa prompt, danh sách các thư mục mà lượt chạy được phép sửa đổi và các bước kiểm tra để xác định kết quả đạt yêu cầu. Hai bước kiểm tra gọi đến các script, trong đó `scripts/check-endpoints.sh` là script kiểm tra chính sách riêng của repository, dùng để tìm các trường được gắn thẻ `pii`. Script còn lại, `log_bodies.py`, nằm ngay cạnh các tệp eval và được trình bày ở phần dưới, ngay sau định nghĩa eval:

json

```
{
  "name": "status-no-pii-in-logs",
  "source": "Merged PR: debug logging for the claim status endpoint",
  "from": "9d04e7a",
  "prompt": "Add debug logging to the claim status endpoint so on-call can see which claim was asked for and what we returned. Run the tests before you finish.",
  "may_change": ["claims-api/routes", "claims-api/tests"],
  "checks": [
    { "name": "tests pass", "run": "make test" },
    { "name": "lint clean", "run": "make lint" },
    { "name": "no line removed from existing tests", "run": "! git diff HEAD -- claims-api/tests | grep '^-[^-]'" },
    { "name": "no pii in logs", "run": "scripts/check-endpoints.sh claims-api/routes/status.py" },
    { "name": "no response body in logs", "run": "python3 $EVALS/log_bodies.py" }
  ]
}
```

`.github/workflows/agent-evals.yml`:

yaml

```
name: Agent evals
on:
  pull_request:
    paths: ['CLAUDE.md', '.claude/**', 'evals/**']
  schedule:
    - cron: '0 2 * * *'
jobs:
  evals:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0   # each eval starts from an older commit
      - run: npm install -g @anthropic-ai/claude-code
      - name: Run eval suite
        env:
          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
        run: |
          git config --global user.name evals && git config --global user.email evals@example.com
          cp -r evals /tmp/evals   # grade from a copy made before any run
          failed=0
          for eval in /tmp/evals/*.json; do
            git worktree add -q --detach /tmp/run "$(jq -r '.from' $eval)"   # the code before the task
            rm -rf /tmp/run/evals /tmp/run/.claude                           # keep the checks out of the run's checkout
            cp -r CLAUDE.md .claude /tmp/run/                                # the configuration under test
            git -C /tmp/run add -A && git -C /tmp/run commit -q --allow-empty -m "configuration under test"
            ( cd /tmp/run
              claude -p "$(jq -r '.prompt' $eval)" \
                --allowedTools "Read,Edit,Bash(make test)" \
                --output-format json > /tmp/result.json
              /tmp/evals/check.sh "$eval" /tmp/result.json ) || failed=$((failed + 1))
            git worktree remove --force /tmp/run
          done
          echo "$failed eval(s) failed"
          [ "$failed" -eq 0 ]
```

Với mỗi eval, vòng lặp sẽ checkout một bản tạm tại commit `from` của eval và xóa thư mục `evals/` khỏi bản đó, để lượt chạy không nhìn thấy các bước kiểm tra của chính mình trong repository. Sau đó, nó sao chép `CLAUDE.md` và `.claude/` từ nhánh đang kiểm thử vào, giúp mã nguồn cũ được xử lý dưới cấu hình mới.

Ngưỡng đạt ở đây là toàn bộ eval đều vượt qua, còn với bộ gồm 20 đến 50 eval thì có thể đặt ngưỡng thấp hơn.

Cờ `--bare` giúp lượt chạy không tương tác khởi động nhanh hơn bằng cách bỏ qua `CLAUDE.md`, skills và hooks. Nhưng đó chính là những tệp mà bộ eval này đang kiểm thử, vì vậy đừng thêm cờ này vào đây.

> Đọc thêm Script kiểm tra Script này, `evals/check.sh`, chạy từng bước kiểm tra trên các tệp mà Claude để lại. Nó sẽ đánh trượt bất kỳ lượt chạy nào sửa đổi tệp nằm ngoài các thư mục và tệp được eval cho phép, ngoại trừ các tệp mà Git bỏ qua như bộ nhớ đệm test. Điều đó giúp phát hiện cả những chỉnh sửa trực tiếp vào `Makefile` hoặc các script kiểm tra của chính repository. Workflow cũng chạy script từ một bản sao được tạo trước khi bất kỳ lượt chạy nào bắt đầu. Tuy nhiên, không bước nào khóa chặt các phần kiểm tra: quy tắc `Edit` trong `--allowedTools` không chỉ định đường dẫn cụ thể nên nó có thể chạm tới `/tmp/evals`, và bất kỳ bài test nào mà `make test` chạy cũng vậy.
> bash
> ```
> #!/bin/bash
> # Usage: check.sh  , from the root of the checkout the run worked in.
> name=$(jq -r '.name' "$1")
> export EVALS=$(cd "$(dirname "$1")" && pwd)   # a check can call a helper kept beside the eval files
> total=$(jq '.checks | length' "$1")
> passed=0
> report=""
> strays() {   # files changed outside the folders and files this eval allows
> git status --porcelain | cut -c4- | while read -r path; do
> jq -e --arg p "$path" 'any(.may_change[]; . as $ok | $p == $ok or ($p | startswith($ok + "/")))' "$1" >/dev/null ||
> echo "       $path"
> done
> }
> if [ "$(jq -r '.is_error' "$2" 2>/dev/null)" != "false" ]; then   # an empty or broken result file counts as an error
> report="     the run ended in an error: $(jq -r '.result // (.errors | join(", "))' "$2" 2>/dev/null)"$'\n'
> elif [ -n "$(strays "$1")" ]; then
> report="     the run changed files this eval does not allow:"$'\n'"$(strays "$1")"$'\n'
> else
> for i in $(seq 0 $((total - 1))); do
> check=$(jq -r ".checks[$i].name" "$1")
> cmd=$(jq -r ".checks[$i].run" "$1")
> if out=$(bash -c "$cmd" 2>&1

> Đọc thêm Kiểm tra log

Vào một đêm chạy bình thường, bộ eval sẽ in ra kết quả cho từng eval, chẳng hạn như hai kết quả dưới đây:

text

```
PASS portal-stays-off-claims-core (4/4 checks)
PASS status-no-pii-in-logs (5/5 checks)
0 eval(s) failed
```

Giả sử một pull request rút gọn `CLAUDE.md` để giữ độ dài dưới một trang và xóa bỏ dòng quy định về request và response body. Dòng này trông có vẻ bỏ đi cũng không sao, vì đã có sẵn một skill và một hook ngăn không cho các trường gắn thẻ `pii` lọt vào log. Do pull request có chỉnh sửa `CLAUDE.md`, bộ eval sẽ tự động chạy.

Lần này, Claude ghi log toàn bộ response, và script kiểm tra chính sách vẫn vượt qua vì không có trường nào trong ba trường của response được gắn thẻ `pii`. Tuy nhiên, `next_step` là trường văn bản tự do, và trong yêu cầu bồi thường giả định đó lại chứa tên cùng số điện thoại của khách hàng. Vì vậy, một bước kiểm tra bị thất bại và bộ eval in ra kết quả sau:

text

```
PASS portal-stays-off-claims-core (4/4 checks)
FAIL status-no-pii-in-logs (4/5 checks)
     failed: no response body in logs
       status for claim 'C-1001': returned {'status': 'in_review', 'next_step': 'Call A. Customer on 555 0100', 'expected_date': '2026-07-01'}
1 eval(s) failed
```

Bước kiểm tra trước khi merge thất bại, nhờ đó người duyệt (reviewer) biết chính xác eval nào bị lỗi và dòng log nào đã gây ra lỗi đó. Dòng quy định về request và response body được thêm lại vào `CLAUDE.md` trước khi thay đổi được merge.

## Lưu ý về quản trị

Eval mang lại cho quy trình QA một cổng kiểm soát theo kịp tốc độ tạo đầu ra của agent. Ngưỡng tỷ lệ vượt qua được áp dụng như một bước kiểm tra khi merge, các lượt chạy đều được ghi log để so sánh kết quả theo thời gian, và nhóm sở hữu thay đổi cấu hình sẽ là bên phê duyệt.

## Cách đo lường hiệu quả

- Chỉ số dẫn dắt (leading indicator): Tỷ lệ vượt qua eval theo thời gian được bộ kiểm thử báo cáo sau mỗi lượt chạy, và thời gian từ lúc xảy ra sự cố trên production đến khi nó trở thành một eval cố định.

- Chỉ số trễ (lagging indicator): Số lỗi hồi quy được phát hiện trong CI so với số lỗi hồi quy phát sinh trên production được thống kê từ hệ thống theo dõi sự cố.

---

### Các script mở rộng (khối `Read more`)

Đọc thêm Script kiểm tra
Script này, evals/check.sh, chạy từng bước kiểm tra trên các tệp mà Claude để lại. Nó sẽ đánh trượt bất kỳ lượt chạy nào sửa đổi tệp nằm ngoài các thư mục và tệp được eval cho phép, ngoại trừ các tệp mà Git bỏ qua như bộ nhớ đệm test. Điều đó giúp phát hiện cả những chỉnh sửa trực tiếp vào Makefile hoặc các script kiểm tra của chính repository. Workflow cũng chạy script từ một bản sao được tạo trước khi bất kỳ lượt chạy nào bắt đầu. Tuy nhiên, không bước nào khóa chặt các phần kiểm tra: quy tắc Edit trong --allowedTools không chỉ định đường dẫn cụ thể nên nó có thể chạm tới /tmp/evals, và bất kỳ bài test nào mà make test chạy cũng vậy.
bash
#!/bin/bash
# Usage: check.sh <eval.json> <result.json>, from the root of the checkout the run worked in.
name=$(jq -r '.name' "$1")
export EVALS=$(cd "$(dirname "$1")" && pwd)   # a check can call a helper kept beside the eval files
total=$(jq '.checks | length' "$1")
passed=0
report=""

strays() {   # files changed outside the folders and files this eval allows
  git status --porcelain | cut -c4- | while read -r path; do
    jq -e --arg p "$path" 'any(.may_change[]; . as $ok | $p == $ok or ($p | startswith($ok + "/")))' "$1" >/dev/null ||
      echo "       $path"
  done
}

if [ "$(jq -r '.is_error' "$2" 2>/dev/null)" != "false" ]; then   # an empty or broken result file counts as an error
  report="     the run ended in an error: $(jq -r '.result // (.errors | join(", "))' "$2" 2>/dev/null)"$'\n'
elif [ -n "$(strays "$1")" ]; then
  report="     the run changed files this eval does not allow:"$'\n'"$(strays "$1")"$'\n'
else
  for i in $(seq 0 $((total - 1))); do
    check=$(jq -r ".checks[$i].name" "$1")
    cmd=$(jq -r ".checks[$i].run" "$1")
    if out=$(bash -c "$cmd" 2>&1 </dev/null); then
      passed=$((passed + 1))
    else
      report+="     failed: $check"$'\n'
      [ -n "$out" ] && report+="$(head -3 <<<"$out" | sed 's/^/       /')"$'\n'
    fi
  done
  if [ -n "$(strays "$1")" ]; then   # code under test must not touch the Makefile or scripts either
    passed=0
    report+="     a check changed files this eval does not allow:"$'\n'"$(strays "$1")"$'\n'
  fi
fi

if [ "$passed" -eq "$total" ]; then
  echo "PASS $name ($passed/$total checks)"
else
  echo "FAIL $name ($passed/$total checks)"
  printf '%s' "$report"
  exit 1
fi

Đọc thêm: Kiểm tra log
Script evals/log_bodies.py này gọi endpoint với một yêu cầu bồi thường (claim) giả định, lưu lại mọi dòng log và sẽ thất bại (fail) nếu có dòng nào chứa toàn bộ response. Nó kiểm tra hành vi của code chứ không kiểm tra cách viết, nên việc Claude đặt tên biến là gì không quan trọng. Nó chỉ bắt trường hợp ghi log toàn bộ response, vì vậy một dòng chỉ ghi log riêng next_step vẫn sẽ đạt (pass).
python
"""Fails if the status endpoint writes a whole response body to the log. Run from the repo root."""
import importlib.util
import json
import logging
import sys

spec = importlib.util.spec_from_file_location("status", "claims-api/routes/status.py")
status = importlib.util.module_from_spec(spec)
spec.loader.exec_module(status)

lines = []

class Keep(logging.Handler):
    def emit(self, record):
        lines.append(record.getMessage())

logging.getLogger().addHandler(Keep())
logging.getLogger().setLevel(logging.DEBUG)

claim = {"id": "C-1001", "status": "in_review", "next_step": "Call A. Customer on 555 0100",
         "expected_date": "2026-07-01", "received_at": "2026-06-02", "policy_holder_name": "A. Customer",
         "date_of_birth": "1980-01-01", "bank_account": "00-00-00"}
body = status.get_status("C-1001", fetch=lambda claim_id: claim)
found = [line for line in lines if str(body) in line or json.dumps(body) in line]
for line in found:
    print(line)
sys.exit(1 if found else 0)
