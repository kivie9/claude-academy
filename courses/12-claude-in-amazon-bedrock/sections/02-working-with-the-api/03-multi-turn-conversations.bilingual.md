# 2.3 — Multi-Turn conversations
**Tiêu đề (VI):** Hội thoại nhiều lượt
- **Khóa học:** Claude with Amazon Bedrock · **Chương 2:** Working with the API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276722
- **Bản tiếng Anh nguyên gốc:** [`03-multi-turn-conversations.en.md`](./03-multi-turn-conversations.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> The code we've written so far simulates a very simple exchange with Claude. But what happens when you want to continue a conversation? When you ask a follow-up question like "And 3 more?" after asking "What's 1+1?", you might expect Claude to understand you're asking about adding 3 to the previous result of 2.

**VI:** Đoạn mã mà chúng ta đã viết từ đầu đến giờ mô phỏng một lượt trao đổi rất đơn giản với Claude. Nhưng điều gì xảy ra khi bạn muốn tiếp tục một cuộc hội thoại? Khi bạn hỏi tiếp một câu như "Cộng thêm 3 thì sao?" sau khi đã hỏi "1+1 bằng mấy?", hẳn bạn sẽ kỳ vọng Claude hiểu rằng bạn đang muốn cộng thêm 3 vào kết quả 2 trước đó.

> **EN:**
> However, there's something critical you need to understand about the Bedrock API and Claude itself.

**VI:** Tuy nhiên, có một điều rất quan trọng bạn cần hiểu về Bedrock API và chính Claude.

## No Message Storage
## Không lưu trữ tin nhắn

> **EN:**
> Bedrock and Claude do not store any messages. None of the messages you send get stored, and none of the responses you receive are stored either. Each API call is completely independent.

**VI:** Bedrock và Claude không lưu trữ bất kỳ tin nhắn nào. Không một tin nhắn nào bạn gửi đi được lưu lại, và các phản hồi bạn nhận về cũng không hề được lưu trữ. Mỗi lần gọi API là hoàn toàn độc lập.

> **EN:**
> To have a conversation with multiple messages that maintain context, you need to:

**VI:** Để có một cuộc hội thoại gồm nhiều tin nhắn có khả năng duy trì ngữ cảnh, bạn cần:

> **EN:**
> - Manually maintain a list of all messages in your code

**VI:** - Tự lưu giữ danh sách tất cả các tin nhắn trong code của bạn

> **EN:**
> - Provide that entire list of messages with each follow-up request

**VI:** - Cung cấp toàn bộ danh sách tin nhắn đó trong mỗi yêu cầu tiếp theo

## Why Context Matters
## Vì sao ngữ cảnh lại quan trọng

> **EN:**
> Let's see what happens without proper context. If you send just "And 3 more?" as a standalone message, Claude has no idea what you're referring to. It will do its best to respond, but the answer won't make sense because it lacks the context of your previous conversation.

**VI:** Hãy xem điều gì xảy ra nếu không có ngữ cảnh phù hợp. Nếu bạn chỉ gửi riêng câu "Cộng thêm 3 thì sao?" như một tin nhắn độc lập, Claude sẽ hoàn toàn không biết bạn đang nhắc tới điều gì. Nó sẽ cố gắng phản hồi hết sức có thể, nhưng câu trả lời sẽ không hợp lý vì thiếu ngữ cảnh của cuộc hội thoại trước đó.

> **EN:**
> When you send only the follow-up question, Claude sees just that isolated message and tries to respond without knowing about the previous "What's 1+1?" exchange.

**VI:** Khi bạn chỉ gửi câu hỏi tiếp theo, Claude chỉ nhìn thấy duy nhất tin nhắn tách rời đó và cố gắng trả lời mà không hề biết về lượt trao đổi "1+1 bằng mấy?" trước đó.

## Building Conversation Context
## Xây dựng ngữ cảnh hội thoại

> **EN:**
> To maintain context, you need to include the full conversation history in each request. Here's how it works:

**VI:** Để duy trì ngữ cảnh, bạn cần đính kèm toàn bộ lịch sử hội thoại trong mỗi yêu cầu. Cách hoạt động như sau:

> **EN:**
> Your message list should contain all previous exchanges - both user messages and assistant responses. When you send this complete context, Claude can understand that "And 3 more?" refers to adding 3 to the previous result of 2.

**VI:** Danh sách tin nhắn của bạn phải chứa tất cả các lượt trao đổi trước đó — bao gồm cả tin nhắn của người dùng (user) lẫn phản hồi của trợ lý (assistant). Khi bạn gửi đầy đủ ngữ cảnh này, Claude có thể hiểu rằng "Cộng thêm 3 thì sao?" đang nói đến việc cộng thêm 3 vào kết quả 2 trước đó.

## Helper Functions for Message Management
## Các hàm trợ giúp để quản lý tin nhắn

> **EN:**
> To make conversation management easier, you can create helper functions:

**VI:** Để việc quản lý hội thoại dễ dàng hơn, bạn có thể tạo các hàm trợ giúp (helper function):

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

## Implementing Multi-Turn Conversations
## Triển khai hội thoại nhiều lượt

> **EN:**
> Here's how to build a conversation step by step:

**VI:** Dưới đây là cách xây dựng một cuộc hội thoại từng bước:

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

> **EN:**
> This approach ensures Claude has the full context and can respond appropriately: "Starting with the result of 1+1 = 2, if we add 3 more to that, we get: 2 + 3 = 5"

**VI:** Cách tiếp cận này đảm bảo Claude có đầy đủ ngữ cảnh và có thể phản hồi chính xác: "Bắt đầu với kết quả của 1+1 = 2, nếu cộng thêm 3 vào đó, chúng ta có: 2 + 3 = 5"

## Message Role Alternation
## Xen kẽ vai trò tin nhắn

> **EN:**
> When building your message list, always ensure that message roles alternate properly:

**VI:** Khi xây dựng danh sách tin nhắn, hãy luôn đảm bảo các vai trò (role) của tin nhắn được xen kẽ đúng cách:

> **EN:**
> Your conversation should follow the pattern: user → assistant → user → assistant. Never have two user messages in a row or two assistant messages in a row. This alternating pattern is required by the API and reflects natural conversation flow.

**VI:** Cuộc hội thoại của bạn phải tuân theo mẫu: user → assistant → user → assistant. Tuyệt đối không đặt hai tin nhắn user liên tiếp hoặc hai tin nhắn assistant liên tiếp. Quy tắc xen kẽ này là yêu cầu bắt buộc của API và cũng phản ánh đúng mạch hội thoại tự nhiên.

> **EN:**
> While this manual message management might seem tedious at first, you'll quickly get used to it. This pattern is fundamental to building any application that needs to maintain conversational context with Claude.

**VI:** Dù việc quản lý tin nhắn thủ công này thoạt đầu có vẻ hơi rườm rà, bạn sẽ nhanh chóng quen với nó. Mô hình này là nền tảng cốt lõi để xây dựng bất kỳ ứng dụng nào cần duy trì ngữ cảnh hội thoại với Claude.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The code that we've written out so far simulates a very simple exchange with our model. And we can kind of visualize this conversation inside of a chat box like this. So we sent in a request asking in something like, what's 1 plus 1? We got a very simple response back. Something like the answer is 2. Naturally, we might want to continue this conversation at some point in time. So we might want to send in a follow-up asking something like, and three more. And then we would expect to get back a response, saying something like adding three to two would result in five. To have a multi-message conversation like this, there's something really critical you need to understand around the Bedrock API and Claude itself. And that is that Betterock and Claude do not store any messages. None of the messages you send to it get stored in any way, and none of the responses you get back are stored in any way.

**VI [00:00]:** Đoạn mã mà chúng ta đã viết từ đầu đến giờ mô phỏng một lượt trao đổi rất đơn giản với model của chúng ta. Và chúng ta có thể hình dung cuộc hội thoại này bên trong một khung chat như thế này. Chúng ta đã gửi đi một yêu cầu hỏi đại loại như: 1 cộng 1 bằng mấy? Chúng ta nhận lại được một phản hồi rất đơn giản, kiểu như câu trả lời là 2. Một cách tự nhiên, đến một lúc nào đó chúng ta sẽ muốn tiếp tục cuộc hội thoại này. Vì vậy, chúng ta có thể muốn gửi thêm một câu hỏi tiếp theo kiểu như: và thêm ba nữa thì sao. Và khi đó chúng ta kỳ vọng sẽ nhận lại được phản hồi đại loại như: cộng thêm ba vào hai sẽ ra năm. Để có một cuộc hội thoại nhiều tin nhắn như vậy, có một điều thực sự quan trọng bạn cần hiểu về Bedrock API và chính Claude. Đó là Bedrock và Claude không lưu trữ bất kỳ tin nhắn nào. Không một tin nhắn nào bạn gửi đến được lưu lại theo bất kỳ cách nào, và các phản hồi bạn nhận về cũng không hề được lưu lại.

> **EN [00:47]:** So if you ever want to have some kind of conversation going on, where you have multiple messages that kind of maintain a context or a flow, then there are two things you need to do. You need to manually, inside of your code, maintain a list of all the messages that you are exchanging. And second, you need to make sure that you provide that entire list of messages with every follow-up request that you make. So let's go into some detail on this entire idea just so it's really clear that you understand what's going on here. The first thing I want to do is run just a little bit of sample code. So I've still got the code we wrote in the last video up here where we asked what's 1 plus 1, and we got back the 1 plus 1 is 2. Now I'm going to paste in Some additional code snippet here that I wrote ahead of time. So in this additional code snippet that I just pasted in, I'm making another call to Bedrock, and this time I'm providing a message of just and three more. So this kind of simulates that screenshot I showed you a moment ago. And now if I run this cell, I will eventually get back a response that doesn't make any sense whatsoever.

**VI [00:47]:** Vì vậy, nếu bạn muốn duy trì một cuộc hội thoại nào đó, nơi có nhiều tin nhắn nối tiếp nhau giữ được ngữ cảnh hoặc mạch trò chuyện, thì có hai việc bạn cần làm. Thứ nhất, ngay trong mã nguồn của mình, bạn cần tự quản lý thủ công một danh sách chứa tất cả các tin nhắn đang trao đổi. Và thứ hai, bạn cần đảm bảo cung cấp toàn bộ danh sách tin nhắn đó trong mỗi yêu cầu tiếp theo mà bạn gửi đi. Hãy cùng đi sâu hơn một chút vào ý tưởng này để chắc chắn rằng bạn hiểu rõ điều gì đang diễn ra ở đây. Việc đầu tiên tôi muốn làm là chạy một đoạn mã mẫu nhỏ. Tôi vẫn giữ đoạn mã chúng ta đã viết ở video trước ở trên đây, nơi chúng ta hỏi 1 cộng 1 bằng mấy và nhận lại câu trả lời 1 cộng 1 bằng 2. Bây giờ tôi sẽ dán thêm một đoạn mã nhỏ vào đây mà tôi đã viết sẵn từ trước. Trong đoạn mã bổ sung tôi vừa dán vào này, tôi thực hiện một lệnh gọi khác tới Bedrock, và lần này tôi chỉ truyền vào một tin nhắn duy nhất là: và thêm ba nữa. Điều này mô phỏng lại bức ảnh chụp màn hình tôi vừa cho bạn xem lúc nãy. Và bây giờ nếu tôi chạy cell này, rốt cuộc tôi sẽ nhận lại một phản hồi hoàn toàn vô nghĩa.

> **EN [01:46]:** So let me show you a diagram to make sure it's clear why we got this very strange text. OK. So on the left hand side, I've got the messages that I'm including in my request off to Bedrock. I start off with just a message of what's 1 plus 1. We send that in and we get back an assistant message of 1 plus 1 is 2, exactly what we expect. When I then execute the code that you saw just a moment ago, that extra little code snippet, I sent in a request that contained just one single message that said, and three more. Now, when we send this and three more in, Claude is going to do its best to give you a response. In our case, the response we actually got back didn't make a lot of sense, but it's doing the best job it possibly can, because all it knows is the fact that we said, and three more.

**VI [01:46]:** Để tôi cho bạn xem một sơ đồ nhằm làm rõ vì sao chúng ta lại nhận được đoạn văn bản rất kỳ lạ này. Được rồi. Ở phía bên trái, tôi có các tin nhắn mà tôi đang đưa vào yêu cầu gửi tới Bedrock. Tôi bắt đầu chỉ với một tin nhắn hỏi 1 cộng 1 bằng mấy. Chúng ta gửi tin nhắn đó đi và nhận lại một tin nhắn assistant trả lời là 1 cộng 1 bằng 2, chính xác như những gì chúng ta mong đợi. Sau đó, khi tôi thực thi đoạn mã bạn vừa thấy cách đây một lát — đoạn mã nhỏ bổ sung kia — tôi đã gửi đi một yêu cầu chỉ chứa duy nhất một tin nhắn nói rằng: và thêm ba nữa. Lúc này, khi chúng ta gửi câu "và thêm ba nữa" vào, Claude sẽ cố gắng hết sức để đưa ra câu trả lời cho bạn. Trong trường hợp của chúng ta, phản hồi nhận về thực sự không hợp lý lắm, nhưng nó đã làm tốt nhất có thể rồi, bởi vì tất cả những gì nó biết chỉ là việc chúng ta đã nói: và thêm ba nữa.

> **EN [02:29]:** So to solve this problem, here's what we're going to do. As I mentioned just a moment ago, we're going to manually maintain a list of these messages and make sure we provide that list with every single follow-up request. So as demonstration of what we're going to do going forward, whenever we want to have a multi-turn conversation, we're still going to send in this original user message. We're going to get back the assistant response, and then we're going to include that assistant message in our list of messages. So we're going to kind of move it on over there to the left-hand side. Then whenever we want to continue this conversation, we're going to append onto the end of the list another user message, where we ask, and three more. And now when we take this full list of messages and make our request, Claude will have the full context of the conversation. It will see all three messages, and we'll know exactly what we are talking about when we say, and three more. So we'll get back, hopefully, response is something like 3 plus 2 is 5. Let's go back over to our notebook and try to simulate a multi-turn conversation like this. Okay, so back over here, I'm gonna delete that little code snippet I paste

**VI [02:29]:** Vậy để giải quyết vấn đề này, đây là cách chúng ta sẽ làm. Như tôi đã đề cập cách đây một lát, chúng ta sẽ tự quản lý thủ công một danh sách các tin nhắn này và đảm bảo cung cấp danh sách đó trong từng yêu cầu tiếp theo. Để minh họa cho những gì chúng ta sẽ làm từ đây trở đi: bất cứ khi nào muốn có một cuộc hội thoại nhiều lượt, chúng ta vẫn sẽ gửi tin nhắn user ban đầu này đi. Chúng ta nhận lại phản hồi từ assistant, rồi sau đó đưa chính tin nhắn assistant đó vào danh sách tin nhắn của mình. Vậy là chúng ta kiểu như chuyển nó sang phía bên tay trái này. Tiếp đó, bất cứ khi nào muốn tiếp tục cuộc hội thoại, chúng ta sẽ nối thêm vào cuối danh sách một tin nhắn user khác, trong đó hỏi rằng: và thêm ba nữa. Và giờ đây, khi chúng ta lấy toàn bộ danh sách tin nhắn này để thực hiện yêu cầu, Claude sẽ có đầy đủ ngữ cảnh của cuộc hội thoại. Nó sẽ nhìn thấy cả ba tin nhắn, và sẽ biết chính xác chúng ta đang nói đến điều gì khi hỏi: và thêm ba nữa. Nhờ vậy, hy vọng chúng ta sẽ nhận lại phản hồi đại loại như 3 cộng 2 bằng 5. Hãy quay lại notebook của chúng ta và thử mô phỏng một cuộc hội thoại nhiều lượt như thế này. Được rồi, quay lại đây, tôi sẽ xóa nhanh đoạn mã nhỏ mà tôi vừa dán

> **EN [03:31]:** in very quickly. Then inside this earlier code cell, I'm gonna write out three helper functions. These helper functions are just gonna make it a little bit easier for us to maintain the entire context of this conversation and maintain that list of messages. So right above user message, I'm going to put in a function definition of add user message. I'm going to assume that I'm going to call this function with a list of messages and some text. I'm going to indent user message like so. I'm going to replace what's one plus one right here with the text argument that we're going to pass in. And then right after we define user message, I'm going to add that into the list of messages. Next up, I'm going to copy this function entirely. I'm going to paste it right down here. I will rename it to add assistant message. I will change the name of this variable to be assistant message, change

**VI [03:31]:** vào lúc nãy. Sau đó bên trong ô mã phía trước này, tôi sẽ viết ra ba hàm trợ giúp. Các hàm trợ giúp này sẽ giúp chúng ta dễ dàng duy trì toàn bộ ngữ cảnh của cuộc hội thoại cũng như quản lý danh sách tin nhắn đó hơn một chút. Ngay phía trên user message, tôi sẽ đặt vào định nghĩa hàm add user message. Tôi giả định rằng mình sẽ gọi hàm này với một danh sách messages và một đoạn text nào đó. Tôi sẽ thụt lề user message như thế này. Tôi sẽ thay thế chuỗi "1 cộng 1 bằng mấy" ngay tại đây bằng tham số text mà chúng ta sẽ truyền vào. Và ngay sau khi định nghĩa user message, tôi sẽ thêm nó vào danh sách messages. Tiếp theo, tôi sẽ sao chép toàn bộ hàm này. Tôi dán nó ngay xuống bên dưới đây. Tôi sẽ đổi tên hàm thành add assistant message. Tôi sẽ đổi tên biến này thành assistant message, đổi

> **EN [04:34]:** the role to be assistant, and then finally update messages dot append right here to be assistant message instead. So now we have two helper functions that can very easily make a message type for us, either a user or an assistant message and append it into an existing list of messages. Then one more helper function. Down here, I'm going to make it just a little bit easier for us to call our model, get a response, and then get the actual text we care about out of it. So I'm going to also define a function right here called chat. It will take in a list of messages. I'm going to indent response. I'm going to pass in the list messages like so.

**VI [04:34]:** role thành assistant, và cuối cùng cập nhật messages.append ngay tại đây thành assistant message. Vậy là bây giờ chúng ta đã có hai hàm trợ giúp có thể tạo rất dễ dàng một kiểu tin nhắn cho chúng ta — hoặc là tin nhắn user, hoặc là tin nhắn assistant — rồi nối thêm vào một danh sách messages sẵn có. Tiếp theo là thêm một hàm trợ giúp nữa. Ở bên dưới đây, tôi sẽ giúp việc gọi model, nhận phản hồi và trích xuất ra phần văn bản thực sự mà chúng ta quan tâm trở nên dễ dàng hơn một chút. Vì vậy, tôi cũng sẽ định nghĩa thêm một hàm ngay tại đây tên là chat. Hàm này sẽ nhận vào một danh sách messages. Tôi sẽ thụt lề response lại, và truyền danh sách messages vào như thế này.

> **EN [05:20]:** And I'm going to return from this function, response, output, message. And do you remember everything you have to put in there? It's then content. That's right. We then get a zero and text like so. So now with these three functions, we can very easily simulate a full conversation. Let me show you how we would do it. Down here in this cell, I'm going to paste in a couple of comments that I wrote ahead of time just to guide myself and make sure I'm doing this entire conversation correctly. So here's my list of comments. We're going to put in one line of code for each comment that I've added in. But don't worry, each line of code is me very short and simple. First, I'm going to make a starting list of messages. So initially, I start off with no communication whatsoever. I'm then going to add in the initial user question, so that initial user message of what's one plus one.

**VI [05:20]:** Và từ hàm này, mình sẽ trả về response, output, message. Bạn còn nhớ tất cả những gì cần điền tiếp vào đó không? Tiếp theo là content. Đúng rồi. Sau đó chúng ta lấy phần tử 0 và text như thế này. Vậy là giờ đây với ba hàm này, chúng ta có thể dễ dàng mô phỏng một cuộc hội thoại hoàn chỉnh. Để mình chỉ cho bạn cách thực hiện nhé. Ở cell bên dưới đây, mình sẽ dán vào một vài dòng comment đã viết sẵn để định hướng và đảm bảo mình thực hiện đúng toàn bộ cuộc hội thoại này. Đây là danh sách các comment của mình. Chúng ta sẽ viết một dòng code cho mỗi comment mà mình đã thêm vào. Nhưng đừng lo, mỗi dòng code đều rất ngắn gọn và đơn giản. Đầu tiên, mình sẽ tạo một danh sách messages khởi đầu. Ban đầu, mình bắt đầu hoàn toàn chưa có nội dung trao đổi nào. Sau đó, mình sẽ thêm câu hỏi đầu tiên của user vào, tức là tin nhắn user ban đầu với nội dung 'một cộng một bằng mấy'.

> **EN [06:07]:** To do so, I'll call add user message, pass the list of messages, and then the second argument is going to be the actual text I want inside this message. So in this case, it'll be what's one plus one. And then immediately after that, I'm just going to print out messages really quickly to make sure that we are on track. So I'm going to run this. And it looks like, yep, we added in our user message correctly. So I've got the role of user, content as a list, and a Python dictionary inside there. So I'm going to continue on to the next step. I'm going to pass the list of messages into that chat function we made to get back an answer. So when we call that chat function, it's going to reach out to Bedrock and call our API. So we'll say answer is chat and pass on the list of messages. And once again, just to make sure I'm on track, I'll print out answer.

**VI [06:07]:** Để làm vậy, mình sẽ gọi hàm add user message, truyền vào danh sách messages, và đối số thứ hai sẽ là phần văn bản thực tế mình muốn đặt trong tin nhắn này. Trong trường hợp này, đó sẽ là 'một cộng một bằng mấy'. Ngay sau đó, mình sẽ in nhanh biến messages ra để kiểm tra xem chúng ta có đang đi đúng hướng không. Giờ mình sẽ chạy đoạn này. Và có vẻ như, đúng rồi, chúng ta đã thêm tin nhắn user vào chính xác. Chúng ta đã có role là user, content là một list, và bên trong là một Python dictionary. Vậy nên mình sẽ tiếp tục sang bước tiếp theo. Mình sẽ truyền danh sách messages vào hàm chat mà chúng ta vừa tạo để nhận lại câu trả lời. Khi gọi hàm chat đó, nó sẽ kết nối tới Bedrock và gọi API của chúng ta. Vậy chúng ta sẽ viết answer bằng chat và truyền danh sách messages vào. Và một lần nữa, chỉ để chắc chắn mình vẫn đi đúng hướng, mình sẽ in biến answer ra.

> **EN [06:57]:** I'm gonna run that. And after our short pause, I see, yep, we got it correctly. We got our answer of one plus one equals two. So now we have this answer back as a plain string. We need to take that and add it as an assistant message into our list. And again, we're gonna do so by using that helper function we just made. So we'll say add assistant message pass in our list with the answer we just got back. And once again, printout messages just make sure we're doing this correctly. So now we will see, yes, we are in fact building up our conversation. We're building up our list of messages. We've got first user and then assistant. We got what's one plus one and then the answer we got back. So now we can follow up with the user's additional question, which was add user message. and we'll say, and three more added to that. And we'll skip checking messages again. Let's go ahead and get our follow-up answer by

**VI [06:57]:** Mình sẽ chạy đoạn code đó. Và sau một khoảng dừng ngắn, mình thấy, chuẩn rồi, chúng ta đã nhận được kết quả chính xác. Chúng ta có câu trả lời là một cộng một bằng hai. Bây giờ chúng ta đã nhận được câu trả lời này dưới dạng một chuỗi thuần (plain string). Chúng ta cần lấy nó và thêm vào danh sách dưới dạng một tin nhắn assistant. Một lần nữa, chúng ta sẽ làm điều đó bằng helper function vừa tạo. Ta sẽ gọi add assistant message, truyền vào danh sách của mình cùng với câu trả lời vừa nhận được. Và thêm một lần nữa, in messages ra để đảm bảo mọi thứ vẫn chính xác. Lúc này chúng ta sẽ thấy, đúng vậy, chúng ta thực sự đang xây dựng dần cuộc hội thoại của mình. Chúng ta đang xây dựng danh sách messages. Đầu tiên là user, rồi đến assistant. Ta có câu hỏi 'một cộng một bằng mấy', sau đó là câu trả lời nhận lại được. Giờ thì chúng ta có thể nối tiếp bằng câu hỏi bổ sung của user, thông qua add user message, và mình sẽ truyền vào nội dung 'và cộng thêm ba nữa'. Lần này chúng ta sẽ bỏ qua bước kiểm tra lại messages. Hãy tiếp tục lấy câu trả lời nối tiếp bằng cách

> **EN [07:59]:** calling our API again with a full list of messages. I'll print out the final answer and let's see what we end up with. And so sure enough, starting with the result of that, and we add three more, we end up getting five. So now it's very clear that we are maintaining the context of this conversation by including all the previous messages inside of our follow up request. Now, this might initially seem a little bit tedious, and even this code right here might seem a little bit confusing. I don't blame you if it is confusing. Don't worry, this is the kind of thing that you're going to get really used to very quickly. And there's just one last thing I want to mention around lists of messages, like the one we have assembled right here. And that is, whenever we send in a list of messages to the API, we always need to make sure that we are alternating roles between each message. So in other words, we should always have a user and then an assistant, and then a user, and then an assistant. We should never have two user messages in a row, and we should also never have two assistant messages in a row, or any variation thereof. So we always want to make sure that we are varying

**VI [07:59]:** gọi lại API với toàn bộ danh sách messages. Mình sẽ in câu trả lời cuối cùng ra và hãy xem chúng ta nhận được gì. Quả nhiên, bắt đầu từ kết quả trước đó rồi cộng thêm ba nữa, kết quả cuối cùng chúng ta nhận được là năm. Vậy là giờ đã rất rõ ràng: chúng ta đang duy trì ngữ cảnh của cuộc hội thoại này bằng cách đưa toàn bộ các tin nhắn trước đó vào trong request tiếp theo. Ban đầu việc này có thể hơi rườm rà một chút, và ngay cả đoạn code ở đây cũng có thể khiến bạn thấy hơi rối. Mình hoàn toàn thông cảm nếu bạn thấy nó khó hiểu. Đừng lo, đây là kiểu thao tác mà bạn sẽ quen rất nhanh thôi. Và chỉ còn một lưu ý cuối cùng mình muốn nhắc đến về danh sách messages, giống như danh sách chúng ta vừa tạo ở đây. Đó là bất cứ khi nào gửi một danh sách messages lên API, chúng ta luôn phải đảm bảo luân phiên role giữa các tin nhắn với nhau. Nói cách khác, thứ tự phải luôn là một user, rồi đến một assistant, rồi lại một user, rồi một assistant. Chúng ta không bao giờ được có hai tin nhắn user liên tiếp, và cũng không bao giờ được có hai tin nhắn assistant liên tiếp, hay bất kỳ biến thể nào tương tự. Vì vậy, chúng ta luôn phải đảm bảo thay đổi

> **EN [09:03]:** or alternating those roles.

**VI [09:03]:** hoặc luân phiên các role đó.
