# 6.7 — Hội thoại nhiều lượt với tools

- **Khóa học:** Claude trên Google Cloud · **Chương 6:** Tool use với Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289178
- **Bản tiếng Anh gốc:** [`07-multi-turn-conversations-with-tools.en.md`](./07-multi-turn-conversations-with-tools.en.md)

---

Khi xây dựng ứng dụng với nhiều tool, bạn cần xử lý các tình huống mà Claude có thể phải gọi liên tiếp nhiều tool để trả lời một câu hỏi của người dùng. Ví dụ, nếu người dùng hỏi "103 ngày nữa tính từ hôm nay là ngày nào?", trước tiên Claude cần lấy ngày hiện tại, sau đó cộng thêm 103 ngày vào đó.

Điều này tạo ra mô hình hội thoại nhiều lượt (multi-turn conversation), trong đó Claude thực hiện nhiều yêu cầu gọi tool trước khi đưa ra câu trả lời cuối cùng. Ứng dụng của bạn cần xử lý quy trình này một cách tự động.

## Mô hình gọi tool nhiều lượt

Dưới đây là những gì diễn ra ở phía sau khi Claude cần sử dụng nhiều tool:

- Người dùng hỏi: "103 ngày nữa tính từ hôm nay là ngày nào?"

- Claude phản hồi bằng một tool use block yêu cầu gọi `get_current_datetime`

- Server của bạn gọi hàm đó và trả về kết quả

- Claude nhận thấy cần thêm thông tin và yêu cầu gọi `add_duration_to_datetime`

- Server của bạn gọi hàm đó và trả về kết quả

- Lúc này Claude đã có đủ thông tin để đưa ra câu trả lời cuối cùng

## Xây dựng vòng lặp hội thoại

Để xử lý mô hình này, bạn cần một vòng lặp hội thoại tiếp tục chạy cho đến khi Claude ngừng yêu cầu gọi tool:

```
def run_conversation(messages):
    while True:
        response = chat(messages)

        add_assistant_message(messages, response)

        # Pseudo code
        if response isn't asking for a tool:
            break

        tool_result_blocks = run_tools(response)
        add_user_message(messages, tool_result_blocks)

    return messages
```

## Refactor các hàm trợ giúp

Trước khi triển khai vòng lặp hội thoại, bạn cần cập nhật các hàm trợ giúp để xử lý đúng nhiều message block.

### Cập nhật các hàm xử lý message

Các hàm `add_user_message` và `add_assistant_message` của bạn hiện đang giả định rằng chúng luôn làm việc với văn bản thuần túy. Hãy cập nhật chúng để xử lý các đối tượng message đầy đủ:

```
from anthropic.types import Message

def add_user_message(messages, message):
    user_message = {
        "role": "user",
        "content": message.content if isinstance(message, Message) else message
    }
    messages.append(user_message)
```

Điều này cho phép bạn truyền vào một chuỗi, một danh sách các block hoặc một đối tượng message hoàn chỉnh.

### Cập nhật hàm Chat

Chỉnh sửa hàm chat của bạn để nhận vào một danh sách tool và trả về toàn bộ message thay vì chỉ trả về văn bản:

```
def chat(messages, system=None, temperature=1.0, stop_sequences=[], tools=None):
    params = {
        "model": model,
        "max_tokens": 1000,
        "messages": messages,
        "temperature": temperature,
        "stop_sequences": stop_sequences,
    }

    if tools:
        params["tools"] = tools

    if system:
        params["system"] = system

    message = client.messages.create(**params)
    return message
```

### Trích xuất văn bản từ Message

Vì hàm chat giờ đây trả về các message đầy đủ thay vì chỉ văn bản, hãy thêm một hàm trợ giúp (helper) để trích xuất văn bản khi cần:

```
def text_from_message(message):
    return "\n".join(
        [block.text for block in message.content if block.type == "text"]
    )
```

Hàm này tìm tất cả các text block trong một message và nối chúng lại với nhau, rất hữu ích khi bạn cần hiển thị phản hồi cuối cùng cho người dùng.

## Tại sao những thay đổi này lại quan trọng

Những bước refactor này chuẩn bị cho mã nguồn của bạn sẵn sàng với thực tế của các cuộc hội thoại có tích hợp tool:

- Nhiều block trong mỗi message - Phản hồi của Claude có thể chứa cả text block lẫn tool use block

- Xử lý message linh hoạt - Các hàm của bạn giờ có thể làm việc với nhiều định dạng message khác nhau

