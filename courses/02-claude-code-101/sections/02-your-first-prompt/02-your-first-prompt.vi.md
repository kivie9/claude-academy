# 2.2 — Prompt đầu tiên của bạn

- **Khóa học:** Claude Code 101 · **Chương 2:** Prompt đầu tiên của bạn
- **Link bài học gốc:** https://academy.claude.com/courses/claude-code-101/your-first-prompt
- **Bản tiếng Anh gốc:** [`02-your-first-prompt.en.md`](./02-your-first-prompt.en.md)

---

### Prompt đầu tiên của bạn

Bạn trò chuyện với Claude Code giống như với bất kỳ trợ lý AI nào khác. Khi nhập prompt, có một vài điều bạn nên cân nhắc để vừa bảo vệ chính mình vừa giúp mọi thứ diễn ra thuận lợi hơn.

## Chọn chế độ cấp quyền

Bạn có thể chọn mức độ giám sát khi Claude làm việc. Nhấn `Shift + Tab` để chuyển đổi lần lượt giữa các chế độ.

- **Manual mode:** Claude sẽ xin phép bạn mỗi khi muốn chỉnh sửa file hoặc chạy lệnh.

- **Auto-accept mode:** Các thao tác chỉnh sửa file và những lệnh hệ thống tập tin phổ biến như `mkdir`, `mv` và `rm` được tự động phê duyệt, nhưng các lệnh khác vẫn cần bạn cấp quyền.

- **Auto mode:** Claude làm việc mà không hiển thị các thông báo xin phép thường lệ, trong khi một lớp kiểm tra an toàn chạy nền sẽ sàng lọc phần lớn hành động; khi có thao tác bị chặn, Claude thường tìm cách tiếp cận an toàn hơn hoặc hỏi bạn để được thông qua.

Không có lựa chọn nào là đúng hay sai — hãy chọn chế độ mà bạn cảm thấy thoải mái nhất.

