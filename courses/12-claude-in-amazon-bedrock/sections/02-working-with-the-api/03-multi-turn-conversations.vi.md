# 2.3 — Hội thoại nhiều lượt

- **Khóa học:** Claude với Amazon Bedrock · **Chương 2:** Làm việc với API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276722
- **Bản tiếng Anh gốc:** [`03-multi-turn-conversations.en.md`](./03-multi-turn-conversations.en.md)

---

Đoạn mã mà chúng ta đã viết từ đầu đến giờ mô phỏng một lượt trao đổi rất đơn giản với Claude. Nhưng điều gì xảy ra khi bạn muốn tiếp tục một cuộc hội thoại? Khi bạn hỏi tiếp một câu như "Cộng thêm 3 thì sao?" sau khi đã hỏi "1+1 bằng mấy?", hẳn bạn sẽ kỳ vọng Claude hiểu rằng bạn đang muốn cộng thêm 3 vào kết quả 2 trước đó.

Tuy nhiên, có một điều rất quan trọng bạn cần hiểu về Bedrock API và chính Claude.

## Không lưu trữ tin nhắn

Bedrock và Claude không lưu trữ bất kỳ tin nhắn nào. Không một tin nhắn nào bạn gửi đi được lưu lại, và các phản hồi bạn nhận về cũng không hề được lưu trữ. Mỗi lần gọi API là hoàn toàn độc lập.

Để có một cuộc hội thoại gồm nhiều tin nhắn có khả năng duy trì ngữ cảnh, bạn cần:

- Tự lưu giữ danh sách tất cả các tin nhắn trong code của bạn

- Cung cấp toàn bộ danh sách tin nhắn đó trong mỗi yêu cầu tiếp theo

## Vì sao ngữ cảnh lại quan trọng

Hãy xem điều gì xảy ra nếu không có ngữ cảnh phù hợp. Nếu bạn chỉ gửi riêng câu "Cộng thêm 3 thì sao?" như một tin nhắn độc lập, Claude sẽ hoàn toàn không biết bạn đang nhắc tới điều gì. Nó sẽ cố gắng phản hồi hết sức có thể, nhưng câu trả lời sẽ không hợp lý vì thiếu ngữ cảnh của cuộc hội thoại trước đó.

Khi bạn chỉ gửi câu hỏi tiếp theo, Claude chỉ nhìn thấy duy nhất tin nhắn tách rời đó và cố gắng trả lời mà không hề biết về lượt trao đổi "1+1 bằng mấy?" trước đó.

## Xây dựng ngữ cảnh hội thoại

Để duy trì ngữ cảnh, bạn cần đính kèm toàn bộ lịch sử hội thoại trong mỗi yêu cầu. Cách hoạt động như sau:

Danh sách tin nhắn của bạn phải chứa tất cả các lượt trao đổi trước đó — bao gồm cả tin nhắn của người dùng (user) lẫn phản hồi của trợ lý (assistant). Khi bạn gửi đầy đủ ngữ cảnh này, Claude có thể hiểu rằng "Cộng thêm 3 thì sao?" đang nói đến việc cộng thêm 3 vào kết quả 2 trước đó.

## Các hàm trợ giúp để quản lý tin nhắn

Để việc quản lý hội thoại dễ dàng hơn, bạn có thể tạo các hàm trợ giúp (helper function):

```
def add_user_message(messages, text):
    user_message = {
        "role": "user",
        "content": [
            {"text": text}
        ]
    }
    messages.append(user_message)

def add_assistant_message(messages, text):
    assistant_message = {
        "role": "assistant",
        "content": [
            {"text": text}
        ]
    }
    messages.append(assistant_message)

def chat(messages):
    response = client.converse(
        modelId=model_id,
        messages=messages
    )
    return response["output"]["message"]["content"][0]["text"]
```

## Triển khai hội thoại nhiều lượt

Dưới đây là cách xây dựng một cuộc hội thoại từng bước:

```
# Make a starting list of messages
messages = []

# Add in the initial user question of "What's 1+1?"
add_user_message(messages, "What's 1+1?")

# Pass the list of messages into chat to get an answer
answer = chat(messages)

# Take the answer and add it as an assistant message into our list
add_assistant_message(messages, answer)

# Add in the user's followup question
add_user_message(messages, "And 3 more added to that?")

# Call chat again with the list of messages to get a final answer
answer = chat(messages)
print(answer)
```

Cách tiếp cận này đảm bảo Claude có đầy đủ ngữ cảnh và có thể phản hồi chính xác: "Bắt đầu với kết quả của 1+1 = 2, nếu cộng thêm 3 vào đó, chúng ta có: 2 + 3 = 5"

## Xen kẽ vai trò tin nhắn

Khi xây dựng danh sách tin nhắn, hãy luôn đảm bảo các vai trò (role) của tin nhắn được xen kẽ đúng cách:

