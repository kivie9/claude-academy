# 1.1 — Điều hướng các phiên làm việc dài

- **Khóa học:** Claude Code thực chiến · **Chương 1:** Điều hướng công việc
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-code-in-action/486901
- **Bản tiếng Anh gốc:** [`01-steering-long-sessions.en.md`](./01-steering-long-sessions.en.md)

---

Việc prompt Claude để xử lý nhanh một tác vụ nhỏ khá đơn giản: bạn yêu cầu, Claude thực hiện, rồi bạn kiểm tra kết quả. Nhưng những tác vụ dài lại là một câu chuyện khác. Việc refactor trên hàng chục file hay xây dựng một tính năng mới có thể mất hàng giờ. Và bạn càng phải điều hướng Claude nhiều trong suốt quá trình đó, mọi thứ lại càng kéo dài thêm.

Tin vui là bạn có rất nhiều công cụ để hỗ trợ Claude trong những phiên làm việc dài như vậy. Mấu chốt thực ra nằm ở hai thói quen: xác định phạm vi công việc trước khi Claude bắt đầu và điều hướng nó trong khi đang chạy. Hãy cùng đi qua cả hai thói quen này.

## Xác định phạm vi trước bằng Plan mode

Trước khi Claude viết bất kỳ dòng code nào, hãy để nó lập một kế hoạch. Trong Plan mode, Claude sẽ nghiên cứu mà không chỉnh sửa các file mã nguồn của bạn. Nó đọc code, xác định những gì cần thay đổi và đưa cho bạn một bản kế hoạch để rà soát.

Khi nhận được bản kế hoạch đó, hãy thực sự đọc kỹ chứ đừng chỉ lướt qua. Kế hoạch càng chi tiết, bạn sẽ càng ít gặp bất ngờ khi Claude bắt đầu thực thi. Nếu có điểm nào chưa ổn hoặc còn thiếu, cứ yêu cầu Claude bổ sung vào đúng chỗ bạn muốn. Việc tinh chỉnh trên kế hoạch nhanh hơn nhiều so với việc để Claude chạy đại rồi cầu may, để sau đó phải đi dọn dẹp hậu quả.

## Điều hướng trong khi Claude làm việc

Khi Claude đã bắt đầu chạy, bạn có một vài cách để giữ nó đi đúng hướng. Cách đầu tiên là nén ngữ cảnh (compaction).

### Compact

Compact sẽ tóm tắt cuộc hội thoại của bạn, dùng bản tóm tắt đó làm ngữ cảnh mới và xóa các tin nhắn cũ. Việc này giúp giải phóng **context window** (cửa sổ ngữ cảnh) để Claude có thể tiếp tục làm việc. Rủi ro là một thông tin quan trọng nào đó có thể bị bỏ sót trong bản tóm tắt, khiến Claude đi chệch hướng.

Vì vậy, đừng chỉ chạy lệnh `/compact` một mình. Hãy thêm chỉ dẫn phía sau lệnh để cho Claude biết cần tóm tắt như thế nào. Ví dụ, nếu bạn đã debug xong từ trước đó và giờ chỉ quan tâm đến một vài thay đổi về API, hãy nói rõ điều đó:

`/compact Tập trung vào phần triển khai flag --version`

Bất cứ điều gì bạn viết sau lệnh sẽ định hình những nội dung được giữ lại trong bản tóm tắt. Đó chính là tay lái của bạn để điều khiển ngữ cảnh.

### Rewind

Khi Claude đi sai hướng, bạn không cần phải prompt vòng vo để kéo nó quay lại. Rewind giúp bạn quay về checkpoint gần nhất. Mỗi prompt của người dùng đều tạo ra một checkpoint để bạn có thể hoàn nguyên. Để mở menu này, hãy nhấn đúp phím Escape khi ô nhập prompt đang trống.

Từ menu Rewind, bạn sẽ có một vài tùy chọn:

- **Restore code and conversation** - hoàn nguyên cả code lẫn cuộc hội thoại cùng lúc.

- **Restore conversation** - chỉ hoàn nguyên phần trò chuyện.

- **Restore code** - chỉ hoàn nguyên các file.

