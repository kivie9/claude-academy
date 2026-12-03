# 2.11 — Bài tập dữ liệu có cấu trúc

- **Khóa học:** Claude với Amazon Bedrock · **Chương 2:** Làm việc với API
- **Link bài học gốc:** https://academy.claude.com/courses/claude-with-amazon-bedrock/structured-data
- **Bản tiếng Anh gốc:** [`11-structured-data-exercise.en.md`](./11-structured-data-exercise.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Đoạn mã thiết lập/model được cập nhật trên Claude Academy:
> ```python
> # EventBridge Rule
> ```json
> {
>   "source": ["aws.ec2"],
>   "detail-type": ["EC2 Instance State-change Notification"],
>   "detail": {"state": ["running"]}
> }
> ```
> This rule captures EC2 instance state changes when instances start running or stop.
>
> messages = []
> add_user_message(messages, "Generate a very short event bridge rule as json")
> add_assistant_message(messages, "```json")
>
> text = chat(messages, stop_sequences=["```"])
> ```

---

## Phụ đề / Lời giảng Video

**[00:00]** Hãy cùng làm nhanh một bài tập nhỏ để chắc chắn bạn nắm thật rõ ý tưởng về stop sequence và message pre-filling (điền trước nội dung phản hồi). Trong bài tập này, bạn hãy viết lại chính xác đoạn mã đang hiển thị trên màn hình. Toàn bộ đoạn mã này hẳn đã rất quen thuộc với bạn. Nếu nhìn vào prompt, yêu cầu đặt ra là tạo ba câu lệnh AWS CLI mẫu khác nhau. Khi chạy đoạn mã này, kết quả trả về có thể sẽ trông gần giống như phần hiển thị ở đây. Để dễ đọc hơn một chút, tôi đã render kết quả dưới dạng Markdown ở bên dưới. Đây là đầu ra mẫu ban đầu mà tôi nhận được. Bạn sẽ thấy nó đúng là trả về ba câu lệnh mẫu khác nhau, nhưng lại kèm theo rất nhiều lời giải thích xung quanh — gồm một tiêu đề và danh sách đánh số cho từng câu lệnh.

**[00:39]** Với bài tập này, tôi muốn bạn dùng chính đoạn mã đó, kết hợp kỹ thuật message pre-filling và stop sequence để nhận về cả ba câu lệnh khác nhau trong một phản hồi duy nhất, đặt sát ngay cạnh nhau mà không có bất kỳ bình luận hay giải thích bổ sung nào. Tôi muốn bạn thực hiện việc này chỉ bằng message pre-filling và stop sequence, tuyệt đối không chỉnh sửa prompt gốc. Hãy thử làm ngay nhé. Tôi cũng có để lại một gợi ý nhỏ trên màn hình để nhắc bạn rằng: với message pre-filling, bạn không bị giới hạn ở việc chỉ dùng các ký tự như ba dấu backtick (```). Bạn có thể điền trước bất kỳ nội dung phản hồi nào bạn muốn. Tôi khuyến khích bạn tạm dừng video lúc này và tự tay giải bài tập trước.

**[01:19]** Còn nếu bạn đã sẵn sàng, tôi sẽ đi vào lời giải ngay sau đây. Cách chúng ta giải quyết bài toán này như sau: bước đầu tiên tôi khuyên bạn nên làm là xem xét kết quả đầu ra khi chưa dùng bất kỳ pre-filling hay stop sequence nào. Nhìn vào kết quả hiện tại, bạn sẽ thấy mỗi câu lệnh trong ba câu lệnh đều được bọc trong cặp ba dấu backtick. Vì vậy, một điểm khởi đầu hợp lý là điền trước một assistant message (tin nhắn trợ lý) gồm ba dấu backtick, nhằm ra hiệu cho Claude bắt đầu viết thẳng câu lệnh và bỏ qua mọi lời mào đầu. Đồng thời, chúng ta cũng có thể đặt stop sequence là ba dấu backtick. Hãy xem cách này đưa chúng ta đi được tới đâu.

