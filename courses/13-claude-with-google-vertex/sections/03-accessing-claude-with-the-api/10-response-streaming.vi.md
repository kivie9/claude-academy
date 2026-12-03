# 3.10 — Streaming phản hồi

- **Khóa học:** Claude trên Google Cloud · **Chương 3:** Truy cập Claude qua API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289162
- **Bản tiếng Anh gốc:** [`10-response-streaming.en.md`](./10-response-streaming.en.md)

---

Khi xây dựng các ứng dụng chat với Claude, có một thách thức lớn về trải nghiệm người dùng: phản hồi có thể mất 10-30 giây để tạo ra, khiến người dùng phải chờ đợi trước biểu tượng đang tải. Giải pháp là response streaming (truyền phát phản hồi), cho phép người dùng thấy văn bản xuất hiện từng phần ngay khi Claude tạo ra, mang lại cảm giác phản hồi nhanh nhạy hơn nhiều.

## Vấn đề với các phản hồi thông thường

Trong một thiết lập trò chuyện thông thường, máy chủ của bạn gửi tin nhắn của người dùng tới Claude và chờ phản hồi hoàn chỉnh trước khi gửi bất kỳ nội dung nào về cho client. Điều này tạo ra một khoảng trễ khó chịu khiến người dùng không có bất kỳ phản hồi nào cho biết hệ thống đang xử lý.

## Cách streaming hoạt động

Khi bật streaming, Claude lập tức gửi lại một phản hồi ban đầu cho biết đã nhận được yêu cầu của bạn và đang bắt đầu tạo văn bản. Sau đó, bạn sẽ nhận được một chuỗi các event, mỗi event chứa một phần nhỏ của toàn bộ phản hồi.

Server của bạn có thể chuyển tiếp các đoạn văn bản (chunk) này đến ứng dụng client ngay khi chúng tới nơi, giúp người dùng thấy phản hồi được hình thành từng chữ một. Tất cả các event này đều thuộc cùng một yêu cầu duy nhất gửi tới Claude.

## Tìm hiểu về các Stream Event

Khi bạn bật streaming, Claude sẽ trả về một số loại event sau:

- MessageStart - Một tin nhắn mới đang được gửi

- ContentBlockStart - Bắt đầu một block mới chứa văn bản, tool use hoặc nội dung khác

- ContentBlockDelta - Các đoạn (chunk) văn bản thực tế vừa được tạo

- ContentBlockStop - Content block hiện tại đã hoàn tất

- MessageDelta - Tin nhắn hiện tại đã hoàn tất

- MessageStop - Kết thúc thông tin về tin nhắn hiện tại

Các event `ContentBlockDelta` chứa phần văn bản thực tế được tạo ra mà bạn sẽ muốn hiển thị cho người dùng.

## Triển khai streaming cơ bản

Để bật streaming, hãy thêm `stream=True` vào lệnh gọi messages.create của bạn:

```
messages = []
add_user_message(messages, "Write a 1 sentence description of a fake database")

stream = client.messages.create(
    model=model,
    max_tokens=1000,
    messages=messages,
    stream=True
)

for event in stream:
    print(event)
```

## Streaming văn bản đơn giản hóa

Thay vì tự phân tích các event theo cách thủ công, bạn có thể dùng giao diện streaming đơn giản hóa của SDK để trích xuất riêng nội dung văn bản:

```
with client.messages.stream(
    model=model,
    max_tokens=1000,
    messages=messages
) as stream:
    for text in stream.text_stream:
        print(text, end="")
```

Cách tiếp cận này tự động lọc bỏ mọi thứ ngoại trừ nội dung văn bản thực tế, vốn thường là thứ bạn cần để hiển thị phản hồi cho người dùng.

## Lấy tin nhắn hoàn chỉnh

Mặc dù streaming mang lại trải nghiệm người dùng tuyệt vời, bạn thường vẫn cần tin nhắn hoàn chỉnh để lưu trữ hoặc xử lý tiếp. Sau khi quá trình streaming hoàn tất, bạn có thể lấy tin nhắn cuối cùng đã được ghép hoàn chỉnh:

```
with client.messages.stream(
    model=model,
    max_tokens=1000,
    messages=messages
) as stream:
    for text in stream.text_stream:
        pass  # Send to client in real application

    final_message = stream.get_final_message()
```

