# 2.1 — Giải phẫu một Prompt hiệu quả

- **Khóa học:** Viết Prompt & Thực thi Tác vụ · **Chương 2:** Cấu trúc của một Prompt
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/prompting-task-execution/486636/scorm/2dk4fzu1k4lj
- **Bản tiếng Anh gốc:** [`01-anatomy-of-an-effective-prompt.en.md`](./01-anatomy-of-an-effective-prompt.en.md)

---

*Bài giảng · Cấu trúc của một Prompt · · · 12 phút*

Một prompt mạnh được lắp ghép từ nhiều thành phần, và phần lớn prompt yếu đều đang thiếu một hoặc vài thành phần trong số đó.

Gọi tên rõ từng thành phần biến việc viết prompt từ phỏng đoán cảm tính thành một danh sách kiểm tra (checklist) bạn có thể rà nhanh trước khi gửi bất kỳ yêu cầu quan trọng nào.

## Bộ năm thành phần (Component stack)

Năm thành phần gánh gần như toàn bộ sức nặng của một prompt chuyên nghiệp. Lật từng thẻ để xem mỗi thành phần kiểm soát điều gì.

Thành phần

#### Role (Vai trò)

Lật thẻ ↻

Bạn muốn Claude đóng vai ai cho tác vụ này: một chuyên viên phân tích tài chính, một biên tập viên hay một người rà soát chính sách. Role định hình vốn từ vựng, chiều sâu phân tích và các giả định nền mà Claude mang vào.

Thành phần

#### Context (Ngữ cảnh)

Lật thẻ ↻

Thông tin nền mà Claude không thể tự biết nếu bạn không cung cấp: đối tượng người đọc, tình huống cụ thể, các quyết định trước đó, tài liệu nguồn. Đây là thành phần người dùng chuyên nghiệp hay bỏ sót nhất.

Thành phần

#### Task (Nhiệm vụ)

Lật thẻ ↻

Hành động cụ thể được phát biểu thành một chỉ dẫn rõ ràng. "Tóm tắt", "so sánh", "soạn thảo", "xác định": một động từ chính, diễn đạt không mơ hồ.

Thành phần

#### Constraints (Ràng buộc)

Lật thẻ ↻

Các đường biên giới hạn: độ dài, giọng điệu, cần đưa vào những gì, cần bỏ qua những gì, cần tránh điều gì. Constraints giúp bạn giữ đầu ra dùng được ngay mà không phải chỉnh sửa nặng tay.

Thành phần

#### Output format (Định dạng đầu ra)

Lật thẻ ↻

Hình hài của kết quả: một bảng biểu, danh sách gạch đầu dòng, bản ghi nhớ ba đoạn hay một email nháp. Nêu rõ định dạng ngay từ đầu giúp bạn tiết kiệm hẳn một vòng chỉnh sửa.

Không phải prompt nào cũng cần đủ cả năm thành phần. Một câu hỏi nhanh chỉ cần Task và có thể thêm một Constraint. Một tài liệu gửi khách hàng thì cần đủ cả năm. Kỹ năng nằm ở việc nhận biết tác vụ hiện tại cần những thành phần nào.

## Thực hành Description

Năng lực Description là thói quen nêu tường minh từng thành phần thay vì mặc định Claude sẽ tự suy ra. Trừ khi bạn kết nối một nguồn dữ liệu qua Connector, Claude không thể nhìn thấy hộp thư đến, sơ đồ tổ chức hay cuộc họp tuần trước của bạn; và ngay cả khi có Connector, Claude cũng chỉ thấy những gì bạn cấp quyền cho nó truy cập. Bất cứ điều gì chỉ nằm trong đầu bạn hoặc nằm ngoài nguồn đã kết nối đều là một khoảng trống ngữ cảnh (context gap) — và khoảng trống ngữ cảnh là nguyên nhân phổ biến số một khiến prompt kém hiệu quả với người dùng mới.

## Chẩn đoán một prompt yếu

Đối chiếu một prompt cho kết quả thất vọng với bộ năm thành phần và bạn sẽ thấy ngay lỗ hổng. Thiếu Context tạo ra đầu ra chung chung. Động từ Task mơ hồ dẫn đến hành động sai. Thiếu Constraints cho ra đầu ra sai độ dài hoặc sai giọng điệu. Các thành phần này đồng thời là một bảng kiểm tra chẩn đoán, đó là lý do Bài 4 quay lại dùng chúng khi đầu ra chưa đạt yêu cầu.
