# 3.4 — Hội thoại nhiều lượt

- **Khóa học:** Claude trên Google Cloud · **Chương 3:** Truy cập Claude qua API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289156
- **Bản tiếng Anh gốc:** [`04-multi-turn-conversations.en.md`](./04-multi-turn-conversations.en.md)

---

Khi làm việc với Anthropic API và Claude, có một khái niệm quan trọng bạn cần nắm rõ: Claude không lưu bất kỳ lịch sử hội thoại nào của bạn. Mỗi request bạn gửi đi đều hoàn toàn độc lập và không lưu lại ký ức về các lượt trao đổi trước đó.

Điều này có nghĩa là nếu bạn muốn thực hiện một cuộc hội thoại nhiều lượt (multi-turn) trong đó Claude ghi nhớ ngữ cảnh từ các tin nhắn trước, bạn phải tự quản lý trạng thái cuộc hội thoại.

## Vấn đề của hội thoại phi trạng thái (Stateless)

Giả sử bạn hỏi Claude "Điện toán lượng tử là gì?" và nhận được một câu trả lời hay. Sau đó bạn hỏi tiếp "Viết thêm một câu nữa" — Claude hoàn toàn không biết bạn đang nhắc đến điều gì. Nó sẽ viết một câu về một chủ đề hoàn toàn ngẫu nhiên vì không hề lưu lại thông tin về cuộc trao đổi xoay quanh điện toán lượng tử trước đó.

## Cách hoạt động của hội thoại nhiều lượt

Để duy trì ngữ cảnh hội thoại, bạn cần làm hai việc:

- Tự lưu giữ danh sách tất cả các tin nhắn trong code của bạn

- Gửi toàn bộ lịch sử tin nhắn kèm theo mỗi request

Dưới đây là quy trình hoạt động thực tế:

- Gửi tin nhắn người dùng (user message) đầu tiên của bạn tới Claude

- Lấy phản hồi của Claude và thêm vào danh sách tin nhắn dưới dạng tin nhắn trợ lý (assistant message)

- Thêm câu hỏi tiếp theo của bạn dưới dạng một user message khác

- Gửi toàn bộ lịch sử hội thoại tới Claude

## Xây dựng các hàm trợ giúp (Helper Functions)

Để việc quản lý hội thoại dễ dàng hơn, bạn có thể tạo ba hàm trợ giúp sau:

```
def add_user_message(messages, text):
    user_message = {"role": "user", "content": text}
    messages.append(user_message)

def add_assistant_message(messages, text):
    assistant_message = {"role": "assistant", "content": text}
    messages.append(assistant_message)

def chat(messages):
    message = client.messages.create(
        model=model,
        max_tokens=1000,
        messages=messages,
    )
    return message.content[0].text
```

## Tổng kết lại

Dưới đây là cách bạn sử dụng các hàm này để duy trì một cuộc hội thoại:

```
# Start with an empty message list
messages = []

# Add the initial user question
add_user_message(messages, "Define quantum computing in one sentence")

# Get Claude's response
answer = chat(messages)

# Add Claude's response to the conversation history
add_assistant_message(messages, answer)

# Add a follow-up question
add_user_message(messages, "Write another sentence")

# Get the follow-up response with full context
final_answer = chat(messages)
```

Lúc này, Claude sẽ hiểu rằng "Viết thêm một câu nữa" là yêu cầu mở rộng thêm cho định nghĩa về điện toán lượng tử, vì bạn đã cung cấp đầy đủ ngữ cảnh cuộc hội thoại.

## Điểm chính cần nhớ

Hãy nhớ rằng mỗi lời gọi API tới Claude đều độc lập. Nếu muốn duy trì ngữ cảnh hội thoại, bạn phải:

- Lưu toàn bộ các message cục bộ ngay trong ứng dụng của bạn

- Gửi kèm toàn bộ lịch sử message trong mỗi lần gọi request

- Định dạng chính xác các message với role "user" và "assistant"

Những helper function (hàm trợ giúp) này sẽ đóng vai trò thiết yếu xuyên suốt quá trình bạn làm việc với Claude, giúp việc xây dựng các ứng dụng mang lại cảm giác như những cuộc trò chuyện tự nhiên trở nên dễ dàng hơn nhiều thay vì chỉ là các lượt hỏi-đáp rời rạc.

