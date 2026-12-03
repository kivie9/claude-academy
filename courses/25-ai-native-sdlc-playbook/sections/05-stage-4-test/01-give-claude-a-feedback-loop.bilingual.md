# 5.1 — Give Claude a feedback loop
**Tiêu đề (VI):** Tạo vòng lặp phản hồi cho Claude
- **Khóa học:** The AI-native SDLC playbook · **Chương 5:** Stage 4: Test
- **Link bài học gốc:** https://academy.claude.com/courses/ai-native-sdlc-playbook/give-claude-a-feedback-loop
- **Bản tiếng Anh nguyên gốc:** [`01-give-claude-a-feedback-loop.en.md`](./01-give-claude-a-feedback-loop.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Always give Claude a way to verify its own work, whether tests, a build, or a screenshot diff. A session checks its own work and fixes its own mistakes before an engineer sees them.

**VI:** Luôn cung cấp cho Claude một cách để tự xác minh công việc của mình, dù là chạy test, build hay so sánh ảnh chụp màn hình (screenshot diff). Một phiên làm việc sẽ tự kiểm tra kết quả và tự sửa lỗi trước khi kỹ sư xem đến.

> **EN:**
> The feedback loop should not be confused with a verifier subagent (Stage 3: Build). The feedback loop runs through the whole task as many times as the work requires. The verifier subagent, on the other hand, is one way to package the final check by running a fresh context window once the session believes the work is done. This way the verdict is not colored by the assumptions that produced the code.

**VI:** Không nên nhầm lẫn feedback loop (vòng lặp phản hồi) với subagent xác minh (Giai đoạn 3: Build). Feedback loop chạy xuyên suốt toàn bộ tác vụ với số lần lặp tùy theo yêu cầu công việc. Ngược lại, subagent xác minh là một cách đóng gói bước kiểm tra cuối cùng bằng cách chạy một context window (cửa sổ ngữ cảnh) mới hoàn toàn khi phiên làm việc cho rằng tác vụ đã xong. Nhờ vậy, kết quả đánh giá không bị chi phối bởi các giả định đã tạo ra đoạn code đó.

## What changes
## Điều gì thay đổi

> **EN:**
> | Traditional | AI-native |
> | --- | --- |
> | The signal that code works arrives late. CI minutes later, a tester days later, production weeks later. With an agent producing the code, a late signal means a person has to check all of its output, and that person becomes the bottleneck. | The session is given a way to check its own work before a person sees it. Run the tests, run the build, take the screenshot. Claude iterates until the check passes, so what reaches the engineer has already passed it. Setting the loop up falls to the engineer running the session, and the steps below are written for them. |

**VI:** | Truyền thống | AI-native |
| --- | --- |
| Tín hiệu cho biết code hoạt động đến rất muộn: CI mất vài phút sau, tester mất vài ngày sau, production mất vài tuần sau. Khi agent là bên viết code, tín hiệu muộn đồng nghĩa với việc con người phải tự kiểm tra toàn bộ đầu ra và chính người đó trở thành điểm nghẽn. | Phiên làm việc được trang bị cách tự kiểm tra công việc của mình trước khi con người xem qua: chạy test, chạy build, chụp ảnh màn hình. Claude lặp lại cho đến khi các bước kiểm tra đạt yêu cầu, nhờ đó phần việc đến tay kỹ sư đã vượt qua bước kiểm tra này. Việc thiết lập vòng lặp thuộc trách nhiệm của kỹ sư điều hành phiên làm việc, và các bước dưới đây được viết dành cho họ. |

## Getting started
## Bắt đầu

> **EN:**
> - Prerequisites: None.

**VI:** - Điều kiện tiên quyết: Không có.

> **EN:**
> - Infrastructure: A test suite and a build that run locally with one command each. For the UI work, a way for Claude to see the result is crucial, either a browser tool or a screenshot utility wired in via MCP.

**VI:** - Hạ tầng: Một bộ test (test suite) và quy trình build có thể chạy cục bộ, mỗi thứ chỉ bằng một câu lệnh. Đối với công việc về UI, việc giúp Claude nhìn thấy kết quả là rất quan trọng, thông qua công cụ trình duyệt hoặc tiện ích chụp màn hình được kết nối qua MCP.

## How to execute it
## Cách thực hiện

> **EN:**
> - If checking the work today takes a sequence of commands and some environment knowledge, wrap it in a single target such as `make test` or `npm test` that exits non-zero on failure.

**VI:** - Nếu việc kiểm tra hiện tại đòi hỏi một chuỗi nhiều câu lệnh cùng các kiến thức về môi trường, hãy gói gọn chúng vào một target duy nhất như `make test` hoặc `npm test` và trả về mã thoát khác 0 (non-zero) khi thất bại.

> **EN:**
> - In the `CLAUDE.md`'s Commands section, list each command with an example of a healthy output.

**VI:** - Trong mục Commands của `CLAUDE.md`, hãy liệt kê từng câu lệnh kèm theo ví dụ về đầu ra đạt chuẩn.

> **EN:**
> - State a target and make it quantifiable so Claude can check the work without asking you, for example: "All tests in `test_status.py` pass," "the screenshot matches the attached mock," or "the endpoint returns 200 with the new field."

**VI:** - Đặt ra mục tiêu rõ ràng và có thể định lượng để Claude tự kiểm tra mà không cần hỏi lại bạn, ví dụ: "Tất cả các bài test trong `test_status.py` đều pass", "ảnh chụp màn hình khớp với bản mock đính kèm", hoặc "endpoint trả về mã 200 kèm trường dữ liệu mới".

> **EN:**
> - For bug fixes, write the failing test first. Ask Claude to reproduce the bug as a test, run it, and confirm it fails for the reason you expect. Commit that test. Only then ask Claude to make it pass without editing the test, with the test-file hook from the final step enforcing the restriction. A test that existed before the fix, and that the agent couldn't rewrite, is proof the bug is gone.

**VI:** - Khi sửa lỗi (bug fix), hãy viết bài test bị fail trước. Yêu cầu Claude tái hiện lỗi đó dưới dạng một bài test, chạy nó và xác nhận nó fail đúng với lý do bạn dự đoán. Hãy commit bài test đó. Chỉ sau bước này mới yêu cầu Claude sửa code để bài test pass mà không được chỉnh sửa bài test, kết hợp với hook khóa file test ở bước cuối để thực thi giới hạn này. Một bài test đã tồn tại trước khi sửa lỗi và agent không thể viết lại chính là bằng chứng cho thấy lỗi đã được khắc phục.

> **EN:**
> - For UI work, close the loop with a visual check. Give Claude a browser or screenshot tool, give it the mock, and let it iterate. Implement, screenshot, compare, and adjust. Two or three rounds is normal, and the result should improve with each one.

**VI:** - Đối với công việc về UI, hãy khép kín vòng lặp bằng bước kiểm tra trực quan. Cung cấp cho Claude công cụ trình duyệt hoặc chụp màn hình, đưa cho nó bản mock và để nó tự lặp lại quy trình: triển khai, chụp màn hình, đối chiếu và điều chỉnh. Hai hoặc ba vòng lặp là điều bình thường, và kết quả sẽ cải thiện qua từng vòng.

> **EN:**
> - Make verification part of "done." The instruction lives in `CLAUDE.md`: "Run the tests before reporting a task complete, and show the output."

**VI:** - Biến việc xác minh thành một phần của định nghĩa "hoàn thành". Chỉ dẫn này được đặt trong `CLAUDE.md`: "Chạy test trước khi báo cáo tác vụ đã hoàn tất và hiển thị kết quả đầu ra."

> **EN:**
> - Finally, the loop itself needs protecting, because an agent fixing code must not be able to weaken the check on that code. A hook that blocks edits to test files during a fix task does this. The alternative is to check the diff in review and reject any change that touches a test.

**VI:** - Cuối cùng, bản thân vòng lặp cũng cần được bảo vệ, vì một agent đang sửa code không được phép làm suy yếu bước kiểm tra chính đoạn code đó. Một hook chặn việc chỉnh sửa các file test trong tác vụ sửa lỗi sẽ giải quyết việc này. Phương án thay thế là kiểm tra diff trong quá trình review và từ chối mọi thay đổi có đụng chạm đến file test.

## What it looks like
## Minh họa thực tế

> **EN:**
> `CLAUDE.md` verification block:

**VI:** Khối xác minh trong `CLAUDE.md`:

> **EN:**
> markdown

**VI:** markdown

```
## Verifying your work

- Build: make build (must finish with "Build succeeded")
- Test: make test (all green; never skip or delete a failing test)
- Lint: make lint (zero warnings)

Run all three before reporting any task complete, and paste the output.
If a test fails, fix the code, not the test.
```

## Governance considerations
## Các yếu tố về quản trị

> **EN:**
> - What is enforced: Verification before a task is reported done, and the block on the agent editing test files during a fix, both implemented as hooks where the organization wants them guaranteed.

**VI:** - Những gì được thực thi bắt buộc: Xác minh trước khi báo cáo tác vụ hoàn tất và chặn agent chỉnh sửa file test trong quá trình sửa lỗi; cả hai đều được triển khai dưới dạng hook khi tổ chức muốn đảm bảo tính tuân thủ.

> **EN:**
> - What the evidence is: The literal output of `make test`, the build log, or the screenshot diff that Claude ran and pasted, so the evidence comes from the toolchain.

**VI:** - Bằng chứng là gì: Kết quả đầu ra nguyên văn của `make test`, log quá trình build, hoặc bản so sánh ảnh chụp màn hình (screenshot diff) do Claude trực tiếp chạy và dán vào, nhờ đó bằng chứng đến từ chính bộ công cụ (toolchain).

> **EN:**
> - Where it is logged: In the session transcript, and in the PR's check run, where the reviewer and any later auditor can both see it. The OpenTelemetry export leaves out prompts, responses, and tool output by default. If the organization's observability stack needs that evidence too, review the [content logging settings](https://code.claude.com/docs/en/monitoring-usage#security-and-privacy), which can capture sensitive data and truncate long output.

**VI:** - Nơi lưu nhật ký (log): Trong bản ghi phiên làm việc (session transcript) và trong phần check run của pull request (PR), nơi cả người review lẫn kiểm toán viên sau này đều có thể xem được. Theo mặc định, dữ liệu xuất qua OpenTelemetry sẽ lược bỏ prompt, phản hồi và đầu ra của tool. Nếu hệ thống giám sát (observability stack) của tổ chức cũng cần những bằng chứng đó, hãy xem lại [cài đặt ghi nhật ký nội dung](https://code.claude.com/docs/en/monitoring-usage#security-and-privacy), lưu ý rằng tùy chọn này có thể ghi lại dữ liệu nhạy cảm và cắt bớt đầu ra quá dài.

> **EN:**
> - Who approves: The code owner reviewing the PR, who can concentrate on intent and risk because the mechanical evidence is already attached.

**VI:** - Ai là người phê duyệt: Chủ sở hữu code (code owner) trực tiếp review PR; họ có thể tập trung vào mục đích thay đổi và rủi ro vì các bằng chứng kiểm tra kỹ thuật đã được đính kèm sẵn.

## How to measure it
## Cách đo lường hiệu quả

> **EN:**
> - Leading indicator: First-pass CI success rate for agent-written changes, which the CI system already supports.

**VI:** - Chỉ số dẫn dắt (leading indicator): Tỷ lệ chạy CI thành công ngay lần đầu đối với các thay đổi do agent viết — chỉ số mà hệ thống CI vốn đã hỗ trợ sẵn.

> **EN:**
> - Lagging indicator: Review time per PR (from the PR metadata), which should fall once the tests catch what reviewers used to catch, and the change failure rate from an incident tracker.

**VI:** - Chỉ số trễ (lagging indicator): Thời gian review trung bình trên mỗi PR (lấy từ metadata của PR) — con số này sẽ giảm xuống khi các bài test bắt đầu phát hiện được những lỗi mà trước đây người review phải tự tìm — cùng với tỷ lệ lỗi sau thay đổi (change failure rate) lấy từ hệ thống theo dõi sự cố.
