# 4.4 — Session song song và subagent

- **Khóa học:** Cẩm nang SDLC AI-native · **Chương 4:** Giai đoạn 3: Xây dựng
- **Link bài học gốc:** https://academy.claude.com/courses/ai-native-sdlc-playbook/parallel-sessions-and-subagents
- **Bản tiếng Anh gốc:** [`04-parallel-sessions-and-subagents.en.md`](./04-parallel-sessions-and-subagents.en.md)

---

Một kỹ sư có thể điều phối nhiều luồng công việc cùng một lúc.

Một session song song là một instance Claude Code đầy đủ khác, xử lý một tác vụ riêng biệt trong Git worktree của chính nó. Mỗi session có hội thoại và context window (cửa sổ ngữ cảnh) riêng. Claude có thể [nhắn tin cho một session khác](https://code.claude.com/docs/en/cross-session-messaging), ví dụ khi một thay đổi ảnh hưởng đến công việc của session đó. Tin nhắn chỉ mang nội dung văn bản do Claude viết, không kèm theo lịch sử hội thoại hay file.

Một [subagent](https://code.claude.com/docs/en/sub-agents) chạy bên trong một session duy nhất như một trợ lý giới hạn phạm vi với context window và giới hạn công cụ riêng, phù hợp với những công việc lặp lại ở nhiều tác vụ, chẳng hạn như kiểm chứng ứng dụng chạy đúng như mong đợi.

Các session song song giúp tăng số lượng tác vụ mà một kỹ sư có thể triển khai đồng thời, trong khi subagent giữ cho từng session tập trung vào đúng tác vụ của nó. Công việc của kỹ sư là điều hướng và review toàn bộ chúng.

## Điều gì thay đổi

| Truyền thống | AI-native |
| --- | --- |
| Một kỹ sư làm từng tác vụ một và dành phần lớn thời gian trong ngày/tuần cho việc build, test và review. Có thể chuyển đổi qua lại giữa các tác vụ trong lúc chờ đợi, nhưng việc chuyển ngữ cảnh (context switch) gây mệt mỏi đến mức ít ai lựa chọn. | Một kỹ sư chạy nhiều session Claude cùng lúc, mỗi session nằm trong worktree riêng và xử lý một tác vụ riêng. Những công việc lặp lại trở thành các subagent với ngữ cảnh và giới hạn công cụ riêng. Vai trò của kỹ sư chuyển sang điều phối và dần tiến tới xây dựng cũng như giám sát các vòng lặp. |

## Bắt đầu triển khai

- Điều kiện tiên quyết: File `CLAUDE.md`, vì mọi session đều đọc file này. Vòng lặp phản hồi (Giai đoạn 4: Kiểm thử) cũng hỗ trợ ở bước này, vì kỹ sư cần ít giám sát hơn khi một session có thể tự kiểm chứng công việc của mình.

- Hạ tầng: Một Git repository vì cơ chế cô lập dựa trên worktree, cùng với các thiết lập quyền hạn được tinh chỉnh sao cho các session không phải chờ xác nhận cho những câu lệnh mà tổ chức coi là an toàn.

## Cách thực hiện

- Kỹ sư chia công việc thành các tác vụ tác động đến những file khác nhau, dựa vào bản kế hoạch từ phương thức Plan mode (Giai đoạn 3: Xây dựng) để xác định các phần việc độc lập. Những tác vụ dùng chung file sẽ chạy tuần tự trong cùng một session.

- Mỗi tác vụ song song có một worktree riêng, ví dụ `claude --worktree feature-auth` ở một terminal và `claude --worktree fix-rate-limit` ở một terminal khác. Worktree là một bản checkout tách biệt trên nhánh riêng, giúp ngăn các session xung đột file với nhau.

- Hai hoặc ba session là điểm khởi đầu hợp lý. Giới hạn thực tế nằm ở số luồng công việc mà một người có thể review kỹ lưỡng, vì vậy chỉ nên mở thêm session khi việc review vẫn theo kịp.

- Biến các công việc lặp đi lặp lại thành subagent, được định nghĩa trong các file Markdown tại `.claude/agents/`, mỗi file gồm tên, mô tả thời điểm sử dụng và các công cụ mà nó được phép chạm tới. Ví dụ như một code simplifier giúp loại bỏ sự phức tạp không cần thiết sau khi agent chính hoàn tất, một verifier chạy ứng dụng và kiểm tra hành vi, hay một researcher khám phá codebase và báo cáo lại mà không làm tràn ngữ cảnh chính. Hãy commit các định nghĩa này vào Git để cả nhóm cùng sử dụng chung.

## Minh họa thực tế

`.claude/agents/verifier.md`:

markdown

```
---

name: verifier
description: Runs the app and checks the change works before the session reports done
tools: Bash, Read

---
Start the app with make run. Exercise the changed behavior and the two
nearest neighboring flows. Report what you ran, what you saw, and any
behavior that does not match plan.md. Do not fix anything; report only.
```

## Lưu ý về quản trị

Nhiều session hơn đồng nghĩa với nhiều đầu ra hơn, vì vậy các cơ chế kiểm soát phải xuất phát từ cấu hình trong repository. Các hook và thiết lập quyền hạn tại đó áp dụng cho mọi session, đồng thời mọi thao tác của từng session đều được ghi log và gắn với kỹ sư đã chạy nó.

## Cách đo lường

- Chỉ số dẫn dắt (leading indicator): Số session chạy đồng thời trên mỗi kỹ sư trong khi chất lượng review vẫn được duy trì, thống kê từ dữ liệu xuất OpenTelemetry, và tỷ trọng thời gian trong ngày dành cho việc điều hướng thay vì chờ đợi.

- Chỉ số kết quả (lagging indicator): Số lượng thay đổi được merge trên mỗi kỹ sư mỗi tuần, xem xét song song với tỷ lệ làm lại (rework rate) xác định qua lịch sử pull request.
