# 4.1 — Kiểm chứng để tin cậy: Xác minh các phiên chạy không giám sát

- **Khóa học:** Claude Code thực chiến · **Chương 4:** Kiểm chứng và chia sẻ
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-code-in-action/486938
- **Bản tiếng Anh gốc:** [`01-trust-it-verifying-unsupervised-runs.en.md`](./01-trust-it-verifying-unsupervised-runs.en.md)

---

Bạn giao cho Claude một tác vụ và để nó tự chạy mà không theo sát từng bước. Giờ nó báo đã xong. Trước khi đưa thành quả đó vào sử dụng, bạn cần một cách để kiểm tra những gì mình đã không trực tiếp giám sát. Chính bước kiểm tra đó mới giúp bạn yên tâm giao việc cho Claude Code chạy tự động.

Ý tưởng ở đây rất đơn giản: mức độ xác minh phải tương xứng với mức độ tự do bạn đã trao cho phiên chạy. Nếu bạn theo dõi từng dòng thông báo chạy qua trong một phiên ngắn, chỉ cần lướt nhanh là đủ. Nhưng với một phiên chạy không người giám sát, hay một job kích hoạt trong hệ thống tích hợp liên tục (CI) mà không có ai trực tiếp kiểm soát, bạn cần một quy trình kiểm tra thực sự nghiêm túc. Vì không ai tận mắt chứng kiến những gì đã diễn ra, bạn buộc phải rà soát lại mọi thứ sau khi phiên chạy kết thúc.

Hãy hình dung thế này: bạn càng ít theo dõi trong lúc chạy, bạn càng phải xác minh kỹ sau khi xong.

## Duy trì auto mode cho các phiên chạy không giám sát

Khi một phiên chạy diễn ra không có người giám sát tại nơi làm việc, hãy giữ nó ở auto mode thay vì bỏ qua bước cấp quyền. Trong auto mode, bộ phân loại (classifier) vẫn rà soát hầu hết các hành động để phát hiện rủi ro nguy hiểm. Đó là lớp bảo vệ rất đáng để duy trì.

Nhưng hãy hiểu rõ giới hạn của lớp bảo vệ đó. Bộ phân loại không bao giờ đánh giá xem code có thực sự đúng logic hay không — nó chỉ gắn cờ những hành động nguy hiểm. Vì vậy, tiêu chuẩn xác minh của bạn vẫn không hề giảm bớt. Hãy đặt ngưỡng kiểm tra tương ứng với mức độ thiếu giám sát của phiên chạy.

## Bắt đầu từ bản diff, đừng bắt đầu từ phần tóm tắt

Đừng vội đọc bản tóm tắt của Claude về những gì nó đã làm. Hãy bắt đầu trực tiếp từ chính bản diff.

- Chạy `/code-review` để rà soát toàn bộ các thay đổi và đánh dấu các vấn đề tiềm ẩn.

- Sau đó tự mình kiểm tra kỹ `git diff`.

Cái bẫy nằm ở chỗ bản tóm tắt trông rất gọn gàng và hợp lý, nhưng trong diff thực tế lại động chạm vào một file mà bạn hoàn toàn không ngờ tới. Bản tóm tắt sẽ không nói cho bạn biết điều đó, nhưng diff thì có.

Vì vậy, hãy đọc kỹ những gì đã thay đổi. Trước tiên hãy xem các file nằm trong kế hoạch, rồi kiểm tra xem có thay đổi nào lọt ra ngoài phạm vi đó không. Một báo cáo viết mượt mà không đồng nghĩa với code sạch và chuẩn.

## Biến test thành chốt chặn thực sự, không phải lời hứa suông

Thước đo thực sự cho một phiên chạy không giám sát là các bài test có pass hay không, và liệu Claude có thực sự chạy chúng hay chỉ nói suông rằng mình đã chạy. Đừng phó mặc điều đó cho niềm tin. Hãy gắn nó thành một hook để Claude không thể bỏ qua.

Một vài hook sau sẽ đảm nhiệm tốt việc này:

- Một **stop hook** chạy bộ test của bạn và từ chối kết thúc lượt chạy nếu có test thất bại.

- Một **post-tool-use hook** thực hiện lint và kiểm tra kiểu dữ liệu (type check) sau mỗi lần chỉnh sửa.

Chi tiết mấu chốt nằm ở exit code (mã thoát). Một hook thoát với `exit 2` sẽ đẩy thẳng thông báo lỗi ngược lại cho Claude. Claude đọc lỗi đó và tự sửa mà không cần bạn nhắc. Tuyệt vời nhất là bước kiểm tra này luôn tự động kích hoạt ở mọi phiên chạy, bất kể bạn có nhớ yêu cầu hay không.

## Tham khảo một góc nhìn thứ hai hoàn toàn khách quan

Quy trình review code bằng subagent mà bạn thường chạy trước khi tạo pull request cũng áp dụng hiệu quả ở đây. Hãy trỏ nó vào kết quả của phiên chạy không giám sát.

Hãy mở một phiên mới hoặc gọi một subagent độc lập để review phần code đã thay đổi mà không mang theo bất kỳ ngữ cảnh nào về quá trình viết code trước đó. Vì không bị ràng buộc bởi hướng tiếp cận ban đầu, nó sẽ phát hiện ra những điểm mà phiên chạy gốc đã tự thuyết phục mình cho qua. Một người review thứ hai với cái nhìn hoàn toàn mới sẽ tìm thấy những lỗi mà tác giả đã vô tình hợp lý hóa.

## Tổng kết lại

Hãy kiểm tra kỹ lưỡng tương xứng với mức độ bạn thả tay không giám sát:

- Tự mình đọc kỹ bản diff.

- Biến bộ test thành một hook làm chốt chặn kết thúc lượt chạy.

- Xác minh các phiên chạy headless thông qua kết quả JSON và exit code của chúng.

- Nhờ một góc nhìn thứ hai khách quan đánh giá lại bất kỳ thay đổi nào quan trọng.

Làm được như vậy, việc "Claude tự xử lý trong lúc tôi không để mắt tới" sẽ không còn là chuyện phải đặt cược bằng niềm tin nữa.
