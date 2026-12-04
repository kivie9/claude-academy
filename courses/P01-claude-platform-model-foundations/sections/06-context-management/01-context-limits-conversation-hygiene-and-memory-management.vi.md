# 6.1 — Giới hạn Ngữ cảnh, Vệ sinh Hội thoại & Quản lý Memory

- **Khóa học:** Nền tảng & Hệ thống Model Claude · **Chương 6:** Quản lý Ngữ cảnh
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-platform-model-foundations/486586/scorm/150nrjj19ybs6
- **Bản tiếng Anh gốc:** [`01-context-limits-conversation-hygiene-and-memory-management.en.md`](./01-context-limits-conversation-hygiene-and-memory-management.en.md)

---

*Bài giảng · Quản lý Ngữ cảnh · · · 8 phút*

Lựa chọn model và cấu hình lớp năng lực quyết định Claude làm được gì trong một phiên. Quản lý ngữ cảnh quyết định Claude duy trì phong độ đó được bao lâu. Mỗi cuộc hội thoại với Claude đều có ngân sách bộ nhớ làm việc hữu hạn, và ngân sách này vơi dần khi cuộc trò chuyện dài ra. Quản lý ngữ cảnh có chủ đích giúp phiên làm việc giữ được sự mạch lạc xuyên suốt các công việc dài hoặc phức tạp.

## Context window (cửa sổ ngữ cảnh) nhìn từ góc độ thực tế

Mỗi cuộc hội thoại đều có giới hạn bộ nhớ làm việc. Khi tin nhắn và tài liệu tải lên tích tụ dần, context window của Claude sẽ đầy lên. Khi tiệm cận giới hạn, claude.ai tự động tóm tắt các tin nhắn trước đó để giải phóng chỗ trống (trên các gói trả phí có bật Code Execution), trong khi toàn bộ lịch sử vẫn sẵn sàng để tra cứu. Trên thực tế: một phiên làm việc dài mà bạn đã đưa chỉ dẫn chi tiết trong 10 phút đầu có thể khiến câu trả lời ở phút thứ 90 không còn bám sát các chỉ dẫn đó nữa — không phải vì Claude phớt lờ chúng, mà vì chi tiết bị nén bớt khi ngữ cảnh cũ được tóm tắt lại.

Dấu hiệu cho thấy cuộc trò chuyện cần được can thiệp:

- Claude ngừng tuân theo các chỉ dẫn mà trước đó trong cùng phiên vẫn làm đúng

- Câu trả lời chỉ bám vào lượt trao đổi gần nhất mà không nhắc đến các quyết định hay ngữ cảnh ban đầu

- Độ chính xác suy giảm theo kiểu thiếu hụt ngữ cảnh từ đầu phiên

## Ba cách ứng phó khi ngữ cảnh bị suy giảm

**Khởi tạo lại (Restart).** Bắt đầu một cuộc trò chuyện mới. Các chỉ dẫn cố định và kho tri thức của Project vẫn tự động được giữ nguyên, chỉ có luồng hội thoại cũ là không mang theo. Khởi tạo lại là lựa chọn đúng khi phiên hiện tại đã trôi lệch quá xa khó cứu vãn, hoặc khi bạn bắt đầu một tác vụ mới thực sự tách biệt trong cùng luồng công việc.

**Tóm tắt chuyển tiếp (Summarize).** Trước khi mở cuộc trò chuyện mới, hãy yêu cầu Claude tạo một bản tóm tắt trạng thái hiện tại: các quyết định đã chốt, phần việc đang làm dở và các câu hỏi còn mở. Dán bản tóm tắt đó vào đầu cuộc trò chuyện mới làm ngữ cảnh nền. Cách này giữ được mạch công việc liên tục mà không mang theo một context window đã bị suy giảm chất lượng sang phiên kế tiếp.

**Lưu trữ lâu dài (Persist).** Với những thông tin cần dùng cho mọi phiên làm việc trong tương lai, hãy lưu vào Memory hoặc cập nhật vào kho tri thức của Project. Lưu đúng thông tin vào đúng thời điểm hiệu quả hơn nhiều so với việc lặp đi lặp lại thao tác nhập thủ công. Một Project được bảo trì tốt với kho tri thức cập nhật sẽ giảm thiểu đáng kể tác động từ giới hạn ngữ cảnh của từng phiên đơn lẻ.

## Chăm sóc và chọn lọc Memory

Memory phát huy tốt nhất khi luôn được giữ mới. Một mục ghi nhớ từng đúng ba tháng trước nhưng chưa từng được xem lại có thể gây hiểu nhầm nghiêm trọng. Hãy coi Memory như một tệp tài liệu đang làm việc: rà soát định kỳ, xóa các mục đã hết hạn và cập nhật các dữ kiện đã thay đổi. Độ chính xác của thông tin lưu trữ quan trọng hơn số lượng.

## Giới hạn sử dụng (Usage limits)

Giới hạn sử dụng của Claude vận hành trên nhiều khung thời gian: một cửa sổ phiên trượt ngắn hạn, cộng thêm giới hạn theo tuần trên các gói trả phí áp dụng xuyên suốt các model (với một hạn mức tuần riêng cho cấp model cao nhất). Các khung thời gian và định mức cụ thể thay đổi theo gói dịch vụ và theo thời gian; hãy kiểm tra hạn mức hiện hành trong Help Center tại thời điểm sử dụng. Các phiên làm việc kéo dài trên các model cấp cao có thể chạm ngưỡng giới hạn trước khi công việc hoàn tất. Với những tác vụ nặng, lên kế hoạch trước luôn hiệu quả hơn việc xoay xở khi phiên bị ngắt giữa chừng: chia tác vụ lớn thành từng chặng, lưu tiến độ trung gian vào kho tri thức và khởi động lại từ bản tóm tắt thay vì kéo dài vô tận một phiên duy nhất.