**[01:57]** Tôi sẽ thêm một `add_assistant_message` bắt đầu bằng ba dấu backtick, và đặt `stop_sequences` là ba dấu backtick đóng lại. Hãy chạy thử và xem kết quả thế nào. Đầu ra ban đầu trông khá ổn, nhưng vẫn chưa hoàn hảo. Tôi đúng là đã nhận được ba câu lệnh: một, hai và ba. Tuy nhiên, bạn sẽ thấy có thêm từ `bash` xuất hiện ngay ở đầu. Vậy chính xác từ đó ở đâu ra? Hãy để tôi chỉ cho bạn thấy Claude thực sự đang cố làm gì ở đây. Chúng ta đã cung cấp phần mở đầu cho tin nhắn assistant là ba dấu backtick đó.

**[02:36]** Bất cứ khi nào bạn viết ba dấu backtick, điều đó báo hiệu bạn đang viết một khối mã Markdown, và khi viết code block trong Markdown bằng dấu backtick, bạn có thể tùy chọn thêm tên ngôn ngữ ngay sau đó. Nếu thêm tên ngôn ngữ, khi render Markdown, nội dung bên trong cặp backtick sẽ được tô sáng cú pháp (syntax highlighting) theo ngôn ngữ đó. Trong trường hợp này, Claude đã tự thêm `bash` ngay tại đây để báo rằng nên dùng cú pháp `bash` khi hiển thị đoạn này. Nhưng với chúng ta, điều đó hoàn toàn không mong muốn. Vậy một cách để xử lý vấn đề này là điều chỉnh lại tin nhắn điền trước và tự mình đưa sẵn chữ `bash` vào đó.

**[03:14]** Làm như vậy sẽ báo cho Claude biết thật rõ ràng rằng: đúng rồi, bạn đang ở bên trong một code block Markdown, và trong khối này bạn chỉ cần viết ra các câu lệnh định dạng bash. Hãy chạy lại thử xem kết quả ra sao. Ổn hơn nhiều rồi đấy. Tuy nhiên, từ điểm này, có lẽ vẫn còn hai lỗi nữa bạn sẽ cần xử lý. Thứ nhất, đôi khi bạn chỉ nhận lại một câu lệnh duy nhất — dấu hiệu cho thấy Claude có xu hướng muốn tách thành ba code block Markdown riêng biệt. Vấn đề thứ hai bạn có thể gặp phải là vì hiện tại chúng ta đang dùng một code block `bash`, Claude có thể sẽ chèn thêm các dòng chú thích (comment) kiểu bash vào bên trong.

**[03:51]** Chẳng hạn nó có thể viết những dòng như câu lệnh này làm việc xyz lặp đi lặp lại. Và tất nhiên chúng ta không muốn có các comment đó, vì yêu cầu của bài tập này là không được kèm chú thích. Để loại bỏ hoàn toàn các comment này và đảm bảo lấy đủ cả ba câu lệnh một cách ổn định hơn, chúng ta có thể dùng gợi ý lúc nãy tôi đã đưa ra. Hãy nhớ lại gợi ý: message pre-filling không chỉ giới hạn ở việc đặt các ký tự như dấu backtick. Chúng ta còn có thể dùng message pre-filling để định hướng mạnh mẽ cách Claude trả lời. Trong trường hợp này, ta có thể điền trước một câu như: đây là cả ba câu lệnh nằm trong một khối duy nhất và không có bất kỳ chú thích nào.

**[04:35]** Sau đó tôi đặt thêm dấu hai chấm ngay tại đó rồi xuống dòng, để toàn bộ phần Markdown bắt đầu ở dòng kế tiếp. Giờ tôi sẽ chạy thử đoạn mã này, và kết quả thu được hẳn sẽ ổn định hơn nhiều. Tuyệt, kết quả trông rất ổn rồi. Và dĩ nhiên tôi có thể chạy đi chạy lại bao nhiêu lần tùy thích, nhiều khả năng chúng ta vẫn sẽ nhận được chính xác kết quả mong muốn. Rất tốt rồi.
