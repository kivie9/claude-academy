# 1.2 — Cách Claude Code hoạt động

- **Khóa học:** Claude Code 101 · **Chương 1:** Claude Code là gì?
- **Link bài học gốc:** https://academy.claude.com/courses/claude-code-101/how-claude-code-works
- **Bản tiếng Anh gốc:** [`02-how-claude-code-works.en.md`](./02-how-claude-code-works.en.md)

---

### Cách Claude Code hoạt động

Claude Code khác với các ứng dụng chat thông thường. Việc hiểu cách công cụ này vận hành bên dưới sẽ giúp bạn sử dụng nó hiệu quả hơn.

## Agentic Loop

Cách dễ hiểu nhất để hình dung về Claude Code là thông qua **agentic loop** (vòng lặp tác tử):

- Bạn nhập một prompt vào Claude Code.

- Claude thu thập ngữ cảnh cần thiết bằng cách tương tác với model; model sẽ trả về văn bản hoặc một tool call mà Claude Code có thể thực thi.

- Nó thực hiện hành động — ví dụ như chỉnh sửa file hoặc chạy một câu lệnh.

- Nó kiểm tra lại kết quả và xác định xem kết quả đó có đáp ứng đúng mục tiêu ban đầu trong prompt của bạn hay không.

- Nếu đạt yêu cầu, Claude sẽ kết thúc và chờ prompt tiếp theo. Nếu chưa, nó sẽ quay lại vòng lặp và thử lại cho đến khi kết quả hoàn chỉnh và có thể kiểm chứng được.

Trong suốt vòng lặp này, bạn có thể bổ sung ngữ cảnh, ngắt giữa chừng hoặc điều hướng để dẫn dắt model đi đúng hướng tới mục tiêu của mình.

