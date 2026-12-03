# 4.3 — Skills as institutional knowledge
**Tiêu đề (VI):** Skill với vai trò tri thức tổ chức
- **Khóa học:** The AI-native SDLC playbook · **Chương 4:** Stage 3: Build
- **Link bài học gốc:** https://academy.claude.com/courses/ai-native-sdlc-playbook/skills-as-institutional-knowledge
- **Bản tiếng Anh nguyên gốc:** [`03-skills-as-institutional-knowledge.en.md`](./03-skills-as-institutional-knowledge.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Skills are how an organization makes its institutional knowledge operational. The instructions are explicit, version controlled, applied broadly, and updated centrally when policy changes. The rule of thumb: write a skill for institutional knowledge that must be applied consistently; don't write a skill [for components that belong](https://claude.com/blog/steering-claude-code-skills-hooks-rules-subagents-and-more) in `CLAUDE.md` or a prompt.

**VI:** Skill là cách một tổ chức đưa tri thức tổ chức vào vận hành thực tế. Các hướng dẫn được viết tường minh, quản lý phiên bản, áp dụng rộng rãi và cập nhật tập trung khi chính sách thay đổi. Nguyên tắc chung là: hãy viết skill cho những tri thức tổ chức cần được áp dụng nhất quán; đừng viết skill [cho các thành phần vốn thuộc về](https://claude.com/blog/steering-claude-code-skills-hooks-rules-subagents-and-more) `CLAUDE.md` hoặc một prompt.

## Getting started
## Bắt đầu

> **EN:**
> - Prerequisites: None required. Having a `CLAUDE.md` helps, because it keeps the agent's working knowledge in the repo, but a skill does not depend on it.

**VI:** - Điều kiện tiên quyết: Không bắt buộc. Việc có sẵn `CLAUDE.md` sẽ hữu ích vì nó lưu giữ kiến thức làm việc của agent ngay trong repository, nhưng skill không phụ thuộc vào tệp này.

> **EN:**
> - Infrastructure: One policy with a named owner and a written source of truth.

**VI:** - Hạ tầng: Một chính sách có người chịu trách nhiệm cụ thể và một nguồn chân lý (source of truth) được văn bản hóa.

## How to execute it
## Cách triển khai

> **EN:**
> - Pick one piece of knowledge that is enforced inconsistently today. This could be a security standard, an API design convention, or a brand rule.

**VI:** - Chọn một mảng tri thức hiện đang được thực thi thiếu nhất quán. Đó có thể là một tiêu chuẩn bảo mật, quy ước thiết kế API hoặc quy tắc thương hiệu.

> **EN:**
> - Write it as a skill, a folder containing a `SKILL.md` whose frontmatter says when it triggers and whose body says what to do. An engineer writes it from the policy owner's source of truth, using Claude to help.

**VI:** - Viết nội dung đó thành một skill — tức là một thư mục chứa tệp `SKILL.md`, trong đó phần frontmatter quy định thời điểm kích hoạt và phần thân mô tả các bước cần thực hiện. Một kỹ sư sẽ viết skill này dựa trên nguồn tài liệu chuẩn của người phụ trách chính sách, với sự hỗ trợ của Claude.

> **EN:**
> - Put the skill in the repo at `.claude/skills//` so it ships with the code, or distribute it organization-wide through a plugin.

**VI:** - Đặt skill vào trong repository tại đường dẫn `.claude/skills//` để nó đi kèm với mã nguồn, hoặc phân phối trên toàn tổ chức thông qua một plugin.

> **EN:**
> - Test that the skill triggers. Ask Claude to do the relevant task in different ways and confirm the skill loads each time.

**VI:** - Kiểm thử xem skill có được kích hoạt hay không. Hãy yêu cầu Claude thực hiện tác vụ liên quan theo nhiều cách khác nhau và xác nhận rằng skill đều được tải lên mỗi lần.

> **EN:**
> - When the policy changes, change the skill and have the policy owner sign off on the change.

**VI:** - Khi chính sách thay đổi, hãy cập nhật skill và xin phê duyệt từ người phụ trách chính sách cho thay đổi đó.

> **EN:**
> - Engineers get the new version when they pull the repo. For a plugin, release a new version and have an admin turn on [auto-update](https://code.claude.com/docs/en/plugins/host-marketplace#turn-on-auto-update). It is off by default for a marketplace you host.

**VI:** - Các kỹ sư sẽ nhận được phiên bản mới khi pull repository. Đối với plugin, hãy phát hành phiên bản mới và nhờ quản trị viên bật tính năng [tự động cập nhật (auto-update)](https://code.claude.com/docs/en/plugins/host-marketplace#turn-on-auto-update). Tính năng này mặc định bị tắt đối với marketplace do bạn tự lưu trữ.

## What it looks like
## Ví dụ minh họa

> **EN:**
> `.claude/skills/secure-api-review/SKILL.md`:

**VI:** `.claude/skills/secure-api-review/SKILL.md`:

> **EN:**
> markdown

**VI:** markdown

```
---
name: secure-api-review
description: Apply the API security standard. Use whenever creating or
  modifying an external-facing endpoint, reviewing API code, or
  generating an OpenAPI spec.
---
# Secure API review
When you create or change an API endpoint:
1. Authentication: every endpoint requires the gateway JWT;
   no anonymous routes outside /health.
2. Input validation: validate request bodies against the OpenAPI
   schema and reject unknown fields.
3. Audit: every state-changing endpoint emits an audit event with
   actor, action, entity and timestamp.
4. Data classification: fields tagged pii in the schema must never
   appear in logs or error messages.
Run scripts/check-endpoints.sh and include its output in your summary.
```

## Governance considerations
## Lưu ý về quản trị

> **EN:**
> A skill is a control, though an advisory one. It makes Claude likely to apply the policy while the code is written, and nothing forces a session to comply with it. A policy that must always hold needs something deterministic behind the skill, such as a hook that blocks the action or a review pass that re-checks the policy at the PR. The skill makes violations rare and the hook makes them close to impossible. The hook catches a violation at the edit, and the same check on the pull request catches anything that reached the branch another way. Skill invocations are logged in session traces, and the policy owner reviews skill changes like code.

**VI:** Skill là một cơ chế kiểm soát, nhưng chỉ mang tính khuyến nghị. Nó giúp Claude có nhiều khả năng áp dụng chính sách ngay trong lúc viết mã, nhưng không có gì ép buộc một phiên làm việc phải tuân thủ tuyệt đối. Một chính sách bắt buộc luôn phải được đảm bảo cần có cơ chế mang tính tất định (deterministic) đứng sau skill, chẳng hạn như một hook chặn hành động hoặc một bước rà soát kiểm tra lại chính sách ở bước pull request. Skill giúp các vi phạm trở nên hiếm gặp, còn hook khiến chúng gần như không thể xảy ra. Hook bắt lỗi vi phạm ngay tại bước chỉnh sửa, và chính bước kiểm tra tương tự trên pull request sẽ chặn lại mọi thứ lọt vào nhánh theo cách khác. Các lượt gọi skill đều được ghi lại trong log theo dõi phiên (session trace), và người phụ trách chính sách sẽ rà soát các thay đổi của skill giống như rà soát mã nguồn.

## How to measure it
## Cách đo lường hiệu quả

> **EN:**
> - Leading indicator: Time from the policy owner approving a policy change to the updated skill merging, taken from the PR on the skill folder.

**VI:** - Chỉ số dẫn dắt (leading indicator): Khoảng thời gian từ lúc người phụ trách chính sách phê duyệt thay đổi đến khi bản cập nhật skill được merge, lấy dữ liệu từ pull request trên thư mục skill.

> **EN:**
> - Lagging indicator: PR review findings that cite the policy, which should fall toward zero once the skill is applying the policy while the code is written. Where the findings don't fall toward zero, either the skill isn't triggering or its text has drifted from the official policy.

**VI:** - Chỉ số trễ (lagging indicator): Số lượng phát hiện trong quá trình rà soát pull request có viện dẫn chính sách; con số này cần giảm dần về 0 khi skill đã áp dụng chính sách ngay trong lúc viết mã. Nếu số lượng phát hiện không giảm về 0, thì hoặc là skill chưa được kích hoạt, hoặc nội dung của nó đã bị lệch khỏi chính sách chính thức.

## Hooks as build-time guardrails
## Hook đóng vai trò rào chắn bảo vệ ở giai đoạn build

> **EN:**
> A skill is an advisory control, while a hook is the deterministic layer behind it. Most of Claude's actions are file edits and shell commands during implementation, so the build phase is where hooks can end up firing most often.

**VI:** Skill là cơ chế kiểm soát mang tính khuyến nghị, trong khi hook là lớp bảo vệ tất định đứng sau nó. Phần lớn hành động của Claude trong quá trình triển khai là chỉnh sửa tệp và chạy lệnh shell, vì vậy giai đoạn build là nơi các hook thường xuyên được kích hoạt nhất.

> **EN:**
> Build-phase hooks can:

**VI:** Các hook trong giai đoạn build có thể:

> **EN:**
> - Block edits to protected paths such as generated classes or a frozen package

**VI:** - Chặn các chỉnh sửa vào đường dẫn được bảo vệ, chẳng hạn như các class được sinh tự động hoặc package đã đóng băng

> **EN:**
> - Run the formatter and linter after file edits so drift never accumulates

**VI:** - Chạy formatter và linter sau khi chỉnh sửa tệp để sai lệch định dạng không bao giờ tích tụ

> **EN:**
> - Keep credentials out of the diff

**VI:** - Ngăn thông tin xác thực (credentials) lọt vào bản diff

> **EN:**
> - Back any skill whose policy has to hold without exception

**VI:** - Hỗ trợ bảo chứng cho bất kỳ skill nào có chính sách bắt buộc tuân thủ không ngoại lệ

> **EN:**
> A hook runs on each action that matches it, so build-phase hooks should be fast and scoped to the file that changed. Heavier checks such as the full test suite belong at the commit or the PR.

**VI:** Hook sẽ chạy trên mỗi hành động khớp với điều kiện của nó, vì vậy các hook ở giai đoạn build cần chạy nhanh và giới hạn phạm vi ở tệp vừa thay đổi. Những kiểm tra nặng hơn như toàn bộ bộ kiểm thử (test suite) nên được đặt ở bước commit hoặc pull request.

> **EN:**
> This is the hook behind rule 4 of the `secure-api-review` skill shown earlier on this page. The repo is an insurer's, and its endpoint files live in `claims-api/routes/`. After each edit to one of those files, the hook runs `scripts/check-endpoints.sh`, the script at the repo root that the skill already names. That script fails when a field tagged `pii` in the OpenAPI schema reaches a log call or a raised error.

**VI:** Đây là hook đứng sau quy tắc số 4 của skill `secure-api-review` đã nêu ở phần trên của trang này. Repository này thuộc về một công ty bảo hiểm và các tệp endpoint nằm trong thư mục `claims-api/routes/`. Sau mỗi lần chỉnh sửa một trong các tệp đó, hook sẽ chạy `scripts/check-endpoints.sh` — tức là script nằm ở thư mục gốc của repository mà skill đã chỉ định sẵn. Script đó sẽ báo lỗi nếu một trường được gắn thẻ `pii` trong schema OpenAPI đi vào câu lệnh ghi log hoặc ngoại lệ được ném ra.

> **EN:**
> The hook is registered in `.claude/settings.json`. The empty `args` list makes Claude Code run the script directly instead of through a shell:

**VI:** Hook được đăng ký trong tệp `.claude/settings.json`. Danh sách `args` rỗng khiến Claude Code chạy trực tiếp script thay vì thông qua một shell:

> **EN:**
> json

**VI:** json

```
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          { "type": "command",
            "command": "${CLAUDE_PROJECT_DIR}/.claude/hooks/api-policy.sh",
            "args": [] }
        ]
      }
    ]
  }
}
```

> **EN:**
> The hook needs `jq`. If `jq` is missing or fails, it tells Claude that the edit was not checked. Save the script as `.claude/hooks/api-policy.sh` and make it executable with `chmod +x`:

**VI:** Hook này cần có `jq`. Nếu thiếu `jq` hoặc lệnh chạy thất bại, nó sẽ báo cho Claude biết rằng chỉnh sửa vừa rồi chưa được kiểm tra. Hãy lưu script dưới tên `.claude/hooks/api-policy.sh` và cấp quyền thực thi bằng `chmod +x`:

> **EN:**
> bash

**VI:** bash

```
#!/bin/bash
# Backs rule 4 of the secure-api-review skill with the same script the skill runs.
file=$(jq -er '.tool_input.file_path') || {
  echo "API policy hook: jq is missing or failed, so this edit was not checked." >&2
  exit 2
}
case "$file" in
  */claims-api/routes/*.py) ;;                   # an endpoint, in the repo or a worktree
  *) exit 0 ;;                                   # not an endpoint
esac
cd "${file%/claims-api/routes/*}" || exit 2      # the checkout that holds the file
if ! found=$("$CLAUDE_PROJECT_DIR"/scripts/check-endpoints.sh "${file#"$PWD"/}"); then
  echo "secure-api-review rule 4: a pii field reaches a log or an error message." >&2
  echo "$found" >&2
  exit 2
fi
```

> **EN:**
> A hook that runs after an edit cannot undo it, so exit code 2 puts the script's message in front of Claude, which can then fix the line. After an edit that logs a customer's name, this is the message Claude sees from the script:

**VI:** Một hook chạy sau khi chỉnh sửa không thể hoàn tác thao tác đó, nên mã thoát (exit code) 2 sẽ đưa thông báo của script hiển thị trực tiếp cho Claude để Claude có thể sửa lại dòng mã. Sau một chỉnh sửa có ghi log tên khách hàng, đây là thông báo mà Claude nhận được từ script:

> **EN:**
> text

**VI:** text

```
secure-api-review rule 4: a pii field reaches a log or an error message.
claims-api/routes/status.py:10: policy_holder_name
```

> **EN:**
> An `Edit|Write` hook does not fire when a shell command rewrites the file. For that reason, the same script also runs as a required check on every pull request:

**VI:** Hook `Edit|Write` sẽ không kích hoạt khi một lệnh shell ghi đè tệp. Vì lý do đó, chính script này cũng được chạy như một kiểm tra bắt buộc trên mọi pull request:

> **EN:**
> yaml

**VI:** yaml

```
name: API policy
on: pull_request
jobs:
  check-endpoints:          # a required check in branch protection
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: scripts/check-endpoints.sh claims-api/routes/*.py
```

> **EN:**
> A hook that asks a human for approval belongs with the gates in Stage 5: Deploy, because an approval prompt during the build puts a person back on the critical path of all the sessions running in parallel.

**VI:** Một hook yêu cầu con người phê duyệt nên đặt ở các cổng kiểm soát trong Giai đoạn 5: Triển khai (Stage 5: Deploy), vì việc hỏi phê duyệt ngay trong giai đoạn build sẽ đưa con người quay lại thành điểm nghẽn trên đường găng (critical path) của toàn bộ các phiên làm việc đang chạy song song.
