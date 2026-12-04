# 7.1 — Chọn Định dạng Đầu ra: Inline, Artifacts, Cấu trúc và Code Execution

- **Khóa học:** Đánh giá & Thẩm định Đầu ra của Claude · **Chương 7:** Định dạng Đầu ra
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/evaluating-validating-claudes-output/486637/scorm/38okzl3o5djsl
- **Bản tiếng Anh gốc:** [`01-choosing-output-formats-inline-artifacts-structured-code-executed.en.md`](./01-choosing-output-formats-inline-artifacts-structured-code-executed.en.md)

---

*Bài giảng · Định dạng Đầu ra · · · 8 phút*

Định dạng đầu ra là một quyết định về độ tin cậy, không đơn thuần là lựa chọn trình bày. Định dạng đúng phụ thuộc vào mục đích sử dụng kết quả, và trên hết là mức độ tin cậy bắt buộc đối với các con số.

## Chọn định dạng theo mục đích

- **Inline (Nội tuyến).** Dùng cho các câu trả lời hội thoại bạn sẽ xử lý tiếp ngay trong khung chat. Nhanh, bám sát ngữ cảnh, không nhằm làm tài liệu độc lập.

- **Artifacts.** Dùng cho tài liệu và mã nguồn: một khối riêng biệt có thể chỉnh sửa để bạn tinh chỉnh và tái sử dụng. Đây là nơi phù hợp cho sản phẩm bàn giao thay vì một câu trả lời lướt qua.

- **Định dạng có cấu trúc (Structured formats).** Dùng cho dữ liệu: các bảng biểu và lược đồ định nghĩa sẵn để công cụ phía sau hoặc người đọc sử dụng trực tiếp.

## Code Execution như lộ trình cho đầu ra đã kiểm chứng

Khi con số bắt buộc phải đúng, hãy để Claude tính toán bằng code thay vì viết bằng lời. Việc sinh văn bản tạo ra một con số trông có vẻ hợp lý; còn Code Execution chạy phép tính thật và trả về kết quả đã tính toán, kiểm tra được, kèm theo biểu đồ và tệp đã xử lý. Tính tất định gắn với phần thực thi phép tính; bản thân Claude vẫn là người viết code nên logic trong code vẫn có thể mắc lỗi. Điều được bảo đảm là bạn có thể đọc, kiểm chứng và chạy lại phép tính đó, chứ không phải code mặc định đúng tuyệt đối. Cùng một bài toán dữ liệu làm theo hai cách cho thấy sự khác biệt rõ rệt: một con số sinh ra trong văn xuôi là một phỏng đoán mang hình hài đáp án, còn một con số từ Code Execution là kết quả tính toán có thể truy vết và kiểm tra.

## Văn xuôi so với Code Execution: cùng một tác vụ

*Tác vụ: từ bảng tính doanh số tải lên, báo cáo tổng doanh thu Q3 và ba tài khoản khách hàng lớn nhất.*

**Lộ trình văn xuôi:** "Tổng doanh thu Q3 đạt khoảng 4,7 triệu USD, với các khách hàng lớn nhất là Northwind, Contoso và Globex." Trôi chảy, nhanh gọn và không thể kiểm chứng. Con số tổng chỉ là ước lượng tốt nhất của model khi nhẩm cộng một cột mà nó không thể cộng chính xác hoàn toàn, và một con số tổng sai ở đây sẽ lan truyền sang mọi slide phía sau.

**Lộ trình Code Execution:** Claude viết và chạy code trực tiếp trên tệp thực tế, trả về tổng tính toán chính xác là $4,712,380, xếp hạng ba khách hàng lớn nhất theo tổng doanh thu thực và xuất kèm một biểu đồ cột. Mọi con số đều truy vết ngược được tới từng dòng dữ liệu tạo ra nó. Khi con số phục vụ cho một quyết định, đây là lộ trình duy nhất tạo dựng được niềm tin.

Câu trả lời dạng văn xuôi không phải là lười biếng; đó chỉ là một loại đầu ra khác. Với bước ước lượng nhanh ít rủi ro, nó có thể ổn. Nhưng với bất kỳ thứ gì được đưa vào báo cáo chính thức, yêu cầu về độ tin cậy luôn trỏ về Code Execution.

## Chọn lọc đầu vào để định hình đầu ra

Đầu vào có tổ chức sẽ tạo ra đầu ra có tổ chức. Cung cấp tài liệu nguồn sạch sẽ, dán nhãn rõ ràng và nêu rõ cấu trúc mong muốn chính là yếu tố giúp Claude trả về kết quả có cấu trúc thay vì thứ bạn lại phải ngồi sắp xếp lại. Quy tắc lựa chọn rất đơn giản: chọn phương thức đầu ra dựa trên độ tin cậy mà tác vụ đòi hỏi. Chọn lọc đầu vào nghĩa là loại bỏ tài liệu sai, song song với việc bổ sung tài liệu đúng. Ba kỹ thuật giải quyết phần lớn công việc này: khử trùng lặp nguồn để Claude không phải tự đối chiếu ba bản sao gần giống hệt nhau của cùng một tài liệu; dán nhãn và cấu trúc hóa dữ liệu cung cấp để vai trò của từng đầu vào thật tường minh ("đây là chính sách đã duyệt; đây là các phản hồi nháp"); và cắt tỉa những tài liệu không liên quan đến câu hỏi, vì nhiễu ở đầu vào sẽ biến thành nhiễu ở đầu ra. Đầu vào sạch, nhãn rõ và tinh gọn luôn cho kết quả sắc nét hơn một đống tài liệu hỗn độn.
