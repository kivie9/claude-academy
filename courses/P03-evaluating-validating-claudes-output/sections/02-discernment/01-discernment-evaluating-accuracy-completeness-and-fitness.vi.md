# 2.1 — Discernment: Đánh giá Độ chính xác, Tính đầy đủ và Mức độ phù hợp

- **Khóa học:** Đánh giá & Thẩm định Đầu ra của Claude · **Chương 2:** Năng lực Đánh giá (Discernment)
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/evaluating-validating-claudes-output/486637/scorm/38okzl3o5djsl
- **Bản tiếng Anh gốc:** [`01-discernment-evaluating-accuracy-completeness-and-fitness.en.md`](./01-discernment-evaluating-accuracy-completeness-and-fitness.en.md)

---

*Bài giảng · Năng lực Đánh giá (Discernment) · · · 12 phút*

Đánh giá không phải là cảm giác xem đầu ra "trông có ổn không". Đó là phép đối chiếu với ba điểm quy chiếu cố định: các yêu cầu bạn đặt ra, tài liệu nguồn gốc và các chuẩn mực chuyên môn trong lĩnh vực của bạn. Quy trình Discernment là việc thực hiện phép đối chiếu đó theo cùng một cách ở mọi lần, nhờ vậy chất lượng không bị phụ thuộc vào việc lúc đó bạn đang vội đến đâu.

## Ba điểm quy chiếu khi đánh giá

**Yêu cầu đặt ra (Requirements).** Đầu ra có phản ánh đúng những gì bạn yêu cầu không? Hãy đọc lại chính prompt của mình và xác nhận từng phần đều đã được xử lý, chứ không chỉ những phần dễ.

**Tài liệu nguồn (Source material).** Với những chỗ đầu ra dựa vào tài liệu bạn cung cấp, nội dung có khớp với tài liệu đó không? Hãy truy ngược các nhận định cụ thể về tận văn bản gốc thay vì tin rằng Claude đã đọc kỹ.

**Chuẩn mực chuyên môn (Professional standards).** Kết quả này có đạt chuẩn trong ngành của bạn không? Một con số thiếu đơn vị đo, một khuyến nghị không có lập luận, một trích dẫn không thể tìm thấy nguồn — những lỗi này đều trượt chuẩn chuyên môn dù câu văn đọc rất trôi chảy.

## Căn chỉnh theo mức độ rủi ro (Stakes calibration)

Bạn rà soát sâu đến đâu phụ thuộc vào mức độ quan trọng của tác vụ, và mức độ này gắn với từng lĩnh vực cụ thể chứ không cào bằng. Với các công việc không chấp nhận sai sót (phân tích pháp lý, số liệu tài chính, báo cáo tuân thủ), độ chính xác hoàn toàn đứng trên tốc độ và mọi nhận định đều phải kiểm chứng. Với việc động não nội bộ rủi ro thấp, rà soát nhẹ nhàng hơn là hợp lý. Rủi ro nằm ở chỗ áp dụng cùng một kiểu rà soát qua loa cho cả hai. Hãy xác định mức độ hệ trọng trước khi quyết định độ sâu của khâu rà soát.

## Phân loại ba hướng (Three-way triage)

Sau khi rà soát, hãy xếp mỗi đầu ra vào một trong ba trạng thái kèm lý do rõ ràng:

| Kết luận | Khi nào áp dụng |
| --- | --- |
| Sẵn sàng sử dụng (Ready to use) | Đáp ứng yêu cầu, khớp tài liệu nguồn, vượt qua chuẩn mực chuyên môn. Có thể bàn giao. |
| Cần chỉnh sửa (Needs revision) | Gần đạt, nhưng còn một lỗ hổng cụ thể. Ghi chú lỗ hổng đó và lặp lại chỉnh sửa. |
| Cần con người tiếp quản (Needs human override) | Mức độ rủi ro, sai sót hoặc sự bất định quá lớn khiến bản nháp của Claude không thể tự đứng một mình. Chuyển lên chuyên gia xử lý. |

## Tính đầy đủ là một lượt rà soát tách biệt

Độ chính xác hỏi xem những gì đang có mặt có đúng không. Tính đầy đủ hỏi xem có điều gì bị bỏ sót không. Hai tiêu chí này có thể hỏng độc lập với nhau: một đầu ra có thể chính xác 100% ở mọi dòng chữ nhưng vẫn bỏ sót đúng yếu tố quyết định cục diện. Hãy rà soát cả hai. Những phần bị thiếu luôn khó phát hiện hơn phần bị sai, vì trên màn hình chẳng có gì nổi lên để thu hút ánh nhìn của bạn cả.

## Áp dụng quy trình trên ba đầu ra thực tế

Quy trình này phát huy tác dụng mạnh nhất với những đầu ra ở vùng xám — không quá tệ cũng không hoàn hảo rõ rệt. Dưới đây là ví dụ áp dụng cho ba đầu ra ứng với ba kết luận khác nhau.

**Đầu ra 1: bản tóm tắt bảng giá đối thủ.** Bạn nhờ Claude tóm tắt bảng giá công khai của ba đối thủ từ các tệp PDF tải lên. Bản tóm tắt trình bày sạch sẽ, mạch lạc. Đối chiếu ba điểm quy chiếu: đáp ứng yêu cầu (phủ đủ cả ba đối thủ), nhưng trượt ở bước kiểm tra nguồn: một mức giá được ghi là "$40/người dùng" trong khi PDF gốc ghi rõ "$40/người dùng, tối thiểu 10 seat". Sự thiếu sót này làm sai lệch phép so sánh. *Kết luận: Cần chỉnh sửa.* Cách xử lý là prompt lại với ràng buộc bám sát nguồn, không cần viết lại từ đầu.

**Đầu ra 2: đề xuất quy trình nội bộ.** Bạn xin ba phương án để rút ngắn thời gian xử lý hóa đơn. Đầu ra đưa ra ba phương án hợp lý kèm điểm đánh đổi. Đáp ứng yêu cầu, không có tài liệu nguồn cần đối chiếu, đạt chuẩn chuyên môn, rủi ro thấp (mở đầu thảo luận nội bộ). *Kết luận: Sẵn sàng sử dụng.* Kiểm chứng quá mức trường hợp này sẽ làm mất đi phần thời gian mà công cụ vừa giúp bạn tiết kiệm.

**Đầu ra 3: phân tích khoảng trống tuân thủ.** Bạn nhờ Claude đối chiếu chính sách xử lý dữ liệu của công ty với một bộ quy định pháp luật và chỉ ra các điểm thiếu sót. Claude tự tin liệt kê bốn khoảng trống. Nhìn qua tưởng đạt yêu cầu, nhưng văn bản quy định lại chưa từng được tải lên, nên Claude đã trả lời dựa trên trí nhớ huấn luyện về một điều luật có thể đã thay đổi, trong khi đây là tác vụ mang tính pháp lý - tuân thủ. *Kết luận: Cần con người tiếp quản.* Đầu ra này là gợi ý hữu ích cho chuyên gia tuân thủ, không thể thay thế họ.

Cùng một quy trình, ba kết luận khác nhau. Điểm phân biệt không bao giờ nằm ở việc đầu ra trông bóng bẩy ra sao; mà nằm ở kết quả trả về từ ba điểm quy chiếu và mức độ rủi ro.
