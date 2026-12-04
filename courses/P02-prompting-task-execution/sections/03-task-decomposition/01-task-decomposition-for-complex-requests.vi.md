# 3.1 — Phân rã Tác vụ cho các Yêu cầu Phức tạp

- **Khóa học:** Viết Prompt & Thực thi Tác vụ · **Chương 3:** Phân rã Tác vụ
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/prompting-task-execution/486636/scorm/2dk4fzu1k4lj
- **Bản tiếng Anh gốc:** [`01-task-decomposition-for-complex-requests.en.md`](./01-task-decomposition-for-complex-requests.en.md)

---

*Bài giảng · Phân rã Tác vụ · · · 10 phút*

Một số yêu cầu quá lớn để gói gọn trong một chỉ dẫn đơn lẻ.

Khi một tác vụ gồm nhiều giai đoạn tách biệt, nhồi nhét tất cả vào một prompt sẽ khiến giai đoạn nào cũng bị xử lý hời hợt. Phân rã (Decomposition) là cách bạn chia nhỏ một yêu cầu phức tạp thành một chuỗi các bước để Claude thực thi thật tốt.

Phân rã nghĩa là tách một bài toán nhiều phần thành các bước rời rạc, có thứ tự, rồi chạy tuần tự từng bước thay vì đòi hỏi mọi thứ cùng một lúc. Đánh giá nhà cung cấp là một ví dụ điển hình: thực chất đó là bốn tác vụ khác nhau khoác chung một câu yêu cầu.

## Phiên bản một-prompt-duy-nhất kém hiệu quả

Prompt đơn lẻ

"Hãy đánh giá ba nhà cung cấp này và cho tôi biết nên chọn bên nào."

Claude phải tự nghĩ ra tiêu chí, tự chấm điểm, tự cân nhắc đánh đổi và tự đề xuất — tất cả trong một lượt. Nó sẽ làm cả bốn việc một cách nông cạn và bạn cũng không thấy được lập luận đằng sau khuyến nghị đó.

## Phiên bản đã phân rã

1

Xây dựng bộ tiêu chí

2

Chấm điểm các nhà cung cấp

3

Nêu các điểm đánh đổi

4

Đưa ra khuyến nghị

Mỗi bước tạo ra một kết quả trung gian có thể kiểm tra được. Nếu bộ tiêu chí ở Bước 1 bị sai, bạn phát hiện ngay trước khi chấm điểm chứ không phải đợi đến sau khi đã có khuyến nghị. Phân rã cũng giúp công việc có thể kiểm toán (auditable), điều rất quan trọng khi có người hỏi vì sao lại đi đến khuyến nghị đó.

## Giữ trong một hội thoại hay tách nhiều hội thoại

Hãy giữ các bước tuần tự kế thừa lẫn nhau trong cùng một cuộc trò chuyện để mỗi bước đều nhìn thấy kết quả trước đó. Chuyển sang một cuộc trò chuyện riêng khi một bước thực sự độc lập, hoặc khi cuộc trò chuyện đã quá dài khiến ngữ cảnh ban đầu bị suy giảm. Phán đoán này gắn trực tiếp với kỹ năng quản lý ngữ cảnh ở Học phần 1.