Cuộc hội thoại của bạn phải tuân theo mẫu: user → assistant → user → assistant. Tuyệt đối không đặt hai tin nhắn user liên tiếp hoặc hai tin nhắn assistant liên tiếp. Quy tắc xen kẽ này là yêu cầu bắt buộc của API và cũng phản ánh đúng mạch hội thoại tự nhiên.

Dù việc quản lý tin nhắn thủ công này thoạt đầu có vẻ hơi rườm rà, bạn sẽ nhanh chóng quen với nó. Mô hình này là nền tảng cốt lõi để xây dựng bất kỳ ứng dụng nào cần duy trì ngữ cảnh hội thoại với Claude.

---

## Phụ đề / Lời giảng Video

**[00:00]** Đoạn mã mà chúng ta đã viết từ đầu đến giờ mô phỏng một lượt trao đổi rất đơn giản với model của chúng ta. Và chúng ta có thể hình dung cuộc hội thoại này bên trong một khung chat như thế này. Chúng ta đã gửi đi một yêu cầu hỏi đại loại như: 1 cộng 1 bằng mấy? Chúng ta nhận lại được một phản hồi rất đơn giản, kiểu như câu trả lời là 2. Một cách tự nhiên, đến một lúc nào đó chúng ta sẽ muốn tiếp tục cuộc hội thoại này. Vì vậy, chúng ta có thể muốn gửi thêm một câu hỏi tiếp theo kiểu như: và thêm ba nữa thì sao. Và khi đó chúng ta kỳ vọng sẽ nhận lại được phản hồi đại loại như: cộng thêm ba vào hai sẽ ra năm. Để có một cuộc hội thoại nhiều tin nhắn như vậy, có một điều thực sự quan trọng bạn cần hiểu về Bedrock API và chính Claude. Đó là Bedrock và Claude không lưu trữ bất kỳ tin nhắn nào. Không một tin nhắn nào bạn gửi đến được lưu lại theo bất kỳ cách nào, và các phản hồi bạn nhận về cũng không hề được lưu lại.

**[00:47]** Vì vậy, nếu bạn muốn duy trì một cuộc hội thoại nào đó, nơi có nhiều tin nhắn nối tiếp nhau giữ được ngữ cảnh hoặc mạch trò chuyện, thì có hai việc bạn cần làm. Thứ nhất, ngay trong mã nguồn của mình, bạn cần tự quản lý thủ công một danh sách chứa tất cả các tin nhắn đang trao đổi. Và thứ hai, bạn cần đảm bảo cung cấp toàn bộ danh sách tin nhắn đó trong mỗi yêu cầu tiếp theo mà bạn gửi đi. Hãy cùng đi sâu hơn một chút vào ý tưởng này để chắc chắn rằng bạn hiểu rõ điều gì đang diễn ra ở đây. Việc đầu tiên tôi muốn làm là chạy một đoạn mã mẫu nhỏ. Tôi vẫn giữ đoạn mã chúng ta đã viết ở video trước ở trên đây, nơi chúng ta hỏi 1 cộng 1 bằng mấy và nhận lại câu trả lời 1 cộng 1 bằng 2. Bây giờ tôi sẽ dán thêm một đoạn mã nhỏ vào đây mà tôi đã viết sẵn từ trước. Trong đoạn mã bổ sung tôi vừa dán vào này, tôi thực hiện một lệnh gọi khác tới Bedrock, và lần này tôi chỉ truyền vào một tin nhắn duy nhất là: và thêm ba nữa. Điều này mô phỏng lại bức ảnh chụp màn hình tôi vừa cho bạn xem lúc nãy. Và bây giờ nếu tôi chạy cell này, rốt cuộc tôi sẽ nhận lại một phản hồi hoàn toàn vô nghĩa.

**[01:46]** Để tôi cho bạn xem một sơ đồ nhằm làm rõ vì sao chúng ta lại nhận được đoạn văn bản rất kỳ lạ này. Được rồi. Ở phía bên trái, tôi có các tin nhắn mà tôi đang đưa vào yêu cầu gửi tới Bedrock. Tôi bắt đầu chỉ với một tin nhắn hỏi 1 cộng 1 bằng mấy. Chúng ta gửi tin nhắn đó đi và nhận lại một tin nhắn assistant trả lời là 1 cộng 1 bằng 2, chính xác như những gì chúng ta mong đợi. Sau đó, khi tôi thực thi đoạn mã bạn vừa thấy cách đây một lát — đoạn mã nhỏ bổ sung kia — tôi đã gửi đi một yêu cầu chỉ chứa duy nhất một tin nhắn nói rằng: và thêm ba nữa. Lúc này, khi chúng ta gửi câu "và thêm ba nữa" vào, Claude sẽ cố gắng hết sức để đưa ra câu trả lời cho bạn. Trong trường hợp của chúng ta, phản hồi nhận về thực sự không hợp lý lắm, nhưng nó đã làm tốt nhất có thể rồi, bởi vì tất cả những gì nó biết chỉ là việc chúng ta đã nói: và thêm ba nữa.

