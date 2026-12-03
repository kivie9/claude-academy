# 4.1 — Các phương pháp tốt nhất để làm việc an toàn

- **Khóa học:** Giới thiệu về Claude Cowork · **Chương 4:** Chia sẻ và an toàn trong Claude Cowork
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-claude-cowork/444173
- **Bản tiếng Anh gốc:** [`01-best-practices-for-working-safely.en.md`](./01-best-practices-for-working-safely.en.md)

---

###

## Bạn sẽ học được gì

*Thời gian ước tính: 9 phút*

Sau khi hoàn thành bài học này, bạn sẽ có thể:

- Thiết lập không gian làm việc để bảo vệ các dữ liệu quan trọng

- Viết prompt rõ ràng, không để xảy ra hành động ngoài ý muốn

- Nhận biết những thời điểm mà việc "dừng lại và suy nghĩ" quan trọng hơn tốc độ

## Vai trò của bạn khi làm việc an toàn với Cowork

Từ Bài 2, bạn đã biết rằng Claude luôn hỏi trước khi xóa, và — ở chế độ cấp quyền mặc định — cũng luôn hỏi trước khi gửi hoặc chia sẻ. Đó mới chỉ là mức bảo vệ tối thiểu. Bài học này nói về phần *bạn* bổ sung thêm — những bước phòng ngừa chủ động giúp ngăn một công cụ tự hành có quyền truy cập file, ứng dụng và connector thực hiện điều bạn không mong muốn.

## Thiết lập để sai sót không thể chạm tới dữ liệu quan trọng

Biện pháp mang lại hiệu quả cao nhất chính là thư mục mà bạn trỏ Claude tới. Đó là ranh giới quy định những gì Claude có thể đọc, ghi và (khi có sự xác nhận của bạn) xóa.

- **Dùng một thư mục làm việc riêng biệt, không dùng thư mục chứa mọi thứ.** Việc trỏ Claude tới Documents, Downloads hoặc Desktop chẳng khác nào để một đồng nghiệp mới lục lọi toàn bộ file của bạn. Hãy tạo riêng một thư mục cho công việc, chuyển (hoặc sao chép) những gì cần thiết vào đó, rồi trỏ Claude tới thư mục ấy.

- **Sao lưu mọi thứ không thể thay thế trước khi bắt đầu.** Nếu một file rất quan trọng và không thể tạo lại bản mới — như sản phẩm bàn giao cũ cho khách hàng, hợp đồng không thể cấp lại, hay bất cứ thứ gì bạn sẽ tiếc nếu mất — hãy đảm bảo có một bản sao nằm ở nơi Cowork không thể chạm tới: bản sao lưu đám mây, một thư mục tách biệt hoặc ổ đĩa không kết nối. Claude sẽ không xóa nếu chưa hỏi, nhưng cái giá của một lần lỡ tay bấm nhầm xác nhận chính là mất luôn file đó.

- **Thử nghiệm các quy trình làm việc mới trên bản sao trước.** Ví dụ, nếu bạn đang tạo một tác vụ định kỳ chạy vào mỗi thứ Sáu, hãy để lần chạy đầu tiên thao tác trên bản sao của dữ liệu. Sau khi đã kiểm tra và thấy nó hoạt động đúng ý, hãy trỏ tác vụ tới thư mục chính thức.

## Viết prompt không để lại kẽ hở cho hành động sai

Cách bạn yêu cầu cũng quan trọng không kém việc bạn trỏ tới thư mục nào.

- **Nêu cụ thể đối với các động từ mang tính phá hủy.** *"Cắt bỏ phần này"* có thể được hiểu là *"ẩn khỏi giao diện xem"* hoặc *"xóa khỏi file."* *"Cập nhật file"* có thể mang nghĩa *"viết lại toàn bộ"* hoặc *"thêm nội dung vào."* Nếu cách hiểu sai có thể dẫn đến hậu quả không thể khôi phục, hãy nói rõ ý bạn: *"Bỏ phần này khỏi bản nháp, nhưng vẫn giữ nguyên file."* *"Thêm một phụ lục mới; không viết lại các phần hiện có."*

- **Chỉ rõ phạm vi giới hạn ngay trong prompt.** *"Chỉ 3 file được cập nhật gần nhất trong thư mục này."* *"Chỉ các hợp đồng đã chốt trong Quý 3."* *"Không nhắn tin cho ai cả — chỉ soạn bản nháp."* Cách này giúp thu hẹp phạm vi hoạt động của Cowork và tạo cho bạn một ranh giới rõ ràng để phát hiện khi tác vụ đi chệch hướng.

- **Ban đầu chỉ nên dùng tác vụ định kỳ để tạo bản nháp.** Các tác vụ định kỳ chạy khi bạn không trực tiếp theo dõi. Cho đến khi bạn tin chắc tác vụ vận hành đúng như mong muốn, hãy viết prompt yêu cầu nó tạo bản nháp để bạn duyệt thay vì tự động gửi thay bạn.

## Trong lúc thực thi: ba bước kiểm tra giúp phát hiện phần rủi ro còn lại

