# 4.2 — Subagents

- **Khóa học:** Claude Code 101 · **Chương 4:** Tùy biến Claude Code
- **Link bài học gốc:** https://academy.claude.com/courses/claude-code-101/subagents
- **Bản tiếng Anh gốc:** [`02-subagents.en.md`](./02-subagents.en.md)

---

### Subagents

Claude có thể giao việc cho các subagent để chia nhỏ và chạy song song các tác vụ thành phần, giúp bạn quản lý ngữ cảnh hiệu quả hơn. Mỗi subagent hoạt động trong một context window (cửa sổ ngữ cảnh) độc lập riêng.

## Cách hoạt động

Quản lý ngữ cảnh trong Claude Code rất quan trọng. Phần lớn context window thường bị tiêu tốn bởi những tác vụ như các tool call khám phá codebase hoặc tìm kiếm trên web để nghiên cứu. Không phải mọi thông tin Claude tìm thấy trong quá trình khám phá đó đều liên quan đến tính năng chính bạn đang phát triển.

Đây chính là lúc subagent phát huy tác dụng. Claude sẽ khởi tạo một subagent để xử lý các tác vụ kiểu như "hãy khám phá codebase này giúp tôi". Subagent chạy song song với context window riêng, thực hiện toàn bộ công việc khám phá, rồi sau khi hoàn tất sẽ tóm tắt kết quả tìm được và trả bản tóm tắt đó về cho Claude.

Kết quả là bạn nhận được câu trả lời mình cần mà không làm ngữ cảnh chính bị rối bởi toàn bộ quá trình tìm kiếm trước đó.

## Tự tạo Subagent riêng

Subagent được định nghĩa trong các file Markdown có phần YAML frontmatter. Cách đơn giản nhất để bắt đầu là để Claude tự tạo giúp bạn. Hãy mô tả subagent bạn muốn và nơi lưu file:

Tạo một subagent tên code-reviewer trong .claude/agents/ chuyên rà soát bug và mức độ dễ đọc của code. Thiết lập quyền chỉ đọc (read-only).

[Mở trong Claude Code](claude://code/new?q=Create%20a%20code-reviewer%20subagent%20in%20.claude%2Fagents%2F%20that%20reviews%20code%20for%20bugs%20and%20readability.%20Make%20it%20read-only.)

Một subagent đặt trong `.claude/agents/` sẽ hoạt động cho dự án hiện tại, còn đặt trong `~/.claude/agents/` sẽ áp dụng cho mọi dự án của bạn. Nếu thư mục bạn chọn chưa tồn tại khi phiên làm việc bắt đầu, hãy khởi động lại Claude Code để tải subagent mới.

Claude sẽ tạo tên, mô tả và prompt cho subagent. Thông tin này cũng giúp Claude biết khi nào nên gọi subagent dựa trên các prompt bạn nhập vào.

## Tùy chỉnh nâng cao

Bạn có thể tùy chỉnh subagent sâu hơn nữa. Dưới đây là một vài điểm nổi bật:

- **Bộ nhớ bền vững (Persistent memory)** cho phép subagent lưu giữ trí nhớ qua nhiều cuộc hội thoại. Tính năng này rất hữu ích nếu bạn dùng subagent đó thường xuyên trên cùng các dự án.

- **Tải sẵn skill (Preload skills)** vào subagent bằng cách thêm khóa `skills` và liệt kê tên các skill. Lưu ý rằng không giống với skill trong cuộc hội thoại chính, toàn bộ nội dung skill ở đây sẽ được nạp thẳng vào ngữ cảnh.

## Tóm tắt

Giữ cho context window gọn sạch là một trong những cách hiệu quả nhất để duy trì năng suất với Claude Code. Nhờ subagent, bạn có thể chạy một agent ở chế độ nền để xử lý các tác vụ nặng và chỉ trả về kết quả cuối cùng cho context window chính.

**Bạn muốn tìm hiểu sâu hơn?** Hãy xem khóa học chuyên đề của chúng tôi: [Giới thiệu về subagents](https://academy.claude.com/courses/introduction-to-subagents)

---

## Phụ đề / Lời giảng Video

Subagent là những trợ lý chuyên biệt mà Claude Code có thể giao việc. Mỗi subagent chạy trong một context window hội thoại riêng với system prompt tùy chỉnh do bạn định nghĩa. Khi hoàn thành, nó trả về một bản tóm tắt cho luồng chính, còn toàn bộ quá trình xử lý trung gian đều được tách biệt hoàn toàn.

Một trong những lợi ích lớn nhất của subagent là giúp kiểm soát mức sử dụng context window. Khi bạn trò chuyện với Claude Code, bạn đang nạp thêm ngữ cảnh vào context window chính. Mọi tool call cùng kết quả của nó đều được lưu trong context window chính này. Vì vậy, khi Claude dùng subagent, một cửa sổ tách biệt sẽ được mở ra. Subagent nhận hai đầu vào: một system prompt tùy chỉnh từ file cấu hình của bạn, và một mô tả tác vụ do agent cha viết dựa trên yêu cầu của bạn.

Sau đó, subagent sẽ tự động làm việc. Khi nó đọc file, chỉnh sửa file hay dùng các tool, không có thao tác nào trong số đó xuất hiện ở cuộc hội thoại chính. Chỉ duy nhất bản tóm tắt được trả về, rồi toàn bộ cuộc hội thoại của subagent sẽ bị loại bỏ hoàn toàn.

Hãy thử hình dung một tác vụ như tìm hiểu cách hệ thống thanh toán hoạt động trong một codebase lạ. Có thể bạn đang dùng Claude Code để xác định xem service nào xử lý hoàn tiền. Nếu không có subagent, Claude có thể phải đọc 15 file, chạy nhiều lượt tìm kiếm và lần theo hàng loạt lời gọi hàm. Tất cả lượng ngữ cảnh đó sẽ lấp đầy context window của bạn dù bạn chỉ cần một thông tin duy nhất: service nào xử lý hoàn tiền. Với subagent, bạn nhận được câu trả lời mà không phải gánh toàn bộ quá trình dò tìm. Subagent tự khám phá, tìm ra đáp án và trả về bản tóm tắt cô đọng, giúp ngữ cảnh chính luôn gọn gàng. Tuy nhiên, cửa sổ chính sẽ không nhìn thấy quá trình subagent đi đến kết luận cũng như những gì nó đã phát hiện dọc đường.

Claude Code tích hợp sẵn một số subagent để bạn dùng ngay, chẳng hạn như general purpose subagent — dùng cho các tác vụ nhiều bước đòi hỏi cả khám phá lẫn hành động; explore subagent — dùng để tìm kiếm nhanh trong codebase; plan subagent — dùng trong Plan mode để nghiên cứu và phân tích codebase trước khi đưa ra kế hoạch. Ngoài ra, bạn cũng có thể tự tạo các subagent riêng với system prompt và quyền truy cập tool tùy chỉnh.

Subagent cho phép Claude Code chia công việc thành các phần trọng tâm, giữ cho context window chính gọn sạch và chỉ mang về đúng những gì bạn cần. Dù sử dụng các subagent dựng sẵn hay tự tạo, đây đều là cách thực tế giúp bạn khai thác hiệu quả hơn các phiên làm việc dài với Claude Code.