- Bảo toàn toàn bộ message - Bạn giữ lại được mọi thông tin mà Claude cung cấp, chứ không chỉ phần văn bản

- Hỗ trợ danh sách tool - Hàm chat của bạn giờ có thể nhận và sử dụng nhiều tool cùng lúc

Khi đã có sẵn những nền tảng này, bạn đã sẵn sàng triển khai vòng lặp hội thoại đầy đủ để tự động xử lý nhiều tool call, tạo ra trải nghiệm liền mạch nơi Claude có thể dùng bất kỳ tool nào cần thiết để trả lời trọn vẹn câu hỏi của người dùng.

#### Tải xuống

- [001_tools_007.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289178) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Chúng ta vừa đi qua một ví dụ về việc kết nối một tool đơn lẻ với Claude. Nhưng xin nhắc lại, mục tiêu của dự án này là kết nối nhiều tool khác nhau với Claude. Cụ thể, chúng ta muốn có tổng cộng ba tool khác nhau. Tôi muốn cùng xem xét điều gì sẽ xảy ra bên trong mã nguồn khi chúng ta kết nối ba tool khác nhau với Claude. Hãy cùng đi qua một ví dụ nhanh nhé. Giả sử chúng ta gửi một user message cho Claude hỏi xem 103 ngày nữa tính từ hôm nay là ngày nào. Để trả lời câu hỏi này, Claude cần sử dụng hai tool riêng biệt. Trước tiên, nó cần dùng Get Current Date Time để biết ngày hiện tại là ngày nào, sau đó cần dùng Add duration to date time để cộng thêm 103 ngày vào đó. Vậy đây là những gì sẽ diễn ra ở phía sau. Ban đầu, Claude sẽ phản hồi ngay lại cho chúng ta bằng một tool use block yêu cầu gọi Get Current Date Time. Chúng ta sẽ gọi hàm đó, rồi phản hồi lại cho Claude biết ngày hiện tại. Sau đó, Claude sẽ nhận ra mình vẫn chưa có đủ thông tin để trả lời câu hỏi ban đầu của người dùng. Lúc này, nó cần lấy ngày hiện tại và cộng thêm 103 ngày vào đó.

**[00:56]** Sau đó, Claude sẽ phản hồi cho chúng ta bằng một tool use block riêng biệt khác, yêu cầu chúng ta gọi hàm add duration to date time. Chúng ta sẽ gọi hàm đó rồi truyền kết quả phản hồi trở lại cho Claude. Lúc này, Claude đã có đủ thông tin để trả lời câu hỏi thực sự của chúng ta. Đây là lý do tôi đặc biệt muốn đưa cho bạn xem ví dụ này. Nếu đầu vào cho tin nhắn người dùng ban đầu đến từ một người dùng thực tế, chúng ta không thể lúc nào cũng đoán trước được chính xác họ sẽ hỏi Claude điều gì. Người dùng có thể đưa ra một truy vấn khá phức tạp, đòi hỏi nhiều tool call khác nhau để có thể trả lời được. Vì vậy, khi thêm tool calling vào ứng dụng, chúng ta thực sự cần tính đến tình huống này. Mỗi khi gửi một truy vấn tới Claude, chúng ta cần giả định rằng Claude có thể muốn sử dụng nhiều tool liên tiếp. Và mỗi khi Claude phản hồi, chúng ta cần kiểm tra phản hồi đó xem Claude có đang yêu cầu dùng tool hay không. Nếu không, chúng ta biết rằng mình đã có phản hồi cuối cùng để gửi lại cho người dùng. Đây là một ví dụ mã giả về cách chúng ta có thể triển khai việc này. Chúng ta có thể tạo một hàm có tên đại loại như Run Conversation nhận vào một danh sách message ban đầu, sau đó bên trong vòng lặp while

**[01:59]** chúng ta sẽ gọi tới Claude và nhận phản hồi về. Tiếp đó, chúng ta kiểm tra phản hồi đó. Nếu Claude không yêu cầu tool use, thì chúng ta biết đã có phản hồi sẵn sàng gửi lại cho người dùng. Ngược lại, nếu Claude muốn sử dụng một tool, chúng ta sẽ chạy tool đó, lấy các tool result block trả về, thêm chúng vào một user message, rồi gọi lại Claude một lần nữa, vẫn ở bên trong vòng lặp while. Trong phần còn lại của video này, chúng ta sẽ dành thời gian refactor lại notebook để xây dựng một hàm giống như vậy. Tức là chúng ta sẽ viết một hàm như run conversation thực hiện chính xác chuỗi thao tác đó. Tuy nhiên, để ghép được hàm này lại, chúng ta sẽ phải xử lý thêm một chút. Chúng ta cần refactor nhẹ các hàm trợ giúp add user message và add assistant message, cũng như hàm chat nữa. Tôi đã tổng hợp một danh sách tất cả những việc chúng ta sẽ làm trong notebook để chuẩn bị cho việc định nghĩa hàm run conversation này. Ở bước một, chúng ta sẽ nâng cấp hai hàm trợ giúp add user message và add assistant message để chúng xử lý tốt hơn với nhiều message block.