**Đọc bản kế hoạch ngay sau khi nó được tạo.** Khi Claude bắt đầu một tác vụ, nó sẽ trình bày những gì sắp làm trong tab tiến trình. Hãy lướt qua và tự hỏi: kế hoạch này có hợp lý không? Các bước đã đúng thứ tự chưa? Nó có đang dùng đúng nguồn dữ liệu không? Hãy điều chỉnh hướng đi nếu cần.

**Theo dõi các dấu hiệu bất thường.** Bạn không cần phải kiểm tra từng câu lệnh một. Nhưng nếu Claude đang động vào những file hoặc trang web bạn không hề nhắc tới, hoặc phạm vi công việc đang lan rộng vượt quá yêu cầu ban đầu, hãy dừng tác vụ ngay. Cảm giác *"có gì đó không ổn"* là một tín hiệu đáng tin cậy — đừng bỏ qua nó.

**Phê duyệt các hộp thoại xác nhận một cách có chủ đích.** Hãy giữ chế độ “Ask before acting” (Hỏi trước khi thực hiện) đối với mọi thao tác gửi, đăng bài hoặc chia sẻ — và khi hộp thoại xác nhận xuất hiện, hãy đọc kỹ nội dung. Phần lớn sai sót không xảy ra do cơ chế bảo vệ thất bại, mà do người dùng vội vàng bấm qua một xác nhận không hoàn toàn đúng với hành động họ định làm. Hộp thoại đó xuất hiện vì hành động sắp tới rất quan trọng — hãy coi trọng nó đúng mức.

## Khi nào Cowork không phải là công cụ phù hợp

Một danh sách ngắn gọn:

- **Các quy trình chịu sự quản lý chặt chẽ cần nhật ký kiểm toán (audit trail).** Hoạt động của Cowork không được ghi lại trong audit log hay bản xuất dữ liệu; Compliance API có trả về bản ghi phiên làm việc của Cowork, nhưng chỉ dành cho các tổ chức dùng gói Claude Enterprise.

- **Bất kỳ việc gì bạn không dám giao cho một đồng nghiệp thông minh, nhanh nhẹn tự làm mà không giám sát.** Gửi tài liệu pháp lý cho đối tác, đăng thông báo công khai, hay đẩy một thay đổi trực tiếp tới khách hàng. Hãy để Claude chuẩn bị; còn bạn là người phát hành.

- **Dữ liệu cá nhân cực kỳ nhạy cảm** nằm ngoài phạm vi mà đội ngũ IT của bạn đã phê duyệt rõ ràng.

## Tìm hiểu sâu hơn

[Sử dụng Claude Cowork an toàn](https://support.claude.com/en/articles/13364135-use-claude-cowork-safely) là một tài liệu hữu ích để tìm hiểu những điều nên làm — và không nên làm — khi làm việc với Claude trong Cowork. Tài liệu này đề cập đến những khía cạnh cần cân nhắc thêm, giúp bạn nắm rõ các cơ chế bảo vệ tích hợp sẵn cũng như trách nhiệm của chính bạn khi Claude thay mặt bạn hành động.

## Tự chiêm nghiệm sau bài học

Hãy xem qua phần tương tác bên dưới để hình dung rõ hơn cách làm việc an toàn với Cowork.

Tác vụ Cowork này sắp được chạy. **Có năm điểm trong đó sẽ khiến một đồng nghiệp cẩn trọng phải dừng lại kiểm tra.** Hãy tìm ra chúng.

Rủi ro đã tìm thấy: 0/5

Connectors

Microsoft 365

Claude in Chrome có thể thao tác trên các trang trong những tab bạn đã cho phép truy cập · Asana

Dọn dẹp file khách hàng quý trước — lưu trữ những thứ cũ và đăng thông báo vào kênh Slack của từng khách hàng rằng thư mục của họ đã được sắp xếp gọn gàng.

Định kỳ · 17:00 mỗi thứ Sáu

~/Documents/Work · Ask · Sonnet 4.6

Nhấp vào bất kỳ điểm nào trong cửa sổ có vẻ tiềm ẩn rủi ro.

Hãy xem xét các connector, thư mục, cách diễn đạt trong prompt và thời điểm chạy tác vụ. Nhấp vào bất kỳ điểm nào khiến bạn thấy cần dè chừng.

Khi suy nghĩ về những tác vụ *bạn* dự định giao cho Cowork:

- Bạn sẽ trỏ Claude tới thư mục nào — và bên trong đó có gì không nên để Claude tiếp cận, hoặc có dữ liệu không thể thay thế nào cần sao lưu trước không?

- Trong prompt bạn định viết, có động từ nào mang tính phá hủy mà bạn cần diễn đạt cụ thể hơn không?

## Tiếp theo

Trong bài học tiếp theo, bạn sẽ học cách đảm bảo các skill và plugin bạn xây dựng hoạt động đúng như mong đợi — bằng cách sử dụng các eval gọn nhẹ để kiểm tra đầu ra trước khi tin dùng hoặc chia sẻ chúng với người khác.
