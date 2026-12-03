# 3.11 — Kiểm soát đầu ra của mô hình

- **Khóa học:** Claude trên Google Cloud · **Chương 3:** Truy cập Claude qua API
- **Link bài học gốc:** https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/controlling-model-output
- **Bản tiếng Anh gốc:** [`11-controlling-model-output.en.md`](./11-controlling-model-output.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Đoạn mã thiết lập/model được cập nhật trên Claude Academy:
> ```python
> messages = []
> add_user_message(messages, "Is tea or coffee better at breakfast?")
> add_assistant_message(messages, "Coffee is better because")
> answer = chat(messages)
>
> def chat(messages, system=None, temperature=1.0, stop_sequences=[]):
>     params = {
>         "model": model,
>         "max_tokens": 1000,
>         "messages": messages,
>         "temperature": temperature
>     }
>     if system:
>         params["system"] = system
>     if stop_sequences:
>         params["stop_sequences"] = stop_sequences
>
>     message = client.messages.create(**params)
>     return message.content[0].text
> ```

Ngoài việc viết prompt tốt hơn, có hai kỹ thuật mạnh mẽ giúp bạn kiểm soát đầu ra của Claude: điền sẵn tin nhắn assistant (prefilled assistant messages) và chuỗi dừng (stop sequences). Các phương pháp này cho phép bạn kiểm soát chính xác cách Claude phản hồi cũng như thời điểm mô hình dừng tạo văn bản.

## Tin nhắn Assistant được điền sẵn (Prefilled Assistant Messages)

Kỹ thuật **message prefilling** (điền sẵn tin nhắn) cho phép bạn cung cấp phần mở đầu cho câu trả lời của Claude, và Claude sẽ viết tiếp từ điểm bắt đầu đó. Kỹ thuật này cực kỳ hữu ích để định hướng Claude theo một chiều cụ thể.

Cách hoạt động như sau: thay vì chỉ gửi một user message, bạn thêm một assistant message vào cuối danh sách tin nhắn. Claude nhìn thấy assistant message này và hiểu rằng: "Mình đã bắt đầu trả lời câu hỏi này rồi, nên mình sẽ viết tiếp từ chỗ còn dang dở."

Ví dụ, nếu bạn hỏi "Trà hay cà phê tốt hơn vào bữa sáng?" mà không dùng prefilling, Claude thường sẽ đưa ra câu trả lời cân bằng, nhắc đến cả hai lựa chọn. Nhưng nếu bạn thêm một assistant message với nội dung "Cà phê tốt hơn vì", Claude sẽ tiếp nối từ đó và đưa ra các lập luận ủng hộ cà phê.

Điều cốt lõi cần nắm là Claude sẽ viết tiếp chính xác từ chỗ phần văn bản bạn điền sẵn kết thúc. Nếu bạn viết "Cà phê tốt hơn vì", Claude sẽ không lặp lại cụm từ đó — nó sẽ nối tiếp ngay sau chữ "vì" và hoàn thành ý.

Dưới đây là cấu trúc code:

```
messages = []
add_user_message(messages, "Is tea or coffee better at breakfast?")
add_assistant_message(messages, "Coffee is better because")
answer = chat(messages)
```

Bạn có thể định hướng Claude theo bất kỳ chiều nào bằng kỹ thuật này:

- Ủng hộ cà phê: "Cà phê tốt hơn vì"

- Ủng hộ trà: "Trà tốt hơn vì"

- Đưa ra quan điểm trái ngược: "Không loại nào quá tốt vì"

## Chuỗi dừng (Stop Sequences)

**Stop sequences** (chuỗi dừng) buộc Claude kết thúc câu trả lời ngay khi nó sinh ra một chuỗi ký tự cụ thể. Kỹ thuật này rất lý tưởng để kiểm soát độ dài hoặc điểm kết thúc của phản hồi.

Ý tưởng rất đơn giản: bạn cung cấp một danh sách các chuỗi ký tự, và khi Claude sinh ra bất kỳ chuỗi nào trong số đó, nó sẽ dừng ngay lập tức và trả về toàn bộ nội dung đã sinh tính đến thời điểm đó.

Ví dụ, nếu bạn yêu cầu Claude "Đếm từ 1 đến 10" với stop sequence là "5", bạn sẽ nhận được:

```
add_user_message(messages, "Count from 1 to 10")
answer = chat(messages, stop_sequences=["5"])
```

Kết quả trả về là: "1, 2, 3, 4, " — dừng lại ngay trước khi ký tự "5" xuất hiện trong đầu ra.

Bạn có thể thiết lập stop sequences chính xác hơn nữa. Nếu muốn tránh dấu phẩy và khoảng trắng thừa ở cuối, hãy dùng `stop_sequences=[", 5"]`. Cách này sẽ cho kết quả gọn gàng hơn: "1, 2, 3, 4".

Stop sequences đặc biệt hữu ích cho việc:

- Giới hạn độ dài danh sách

- Dừng tại các dấu hiệu hoặc ký tự phân tách (delimiter) cụ thể

- Tạo định dạng đầu ra nhất quán

- Ngăn chặn các câu trả lời quá dài

Cả hai kỹ thuật đều mang lại cho bạn khả năng kiểm soát chi tiết hành vi của Claude, giúp tạo ra các phản hồi dễ dự đoán và bám sát mục tiêu hơn cho ứng dụng của bạn.

---

## Phụ đề / Lời giảng Video

**[00:00]** Bên cạnh việc thay đổi các prompt gửi cho Claude, còn có hai cách khác giúp chúng ta tác động mạnh mẽ đến đầu ra nhận được. Trong video này, chúng ta sẽ tìm hiểu hai kỹ thuật đó. Thứ nhất là điền sẵn assistant message (pre-filling assistant messages), và thứ hai là stop sequences. Trước tiên, hãy xem xét kỹ thuật điền sẵn assistant message. Giả sử chúng ta gửi cho Claude một câu hỏi thực sự khó trả lời, chẳng hạn như trà hay cà phê tốt hơn vào bữa sáng? Tôi hoàn toàn không biết Claude sẽ trả lời thế nào. Thực tế, hãy quay lại Jupyter notebook một chút để xem ban đầu chúng ta nhận được phản hồi ra sao. Trở lại trong notebook, tôi tạo một danh sách messages rỗng. Sau đó, tôi thêm một user message với nội dung hỏi trà hay cà phê tốt hơn vào bữa sáng. Tiếp theo, tôi truyền danh sách messages này vào hàm chat, rồi in câu trả lời nhận được. Tôi sẽ chạy đoạn code này. Khi nhìn vào phản hồi, bạn sẽ thấy Claude không đứng hẳn về phía nào cả. Thay vào đó, Claude chọn cách trả lời trung dung, kiểu như có người thích trà và có người thích cà phê. Nhìn chung, câu trả lời này hoàn toàn

**[01:04]** ổn, nhưng sẽ có những tình huống bạn muốn định hướng câu trả lời của Claude theo một chiều nhất định. Chẳng hạn, có trường hợp bạn luôn muốn Claude nghiêng về phía ủng hộ trà, hoặc trường hợp khác lại muốn nó ủng hộ cà phê. Một cách để làm điều đó là điền sẵn (pre-fill) phản hồi của assistant. Với kỹ thuật message pre-filling, chúng ta vẫn tạo một danh sách tin nhắn và đưa user prompt vào bên trong, nhưng có một điểm khác biệt nhỏ. Bạn sẽ tự tay thêm một assistant message vào cuối cùng và tự viết nội dung cho assistant message đó. Ở phía Claude, bạn có thể hình dung quá trình diễn ra đằng sau như sau: Claude nhìn thấy tin nhắn đầu tiên và hiểu rằng người dùng muốn biết ý kiến của mình về cà phê và trà. Sau đó, nó xem tiếp tin nhắn thứ hai — vốn là một assistant message. Và vì đó là assistant message, Claude sẽ tự nhủ: à, có vẻ như mình đã có sẵn vài suy nghĩ về vấn đề này rồi.

**[02:01]** Vì vậy mình nên viết tiếp câu trả lời cuối cùng bằng cách lấy đoạn này làm điểm khởi đầu. Về cơ bản, Claude sẽ dùng đoạn văn bản đó làm phần mở đầu cho phản hồi của nó. Khi nhìn thấy câu "Cà phê tốt hơn vì", Claude sẽ bị định hướng rất mạnh theo hướng lập luận rằng cà phê tốt hơn cho bữa sáng. Do đó, nhiều khả năng Claude sẽ trả về phần assistant message tiếp theo đại loại như "nó có hàm lượng caffeine cao hơn", tức là đang nói tiếp về cà phê. Một điểm cực kỳ quan trọng cần phân biệt ở đây là: bất cứ khi nào bạn đặt một assistant message ở cuối như thế này, Claude sẽ mặc định rằng phần nội dung đó đã được viết rồi, và nó sẽ tiếp tục câu trả lời ngay từ điểm kết thúc của câu đó. Vì vậy, nếu bạn kỳ vọng Claude trả về nguyên một câu hoàn chỉnh kiểu như "Cà phê tốt hơn vì nó có hàm lượng caffeine cao hơn", thì thực tế không phải vậy.

**[02:52]** Nó sẽ nối tiếp câu trả lời ngay từ cuối đoạn văn bản bạn đã điền sẵn. Nói cách khác, phần trả về chưa hẳn là một câu hoàn chỉnh. Nếu muốn sử dụng kết quả này, có thể bạn sẽ cần ghép phần văn bản điền sẵn đó với phần văn bản Claude vừa sinh ra. Nghe giải thích thì có vẻ hơi khó hình dung, nhưng trên thực tế lại rất dễ hiểu khi bạn xem qua một vài ví dụ minh họa. Vậy hãy viết thêm một ít code để xem cơ chế này hoạt động ra sao. Quay lại code ở đây, nếu bạn muốn định hướng Claude theo hướng ủng hộ cà phê, ngay sau khi thêm user message, chúng ta sẽ thêm một assistant message. Truyền danh sách messages vào, rồi đặt phần pre-fill ở đây. Tôi có thể viết đại loại như "Cà phê tốt hơn vì", và chỉ cần như vậy thôi. Lúc này chúng ta đã đưa hai tin nhắn riêng biệt vào danh sách ban đầu và gửi lên Claude. Một lần nữa, Claude sẽ nhìn thấy assistant message và coi như chính nó đã viết nội dung đó.

**[03:45]** Do vậy, phần còn lại của phản hồi trả về sẽ được định hướng theo hướng ủng hộ cà phê. Giờ hãy chạy thử để xem chúng ta nhận được gì. Đấy, kết quả đây rồi. Bây giờ Claude đã chọn rõ lập trường ủng hộ cà phê vào bữa sáng, và giải thích hợp lý hóa cho đoạn chữ chúng ta đã viết sẵn trước đó, bằng cách nói rằng cà phê giúp bạn nạp năng lượng để bắt đầu ngày mới. Nếu muốn đổi hướng Claude sang ủng hộ trà, bạn chỉ cần đổi cà phê thành trà như thế này, chạy lại, và lúc này bạn sẽ nhận được các lý giải vì sao trà tốt hơn. Cuối cùng, bạn cũng có thể lái Claude theo những hướng hoàn toàn khác. Chẳng hạn, đổi assistant message thành "Không loại nào quá tốt vì", và Claude sẽ cố gắng lập luận vì sao cả trà lẫn cà phê đều không thực sự tốt cho bữa sáng. Sau khi đã nắm được message pre-filling, hãy cùng xem chủ đề thứ hai của video này là stop sequences. Stop sequences sẽ buộc Claude ngừng sinh phản hồi ngay khi nó tạo ra một chuỗi ký tự cụ thể mà bạn cung cấp.

**[04:41]** Hãy thử hình dung rằng chúng ta truyền vào một prompt yêu cầu đếm từ 1 đến 10, và tất nhiên kỳ vọng của chúng ta là nhận về 1, 2, 3, 4, 5 cho đến tận 10. Chúng ta có thể dừng quá trình sinh văn bản sớm hơn bằng cách cung cấp một stop sequence (chuỗi dừng) là chuỗi 5. Khi đó, ở bên trong hệ thống, bất cứ khi nào Claude sinh ra chuỗi 5, nó sẽ lập tức dừng phản hồi và gửi lại cho chúng ta toàn bộ phần nội dung đã sinh trước đó. Một lần nữa, hãy xem nhanh một ví dụ về cách hoạt động này. Quay lại trong notebook, mình sẽ cuộn lên và tìm phần triển khai hàm chat của chúng ta. Mình sẽ thêm vào đó một tham số mới là stop sequences, với giá trị mặc định là một danh sách rỗng. Sau đó, mình sẽ cập nhật dictionary parameters để thêm tham số stop sequences này vào. Tiếp theo, mình kéo xuống cuối notebook và thêm một code cell mới. Mình lại tạo một danh sách messages rỗng, thêm một tin nhắn của người dùng vào danh sách và yêu cầu Claude đếm từ 1 đến 10. Sau đó mình truyền danh sách đó vào hàm chat và in ra câu trả lời. Giờ hãy chạy đoạn mã này, và đúng như dự đoán,

**[05:46]** nhiều khả năng chúng ta sẽ nhận lại dãy số từ 1 đến 10. Bây giờ hãy thử giới hạn chuỗi này ở số 5. Nói cách khác, nếu Claude sinh ra ký tự 5, mình muốn nó dừng phản hồi ngay lập tức và không sinh thêm bất kỳ văn bản nào sau đó nữa. Để làm vậy, mình có thể truyền vào một danh sách stop sequences ngay tại đây. Bên trong danh sách đó, mình đặt một chuỗi chứa 5. Khi chạy cell này, chúng ta sẽ thấy 1, 2, 3, 4, dấu phẩy và khoảng trắng, rồi sau đó số 5 được sinh ra — nhưng vì chúng ta đã cung cấp nó làm stop sequence, toàn bộ quá trình sinh nội dung sẽ kết thúc ngay tại điểm đó và số 5 sẽ không được đưa vào kết quả. Nếu muốn cắt bỏ luôn cả dấu phẩy và khoảng trắng thừa ở đó, mình có thể đưa chuỗi gồm dấu phẩy, khoảng trắng và 5 vào stop sequence, như thế này. Và bây giờ nếu chạy lại, mình sẽ chỉ nhận được 1, 2, 3, 4.
