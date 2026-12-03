# 3.12 — Dữ liệu có cấu trúc

- **Khóa học:** Claude trên Google Cloud · **Chương 3:** Truy cập Claude qua API
- **Link bài học gốc:** https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/structured-data
- **Bản tiếng Anh gốc:** [`12-structured-data.en.md`](./12-structured-data.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Đoạn mã thiết lập/model cập nhật trên Claude Academy:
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

Khi bạn cần Claude tạo dữ liệu có cấu trúc như JSON, mã Python hay danh sách gạch đầu dòng, bạn thường gặp một vấn đề phổ biến: Claude luôn muốn tỏ ra hữu ích bằng cách thêm văn bản giải thích xung quanh nội dung. Điều này thường rất tốt, nhưng đôi khi bạn chỉ cần dữ liệu thô mà không có gì khác.

Hãy tưởng tượng bạn đang xây dựng một ứng dụng web giúp tạo các rule cho AWS EventBridge. Người dùng nhập mô tả, nhấn nút tạo và mong đợi nhận được đoạn JSON gọn gàng để sao chép và sử dụng ngay. Nếu Claude trả về JSON được bọc trong code block markdown kèm theo phần mở đầu và kết luận giải thích, người dùng sẽ không thể chỉ nhấn "sao chép tất cả" mà phải tự chọn thủ công đúng phần JSON đó.

Tình huống này thường xuyên xảy ra mỗi khi bạn tạo dữ liệu có cấu trúc (structured data). Claude có xu hướng tự nhiên là giải thích những gì nó làm, nhưng trong nhiều trường hợp, bạn chỉ muốn nhận đúng phần nội dung mình yêu cầu và không kèm thêm bất kỳ thứ gì khác.

## Kết hợp Stop Sequence với điền trước tin nhắn Assistant

Giải pháp là kết hợp hai kỹ thuật mà chúng ta đã tìm hiểu: stop sequence (chuỗi dừng) và assistant message prefilling (điền trước tin nhắn của assistant). Dưới đây là cách áp dụng trong thực tế:

```
messages = []

add_user_message(messages, "Generate a very short event bridge rule as json")
add_assistant_message(messages, "```json")

text = chat(messages, stop_sequences=["```"])
```

Khi chạy đoạn mã này, bạn sẽ chỉ nhận lại phần nội dung JSON mà không có định dạng markdown hay lời giải thích nào kèm theo.

## Cơ chế hoạt động bên dưới

Dưới đây là những gì diễn ra khi Claude xử lý yêu cầu của bạn:

- Claude đọc tin nhắn người dùng của bạn và nghĩ: "Mình cần viết một rule hoàn chỉnh và có lẽ nên mô tả thêm về nó"

- Mô hình nhìn thấy tin nhắn assistant đã được điền trước và hiểu rằng nó đã bắt đầu viết khối markdown JSON rồi

- Claude nghĩ: "Ồ, mình đã bắt đầu phần JSON rồi, nên giờ chỉ cần viết nội dung JSON thực tế thôi"

- Nó tạo ra phần nội dung JSON

- Khi Claude cố đóng khối markdown bằng `````, nó chạm đúng stop sequence và quá trình sinh nội dung dừng lại ngay lập tức

Kết quả là bạn nhận được toàn bộ phần nằm giữa đoạn mở đầu đã điền trước và stop sequence — chính xác là nội dung bạn mong muốn.

## Làm sạch dữ liệu đầu ra

Văn bản trả về có thể chứa vài ký tự xuống dòng dư thừa, nhưng bạn có thể dễ dàng xử lý gọn gàng:

```
import json

# Parse as JSON to validate and format
parsed_json = json.loads(text.strip())
```

Kỹ thuật này hiệu quả với mọi định dạng dữ liệu có cấu trúc, không chỉ riêng JSON. Dù bạn đang tạo mã Python, danh sách gạch đầu dòng hay bất kỳ định dạng nội dung cụ thể nào khác, bạn đều có thể dùng assistant message prefilling để bắt đầu phản hồi và dùng stop sequence để kết thúc đúng tại vị trí mong muốn.

Cách tiếp cận này mang lại cho bạn khả năng kiểm soát chính xác định dạng đầu ra của Claude, đảm bảo ứng dụng của bạn nhận được dữ liệu sạch, dùng được ngay mà không bị lẫn phần định dạng thừa hay lời bình luận gây ảnh hưởng đến quá trình xử lý tiếp theo.

---

## Phụ đề / Lời giảng Video

**[00:00]** stop sequences và việc điền sẵn tin nhắn assistant (assistant message prefilling) có thể kết hợp với nhau theo một cách cực kỳ mạnh mẽ. Đây là điều mà có lẽ bạn sẽ sử dụng rất thường xuyên, bất cứ khi nào cần tạo một dạng dữ liệu có cấu trúc nào đó. Để giúp bạn hiểu cách chúng phối hợp với nhau, hãy cùng mình xem qua một ví dụ thật nhanh. Giả sử chúng ta đang xây dựng một ứng dụng web giống như trên màn hình. Ứng dụng này sẽ tạo ra các rule EventBridge dựa trên dữ liệu người dùng nhập vào. Nếu bạn chưa quen, EventBridge rule được dùng trong AWS và về cơ bản chúng là những đoạn JSON nhỏ. Người dùng sẽ nhập một prompt như thế này rồi nhấn nút generate. Nhiều khả năng người dùng sẽ muốn thấy rule được tạo hiện ngay ở đây để họ có thể dễ dàng chọn nhanh hoặc nhấn vào nút sao chép nhỏ này rồi mang đi dùng ở nơi khác. Điểm quan trọng ở đây là một phần trải nghiệm người dùng cốt lõi đòi hỏi chúng ta chỉ hiển thị duy nhất đoạn JSON cho rule vừa tạo mà không có gì thêm. Vì vậy, nếu thay vào đó chúng ta hiển thị một phản hồi trông như thế này thì chắc chắn sẽ không hữu ích bằng cho người dùng. Chúng ta vẫn tạo ra được rule, nhưng giờ nó lại có thêm phần mở đầu ở phía trên và phần giải thích ở phía dưới. Kết quả là

**[01:04]** người dùng không thể dùng nút sao chép tất cả này được nữa. Họ sẽ phải tự tay bôi đen đúng đoạn JSON ở đó. Vậy nên đây là một ví dụ cho thấy chúng ta thực sự không muốn Claude quá nhiệt tình giải thích phần việc của mình. Chúng ta chỉ muốn một dữ liệu rất cụ thể và không có gì khác. Cần nói rõ rằng vấn đề này không chỉ giới hạn ở việc tạo JSON. Thực tế là bất cứ khi nào bạn dùng Claude để tạo một loại dữ liệu có cấu trúc nào đó — có thể là JSON, có thể là mã Python, hoặc thậm chí chỉ là một danh sách văn bản gạch đầu dòng — Claude rất hay cố chèn thêm phần mở đầu, phần kết hoặc vài lời bình luận bổ sung. Và trong nhiều tình huống như vậy, bạn không muốn những lời bình luận thừa đó. Bạn chỉ muốn nội dung thô mà bạn đã yêu cầu Claude tạo ra.

**[01:46]** Vì vậy, để giữ Claude đi đúng hướng và chỉ trả về phần nội dung thô mà chúng ta yêu cầu, không kèm thêm phần mở đầu, kết thúc hay lời giải thích nào khác, chúng ta có thể kết hợp stop sequence với một tin nhắn assistant được điền trước. Để tôi chỉ cho bạn cách làm. Tôi sẽ quay lại notebook của mình và tiếp tục bằng cách tạo một cell mới ở bên dưới. Tôi sẽ lại tạo một danh sách messages, thêm vào đó một tin nhắn người dùng với nội dung đại loại như tạo một rule EventBridge thật ngắn gọn dưới dạng JSON. Sau đó tôi sẽ truyền nó vào như thế này, rồi hãy cùng xem chúng ta nhận được gì ở lần thử đầu tiên này nhé. Ngay lập tức, có thể thấy chúng ta đã nhận lại được một đoạn JSON, nhưng tiếc là nó lại dính thêm mấy dấu backtick, backtick, backtick, JSON ở ngay đây và một cụm đóng tương ứng ở bên kia. Và để bạn thấy thật rõ ràng, các dấu backtick này được thêm vào nhằm định dạng toàn bộ nội dung đó dưới dạng markdown.

**[02:42]** Nhờ vậy nó sẽ được định dạng rất đẹp nếu bạn hiển thị dưới dạng văn bản markdown. Nhưng trong trường hợp của chúng ta, mình không muốn bất kỳ ký tự thừa nào cả. Mình chỉ muốn riêng đoạn JSON thô thôi. Để làm được điều đó, chúng ta có thể kết hợp hai thứ: dùng cả một tin nhắn assistant và một stop sequence. Trước mắt, chúng ta cứ viết code để làm việc đó trước, rồi sau đó mình sẽ cho bạn xem một sơ đồ giải thích cách mọi thứ hoạt động. Đầu tiên, mình sẽ điền sẵn một tin nhắn assistant. Cụ thể là thêm tin nhắn assistant, và nội dung điền sẵn sẽ là backtick, backtick, backtick, json. Sau đó ở lệnh gọi chat của mình, mình sẽ thêm vào stop sequences, sao cho bất cứ khi nào gặp một cụm backtick, backtick, backtick, mình muốn dừng quá trình sinh văn bản ngay lập tức. Giờ hãy chạy cell này và xem chúng ta nhận được gì. Được rồi, giờ chúng ta chỉ nhận lại đúng phần JSON. Bạn sẽ thấy có một vài ký tự xuống dòng trong này, nhưng hoàn toàn không sao cả. Chúng ta có thể dễ dàng loại bỏ những ký tự xuống dòng thừa đó bằng cách parse phản hồi như JSON hoặc gọi hàm strip. Vậy nên mình có thể gán text bằng kết quả chat, in text ra và

**[03:48]** sau đó ở cell tiếp theo bên dưới, mình có thể import json rồi gọi json loads với text đã được strip. Và khi mình chạy đoạn đó, đúng vậy, chúng ta chắc chắn nhận lại được một cấu trúc JSON được định dạng rất chuẩn chỉnh, có thể truy cập theo bất kỳ cách nào chúng ta mong muốn. Được rồi, vậy chính xác thì chuyện gì đang diễn ra với tin nhắn assistant và stop sequence? Để mình cho bạn xem một sơ đồ để phân tích chi tiết và đảm bảo mọi thứ thật rõ ràng. Một lần nữa, chúng ta có tin nhắn user, cùng với một tin nhắn assistant được điền sẵn và một stop sequence. Claude sẽ xem xét tất cả các thành phần khác nhau trong request này. Ban đầu, nó nhìn vào nội dung tin nhắn user và nghĩ: được rồi, rõ ràng là mình cần viết một rule đầy đủ, và có lẽ mình cũng nên mô tả thêm về nó.

**[04:33]** Vì thế có lẽ nên thêm phần mở đầu và phần kết vì đó vốn là xu hướng tự nhiên của Claude — nó muốn giải thích công việc mà nó đang làm. Nhưng ngay sau đó nó sẽ gặp tin nhắn assistant kia. Và đúng như chúng ta đã học ở video trước, Claude sẽ cho rằng mình đã viết sẵn đoạn đó trong phản hồi rồi. Thế là nó sẽ nghĩ: ồ, mình đã bắt đầu phần JSON rồi, vậy bây giờ việc duy nhất cần làm là viết tiếp nội dung JSON thực sự. Sau đó nó sẽ viết toàn bộ đoạn JSON này vào phần phản hồi. Và khi đi đến tận cuối, theo lẽ tự nhiên nó sẽ muốn đóng khối mã markdown mà nó tưởng mình đã mở trước đó, nên Claude sẽ định thêm cụm backtick, backtick, backtick để đóng lại. Tuy nhiên, ngay khoảnh khắc nó làm vậy, nó sẽ chạm phải stop sequence, thứ sẽ lập tức ngắt hoàn toàn quá trình sinh văn bản và trả phản hồi về cho chúng ta. Vậy nên bạn có thể hình dung những gì thực sự đang diễn ra ở đây giống như chúng ta đang nói: hãy bắt đầu bằng thứ này, kết thúc bằng thứ kia, và chỉ đưa cho tôi mọi thứ nằm ở giữa. Kết quả là chúng ta chỉ nhận về đúng phần mình thực sự quan tâm — duy nhất đoạn JSON. Và như mình đã đề cập, đây là một kỹ thuật rất mạnh mẽ mà chúng ta sẽ dùng rất thường xuyên. Bất cứ khi nào

**[05:37]** chúng ta muốn tạo ra một dạng dữ liệu có cấu trúc nào đó và chỉ nhận về đúng dữ liệu đó mà không kèm theo bất cứ thứ gì khác. Và hãy nhớ rằng, kỹ thuật này có thể áp dụng cho bất kỳ loại dữ liệu có cấu trúc nào, không chỉ giới hạn ở JSON. Vì vậy, bất cứ khi nào có một loại nội dung rất cụ thể cần tạo và bạn chỉ muốn lấy đúng nội dung đó mà không có thêm bình luận nào đi kèm, chúng ta sẽ cùng tìm hiểu cách sử dụng assistant message prefilling (điền trước tin nhắn của trợ lý) kết hợp với stop sequences (chuỗi dừng).
