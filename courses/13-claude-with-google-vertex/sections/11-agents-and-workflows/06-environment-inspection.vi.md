# 11.6 — Kiểm tra môi trường

- **Khóa học:** Claude trên Google Cloud · **Chương 11:** Agent và workflow
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289237
- **Bản tiếng Anh gốc:** [`06-environment-inspection.en.md`](./06-environment-inspection.en.md)

---

Claude hoạt động một cách mù mờ — nó cần khả năng quan sát môi trường xung quanh để hiểu kết quả từ các hành động của mình. Khái niệm này, được gọi là environment inspection (kiểm tra môi trường), đóng vai trò then chốt để xây dựng các AI agent hiệu quả.

## Tại sao kiểm tra môi trường lại quan trọng

Hãy nghĩ từ góc nhìn của Claude khi sử dụng các công cụ điều khiển máy tính (computer tools). Khi Claude nhấp vào một nút hoặc nhập văn bản, giao diện sẽ thay đổi, nhưng bản thân Claude không tự nhiên biết giao diện đã thay đổi ra sao. Một cú nhấp nút có thể điều hướng sang trang mới hoặc mở ra một menu. Nếu không thể "nhìn thấy" điều gì đã xảy ra, Claude không thể xác định hành động vừa rồi có thành công hay không, cũng như không thể lên kế hoạch hiệu quả cho bước tiếp theo.

Đây là lý do các công cụ computer use tự động trả về ảnh chụp màn hình sau mỗi hành động. Claude sử dụng những ảnh chụp trực quan này để nắm bắt trạng thái mới của môi trường và đánh giá tiến độ hoàn thành tác vụ.

## Đọc trước khi ghi

Nguyên tắc tương tự cũng áp dụng cho các thao tác với tệp. Trước khi sửa đổi mã nguồn, Claude cần hiểu những gì đang tồn tại trong tệp. Điều này nghe có vẻ hiển nhiên, nhưng lại là bước quan trọng mà nhiều lập trình viên thường bỏ qua khi xây dựng agent.

Trong ví dụ này, trước tiên Claude đọc nội dung của `main.py` để hiểu cấu trúc hiện tại trước khi thêm các route mới một cách an toàn. Bước kiểm tra này giúp ngăn ngừa lỗi và đảm bảo các chỉnh sửa khớp hợp lý với mã nguồn hiện có.

## Ứng dụng thực tế

Việc kiểm tra môi trường đặc biệt phát huy giá trị trong các quy trình phức tạp. Hãy xem xét một agent tạo video và đăng lên mạng xã hội. Agent đó có thể cần:

- Tạo nội dung video bằng nhiều công cụ khác nhau

- Kiểm tra chất lượng đầu ra và độ khớp thời gian

- Kiểm tra xem các yếu tố âm thanh và hình ảnh có khớp với nhau chính xác không

- Xác nhận đã đăng thành công lên các nền tảng mạng xã hội

## System prompt cho việc kiểm tra

Bạn có thể hướng dẫn Claude kiểm tra môi trường thông qua system prompt. Với một agent tạo video, bạn có thể đưa vào các chỉ dẫn như:

- Dùng công cụ bash để chạy whisper.cpp và tạo tệp phụ đề kèm mốc thời gian nhằm kiểm tra vị trí lời thoại

- Dùng FFmpeg để trích xuất ảnh chụp màn hình từ video theo các khoảng thời gian đều đặn nhằm xác nhận chất lượng hình ảnh

- Kiểm tra kích thước và định dạng tệp trước khi thử tải lên

Những bước kiểm tra này giúp Claude phát hiện lỗi sớm và đảm bảo kết quả cuối cùng đáp ứng đúng kỳ vọng. Bằng cách tích hợp cơ chế kiểm tra môi trường vào agent của bạn, bạn sẽ tạo ra những hệ thống đáng tin cậy hơn, có khả năng tự sửa lỗi và xử lý ổn thỏa các kết quả ngoài dự kiến.

Hãy nhớ rằng: mọi hành động mà agent thực hiện đều nên đi kèm một hình thức xác minh hoặc kiểm tra nào đó để khẳng định kết quả mong muốn đã đạt được.
