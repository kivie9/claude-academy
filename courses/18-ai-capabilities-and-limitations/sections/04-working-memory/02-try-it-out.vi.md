# 4.2 — Thử nghiệm

- **Khóa học:** Năng lực và Giới hạn của AI · **Chương 4:** Bộ nhớ làm việc (Working Memory)
- **Link bài học gốc:** https://anthropic.skilljar.com/ai-capabilities-and-limitations/457834
- **Bản tiếng Anh gốc:** [`02-try-it-out.en.md`](./02-try-it-out.en.md)

---

# Suy giảm ngữ cảnh (Context Degradation)

Khi càng nhiều ngữ cảnh lại càng phản tác dụng

Phản xạ tự nhiên khi dùng AI là đưa cho nó **tất cả mọi thứ**: dán toàn bộ tài liệu, đính kèm từng tin nhắn, thêm mọi ngữ cảnh bạn tìm thấy. Nhiều thông tin hơn thì câu trả lời sẽ hay hơn, đúng không?

Không hẳn vậy. Có một hiện tượng mà bất kỳ ai từng học nhồi nhét trước kỳ thi đều hiểu rõ theo bản năng: **lượng thông tin bạn có thể ghi nhớ cùng một lúc luôn có giới hạn**. Và những thứ nằm ở đoạn giữa thường biến mất đầu tiên.

Trước khi nói về việc điều này ảnh hưởng thế nào đến các mô hình AI, hãy xem nó tác động ra sao đến chính **bạn**.

## Bài kiểm tra trí nhớ

Bài kiểm tra trí nhớ

Bạn sẽ lần lượt thấy 15 từ, mỗi từ hiển thị trong khoảng 1,5 giây. Hãy cố gắng ghi nhớ nhiều từ nhất có thể.

Hiển thị các từ

## Đường cong hình chữ U

Trải nghiệm bạn vừa gặp có một tên gọi: **serial position effect** (hiệu ứng vị trí nối tiếp). Các nhà tâm lý học đã nghiên cứu hiện tượng này suốt hơn một thế kỷ. Những mục ở đầu danh sách hưởng lợi từ **primacy** (hiệu ứng đầu danh sách — được nhẩm lại nhiều hơn), còn những mục ở cuối hưởng lợi từ **recency** (hiệu ứng cuối danh sách — vẫn còn mới trong trí nhớ). Phần ở giữa thì không có lợi thế nào cả.

Điều thú vị là: **các mô hình ngôn ngữ lớn cũng thể hiện đúng quy luật tương tự**. Năm 2023, các nhà nghiên cứu tại Stanford đã thử nghiệm điều gì xảy ra khi đặt một thông tin quan trọng ở các vị trí khác nhau trong một context window (cửa sổ ngữ cảnh) dài. Độ chính xác đạt mức cao nhất khi thông tin nằm ở ngay phần đầu hoặc ngay phần cuối — và giảm hơn 30% khi bị chôn vùi ở đoạn giữa.

Đây không phải là một sự cố ngẫu nhiên, mà là đặc điểm mang tính cấu trúc. Cơ chế attention của kiến trúc Transformer vốn có xu hướng đặt trọng số cao hơn vào hai đầu của context window.

## Ý nghĩa đối với việc viết prompt

Nếu bạn dán một tài liệu dài 20 trang vào prompt rồi đặt câu hỏi về một chi tiết ở trang 11, mô hình sẽ dễ bỏ sót chi tiết đó hơn so với thông tin ở trang 1 hoặc trang 20. Điều này ảnh hưởng trực tiếp đến cách bạn sắp xếp cấu trúc ngữ cảnh.

❌ Mẫu dễ gây lỗi

System prompt

Tin nhắn hội thoại 1

Tin nhắn hội thoại 2

...

⚠ Chỉ dẫn quan trọng bị chôn vùi tại đây

...

Tin nhắn hội thoại 18

Tin nhắn mới nhất của người dùng

✓ Mẫu an toàn hơn

System prompt

★ Chỉ dẫn quan trọng (đặt ở đầu)

Tin nhắn hội thoại 1

Tin nhắn hội thoại 2

...

Tin nhắn hội thoại 18

Tin nhắn mới nhất của người dùng

★ Chỉ dẫn quan trọng (nhắc lại ở cuối)

Lời khuyên thực tế rất đơn giản: **hãy đặt những chỉ dẫn quan trọng nhất của bạn ở phần đầu và phần cuối ngữ cảnh**. Nếu có một ràng buộc bắt buộc phải tuân thủ, hãy nêu nó ngay từ đầu system prompt và nhắc lại gần phần cuối. Đừng trông chờ mô hình sẽ phân bổ sự chú ý đồng đều cho mọi thứ nằm ở giữa.

Đây mới chỉ là điểm khởi đầu, chưa phải giới hạn cuối cùng. Khi đã thành thạo hơn, bạn sẽ khám phá ra nhiều cách tinh tế hơn để tổ chức ngữ cảnh giúp mô hình hiểu chính xác điều gì là quan trọng — từ việc tận dụng vị trí thông tin trong context window, chọn lọc nội dung nên giữ hay nên cắt bỏ, đến cách ngăn các chỉ dẫn then chốt bị trôi vào vùng mờ. Mục tiêu luôn không đổi: làm cho Claude thấy rõ bạn thực sự cần gì.

## Bức tranh tổng thể

Hiện tượng suy giảm ngữ cảnh chính là lý do vì sao "cứ đưa thêm thật nhiều ngữ cảnh" không phải lúc nào cũng là giải pháp. Mỗi mẩu thông tin bạn thêm vào đều đẩy các thông tin khác lùi sâu hơn vào đoạn giữa — vùng mất chú ý. Đây là bài toán cân bằng cốt lõi của **context engineering** (kỹ thuật thiết kế ngữ cảnh): không chỉ là đưa vào những gì, mà còn là đặt ở đâu và lược bỏ bớt những gì.

Điểm mấu chốt

Nhiều ngữ cảnh hơn ≠ kết quả tốt hơn. Sự chú ý của mô hình là hữu hạn. Hãy chắt lọc thật khắt khe, sắp xếp có chiến lược và nhắc lại những điều quan trọng.

Chính bài kiểm tra trí nhớ vừa rồi của bạn đã chứng minh điều này: những từ nằm ở giữa đã biến mất. Điều tương tự cũng xảy ra trong mọi cuộc hội thoại dài, mọi tài liệu được dán vào, mọi context window bị nhồi nhét đến kịch trần. Cách khắc phục không phải là đưa thêm — mà là sắp xếp thông minh hơn.
