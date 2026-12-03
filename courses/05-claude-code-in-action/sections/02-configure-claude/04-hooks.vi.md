# 2.4 — Hooks

- **Khóa học:** Claude Code thực chiến · **Chương 2:** Cấu hình Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-code-in-action/486933
- **Bản tiếng Anh gốc:** [`04-hooks.en.md`](./04-hooks.en.md)

---

Đây là vấn đề khi bạn yêu cầu Claude làm điều gì đó trong file CLAUDE.md: đó chỉ là một lời đề nghị, không phải sự đảm bảo. Bạn có thể viết "luôn format sau khi chỉnh sửa" và Claude thường sẽ nghe theo. Thường là vậy. Nhưng trong một tác vụ chạy dài mà bạn không ngồi canh chừng, "thường xuyên" thôi là chưa đủ. Hook sẽ giải quyết điều đó. Hook là đoạn code tất định (deterministic) chạy tại một điểm cố định trong vòng lặp, nhờ vậy nó có thể đảm bảo hành vi thực thi thay vì chỉ trông chờ vào sự may rủi. Nó biến một quy tắc từ "Claude thường nghe theo" thành "Claude không thể bỏ qua."

Đó là toàn bộ ý tưởng cốt lõi. Bây giờ hãy cùng xem cách nó hoạt động thực tế ra sao.

## Các sự kiện hook

Claude Code kích hoạt khoảng 30 sự kiện hook trong suốt một phiên làm việc. Bạn không cần phải biết hết tất cả. Chỉ có một vài sự kiện bạn sẽ dùng đi dùng lại, và chúng tương ứng với những thời điểm trong agentic loop mà bạn muốn can thiệp.

Cách chúng nằm trong vòng lặp như sau: một phiên làm việc bắt đầu, prompt được đưa vào, các tool được gọi, và lượt phản hồi cuối cùng kết thúc. Mỗi thời điểm đó đều có một hook để bạn gắn code vào.

Những sự kiện đáng chú ý nhất:

- **PreToolUse** kích hoạt trước một tool call. Đây là công cụ cưỡng chế cốt lõi của bạn, giúp ngăn chặn một hành động trước khi nó kịp xảy ra.

- **PostToolUse** kích hoạt sau một tool call thành công. Đây thường là nơi bạn đặt các lệnh tự động format hoặc tự động lint.

- **Stop** kích hoạt khi Claude muốn kết thúc lượt của mình. Bạn có thể từ chối và báo "chưa xong đâu" nếu một điều kiện nào đó chưa được đáp ứng. Ngoài ra còn có **SubagentStop** tương ứng cho thời điểm một subagent hoàn thành.

- **PreCompact** và **PostCompact** kích hoạt trước và sau quá trình nén ngữ cảnh (compaction).

- **InstructionsLoaded** kích hoạt khi một file CLAUDE.md hoặc file quy tắc được nạp. Rất hữu ích để kiểm tra xem những gì thực sự đã được đưa vào ngữ cảnh.

- **SessionStart** kích hoạt lúc bắt đầu phiên và chuẩn bị môi trường. Hãy dùng nguồn `startup` nếu bạn chỉ muốn nó chạy khi khởi tạo phiên mới hoàn toàn.

Có một điểm dễ gây nhầm lẫn: để nạp lại ngữ cảnh sau khi nén (compaction), đừng dùng PostCompact. Hãy dùng SessionStart với matcher `compact`. Đó mới là cách thực sự đưa output của hook quay trở lại cuộc hội thoại.

## PreToolUse: trả về quyết định dưới dạng JSON

PreToolUse là nơi thể hiện sức mạnh thực sự, vì nó có thể chặn một tool call trước khi lệnh đó chạy. Cách bạn phản hồi lại với Claude là in ra JSON và thoát với mã 0. Trường quan trọng nhất là `permissionDecision`, nhận một trong ba giá trị sau:

- `allow` — cho phép lệnh gọi đi qua

- `deny` — chặn lệnh gọi

- `ask` — chuyển lại để người dùng tự quyết định

Về mặt kỹ thuật còn có giá trị thứ tư là `defer`, nhưng nó chỉ áp dụng cho các lần chạy không tương tác với cờ `-p`, nơi tiến trình gọi sẽ tạm dừng tool rồi tiếp tục lại sau. Bạn sẽ hiếm khi cần dùng đến nó.

Cấu trúc của nó trông như sau:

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

Hãy chú ý đến `updatedInput`. Thay vì chặn một lệnh gọi, bạn có thể viết lại nó. Đó là cách bạn che giấu (redact) một thông tin nhạy cảm (secret) khỏi câu lệnh bash mà vẫn cho phép nó chạy. Có một lưu ý: `updatedInput` sẽ thay thế *toàn bộ* object đầu vào, vì vậy bạn phải trả lại đầy đủ các trường không thay đổi, nếu không chúng sẽ bị mất.

## Exit code dành cho các hook không trả về JSON