Cách này mang lại cho bạn cả khả năng streaming để tối ưu trải nghiệm người dùng lẫn đối tượng tin nhắn hoàn chỉnh để lưu vào cơ sở dữ liệu hoặc lịch sử hội thoại.

## Những lưu ý thực tế

Mỗi chunk văn bản trong stream có thể chứa nhiều từ hoặc thậm chí cả câu hoàn chỉnh — bạn không được đảm bảo sẽ nhận chính xác một từ cho mỗi sự kiện. Kích thước chunk phụ thuộc vào tốc độ Claude tạo ra từng phần văn bản.

Trong các ứng dụng production, bạn thường sẽ chuyển tiếp ngay các chunk văn bản này tới ứng dụng client thông qua WebSockets hoặc Server-Sent Events, cho phép người dùng thấy phản hồi xuất hiện theo thời gian thực trong khi vẫn duy trì toàn bộ lịch sử hội thoại trên máy chủ.

---

## Phụ đề / Lời giảng Video

**[00:00]** Tôi muốn bạn nhớ lại ví dụ về giao diện chat ban đầu mà chúng ta đã xem trước đó trong phần này. Hãy nhớ rằng, luồng xử lý ở đây là chúng ta có một cửa sổ chat chạy bên trong ứng dụng web hoặc ứng dụng di động. Người dùng sẽ nhập một câu hỏi, câu hỏi đó được gửi lên server của chúng ta. Chúng ta dự định đưa nội dung đó vào một user message rồi gửi tới Claude. Sau đó, Claude sẽ gửi trả về một assistant message. Chúng ta trích xuất văn bản từ đó, gửi ngược về ứng dụng di động hoặc ứng dụng web, và hy vọng nội dung đó sẽ xuất hiện trên màn hình. Đến đây thì mọi thứ nghe có vẻ khá đơn giản và dễ dàng, nhưng vẫn có một vấn đề nhỏ mà chúng ta chưa thực sự giải quyết. Bạn thấy đấy, khoảng thời gian từ lúc gửi user message tới Claude cho đến khi nhận lại được assistant message rất dễ mất nhiều thời gian hơn chúng ta mong đợi. Trong một số trường hợp, quá trình này có thể mất 10 giây hoặc thậm chí lên tới 30 giây, tùy thuộc vào kích thước của user message đầu vào và assistant message đầu ra. Trong suốt thời gian người dùng chờ phản hồi đó, chúng ta có thể chỉ hiển thị một vòng xoay chờ trên màn hình. Nhưng đó thực sự không phải là trải nghiệm người dùng tốt. Kỳ vọng của hầu hết người dùng là mỗi khi họ nhập một

**[01:03]** tin nhắn ban đầu nào đó, chẳng hạn như điện toán lượng tử là gì, họ sẽ thấy phản hồi bắt đầu xuất hiện gần như ngay lập tức trên màn hình. Để có được trải nghiệm người dùng tốt hơn này, chúng ta sẽ sử dụng một kỹ thuật gọi là streaming. Hãy để tôi giải thích một chút về cách streaming hoạt động. Server của chúng ta vẫn sẽ gửi user message ban đầu tới Claude, nhưng sau đó Claude sẽ gần như ngay lập tức gửi lại cho chúng ta một phản hồi ban đầu. Phản hồi ban đầu này thực chất không chứa bất kỳ nội dung văn bản nào. Thay vào đó, nó chỉ là một tín hiệu báo cho server của chúng ta biết rằng Claude đã nhận được yêu cầu ban đầu và sắp bắt đầu tạo văn bản. Tiếp theo, chúng ta sẽ bắt đầu nhận được một stream các event. Chúng ta sẽ đi sâu vào chi tiết xem các event này chính xác là gì, nhưng hiện tại bạn chỉ cần hiểu rằng chúng chứa từng phần của phản hồi được tạo ra mà chúng ta muốn gửi lại và cuối cùng là hiển thị cho người dùng. Số lượng event mà chúng ta nhận được phụ thuộc vào lượng văn bản đang được tạo. Mỗi event sẽ chỉ chứa một phần nhỏ trong toàn bộ message đang được tạo. Chẳng hạn, có thể event đầu tiên chỉ có chữ quantum, rồi event thứ hai là computing, event thứ ba là is, v.v. Tuy nhiên, mỗi event không chỉ chứa một