**[03:01]** Hãy nhớ rằng bất cứ khi nào bắt đầu làm việc với tools, chúng ta sẽ nhận được từ Claude các phản hồi có thể chứa nhiều block khác nhau bên trong. Và hiện tại, các hàm trợ giúp add user message và add assistant message của chúng ta được viết hoàn toàn theo giả định rằng chúng ta chỉ làm việc với một khối văn bản thuần túy chứ không có gì khác. Vậy hãy quay lại notebook để xử lý ngay phần đó. Quay lại đây, tôi vẫn đang ở trong chính notebook mà chúng ta đã làm việc từ đầu. Tôi vừa xóa một vài cell ở phía dưới có chứa các lời gọi tool mẫu, chỉ để bạn dễ quan sát những gì tôi đang làm trên màn hình hơn. Được rồi, tôi sẽ mở rộng cell chứa các hàm trợ giúp. Tôi sẽ tìm đến add user message và add assistant message. Nhắc lại một lần nữa, hiện tại chúng ta đang giả định rằng mình luôn nhận về một đoạn văn bản và gán trực tiếp nó vào thuộc tính content. Giờ đây chúng ta muốn cho phép sự linh hoạt hơn một chút ở đây. Và đây là cách chúng ta sẽ thực hiện.

**[03:48]** Ở đầu cell, tôi sẽ thêm một câu lệnh import từ Anthropic.types, cụ thể là import Message. Tiếp theo, tôi sẽ đổi tên tham số thứ hai ngay tại đây: thay vì text, tôi sẽ gọi nó là message. Tôi sẽ mở rộng dictionary này như sau, rồi cập nhật phần text thành message.content nếu isinstance của message là lớp Message viết hoa, ngược lại thì giữ nguyên là message. Sau đó, tôi sẽ lặp lại quá trình refactor tương tự cho hàm add assistant message. Xuống dưới đây, tôi sẽ đổi tên tham số đó thành message, mở rộng dictionary, và để tiết kiệm thời gian, tôi sẽ sao chép y nguyên biểu thức đó xuống vị trí này. Được rồi, giờ tôi sẽ chạy lại cell này và cho bạn thấy phần refactor này mang lại gì cho chúng ta. Quay lại phía dưới đây, tôi sẽ thêm nhanh một lời gọi ví dụ như sau: tôi chỉ yêu cầu Claude in ra thời gian hiện tại theo định dạng giờ, phút, giây và cung cấp kèm tool get current datetime của chúng ta. Sau đó, tôi sẽ in ra message hoặc phản hồi

**[04:52]** mà chúng ta nhận được. Khi chạy đoạn này, ta sẽ thấy mình nhận về một message như thường lệ. Bên trong đó có thuộc tính content chứa cả một text block và một tool use block. Giờ để thêm nó vào lịch sử tin nhắn một cách thật dễ dàng dưới dạng assistant message, tôi sẽ gọi hàm Add Assistant Message với messages, và giờ tôi có thể truyền vào toàn bộ phản hồi đó, tức là cả message mà tôi vừa nhận về. Tôi sẽ gọi hàm đó rồi in messages ra ở cell tiếp theo bên dưới. Thế là xong, toàn bộ lịch sử tin nhắn của tôi đã được xây dựng lên. Một cách khác tôi có thể chạy là truyền vào response.content như thế này, cách này cũng hoạt động tốt tương tự. Nếu làm vậy rồi in messages ra, tôi vẫn nhận được kết quả chính xác. Và tất nhiên, nếu muốn, tôi luôn có thể truyền một chuỗi thuần túy vào đây rồi in messages ra, và ta sẽ thấy rằng lịch sử phản hồi vẫn được tích lũy bình thường. Như vậy, giờ chúng ta đã có các hàm helper linh hoạt hơn nhiều ở add user message và add assistant message: ta có thể truyền vào một chuỗi thuần túy, một danh sách các block, hoặc cả một

