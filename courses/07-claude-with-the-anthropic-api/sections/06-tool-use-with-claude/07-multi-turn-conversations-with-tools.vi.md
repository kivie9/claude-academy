# 6.7 — Hội thoại nhiều lượt với tools

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 6:** Tool use với Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287750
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

Các hàm `add_user_message` và `add_assistant_message` hiện tại của bạn đang mặc định rằng bạn luôn làm việc với văn bản thuần túy. Hãy cập nhật chúng để xử lý các đối tượng message đầy đủ:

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

Vì giờ đây bạn trả về các đối tượng message đầy đủ, hãy tạo một hàm trợ giúp để trích xuất văn bản khi cần:

```
def text_from_message(message):
return "\n".join(
[block.text for block in message.content if block.type == "text"]
)
```

Hàm này tìm tất cả các text block trong một message và nối chúng lại với nhau, rất hữu ích khi bạn cần hiển thị phản hồi cuối cùng cho người dùng.

## Các cải tiến chính

Những bước refactor này giúp mã nguồn của bạn sẵn sàng xử lý tool một cách ổn định:

- Xử lý message linh hoạt - Các hàm trợ giúp của bạn giờ đây có thể làm việc với nhiều định dạng message khác nhau

- Hỗ trợ tool trong hàm chat - Hàm chat có thể nhận và truyền tiếp các tool schema

- Trả về message đầy đủ - Bạn nhận được các đối tượng message hoàn chỉnh thay vì chỉ văn bản, giúp giữ nguyên toàn bộ các block

- Tiện ích trích xuất văn bản - Cách đơn giản để lấy phần văn bản dễ đọc từ các message phức tạp

Khi đã có những nền tảng này, bạn đã sẵn sàng triển khai vòng lặp hội thoại tự động xử lý nhiều tool call, tạo ra trải nghiệm liền mạch để Claude có thể sử dụng bao nhiêu tool tùy ý nhằm trả lời câu hỏi của người dùng.

#### Tải xuống

- [001_tools_007.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287750) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Chúng ta vừa đi qua một ví dụ về việc kết nối một tool đơn lẻ với Claude. Nhưng xin nhắc lại, mục tiêu của dự án này là kết nối nhiều tool khác nhau với Claude. Cụ thể, chúng ta muốn có tổng cộng ba tool khác nhau. Tôi muốn cùng xem xét điều gì sẽ xảy ra bên trong mã nguồn khi chúng ta kết nối ba tool khác nhau với Claude. Hãy cùng đi qua một ví dụ nhanh nhé. Giả sử chúng ta gửi một user message cho Claude hỏi xem 103 ngày nữa tính từ hôm nay là ngày nào. Để trả lời câu hỏi này, Claude cần sử dụng hai tool riêng biệt. Trước tiên, nó cần dùng Get Current Date Time để biết ngày hiện tại là ngày nào, sau đó cần dùng Add duration to date time để cộng thêm 103 ngày vào đó. Vậy đây là những gì sẽ diễn ra ở phía sau. Ban đầu, Claude sẽ phản hồi ngay lại cho chúng ta bằng một tool use block yêu cầu gọi Get Current Date Time. Chúng ta sẽ gọi hàm đó, rồi phản hồi lại cho Claude biết ngày hiện tại. Sau đó, Claude sẽ nhận ra mình vẫn chưa có đủ thông tin để trả lời câu hỏi ban đầu của người dùng. Lúc này, nó cần lấy ngày hiện tại và cộng thêm 103 ngày vào đó.

**[00:56]** Vì vậy, Claude sẽ tiếp tục phản hồi lại cho chúng ta bằng một tool use block riêng biệt khác, yêu cầu gọi add duration to date time. Chúng ta sẽ gọi hàm đó rồi truyền kết quả trở lại cho Claude. Và lúc này Claude đã có đủ thông tin để trả lời truy vấn thực sự của chúng ta. Đây là lý do tôi đưa ra ví dụ cụ thể này cho bạn. Nếu chúng ta nhận đầu vào cho user message ban đầu từ một người dùng thực tế, tức là một con người thật, chúng ta không phải lúc nào cũng đoán trước được chính xác họ sẽ hỏi Claude điều gì. Một người dùng có thể đặt ra một câu hỏi phức tạp đòi hỏi nhiều tool call khác nhau để trả lời được. Vì thế, khi thêm tính năng gọi tool vào ứng dụng, chúng ta thực sự cần hỗ trợ tình huống kiểu này. Bất cứ khi nào gửi một truy vấn cho Claude, chúng ta cần mặc định rằng Claude có thể muốn dùng nhiều tool liên tiếp. Và mỗi khi Claude phản hồi, chúng ta cần xem xét phản hồi đó để kiểm tra xem Claude có đang yêu cầu sử dụng tool hay không. Nếu không, thì chúng ta biết mình đã có phản hồi cuối cùng để gửi lại cho người dùng. Dưới đây là một ví dụ mã giả (pseudo code) về cách chúng ta có thể triển khai điều này. Chúng ta có thể tạo một hàm đại loại tên là Run Conversation nhận vào một danh sách message ban đầu. Sau đó, bên trong một vòng lặp while