**[02:06]** từ. Nó có thể chứa nhiều từ, hoặc thậm chí cả một câu hoàn chỉnh. Điều này thực chất phụ thuộc vào thời gian Claude cần để tạo ra từng đoạn văn bản nhỏ đó. Như tôi đã đề cập, server của chúng ta sẽ nhận các event này và có thể tùy chọn lấy văn bản từ mỗi event rồi gửi ngay lập tức xuống ứng dụng web, ứng dụng di động hoặc bất kỳ nền tảng nào khác để hiển thị đoạn văn bản nhỏ đó lên màn hình. Sau đó, chúng ta có thể lặp lại quy trình này cho từng event tiếp theo nhận được trên server. Nhờ vậy, kết quả cuối cùng là người dùng sẽ thấy văn bản bắt đầu xuất hiện từng phần một trong giao diện chat. Bây giờ hãy quay lại notebook của chúng ta và viết một đoạn code nhỏ để hiểu rõ hơn cách streaming hoạt động. Được rồi, quay lại với notebook, tôi vẫn giữ nguyên ba hàm hỗ trợ đã tạo sẵn. Trong video này, chúng ta sẽ bỏ qua hàm chat, bởi vì khi bắt đầu dùng streaming, nó không hoạt động thực sự ổn với hàm chat theo cách chúng ta đã triển khai. Thay vào đó, ở phía dưới đây, tôi sẽ tạo một danh sách messages rồi gọi thủ công hàm client.messages.create. Vậy tôi sẽ tạo một danh sách messages rỗng, rồi thêm một user message

**[03:10]** vào messages. Và tôi sẽ yêu cầu Claude viết một câu mô tả về một cơ sở dữ liệu giả lập. Tiếp theo, tôi sẽ gọi client.messages.create. Tôi sẽ truyền vào tên model, vẫn cần cung cấp max_tokens, truyền danh sách messages của chúng ta, và cuối cùng thêm một tham số từ khóa ở đây là stream=True. Lệnh này sẽ không trả về cho chúng ta một câu trả lời cuối cùng, mà thay vào đó chúng ta sẽ nhận được một stream gồm các event khác nhau. Chúng ta có thể lặp qua đối tượng này vì nó là một iterator thông thường. Vì vậy ta có thể viết for event in stream rồi in event ra.

**[03:51]** Bây giờ, nếu tôi chạy đoạn code này, chúng ta sẽ thấy rất nhanh một stream các event khác nhau trên màn hình. Mỗi event này đại diện cho một phần dữ liệu nhỏ khác nhau đang được Claude gửi trả về cho chúng ta. Bạn sẽ nhận thấy chúng ta bắt đầu với một event có tên là raw message start event. Sau đó ta nhận được raw content block start, rồi raw content block delta — thực tế là chúng ta nhận được khá nhiều event loại này. Và xuống phía dưới cùng, cuối cùng chúng ta nhận được một content block stop event, một message delta event và một message stop event. Tất cả những event này đều được gửi trả về cho chúng ta trong ngữ cảnh của một yêu cầu duy nhất, toàn bộ đều đến từ Claude. Mỗi loại event khác nhau này đều có một ý nghĩa nào đó trong ngữ cảnh tổng thể của phản hồi mà chúng ta nhận được từ Claude. Tuy nhiên, có một loại event mà chúng ta thường quan tâm hơn tất cả các loại còn lại một chút, đó là raw content block delta event. Event này chính là thứ chứa nội dung văn bản thực tế đang được Claude tạo ra và gửi trả về cho chúng ta từng phần một. Trên thực tế, chúng ta thường nhận được cùng một chuỗi thứ tự các event lặp đi lặp lại. Vì vậy khi nhận phản hồi từ Claude, chúng ta gần như

**[04:54]** luôn bắt đầu bằng việc nhận được một sự kiện message start, tiếp theo là content block start, và sau đó chúng ta sẽ nhận được một chuỗi các sự kiện content block delta. Một lần nữa, đây chính là những sự kiện chứa nội dung văn bản thực tế. Vì vậy, chúng ta thường muốn thu thập tất cả các sự kiện đó, trích xuất văn bản từ chúng rồi gửi phần văn bản này về ứng dụng web, ứng dụng di động hoặc bất kỳ nền tảng nào khác đang sử dụng. Bây giờ, quay lại với notebook, ngay bên trong vòng lặp for này, chúng ta có thể thêm một bước kiểm tra để xem xét và xác định loại sự kiện đang xử lý. Nếu đó là một sự kiện raw content block delta, chúng ta có thể truy cập vào bên trong nó để lấy phần văn bản mà mình thực sự quan tâm. Tuy nhiên, cách này đòi hỏi chúng ta phải viết khá nhiều code thừa. Rất may là Anthropic SDK cung cấp một cách khác để tạo stream so với cách tôi vừa chỉ cho bạn. Cách thay thế này — mà tôi sẽ trình bày ngay sau đây — giúp việc chỉ lấy phần văn bản ra khỏi phản hồi trở nên dễ dàng hơn nhiều. Và một lần nữa, phần văn bản thường chính là thứ chúng ta thực sự quan tâm trong phản hồi. Hãy để tôi chỉ cho bạn cách thay thế để stream phản hồi này. Tôi sẽ chuyển xuống ô code tiếp theo. Ở đây, tôi sẽ tiếp tục tạo một danh sách `messages`, thêm vào một tin nhắn của người dùng với nội dung