**[05:55]** message và hàm sẽ tự động chuẩn hóa nó cho chúng ta. Điều này sẽ giúp việc xử lý những message có chứa các tool use block bên trong trở nên dễ dàng hơn nhiều về sau. Sang bước thứ hai của quá trình refactor: chúng ta sẽ cập nhật hàm chat để nhận vào một danh sách các tool schema, rồi lấy danh sách schema đó truyền thẳng vào lời gọi hàm client messages create. Ngoài ra, từ hàm chat, chúng ta sẽ không còn chỉ trả về văn bản thuần túy từ block đầu tiên bên trong assistant message nữa. Thay vào đó, chúng ta sẽ trả về toàn bộ message nhận được từ Claude. Một lần nữa, lý do là vì hiện tại chúng ta dự kiến sẽ nhận được những phản hồi từ Claude có chứa nhiều block bên trong, trong khi hàm chat hiện tại luôn mặc định rằng mình chỉ nhận về duy nhất một block, chỉ một text block đơn lẻ và không có gì khác. Quay lại đây, đây là hàm chat. Tôi sẽ thêm vào một tham số tools.

**[06:45]** Tham số này sẽ có giá trị mặc định là None. Sau đó chúng ta sẽ kết nối nó theo đúng cách đã làm với system ngay tại đây. Tức là nếu có bất kỳ tools nào được truyền vào, ta sẽ thêm nó vào làm tham số tools. Tiếp theo, tôi sẽ đi xuống câu lệnh return ngay bên dưới này. Như tôi vừa nhắc đến lúc nãy, hàm chat hiện tại đang được thiết lập dựa trên giả định rằng ta luôn nhận về một block duy nhất từ Claude, và block đó luôn là text block. Đó là lý do chúng ta có đoạn code ngay đây. Chúng ta đang đặt một giả định rất lớn rằng mình luôn nhận về đúng một block duy nhất và nó luôn chứa văn bản. Vì giờ đã sử dụng tools, điều đó không còn đúng nữa. Ta có thể nhận về một message chứa nhiều block bên trong, tức là nhiều phần tử trong danh sách content này. Một trong số đó có thể là text block, nhưng không có gì đảm bảo chắc chắn cả. Vì vậy, thay vì luôn đặt giả định như vậy, giờ tôi sẽ trả về toàn bộ message. Cách này sẽ hơi kém tiện lợi hơn một chút vì sau này mỗi khi muốn lấy phần văn bản, ta sẽ phải xử lý thêm đôi chút, nhưng chắc chắn an toàn hơn nhiều vì nó phản ánh đúng thực tế.

**[07:45]** Xong phần đó. Giờ vẫn theo mạch này, chúng ta sẽ thêm một hàm helper nhỏ gọi là text from message. Mục tiêu ở đây là duyệt qua một message, xem xét tất cả các block, tìm toàn bộ text block và chỉ trích xuất phần văn bản từ đó. Việc này gần như thay thế cho chức năng mà chúng ta vừa bỏ đi, giúp việc trích xuất toàn bộ văn bản từ một message trở nên dễ dàng hơn nhiều. Vì vậy, tôi sẽ thêm hàm helper đó ngay bên dưới hàm chat. Tôi sẽ đặt tên nó là text from message, nhận vào một message. Bên trong hàm này, tôi sẽ trả về một ký tự xuống dòng (newline) nối một biểu thức comprehension gồm block.text cho từng block trong message.content nếu block.type bằng text. Như vậy, hàm này sẽ duyệt qua tất cả các block khác nhau bên trong một message; nếu block đó là một text block, ta sẽ trích xuất phần văn bản của block rồi nối tất cả phần văn bản lại và trả về. Tóm lại, đây chỉ là một hàm helper giúp mọi thứ dễ dàng hơn một chút

**[08:48]** lấy toàn bộ văn bản ra khỏi một message cụ thể trở nên dễ dàng hơn. Được rồi, vậy là chúng ta đã hoàn tất phần lớn quá trình refactor. Giờ bước cuối cùng, mà ta sẽ xử lý ngay sau đây, là bổ sung hỗ trợ cho nhiều tool call trong cùng một cuộc hội thoại. Về cơ bản, chúng ta cần triển khai một hàm như thế này: hàm sẽ nhận vào danh sách các message, rồi tiếp tục gọi Claude cho đến khi nhận được dấu hiệu cho thấy Claude không còn muốn gọi tool nữa.
