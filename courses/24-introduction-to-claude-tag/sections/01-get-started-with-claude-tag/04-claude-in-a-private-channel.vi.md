# 1.4 — Claude trong kênh riêng tư

- **Khóa học:** Giới thiệu về Claude Tag · **Chương 1:** Bắt đầu với Claude Tag
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-claude-tag/claude-in-a-private-channel
- **Bản tiếng Anh gốc:** [`04-claude-in-a-private-channel.en.md`](./04-claude-in-a-private-channel.en.md)

---

Một số công việc của bạn chứa thông tin chỉ những người cụ thể mới được phép xem, chẳng hạn như vấn đề nhân sự, tài chính, pháp lý hoặc các ca hỗ trợ khách hàng nâng cao có chi tiết bảo mật. Bạn vốn đã giữ các thông tin đó trong kênh riêng tư, và Claude cũng tuân thủ đúng ranh giới đó.

## Bạn có thể làm gì trong kênh riêng tư

Nếu bạn muốn nhận được sự hỗ trợ nhóm tương tự cho những công việc chỉ một nhóm người cụ thể được xem, hãy hỏi Claude ngay trong kênh riêng tư của nhóm đó.

- **Các tính năng kênh tương tự, nhưng chỉ dành cho thành viên:** mọi thứ được mô tả ở [bài học 3](/courses/introduction-to-claude-tag/claude-in-a-public-channel) đều hoạt động tại đây cho các thành viên của kênh: các thread mà bất kỳ ai trong nhóm cũng có thể chỉnh sửa hoặc tiếp tục, lịch sử và các công cụ được kết nối của kênh này, các phản hồi không cần gắn thẻ và các routine.

- **Công cụ được kết nối chỉ dành cho thành viên:** bạn có thể kết nối một công cụ chỉ cho riêng kênh này, tương tự như cách kết nối công cụ vào kênh công khai. Ví dụ, trong kênh tài chính riêng tư, hệ thống thanh toán của bạn có thể được kết nối vào đó: chỉ thành viên của kênh mới có thể yêu cầu Claude sử dụng công cụ này, và Claude chỉ làm được những gì tài khoản tạo riêng cho nó được phép làm — vốn luôn được giới hạn ở [mức quyền truy cập tối thiểu mà công việc cần](/tutorials/claude-tag-admin-guide#identity-model).

- **Những gì workspace đã dạy cho Claude:** kênh này vẫn tận dụng được các ghi chú cấp workspace mà Claude đã lưu từ các kênh công khai, nhưng sẽ không ghi thêm vào đó.

## Bảo vệ quyền riêng tư và dữ liệu của bạn

### Ranh giới của kênh cũng là ranh giới của Claude

Ranh giới của một kênh riêng tư được áp dụng cho Claude hệt như cách nó áp dụng cho con người.

- **Chỉ thành viên mới có thể yêu cầu Claude đọc hoặc thao tác tại đây:** từ bất kỳ kênh nào khác hoặc tin nhắn trực tiếp (DM), Claude hoạt động [như thể kênh này, các công cụ và bộ nhớ của nó không hề tồn tại](https://claude.com/docs/claude-tag/concepts/security-and-data), và các câu trả lời của Claude tại đây chỉ hiển thị với thành viên của kênh.

- **Những gì Claude học được tại đây chỉ được lưu cho riêng kênh này:** Claude lưu thông tin vào ghi chú của kênh này và [không bao giờ lưu vào ghi chú cấp workspace](https://claude.com/docs/claude-tag/users/memory), nhờ vậy ngữ cảnh bảo mật không thể vô tình xuất hiện ở kênh của người khác.

- **Các công cụ được kết nối tại đây chỉ dành cho thành viên, với đúng quyền hạn đã cấp:** bất kỳ dữ liệu nào tài khoản đó đọc được đều có thể được mọi thành viên truy cập thông qua Claude, nên danh sách thành viên cũng chính là danh sách cấp quyền. Hãy quản lý danh sách này thật chặt chẽ.

- **Mọi hành động đều có thể truy vết:** Claude thao tác bằng tài khoản riêng của mình trong các công cụ được kết nối của nhóm, do đó log của chính công cụ đó sẽ ghi lại việc Claude đã làm gì và vào lúc nào. Xem chi tiết tại [Cách hoạt động của danh tính agent](https://claude.com/docs/claude-tag/concepts/agent-identity).

- **Khách mời và kênh dùng chung do quản trị viên kiểm soát:** việc Claude có được phép trả lời trong kênh có khách mời (guest) hoặc kênh dùng chung với công ty khác hay không là tùy thuộc vào thiết lập của quản trị viên ([kênh có khách mời](https://claude.com/docs/claude-tag/admins/restrict-access#restrict-guest-channels)). Ở những nơi được phép trả lời, Claude chỉ giới hạn phạm vi trong kênh đó và không tìm kiếm phần còn lại của workspace từ đó.

## Thực hành

### Chạy một tác vụ nhạy cảm trong kênh riêng tư tương ứng

Trong một kênh riêng tư bạn đang tham gia · 10 phút

- Chọn một tác vụ lặp lại thuộc về kênh riêng tư, và thêm Claude vào đó bằng lệnh `/invite @Claude` nếu Claude chưa phải là thành viên.

- Hỏi `@Claude what can you access from this channel?`

- Chạy tác vụ đó.

**Hoàn thành khi:** câu trả lời chỉ hiển thị trong kênh đó và chỉ sử dụng những thông tin mà kênh đó nắm giữ.

## Trước khi chuyển sang phần tiếp theo

**Điểm cốt lõi:** ranh giới của kênh riêng tư chính là ranh giới của Claude; cùng một cách làm việc, nhưng được giữ kín cho riêng các thành viên.

**Sau khi thực hành:** Bạn đã chạy thử một tác vụ nhạy cảm trong kênh riêng tư và đảm bảo kết quả chỉ hiển thị với các thành viên của kênh đó.
