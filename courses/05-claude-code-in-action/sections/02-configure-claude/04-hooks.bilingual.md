# 2.4 — Hooks
**Tiêu đề (VI):** Hooks
- **Khóa học:** Claude Code in Action · **Chương 2:** Configure Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-code-in-action/486933
- **Bản tiếng Anh nguyên gốc:** [`04-hooks.en.md`](./04-hooks.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Here's the problem with telling Claude to do something in a CLAUDE.md file:
> it's a request, not a guarantee. You can write "always format after
> editing" and Claude will usually listen. Usually. But on a long run you're
> not watching, "usually" isn't good enough. A hook fixes that. A hook is
> deterministic code that runs at a fixed point in the loop, so it can
> guarantee behavior instead of hoping for it. It turns a rule from "Claude
> usually listens" into "Claude can't skip it."

**VI:** Đây là vấn đề khi bạn yêu cầu Claude làm điều gì đó trong file CLAUDE.md: đó chỉ là một lời đề nghị, không phải sự đảm bảo. Bạn có thể viết "luôn format sau khi chỉnh sửa" và Claude thường sẽ nghe theo. Thường là vậy. Nhưng trong một tác vụ chạy dài mà bạn không ngồi canh chừng, "thường xuyên" thôi là chưa đủ. Hook sẽ giải quyết điều đó. Hook là đoạn code tất định (deterministic) chạy tại một điểm cố định trong vòng lặp, nhờ vậy nó có thể đảm bảo hành vi thực thi thay vì chỉ trông chờ vào sự may rủi. Nó biến một quy tắc từ "Claude thường nghe theo" thành "Claude không thể bỏ qua."

> **EN:**
> That's the whole pitch. Now let's look at how it actually works.

**VI:** Đó là toàn bộ ý tưởng cốt lõi. Bây giờ hãy cùng xem cách nó hoạt động thực tế ra sao.

## The hook events
## Các sự kiện hook

> **EN:**
> Claude Code fires around 30 hook events over the course of a session. You don't need to know all of them. There's a small handful you'll reach for again and again, and they line up with points in the agentic loop where you'd want to step in.

**VI:** Claude Code kích hoạt khoảng 30 sự kiện hook trong suốt một phiên làm việc. Bạn không cần phải biết hết tất cả. Chỉ có một vài sự kiện bạn sẽ dùng đi dùng lại, và chúng tương ứng với những thời điểm trong agentic loop mà bạn muốn can thiệp.

> **EN:**
> Here's how they sit in the loop. A session starts, prompts come in, tools get called, and the turn eventually ends. Each of those moments has a hook you can hang code on.

**VI:** Cách chúng nằm trong vòng lặp như sau: một phiên làm việc bắt đầu, prompt được đưa vào, các tool được gọi, và lượt phản hồi cuối cùng kết thúc. Mỗi thời điểm đó đều có một hook để bạn gắn code vào.

> **EN:**
> The ones worth knowing:

**VI:** Những sự kiện đáng chú ý nhất:

> **EN:**
> - **PreToolUse** fires before a tool call. This is your enforcement primitive. It's the one that can stop something before it happens.

**VI:** - **PreToolUse** kích hoạt trước một tool call. Đây là công cụ cưỡng chế cốt lõi của bạn, giúp ngăn chặn một hành động trước khi nó kịp xảy ra.

> **EN:**
> - **PostToolUse** fires after a successful tool call. This is usually where auto-formatting or an auto-lint goes.

**VI:** - **PostToolUse** kích hoạt sau một tool call thành công. Đây thường là nơi bạn đặt các lệnh tự động format hoặc tự động lint.

> **EN:**
> - **Stop** fires when Claude wants to end its turn. You can refuse and say "no, you're not done yet" if some condition isn't met. There's a matching **SubagentStop** for when a sub-agent finishes.

**VI:** - **Stop** kích hoạt khi Claude muốn kết thúc lượt của mình. Bạn có thể từ chối và báo "chưa xong đâu" nếu một điều kiện nào đó chưa được đáp ứng. Ngoài ra còn có **SubagentStop** tương ứng cho thời điểm một subagent hoàn thành.

> **EN:**
> - **PreCompact** and **PostCompact** fire before and after compaction.

**VI:** - **PreCompact** và **PostCompact** kích hoạt trước và sau quá trình nén ngữ cảnh (compaction).

> **EN:**
> - **InstructionsLoaded** fires when a CLAUDE.md or rule file loads. Handy for auditing what actually made it into context.

**VI:** - **InstructionsLoaded** kích hoạt khi một file CLAUDE.md hoặc file quy tắc được nạp. Rất hữu ích để kiểm tra xem những gì thực sự đã được đưa vào ngữ cảnh.

> **EN:**
> - **SessionStart** fires at the start and primes the environment. Use the `startup` source if you only want it on fresh starts.

**VI:** - **SessionStart** kích hoạt lúc bắt đầu phiên và chuẩn bị môi trường. Hãy dùng nguồn `startup` nếu bạn chỉ muốn nó chạy khi khởi tạo phiên mới hoàn toàn.

> **EN:**
> One thing that trips people up: to re-inject context after compaction, don't use PostCompact. Use SessionStart with the `compact` matcher. That's the one that actually gets its output back into the conversation.

**VI:** Có một điểm dễ gây nhầm lẫn: để nạp lại ngữ cảnh sau khi nén (compaction), đừng dùng PostCompact. Hãy dùng SessionStart với matcher `compact`. Đó mới là cách thực sự đưa output của hook quay trở lại cuộc hội thoại.

## PreToolUse: returning a decision as JSON
## PreToolUse: trả về quyết định dưới dạng JSON

> **EN:**
> PreToolUse is where the real power is, because it can block a tool call before it runs. The way you talk back to Claude is by printing JSON and exiting zero. The key field is `permissionDecision`, and it takes one of three values:

**VI:** PreToolUse là nơi thể hiện sức mạnh thực sự, vì nó có thể chặn một tool call trước khi lệnh đó chạy. Cách bạn phản hồi lại với Claude là in ra JSON và thoát với mã 0. Trường quan trọng nhất là `permissionDecision`, nhận một trong ba giá trị sau:

> **EN:**
> - `allow` — let the call through

**VI:** - `allow` — cho phép lệnh gọi đi qua

> **EN:**
> - `deny` — stop the call

**VI:** - `deny` — chặn lệnh gọi

> **EN:**
> - `ask` — hand it back to the user to decide

**VI:** - `ask` — chuyển lại để người dùng tự quyết định

> **EN:**
> There's technically a fourth value, `defer`, but it only applies to non-interactive `-p` runs where a calling process pauses the tool and resumes it later. You'll rarely reach for it.

**VI:** Về mặt kỹ thuật còn có giá trị thứ tư là `defer`, nhưng nó chỉ áp dụng cho các lần chạy không tương tác với cờ `-p`, nơi tiến trình gọi sẽ tạm dừng tool rồi tiếp tục lại sau. Bạn sẽ hiếm khi cần dùng đến nó.

> **EN:**
> The shape looks like this:

**VI:** Cấu trúc của nó trông như sau:

```
{
  "hookSpecificOutput": {
    "hookEventName": "PreToolUse",
    "permissionDecision": "deny",
    "permissionDecisionReason": "...",
    "updatedInput": {
      "command": "..."
    }
  }
}
```

> **EN:**
> Notice `updatedInput`. Instead of blocking a call, you can rewrite it. That's how you'd redact a secret out of a bash command and still let it run. One catch: `updatedInput` replaces the *whole* input object, so you have to echo back the fields you aren't changing, or you'll lose them.

**VI:** Hãy chú ý đến `updatedInput`. Thay vì chặn một lệnh gọi, bạn có thể viết lại nó. Đó là cách bạn che giấu (redact) một thông tin nhạy cảm (secret) khỏi câu lệnh bash mà vẫn cho phép nó chạy. Có một lưu ý: `updatedInput` sẽ thay thế *toàn bộ* object đầu vào, vì vậy bạn phải trả lại đầy đủ các trường không thay đổi, nếu không chúng sẽ bị mất.

## Exit codes, for hooks that don't return JSON
## Exit code dành cho các hook không trả về JSON

> **EN:**
> Not every hook needs to speak JSON. For simpler hooks, exit codes do the job. There are three numbers that matter.

**VI:** Không phải hook nào cũng cần dùng JSON. Với các hook đơn giản hơn, chỉ cần dùng exit code là đủ. Có ba mã số bạn cần quan tâm.

> **EN:**
> - **0 is success.** If standard out is JSON, Claude parses it. Plain text is ignored on most events, but on SessionStart, UserPromptSubmit, and UserPromptExpansion, plain text gets added to context. That's exactly what makes a state-preserver hook work.

**VI:** - **0 là thành công.** Nếu stdout là JSON, Claude sẽ phân tích cú pháp (parse) nó. Văn bản thuần (plain text) bị bỏ qua ở hầu hết các sự kiện, nhưng với SessionStart, UserPromptSubmit và UserPromptExpansion, văn bản thuần sẽ được thêm vào ngữ cảnh. Đây chính là cơ chế giúp hook bảo toàn trạng thái hoạt động.

> **EN:**
> - **2 is a blocking error.** Standard error gets fed back to Claude as context. This is the blocking exit code almost everywhere.

**VI:** - **2 là lỗi chặn (blocking error).** Stderr sẽ được gửi ngược lại cho Claude dưới dạng ngữ cảnh. Đây là exit code dùng để chặn thực thi ở hầu hết mọi nơi.

> **EN:**
> - **Anything else** is non-blocking. Standard error gets logged, and Claude carries on.

**VI:** - **Mọi giá trị khác** đều không chặn (non-blocking). Stderr chỉ được ghi log lại, và Claude vẫn tiếp tục chạy.

> **EN:**
> The one that catches people out is exit code 1. It *feels* like an error, but it does not block. Claude runs the command anyway. So if you meant to stop something, exit 2, not 1.

**VI:** Mã dễ khiến mọi người mắc bẫy nhất là exit code 1. Nó *nghe có vẻ* là lỗi, nhưng lại không hề chặn. Claude vẫn sẽ chạy lệnh bình thường. Vì vậy, nếu bạn muốn dừng hành động nào đó, hãy thoát với mã 2, chứ không phải 1.

> **EN:**
> A couple more wrinkles. Exit 2 can even block Stop, which is how you tell Claude it's not done. But PostToolUse fires after the tool already ran, so blocking there is too late to stop the call, though it can still feed text back to Claude. And a few events ignore blocking entirely, like Notification and SessionStart. SessionStart shows your standard error to you only, Notification ignores it, and both carry on regardless.

**VI:** Thêm một vài chi tiết nhỏ cần lưu ý. Exit 2 thậm chí có thể chặn sự kiện Stop — đó là cách bạn báo cho Claude biết nó chưa làm xong việc. Tuy nhiên, PostToolUse kích hoạt sau khi tool đã chạy rồi, nên chặn ở đây là quá muộn để ngăn lệnh gọi, dù nó vẫn có thể gửi văn bản phản hồi lại cho Claude. Ngoài ra, một số ít sự kiện hoàn toàn bỏ qua cơ chế chặn, chẳng hạn như Notification và SessionStart. SessionStart chỉ hiển thị stderr cho riêng bạn xem, Notification thì bỏ qua hẳn, và cả hai đều tiếp tục chạy bất kể điều gì.

## A real guardrail: redact instead of block
## Một cơ chế bảo vệ thực tế: che giấu thay vì chặn

> **EN:**
> Let's tie it together with something practical. Say you want a PreToolUse guardrail on the Bash tool. The matcher picks the tool to watch, and an optional `if` clause can narrow it to a specific command.

**VI:** Hãy xâu chuỗi mọi thứ lại bằng một ví dụ thực tế. Giả sử bạn muốn thiết lập một cơ chế bảo vệ (guardrail) PreToolUse cho tool Bash. Matcher sẽ chọn tool cần theo dõi, và một mệnh đề `if` tùy chọn có thể thu hẹp phạm vi xuống một câu lệnh cụ thể.

> **EN:**
> The obvious move is to return `deny` and stop a dangerous call. That's good. But the lesser-known and more interesting move is to return `updatedInput` to rewrite the call. That's how you strip a secret out of a command and still let it run, instead of just refusing.

**VI:** Cách xử lý hiển nhiên nhất là trả về `deny` và chặn đứng một lệnh gọi nguy hiểm. Điều đó rất tốt. Nhưng một nước đi ít người biết và thú vị hơn là trả về `updatedInput` để viết lại lệnh gọi đó. Đó là cách bạn loại bỏ thông tin nhạy cảm (secret) khỏi câu lệnh mà vẫn cho phép nó chạy, thay vì chỉ từ chối thẳng thừng.

> **EN:**
> Here's what that looks like in practice. Claude is asked to run a command that includes a live-looking secret. The hook intercepts it, spots the `sk_live_` pattern, and swaps it for a placeholder before the command ever executes.

**VI:** Trong thực tế, quy trình sẽ diễn ra như sau. Claude được yêu cầu chạy một câu lệnh có chứa chuỗi trông giống như một secret thật. Hook sẽ chặn lại, phát hiện mẫu `sk_live_`, và thay thế nó bằng một chuỗi giữ chỗ (placeholder) trước khi câu lệnh kịp thực thi.

> **EN:**
> The command still ran. The work still got done. But the secret never made it through. That's the difference between blocking and redacting, and it's the kind of thing a hook can enforce every single time.

**VI:** Câu lệnh vẫn chạy. Công việc vẫn hoàn thành. Nhưng secret không bao giờ bị lọt ra ngoài. Đó chính là sự khác biệt giữa chặn hoàn toàn và che giấu dữ liệu, và đó là kiểu quy tắc mà hook có thể thực thi nhất quán mọi lúc.

## Preserving state across a compact
## Bảo toàn trạng thái qua quá trình nén ngữ cảnh

> **EN:**
> One more pattern worth setting up. When Claude compacts a long conversation, it drops a lot of detail. A SessionStart hook with the `compact` matcher runs right after compaction. Have it print a short summary of the files you've been working on. That summary goes back into context, so Claude picks up where it left off instead of starting cold.

**VI:** Thêm một mẫu thiết kế nữa rất đáng để thiết lập. Khi Claude nén (compact) một cuộc hội thoại dài, nó sẽ lược bỏ rất nhiều chi tiết. Một hook SessionStart với matcher `compact` sẽ chạy ngay sau khi nén xong. Hãy cho hook này in ra một bản tóm tắt ngắn về các file bạn đang làm việc. Bản tóm tắt đó sẽ được đưa trở lại vào ngữ cảnh, giúp Claude tiếp tục công việc ngay tại điểm đang dang dở thay vì phải bắt đầu lại từ đầu.

## Wrapping up
## Tổng kết

> **EN:**
> Hooks turn a rule Claude usually follows into one it always follows. Reach past auto-formatting: guard tools with PreToolUse, gate the turn with Stop, and preserve state across a compact. The setup takes a little effort up front, but it pays back the first time it catches something on a run you weren't even watching.

**VI:** Hooks biến một quy tắc mà Claude thường làm theo thành một quy tắc luôn luôn được tuân thủ. Hãy tận dụng nó vượt ra ngoài việc tự động format: bảo vệ tool bằng PreToolUse, kiểm soát đầu ra của lượt hội thoại bằng Stop, và bảo toàn trạng thái qua mỗi lần nén ngữ cảnh. Việc thiết lập ban đầu có thể tốn chút công sức, nhưng nó sẽ đền đáp xứng đáng ngay lần đầu tiên bắt được lỗi trong một tác vụ mà bạn thậm chí không hề ngồi theo dõi.