- **Summarize from here** - tóm tắt mọi thứ sau checkpoint. Rất hữu ích nếu bạn vừa có một đoạn trao đổi bên lề và chỉ muốn giải phóng bớt dung lượng.

- **Summarize up to here** - tóm tắt mọi thứ trước checkpoint. Rất phù hợp khi bạn có một giai đoạn thiết lập dài cần nén gọn lại, nhưng vẫn muốn giữ nguyên vẹn phần triển khai.

## Để Claude chạy tự chủ hơn

Tất cả những cách trên đều giả định rằng bạn đang trực tiếp theo dõi và chỉnh sửa. Nếu muốn Claude hoạt động tự chủ hơn, bạn có thể dùng Goal và Loop.

### Goal

Goal thiết lập một điều kiện hoàn thành. Bạn mô tả trạng thái "xong" trông như thế nào, và Claude sẽ tiếp tục làm việc qua nhiều lượt cho đến khi một trình đánh giá (evaluator) nhanh xác nhận các điều kiện đó đã được đáp ứng. Nó sẽ không dừng lại ngay ở lần đầu tiên tự cho rằng mình đã làm xong.

Ví dụ:

`/goal tất cả bài test trong src/billing đều pass và type checker báo không có lỗi nào`

Để hủy mục tiêu này, hãy chạy `/goal clear`. Có một ràng buộc quan trọng: trình đánh giá chỉ đọc bản ghi hội thoại (transcript). Vì vậy, điều kiện của bạn phải có thể kiểm tra được từ kết quả đầu ra mà Claude thực sự tạo ra, chẳng hạn như kết quả của một lần chạy test.

### Loop

Loop chạy một prompt theo chu kỳ giữa các lượt, có thể là cố định hoặc tự điều chỉnh nhịp độ. Hãy dùng tính năng này để kiểm tra định kỳ một tác vụ bên ngoài, như một lượt chạy CI hoặc quá trình deploy, và hành động khi trạng thái thay đổi.

Để dừng một vòng lặp tự điều chỉnh nhịp độ khi nó đang chờ lượt chạy tiếp theo, hãy nhấn phím Escape. Một vòng lặp theo chu kỳ cố định sẽ tiếp tục chạy cho đến khi bạn yêu cầu Claude hủy hoặc sau 7 ngày.

## Chạy công việc song song với worktrees

Hình ảnh ví von về tay lái từ đầu đến giờ mặc định rằng chỉ có một vô-lăng trên một chiếc xe. Nhưng khi bạn chạy nhiều agent trên cùng một codebase, bạn chắc chắn không muốn có hai vô-lăng trên cùng một xe. Điều đó không an toàn. Hai phiên Claude tranh giành cùng một tập file sẽ dẫn đến xung đột.

Đó là lúc worktree phát huy tác dụng. Thay vì các phiên làm việc giẫm chân lên nhau, mỗi phiên sẽ có một cây thư mục độc lập riêng.

Vì mỗi agent có cây thư mục riêng, chúng không thể ghi đè lên thay đổi của nhau. Khi một phiên kết thúc, một worktree sạch sẽ tự động được xóa bỏ.

Có một file hữu ích bạn nên biết: file `.worktreeinclude` ở thư mục gốc của repository liệt kê các file đang bị git ignore để sao chép vào từng worktree. Điều này rất tiện cho những thứ như file biến môi trường hay cấu hình cục bộ mà bạn cần có trong mọi worktree nhưng không muốn commit vào hệ thống quản lý phiên bản.

## Tổng kết lại

Việc xử lý các phiên làm việc dài với Claude Code gói gọn trong một vài thói quen sau:

- Xác định phạm vi công việc trước, rồi mới điều hướng.

- Định hướng quá trình nén ngữ cảnh để bản tóm tắt giữ lại những gì quan trọng.

- Dùng menu Rewind để chỉnh lại hướng đi khi Claude bị lệch.

- Đặt một Goal khi bạn mô tả được trạng thái "xong" rõ ràng hơn là mô tả từng bước thực hiện.

- Chạy các công việc song song trong các worktree.

Làm được như vậy, bạn có thể yên tâm để phiên làm việc chạy dài mà không cần phải canh chừng từng bước một.
