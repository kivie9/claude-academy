# 6.1 — Biên tập và Điều chỉnh Đầu ra cho Đối tượng đọc

- **Khóa học:** Đánh giá & Thẩm định Đầu ra của Claude · **Chương 6:** Biên tập theo Đối tượng đọc
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/evaluating-validating-claudes-output/486637/scorm/38okzl3o5djsl
- **Bản tiếng Anh gốc:** [`01-editing-and-adapting-output-for-your-audience.en.md`](./01-editing-and-adapting-output-for-your-audience.en.md)

---

*Bài giảng · Biên tập theo Đối tượng đọc · · · 8 phút*

Claude soạn thảo; bạn bàn giao. Khoảng cách giữa một bản nháp thô và một sản phẩm hoàn chỉnh chính là lượt biên tập — nơi các chuẩn mực chuyên môn và hiểu biết của bạn về đối tượng đọc được đưa vào. Một bản nháp đúng thông tin vẫn chưa phải là bản đã hoàn thành.

## Từ đầu ra thô thành sản phẩm bàn giao

Ba lượt rà soát biến một bản nháp thành tài liệu bạn tự tin ký tên:

**Độ rõ ràng (Clarity).** Cắt bỏ cách nói rào trước đón sau, siết chặt các câu dài dòng, lược bỏ mọi chi tiết không đóng góp giá trị. Claude có xu hướng viết đầy đủ dàn trải; biên tập hướng tới sự sắc gọn.

**Giọng điệu (Tone).** Điều chỉnh mức độ trang trọng cho khớp với mối quan hệ và bối cảnh. Cùng một nội dung sẽ có cách diễn đạt khác nhau khi gửi đồng nghiệp, khách hàng hay cơ quan quản lý.

**Định dạng (Formatting).** Tạo hình đầu ra theo đúng cách người nhận sẽ đọc: dễ lướt nhanh cho lãnh đạo, chi tiết cho nhóm triển khai, chỉnh chu cho đối tác bên ngoài.

## Căn chỉnh theo đối tượng đọc

Một bản phân tích thường phải tách thành nhiều phiên bản bàn giao khác nhau. Bản tóm tắt điều hành mở đầu bằng quyết định và tác động. Phiên bản cho nhóm triển khai giữ lại chi tiết và phương pháp. Tài liệu truyền thông đối ngoại kiểm soát chặt những gì được công bố và cách đặt khung diễn giải. Dữ kiện nền giữ nguyên; chỉ có cách chọn lọc, độ sâu và giọng điệu thay đổi theo người đọc.

## So sánh nhiều đầu ra trước khi biên tập

Khi chất lượng thực sự quan trọng, hãy tạo nhiều hơn một bản nháp (qua nhiều lần chạy hoặc giữa các model) rồi chọn bản nền tốt nhất để biên tập, thay vì bám chặt ngay vào câu trả lời đầu tiên. So sánh các phương án rẻ hơn việc cố cứu một bản nháp yếu, đồng thời mở ra những cách tiếp cận mà có thể bạn chưa từng nghĩ tới để đưa vào prompt.

## Một phân tích, hai đối tượng đọc: ví dụ chuyển đổi

Đầu ra thô (trích đoạn)

"Phân tích cho thấy thời gian xử lý tăng khoảng 18 phần trăm trong Q3, điều này có thể xuất phát từ sự kết hợp giữa khối lượng công việc cao hơn và việc tiếp nhận ba nhân sự mới vẫn đang trong giai đoạn làm quen trong kỳ, và nhóm nên cân nhắc xem liệu tài liệu hướng dẫn quy trình bổ sung có giúp giảm thiểu tác động tương tự trong các chu kỳ onboarding tới hay không."

Phiên bản cho Ban điều hành

"Thời gian xử lý Q3 tăng 18%, do khối lượng tăng cùng quá trình onboarding ba nhân sự mới. Đề xuất chuẩn hóa tài liệu onboarding để hạn chế lặp lại ở các đợt sau." Mở đầu thẳng bằng con số và quyết định; gói gọn một câu.

Phiên bản cho Nhóm triển khai

"Thời gian xử lý tăng ~18% trong Q3. Hai nguyên nhân chính: khối lượng cao hơn và ba nhân sự mới đang onboarding. Hành động: soạn bộ tài liệu onboarding để đợt nhân sự tiếp theo bắt nhịp nhanh hơn (xác nhận người phụ trách và mốc thời gian trong buổi họp standup)." Giữ nguyên phân tích nguyên nhân và bổ sung bước hành động vận hành.

Cùng một sự thật, cùng con số 18 phần trăm. Bản cho lãnh đạo lược bỏ chi tiết quy trình và đưa tác động lên đầu; bản cho nhóm triển khai giữ lại chi tiết và phân công hành động. Không bản nào giữ nguyên bản nháp thô ban đầu — vì bản thô không phục vụ tốt cho bất kỳ đối tượng nào.
