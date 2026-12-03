# 4.3 — Skill với vai trò tri thức tổ chức

- **Khóa học:** Cẩm nang SDLC AI-native · **Chương 4:** Giai đoạn 3: Xây dựng
- **Link bài học gốc:** https://academy.claude.com/courses/ai-native-sdlc-playbook/skills-as-institutional-knowledge
- **Bản tiếng Anh gốc:** [`03-skills-as-institutional-knowledge.en.md`](./03-skills-as-institutional-knowledge.en.md)

---

Skill là cách một tổ chức đưa tri thức tổ chức vào vận hành thực tế. Các hướng dẫn được viết tường minh, quản lý phiên bản, áp dụng rộng rãi và cập nhật tập trung khi chính sách thay đổi. Nguyên tắc chung là: hãy viết skill cho những tri thức tổ chức cần được áp dụng nhất quán; đừng viết skill [cho các thành phần vốn thuộc về](https://claude.com/blog/steering-claude-code-skills-hooks-rules-subagents-and-more) `CLAUDE.md` hoặc một prompt.

## Bắt đầu

- Điều kiện tiên quyết: Không bắt buộc. Việc có sẵn `CLAUDE.md` sẽ hữu ích vì nó lưu giữ kiến thức làm việc của agent ngay trong repository, nhưng skill không phụ thuộc vào tệp này.

- Hạ tầng: Một chính sách có người chịu trách nhiệm cụ thể và một nguồn chân lý (source of truth) được văn bản hóa.

## Cách triển khai

- Chọn một mảng tri thức hiện đang được thực thi thiếu nhất quán. Đó có thể là một tiêu chuẩn bảo mật, quy ước thiết kế API hoặc quy tắc thương hiệu.

- Viết nội dung đó thành một skill — tức là một thư mục chứa tệp `SKILL.md`, trong đó phần frontmatter quy định thời điểm kích hoạt và phần thân mô tả các bước cần thực hiện. Một kỹ sư sẽ viết skill này dựa trên nguồn tài liệu chuẩn của người phụ trách chính sách, với sự hỗ trợ của Claude.

- Đặt skill vào trong repository tại đường dẫn `.claude/skills//` để nó đi kèm với mã nguồn, hoặc phân phối trên toàn tổ chức thông qua một plugin.

- Kiểm thử xem skill có được kích hoạt hay không. Hãy yêu cầu Claude thực hiện tác vụ liên quan theo nhiều cách khác nhau và xác nhận rằng skill đều được tải lên mỗi lần.

- Khi chính sách thay đổi, hãy cập nhật skill và xin phê duyệt từ người phụ trách chính sách cho thay đổi đó.

- Các kỹ sư sẽ nhận được phiên bản mới khi pull repository. Đối với plugin, hãy phát hành phiên bản mới và nhờ quản trị viên bật tính năng [tự động cập nhật (auto-update)](https://code.claude.com/docs/en/plugins/host-marketplace#turn-on-auto-update). Tính năng này mặc định bị tắt đối với marketplace do bạn tự lưu trữ.

## Ví dụ minh họa

`.claude/skills/secure-api-review/SKILL.md`:

markdown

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

## Lưu ý về quản trị

Skill là một cơ chế kiểm soát, nhưng chỉ mang tính khuyến nghị. Nó giúp Claude có nhiều khả năng áp dụng chính sách ngay trong lúc viết mã, nhưng không có gì ép buộc một phiên làm việc phải tuân thủ tuyệt đối. Một chính sách bắt buộc luôn phải được đảm bảo cần có cơ chế mang tính tất định (deterministic) đứng sau skill, chẳng hạn như một hook chặn hành động hoặc một bước rà soát kiểm tra lại chính sách ở bước pull request. Skill giúp các vi phạm trở nên hiếm gặp, còn hook khiến chúng gần như không thể xảy ra. Hook bắt lỗi vi phạm ngay tại bước chỉnh sửa, và chính bước kiểm tra tương tự trên pull request sẽ chặn lại mọi thứ lọt vào nhánh theo cách khác. Các lượt gọi skill đều được ghi lại trong log theo dõi phiên (session trace), và người phụ trách chính sách sẽ rà soát các thay đổi của skill giống như rà soát mã nguồn.

## Cách đo lường hiệu quả

- Chỉ số dẫn dắt (leading indicator): Khoảng thời gian từ lúc người phụ trách chính sách phê duyệt thay đổi đến khi bản cập nhật skill được merge, lấy dữ liệu từ pull request trên thư mục skill.

- Chỉ số trễ (lagging indicator): Số lượng phát hiện trong quá trình rà soát pull request có viện dẫn chính sách; con số này cần giảm dần về 0 khi skill đã áp dụng chính sách ngay trong lúc viết mã. Nếu số lượng phát hiện không giảm về 0, thì hoặc là skill chưa được kích hoạt, hoặc nội dung của nó đã bị lệch khỏi chính sách chính thức.

## Hook đóng vai trò rào chắn bảo vệ ở giai đoạn build

Skill là cơ chế kiểm soát mang tính khuyến nghị, trong khi hook là lớp bảo vệ tất định đứng sau nó. Phần lớn hành động của Claude trong quá trình triển khai là chỉnh sửa tệp và chạy lệnh shell, vì vậy giai đoạn build là nơi các hook thường xuyên được kích hoạt nhất.

Các hook trong giai đoạn build có thể:

- Chặn các chỉnh sửa vào đường dẫn được bảo vệ, chẳng hạn như các class được sinh tự động hoặc package đã đóng băng

- Chạy formatter và linter sau khi chỉnh sửa tệp để sai lệch định dạng không bao giờ tích tụ

- Ngăn thông tin xác thực (credentials) lọt vào bản diff

- Hỗ trợ bảo chứng cho bất kỳ skill nào có chính sách bắt buộc tuân thủ không ngoại lệ

Hook sẽ chạy trên mỗi hành động khớp với điều kiện của nó, vì vậy các hook ở giai đoạn build cần chạy nhanh và giới hạn phạm vi ở tệp vừa thay đổi. Những kiểm tra nặng hơn như toàn bộ bộ kiểm thử (test suite) nên được đặt ở bước commit hoặc pull request.

Đây là hook đứng sau quy tắc số 4 của skill `secure-api-review` đã nêu ở phần trên của trang này. Repository này thuộc về một công ty bảo hiểm và các tệp endpoint nằm trong thư mục `claims-api/routes/`. Sau mỗi lần chỉnh sửa một trong các tệp đó, hook sẽ chạy `scripts/check-endpoints.sh` — tức là script nằm ở thư mục gốc của repository mà skill đã chỉ định sẵn. Script đó sẽ báo lỗi nếu một trường được gắn thẻ `pii` trong schema OpenAPI đi vào câu lệnh ghi log hoặc ngoại lệ được ném ra.

Hook được đăng ký trong tệp `.claude/settings.json`. Danh sách `args` rỗng khiến Claude Code chạy trực tiếp script thay vì thông qua một shell:

json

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

Hook này cần có `jq`. Nếu thiếu `jq` hoặc lệnh chạy thất bại, nó sẽ báo cho Claude biết rằng chỉnh sửa vừa rồi chưa được kiểm tra. Hãy lưu script dưới tên `.claude/hooks/api-policy.sh` và cấp quyền thực thi bằng `chmod +x`:

bash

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

Một hook chạy sau khi chỉnh sửa không thể hoàn tác thao tác đó, nên mã thoát (exit code) 2 sẽ đưa thông báo của script hiển thị trực tiếp cho Claude để Claude có thể sửa lại dòng mã. Sau một chỉnh sửa có ghi log tên khách hàng, đây là thông báo mà Claude nhận được từ script:

text

```
secure-api-review rule 4: a pii field reaches a log or an error message.
claims-api/routes/status.py:10: policy_holder_name
```

Hook `Edit|Write` sẽ không kích hoạt khi một lệnh shell ghi đè tệp. Vì lý do đó, chính script này cũng được chạy như một kiểm tra bắt buộc trên mọi pull request:

yaml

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

Một hook yêu cầu con người phê duyệt nên đặt ở các cổng kiểm soát trong Giai đoạn 5: Triển khai (Stage 5: Deploy), vì việc hỏi phê duyệt ngay trong giai đoạn build sẽ đưa con người quay lại thành điểm nghẽn trên đường găng (critical path) của toàn bộ các phiên làm việc đang chạy song song.