![Claude Code in auto-accept mode, reading files and working through a task](https://academy.claude.com/assets/media/03c5a203be29e0bc03bd7b3fd14794232c15a9a6e1ecf583dcf6372ead0afab5.jpg)

## Plan Mode

Trong menu `Shift + Tab` có **Plan Mode** (Chế độ lập kế hoạch). Plan mode tiếp nhận prompt của bạn, sau đó đọc các file và chạy lệnh shell để phân tích codebase cũng như nghiên cứu phương án triển khai bạn đề xuất mà không chỉnh sửa các file mã nguồn. Trong quá trình đó, Claude sẽ đặt câu hỏi để làm rõ những điểm cần thiết, rồi trả về một kế hoạch chi tiết sẵn sàng để thực thi.

Plan mode rất phù hợp để lên kế hoạch cho những thay đổi phức tạp hoặc thực hiện review code an toàn. Nhiều lúc bạn sẽ yêu cầu Claude xử lý các bước triển khai nhiều giai đoạn để hoàn thiện một tính năng, và đây chính là thế mạnh nổi bật của Plan Mode.

![Claude Code with plan mode on, showing the status bar indicator](https://academy.claude.com/assets/media/35c731fbc7684c11b8586a029ca4424037845a4f9c37c5cbd5fdb23a088dd530.jpg)

## Ví dụ: Thêm nút chuyển đổi Dark Mode

Hãy cùng xem qua một ví dụ. Giả sử bạn có một ứng dụng cần thêm nút bật/tắt dark mode. Hãy mở thư mục gốc của dự án và chạy `claude`. Nhấn `Shift + Tab` cho đến khi thanh trạng thái hiển thị `plan mode on`, rồi viết một prompt như sau:

Ứng dụng của tôi cần triển khai dark mode cho toàn bộ giao diện. Bạn có thể tạo một nút gạt chuyển đổi trên thanh header để người dùng chuyển qua lại giữa light mode và dark mode không? Tôi cần bạn chọn màu sắc có độ tương phản tốt, phù hợp với giao diện sáng (light theme) hiện có.

[Mở trong Claude Code](claude://code/new?q=My%20app%20needs%20a%20dark%20mode%20implemented%20across%20the%20entire%20app.%20Can%20you%20create%20a%20toggle%20switch%20on%20the%20header%20that%20allows%20a%20user%20to%20toggle%20between%20light%20mode%20and%20dark%20mode%3F%20I%20need%20you%20to%20find%20a%20good%20contrast%20color%20that%20works%20based%20on%20my%20existing%20light%20theme.)

![Entering the dark mode prompt in Claude Code with plan mode enabled](https://academy.claude.com/assets/media/1ce2a4dba2481bee8c10eab409ac797f7ac5df3a7a5fc75541fb25b564e18cb5.jpg)

Hãy để Claude lập kế hoạch. Sau khi xem xét, nếu thấy hợp lý, bạn hãy chấp nhận và để Claude bắt tay vào thực hiện — tùy thuộc vào chế độ cấp quyền đã chọn, Claude có thể hỏi ý kiến bạn trong quá trình làm. Cuối cùng, bạn sẽ thấy chính xác những gì Claude đã thực hiện và cách nó đi đến kết luận.

## Tóm tắt

Khi sử dụng Claude Code, hãy cố gắng mô tả thật chi tiết trong prompt của bạn. Nếu muốn theo sát và kiểm soát từng bước, bạn hoàn toàn có thể làm vậy. Hãy tận dụng Plan Mode để Claude đi sâu vào chi tiết mục tiêu bạn muốn đạt được trước khi thực thi bất kỳ dòng code nào.

---

## Phụ đề / Lời giảng Video

Đính chính: Trong video có nói chế độ Auto Accept sẽ hỏi trước mọi lệnh, nhưng thực tế không phải vậy. Phần nội dung trong ngoặc vuông ở mốc 0:26 đã đính chính lại thông tin này.

Bạn trò chuyện với Claude Code giống như với bất kỳ trợ lý AI nào khác. Khi nhập prompt, có một vài điều bạn nên cân nhắc để vừa bảo vệ bản thân vừa giúp công việc thuận tiện hơn.

Bạn có thể chọn để Claude tự động chấp nhận mọi thay đổi file mà nó đề xuất, hoặc yêu cầu Claude phải xin phép bạn rõ ràng mỗi lần thực hiện. Với tổ hợp phím Shift + Tab, bạn có thể chuyển đổi qua lại giữa hai chế độ. Ở chế độ Auto Accept, Claude sẽ tự động phê duyệt việc chỉnh sửa hoặc tạo file, [cùng các lệnh hệ thống tập tin phổ biến như mkdir, mv và rm. Nó vẫn sẽ hỏi ý kiến với các lệnh khác, ngoại trừ một tập hợp các lệnh chỉ đọc tích hợp sẵn như ls và git status]. Không có cách nào đúng hay sai cả — quan trọng là bạn cảm thấy thoải mái nhất với lựa chọn nào.

Trong menu Shift + Tab này còn có Plan mode. Plan mode sẽ nhận prompt của bạn và sử dụng các công cụ chỉ đọc để phân tích codebase cũng như nghiên cứu phương án triển khai bạn đề xuất. Nó cũng sẽ đặt câu hỏi về những điểm cần làm rõ, sau đó trả về cho bạn một bản kế hoạch chi tiết để có thể thực thi cụ thể hơn. Plan mode rất hiệu quả cho việc lập kế hoạch những thay đổi phức tạp hoặc thực hiện review code an toàn. Rất nhiều lần bạn sẽ cần Claude triển khai một tính năng qua nhiều bước, và đó chính là lúc Plan mode phát huy thế mạnh.

Vậy sao chúng ta không thử ngay nhỉ? Tôi đang có một ứng dụng rất cần nút chuyển đổi dark mode, nên tôi sẽ dùng Claude Code để triển khai giúp mình. Hiện tôi đang ở thư mục gốc của dự án. Tôi sẽ nhấn Shift + Tab vài lần để chuyển sang Plan mode, rồi viết prompt như sau: Ứng dụng của tôi cần triển khai dark mode cho toàn bộ giao diện. Bạn có thể tạo một nút gạt chuyển đổi trên thanh header để người dùng chuyển qua lại giữa light mode và dark mode không? Tôi cần bạn tìm một màu sắc có độ tương phản tốt, phù hợp với giao diện sáng (light theme) hiện tại của tôi.

Giờ hãy để Claude lập kế hoạch. Sau khi xem lại, tôi thấy kế hoạch này khá ổn. Cuối cùng, sau khi hoàn tất, chúng ta có thể thấy rõ ràng từng việc Claude đã làm và cách nó đi đến kết luận. Và giao diện dark mode trông rất đẹp. Tuyệt vời.

Khi dùng Claude Code, hãy cố gắng mô tả thật chi tiết trong prompt của bạn. Nếu muốn tham gia theo sát ở từng bước, bạn hoàn toàn có thể làm điều đó. Hãy sử dụng Plan mode để Claude đi sâu hơn vào từng chi tiết về những gì bạn muốn đạt được trước khi bắt tay vào thực thi kế hoạch.