**[02:29]** Vậy để giải quyết vấn đề này, đây là cách chúng ta sẽ làm. Như tôi đã đề cập cách đây một lát, chúng ta sẽ tự quản lý thủ công một danh sách các tin nhắn này và đảm bảo cung cấp danh sách đó trong từng yêu cầu tiếp theo. Để minh họa cho những gì chúng ta sẽ làm từ đây trở đi: bất cứ khi nào muốn có một cuộc hội thoại nhiều lượt, chúng ta vẫn sẽ gửi tin nhắn user ban đầu này đi. Chúng ta nhận lại phản hồi từ assistant, rồi sau đó đưa chính tin nhắn assistant đó vào danh sách tin nhắn của mình. Vậy là chúng ta kiểu như chuyển nó sang phía bên tay trái này. Tiếp đó, bất cứ khi nào muốn tiếp tục cuộc hội thoại, chúng ta sẽ nối thêm vào cuối danh sách một tin nhắn user khác, trong đó hỏi rằng: và thêm ba nữa. Và giờ đây, khi chúng ta lấy toàn bộ danh sách tin nhắn này để thực hiện yêu cầu, Claude sẽ có đầy đủ ngữ cảnh của cuộc hội thoại. Nó sẽ nhìn thấy cả ba tin nhắn, và sẽ biết chính xác chúng ta đang nói đến điều gì khi hỏi: và thêm ba nữa. Nhờ vậy, hy vọng chúng ta sẽ nhận lại phản hồi đại loại như 3 cộng 2 bằng 5. Hãy quay lại notebook của chúng ta và thử mô phỏng một cuộc hội thoại nhiều lượt như thế này. Được rồi, quay lại đây, tôi sẽ xóa nhanh đoạn mã nhỏ mà tôi vừa dán

**[03:31]** vào lúc nãy. Sau đó bên trong ô mã phía trước này, tôi sẽ viết ra ba hàm trợ giúp. Các hàm trợ giúp này sẽ giúp chúng ta dễ dàng duy trì toàn bộ ngữ cảnh của cuộc hội thoại cũng như quản lý danh sách tin nhắn đó hơn một chút. Ngay phía trên user message, tôi sẽ đặt vào định nghĩa hàm add user message. Tôi giả định rằng mình sẽ gọi hàm này với một danh sách messages và một đoạn text nào đó. Tôi sẽ thụt lề user message như thế này. Tôi sẽ thay thế chuỗi "1 cộng 1 bằng mấy" ngay tại đây bằng tham số text mà chúng ta sẽ truyền vào. Và ngay sau khi định nghĩa user message, tôi sẽ thêm nó vào danh sách messages. Tiếp theo, tôi sẽ sao chép toàn bộ hàm này. Tôi dán nó ngay xuống bên dưới đây. Tôi sẽ đổi tên hàm thành add assistant message. Tôi sẽ đổi tên biến này thành assistant message, đổi

**[04:34]** role thành assistant, và cuối cùng cập nhật messages.append ngay tại đây thành assistant message. Vậy là bây giờ chúng ta đã có hai hàm trợ giúp có thể tạo rất dễ dàng một kiểu tin nhắn cho chúng ta — hoặc là tin nhắn user, hoặc là tin nhắn assistant — rồi nối thêm vào một danh sách messages sẵn có. Tiếp theo là thêm một hàm trợ giúp nữa. Ở bên dưới đây, tôi sẽ giúp việc gọi model, nhận phản hồi và trích xuất ra phần văn bản thực sự mà chúng ta quan tâm trở nên dễ dàng hơn một chút. Vì vậy, tôi cũng sẽ định nghĩa thêm một hàm ngay tại đây tên là chat. Hàm này sẽ nhận vào một danh sách messages. Tôi sẽ thụt lề response lại, và truyền danh sách messages vào như thế này.

**[05:20]** Và từ hàm này, mình sẽ trả về response, output, message. Bạn còn nhớ tất cả những gì cần điền tiếp vào đó không? Tiếp theo là content. Đúng rồi. Sau đó chúng ta lấy phần tử 0 và text như thế này. Vậy là giờ đây với ba hàm này, chúng ta có thể dễ dàng mô phỏng một cuộc hội thoại hoàn chỉnh. Để mình chỉ cho bạn cách thực hiện nhé. Ở cell bên dưới đây, mình sẽ dán vào một vài dòng comment đã viết sẵn để định hướng và đảm bảo mình thực hiện đúng toàn bộ cuộc hội thoại này. Đây là danh sách các comment của mình. Chúng ta sẽ viết một dòng code cho mỗi comment mà mình đã thêm vào. Nhưng đừng lo, mỗi dòng code đều rất ngắn gọn và đơn giản. Đầu tiên, mình sẽ tạo một danh sách messages khởi đầu. Ban đầu, mình bắt đầu hoàn toàn chưa có nội dung trao đổi nào. Sau đó, mình sẽ thêm câu hỏi đầu tiên của user vào, tức là tin nhắn user ban đầu với nội dung 'một cộng một bằng mấy'.

