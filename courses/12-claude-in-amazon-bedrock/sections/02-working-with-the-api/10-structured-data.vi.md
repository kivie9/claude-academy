# 2.10 — Dữ liệu có cấu trúc

- **Khóa học:** Claude với Amazon Bedrock · **Chương 2:** Làm việc với API
- **Link bài học gốc:** https://academy.claude.com/courses/claude-with-amazon-bedrock/structured-data
- **Bản tiếng Anh gốc:** [`10-structured-data.en.md`](./10-structured-data.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Đoạn mã thiết lập/model đã cập nhật trên Claude Academy:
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

Khi bạn cần Claude tạo dữ liệu có cấu trúc như JSON, mã Python hay danh sách gạch đầu dòng, bạn sẽ thường gặp một vấn đề phổ biến: Claude luôn muốn hỗ trợ tận tình bằng cách thêm văn bản giải thích, tiêu đề hoặc định dạng markdown xung quanh nội dung của bạn. Phần chú thích thêm này sẽ làm hỏng trải nghiệm người dùng khi bạn chỉ cần dữ liệu thô.

Hãy tưởng tượng bạn đang xây dựng một ứng dụng web tạo các rule cho AWS EventBridge. Người dùng nhập mô tả, nhấn nút tạo và kỳ vọng thấy đoạn JSON sạch để có thể sao chép và sử dụng ngay. Nếu Claude trả về JSON được bọc trong các khối mã markdown kèm theo văn bản giải thích, người dùng không thể chỉ sao chép toàn bộ phản hồi — họ phải tự tay chọn riêng phần JSON.

## Vấn đề với phản hồi mặc định

Mặc định, Claude có xu hướng định dạng đầu ra có cấu trúc như thế này:

```
# EventBridge Rule
```json

{
  "source": ["aws.ec2"],
  "detail-type": ["EC2 Instance State-change Notification"],
  "detail": {"state": ["running"]}
}

```
This rule captures EC2 instance state changes when instances start running or stop.
```

Mặc dù cách này rất hữu ích cho việc viết tài liệu, nhưng lại gây rắc rối khi bạn chỉ cần phần JSON để xử lý bằng code.

## Giải pháp: Điền sẵn tin nhắn Assistant (Prefilling) + Stop Sequences

Bạn có thể kết hợp việc điền sẵn tin nhắn assistant (assistant message prefilling) với các chuỗi dừng (stop sequences) để lấy chính xác nội dung mình muốn. Cách hoạt động như sau:

```
messages = []
add_user_message(messages, "Generate a very short event bridge rule as json")
add_assistant_message(messages, "```json")

text = chat(messages, stop_sequences=["```"])
```

Kỹ thuật này hoạt động theo cơ chế:

- Điền sẵn (prefill) tin nhắn assistant bằng dấu phân cách mở đầu của markdown

- Thiết lập stop sequence để dừng quá trình sinh nội dung khi Claude cố đóng khối mã

- Chỉ lấy phần nội dung nằm giữa các dấu phân cách này

## Cơ chế hoạt động bên dưới

Khi nhận được yêu cầu của bạn, Claude sẽ thấy tin nhắn assistant đã được điền sẵn và cho rằng nó đã bắt đầu viết khối mã JSON rồi. Thay vì tự thêm tiêu đề và dấu phân cách mở đầu, Claude sẽ đi thẳng vào việc tạo nội dung JSON thực tế.

Khi Claude viết xong JSON và theo tự nhiên muốn đóng khối mã markdown bằng `````, stop sequence sẽ lập tức dừng quá trình sinh nội dung và trả về phản hồi. Bạn chỉ nhận được đúng nội dung JSON mà không có bất kỳ định dạng thừa nào.

## Xử lý kết quả

Văn bản trả về có thể chứa một số ký tự xuống dòng, nhưng bạn có thể dễ dàng làm sạch chúng:

```
import json

# Parse as JSON to validate and format
parsed_data = json.loads(text.strip())

# Or just strip whitespace for other data types
clean_text = text.strip()
```

## Mở rộng ngoài JSON

Kỹ thuật này không chỉ giới hạn ở việc tạo JSON. Bạn có thể áp dụng nó cho bất kỳ loại dữ liệu có cấu trúc nào mà bạn chỉ muốn lấy phần nội dung, loại bỏ xu hướng tự nhiên thích thêm văn bản giải thích của Claude:

- Các đoạn mã Python

- Danh sách gạch đầu dòng

- Dữ liệu CSV

- Các tệp cấu hình

- Bất kỳ định dạng nào cần đầu ra sạch sẽ, dễ sao chép

Điểm mấu chốt là xác định được dấu phân cách mà Claude sẽ tự nhiên sử dụng xung quanh loại nội dung của bạn, sau đó điền sẵn dấu phân cách mở đầu và dừng lại ở dấu phân cách đóng. Cách này giúp bạn kiểm soát chính xác định dạng đầu ra trong khi vẫn tận dụng được bản năng định dạng tự nhiên của Claude.

---

## Phụ đề / Lời giảng Video

**[00:00]** stop sequences và kỹ thuật điền sẵn tin nhắn Assistant (Assistant message prefilling) có thể được kết hợp với nhau một cách cực kỳ mạnh mẽ — đây là điều bạn có thể sẽ dùng rất thường xuyên mỗi khi cần tạo một loại dữ liệu có cấu trúc nào đó. Để giúp bạn hiểu rõ cách hai cơ chế này phối hợp với nhau, hãy cùng mình xem qua một ví dụ rất nhanh. Hãy tưởng tượng chúng ta đang xây dựng một ứng dụng web giống như trên màn hình. Đây là một ứng dụng web giúp tạo các rule cho EventBridge dựa trên dữ liệu người dùng nhập vào. Nếu bạn chưa quen, EventBridge rule được dùng trong AWS và về cơ bản chúng là các đoạn JSON nhỏ. Người dùng sẽ nhập một prompt như thế này rồi nhấn nút tạo (generate). Và nhiều khả năng người dùng sẽ muốn thấy rule được tạo hiện ra để họ có thể dễ dàng chọn ngay hoặc nhấn vào nút sao chép nhỏ này rồi mang đi dùng ở nơi khác. Điểm quan trọng ở đây là một phần trải nghiệm người dùng cốt lõi là chúng ta chỉ muốn hiển thị đúng phần JSON của rule vừa tạo chứ không có gì khác. Vì vậy, nếu chúng ta hiển thị một phản hồi trông như thế này thì chắc chắn sẽ không hữu ích bằng cho người dùng của mình.

**[00:57]** Chúng ta vẫn tạo ra được rule đó, nhưng giờ nó lại có thêm phần tiêu đề ở trên cùng và đoạn chú thích ở dưới cùng. Lúc này người dùng không thể thực sự sử dụng nút sao chép tất cả (copy all) được nữa. Họ sẽ phải tự vào bôi đen thủ công đúng đoạn JSON đó. Đây là một ví dụ cho thấy đôi khi chúng ta thực sự không muốn Claude quá nhiệt tình giải thích phần việc của mình. Chúng ta chỉ muốn nhận về một dữ liệu rất cụ thể và không có gì khác. Nói rõ hơn, đây không phải là vấn đề chỉ gặp riêng khi tạo JSON. Thực tế là bất cứ khi nào bạn dùng Claude để tạo bất kỳ loại dữ liệu có cấu trúc nào — có thể là JSON, có thể là mã Python, hay thậm chí chỉ là một danh sách văn bản gạch đầu dòng — Claude rất thường hay cố chèn thêm tiêu đề, phần kết hoặc một số lời bình luận bổ sung.

**[01:39]** Và trong nhiều tình huống như vậy, bạn không muốn những lời bình luận thừa thãi đó. Bạn chỉ muốn nội dung thô mà bạn đã yêu cầu Claude tạo ra. Vì thế, để giữ Claude đi đúng hướng và chỉ trả về đúng nội dung thô mà chúng ta yêu cầu, không kèm tiêu đề, phần kết hay bình luận gì thêm, chúng ta có thể kết hợp stop sequence với một tin nhắn assistant được điền sẵn. Hãy để mình chỉ cho bạn cách làm. Mình sẽ quay lại notebook của mình và tiếp tục bằng cách tạo một cell mới ở bên dưới. Mình sẽ tạo lại một danh sách các tin nhắn, thêm vào một tin nhắn người dùng và nói đại loại như: hãy tạo một EventBridge rule rất ngắn dưới dạng JSON. Sau đó mình truyền nó vào như thế này. Hãy cùng xem chúng ta nhận được gì ở lần thử đầu tiên này nhé. Ngay lập tức, chúng ta thấy mình nhận về một đoạn JSON, nhưng tiếc là nó có thêm dấu backtick backtick backtick json ở đầu và một dấu đóng tương ứng ở cuối. Và để đảm bảo thật rõ ràng, các dấu backtick này được đặt vào để

**[02:40]** định dạng toàn bộ nội dung này thành markdown. Nhờ vậy nó sẽ hiển thị rất đẹp nếu bạn render nó dưới dạng văn bản markdown. Nhưng trong trường hợp của chúng ta, chúng ta không muốn bất kỳ ký tự thừa nào trong số đó. Chúng ta chỉ muốn đúng phần JSON thô mà thôi. Để làm được điều đó, chúng ta có thể thực hiện hai việc: sử dụng đồng thời một tin nhắn assistant và một stop sequence. Ngay bây giờ, chúng ta sẽ viết mã để thực hiện điều đó trước, rồi mình sẽ cho bạn xem một sơ đồ giải thích cách mọi thứ hoạt động. Đầu tiên, mình sẽ điền sẵn một tin nhắn assistant. Ta gọi hàm thêm tin nhắn assistant, và tin nhắn điền sẵn của mình sẽ là ba dấu backtick kèm chữ json (```json). Tiếp theo, trong lệnh gọi chat, mình sẽ thêm vào stop_sequences, và bất cứ khi nào thấy ba dấu backtick (```), mình muốn dừng quá trình sinh nội dung ngay lập tức. Bây giờ hãy chạy cell này và xem chúng ta nhận lại được gì.

**[03:28]** Được rồi, bây giờ chúng ta chỉ nhận được đúng phần JSON thôi. Bạn sẽ thấy có một vài ký tự xuống dòng ở đây, nhưng điều đó hoàn toàn bình thường. Chúng ta có thể dễ dàng loại bỏ các dòng trống thừa đó bằng cách parse phản hồi dưới dạng JSON, hoặc gọi hàm strip. Chẳng hạn mình có thể gán text bằng kết quả của chat, rồi in text ra. Sau đó ở cell tiếp theo bên dưới, mình có thể import thư viện json và gọi json.loads với text cùng strip trên text. Và khi mình chạy đoạn mã đó, đúng vậy, chúng ta chắc chắn nhận lại được một cấu trúc JSON được định dạng rất chuẩn chỉnh mà ta có thể truy cập theo đúng cách mong đợi. Rồi, vậy thực chất điều gì đang diễn ra với tin nhắn assistant và stop sequence?

**[04:11]** Hãy để mình cho bạn xem một sơ đồ để phân tích chi tiết mọi thứ và đảm bảo thật dễ hiểu nhé. Một lần nữa, chúng ta gửi tin nhắn người dùng, cung cấp một tin nhắn assistant điền sẵn và một stop sequence. Khi bạn gửi tất cả những thứ này lên Bedrock, Claude sẽ xem xét tất cả các thành phần khác nhau trong yêu cầu. Ban đầu, nó sẽ đọc nội dung tin nhắn người dùng và nghĩ rằng: được rồi, rất rõ ràng là mình cần viết một rule hoàn chỉnh, và có lẽ mình cũng nên mô tả nó nữa, vậy nên thêm vào một tiêu đề và một phần kết chẳng hạn — bởi đó là điều Claude thường tự nhiên muốn làm, nó muốn giải thích công việc mà nó đang thực hiện. Nhưng sau đó nó sẽ bắt gặp tin nhắn assistant điền sẵn kia. Và đúng như chúng ta đã học ở video trước, Claude sẽ cho rằng mình đã viết sẵn phần đó trong phản hồi rồi. Thế là nó sẽ tự nhủ: Ồ, mình đã bắt đầu phần JSON rồi, vậy nên giờ mình chỉ việc viết tiếp phần JSON thực tế thôi. Sau đó nó sẽ viết toàn bộ đoạn JSON này vào trong phản hồi.

**[05:01]** Và rồi khi đến đoạn cuối cùng, theo tự nhiên nó sẽ muốn đóng khối mã markdown mà nó nghĩ là mình đã mở trước đó. Vì vậy Claude sẽ định đặt vào chuỗi đóng gồm ba dấu backtick. Tuy nhiên, ngay khi nó vừa làm thế, nó sẽ chạm phải stop sequence, làm dừng hoàn toàn quá trình sinh nội dung và lập tức trả phản hồi về cho chúng ta. Bạn có thể hình dung những gì thực sự diễn ra ở đây giống như việc chúng ta nói: hãy bắt đầu bằng cái này, kết thúc bằng cái kia, và chỉ đưa cho tôi mọi thứ nằm ở giữa thôi. Kết quả là chúng ta chỉ nhận lại được đúng phần mình thực sự quan tâm — chỉ duy nhất phần JSON. Và như mình đã đề cập, đây là một kỹ thuật thực sự mạnh mẽ mà chúng ta sẽ dùng rất thường xuyên bất cứ khi nào muốn tạo dữ liệu có cấu trúc và chỉ lấy đúng dữ liệu đó mà không kèm bất cứ thứ gì khác. Và hãy nhớ rằng, kỹ thuật này có thể áp dụng cho bất kỳ loại dữ liệu có cấu trúc nào, chứ không chỉ giới hạn ở JSON. Vì vậy, bất cứ khi nào bạn có một nội dung rất cụ thể muốn tạo và chỉ muốn lấy đúng nội dung đó mà không có bình luận thừa đi kèm, hãy nghĩ đến việc kết hợp điền sẵn tin nhắn assistant cùng với stop sequences nhé.
