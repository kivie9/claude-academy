# 3.13 — Bài tập dữ liệu có cấu trúc

- **Khóa học:** Claude trên Google Cloud · **Chương 3:** Truy cập Claude qua API
- **Link bài học gốc:** https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/structured-data
- **Bản tiếng Anh gốc:** [`13-structured-data-exercise.en.md`](./13-structured-data-exercise.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Đoạn mã thiết lập/model đã cập nhật trên Claude Academy:
> ```python
> messages = []
>
> add_user_message(messages, "Generate a very short event bridge rule as json")
> add_assistant_message(messages, "```json")
>
> text = chat(messages, stop_sequences=["```"])
>
> import json
>
> # Parse as JSON to validate and format
> parsed_json = json.loads(text.strip())
> ```

---

## Phụ đề / Lời giảng Video

**[00:00]** Hãy cùng làm nhanh một bài tập để đảm bảo bạn nắm thật chắc ý tưởng về **stop sequence** (chuỗi dừng) và **message prefilling** (điền trước nội dung tin nhắn). Trong bài tập này, bạn hãy viết lại chính xác đoạn code mà tôi đang hiển thị trên màn hình. Toàn bộ đoạn code này hẳn đã rất quen thuộc với bạn. Nếu nhìn vào prompt, yêu cầu là tạo ra ba câu lệnh AWS CLI mẫu khác nhau. Khi chạy đoạn code này, có thể bạn sẽ nhận được output trông gần giống như phần bên đây. Để dễ đọc hơn một chút, tôi đã render nó dưới dạng Markdown ở bên dưới. Đây là output mẫu ban đầu mà tôi nhận được. Bạn sẽ thấy nó đúng là trả về cho chúng ta ba câu lệnh mẫu khác nhau, nhưng lại kèm theo rất nhiều lời bình luận xung quanh. Có cả tiêu đề rồi các mục đánh số liệt kê từng câu lệnh riêng lẻ.

**[00:39]** Trong bài tập này, tôi muốn bạn lấy đoạn code này và chỉ sử dụng message prefilling cùng stop sequence để lấy được cả ba câu lệnh khác nhau trong một phản hồi duy nhất, nằm liền kề nhau mà không có bất kỳ bình luận hay giải thích nào thêm. Bạn chỉ được dùng message prefilling và stop sequence, tuyệt đối không chỉnh sửa prompt này. Hãy thử làm xem sao nhé. Tôi có để lại một gợi ý nhỏ ở đây để nhắc bạn: với message prefilling, bạn không bị giới hạn chỉ dùng các ký tự như dấu backtick. Bạn có thể điền trước bất kỳ nội dung phản hồi nào bạn muốn. Tôi khuyến khích bạn tạm dừng video ngay lúc này và tự thử sức với bài tập. Còn nếu không, tôi sẽ đi vào lời giải ngay bây giờ. Bắt đầu nào. Đây là cách chúng ta sẽ giải quyết bài toán này. Để giải quyết nó, điều đầu tiên tôi khuyên bạn nên làm là xem xét output khi chưa có bất kỳ prefilling hay stop sequence nào. Nếu nhìn vào phần kết quả chúng ta đang có ở đây, bạn sẽ thấy mỗi câu lệnh trong số ba câu lệnh đều được bọc trong một cặp ba dấu backtick. Vậy điểm khởi đầu hợp lý có lẽ là đưa vào một tin nhắn được điền trước

**[01:42]** gồm ba dấu backtick để ngầm bảo Claude hãy đi thẳng vào việc viết câu lệnh ngay lập tức và bỏ qua mọi lời bình luận mở đầu. Sau đó, chúng ta cũng có thể đặt một stop sequence là ba dấu backtick. Hãy xem cách này đưa chúng ta đến đâu. Tôi sẽ thêm một assistant message, bắt đầu mọi thứ bằng ba dấu backtick, và đặt một stop sequence là ba dấu backtick đóng. Hãy chạy thử xem kết quả ra sao. Output ban đầu trông khá hợp lý, nhưng vẫn chưa thực sự hoàn hảo. Đúng là tôi đã nhận được ba câu lệnh: một, hai và ba.

**[02:21]** Nhưng bạn sẽ để ý thấy từ `bash` cũng bị thêm vào ngay ở đầu. Vậy chính xác thì từ đó từ đâu mà ra? Để tôi chỉ cho bạn thấy Claude thực sự đang cố làm gì ở đây. Chúng ta đã cung cấp assistant message ban đầu gồm ba dấu backtick. Bất cứ khi nào bạn viết ba dấu backtick, điều đó ngầm báo hiệu rằng bạn đang viết nội dung Markdown. Và khi viết một code block Markdown bằng dấu backtick, bạn có thể tùy chọn thêm một định danh ngôn ngữ ngay tại vị trí này. Nếu bạn chọn thêm vào, thì khi render dưới dạng Markdown, nội dung bên trong cặp backtick đó sẽ được hiển thị với syntax highlighting (tô sáng cú pháp) theo ngôn ngữ tương ứng. Vì vậy trong trường hợp này, Claude đã quyết định điền `bash` ngay đây để báo rằng chúng ta nên dùng kiểu syntax highlighting của bash khi render đoạn nội dung này.

**[03:04]** Với chúng ta thì hoàn toàn không muốn điều đó xảy ra. Vì vậy, một cách để xử lý là chỉnh sửa lại tin nhắn prefill ngay tại đây và tự mình thêm sẵn `bash` vào. Làm như vậy sẽ cho Claude thấy cực kỳ rõ ràng rằng: đúng rồi, bạn đang ở bên trong một code block Markdown, và trong code block này, bạn cần viết ra các câu lệnh theo định dạng bash. Hãy thử chạy lại xem lần này thế nào. Được rồi, trông ổn hơn nhiều. Tuy nhiên, từ bước này trở đi, có lẽ sẽ có thêm hai vấn đề nữa mà bạn cần xử lý. Thứ nhất, đôi khi bạn sẽ chỉ nhận lại một câu lệnh duy nhất — đó là dấu hiệu cho thấy Claude có xu hướng muốn viết thành ba code block Markdown tách biệt nhau. Vấn đề thứ hai bạn có thể gặp phải là vì hiện tại chúng ta đang dùng code block `bash`, Claude có thể sẽ cố chèn thêm các comment (chú thích) theo cú pháp bash vào trong đó. Chẳng hạn như `"This command does XYZ"`, và bạn có thể thấy kiểu đó lặp lại. Chúng ta chắc chắn không muốn có những comment như vậy vì đó là một trong những yêu cầu của bài tập này. Vậy nên, để loại bỏ các comment đó đồng thời đảm bảo lấy được

**[04:08]** cả ba câu lệnh một cách ổn định hơn, chúng ta có thể sử dụng gợi ý mà tôi đã đưa ra cho bạn. Hãy nhớ gợi ý là message prefilling không chỉ giới hạn ở các ký tự đánh dấu như dấu backtick hay những thứ tương tự. Chúng ta còn có thể dùng message prefill để định hướng mạnh mẽ cách Claude trả lời. Trong trường hợp này, chúng ta có thể thêm vào một câu như "Here are all three commands in a single block without any comments", rồi đặt dấu hai chấm ngay sau đó và xuống dòng, để toàn bộ phần Markdown bắt đầu ở dòng kế tiếp. Giờ tôi sẽ chạy thử và chúng ta sẽ thu được output ổn định hơn nhiều. Tuyệt, trông rất ổn. Và tất nhiên dù tôi có chạy đi chạy lại cả ngày thì khả năng cao vẫn sẽ nhận được chính xác kết quả như mong muốn. Rất tốt.