**[05:59]** viết một mô tả dài một câu về một cơ sở dữ liệu giả. Và sau đó chúng ta sẽ gọi một hàm hơi khác một chút và bọc nó bên trong một khối `with`. Ta viết `with client.messages.stream`. Bên trong đây, chúng ta vẫn đưa vào `model`, `max_tokens` và `messages`. Nhưng chúng ta không cần truyền thêm đối số `stream` bằng `True`. Sau đó ta viết `as stream:`, rồi thụt lề, và bên trong khối này sẽ là `for text in stream.text_stream`, như thế này. Vậy bây giờ `text` sẽ chỉ là phần văn bản từ những sự kiện khác nhau đó. Chỉ là phần văn bản chúng ta thực sự quan tâm, và một lần nữa, đó gần như luôn là thứ chúng ta thực sự cần khi streaming phản hồi từ Claude. Bây giờ để cho bạn thấy cách nó thực sự hoạt động, tôi sẽ thêm một câu lệnh `print` và xuất `text` đó ra. Tôi sẽ thêm `end` bằng chuỗi rỗng. Đặt `end` bằng chuỗi rỗng chỉ để đảm bảo những câu lệnh `print` này sẽ không tự động thêm dòng mới

**[07:01]** vào cuối mỗi lần in. Nhờ vậy, chúng ta sẽ thấy từng đoạn văn bản được in nối tiếp nhau. Bây giờ tôi sẽ chạy đoạn code này — nó sẽ diễn ra rất nhanh, nhưng bạn sẽ thấy phản hồi được stream trả về từng phần (chunk) một. Để tôi chạy lại lần nữa nhé. Chạy lại nào. Chúng ta sẽ thấy từng chunk, chunk, chunk hiện ra. Đấy, bạn thấy rồi chứ. Bạn sẽ nhận thấy mỗi chunk chứa nhiều từ khác nhau. Vì vậy, một lần nữa, không có gì đảm bảo mỗi sự kiện sẽ chỉ trả về một từ duy nhất; chúng ta có thể nhận được nhiều từ cùng lúc. Còn một tính năng cuối cùng nữa ở đây mà tôi muốn giới thiệu cho bạn. Như tôi đã đề cập, chúng ta rất thường xuyên muốn stream phản hồi về cho ứng dụng di động hoặc ứng dụng web để người dùng thấy từng phần văn bản xuất hiện trên màn hình sớm nhất có thể. Nhưng một việc khác chúng ta cũng rất hay làm sau khi hoàn tất stream là lấy toàn bộ tin nhắn hoàn chỉnh để lưu vào cơ sở dữ liệu chẳng hạn.

**[07:46]** Nhờ đó, chúng ta sẽ có bản ghi lại toàn bộ cuộc hội thoại đã diễn ra với một người dùng cụ thể. Hãy để tôi chỉ cho bạn cách thu thập tất cả các sự kiện này và ghép chúng lại thành một tin nhắn cuối cùng hoàn chỉnh. Tôi sẽ thay câu lệnh `print` ngay tại đây bằng `pass` để không in gì ra nữa. Ngay sau đó, tôi sẽ gọi `stream.get_final_message()`. Bây giờ nếu tôi chạy lại, phản hồi vẫn đang được stream về và chúng ta hoàn toàn có thể in ra nếu muốn, nhưng đồng thời chúng ta cũng thu thập tất cả các sự kiện riêng lẻ nhận được và ghép chúng lại thành một tin nhắn hoàn chỉnh cuối cùng, rồi từ đó lưu vào cơ sở dữ liệu hoặc thực hiện bất kỳ thao tác nào khác cần thiết.