**[01:59]** chúng ta sẽ gọi tới Claude và nhận phản hồi về. Tiếp đó, chúng ta kiểm tra phản hồi đó. Nếu Claude không yêu cầu tool use, thì chúng ta biết đã có phản hồi sẵn sàng gửi lại cho người dùng. Ngược lại, nếu Claude muốn sử dụng một tool, chúng ta sẽ chạy tool đó, lấy các tool result block trả về, thêm chúng vào một user message, rồi gọi lại Claude một lần nữa, vẫn ở bên trong vòng lặp while. Trong phần còn lại của video này, chúng ta sẽ dành thời gian refactor lại notebook để xây dựng một hàm giống như vậy. Tức là chúng ta sẽ viết một hàm như run conversation thực hiện chính xác chuỗi thao tác đó. Tuy nhiên, để ghép được hàm này lại, chúng ta sẽ phải xử lý thêm một chút. Chúng ta cần refactor nhẹ các hàm trợ giúp add user message và add assistant message, cũng như hàm chat nữa. Tôi đã tổng hợp một danh sách tất cả những việc chúng ta sẽ làm trong notebook để chuẩn bị cho việc định nghĩa hàm run conversation này. Ở bước một, chúng ta sẽ nâng cấp hai hàm trợ giúp add user message và add assistant message để chúng xử lý tốt hơn với nhiều message block.

**[03:01]** Hãy nhớ rằng bất cứ khi nào bắt đầu làm việc với tools, chúng ta sẽ nhận được từ Claude các phản hồi có thể chứa nhiều block khác nhau bên trong. Và hiện tại, các hàm trợ giúp add user message và add assistant message của chúng ta được viết hoàn toàn theo giả định rằng chúng ta chỉ làm việc với một khối văn bản thuần túy chứ không có gì khác. Vậy hãy quay lại notebook để xử lý ngay phần đó. Quay lại đây, tôi vẫn đang ở trong chính notebook mà chúng ta đã làm việc từ đầu. Tôi vừa xóa một vài cell ở phía dưới có chứa các lời gọi tool mẫu, chỉ để bạn dễ quan sát những gì tôi đang làm trên màn hình hơn. Được rồi, tôi sẽ mở rộng cell chứa các hàm trợ giúp. Tôi sẽ tìm đến add user message và add assistant message. Nhắc lại một lần nữa, hiện tại chúng ta đang giả định rằng mình luôn nhận về một đoạn văn bản và gán trực tiếp nó vào thuộc tính content. Giờ đây chúng ta muốn cho phép sự linh hoạt hơn một chút ở đây. Và đây là cách chúng ta sẽ thực hiện.

**[03:48]** Ở đầu cell, tôi sẽ thêm một câu lệnh import từ Anthropic.types. Tôi sẽ import message. Sau đó, tôi sẽ đổi tên tham số thứ hai ngay tại đây. Thay vì text, tôi sẽ đặt tên nó là message. Tôi sẽ mở rộng dictionary này ra như thế này. Và tôi sẽ cập nhật text thành message.content if isinstance(message, Message) else message, và làm tương tự cho add assistant message nữa. Ở dưới này, tôi sẽ đổi tên tham số đó thành message. Tôi sẽ mở rộng dictionary ra. Rồi để tiết kiệm thời gian, tôi sẽ sao chép dòng lệnh ngay ở đó xuống ngay vị trí này. Được rồi, giờ tôi sẽ chạy lại cell này và cho bạn thấy việc refactor này mang lại gì cho chúng ta. Quay xuống dưới đây, tôi sẽ thêm một lệnh gọi ví dụ nhanh như thế này. Tôi chỉ yêu cầu Claude in ra thời gian hiện tại theo định dạng giờ, phút, giây. Và tôi truyền vào tool get current datetime của chúng ta. Sau đó tôi sẽ in ra message hoặc phản hồi

**[04:52]** mà chúng ta nhận lại. Vậy nếu tôi chạy đoạn này, ta sẽ thấy mình nhận được một message quen thuộc như thế này. Bên trong có thuộc tính content chứa cả một text block và một tool use block. Giờ để thêm nó vào lịch sử tin nhắn dưới dạng assistant message một cách thật dễ dàng, tôi sẽ gọi add assistant message với messages, rồi truyền toàn bộ response đó vào—toàn bộ message tôi vừa nhận lại. Tôi sẽ gọi hàm đó rồi in messages ra ở cell tiếp theo bên dưới. Và thế là xong. Toàn bộ lịch sử tin nhắn đã được xây dựng dần lên. Một cách khác để chạy là truyền response.content vào như thế này. Cách này cũng hoạt động tốt tương tự. Nếu tôi làm vậy rồi in messages ra, tôi vẫn nhận được kết quả đúng. Và tất nhiên, nếu muốn, tôi cũng luôn có thể truyền vào đây một chuỗi văn bản thuần túy, rồi in messages ra. Ta sẽ thấy đúng vậy, lịch sử phản hồi vẫn được tích lũy bình thường. Như vậy giờ đây chúng ta đã có hai hàm trợ giúp linh hoạt hơn nhiều là add user message và add assistant message. Bạn có thể truyền vào một chuỗi thuần túy, một danh sách các block, hoặc cả một