---

## Phụ đề / Lời giảng Video

**[00:00]** Đoạn code mà chúng ta đã viết từ đầu đến giờ mô phỏng một lượt trao đổi rất đơn giản với model. Và chúng ta có thể hình dung cuộc hội thoại này bên trong một khung chat như thế này. Chúng ta gửi vào một request hỏi đại loại như điện toán lượng tử là gì, trả lời trong một câu. Và chúng ta nhận lại một câu trả lời đơn giản chỉ gồm một câu. Tất nhiên, đến một lúc nào đó chúng ta có thể muốn tiếp tục cuộc hội thoại này. Vì vậy, chúng ta có thể muốn gửi thêm một câu hỏi tiếp theo đại loại như hãy viết thêm một câu nữa. Và khi đó chúng ta sẽ kỳ vọng nhận lại một phản hồi mở rộng thêm về điện toán lượng tử theo một cách nào đó. Để có thể thực hiện một cuộc hội thoại gồm nhiều message như vậy, có một điều cực kỳ quan trọng bạn cần hiểu về Anthropic API cũng như bản thân Claude. Đó là Anthropic API và Claude không lưu trữ bất kỳ message nào bạn gửi tới. Không có message nào bạn gửi đi được lưu lại dưới bất kỳ hình thức nào, và cũng không có phản hồi nào bạn nhận về được lưu lại cả. Vì vậy, nếu bạn muốn duy trì một cuộc hội thoại xuyên suốt, nơi có nhiều message nối tiếp nhau để giữ được ngữ cảnh hoặc mạch trò chuyện, thì có hai việc bạn cần làm. Thứ nhất, ngay trong code của mình, bạn phải tự quản lý một danh sách gồm toàn bộ các message mà bạn đang

**[01:04]** trao đổi. Và thứ hai, bạn cần đảm bảo rằng mình cung cấp toàn bộ danh sách message đó trong mọi request tiếp theo mà bạn gửi đi. Vậy hãy cùng đi sâu vào chi tiết của ý tưởng này để chắc chắn mọi thứ thật rõ ràng và bạn hiểu được chuyện gì đang diễn ra ở đây. Việc đầu tiên tôi muốn làm là viết một đoạn code mẫu nhỏ để chứng minh cho bạn thấy rằng Claude không hề lưu bất kỳ message nào cả. Tôi có thể chứng minh điều này bằng cách thử mô phỏng kiểu hội thoại trong đó đầu tiên tôi hỏi điện toán lượng tử là gì, rồi sau đó yêu cầu viết thêm một câu nữa. Quay trở lại notebook của mình, tôi sẽ đi tới cell nơi ban đầu tôi hỏi điện toán lượng tử là gì. Và tôi muốn dán vào một request thứ hai gửi tới Claude mà tôi đã chuẩn bị sẵn trước đó. Trong request thứ hai này, tôi yêu cầu Claude viết thêm một câu nữa, và tôi sẽ in ra đoạn văn bản trong phản hồi của request tiếp theo đó. Vậy là bây giờ chúng ta đã có một mô phỏng cho những gì đang diễn ra: hỏi câu đầu tiên rồi gửi tiếp yêu cầu nối tiếp. Và chúng ta sẽ thấy rằng mình không nhận lại được bất kỳ nội dung nào hợp lý hay dùng được ở đây. Bây giờ tôi sẽ chạy đoạn này và xem điều gì xảy ra.

**[02:02]** Quay lại đây, giờ tôi sẽ chạy cell đó và chúng ta sẽ thấy kết quả trả về hoàn toàn chẳng liên quan gì đến điện toán lượng tử cả. Một lần nữa, để làm thật rõ lý do tại sao chúng ta thấy kết quả này mà không phải nội dung về điện toán lượng tử, hãy cùng xem qua một vài sơ đồ. Được rồi, trong sơ đồ này, trước tiên tôi sẽ chỉ cho bạn chính xác điều gì đang xảy ra với đoạn code truy vấn mà tôi vừa viết, nơi chúng ta nhận lại một phản hồi chẳng ăn nhập gì với điện toán lượng tử. Ban đầu, tôi gửi một request tới Claude với một user message, yêu cầu Claude định nghĩa điện toán lượng tử trong một câu. Sau đó, tôi nhận lại phản hồi đúng như kỳ vọng. Claude trả về cho tôi một định nghĩa dài một câu về điện toán lượng tử.

