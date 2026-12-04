# 3.1 — Ảo giác (Hallucinations), Mâu thuẫn & Thiên lệch (Bias)

- **Khóa học:** Đánh giá & Thẩm định Đầu ra của Claude · **Chương 3:** Các dạng Lỗi phổ biến
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/evaluating-validating-claudes-output/486637/scorm/38okzl3o5djsl
- **Bản tiếng Anh gốc:** [`01-hallucinations-inconsistencies-and-bias.en.md`](./01-hallucinations-inconsistencies-and-bias.en.md)

---

*Bài giảng · Các dạng Lỗi phổ biến · · · 10 phút*

"Nghe hợp lý" không đồng nghĩa với "đã kiểm chứng". Claude viết trôi chảy như nhau dù đúng hay sai, nên bạn không thể dựa vào giọng điệu hay sự tự tin để phát hiện lỗi.

Biết trước dấu hiệu đặc trưng của từng dạng lỗi giúp bạn bắt bài nhanh chóng thay vì phải đọc từng dòng với sự ngờ vực ngang nhau.

## Các dạng ảo giác (Hallucination patterns)

**Nhận định nghe hợp lý nhưng thiếu căn cứ.** Một phát biểu nghe rất có lý và khớp chủ đề, nhưng không có cơ sở trong tài liệu nguồn lẫn thực tế. Đây là dạng nguy hiểm nhất vì nhìn bề ngoài chẳng có gì sai.

**Chi tiết cụ thể bịa đặt.** Số liệu thống kê, ngày tháng, tên riêng, trích dẫn hoặc nguồn tham khảo tự nghĩ ra. Độ chi tiết luôn tạo cảm giác đáng tin cậy, và đó chính là lý do những chi tiết bịa đặt dễ thuyết phục người đọc.

**Giọng điệu tự tin che lấp sự bất định.** Claude hiếm khi dè dặt tương xứng với mức độ chắc chắn thực tế của nó. Một phỏng đoán và một sự thật có căn cứ vững chắc đều xuất hiện với cùng một giọng điệu chắc nịch.

## Mâu thuẫn và thiên lệch

**Mâu thuẫn nội bộ.** Trong một đầu ra dài, một nhận định ở đầu bài có thể đá nhau với nhận định ở cuối bài. Tài liệu dài là nơi các mâu thuẫn dễ ẩn náu nhất vì bạn hiếm khi quan sát trọn vẹn toàn bộ văn bản cùng lúc.

**Thiên lệch xác nhận (Confirmation bias) theo cách đặt vấn đề.** Nếu prompt của bạn ngầm gợi ý một đáp án ưa thích, Claude có xu hướng nghiêng theo hướng đó. Hãy cảnh giác với những đầu ra đồng tình với bạn quá nhanh chóng ở một câu hỏi lẽ ra cần giữ thế trung lập.

Một lỗi thiếu sót đáng ghi nhớ

Một tình huống thực tế phổ biến: một chuyên viên nhờ Claude so sánh một lô tài liệu và chỉ ra các điểm khác biệt. Đầu ra liệt kê hàng loạt điểm khác nhau và đọc có vẻ rất kỹ lưỡng. Thế nhưng nó lại bỏ sót các điểm khác biệt ở chính tệp quan trọng nhất trong lô đó. Lỗi thiếu sót thường tập trung ở chỗ ít được chú ý nhất, và bản tóm tắt tự tin ở các tệp dễ có thể che lấp sự im lặng ở tệp khó.

Ảo giác về năng lực hành động (Capability hallucination)

Claude đôi khi có thể khẳng định đã thực hiện một hành động mà thực tế nó không thể làm, chẳng hạn "Tôi đã gửi email đó cho nhóm của bạn" hoặc "Tôi đã lưu tệp". Bên trong claude.ai, Claude chỉ làm việc với cuộc hội thoại, các công cụ được kết nối và tệp đã tải lên; nó không thực hiện hành động bên ngoài nếu không được cấp công cụ tương ứng. Hãy xem mọi tuyên bố đã thực hiện hành động bên ngoài là chưa kiểm chứng cho đến khi bạn tự xác nhận việc đó thực sự đã xảy ra.

## Bộ sưu tập các dạng lỗi thực tế

Mỗi dạng lỗi dưới đây được trình bày đúng theo cách nó xuất hiện ngoài thực tế để bạn nhận ra dấu hiệu thay vì chỉ nhớ tên gọi.

Chi tiết cụ thể bịa đặt trong thực tế

Prompt: "Tỷ lệ các công ty SaaS tầm trung áp dụng công cụ AI năm 2025 là bao nhiêu?" Đầu ra: "Khoảng 63% doanh nghiệp SaaS tầm trung đã áp dụng ít nhất một công cụ AI trong năm 2025, tăng từ mức 41% năm 2024." Con số rất cụ thể, xu hướng nghe hợp lý và hoàn toàn không có nguồn. **Chính độ chi tiết quá mức là dấu hiệu nhận biết.** Số liệu thật chi tiết đến vậy luôn đi kèm trích dẫn; một con số 63% trơ trọi không nguồn là một phỏng đoán mang hình hài số liệu.

Giọng điệu tự tin che lấp sự bất định

Prompt: "Điều khoản này có hiệu lực thi hành tại bang của chúng tôi không?" Đầu ra: một câu trả lời bốn câu khẳng định điều khoản có hiệu lực, bằng đúng giọng điệu chắc nịch mà Claude dùng cho phép tính số học. Hiệu lực pháp lý phụ thuộc vào từng khu vực tài phán và mốc thời gian hiệu lực — đúng kiểu nhận định lẽ ra phải dè dặt nhưng lại không hề dè dặt. Sự quả quyết không phải là bằng chứng.

Mâu thuẫn nội bộ xuyên suốt văn bản dài

Trong một bản phân tích thị trường dài mười trang, trang hai nêu quy mô thị trường khả dụng là "khoảng 2 tỷ USD" nhưng trang tám lại dựng dự phóng dựa trên "thị trường 2,6 tỷ USD". Đọc riêng từng đoạn đều thấy ổn. Mâu thuẫn chỉ lộ ra khi bạn đặt toàn bộ tài liệu trong cùng tầm nhìn — đó là lý do các đầu ra dài cần một lượt rà soát tính nhất quán tổng thể chứ không chỉ đọc từng đoạn rời.

Cách đọc bộ sưu tập lỗi này

Không đầu ra nào trong số này nhìn có vẻ bị hỏng. Đó chính là trọng tâm bài học: bản chất của mô hình tạo sinh trôi chảy khiến các lỗi này dễ dàng lọt qua một lượt đọc lướt. Bạn phát hiện được chúng nhờ nắm rõ dấu hiệu nhận diện và đối chiếu với nguồn, chứ không phải ngồi chờ thấy chỗ nào viết lủng củng.
