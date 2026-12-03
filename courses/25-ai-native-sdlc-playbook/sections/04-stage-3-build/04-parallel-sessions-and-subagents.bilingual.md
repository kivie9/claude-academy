# 4.4 — Parallel sessions and subagents
**Tiêu đề (VI):** Session song song và subagent
- **Khóa học:** The AI-native SDLC playbook · **Chương 4:** Stage 3: Build
- **Link bài học gốc:** https://academy.claude.com/courses/ai-native-sdlc-playbook/parallel-sessions-and-subagents
- **Bản tiếng Anh nguyên gốc:** [`04-parallel-sessions-and-subagents.en.md`](./04-parallel-sessions-and-subagents.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> One engineer can drive several streams of work at once.

**VI:** Một kỹ sư có thể điều phối nhiều luồng công việc cùng một lúc.

> **EN:**
> A parallel session is another full Claude Code instance, working a separate task in its own Git worktree. Each session has its own conversation and context window. Claude can [message another session](https://code.claude.com/docs/en/cross-session-messaging), for example when a change affects that session's work. A message carries only the text Claude writes, not the conversation history or files.

**VI:** Một session song song là một instance Claude Code đầy đủ khác, xử lý một tác vụ riêng biệt trong Git worktree của chính nó. Mỗi session có hội thoại và context window (cửa sổ ngữ cảnh) riêng. Claude có thể [nhắn tin cho một session khác](https://code.claude.com/docs/en/cross-session-messaging), ví dụ khi một thay đổi ảnh hưởng đến công việc của session đó. Tin nhắn chỉ mang nội dung văn bản do Claude viết, không kèm theo lịch sử hội thoại hay file.

> **EN:**
> A [subagent](https://code.claude.com/docs/en/sub-agents) runs inside a single session as a scoped helper with its own context window and tool limits and suits jobs that recur in multiple tasks, such as verifying the app runs as expected.

**VI:** Một [subagent](https://code.claude.com/docs/en/sub-agents) chạy bên trong một session duy nhất như một trợ lý giới hạn phạm vi với context window và giới hạn công cụ riêng, phù hợp với những công việc lặp lại ở nhiều tác vụ, chẳng hạn như kiểm chứng ứng dụng chạy đúng như mong đợi.

> **EN:**
> Parallel sessions raise the number of tasks an engineer can have in flight, while subagents keep each session focused on its own task. The engineer's job is steering and reviewing all of them.

**VI:** Các session song song giúp tăng số lượng tác vụ mà một kỹ sư có thể triển khai đồng thời, trong khi subagent giữ cho từng session tập trung vào đúng tác vụ của nó. Công việc của kỹ sư là điều hướng và review toàn bộ chúng.

## What changes
## Điều gì thay đổi

> **EN:**
> | Traditional | AI-native |
> | --- | --- |
> | One engineer works one task at a time and spends a significant portion of their day/week on builds, tests, and reviews. Switching between tasks while waiting is possible, but the context switch is tiring enough that few people choose to. | One engineer runs several Claude sessions at once, each in its own worktree on its own task. Repeated jobs become subagents with their own context and tool limits. The engineer's job shifts to orchestrating and, eventually, to building and monitoring loops. |

**VI:** | Truyền thống | AI-native |
| --- | --- |
| Một kỹ sư làm từng tác vụ một và dành phần lớn thời gian trong ngày/tuần cho việc build, test và review. Có thể chuyển đổi qua lại giữa các tác vụ trong lúc chờ đợi, nhưng việc chuyển ngữ cảnh (context switch) gây mệt mỏi đến mức ít ai lựa chọn. | Một kỹ sư chạy nhiều session Claude cùng lúc, mỗi session nằm trong worktree riêng và xử lý một tác vụ riêng. Những công việc lặp lại trở thành các subagent với ngữ cảnh và giới hạn công cụ riêng. Vai trò của kỹ sư chuyển sang điều phối và dần tiến tới xây dựng cũng như giám sát các vòng lặp. |

## Getting started
## Bắt đầu triển khai

> **EN:**
> - Prerequisites: The `CLAUDE.md`, since all sessions read the file. The feedback loop (Stage 4: Test) also helps here, because less supervision from the engineer is needed when a session can verify its own work.

**VI:** - Điều kiện tiên quyết: File `CLAUDE.md`, vì mọi session đều đọc file này. Vòng lặp phản hồi (Giai đoạn 4: Kiểm thử) cũng hỗ trợ ở bước này, vì kỹ sư cần ít giám sát hơn khi một session có thể tự kiểm chứng công việc của mình.

> **EN:**
> - Infrastructure: A Git repository, since isolation comes from worktrees, and permission settings tuned so sessions are not waiting on approval prompts for commands the organization considers safe.

**VI:** - Hạ tầng: Một Git repository vì cơ chế cô lập dựa trên worktree, cùng với các thiết lập quyền hạn được tinh chỉnh sao cho các session không phải chờ xác nhận cho những câu lệnh mà tổ chức coi là an toàn.

## How to execute it
## Cách thực hiện

> **EN:**
> - The engineer splits the work into tasks that touch different files, using the plan from the plan mode play (Stage 3: Build) to see where the work is independent. Tasks that share files run in a single session, one after another.

**VI:** - Kỹ sư chia công việc thành các tác vụ tác động đến những file khác nhau, dựa vào bản kế hoạch từ phương thức Plan mode (Giai đoạn 3: Xây dựng) để xác định các phần việc độc lập. Những tác vụ dùng chung file sẽ chạy tuần tự trong cùng một session.

> **EN:**
> - Each parallel task gets its own worktree, for example `claude --worktree feature-auth` in one terminal and `claude --worktree fix-rate-limit` in another. A worktree is a separate checkout on its own branch, which stops sessions colliding on files.

**VI:** - Mỗi tác vụ song song có một worktree riêng, ví dụ `claude --worktree feature-auth` ở một terminal và `claude --worktree fix-rate-limit` ở một terminal khác. Worktree là một bản checkout tách biệt trên nhánh riêng, giúp ngăn các session xung đột file với nhau.

> **EN:**
> - Two or three sessions is a sensible starting point. The practical ceiling is how many streams one person can review properly, so add sessions only while review is keeping up.

**VI:** - Hai hoặc ba session là điểm khởi đầu hợp lý. Giới hạn thực tế nằm ở số luồng công việc mà một người có thể review kỹ lưỡng, vì vậy chỉ nên mở thêm session khi việc review vẫn theo kịp.

> **EN:**
> - Turn repeated jobs into subagents, as defined in Markdown files in `.claude/agents/`, each with a name, a description of when to use it, and the tools it may touch. Examples include a code simplifier that strips needless complexity after the main agent finishes, a verifier that runs the app and checks behavior, and a researcher that explores the codebase and reports back without flooding the main context. Check the definitions into Git so the whole team shares them.

**VI:** - Biến các công việc lặp đi lặp lại thành subagent, được định nghĩa trong các file Markdown tại `.claude/agents/`, mỗi file gồm tên, mô tả thời điểm sử dụng và các công cụ mà nó được phép chạm tới. Ví dụ như một code simplifier giúp loại bỏ sự phức tạp không cần thiết sau khi agent chính hoàn tất, một verifier chạy ứng dụng và kiểm tra hành vi, hay một researcher khám phá codebase và báo cáo lại mà không làm tràn ngữ cảnh chính. Hãy commit các định nghĩa này vào Git để cả nhóm cùng sử dụng chung.

## What it looks like
## Minh họa thực tế

> **EN:**
> `.claude/agents/verifier.md`:

**VI:** `.claude/agents/verifier.md`:

> **EN:**
> markdown

**VI:** markdown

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

## Governance considerations
## Lưu ý về quản trị

> **EN:**
> More sessions means more output, so the controls have to come from configuration in the repo. Hooks and permission settings there apply to all sessions, and what a session does is logged and attributed to the engineer who ran it.

**VI:** Nhiều session hơn đồng nghĩa với nhiều đầu ra hơn, vì vậy các cơ chế kiểm soát phải xuất phát từ cấu hình trong repository. Các hook và thiết lập quyền hạn tại đó áp dụng cho mọi session, đồng thời mọi thao tác của từng session đều được ghi log và gắn với kỹ sư đã chạy nó.

## How to measure it
## Cách đo lường

> **EN:**
> - Leading indicator: Concurrent sessions per engineer while review quality holds, counted from the OpenTelemetry export, and the share of the day spent steering rather than waiting.

**VI:** - Chỉ số dẫn dắt (leading indicator): Số session chạy đồng thời trên mỗi kỹ sư trong khi chất lượng review vẫn được duy trì, thống kê từ dữ liệu xuất OpenTelemetry, và tỷ trọng thời gian trong ngày dành cho việc điều hướng thay vì chờ đợi.

> **EN:**
> - Lagging indicator: Changes merged per engineer per week read alongside the rework rate as determined per the PR history.

**VI:** - Chỉ số kết quả (lagging indicator): Số lượng thay đổi được merge trên mỗi kỹ sư mỗi tuần, xem xét song song với tỷ lệ làm lại (rework rate) xác định qua lịch sử pull request.
