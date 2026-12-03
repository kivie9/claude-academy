# 4.1 — Mở rộng phạm vi công việc Claude đảm nhận

- **Khóa học:** Giới thiệu về Claude Tag · **Chương 4:** Mở rộng phạm vi đảm nhận của Claude sang các tác vụ lớn và công việc liên tục
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-claude-tag/expand-what-claude-owns
- **Bản tiếng Anh gốc:** [`01-expand-what-claude-owns.en.md`](./01-expand-what-claude-owns.en.md)

---

## Tổng hợp giá trị của các tính năng này

Trong suốt khóa học này, bạn đã liên tục giúp Claude hiểu sâu hơn về công việc của mình.

- [Connections](https://claude.com/docs/claude-tag/concepts/glossary#connection) cho Claude biết nhóm của bạn đang dùng những công cụ nào và nguồn thông tin nào sẵn có ([bài 3](/courses/introduction-to-claude-tag/claude-in-a-public-channel)).

- Các điều chỉnh thông qua [memory](https://claude.com/docs/claude-tag/users/memory) (bộ nhớ) và [channel instructions](https://claude.com/docs/claude-tag/users/good-habits#configure-claude-for-a-channel) (hướng dẫn cho kênh) đã dạy Claude cách tư duy của nhóm bạn ([bài 6](/courses/introduction-to-claude-tag/refine-claudes-learning-through-feedback)).

- [Untagged replies](https://claude.com/docs/claude-tag/users/when-claude-responds) (phản hồi không cần gắn thẻ) đã dạy Claude khi nào cần chủ động hành động ([bài 7](/courses/introduction-to-claude-tag/proactivity-let-claude-reply-without-being-tagged)).

- [Routines](https://claude.com/docs/claude-tag/users/proactivity) (quy trình tự động) đã dạy Claude khi nào cần tự bắt đầu công việc mà không cần được yêu cầu ([bài 8](/courses/introduction-to-claude-tag/put-recurring-work-on-a-schedule)).

Kết hợp lại, những tính năng này cung cấp cho Claude ngữ cảnh của nhóm bạn, cho phép đồng nghiệp định hướng cách Claude làm việc và giúp Claude duy trì công việc hướng tới một mục tiêu trong nhiều tuần, thay vì chỉ xử lý từng yêu cầu đơn lẻ.

Bạn có thể xem hầu hết các tính năng này trên trang Configure của kênh, được mở từ liên kết Configure bên dưới bất kỳ phản hồi nào của Claude. Mỗi kênh đều có trang cấu hình riêng. Bất kỳ thành viên chính thức nào của kênh đã đăng nhập vào tài khoản Claude của tổ chức đều có thể mở trang này; những gì bạn có thể thay đổi tại đây phụ thuộc vào cách tổ chức của bạn thiết lập. Các Routines nằm ở tab Scheduled tasks trên trang đó. Hãy nhấp để xem qua trang này tại đây:

## Từ những tác vụ đơn lẻ đến một công việc liên tục

Claude có thể vận hành độc lập trên nhiều kênh, xử lý những công việc mà trước đây đòi hỏi bạn phải gửi prompt lặp đi lặp lại. Khi có Claude hiện diện ở nhiều kênh với nhiều tác vụ chạy song song, bạn có thể giao việc và điều phối ở quy mô một nhóm thay vì từng tác vụ một.

Theo thời gian, khi bạn kiểm chứng nhiều hơn kết quả làm việc của Claude và bắt đầu tin tưởng vào đầu ra của nó, bạn có thể giao cho Claude những phần việc lớn hơn hoặc các dự án đòi hỏi sự liên tục và khả năng ra quyết định nhiều hơn.

Vai trò của bạn sẽ chuyển từ chỉ đạo từng tác vụ sang đặt mục tiêu và định hướng các dự án lớn hơn. Bạn chỉ cần thiết lập tiêu chuẩn một lần, Claude sẽ xử lý các trường hợp thường lệ, và bạn chỉ rà soát những quyết định thực sự quan trọng. Lúc này, giới hạn nằm ở sự chú ý của bạn, vì vậy hãy yêu cầu Claude gom nhóm các câu hỏi lại và đính kèm phương án đề xuất cho từng quyết định. Đây chính là cách các nhóm tại Anthropic làm việc: giao việc trong phạm vi ranh giới rõ ràng, giữ lại quyền phán đoán của con người cho những quyết định cần thiết, và cải thiện hệ thống khi Claude học được cách làm việc hiệu quả ([Building effective human-agent teams](https://claude.com/blog/building-effective-human-agent-teams)).

## Thực hành

### Bàn giao một công việc liên tục

Trong một kênh dành cho công việc này · diễn ra liên tục; kiểm tra lần đầu sau vài ngày

Hãy chọn một đầu việc bạn cần duy trì ổn định theo thời gian, chẳng hạn như một đợt ra mắt sản phẩm, một chuỗi quyết định hoặc một tài nguyên mà mọi người phụ thuộc vào. Với một đợt ra mắt sản phẩm, điều đó có nghĩa là Claude sẽ theo dõi bảng theo dõi (tracker) và các kênh, tìm hiểu nguyên nhân khiến công việc bị tắc nghẽn, phát hiện những gì còn thiếu và mang đến cho bạn những quyết định mà chỉ bạn mới có thể đưa ra.

- Dành riêng một kênh cho công việc: tạo hoặc chọn một kênh nơi công việc này diễn ra; cả bạn và Claude đều sẽ đăng bài tại đó.

- Kết nối những gì Claude cần đọc: bảng theo dõi, các kênh nơi công việc diễn ra, các tài liệu lưu lại quyết định ([bài 3](/courses/introduction-to-claude-tag/claude-in-a-public-channel)). Hãy hỏi `what can you access from here?` để xác nhận.

- Cho Claude biết mục tiêu, phạm vi công việc nó đảm nhận và những quyết định cần hỏi lại bạn: mục tiêu chính là [kim chỉ nam](https://claude.com/blog/building-effective-human-agent-teams) (north star) của kênh — một kết quả đo lường được do con người đặt ra. Khi có mục tiêu để hướng tới, Claude có thể chủ động đề xuất công việc chứ không chỉ phản hồi khi có sự cố tắc nghẽn. Hãy đưa nội dung tương tự như sau vào tin nhắn gửi Claude: "Mục tiêu: chúng ta ra mắt vào ngày 14 tháng 10 mà không còn vướng mắc nào chưa được giải quyết. Bạn chịu trách nhiệm giữ cho tiến độ không bị tắc nghẽn cho đến lúc đó. Hãy đọc bảng theo dõi mà mọi người phụ thuộc vào. Với một đợt ra mắt sản phẩm, điều đó có nghĩa là Claude sẽ theo dõi bảng theo dõi và các kênh, tìm hiểu nguyên nhân khiến công việc bị tắc nghẽn, phát hiện những gì còn thiếu và mang đến cho bạn những quyết định mà chỉ bạn mới có thể đưa ra.

- Dành riêng một kênh cho công việc: tạo hoặc chọn một kênh nơi công việc này diễn ra; cả bạn và Claude đều sẽ đăng bài tại đó.

- Kết nối những gì Claude cần đọc: bảng theo dõi, các kênh nơi công việc diễn ra, các tài liệu lưu lại quyết định ([bài 3](/courses/introduction-to-claude-tag/claude-in-a-public-channel)). Hãy hỏi `what can you access from here?` để xác nhận.

- Cho Claude biết mục tiêu, phạm vi công việc nó đảm nhận và những quyết định cần hỏi lại bạn: mục tiêu chính là [kim chỉ nam](https://claude.com/blog/building-effective-human-agent-teams) (north star) của kênh — một kết quả đo lường được do con người đặt ra. Khi có mục tiêu để hướng tới, Claude có thể chủ động đề xuất công việc chứ không chỉ phản hồi khi có sự cố tắc nghẽn. Hãy đưa nội dung tương tự như sau vào tin nhắn gửi Claude: "Mục tiêu: chúng ta ra mắt vào ngày 14 tháng 10 mà không còn vướng mắc nào chưa được giải quyết. Bạn chịu trách nhiệm giữ cho tiến độ không bị tắc nghẽn cho đến lúc đó. Hãy đọc bảng theo dõi và các kênh này. Khi có điểm tắc nghẽn, hãy xác định xem chúng ta đang thiếu thông tin hay cần một quyết định. Tự tìm lấy thông tin nếu cần. Chỉ gửi cho tôi những vấn đề liên quan đến phạm vi, tiến độ hoặc các sự đánh đổi thực sự, gom lại thành hai lần mỗi tuần."

- Điều chỉnh Claude trong quá trình làm việc: khi Claude phát hiện được thông tin hữu ích hoặc bỏ sót điều gì đó, hãy phản hồi ngay trong thread và lưu lại quy chuẩn đó ([bài 6](/courses/introduction-to-claude-tag/refine-claudes-learning-through-feedback)).

Hoàn thành khi: tin nhắn giao quyền phụ trách đã được đăng trong kênh, Claude đã tự hành động dựa trên đó ít nhất một lần mà không cần bạn nhắc, và đã chuyển cho bạn một quyết định thay vì tự ý quyết.

## Trước khi chuyển sang phần tiếp theo

Điểm cốt lõi cần nhớ: mở rộng sự tin tưởng từng bước một, theo từng loại tác vụ — từ những tác vụ bạn tự kiểm tra sang một công việc liên tục do Claude vận hành, với ranh giới rõ ràng về những quyết định nào cần chuyển lại cho bạn.

Sau khi thực hành: Bạn sẽ viết ra được một trách nhiệm công việc liên tục cho Claude trong một kênh mà nó có quyền đọc, bao gồm những gì Claude tự quyết định và những gì nó cần báo cáo lại cho bạn.
