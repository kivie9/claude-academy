# 3.4 — Multi-turn conversations
**Tiêu đề (VI):** Hội thoại nhiều lượt
- **Khóa học:** Claude on Google Cloud · **Chương 3:** Accessing Claude with the API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289156
- **Bản tiếng Anh nguyên gốc:** [`04-multi-turn-conversations.en.md`](./04-multi-turn-conversations.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When working with the Anthropic API and Claude, there's a crucial concept you need to understand: Claude doesn't store any of your conversation history. Each request you make is completely independent, with no memory of previous exchanges.

**VI:** Khi làm việc với Anthropic API và Claude, có một khái niệm quan trọng bạn cần nắm rõ: Claude không lưu bất kỳ lịch sử hội thoại nào của bạn. Mỗi request bạn gửi đi đều hoàn toàn độc lập và không lưu lại ký ức về các lượt trao đổi trước đó.

> **EN:**
> This means if you want to have a multi-turn conversation where Claude remembers context from earlier messages, you need to handle the conversation state yourself.

**VI:** Điều này có nghĩa là nếu bạn muốn thực hiện một cuộc hội thoại nhiều lượt (multi-turn) trong đó Claude ghi nhớ ngữ cảnh từ các tin nhắn trước, bạn phải tự quản lý trạng thái cuộc hội thoại.

## The Problem with Stateless Conversations
## Vấn đề của hội thoại phi trạng thái (Stateless)

> **EN:**
> Let's say you ask Claude "What is quantum computing?" and get a good response. Then you follow up with "Write another sentence" - Claude has no idea what you're referring to. It will write a sentence about something completely random because it has no memory of the quantum computing discussion.

**VI:** Giả sử bạn hỏi Claude "Điện toán lượng tử là gì?" và nhận được một câu trả lời hay. Sau đó bạn hỏi tiếp "Viết thêm một câu nữa" — Claude hoàn toàn không biết bạn đang nhắc đến điều gì. Nó sẽ viết một câu về một chủ đề hoàn toàn ngẫu nhiên vì không hề lưu lại thông tin về cuộc trao đổi xoay quanh điện toán lượng tử trước đó.

## How Multi-Turn Conversations Work
## Cách hoạt động của hội thoại nhiều lượt

> **EN:**
> To maintain conversation context, you need to do two things:

**VI:** Để duy trì ngữ cảnh hội thoại, bạn cần làm hai việc:

> **EN:**
> - Manually maintain a list of all messages in your code

**VI:** - Tự lưu giữ danh sách tất cả các tin nhắn trong code của bạn

> **EN:**
> - Send the complete message history with every request

**VI:** - Gửi toàn bộ lịch sử tin nhắn kèm theo mỗi request

> **EN:**
> Here's the flow that actually works:

**VI:** Dưới đây là quy trình hoạt động thực tế:

> **EN:**
> - Send your initial user message to Claude

**VI:** - Gửi tin nhắn người dùng (user message) đầu tiên của bạn tới Claude

> **EN:**
> - Take Claude's response and add it to your message list as an assistant message

**VI:** - Lấy phản hồi của Claude và thêm vào danh sách tin nhắn dưới dạng tin nhắn trợ lý (assistant message)

> **EN:**
> - Add your follow-up question as another user message

**VI:** - Thêm câu hỏi tiếp theo của bạn dưới dạng một user message khác

> **EN:**
> - Send the entire conversation history to Claude

**VI:** - Gửi toàn bộ lịch sử hội thoại tới Claude

## Building Helper Functions
## Xây dựng các hàm trợ giúp (Helper Functions)

> **EN:**
> To make conversation management easier, you can create three helper functions:

**VI:** Để việc quản lý hội thoại dễ dàng hơn, bạn có thể tạo ba hàm trợ giúp sau:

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

## Putting It All Together
## Tổng kết lại

> **EN:**
> Here's how you use these functions to maintain a conversation:

**VI:** Dưới đây là cách bạn sử dụng các hàm này để duy trì một cuộc hội thoại:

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

> **EN:**
> Now Claude will understand that "Write another sentence" refers to expanding on the quantum computing definition, because you've provided the complete conversation context.

**VI:** Lúc này, Claude sẽ hiểu rằng "Viết thêm một câu nữa" là yêu cầu mở rộng thêm cho định nghĩa về điện toán lượng tử, vì bạn đã cung cấp đầy đủ ngữ cảnh cuộc hội thoại.

## Key Takeaways
## Điểm chính cần nhớ

> **EN:**
> Remember that every API call to Claude is independent. If you want conversational context, you must:

**VI:** Hãy nhớ rằng mỗi lời gọi API tới Claude đều độc lập. Nếu muốn duy trì ngữ cảnh hội thoại, bạn phải:

> **EN:**
> - Store all messages locally in your application

**VI:** - Lưu toàn bộ các message cục bộ ngay trong ứng dụng của bạn

> **EN:**
> - Send the complete message history with each request

**VI:** - Gửi kèm toàn bộ lịch sử message trong mỗi lần gọi request

> **EN:**
> - Properly format messages with "user" and "assistant" roles

**VI:** - Định dạng chính xác các message với role "user" và "assistant"

> **EN:**
> These helper functions will be essential throughout your work with Claude, making it much easier to build applications that feel like natural conversations rather than isolated question-and-answer exchanges.

**VI:** Những helper function (hàm trợ giúp) này sẽ đóng vai trò thiết yếu xuyên suốt quá trình bạn làm việc với Claude, giúp việc xây dựng các ứng dụng mang lại cảm giác như những cuộc trò chuyện tự nhiên trở nên dễ dàng hơn nhiều thay vì chỉ là các lượt hỏi-đáp rời rạc.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The code we've written out so far simulates a very simple exchange with our model. And we can kind of visualize this conversation inside of a chat box like this. We sent in a request asking something like what's quantum computing, answer in one sentence. And we got a very simple single sentence reply. Naturally, we might want to continue this conversation at some point in time. So we might want to be able to send in a follow up asking something like write another sentence. And we would then expect to get back a response that expands on quantum computing in some way. To have a multi-message conversation like this, there's something really critical that you need to understand around the Anthropic API and Claude itself. And that is that the Anthropic API and Claude do not store any messages that you send to it. None of the messages you send get stored in any way, and none of the responses that you get back are stored in any way. So if you ever want to have some kind of conversation going on, where you have multiple messages that kind of maintain a context or flow, then there are two things that you need to do. You need to manually, inside of your code, maintain a list of all the messages that you are

**VI [00:00]:** Đoạn code mà chúng ta đã viết từ đầu đến giờ mô phỏng một lượt trao đổi rất đơn giản với model. Và chúng ta có thể hình dung cuộc hội thoại này bên trong một khung chat như thế này. Chúng ta gửi vào một request hỏi đại loại như điện toán lượng tử là gì, trả lời trong một câu. Và chúng ta nhận lại một câu trả lời đơn giản chỉ gồm một câu. Tất nhiên, đến một lúc nào đó chúng ta có thể muốn tiếp tục cuộc hội thoại này. Vì vậy, chúng ta có thể muốn gửi thêm một câu hỏi tiếp theo đại loại như hãy viết thêm một câu nữa. Và khi đó chúng ta sẽ kỳ vọng nhận lại một phản hồi mở rộng thêm về điện toán lượng tử theo một cách nào đó. Để có thể thực hiện một cuộc hội thoại gồm nhiều message như vậy, có một điều cực kỳ quan trọng bạn cần hiểu về Anthropic API cũng như bản thân Claude. Đó là Anthropic API và Claude không lưu trữ bất kỳ message nào bạn gửi tới. Không có message nào bạn gửi đi được lưu lại dưới bất kỳ hình thức nào, và cũng không có phản hồi nào bạn nhận về được lưu lại cả. Vì vậy, nếu bạn muốn duy trì một cuộc hội thoại xuyên suốt, nơi có nhiều message nối tiếp nhau để giữ được ngữ cảnh hoặc mạch trò chuyện, thì có hai việc bạn cần làm. Thứ nhất, ngay trong code của mình, bạn phải tự quản lý một danh sách gồm toàn bộ các message mà bạn đang

> **EN [01:04]:** exchanging. And second, you need to make sure that you provide that entire list of messages with every follow-up request that you make. So let's go into some detail on this entire idea, just make sure it's really clear and you understand what's going on here. The first thing I want to do is write out a little bit of sample code just to prove to you that Claude doesn't store any messages or anything like that. And I can prove this by trying to simulate this kind of conversation where I first ask what quantum computing is and then ask right another sentence. So back inside of my notebook, I'm going to go to the cell where I initially asked what is quantum computing. And I want to paste in a second request to Claude that I wrote out ahead of time. So in this second request, I'm asking Claude to write another sentence, and I'm going to print out the text inside of that follow-up request. So now we've kind of got a simulation of what's going on right here, where we ask that first question and then send in a follow-up. And we're going to see that we don't get back any kind of legible or any usable text here. So I'm going to run this and we'll see what happens.

**VI [01:04]:** trao đổi. Và thứ hai, bạn cần đảm bảo rằng mình cung cấp toàn bộ danh sách message đó trong mọi request tiếp theo mà bạn gửi đi. Vậy hãy cùng đi sâu vào chi tiết của ý tưởng này để chắc chắn mọi thứ thật rõ ràng và bạn hiểu được chuyện gì đang diễn ra ở đây. Việc đầu tiên tôi muốn làm là viết một đoạn code mẫu nhỏ để chứng minh cho bạn thấy rằng Claude không hề lưu bất kỳ message nào cả. Tôi có thể chứng minh điều này bằng cách thử mô phỏng kiểu hội thoại trong đó đầu tiên tôi hỏi điện toán lượng tử là gì, rồi sau đó yêu cầu viết thêm một câu nữa. Quay trở lại notebook của mình, tôi sẽ đi tới cell nơi ban đầu tôi hỏi điện toán lượng tử là gì. Và tôi muốn dán vào một request thứ hai gửi tới Claude mà tôi đã chuẩn bị sẵn trước đó. Trong request thứ hai này, tôi yêu cầu Claude viết thêm một câu nữa, và tôi sẽ in ra đoạn văn bản trong phản hồi của request tiếp theo đó. Vậy là bây giờ chúng ta đã có một mô phỏng cho những gì đang diễn ra: hỏi câu đầu tiên rồi gửi tiếp yêu cầu nối tiếp. Và chúng ta sẽ thấy rằng mình không nhận lại được bất kỳ nội dung nào hợp lý hay dùng được ở đây. Bây giờ tôi sẽ chạy đoạn này và xem điều gì xảy ra.

> **EN [02:02]:** So back over here, I'm going to run that cell now and we're going to see that we get back something that has absolutely nothing to do with quantum computing at all. So again, to make sure that it's really clear why we are seeing this result and not seeing something about quantum computing, let's go over a couple of diagrams. All right, so in this diagram, I'm going to first show you exactly what's going on with the query code that I've written out, where we are getting back a response that has nothing to do with quantum computing. So initially, I make a similar quest to Claude, where I have one user message, and I'm asking Claude to define quantum computing in one sentence. I then get back a response that is exactly what I would expect. Claude gives me back a one-sentence definition of quantum computing.

**VI [02:02]:** Quay lại đây, giờ tôi sẽ chạy cell đó và chúng ta sẽ thấy kết quả trả về hoàn toàn chẳng liên quan gì đến điện toán lượng tử cả. Một lần nữa, để làm thật rõ lý do tại sao chúng ta thấy kết quả này mà không phải nội dung về điện toán lượng tử, hãy cùng xem qua một vài sơ đồ. Được rồi, trong sơ đồ này, trước tiên tôi sẽ chỉ cho bạn chính xác điều gì đang xảy ra với đoạn code truy vấn mà tôi vừa viết, nơi chúng ta nhận lại một phản hồi chẳng ăn nhập gì với điện toán lượng tử. Ban đầu, tôi gửi một request tới Claude với một user message, yêu cầu Claude định nghĩa điện toán lượng tử trong một câu. Sau đó, tôi nhận lại phản hồi đúng như kỳ vọng. Claude trả về cho tôi một định nghĩa dài một câu về điện toán lượng tử.

> **EN [02:41]:** Then I make a second request where I have only one message inside the body. And the only message is asking Claude to write another sentence. When I send this in, Claude has no memory of any past conversation or any previous messages that I exchanged with it. So Claude is just going to do the best it can to fulfill my request. It's going to write out some sentence, but it definitely is probably not going to be about quantum computing. So now let me show you what we need to do to fix this problem. Here's how we're going to solve the issue. First, we're going to once again make that initial request with just one user message. Then we're going to take that assistant message that we get back and append it into a list of messages. So we're going to take the assistant right there and we can imagine we're going to add it into our list on the left-hand side. Then, when we want to follow up on this conversation or continue it in some way, we're going to append on a user message at the bottom.

**VI [02:41]:** Sau đó tôi thực hiện request thứ hai, trong phần body chỉ có duy nhất một message. Và message duy nhất đó yêu cầu Claude viết thêm một câu nữa. Khi tôi gửi request này đi, Claude không có bất kỳ ký ức nào về cuộc hội thoại trước đó hay các message mà tôi đã trao đổi với nó. Vì vậy, Claude chỉ có thể làm hết sức để đáp ứng yêu cầu của tôi. Nó sẽ viết ra một câu nào đó, nhưng gần như chắc chắn là sẽ không liên quan gì đến điện toán lượng tử. Vậy giờ hãy để tôi chỉ cho bạn những gì chúng ta cần làm để khắc phục vấn đề này. Đây là cách chúng ta sẽ giải quyết nó. Đầu tiên, một lần nữa chúng ta vẫn gửi request ban đầu chỉ với một user message. Sau đó, chúng ta lấy assistant message nhận được và nối thêm nó vào một danh sách các message. Tức là lấy phần phản hồi của assistant ngay tại đó và hình dung chúng ta thêm nó vào danh sách ở phía bên trái. Tiếp theo, khi muốn hỏi tiếp hoặc duy trì cuộc hội thoại theo một hướng nào đó, chúng ta sẽ nối thêm một user message vào cuối danh sách.

> **EN [03:33]:** So now we can read this as like a real conversation. I asked to find quantum computing, I got back a response, and now I'm adding in another question or another query that I want to ask Claude. In this case, write another sentence. Now when I send in this list of messages to Claude, it will have the entire context and history of the whole conversation. It's seen all the previous messages that we've exchanged around this line of questioning. And hopefully, Claude will be able to give us back a more reasonable answer, hopefully a one sentence follow up that's going to extend its previous answer a little bit more. To see this entire flow in action, I'm going to go back over to my notebook and we're going to try to write out some code that will allow us to maintain the full context for a conversation. Back inside of my notebook, I'm going to get started by making three different helper functions that are going to aid us in maintaining the history or context of a conversation.

**VI [03:33]:** Giờ đây chúng ta có thể đọc danh sách này như một cuộc hội thoại thực thụ. Tôi đã hỏi định nghĩa điện toán lượng tử, nhận lại một câu trả lời, và bây giờ tôi thêm vào một câu hỏi hoặc một truy vấn khác muốn hỏi Claude. Trong trường hợp này là hãy viết thêm một câu nữa. Lúc này, khi tôi gửi danh sách các message này tới Claude, nó sẽ có toàn bộ ngữ cảnh và lịch sử của cả cuộc hội thoại. Nó đã thấy tất cả các message trước đó mà chúng ta trao đổi xoay quanh mạch câu hỏi này. Và hy vọng rằng Claude sẽ có thể trả về một câu trả lời hợp lý hơn, một câu nối tiếp giúp mở rộng thêm một chút cho câu trả lời trước đó của nó. Để xem toàn bộ luồng hoạt động này trên thực tế, tôi sẽ quay lại notebook của mình và chúng ta sẽ viết một đoạn code cho phép duy trì đầy đủ ngữ cảnh cho một cuộc hội thoại. Trở lại trong notebook, tôi sẽ bắt đầu bằng việc tạo ra ba helper function khác nhau để hỗ trợ chúng ta lưu giữ lịch sử hay ngữ cảnh của cuộc hội thoại.

> **EN [04:24]:** We're going to end up using these helper functions quite a bit throughout the remainder of this course. So in this cell right here, I'm going to give myself a little bit of space at the top and then define our first helper function that will aid us in maintaining this history. I'm going to name this function add user message. It's going to take in a list of messages and some text. I'm then going to make a variable of user message. That's going to have a role of user and some content of whatever text we pass in. And then I'm going to append this new user message into the list of messages. Next, I'm going to add in a second helper function that's going to specialize in adding in assistant messages to a history.

**VI [04:24]:** Chúng ta sẽ dùng đến các helper function này rất nhiều trong suốt phần còn lại của khóa học. Vì vậy ngay tại cell này, tôi sẽ chừa một chút khoảng trống ở phía trên rồi định nghĩa helper function đầu tiên giúp chúng ta duy trì lịch sử hội thoại. Tôi sẽ đặt tên hàm này là add user message. Nó sẽ nhận vào một danh sách các message và một đoạn văn bản. Sau đó tôi tạo một biến user message, có role là user và content là đoạn văn bản mà chúng ta truyền vào. Rồi tôi nối user message mới này vào danh sách các message. Tiếp theo, tôi sẽ thêm một helper function thứ hai chuyên dùng để thêm các assistant message vào lịch sử.

> **EN [05:06]:** So I'm going to copy this function right here just to save a little bit of time. I'll rename it to add assistant message. And I'll go through and wherever I see the word user, I'm gonna change it out to Assistant. So right there, right there, and right there. Okay, now onto our third helper function. I'm going to take our messages.create function call down here. And I'm going to rename it to chat. Whenever I call chat, I'm gonna pass in a list of messages. So this is gonna be like my message history. Then I'm going to indent our call right here. I'm going to replace messages with the Messages argument, and then return from this function is going to be message content at zero dot text. All right, so here are the three helper functions. And again, we're going to use these quite a bit throughout the remainder of this entire course. These helper functions are going to make it significantly easier for us to have a conversation that maintains some history or context over time. So now let me give you a demonstration of how we're going to put them to use.

**VI [05:06]:** Vì vậy tôi sẽ sao chép hàm này ngay đây để tiết kiệm chút thời gian. Tôi sẽ đổi tên nó thành add assistant message, rồi rà qua một lượt, chỗ nào thấy từ user thì đổi thành assistant. Ngay đây, ngay đây, và ngay đây nữa. Được rồi, giờ sang helper function thứ ba. Tôi sẽ lấy lời gọi hàm messages.create ở bên dưới và đổi tên thành chat. Mỗi khi gọi hàm chat, tôi sẽ truyền vào một danh sách các message, đóng vai trò như lịch sử hội thoại của tôi. Sau đó tôi thụt lề lời gọi hàm ở đây, thay phần messages bằng tham số messages truyền vào, và giá trị trả về từ hàm này sẽ là message content tại vị trí 0 chấm text. Vậy là chúng ta đã có ba helper function. Một lần nữa, chúng ta sẽ dùng chúng rất nhiều trong suốt phần còn lại của khóa học này. Những helper function này sẽ giúp việc duy trì một cuộc hội thoại có lưu lịch sử hay ngữ cảnh theo thời gian trở nên dễ dàng hơn đáng kể. Bây giờ hãy để tôi minh họa cách chúng ta đưa chúng vào sử dụng.

> **EN [06:10]:** All right, so down here in the next cell down, I'm gonna write in a couple of comments that she's gonna guide us through the process of maintaining a conversation that has some history tied to it. I'll first begin by making an empty list of messages. So this message is variable right here, we can imagine is storing our entire conversation history. Over time, we're gonna add in a collection of different user and assistant messages to it. Next, I'm going to add in my initial user message. So I will call the add user message function. I'll pass in the list of messages that I'm appending messages to, and then my user text is going to be define quantum computing in one sentence. Now, just to make sure we're going down the right path here, I'm going to print out the list of messages and run the cell.

**VI [06:10]:** Được rồi, xuống cell tiếp theo bên dưới này, tôi sẽ viết vài dòng comment để dẫn dắt chúng ta qua quy trình duy trì một cuộc hội thoại có gắn liền với lịch sử. Trước hết, tôi bắt đầu bằng việc tạo một danh sách messages rỗng. Bạn có thể hình dung biến messages này chính là nơi lưu trữ toàn bộ lịch sử hội thoại của chúng ta. Theo thời gian, chúng ta sẽ thêm vào đó tập hợp các user message và assistant message khác nhau. Tiếp theo, tôi sẽ thêm user message đầu tiên của mình. Tôi sẽ gọi hàm add user message, truyền vào danh sách messages mà tôi muốn nối thêm nội dung, và phần văn bản từ phía user sẽ là định nghĩa điện toán lượng tử trong một câu. Bây giờ, để chắc chắn rằng chúng ta đang đi đúng hướng, tôi sẽ in danh sách messages ra và chạy cell này.

> **EN [06:52]:** And we can see right away that we have a correct structure of messages. So I have a list. It has a dictionary inside of it with a role of user and a content that contains something that I want to feed into Claude. So now we can easily call Claude by making use of that chat function that we just put together. I'm going to call chat and pass in my list of messages. And then out of that, we'll get back some kind of answer. I'm going to print out the answer and run the cell again. So we get the response, we should see a sentence here about quantum computing. So now we are in this situation. We have sent an initial message into Claude and gotten an assistant message back in response. Now we need to take this answer and append it into our conversation history. So we need to add in or append it in by making use of the add assistant message function that we just defined. So back over here. I'm going to call add assistant message. I want to add into our list of messages and I want to add in specifically the content out of the answer that we just got back. So now let's do another check and make sure that our list of messages is looking correct. If I print out messages,

**VI [06:52]:** Và chúng ta có thể thấy ngay rằng cấu trúc của danh sách messages đã chính xác. Cụ thể, mình có một list, bên trong chứa một dictionary với role là user và content chứa nội dung mà mình muốn đưa vào cho Claude. Giờ chúng ta có thể dễ dàng gọi Claude bằng cách sử dụng hàm chat mà chúng ta vừa tạo. Mình sẽ gọi chat và truyền vào danh sách messages của mình, rồi từ đó nhận lại một câu trả lời. Mình sẽ in answer ra và chạy lại cell. Khi nhận được phản hồi, bạn sẽ thấy ở đây một câu về điện toán lượng tử. Vậy là hiện tại chúng ta đang ở bước này: chúng ta đã gửi tin nhắn ban đầu cho Claude và nhận lại một assistant message phản hồi. Giờ chúng ta cần lấy câu trả lời này và nối vào lịch sử hội thoại bằng cách sử dụng hàm add assistant message mà chúng ta vừa định nghĩa. Quay lại đây, mình sẽ gọi add assistant message để thêm vào danh sách messages của chúng ta, cụ thể là thêm phần content từ answer mà chúng ta vừa nhận lại. Bây giờ hãy kiểm tra thêm một lần nữa để chắc chắn danh sách messages trông đã đúng chuẩn. Nếu mình in messages ra,

> **EN [07:56]:** I should see my user message, then the followup assistant with the content that we got back from Claude. Okay, so that looks good. So now onto the last step. We're going to append in one last user message and send the entire conversation history into Claude once again. So for that, I'll do another add user message with my list of messages. And then my followup question here or my followup request is going to be write another sentence. I'm then going to call chat again with the updated list of messages. I'll assign that to answer, and then I will print answer out. So let's now run this and see how we are doing. All right, after a brief pause, we get what is definitely a follow-up message that is definitely still about quantum computing. And so it appears that we have correctly maintained our entire conversation history. All right, so this is looking pretty good. We now have three reusable helper functions that we're going to continue to make use of throughout the remainder of the course.

**VI [07:56]:** chúng ta sẽ thấy user message của mình, sau đó là tin nhắn tiếp nối của assistant với phần content nhận lại từ Claude. Được rồi, trông ổn rồi đấy. Giờ chúng ta chuyển sang bước cuối cùng: nối thêm một user message cuối và gửi lại toàn bộ lịch sử hội thoại cho Claude một lần nữa. Để làm vậy, mình sẽ gọi lại add user message với danh sách messages của mình, và câu hỏi hay yêu cầu tiếp theo ở đây sẽ là "write another sentence". Sau đó, mình sẽ gọi lại chat với danh sách messages đã được cập nhật, gán kết quả cho answer rồi in answer ra. Giờ hãy chạy đoạn mã này và xem kết quả thế nào nhé. Rồi, sau một khoảng dừng ngắn, chúng ta nhận được một tin nhắn tiếp nối rõ ràng vẫn đang nói về điện toán lượng tử. Như vậy, có thể thấy chúng ta đã duy trì chính xác toàn bộ lịch sử hội thoại. Mọi thứ trông khá ổn rồi. Hiện tại chúng ta đã có ba hàm trợ giúp (helper function) có thể tái sử dụng và sẽ tiếp tục dùng chúng trong suốt phần còn lại của khóa học.
