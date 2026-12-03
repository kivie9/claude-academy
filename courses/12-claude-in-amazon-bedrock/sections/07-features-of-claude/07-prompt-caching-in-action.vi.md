# 7.7 — Prompt caching trong thực tế

- **Khóa học:** Claude với Amazon Bedrock · **Chương 7:** Các tính năng của Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276787
- **Bản tiếng Anh gốc:** [`07-prompt-caching-in-action.en.md`](./07-prompt-caching-in-action.en.md)

---

#### Tải xuống

- [003_caching.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276787) *(tải từ trang bài học)*

- [003_caching_completed.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276787) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Hãy cùng bắt tay vào thực hành với prompt caching và viết một ít code để thử nghiệm cũng như hiểu cách hoạt động của nó. Hiện mình đang ở trong một notebook mới tên là 003_caching. Mình giữ lại phần lớn đoạn code thiết lập quen thuộc mà chúng ta đã dùng nhiều lần trước đây, nhưng có thêm vào hai phần mới. Đầu tiên, mình thêm một cell chứa một prompt khá dài, khoảng 6.000 token. Mình cũng có một bộ tool schema — chính là những schema mà chúng ta đã làm việc cùng trước đó trong khóa học, gồm có schema add duration to date time, set reminder schema và get current date time schema. Tổng cộng, tất cả các schema này gộp lại vào khoảng 1.200 token.

**[00:40]** Như vậy, cả prompt và các schema cộng lại chắc chắn đều vượt qua ngưỡng tối thiểu cho prompt caching, nhắc lại là 1.024 token. Việc đầu tiên mình muốn chỉnh sửa trong notebook này là mở các hàm trợ giúp (helper functions) và thay đổi hàm chat. Cụ thể, mình muốn bật caching theo mặc định cho system prompt. Tức là bất cứ khi nào truyền vào một system prompt, mình sẽ cache nó ngay lập tức, vì thông thường chúng ta ít khi thay đổi system prompt và nó thường giữ nguyên giữa các request. Với lý do tương tự, mình cũng luôn muốn cache danh sách các tool, hay cụ thể hơn là các tool schema.

**[01:17]** Cuối cùng, trong câu lệnh return ở phía dưới đây, mình muốn đính kèm thêm trường usage từ đối tượng response nhận được mỗi khi gửi request. Đối tượng usage này trả về một số thông tin liên quan đến prompt caching, giúp chúng ta kiểm tra và biết được liệu phần đầu vào gửi cho Claude có đang được cache thành công hay không. Được rồi, bắt đầu thôi. Trước hết, chúng ta sẽ đảm bảo luôn cache system prompt. Để làm vậy, bạn chỉ cần mở rộng danh sách các phần và thêm vào một phần mới là cache point với kiểu là default.

**[01:56]** Thế là cơ bản xong việc cần làm đầu tiên, nên mình sẽ đánh dấu mục đó là hoàn thành. Thứ hai, để cache danh sách các tool, mình sẽ tạo một biến mới ở đây là tools with cache. Biến này sẽ chứa danh sách các tool, rồi mình nối thêm vào một phần cache point mới có kiểu default. Sau đó, mình sẽ đảm bảo truyền tools with cache vào làm danh sách tool, nhớ cập nhật đúng chỗ đó nhé. Vậy là xong toàn bộ thao tác để bật caching cho danh sách tool. Cuối cùng ở phía dưới cùng với phần response, mình sẽ thêm vào một trường usage mới.

**[02:36]** Trường này chỉ đơn giản lấy chính xác thuộc tính usage từ response, tức là chúng ta truyền thẳng nó ra ngoài. Vậy là đã xong việc bật prompt caching cho phần lớn ứng dụng của chúng ta. Giờ đây cả system prompt và danh sách tool đều sẽ được cache. Mình sẽ chạy lại cell đó, rồi kéo xuống phía dưới đây. Sau khi nhận được phản hồi, mình sẽ in ra thông tin usage của response. Tiếp theo, mình sẽ cung cấp một system prompt ngay tại đây, sử dụng chính prompt mình đã đặt trong cell trước đó — phần code prompt — để làm system prompt.