Không phải hook nào cũng cần dùng JSON. Với các hook đơn giản hơn, chỉ cần dùng exit code là đủ. Có ba mã số bạn cần quan tâm.

- **0 là thành công.** Nếu stdout là JSON, Claude sẽ phân tích cú pháp (parse) nó. Văn bản thuần (plain text) bị bỏ qua ở hầu hết các sự kiện, nhưng với SessionStart, UserPromptSubmit và UserPromptExpansion, văn bản thuần sẽ được thêm vào ngữ cảnh. Đây chính là cơ chế giúp hook bảo toàn trạng thái hoạt động.

- **2 là lỗi chặn (blocking error).** Stderr sẽ được gửi ngược lại cho Claude dưới dạng ngữ cảnh. Đây là exit code dùng để chặn thực thi ở hầu hết mọi nơi.

- **Mọi giá trị khác** đều không chặn (non-blocking). Stderr chỉ được ghi log lại, và Claude vẫn tiếp tục chạy.

Mã dễ khiến mọi người mắc bẫy nhất là exit code 1. Nó *nghe có vẻ* là lỗi, nhưng lại không hề chặn. Claude vẫn sẽ chạy lệnh bình thường. Vì vậy, nếu bạn muốn dừng hành động nào đó, hãy thoát với mã 2, chứ không phải 1.

Thêm một vài chi tiết nhỏ cần lưu ý. Exit 2 thậm chí có thể chặn sự kiện Stop — đó là cách bạn báo cho Claude biết nó chưa làm xong việc. Tuy nhiên, PostToolUse kích hoạt sau khi tool đã chạy rồi, nên chặn ở đây là quá muộn để ngăn lệnh gọi, dù nó vẫn có thể gửi văn bản phản hồi lại cho Claude. Ngoài ra, một số ít sự kiện hoàn toàn bỏ qua cơ chế chặn, chẳng hạn như Notification và SessionStart. SessionStart chỉ hiển thị stderr cho riêng bạn xem, Notification thì bỏ qua hẳn, và cả hai đều tiếp tục chạy bất kể điều gì.

## Một cơ chế bảo vệ thực tế: che giấu thay vì chặn

Hãy xâu chuỗi mọi thứ lại bằng một ví dụ thực tế. Giả sử bạn muốn thiết lập một cơ chế bảo vệ (guardrail) PreToolUse cho tool Bash. Matcher sẽ chọn tool cần theo dõi, và một mệnh đề `if` tùy chọn có thể thu hẹp phạm vi xuống một câu lệnh cụ thể.

Cách xử lý hiển nhiên nhất là trả về `deny` và chặn đứng một lệnh gọi nguy hiểm. Điều đó rất tốt. Nhưng một nước đi ít người biết và thú vị hơn là trả về `updatedInput` để viết lại lệnh gọi đó. Đó là cách bạn loại bỏ thông tin nhạy cảm (secret) khỏi câu lệnh mà vẫn cho phép nó chạy, thay vì chỉ từ chối thẳng thừng.

Trong thực tế, quy trình sẽ diễn ra như sau. Claude được yêu cầu chạy một câu lệnh có chứa chuỗi trông giống như một secret thật. Hook sẽ chặn lại, phát hiện mẫu `sk_live_`, và thay thế nó bằng một chuỗi giữ chỗ (placeholder) trước khi câu lệnh kịp thực thi.

Câu lệnh vẫn chạy. Công việc vẫn hoàn thành. Nhưng secret không bao giờ bị lọt ra ngoài. Đó chính là sự khác biệt giữa chặn hoàn toàn và che giấu dữ liệu, và đó là kiểu quy tắc mà hook có thể thực thi nhất quán mọi lúc.

## Bảo toàn trạng thái qua quá trình nén ngữ cảnh

Thêm một mẫu thiết kế nữa rất đáng để thiết lập. Khi Claude nén (compact) một cuộc hội thoại dài, nó sẽ lược bỏ rất nhiều chi tiết. Một hook SessionStart với matcher `compact` sẽ chạy ngay sau khi nén xong. Hãy cho hook này in ra một bản tóm tắt ngắn về các file bạn đang làm việc. Bản tóm tắt đó sẽ được đưa trở lại vào ngữ cảnh, giúp Claude tiếp tục công việc ngay tại điểm đang dang dở thay vì phải bắt đầu lại từ đầu.

## Tổng kết

Hooks biến một quy tắc mà Claude thường làm theo thành một quy tắc luôn luôn được tuân thủ. Hãy tận dụng nó vượt ra ngoài việc tự động format: bảo vệ tool bằng PreToolUse, kiểm soát đầu ra của lượt hội thoại bằng Stop, và bảo toàn trạng thái qua mỗi lần nén ngữ cảnh. Việc thiết lập ban đầu có thể tốn chút công sức, nhưng nó sẽ đền đáp xứng đáng ngay lần đầu tiên bắt được lỗi trong một tác vụ mà bạn thậm chí không hề ngồi theo dõi.
