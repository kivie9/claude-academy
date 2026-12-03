# 3.11 — Dữ liệu có cấu trúc

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 3:** Truy cập Claude qua API
- **Link bài học gốc:** https://academy.claude.com/courses/building-with-the-claude-api/structured-data
- **Bản tiếng Anh gốc:** [`11-structured-data.en.md`](./11-structured-data.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Bài học này hoạt động với Claude Haiku 4.5, model mà khóa học này sử dụng. Các model Claude 4.6 trở về sau sẽ trả về lỗi khi một request kết thúc bằng tin nhắn assistant được điền sẵn (prefilled assistant message). Trên các model đó, hãy sử dụng structured outputs để lấy JSON.

Khi bạn cần Claude tạo dữ liệu có cấu trúc như JSON, mã Python hay danh sách gạch đầu dòng, bạn thường gặp một vấn đề phổ biến: Claude luôn muốn tỏ ra hữu ích bằng cách thêm văn bản giải thích xung quanh nội dung. Điều này thường rất tốt, nhưng đôi khi bạn chỉ cần dữ liệu thô mà không có gì khác.

Hãy tưởng tượng bạn đang xây dựng một ứng dụng web tạo các rule cho AWS EventBridge. Người dùng nhập mô tả, nhấn nút tạo và kỳ vọng thấy đoạn JSON sạch để có thể sao chép và sử dụng ngay. Nếu Claude trả về JSON được bọc trong các khối mã markdown kèm theo văn bản giải thích, người dùng không thể chỉ sao chép toàn bộ phản hồi — họ phải tự tay chọn riêng phần JSON.

## Vấn đề với phản hồi mặc định

Theo mặc định, khi bạn yêu cầu Claude tạo JSON, bạn có thể nhận được kết quả như sau:

```
```json

{
 "source": ["aws.ec2"],
 "detail-type": ["EC2 Instance State-change Notification"],
 "detail": {
 "state": ["running"]
 }
}

```

This rule captures EC2 instance state changes when instances start running.
```

Đoạn JSON này hoàn toàn đúng, nhưng lại được bọc trong định dạng markdown và đi kèm văn bản giải thích. Đối với một ứng dụng web nơi người dùng cần sao chép JSON thô, điều này gây bất tiện cho trải nghiệm người dùng.

## Giải pháp: Điền sẵn tin nhắn Assistant (Prefilling) + Stop Sequences

Bạn có thể kết hợp việc điền sẵn tin nhắn assistant (assistant message prefilling) với các chuỗi dừng (stop sequences) để lấy chính xác nội dung mình muốn. Cách hoạt động như sau:

```
messages = []

add_user_message(messages, "Generate a very short event bridge rule as json")
add_assistant_message(messages, "```json")

text = chat(messages, stop_sequences=["```"])
```

Kỹ thuật này hoạt động theo cơ chế:

- Tin nhắn user cho Claude biết cần tạo nội dung gì

- Tin nhắn assistant được điền sẵn khiến Claude nghĩ rằng nó đã bắt đầu một khối mã markdown

- Claude tiếp tục bằng cách chỉ viết phần nội dung JSON

- Khi Claude cố gắng đóng khối mã bằng `````, stop sequence sẽ lập tức kết thúc quá trình sinh văn bản

Kết quả là một đoạn JSON sạch, không có định dạng thừa:

```
{
 "source": ["aws.ec2"],
 "detail-type": ["EC2 Instance State-change Notification"],
 "detail": {
 "state": ["running"]
 }
}
```

## Xử lý phản hồi

Bạn có thể thấy một vài ký tự xuống dòng thừa trong phản hồi. Những ký tự này rất dễ xử lý:

```
import json

# Clean up and parse the JSON
clean_json = json.loads(text.strip())
```

## Mở rộng ngoài JSON

Kỹ thuật này không chỉ giới hạn ở việc tạo JSON. Hãy sử dụng nó bất cứ khi nào bạn cần dữ liệu có cấu trúc mà không có lời bình luận:

- Các đoạn mã Python

- Danh sách gạch đầu dòng

- Dữ liệu CSV

- Bất kỳ nội dung có định dạng nào mà bạn chỉ muốn phần nội dung cốt lõi, không cần giải thích

Điểm mấu chốt là xác định xem Claude thường có xu hướng bọc nội dung của bạn trong định dạng gì, sau đó dùng chính dấu hiệu đó làm prefill và stop sequence. Với mã nguồn, đó thường là các khối mã markdown. Với danh sách, đó có thể là các ký hiệu định dạng khác.

Cách tiếp cận này mang lại cho bạn quyền kiểm soát chính xác định dạng đầu ra của Claude, giúp việc tích hợp nội dung do AI tạo vào các ứng dụng đòi hỏi dữ liệu sạch và có cấu trúc trở nên dễ dàng hơn nhiều.

---

## Phụ đề / Lời giảng Video

**[00:00]** stop sequences và việc điền sẵn tin nhắn assistant (assistant message prefilling) có thể kết hợp với nhau theo một cách cực kỳ mạnh mẽ. Đây là điều mà có lẽ bạn sẽ sử dụng rất thường xuyên, bất cứ khi nào cần tạo một dạng dữ liệu có cấu trúc nào đó. Để giúp bạn hiểu cách chúng phối hợp với nhau, hãy cùng mình xem qua một ví dụ thật nhanh. Giả sử chúng ta đang xây dựng một ứng dụng web giống như trên màn hình. Ứng dụng này sẽ tạo ra các rule EventBridge dựa trên dữ liệu người dùng nhập vào. Nếu bạn chưa quen, EventBridge rule được dùng trong AWS và về cơ bản chúng là những đoạn JSON nhỏ. Người dùng sẽ nhập một prompt như thế này rồi nhấn nút generate. Nhiều khả năng người dùng sẽ muốn thấy rule được tạo hiện ngay ở đây để họ có thể dễ dàng chọn nhanh hoặc nhấn vào nút sao chép nhỏ này rồi mang đi dùng ở nơi khác. Điểm quan trọng ở đây là một phần trải nghiệm người dùng cốt lõi đòi hỏi chúng ta chỉ hiển thị duy nhất đoạn JSON cho rule vừa tạo mà không có gì thêm. Vì vậy, nếu thay vào đó chúng ta hiển thị một phản hồi trông như thế này thì chắc chắn sẽ không hữu ích bằng cho người dùng. Chúng ta vẫn tạo ra được rule, nhưng giờ nó lại có thêm phần mở đầu ở phía trên và phần giải thích ở phía dưới. Kết quả là

**[01:04]** người dùng không thể dùng nút sao chép tất cả này được nữa. Họ sẽ phải tự tay bôi đen đúng đoạn JSON ở đó. Vậy nên đây là một ví dụ cho thấy chúng ta thực sự không muốn Claude quá nhiệt tình giải thích phần việc của mình. Chúng ta chỉ muốn một dữ liệu rất cụ thể và không có gì khác. Cần nói rõ rằng vấn đề này không chỉ giới hạn ở việc tạo JSON. Thực tế là bất cứ khi nào bạn dùng Claude để tạo một loại dữ liệu có cấu trúc nào đó — có thể là JSON, có thể là mã Python, hoặc thậm chí chỉ là một danh sách văn bản gạch đầu dòng — Claude rất hay cố chèn thêm phần mở đầu, phần kết hoặc vài lời bình luận bổ sung. Và trong nhiều tình huống như vậy, bạn không muốn những lời bình luận thừa đó. Bạn chỉ muốn nội dung thô mà bạn đã yêu cầu Claude tạo ra.

**[01:46]** Vì vậy, để giữ Claude đi đúng hướng, chỉ trả về nội dung thô mà chúng ta yêu cầu chứ không kèm theo phần mở đầu, phần kết hay bất kỳ lời giải thích nào, chúng ta có thể dùng stop sequence kết hợp với một tin nhắn assistant được điền sẵn. Để mình chỉ cho bạn cách làm. Mình sẽ quay lại notebook của mình và tiếp tục bằng cách tạo một cell mới ở dưới đây. Một lần nữa mình sẽ tạo danh sách các message, rồi thêm vào một user message. Mình sẽ yêu cầu đại loại như: tạo một EventBridge rule thật ngắn dưới dạng JSON. Sau đó mình truyền nó vào như thế này, rồi cùng xem thử kết quả nhận được ở lần thử đầu tiên này là gì. Ngay lập tức, chúng ta thấy mình nhận lại được một đoạn JSON, nhưng không may là nó có thêm cụm dấu backtick, backtick, backtick, json ngay ở đầu, và một cụm đóng tương ứng ở cuối. Để nói cho thật rõ thì các dấu backtick này dùng để định dạng toàn bộ nội dung thành markdown.

**[02:42]** Nhờ vậy nó sẽ được định dạng rất đẹp nếu bạn hiển thị dưới dạng văn bản markdown. Nhưng trong trường hợp của chúng ta, mình không muốn bất kỳ ký tự thừa nào cả. Mình chỉ muốn riêng đoạn JSON thô thôi. Để làm được điều đó, chúng ta có thể kết hợp hai thứ: dùng cả một tin nhắn assistant và một stop sequence. Trước mắt, chúng ta cứ viết code để làm việc đó trước, rồi sau đó mình sẽ cho bạn xem một sơ đồ giải thích cách mọi thứ hoạt động. Đầu tiên, mình sẽ điền sẵn một tin nhắn assistant. Cụ thể là thêm tin nhắn assistant, và nội dung điền sẵn sẽ là backtick, backtick, backtick, json. Sau đó ở lệnh gọi chat của mình, mình sẽ thêm vào stop sequences, sao cho bất cứ khi nào gặp một cụm backtick, backtick, backtick, mình muốn dừng quá trình sinh văn bản ngay lập tức. Giờ hãy chạy cell này và xem chúng ta nhận được gì. Được rồi, giờ chúng ta chỉ nhận lại đúng phần JSON. Bạn sẽ thấy có một vài ký tự xuống dòng trong này, nhưng hoàn toàn không sao cả. Chúng ta có thể dễ dàng loại bỏ những ký tự xuống dòng thừa đó bằng cách parse phản hồi như JSON hoặc gọi hàm strip. Vậy nên mình có thể gán text bằng kết quả chat, in text ra và

**[03:48]** sau đó ở cell tiếp theo bên dưới, mình có thể import json rồi gọi json loads với text đã được strip. Và khi mình chạy đoạn đó, đúng vậy, chúng ta chắc chắn nhận lại được một cấu trúc JSON được định dạng rất chuẩn chỉnh, có thể truy cập theo bất kỳ cách nào chúng ta mong muốn. Được rồi, vậy chính xác thì chuyện gì đang diễn ra với tin nhắn assistant và stop sequence? Để mình cho bạn xem một sơ đồ để phân tích chi tiết và đảm bảo mọi thứ thật rõ ràng. Một lần nữa, chúng ta có tin nhắn user, cùng với một tin nhắn assistant được điền sẵn và một stop sequence. Claude sẽ xem xét tất cả các thành phần khác nhau trong request này. Ban đầu, nó nhìn vào nội dung tin nhắn user và nghĩ: được rồi, rõ ràng là mình cần viết một rule đầy đủ, và có lẽ mình cũng nên mô tả thêm về nó.

**[04:33]** Vì thế có lẽ nên thêm phần mở đầu và phần kết vì đó vốn là xu hướng tự nhiên của Claude — nó muốn giải thích công việc mà nó đang làm. Nhưng ngay sau đó nó sẽ gặp tin nhắn assistant kia. Và đúng như chúng ta đã học ở video trước, Claude sẽ cho rằng mình đã viết sẵn đoạn đó trong phản hồi rồi. Thế là nó sẽ nghĩ: ồ, mình đã bắt đầu phần JSON rồi, vậy bây giờ việc duy nhất cần làm là viết tiếp nội dung JSON thực sự. Sau đó nó sẽ viết toàn bộ đoạn JSON này vào phần phản hồi. Và khi đi đến tận cuối, theo lẽ tự nhiên nó sẽ muốn đóng khối mã markdown mà nó tưởng mình đã mở trước đó, nên Claude sẽ định thêm cụm backtick, backtick, backtick để đóng lại. Tuy nhiên, ngay khoảnh khắc nó làm vậy, nó sẽ chạm phải stop sequence, thứ sẽ lập tức ngắt hoàn toàn quá trình sinh văn bản và trả phản hồi về cho chúng ta. Vậy nên bạn có thể hình dung những gì thực sự đang diễn ra ở đây giống như chúng ta đang nói: hãy bắt đầu bằng thứ này, kết thúc bằng thứ kia, và chỉ đưa cho tôi mọi thứ nằm ở giữa. Kết quả là chúng ta chỉ nhận về đúng phần mình thực sự quan tâm — duy nhất đoạn JSON. Và như mình đã đề cập, đây là một kỹ thuật rất mạnh mẽ mà chúng ta sẽ dùng rất thường xuyên. Bất cứ khi nào

**[05:37]** chúng ta muốn tạo ra một dạng dữ liệu có cấu trúc nào đó và chỉ nhận về đúng dữ liệu đó mà không kèm theo bất cứ thứ gì khác. Và hãy nhớ rằng, kỹ thuật này có thể áp dụng cho bất kỳ loại dữ liệu có cấu trúc nào, không chỉ giới hạn ở JSON. Vì vậy, bất cứ khi nào có một loại nội dung rất cụ thể cần tạo và bạn chỉ muốn lấy đúng nội dung đó mà không có thêm bình luận nào đi kèm, chúng ta sẽ cùng tìm hiểu cách sử dụng assistant message prefilling (điền trước tin nhắn của trợ lý) kết hợp với stop sequences (chuỗi dừng).