**[02:41]** Sau đó tôi thực hiện request thứ hai, trong phần body chỉ có duy nhất một message. Và message duy nhất đó yêu cầu Claude viết thêm một câu nữa. Khi tôi gửi request này đi, Claude không có bất kỳ ký ức nào về cuộc hội thoại trước đó hay các message mà tôi đã trao đổi với nó. Vì vậy, Claude chỉ có thể làm hết sức để đáp ứng yêu cầu của tôi. Nó sẽ viết ra một câu nào đó, nhưng gần như chắc chắn là sẽ không liên quan gì đến điện toán lượng tử. Vậy giờ hãy để tôi chỉ cho bạn những gì chúng ta cần làm để khắc phục vấn đề này. Đây là cách chúng ta sẽ giải quyết nó. Đầu tiên, một lần nữa chúng ta vẫn gửi request ban đầu chỉ với một user message. Sau đó, chúng ta lấy assistant message nhận được và nối thêm nó vào một danh sách các message. Tức là lấy phần phản hồi của assistant ngay tại đó và hình dung chúng ta thêm nó vào danh sách ở phía bên trái. Tiếp theo, khi muốn hỏi tiếp hoặc duy trì cuộc hội thoại theo một hướng nào đó, chúng ta sẽ nối thêm một user message vào cuối danh sách.

**[03:33]** Giờ đây chúng ta có thể đọc danh sách này như một cuộc hội thoại thực thụ. Tôi đã hỏi định nghĩa điện toán lượng tử, nhận lại một câu trả lời, và bây giờ tôi thêm vào một câu hỏi hoặc một truy vấn khác muốn hỏi Claude. Trong trường hợp này là hãy viết thêm một câu nữa. Lúc này, khi tôi gửi danh sách các message này tới Claude, nó sẽ có toàn bộ ngữ cảnh và lịch sử của cả cuộc hội thoại. Nó đã thấy tất cả các message trước đó mà chúng ta trao đổi xoay quanh mạch câu hỏi này. Và hy vọng rằng Claude sẽ có thể trả về một câu trả lời hợp lý hơn, một câu nối tiếp giúp mở rộng thêm một chút cho câu trả lời trước đó của nó. Để xem toàn bộ luồng hoạt động này trên thực tế, tôi sẽ quay lại notebook của mình và chúng ta sẽ viết một đoạn code cho phép duy trì đầy đủ ngữ cảnh cho một cuộc hội thoại. Trở lại trong notebook, tôi sẽ bắt đầu bằng việc tạo ra ba helper function khác nhau để hỗ trợ chúng ta lưu giữ lịch sử hay ngữ cảnh của cuộc hội thoại.

**[04:24]** Chúng ta sẽ dùng đến các helper function này rất nhiều trong suốt phần còn lại của khóa học. Vì vậy ngay tại cell này, tôi sẽ chừa một chút khoảng trống ở phía trên rồi định nghĩa helper function đầu tiên giúp chúng ta duy trì lịch sử hội thoại. Tôi sẽ đặt tên hàm này là add user message. Nó sẽ nhận vào một danh sách các message và một đoạn văn bản. Sau đó tôi tạo một biến user message, có role là user và content là đoạn văn bản mà chúng ta truyền vào. Rồi tôi nối user message mới này vào danh sách các message. Tiếp theo, tôi sẽ thêm một helper function thứ hai chuyên dùng để thêm các assistant message vào lịch sử.

**[05:06]** Vì vậy tôi sẽ sao chép hàm này ngay đây để tiết kiệm chút thời gian. Tôi sẽ đổi tên nó thành add assistant message, rồi rà qua một lượt, chỗ nào thấy từ user thì đổi thành assistant. Ngay đây, ngay đây, và ngay đây nữa. Được rồi, giờ sang helper function thứ ba. Tôi sẽ lấy lời gọi hàm messages.create ở bên dưới và đổi tên thành chat. Mỗi khi gọi hàm chat, tôi sẽ truyền vào một danh sách các message, đóng vai trò như lịch sử hội thoại của tôi. Sau đó tôi thụt lề lời gọi hàm ở đây, thay phần messages bằng tham số messages truyền vào, và giá trị trả về từ hàm này sẽ là message content tại vị trí 0 chấm text. Vậy là chúng ta đã có ba helper function. Một lần nữa, chúng ta sẽ dùng chúng rất nhiều trong suốt phần còn lại của khóa học này. Những helper function này sẽ giúp việc duy trì một cuộc hội thoại có lưu lịch sử hay ngữ cảnh theo thời gian trở nên dễ dàng hơn đáng kể. Bây giờ hãy để tôi minh họa cách chúng ta đưa chúng vào sử dụng.