**[05:55]** message hoàn chỉnh và hàm sẽ tự bóc tách phần dữ liệu đó cho chúng ta. Điều này sẽ giúp việc xử lý những message có chứa các tool use block trở nên dễ dàng hơn nhiều về sau. Sang bước thứ hai của quá trình refactor. Chúng ta sẽ cập nhật hàm chat để nhận thêm một danh sách các tool schema. Sau đó lấy danh sách schema này và truyền thẳng vào lời gọi hàm client messages create. Ngoài ra, trong hàm chat, chúng ta sẽ không còn trả về văn bản thuần từ block đầu tiên bên trong assistant message nữa. Thay vào đó, ta sẽ trả về toàn bộ message nhận được từ Claude. Một lần nữa, lý do là vì giờ đây chúng ta dự kiến sẽ nhận lại từ Claude những phản hồi có nhiều block bên trong. Còn hiện tại, hàm chat của chúng ta luôn mặc định rằng ta chỉ nhận về duy nhất một block—chỉ một text block đơn lẻ chứ không có gì khác. Quay lại đây, đây là hàm chat. Tôi sẽ thêm vào một tham số tools.

**[06:45]** Tham số này sẽ có giá trị mặc định là None. Sau đó chúng ta sẽ kết nối nó theo đúng cách đã làm với system ngay tại đây. Tức là nếu có bất kỳ tools nào được truyền vào, ta sẽ thêm nó vào làm tham số tools. Tiếp theo, tôi sẽ đi xuống câu lệnh return ngay bên dưới này. Như tôi vừa nhắc đến lúc nãy, hàm chat hiện tại đang được thiết lập dựa trên giả định rằng ta luôn nhận về một block duy nhất từ Claude, và block đó luôn là text block. Đó là lý do chúng ta có đoạn code ngay đây. Chúng ta đang đặt một giả định rất lớn rằng mình luôn nhận về đúng một block duy nhất và nó luôn chứa văn bản. Vì giờ đã sử dụng tools, điều đó không còn đúng nữa. Ta có thể nhận về một message chứa nhiều block bên trong, tức là nhiều phần tử trong danh sách content này. Một trong số đó có thể là text block, nhưng không có gì đảm bảo chắc chắn cả. Vì vậy, thay vì luôn đặt giả định như vậy, giờ tôi sẽ trả về toàn bộ message. Cách này sẽ hơi kém tiện lợi hơn một chút vì sau này mỗi khi muốn lấy phần văn bản, ta sẽ phải xử lý thêm đôi chút, nhưng chắc chắn an toàn hơn nhiều vì nó phản ánh đúng thực tế.

**[07:45]** Rồi, vậy là xong phần đó. Tiếp theo, vẫn theo mạch này, chúng ta sẽ thêm một hàm trợ giúp nhỏ. Ta sẽ đặt tên nó là text from message. Mục tiêu ở đây là duyệt qua một message, kiểm tra tất cả các block, tìm toàn bộ text block và chỉ trích xuất phần văn bản từ chúng. Hàm này về cơ bản sẽ thay thế cho phần chức năng mà chúng ta vừa bỏ đi, giúp việc trích xuất toàn bộ văn bản từ một message trở nên dễ dàng hơn nhiều. Tôi sẽ thêm hàm trợ giúp đó ngay bên dưới chat. Tôi đặt tên là text from message, nhận vào một message. Bên trong hàm, tôi sẽ return một ký tự xuống dòng để join một biểu thức comprehension với block.text cho mỗi block trong message.content nếu block.type bằng text. Như vậy hàm sẽ xem xét tất cả các block khác nhau bên trong message, và nếu block là một text block thì chỉ việc trích xuất phần text của block đó, sau đó nối toàn bộ lại với nhau và trả về. Một lần nữa, đây chỉ là hàm trợ giúp để làm cho việc

**[08:48]** lấy toàn bộ văn bản ra khỏi một message cụ thể trở nên dễ dàng hơn. Được rồi, vậy là chúng ta đã hoàn tất phần lớn quá trình refactor. Giờ bước cuối cùng, mà ta sẽ xử lý ngay sau đây, là bổ sung hỗ trợ cho nhiều tool call trong cùng một cuộc hội thoại. Về cơ bản, chúng ta cần triển khai một hàm như thế này: hàm sẽ nhận vào danh sách các message, rồi tiếp tục gọi Claude cho đến khi nhận được dấu hiệu cho thấy Claude không còn muốn gọi tool nữa.