**[06:07]** Để làm vậy, mình sẽ gọi hàm add user message, truyền vào danh sách messages, và đối số thứ hai sẽ là phần văn bản thực tế mình muốn đặt trong tin nhắn này. Trong trường hợp này, đó sẽ là 'một cộng một bằng mấy'. Ngay sau đó, mình sẽ in nhanh biến messages ra để kiểm tra xem chúng ta có đang đi đúng hướng không. Giờ mình sẽ chạy đoạn này. Và có vẻ như, đúng rồi, chúng ta đã thêm tin nhắn user vào chính xác. Chúng ta đã có role là user, content là một list, và bên trong là một Python dictionary. Vậy nên mình sẽ tiếp tục sang bước tiếp theo. Mình sẽ truyền danh sách messages vào hàm chat mà chúng ta vừa tạo để nhận lại câu trả lời. Khi gọi hàm chat đó, nó sẽ kết nối tới Bedrock và gọi API của chúng ta. Vậy chúng ta sẽ viết answer bằng chat và truyền danh sách messages vào. Và một lần nữa, chỉ để chắc chắn mình vẫn đi đúng hướng, mình sẽ in biến answer ra.

**[06:57]** Mình sẽ chạy đoạn code đó. Và sau một khoảng dừng ngắn, mình thấy, chuẩn rồi, chúng ta đã nhận được kết quả chính xác. Chúng ta có câu trả lời là một cộng một bằng hai. Bây giờ chúng ta đã nhận được câu trả lời này dưới dạng một chuỗi thuần (plain string). Chúng ta cần lấy nó và thêm vào danh sách dưới dạng một tin nhắn assistant. Một lần nữa, chúng ta sẽ làm điều đó bằng helper function vừa tạo. Ta sẽ gọi add assistant message, truyền vào danh sách của mình cùng với câu trả lời vừa nhận được. Và thêm một lần nữa, in messages ra để đảm bảo mọi thứ vẫn chính xác. Lúc này chúng ta sẽ thấy, đúng vậy, chúng ta thực sự đang xây dựng dần cuộc hội thoại của mình. Chúng ta đang xây dựng danh sách messages. Đầu tiên là user, rồi đến assistant. Ta có câu hỏi 'một cộng một bằng mấy', sau đó là câu trả lời nhận lại được. Giờ thì chúng ta có thể nối tiếp bằng câu hỏi bổ sung của user, thông qua add user message, và mình sẽ truyền vào nội dung 'và cộng thêm ba nữa'. Lần này chúng ta sẽ bỏ qua bước kiểm tra lại messages. Hãy tiếp tục lấy câu trả lời nối tiếp bằng cách

**[07:59]** gọi lại API với toàn bộ danh sách messages. Mình sẽ in câu trả lời cuối cùng ra và hãy xem chúng ta nhận được gì. Quả nhiên, bắt đầu từ kết quả trước đó rồi cộng thêm ba nữa, kết quả cuối cùng chúng ta nhận được là năm. Vậy là giờ đã rất rõ ràng: chúng ta đang duy trì ngữ cảnh của cuộc hội thoại này bằng cách đưa toàn bộ các tin nhắn trước đó vào trong request tiếp theo. Ban đầu việc này có thể hơi rườm rà một chút, và ngay cả đoạn code ở đây cũng có thể khiến bạn thấy hơi rối. Mình hoàn toàn thông cảm nếu bạn thấy nó khó hiểu. Đừng lo, đây là kiểu thao tác mà bạn sẽ quen rất nhanh thôi. Và chỉ còn một lưu ý cuối cùng mình muốn nhắc đến về danh sách messages, giống như danh sách chúng ta vừa tạo ở đây. Đó là bất cứ khi nào gửi một danh sách messages lên API, chúng ta luôn phải đảm bảo luân phiên role giữa các tin nhắn với nhau. Nói cách khác, thứ tự phải luôn là một user, rồi đến một assistant, rồi lại một user, rồi một assistant. Chúng ta không bao giờ được có hai tin nhắn user liên tiếp, và cũng không bao giờ được có hai tin nhắn assistant liên tiếp, hay bất kỳ biến thể nào tương tự. Vì vậy, chúng ta luôn phải đảm bảo thay đổi

**[09:03]** hoặc luân phiên các role đó.