**[06:10]** Được rồi, xuống cell tiếp theo bên dưới này, tôi sẽ viết vài dòng comment để dẫn dắt chúng ta qua quy trình duy trì một cuộc hội thoại có gắn liền với lịch sử. Trước hết, tôi bắt đầu bằng việc tạo một danh sách messages rỗng. Bạn có thể hình dung biến messages này chính là nơi lưu trữ toàn bộ lịch sử hội thoại của chúng ta. Theo thời gian, chúng ta sẽ thêm vào đó tập hợp các user message và assistant message khác nhau. Tiếp theo, tôi sẽ thêm user message đầu tiên của mình. Tôi sẽ gọi hàm add user message, truyền vào danh sách messages mà tôi muốn nối thêm nội dung, và phần văn bản từ phía user sẽ là định nghĩa điện toán lượng tử trong một câu. Bây giờ, để chắc chắn rằng chúng ta đang đi đúng hướng, tôi sẽ in danh sách messages ra và chạy cell này.

**[06:52]** Và chúng ta có thể thấy ngay rằng cấu trúc của danh sách messages đã chính xác. Cụ thể, mình có một list, bên trong chứa một dictionary với role là user và content chứa nội dung mà mình muốn đưa vào cho Claude. Giờ chúng ta có thể dễ dàng gọi Claude bằng cách sử dụng hàm chat mà chúng ta vừa tạo. Mình sẽ gọi chat và truyền vào danh sách messages của mình, rồi từ đó nhận lại một câu trả lời. Mình sẽ in answer ra và chạy lại cell. Khi nhận được phản hồi, bạn sẽ thấy ở đây một câu về điện toán lượng tử. Vậy là hiện tại chúng ta đang ở bước này: chúng ta đã gửi tin nhắn ban đầu cho Claude và nhận lại một assistant message phản hồi. Giờ chúng ta cần lấy câu trả lời này và nối vào lịch sử hội thoại bằng cách sử dụng hàm add assistant message mà chúng ta vừa định nghĩa. Quay lại đây, mình sẽ gọi add assistant message để thêm vào danh sách messages của chúng ta, cụ thể là thêm phần content từ answer mà chúng ta vừa nhận lại. Bây giờ hãy kiểm tra thêm một lần nữa để chắc chắn danh sách messages trông đã đúng chuẩn. Nếu mình in messages ra,

**[07:56]** chúng ta sẽ thấy user message của mình, sau đó là tin nhắn tiếp nối của assistant với phần content nhận lại từ Claude. Được rồi, trông ổn rồi đấy. Giờ chúng ta chuyển sang bước cuối cùng: nối thêm một user message cuối và gửi lại toàn bộ lịch sử hội thoại cho Claude một lần nữa. Để làm vậy, mình sẽ gọi lại add user message với danh sách messages của mình, và câu hỏi hay yêu cầu tiếp theo ở đây sẽ là "write another sentence". Sau đó, mình sẽ gọi lại chat với danh sách messages đã được cập nhật, gán kết quả cho answer rồi in answer ra. Giờ hãy chạy đoạn mã này và xem kết quả thế nào nhé. Rồi, sau một khoảng dừng ngắn, chúng ta nhận được một tin nhắn tiếp nối rõ ràng vẫn đang nói về điện toán lượng tử. Như vậy, có thể thấy chúng ta đã duy trì chính xác toàn bộ lịch sử hội thoại. Mọi thứ trông khá ổn rồi. Hiện tại chúng ta đã có ba hàm trợ giúp (helper function) có thể tái sử dụng và sẽ tiếp tục dùng chúng trong suốt phần còn lại của khóa học.
