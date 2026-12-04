# 5.1 — Diligence: Khi nào Rà soát của Con người là Bắt buộc

- **Khóa học:** Đánh giá & Thẩm định Đầu ra của Claude · **Chương 5:** Thẩm định Kỹ lưỡng (Diligence)
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/evaluating-validating-claudes-output/486637/scorm/38okzl3o5djsl
- **Bản tiếng Anh gốc:** [`01-diligence-when-human-review-is-non-negotiable.en.md`](./01-diligence-when-human-review-is-non-negotiable.en.md)

---

*Bài giảng · Thẩm định Kỹ lưỡng (Diligence) · · · 10 phút*

Có những đầu ra tuyệt đối không bao giờ được phép phát hành chỉ dưới dạng bản nháp của Claude, bất kể chúng trông hoàn chỉnh đến đâu.

Diligence nghĩa là xác định trước các ngưỡng giới hạn đó, để quyết định chuyển cấp xử lý được đưa ra theo nguyên tắc định sẵn chứ không phải lúng túng xử lý sau khi sự cố đã xảy ra.

## Bốn ngưỡng rủi ro

| Ngưỡng rủi ro | Câu hỏi cần đặt ra |
| --- | --- |
| Mức độ hệ trọng (Stakes) | Cái giá phải trả nếu sai là gì? Lỗi gây tổn thất lớn bắt buộc phải có con người rà soát bất kể đầu ra tự tin đến đâu. |
| Khả năng đảo ngược (Reversibility) | Hành động có rút lại được không? Một bước không thể đảo ngược (tài liệu đã gửi khách hàng, báo cáo đã nộp) đòi hỏi tiêu chuẩn khắt khe hơn hẳn bản nháp còn sửa được. |
| Đối tượng tiếp nhận (Audience) | Ai sẽ xem tài liệu này? Khách hàng bên ngoài, ban điều hành và cơ quan quản lý đòi hỏi mức rà soát cao hơn bản nháp làm việc nội bộ. |
| Rủi ro pháp lý / tuân thủ (Regulatory exposure) | Nội dung này có chịu sự điều chỉnh của quy tắc, hợp đồng hay luật định không? Nội dung chịu quản lý mang theo các nghĩa vụ mà việc dùng AI không hề xóa bỏ. |

## Danh sách tuyệt đối không phát hành khi chưa rà soát

Hãy chốt danh sách này từ trước và xem như nguyên tắc bất di bất dịch:

- Sản phẩm bàn giao chính thức cho khách hàng

- Các phép tính trọng yếu về tài chính hoặc phục vụ kiểm toán

- Mọi nội dung liên quan đến dữ liệu được quản lý, bảo mật hoặc có độ nhạy cảm cao

- Thông cáo công chúng hoặc văn bản pháp lý nơi một phát ngôn sai gây hệ quả kéo dài

## Lặp lại tinh chỉnh hay chuyển cho con người

Việc lặp lại hiệu quả sẽ cải thiện đầu ra sau mỗi vòng. Khi các vòng bổ sung không còn làm kết quả tốt lên nữa, bạn đã chạm ngưỡng hiệu suất giảm dần — lúc này bước đi đúng không phải là thêm một prompt nữa, mà là một chuyên gia con người. Nhận ra ranh giới đó là một phần của Diligence: viết thêm prompt không thể tự tạo ra năng lực phán đoán chuyên môn mà tình huống đòi hỏi.

Làm chủ trách nhiệm đầu ra

Trách nhiệm giải trình không hề chuyển sang cho công cụ. Công việc tạo ra cùng Claude vẫn là công việc của bạn khi bạn gửi đi, và chuẩn mực chuyên môn áp dụng y hệt như khi bạn tự làm hoàn toàn. Diligence là thói quen hành động như thể điều đó là sự thật — bởi vì nó đúng là sự thật.

## Ba kịch bản chuyển cấp rà soát

**Tình huống "duyệt nhanh" hợp lệ.** Claude soạn chương trình họp nội bộ. Rủi ro thấp, sửa lại dễ dàng, đối tượng đọc nội bộ, không dính quy định pháp lý. Cả bốn ngưỡng đều cho phép gửi. Không cần chuyển cấp; đây là tình huống thường nhật bạn có thể xử lý nhanh.

**Tình huống đánh lừa "trông rất ổn".** Claude tạo ra một bản tóm tắt tài chính cho slide trình hội đồng quản trị nhìn rất gọn đẹp. Nhưng mức độ hệ trọng cao, đối tượng là ban điều hành và kết quả một khi trình bày sẽ khó rút lại — chạm ba ngưỡng rủi ro. Vẻ ngoài gọn đẹp lúc này không có ý nghĩa gì; tài liệu bắt buộc chuyển sang người rà soát và các con số phải được tính lại bằng Code Execution.

**Tình huống dậm chân tại chỗ.** Bạn đã tinh chỉnh một đề xuất gửi khách hàng năm vòng liên tiếp. Từ vòng ba đến vòng năm hầu như chẳng thay đổi gì đáng kể. Hiệu suất giảm dần cộng với một tài liệu gửi khách hàng độ quan trọng cao: hãy dừng viết prompt, chuyển cho đồng nghiệp đọc lại với góc nhìn mới. Tín hiệu cần chuyển cấp chính là đường cong cải thiện đi ngang, chứ không phải đợi thấy một lỗi lộ liễu.
