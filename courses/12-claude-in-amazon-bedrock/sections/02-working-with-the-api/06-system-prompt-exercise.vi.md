# 2.6 — Bài tập về system prompt

- **Khóa học:** Claude với Amazon Bedrock · **Chương 2:** Làm việc với API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276717
- **Bản tiếng Anh gốc:** [`06-system-prompt-exercise.en.md`](./06-system-prompt-exercise.en.md)

---

---

## Phụ đề / Lời giảng Video

**[00:00]** Hãy cùng làm nhanh một bài tập về system prompt nhé. Trong bài tập này, tôi muốn bạn viết một đoạn code giống như những gì bạn thấy ngay tại đây. Tôi đã tạo một danh sách các tin nhắn và thêm vào một user message yêu cầu viết một hàm kiểm tra xem chuỗi có ký tự trùng lặp hay không. Sau đó, tôi lấy phần văn bản trả về từ đó rồi in ra. Với prompt ban đầu này, kết quả tôi nhận lại khá dài dòng. Đây là kết quả thực tế mà tôi nhận được. Bạn có thể thấy có một đoạn mở đầu nhỏ ở phía trên giải thích sơ qua về giải pháp, rất nhiều comment bên trong code, và cuối cùng là một vài câu kết về đoạn code đã viết.

**[00:36]** Phản hồi như vậy là quá dài đối với một hàm khá đơn giản. Vì vậy, tôi muốn tìm cách nhận được câu trả lời súc tích hơn nhiều. Một cách để làm điều đó là điều chỉnh user message và thêm vào hàng loạt yêu cầu khác nhau. Chẳng hạn, trong user message, chúng ta có thể yêu cầu: không thêm bất kỳ comment nào, chỉ trả về code, v.v. Hoặc một cách tốt hơn để có câu trả lời ngắn gọn hơn là thêm vào một system prompt rất ngắn để gán một vai trò cho Claude. Do đó, trong bài tập này, bạn hãy lấy đoạn code hiển thị ngay đây, thêm một system prompt vào hàm chat và thử xem bạn có thể nhận được kết quả không có phần văn bản mở đầu hay kết thúc, không có comment hay bất cứ thứ gì tương tự — ngoại trừ một comment mô tả chung cho hàm như ở đây thì hoàn toàn ổn. Ngoài phần đó ra, tôi thực sự chỉ muốn nhận về đúng đoạn code chứ không gì khác.

**[01:30]** Tôi khuyến khích bạn tạm dừng video ngay lúc này và thử tự mình làm bài tập này. Nếu không, bạn có thể xem tiếp vì tôi sẽ đi vào lời giải ngay bây giờ. Đây là cách giải quyết vấn đề này. Tôi sẽ thêm một system prompt vào lời gọi hàm chat của chúng ta. Trong trường hợp này, tôi sẽ dùng một system prompt thật đơn giản — một vai trò ngầm định cho Claude hiểu rằng nó nên viết code thật súc tích. Cụ thể, tôi sẽ đặt system prompt là: bạn là một kỹ sư Python viết code rất súc tích. Và chừng đó có lẽ là đủ để loại bỏ toàn bộ những comment dư thừa kia.

**[02:07]** Bây giờ tôi sẽ chạy đoạn code này để xem kết quả ra sao. Đúng vậy, tôi nghĩ đây gần như chính xác là những gì chúng ta đang hướng tới. Hàm này sẽ kiểm tra xem chuỗi có ký tự trùng lặp nào không, kèm theo một comment mô tả hàm gọn gàng ngay đó. Ngoài ra, chúng ta không còn nhận được đoạn mở đầu hay phần kết giải thích dài dòng, và cũng không có thêm comment thừa nào khác. Có thể thấy việc thêm system prompt dễ dàng hơn nhiều so với việc phải chỉnh sửa quá nhiều trong prompt, cụ thể là user message, rồi nhồi nhét hàng loạt yêu cầu bổ sung. Vậy nên đây là một giải pháp khá hiệu quả. Một lần nữa, nếu bạn gặp chút khó khăn với bài tập này thì cũng đừng quá lo lắng.

**[02:44]** Chúng ta sẽ còn tiếp tục có rất nhiều bài tập xuyên suốt khóa học này.
