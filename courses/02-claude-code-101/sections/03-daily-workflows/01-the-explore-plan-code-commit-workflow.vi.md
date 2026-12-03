# 3.1 — Quy trình explore → plan → code → commit

- **Khóa học:** Claude Code 101 · **Chương 3:** Quy trình làm việc hằng ngày
- **Link bài học gốc:** https://academy.claude.com/courses/claude-code-101/the-explore-plan-code-commit-workflow
- **Bản tiếng Anh gốc:** [`01-the-explore-plan-code-commit-workflow.en.md`](./01-the-explore-plan-code-commit-workflow.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Mẹo nhỏ: Nếu bạn thấy Claude liên tục gặp lại cùng một lỗi, hãy yêu cầu Claude lưu cách xử lý vào file CLAUDE.md.

### Quy trình Explore → Plan → Code → Commit

Nếu có một điều bạn nên ghi nhớ nhất từ khóa học này, đó chính là quy trình:
**Explore, Plan, Code và Commit**. Nếu bỏ qua quy trình này, phần lớn mọi người sẽ yêu cầu Claude viết code ngay lập tức — dẫn đến việc phải điều chỉnh và sửa hướng đi nhiều hơn về sau.

## Explore và Plan

Cách nhanh nhất để thực hiện hai bước đầu tiên này là dùng **Plan Mode**. Ở chế độ Plan mode, Claude không thể chỉnh sửa file. Nó chỉ đọc file và chạy các lệnh shell để khám phá, thu thập thông tin cho phương án triển khai.

Để vào Plan mode, bạn nhấn `Shift + Tab` cho đến khi thanh trạng thái hiển thị `plan mode on`. Sau đó, hãy viết một prompt như sau:

![Claude Code status bar showing plan mode on with shift+tab to cycle](https://academy.claude.com/assets/media/9305469e9745ad6ecb6feda6473590ffc03af937f35719fe8b3810086191ebf9.jpg)

Tôi cần thêm tính năng chuyển đổi sang định dạng WebP vào pipeline tải ảnh lên của chúng ta. Hãy tìm hiểu xem bước này nên diễn ra ở đâu trong pipeline, chúng ta có cần thêm dependency mới nào không và nên tiếp cận triển khai như thế nào.

[Mở trong Claude Code](claude://code/new?q=I%20need%20to%20add%20WebP%20conversion%20to%20our%20image%20upload%20pipeline.%20Figure%20out%20where%20in%20the%20pipeline%20it%20should%20happen%2C%20whether%20we%20need%20new%20dependencies%2C%20and%20how%20to%20approach%20it.)

Claude sẽ đọc các file liên quan, thực hiện một vài lượt tìm kiếm trên web và đưa ra cho bạn một kế hoạch hành động. Hãy xem xét kỹ và đánh giá xem kế hoạch đó có đáp ứng tiêu chí của bạn không. Nếu chưa, hãy yêu cầu Claude chỉnh sửa lại những phần cụ thể.

![Claude Code presenting the plan with options to approve, revise areas, or ask questions](https://academy.claude.com/assets/media/8c9aa778ca4deab716094a243d80ef4788460504f215bc3e6f279adc36cab8ae.jpg)

Đây là thời điểm tốt nhất để điều chỉnh hướng đi vì chưa có dòng code nào được viết ra. Bạn cũng có thể chạy subagent explore mà không cần vào Plan mode nếu chỉ muốn xem tóm tắt tổng quan về codebase của mình và chưa có ý định thực hiện thay đổi sau đó.

## Code

Khi kế hoạch đã ổn, hãy chọn "approve" để chấp nhận và để Claude thực hiện lần lượt các đầu việc trong danh sách. Chế độ cấp quyền (permission mode) của bạn sẽ quyết định cách Claude tiến hành: nó có thể hỏi ý kiến bạn ở từng bước, tự động chấp nhận các chỉnh sửa file (Auto-accept), hoặc chạy ở chế độ Auto mode với một lớp kiểm tra an toàn chạy nền để sàng lọc phần lớn hành động.

Claude sẽ cố gắng hết sức để xử lý sự cố trước khi coi kế hoạch là "hoàn tất", nhưng đôi khi bạn vẫn cần can thiệp. Đây chính là lợi ích của việc làm việc với Plan Mode — sau khi thực thi, bạn cũng nắm được ngữ cảnh về cách Claude đi đến kết quả đó, giúp định hướng cho các quyết định tiếp theo của Claude.

Một vài mẹo giúp giai đoạn viết code diễn ra mượt mà hơn:

- **Xác định tiêu chí thành công.** Để Claude tự tin với kết quả của mình, nó cần hiểu rõ thế nào là "đúng". Hãy nêu rõ điều này ngay khi bạn xây dựng kế hoạch.

- **Bổ sung công cụ.** Những công cụ hỗ trợ Claude hoàn thành mục tiêu sẽ giảm bớt rất nhiều công sức trao đổi qua lại. Ví dụ, nếu bạn đang xây dựng giao diện web (web UI), hãy cài đặt tiện ích mở rộng Claude in Chrome để Claude Code có thể điều khiển tab trình duyệt và kiểm thử trực tiếp giao diện.

![The Claude in Chrome extension page in the Chrome Web Store](https://academy.claude.com/assets/media/bf3b9eb343e3a61fbd3b6a12ad8f99f1ca989cc945977f386cc92771c4c516ff.jpg)

- **Kèm theo bộ kiểm thử (test suite).** Hãy cung cấp cho Claude một bộ test để nó có thể liên tục đối chiếu và xác thực. Claude thậm chí có thể tự viết test giúp bạn. Trước khi giao việc này cho Claude, hãy đảm bảo các bài test là nguồn chuẩn xác đáng tin cậy để tránh kết quả dương tính giả (false positives).

**Mẹo nhỏ:** Nếu bạn thấy Claude liên tục gặp lại cùng một lỗi, hãy yêu cầu nó lưu cách xử lý vào file CLAUDE.md.

## Commit

Sau khi bạn đã tự kiểm thử các thay đổi và hài lòng với kết quả, đã đến lúc push code của bạn. Trước khi commit, hãy chạy một **subagent code reviewer** để rà soát lại công việc. Một subagent sẽ nhìn nhận codebase với góc nhìn mới mẻ — không bị ảnh hưởng bởi định kiến mà agent chính có thể mang theo từ phiên làm việc.

![A code-reviewer subagent running in Claude Code, reading files and reviewing recent changes](https://academy.claude.com/assets/media/71eb4af72cb615f1a63b92a46be9b1a37518b35ea2592b1a12e0b8525b929ad5.jpg)

Sau đó, hãy để Claude tạo một commit message theo đúng phong cách của bạn. Cứ lặp lại quy trình này cho các lần tiếp theo.

## Tóm tắt

Để làm việc hiệu quả với Claude Code, hãy tuân thủ quy trình Explore, Plan, Code và Commit:

- **Explore** cung cấp cho Claude ngữ cảnh liên quan mà nó cần cho dự án của bạn.

- **Plan** tạo ra một kế hoạch hành động để Claude dựa vào đó đánh giá mức độ thành công.

- **Code** là quá trình phối hợp qua lại giữa bạn và Claude trước khi chốt lại kết quả cuối cùng.

- **Commit** giúp bạn rà soát và push code để sẵn sàng bắt tay vào tính năng tiếp theo.

---

## Phụ đề / Lời giảng Video

Đính chính: Trong video có nói chọn "approve", nhưng thực tế không có tùy chọn nào tên như vậy. Phần chữ nằm trong dấu ngoặc vuông ở mốc 1:12 và 1:18 dùng để đính chính lại nội dung trong video.

Nếu có một điều bạn nên ghi nhớ nhất về Claude Code, hãy nhớ quy trình này: Explore, plan, code và commit. Nếu thiếu bước này, hầu hết mọi người sẽ nhảy thẳng vào việc yêu cầu Claude viết code, dẫn đến việc phải sửa sai và điều chỉnh hướng đi nhiều hơn về sau.

Cách nhanh nhất để xử lý bước một và bước hai là dùng Plan mode. Với Plan mode, Claude không thể chỉnh sửa file. Nó chỉ đọc file để nghiên cứu cách thức triển khai. Để vào Plan mode, bạn nhấn Shift và Tab cho đến khi thấy chữ plan mode ngay bên dưới ô nhập văn bản. "Tôi cần thêm tính năng chuyển đổi WebP vào pipeline tải ảnh lên của chúng ta. Hãy tìm hiểu xem bước này nên diễn ra ở đâu trong pipeline, chúng ta có cần thêm dependency mới nào không và nên tiếp cận như thế nào." Và Claude sẽ đọc các file liên quan, tìm kiếm trên web rồi đưa cho bạn một kế hoạch hành động. Hãy nhớ xem xét lại và xác định xem kế hoạch đó có đáp ứng tiêu chí của bạn không. Nếu chưa, bạn có thể yêu cầu Claude bổ sung hoặc chỉnh sửa một số phần. Tuyệt vời. Và ngay tại đây chính là lúc tốt nhất để điều chỉnh hướng đi vì chưa có dòng code nào được viết ra. Bạn cũng có thể dùng tính năng Explore mà không cần vào Plan mode, chỉ bằng cách yêu cầu Claude khám phá codebase của bạn.

Bây giờ, khi kế hoạch đã ổn, bạn có thể chọn [một trong các tùy chọn "Yes"] để chấp nhận kế hoạch và để Claude xử lý toàn bộ các đầu việc đã liệt kê. [Tùy chọn bạn chọn sẽ thiết lập để Claude hỏi trước mỗi lần chỉnh sửa, hoặc chạy ở chế độ Auto mode, hoặc Auto-accept các chỉnh sửa file nếu bạn chưa có Auto mode.] Claude sẽ cố gắng hết sức để xử lý sự cố trong codebase của bạn trước khi coi kế hoạch là hoàn tất, nhưng đôi lúc bạn vẫn sẽ cần điều chỉnh lại hướng đi. Đây là lợi ích của việc dùng Plan mode, bởi sau khi hoàn thành kế hoạch, chúng ta cũng có đầy đủ ngữ cảnh về quá trình đi đến kết quả để tiếp tục định hướng cho quyết định tiếp theo của Claude.

Để Claude có thể tự tin vào kết quả của mình, nó phải biết rõ thế nào là đúng. Khi viết kế hoạch, hãy nêu rõ điều này. Việc bổ sung các công cụ giúp Claude hoàn thành mục tiêu sẽ giảm bớt rất nhiều công sức trao đổi qua lại. Ví dụ, nếu bạn đang xây dựng web UI, hãy đảm bảo bạn đã cài tiện ích mở rộng Claude in Chrome để Claude Code có thể điều khiển một tab và kiểm thử giao diện trước khi đánh dấu hoàn thành. Trong dự án của bạn, hãy đưa vào một bộ kiểm thử (test suite) để Claude có thể liên tục xác thực. Claude thậm chí có thể tự viết test giúp bạn. Trước khi giao việc này cho Claude, hãy đảm bảo các bài test là nguồn chuẩn xác đáng tin cậy cho bạn và đội ngũ nhằm tránh các kết quả dương tính giả. Một mẹo nhỏ: nếu bạn thấy Claude cứ liên tục vướng vào cùng những lỗi tương tự, hãy yêu cầu Claude lưu cách giải quyết vào file CLAUDE.md của mình.

Giờ thì sau khi bạn đã tự kiểm thử và hài lòng với kết quả, đã đến lúc push code. Một mẹo nhỏ trước khi commit là hãy chạy một subagent code reviewer để kiểm tra lại code của bạn. Sau đó, bạn nhờ Claude tạo một commit message theo phong cách của bạn. Cứ tiếp tục lặp lại quy trình như vậy.

Nếu bạn muốn làm việc hiệu quả với Claude Code, hãy tuân theo quy trình explore, plan, code và commit. Bước khám phá (Explore) sẽ cung cấp ngữ cảnh liên quan mà Claude cần cho dự án của bạn. Bước lập kế hoạch (Plan) sẽ tạo ra một kế hoạch hành động để Claude dựa vào đó đánh giá xem mình đã hoàn thành tốt hay chưa. Bước viết code (Code) là quá trình phối hợp qua lại giữa bạn và Claude trước khi chốt lại kết quả cuối cùng của kế hoạch. Bước commit (Commit) giúp bạn rà soát và push code để có thể bắt đầu triển khai tính năng tiếp theo.