![Diagram of the agentic loop: Your prompt flows into the loop of Gather context, Take action, and Verify results, with the ability to interrupt, steer, or add context at any point](https://academy.claude.com/assets/media/141ad1329bacde1d351f9078f8b1aeafecea0340c110721031060f1b11ec46a1.jpg)

## Ngữ cảnh (Context)

Claude có một **context window** (cửa sổ ngữ cảnh) quy định lượng thông tin từ cuộc hội thoại, nội dung file, kết quả đầu ra của câu lệnh và nhiều dữ liệu khác mà nó có thể lưu trữ và tham chiếu. Khi chạm đến giới hạn này, Claude Code sẽ nén (compact) cuộc hội thoại — tự động xác định phần nào có thể loại bỏ hoặc tóm tắt lại để đưa context window trở về mức dung lượng khả dụng.

## Công cụ (Tools)

Các công cụ (tools) là xương sống trong cách thức hoạt động của agent. Hầu hết các trợ lý AI chỉ đơn thuần nhận đầu vào là văn bản và trả về văn bản. Tool cho phép Claude Code tự quyết định *khi nào* cần thực thi mã để tiến gần hơn tới việc hoàn thành tác vụ. Đó có thể là công cụ đọc file, công cụ tìm kiếm web hoặc vô số khả năng khác. Claude Code sử dụng khả năng hiểu ngữ nghĩa để xác định thời điểm gọi một tool và cách tận dụng kết quả trả về.

## Quyền hạn (Permissions)

Claude Code có một số chế độ phân quyền:

- **Manual:** Claude sẽ xin phép bạn một cách rõ ràng trước khi chỉnh sửa file hoặc chạy bất kỳ lệnh shell nào.

- **Auto-accept:** Các file được chỉnh sửa mà không cần hỏi lại, và các lệnh hệ thống tập tin phổ biến như `mkdir`, `mv` và `rm` cũng chạy tự động không cần xin phép. Các lệnh khác vẫn yêu cầu bạn phê duyệt.

- **Plan mode:** Claude đọc file và chạy các lệnh shell để khám phá codebase mà không chỉnh sửa file mã nguồn của bạn, đồng thời tổng hợp một kế hoạch hành động trước khi bắt tay vào thực hiện.

- **Auto mode:** Claude làm việc liên tục mà không hiện các thông báo xin phép thường xuyên, trong khi một bộ phân loại chạy ngầm để kiểm tra phần lớn hành động nhằm chặn những thao tác không thể đảo ngược, có tính phá hủy hoặc tác động ra ngoài môi trường của bạn. Khi một hành động bị chặn, Claude thường sẽ tìm cách tiếp cận an toàn hơn hoặc hỏi xin sự chấp thuận của bạn.

Chế độ mặc định khi bắt đầu một phiên làm việc mới sẽ phụ thuộc vào phiên bản Claude Code và phần cài đặt của bạn.

![Claude Code asking for permission before running a bash command](https://academy.claude.com/assets/media/8d2d1170d15c7ba9eed77d9ec83eec23486de420931ab4901a67b771f9cbb4b7.jpg)

Tất cả những thiết lập này đều có thể được cấu hình trong file cài đặt của bạn. Hãy thận trọng khi bỏ qua bước kiểm tra quyền — việc cho phép Claude Code toàn quyền chạy lệnh đồng nghĩa với việc một sai sót sẽ khó bị phát hiện kịp thời trước khi sự cố xảy ra.

## Tóm tắt

Claude Code kết hợp nhiều khái niệm agentic: một agentic loop, context window được quản lý tự động, hệ thống tools và cơ chế phân quyền linh hoạt — tất cả ngay bên trong terminal của bạn. Nó có thể đọc codebase, trực tiếp hành động và tự kiểm chứng kết quả công việc của mình. Đó chính là điều tạo nên sự khác biệt căn bản so với một cửa sổ chat thông thường.

---

## Phụ đề / Lời giảng Video

Đính chính: Video nói rằng mọi lệnh shell đều yêu cầu xin phép. Thực tế một số lệnh không cần. Các nội dung trong ngoặc vuông tại mốc 1:54 và 2:04 là phần đính chính lại lời thoại trong video.

Chúng ta đều biết Claude Code khác với các ứng dụng chat thông thường, nhưng cụ thể nó hoạt động như thế nào? Cách tốt nhất để giải thích về Claude Code là thông qua agentic loop (vòng lặp tác tử).

Bạn nhập một prompt vào Claude Code. Sau đó, Claude Code sẽ thu thập ngữ cảnh cần thiết để hoàn thành prompt của bạn bằng cách tương tác với model; model sẽ trả về văn bản hoặc một tool call mà Claude Code có thể thực thi. Tiếp theo, nó thực hiện hành động — chẳng hạn như chỉnh sửa file hoặc chạy một câu lệnh. Cuối cùng, nó kiểm tra các kết quả đó và xác định xem chúng có đạt được mục tiêu ban đầu mà prompt của bạn đặt ra hay không. Nếu đạt, Claude sẽ hoàn tất và chờ prompt tiếp theo. Còn nếu chưa, Claude sẽ quay lại và chạy lại vòng lặp cho đến khi kết quả hoàn chỉnh và có thể kiểm chứng được. Trong suốt vòng lặp này, bạn hoàn toàn có thể bổ sung ngữ cảnh, ngắt giữa chừng hoặc điều hướng để dẫn dắt model đi tới mục tiêu cuối cùng của mình.

Claude có một context window (cửa sổ ngữ cảnh) quy định lượng thông tin từ cuộc hội thoại, nội dung file, kết quả đầu ra của câu lệnh và nhiều dữ liệu khác mà nó có thể lưu trữ và tra cứu lại. Khi bạn chạm ngưỡng giới hạn đó, Claude Code sẽ nén cuộc hội thoại — tự động xác định những gì có thể loại bỏ khỏi context window và những gì có thể tóm tắt lại để giảm dung lượng context window xuống.

Các công cụ (tools) là xương sống trong cách thức hoạt động của agent. Hiện nay, hầu hết các trợ lý AI chỉ đơn thuần nhận văn bản đầu vào và xuất văn bản đầu ra, không có bước nào ở giữa. Tool cho phép Claude Code và các agent khác tự quyết định khi nào cần thực thi mã để tiến gần hơn tới việc hoàn thành tác vụ. Ví dụ như công cụ Đọc File (Read File Tool) hay công cụ Tìm kiếm Web (Search Web Tool). Claude Code sử dụng tìm kiếm ngữ nghĩa để xác định khi nào cần gọi một tool và lấy kết quả đầu ra từ nó.

Claude Code cũng có các chế độ phân quyền. [Ở chế độ Manual,] nó phải xin phép bạn một cách rõ ràng trước khi chỉnh sửa file hoặc chạy lệnh shell[, ngoại trừ một tập hợp các lệnh chỉ đọc tích hợp sẵn như ls và git status]. Bạn có thể nhấn Shift và Tab để chuyển đổi qua lại giữa các chế độ. Auto-accept sẽ chỉnh sửa file mà không cần hỏi [và chạy các lệnh hệ thống tập tin phổ biến như mkdir, mv và rm, trong khi các lệnh khác vẫn hỏi ý kiến như ở chế độ Manual]. Plan Mode sử dụng các công cụ chỉ đọc để giúp tổng hợp kế hoạch hành động trước khi bắt đầu. Bạn nên thận trọng khi bỏ qua bước kiểm tra quyền. Việc trao cho Claude Code toàn quyền chạy lệnh đồng nghĩa với việc một sai sót có thể khó bị phát hiện hơn trước khi sự cố thực sự xảy ra.

Claude Code hoạt động bằng cách kết hợp nhiều khái niệm agentic khác nhau — gồm agentic loop, context window được quản lý tự động, hệ thống tools và cơ chế phân quyền có thể tùy chỉnh — ngay trong terminal của bạn. Nó có thể đọc codebase, trực tiếp hành động và tự kiểm chứng công việc của chính mình; điều đó tạo nên sự khác biệt căn bản so với một cửa sổ chat.