**[03:14]** Mình sẽ truyền nó vào như thế này, rồi thêm một tin nhắn văn bản rất đơn giản ở đây, đại loại như: tóm tắt bản đặc tả thiết kế trong một câu. Mục đích ở đây chỉ là tóm tắt lại toàn bộ nội dung bên trong đoạn code prompt khổng lồ kia. Lúc này mình không thực sự bận tâm đến nội dung câu prompt văn bản này, mà chỉ tập trung minh họa prompt caching cho bạn thấy thôi. Vì thế một lần nữa, thứ mình quan tâm nhất ở đây chính là trường usage. Giờ mình sẽ chạy thử và chúng ta sẽ thấy một điều thú vị: trường usage sẽ có hai thông số là cache read input tokens và cache write input tokens. Vì đây là request đầu tiên và chúng ta chưa từng gửi system message cụ thể này trước đó, hệ thống sẽ ghi dữ liệu vào cache.

**[03:57]** Như vậy, Claude đã thực hiện rất nhiều xử lý để phân tích toàn bộ văn bản bên trong system prompt khổng lồ mà chúng ta vừa cung cấp, sau đó lưu kết quả của quá trình phân tích đó vào cache với tổng cộng 6.322 token. Nếu bây giờ chúng ta gửi một request tiếp theo trong vòng 5 phút tới, kỳ vọng của mình là sẽ không còn thấy cache write nữa, mà thay vào đó sẽ thấy cache read, bởi lúc này hệ thống tận dụng lại toàn bộ kết quả phân tích system message đã làm từ trước. Nào, mình sẽ chạy lại lần nữa và hy vọng sẽ thấy cache read vì chúng ta đang đọc dữ liệu từ cache — và quả đúng như vậy.

**[04:34]** Và chúng ta sẽ tiếp tục thấy giá trị ở mục cache read ngay tại đây, miễn là không thay đổi system message — tức phần nội dung nằm trước cache point — và khoảng cách giữa các request không vượt quá 5 phút, vì ngay khi quá 5 phút không có request nào, mục cache đó sẽ tự động bị xóa. Tiếp theo, mình muốn thử thay đổi nhanh phần văn bản đầu vào ngay tại đây. Mình sẽ sửa câu thành: tóm tắt bản đặc tả thiết kế trong một câu, kèm thêm một dấu chấm — đó là thay đổi duy nhất. Lúc này, xét về thứ tự ngữ nghĩa, system message nằm phía trên phần văn bản này. Vì vậy, dù mình có sửa phần văn bản, cache point của system message vẫn nằm trước đoạn nội dung này.

**[05:17]** Do đó mình vẫn sẽ thấy cache read ngay cả khi đã thay đổi một phần tin nhắn của người dùng, bởi hệ thống đang đọc phiên bản đã cache của system prompt — đúng như dự đoán. Kế tiếp, nếu chúng ta thay đổi system prompt theo cách nào đó, chẳng hạn mình đến dòng đầu tiên ngay đây và chỉ cần thêm một dấu chấm ở cuối, thì trong mắt Claude, đây đã là một system prompt hoàn toàn khác. Vì thế nếu mình chạy cell này rồi chạy lại cell phía dưới, do nội dung truyền vào cho system prompt đã khác đi nên sẽ không còn cache read nữa. Thay vào đó, nó chuyển thành cache write vì nội dung đã thay đổi. Và nếu mình chạy lại thêm một lần nữa, lúc này chúng ta lại có cache read vì phiên bản đã chỉnh sửa của prompt đó vừa được lưu vào cache.

**[06:00]** Mình biết phần này diễn ra khá nhanh và mình cũng dùng liên tiếp nhiều thuật ngữ, nhưng mình tin rằng nếu bạn tự tay thử nghiệm với hệ thống caching một chút, bạn sẽ nắm bắt được cách vận hành rất nhanh thôi. Điều cuối cùng mình muốn trình bày là cách cache cho tool use. Với những thay đổi vừa thực hiện ở hàm chat, chúng ta chỉ cần truyền thêm một danh sách các tool — hãy nhớ chúng ta có các schema như add duration to date time schema, set reminder schema và get current date time schema. Một lần nữa, khi gửi request này đi, chúng ta sẽ thấy một lượng cache write còn lớn hơn nữa, vì lúc này hệ thống đang cache cả các schema lẫn system prompt.

**[06:47]** Vậy đó chính là prompt caching. Nhắc lại một lần nữa, chúng ta sẽ rất thường xuyên muốn cache system prompt và các tool schema của mình, vì chúng thường dài hơn ngưỡng tối thiểu 1.024 token. Nhờ bật prompt caching, chúng ta sẽ tiết kiệm được chi phí tạo văn bản và quá trình sinh phản hồi thường cũng chạy nhanh hơn một chút.
