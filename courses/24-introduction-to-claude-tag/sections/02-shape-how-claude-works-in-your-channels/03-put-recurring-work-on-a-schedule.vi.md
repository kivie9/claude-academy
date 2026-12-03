# 2.3 — Lên lịch cho công việc định kỳ

- **Khóa học:** Giới thiệu về Claude Tag · **Chương 2:** Định hình cách Claude hoạt động trong các channel của bạn
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-claude-tag/put-recurring-work-on-a-schedule
- **Bản tiếng Anh gốc:** [`03-put-recurring-work-on-a-schedule.en.md`](./03-put-recurring-work-on-a-schedule.en.md)

---

Một số công việc cần diễn ra liên tục theo lịch trình bạn chọn mà không cần bạn phải yêu cầu mỗi lần. Đó có thể là báo cáo hằng tuần được tổng hợp từ các công cụ của nhóm, hoặc lượt kiểm tra hằng ngày chỉ đăng thông báo khi có vấn đề cần chú ý.

Claude có thể [chạy các công việc định kỳ dưới dạng routine](https://claude.com/docs/claude-tag/users/proactivity) (tác vụ tự động lặp lại): bạn chỉ cần hướng dẫn một lần về nội dung công việc và thời điểm thực hiện; thay vì chờ được nhắc tên, Claude sẽ tự động chạy theo đúng lịch và đăng kết quả vào kênh.

Các loại [routine](https://claude.com/docs/claude-tag/users/proactivity):

- **Báo cáo hằng tuần hoặc hằng ngày:** Bản tóm tắt trạng thái, tổng hợp các quyết định đã đưa ra, danh sách các đầu việc đang bị chặn hoặc đang chờ xử lý.

- **Giám sát liên tục:** [Theo dõi một kênh](https://claude.com/docs/claude-tag/users/proactivity#watch-channels) hoặc repository để phát hiện các thay đổi cụ thể. Khi tìm thấy thông tin phù hợp, Claude sẽ đăng cảnh báo hoặc bản tóm tắt tại đây.

- **Kiểm tra định kỳ:** Rà soát các đầu việc tồn đọng, gắn cờ những mục quá hạn hoặc có rủi ro, và chỉ ra các xu hướng đáng chú ý.

Thay vì phải tag Claude cho cùng một tác vụ mỗi tuần, bạn chỉ cần thiết lập một lần để công việc tự vận hành mà không cần bạn can thiệp. Claude có thể theo dõi giúp bạn ở những kênh và công cụ mà không ai trong nhóm có thời gian kiểm tra.

## Cách thiết lập một routine

Hãy viết một tin nhắn nêu rõ Claude cần đọc gì, tìm kiếm điều gì, đăng nội dung nào và vào lúc nào. Routine hoạt động với các công cụ đã kết nối với kênh, nên có thể đối chiếu nhiều nguồn và chỉ đăng những gì cần có người xử lý:

@Claude vào 9 giờ sáng các ngày trong tuần, hãy đối chiếu bảng theo dõi onboarding với những gì đã trao đổi trong kênh này ngày hôm qua, và chỉ đăng những mục cần chú ý: mọi việc quá hạn và bất kỳ việc nào được báo trễ trong thread nhưng trên bảng theo dõi vẫn hiển thị là đúng hạn. Nêu tên người phụ trách, gắn link tới tin nhắn liên quan và đề xuất bước tiếp theo. Nếu không có gì cần chú ý thì không đăng gì cả.

Sao chép prompt

Vào những ngày không có biến động, routine này sẽ không đăng gì, nhờ vậy mỗi bài đăng từ nó luôn đồng nghĩa với việc có vấn đề cần xem xét.

Khi kết quả đầu tiên xuất hiện, hãy tag Claude ngay trong thread đó để nêu những điểm bạn muốn điều chỉnh và yêu cầu áp dụng thay đổi cho các lần chạy sau. Hãy xem bài đăng đầu tiên như một bản nháp: tinh chỉnh một chút từ sớm sẽ giúp routine luôn hữu ích và đáng đọc, thay vì trở thành một tin nhắn thừa bị mọi người lướt qua.

## Kiểm tra hoặc thay đổi lịch trình đã đặt

Các routine thuộc về kênh. Mỗi routine sẽ đăng kết quả tại đó để mọi người cùng thấy, và bất kỳ ai trong kênh cũng có thể xem danh sách hoặc chỉnh sửa chúng:

- **Xem danh sách:** hỏi `@Claude what routines do you have set up in this channel?` hoặc gửi lệnh [@Claude !scheduled](https://claude.com/docs/claude-tag/users/commands#list-the-routines-in-a-channel).

- **Thay đổi hoặc tạm dừng:** mô tả thay đổi bạn muốn, chẳng hạn như "tạm dừng bản tổng hợp thứ Hai cho đến khi tôi báo quay lại."

- **Dừng hẳn:** nêu tên routine, chẳng hạn như "dừng báo cáo trạng thái thứ Sáu."

Một routine [vẫn tiếp tục chạy ngay cả khi người thiết lập rời khỏi](https://claude.com/docs/claude-tag/users/proactivity#manage-standing-work) kênh hoặc tổ chức, và bất kỳ ai còn trong kênh đều có thể tạm dừng hoặc dừng hẳn routine đó.

## Thực hành

Thiết lập một tác vụ theo lịch

Sam đã viết tin nhắn dưới đây để thiết lập bài đăng buổi sáng cho nhóm. Claude có thể tự suy luận những phần còn thiếu, nhưng một số chi tiết vẫn nên được nêu rõ để tác vụ chạy theo đúng cách của nhóm thay vì dựa vào phỏng đoán của Claude. Trong các yếu tố dưới đây, yếu tố nào đã được nêu trong tin nhắn và yếu tố nào đang để Claude tự quyết định?

SSam@Claude vào 8 giờ sáng các ngày trong tuần, hãy kiểm tra hàng đợi ticket và lịch trực on-call, rồi đăng xem ai nên nhận xử lý các mục quá hạn, kèm theo link.

- Cho Claude biết khi nào cần chạy Đã bao gồm Chưa bao gồm

- Cho Claude biết cần kiểm tra ở đâu Đã bao gồm Chưa bao gồm

- Cho Claude biết cách xác định những mục được tính Đã bao gồm Chưa bao gồm

- Cho Claude biết cần đăng nội dung gì Đã bao gồm Chưa bao gồm

- Cho Claude biết cần làm gì trong các trường hợp ngoại lệ Đã bao gồm Chưa bao gồm
Kiểm tra

## Thử thực hành

### Lên lịch cho một tác vụ nhỏ

Trong workspace của bạn · 5 phút

- Chọn một việc nhỏ mà bạn vẫn thường yêu cầu hằng tuần.

- Gửi yêu cầu trong một tin nhắn duy nhất: cần đọc gì, cần đăng gì, vào lúc nào (ngày và giờ), [định dạng](https://claude.com/docs/claude-tag/users/good-habits#specify-the-output-format-for-anything-recurring) kết quả, và cần làm gì khi không có gì để báo cáo.

- Hỏi `@Claude what routines do you have set up in this channel?` để xác nhận.

- Khi bài đăng đầu tiên xuất hiện, hãy tag Claude trong thread của bài đăng đó kèm một yêu cầu chỉnh sửa.

**Hoàn thành khi:** danh sách routine hiển thị đúng nội dung bạn muốn, và thread của bài đăng đầu tiên đã ghi nhận chỉnh sửa của bạn.

## Trước khi chuyển sang phần tiếp theo

**Điểm cốt lõi:** công việc lặp lại theo chu kỳ có thể tự chạy mà không cần ai nhắc.

**Sau khi thực hành:** Bạn sẽ có một routine được liệt kê trong kênh, với bài đăng đầu tiên đã được tinh chỉnh ngay từ thread.
