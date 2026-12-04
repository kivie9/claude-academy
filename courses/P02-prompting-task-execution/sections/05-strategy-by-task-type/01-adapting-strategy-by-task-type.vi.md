# 5.1 — Điều chỉnh Chiến lược theo Loại Tác vụ

- **Khóa học:** Viết Prompt & Thực thi Tác vụ · **Chương 5:** Chiến lược theo Loại Tác vụ
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/prompting-task-execution/486636/scorm/2dk4fzu1k4lj
- **Bản tiếng Anh gốc:** [`01-adapting-strategy-by-task-type.en.md`](./01-adapting-strategy-by-task-type.en.md)

---

*Bài giảng · Chiến lược theo Loại Tác vụ · · · 8 phút*

Bộ năm thành phần áp dụng cho mọi prompt, nhưng trọng tâm cần siết chặt hay nới lỏng sẽ thay đổi theo từng loại tác vụ.

Phân tích (analysis), nghiên cứu (research), soạn thảo (drafting) và động não (brainstorming) đòi hỏi tỷ lệ cân bằng khác nhau giữa độ chi tiết ràng buộc và không gian sáng tạo. Dùng một kiểu viết cố định cho cả bốn loại sẽ làm giảm chất lượng ở mọi tác vụ không phù hợp.

**Phân tích (Analysis).** Cần ràng buộc chặt chẽ và tiêu chí rõ ràng. Hãy nói cho Claude biết cần đo lường gì, theo chuẩn nào và xử lý sự mơ hồ ra sao. Độ tự do sáng tạo thấp; mức độ đặc tả cao.

**Nghiên cứu (Research).** Cần phạm vi rõ ràng và kỷ luật nguồn trích dẫn. Xác định rõ câu hỏi, đường biên giới hạn và liệu có bắt buộc dùng nguồn thời sự hay không. Nhu cầu cập nhật nhanh có thể giải quyết bằng cách bật web search trong chat, còn điều tra chuyên sâu đa nguồn sẽ hướng tới Research (có trên các gói trả phí). Hãy yêu cầu trích dẫn nguồn để mọi nhận định đều kiểm chứng được.

**Soạn thảo (Drafting).** Cần chỉ rõ đối tượng đọc, giọng điệu và định dạng, đồng thời chừa khoảng trống để Claude lựa chọn cách hành văn. Độ tự do trung bình: bạn kiểm soát khung hình, Claude lấp đầy nội dung.

**Động não (Brainstorming).** Cần ràng buộc lỏng và độ tự do cao. Đặc tả quá chặt sẽ bóp nghẹt sự đa dạng ý tưởng mà bạn đang tìm kiếm. Chỉ cần đưa mục tiêu và các đường biên an toàn, sau đó yêu cầu số lượng và độ phủ rộng trước khi thu hẹp lại.

## Bảng tra cứu nhanh chiến lược

| Loại tác vụ | Cần siết chặt | Cần nới lỏng |
| --- | --- | --- |
| Phân tích (Analysis) | Tiêu chí, chuẩn mực, phạm vi | Cách hành văn |
| Nghiên cứu (Research) | Câu hỏi, nguồn tài liệu, trích dẫn | Phương pháp tổng hợp |
| Soạn thảo (Drafting) | Đối tượng đọc, giọng điệu, định dạng | Lựa chọn từ ngữ |
| Động não (Brainstorming) | Chỉ mục tiêu và hàng rào giới hạn | Số lượng và hướng tiếp cận |

## Bốn ví dụ thu nhỏ, mỗi loại một tình huống

**Phân tích.** "Hãy so sánh hai hợp đồng nhà cung cấp này về điều khoản thanh toán, quyền chấm dứt hợp đồng và giới hạn trách nhiệm bồi thường. Với từng tiêu chí, nêu rõ hợp đồng nào có lợi hơn cho chúng ta và vì sao, trình bày trong một bảng ba hàng." Tiêu chí chặt, đầu ra xác định, không có chỗ cho sự lan man.

**Nghiên cứu.** "Sử dụng các nguồn thông tin hiện hành, tóm tắt cách ba đối thủ được nêu tên định vị đợt ra mắt Q2 của họ. Trích dẫn từng nguồn. Gắn cờ bất kỳ thông tin nào bạn không thể kiểm chứng." Phạm vi và kỷ luật trích dẫn đặt lên đầu; Research (hoặc web search trong chat cho nhu cầu nhẹ hơn) cung cấp tính thời sự.

Lưu ý: các trích dẫn chỉ kiểm chứng được khi xuất phát từ một nguồn được neo dữ liệu (kết quả web search hoặc Research); trích dẫn sinh ra thuần túy từ trí nhớ huấn luyện cũng có thể trông tự tin ngang ngửa và cần được kiểm chứng độc lập.

**Soạn thảo.** "Soạn một bài đăng LinkedIn dài 150 từ thông báo tính năng báo cáo mới của chúng tôi, hướng tới các quản lý vận hành, với giọng điệu tự tin nhưng không mang tính bán hàng." Đối tượng đọc, độ dài và giọng điệu được cố định; cách chọn từ được để mở.

**Động não.** "Cho tôi 20 góc tiếp cận cho một chiến dịch xoay quanh việc chốt sổ cuối tháng nhanh hơn. Mở rộng đa dạng hết mức; chưa cần tự biên tập lại." Chỉ có mục tiêu và một giới hạn tối thiểu; các ràng buộc sẽ đặt sau khi đã có tập ý tưởng đủ rộng.

Cùng một cấu trúc prompt làm nền cho cả bốn loại, nhưng nút vặn giữa kiểm soát và tự do dịch chuyển theo tác vụ. Nguyên tắc cốt lõi mỗi lần đều giống nhau: xác định chỗ nào bạn cần kiểm soát và chỗ nào cần độ mở, rồi đặt ràng buộc tương ứng. Chọn chiến lược khớp với loại tác vụ là điều phân biệt người viết prompt thành thạo với người luôn nhận về cùng một kết quả trung bình ở mọi việc.
