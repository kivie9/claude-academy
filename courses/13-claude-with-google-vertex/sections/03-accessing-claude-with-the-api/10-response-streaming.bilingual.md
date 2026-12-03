# 3.10 — Response streaming
**Tiêu đề (VI):** Streaming phản hồi
- **Khóa học:** Claude on Google Cloud · **Chương 3:** Accessing Claude with the API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289162
- **Bản tiếng Anh nguyên gốc:** [`10-response-streaming.en.md`](./10-response-streaming.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building chat applications with Claude, there's a significant user experience challenge: responses can take 10-30 seconds to generate, leaving users staring at a loading spinner. The solution is response streaming, which lets users see text appear chunk by chunk as Claude generates it, creating a much more responsive feel.

**VI:** Khi xây dựng các ứng dụng chat với Claude, có một thách thức lớn về trải nghiệm người dùng: phản hồi có thể mất 10-30 giây để tạo ra, khiến người dùng phải chờ đợi trước biểu tượng đang tải. Giải pháp là response streaming (truyền phát phản hồi), cho phép người dùng thấy văn bản xuất hiện từng phần ngay khi Claude tạo ra, mang lại cảm giác phản hồi nhanh nhạy hơn nhiều.

## The Problem with Standard Responses
## Vấn đề với các phản hồi thông thường

> **EN:**
> In a typical chat setup, your server sends a user message to Claude and waits for the complete response before sending anything back to the client. This creates an awkward delay where users have no feedback that anything is happening.

**VI:** Trong một thiết lập trò chuyện thông thường, máy chủ của bạn gửi tin nhắn của người dùng tới Claude và chờ phản hồi hoàn chỉnh trước khi gửi bất kỳ nội dung nào về cho client. Điều này tạo ra một khoảng trễ khó chịu khiến người dùng không có bất kỳ phản hồi nào cho biết hệ thống đang xử lý.

## How Streaming Works
## Cách streaming hoạt động

> **EN:**
> With streaming enabled, Claude immediately sends back an initial response indicating it has received your request and is starting to generate text. Then you receive a series of events, each containing a small piece of the overall response.

**VI:** Khi bật streaming, Claude lập tức gửi lại một phản hồi ban đầu cho biết đã nhận được yêu cầu của bạn và đang bắt đầu tạo văn bản. Sau đó, bạn sẽ nhận được một chuỗi các event, mỗi event chứa một phần nhỏ của toàn bộ phản hồi.

> **EN:**
> Your server can forward these text chunks to your client application as they arrive, allowing users to see the response building up word by word. All of these events are part of a single request to Claude.

**VI:** Server của bạn có thể chuyển tiếp các đoạn văn bản (chunk) này đến ứng dụng client ngay khi chúng tới nơi, giúp người dùng thấy phản hồi được hình thành từng chữ một. Tất cả các event này đều thuộc cùng một yêu cầu duy nhất gửi tới Claude.

## Understanding Stream Events
## Tìm hiểu về các Stream Event

> **EN:**
> When you enable streaming, Claude sends back several types of events:

**VI:** Khi bạn bật streaming, Claude sẽ trả về một số loại event sau:

> **EN:**
> - MessageStart - A new message is being sent

**VI:** - MessageStart - Một tin nhắn mới đang được gửi

> **EN:**
> - ContentBlockStart - Start of a new block containing text, tool use, or other content

**VI:** - ContentBlockStart - Bắt đầu một block mới chứa văn bản, tool use hoặc nội dung khác

> **EN:**
> - ContentBlockDelta - Chunks of the actual generated text

**VI:** - ContentBlockDelta - Các đoạn (chunk) văn bản thực tế vừa được tạo

> **EN:**
> - ContentBlockStop - The current content block has been completed

**VI:** - ContentBlockStop - Content block hiện tại đã hoàn tất

> **EN:**
> - MessageDelta - The current message is complete

**VI:** - MessageDelta - Tin nhắn hiện tại đã hoàn tất

> **EN:**
> - MessageStop - End of information about the current message

**VI:** - MessageStop - Kết thúc thông tin về tin nhắn hiện tại

> **EN:**
> The `ContentBlockDelta` events contain the actual generated text that you'll want to display to users.

**VI:** Các event `ContentBlockDelta` chứa phần văn bản thực tế được tạo ra mà bạn sẽ muốn hiển thị cho người dùng.

## Basic Streaming Implementation
## Triển khai streaming cơ bản

> **EN:**
> To enable streaming, add `stream=True` to your messages.create call:

**VI:** Để bật streaming, hãy thêm `stream=True` vào lệnh gọi messages.create của bạn:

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

## Simplified Text Streaming
## Streaming văn bản đơn giản hóa

> **EN:**
> Rather than manually parsing events, you can use the SDK's simplified streaming interface that extracts just the text content:

**VI:** Thay vì tự phân tích các event theo cách thủ công, bạn có thể dùng giao diện streaming đơn giản hóa của SDK để trích xuất riêng nội dung văn bản:

```
with client.messages.stream(
    model=model,
    max_tokens=1000,
    messages=messages
) as stream:
    for text in stream.text_stream:
        print(text, end="")
```

> **EN:**
> This approach automatically filters out everything except the actual text content, which is usually what you need for displaying responses to users.

**VI:** Cách tiếp cận này tự động lọc bỏ mọi thứ ngoại trừ nội dung văn bản thực tế, vốn thường là thứ bạn cần để hiển thị phản hồi cho người dùng.

## Getting the Final Message
## Lấy tin nhắn hoàn chỉnh

> **EN:**
> While streaming is great for user experience, you often need the complete message for storage or further processing. After streaming completes, you can get the assembled final message:

**VI:** Mặc dù streaming mang lại trải nghiệm người dùng tuyệt vời, bạn thường vẫn cần tin nhắn hoàn chỉnh để lưu trữ hoặc xử lý tiếp. Sau khi quá trình streaming hoàn tất, bạn có thể lấy tin nhắn cuối cùng đã được ghép hoàn chỉnh:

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

> **EN:**
> This gives you both the streaming capability for user experience and the complete message object for database storage or conversation history.

**VI:** Cách này mang lại cho bạn cả khả năng streaming để tối ưu trải nghiệm người dùng lẫn đối tượng tin nhắn hoàn chỉnh để lưu vào cơ sở dữ liệu hoặc lịch sử hội thoại.

## Practical Considerations
## Những lưu ý thực tế

> **EN:**
> Each text chunk in the stream can contain multiple words or even complete sentences - you're not guaranteed to receive exactly one word per event. The chunk size depends on how quickly Claude generates each portion of text.

**VI:** Mỗi chunk văn bản trong stream có thể chứa nhiều từ hoặc thậm chí cả câu hoàn chỉnh — bạn không được đảm bảo sẽ nhận chính xác một từ cho mỗi sự kiện. Kích thước chunk phụ thuộc vào tốc độ Claude tạo ra từng phần văn bản.

> **EN:**
> In production applications, you'll typically forward these text chunks immediately to your client application through WebSockets or Server-Sent Events, allowing users to see responses appear in real-time while maintaining the complete conversation history on your server.

**VI:** Trong các ứng dụng production, bạn thường sẽ chuyển tiếp ngay các chunk văn bản này tới ứng dụng client thông qua WebSockets hoặc Server-Sent Events, cho phép người dùng thấy phản hồi xuất hiện theo thời gian thực trong khi vẫn duy trì toàn bộ lịch sử hội thoại trên máy chủ.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** I want to think back to the original chat interface example that we looked at earlier on inside this section. So remember, the thought process here is that we've got a chat window running inside of a web app or a mobile app. A user is going to enter a question. That's going to be submitted to our server. We're thinking of stuff that into a user message and send it off to Claude. Claude is then going to send us back an assistant message. We are going to extract the text from it and send it back down to our mobile app or web app. And hopefully, that content is going to appear on the screen. Now, this all sounds pretty straightforward and easy at this point in time, but there's one little issue here that we haven't really addressed just yet. You see, the time between sending that user message to Claude and then eventually getting an assistant message back can very easily take a lot more time than we expect. In some cases, it might take 10 seconds or all the way up to 30 seconds depending upon the size of the input user message and the output assistant message. Now during this entire time that the user is waiting for a response, we could just show a spinner on the screen. But that's not really a great user experience. Most users' expectations are that whenever they enter in some kind of initial

**VI [00:00]:** Tôi muốn bạn nhớ lại ví dụ về giao diện chat ban đầu mà chúng ta đã xem trước đó trong phần này. Hãy nhớ rằng, luồng xử lý ở đây là chúng ta có một cửa sổ chat chạy bên trong ứng dụng web hoặc ứng dụng di động. Người dùng sẽ nhập một câu hỏi, câu hỏi đó được gửi lên server của chúng ta. Chúng ta dự định đưa nội dung đó vào một user message rồi gửi tới Claude. Sau đó, Claude sẽ gửi trả về một assistant message. Chúng ta trích xuất văn bản từ đó, gửi ngược về ứng dụng di động hoặc ứng dụng web, và hy vọng nội dung đó sẽ xuất hiện trên màn hình. Đến đây thì mọi thứ nghe có vẻ khá đơn giản và dễ dàng, nhưng vẫn có một vấn đề nhỏ mà chúng ta chưa thực sự giải quyết. Bạn thấy đấy, khoảng thời gian từ lúc gửi user message tới Claude cho đến khi nhận lại được assistant message rất dễ mất nhiều thời gian hơn chúng ta mong đợi. Trong một số trường hợp, quá trình này có thể mất 10 giây hoặc thậm chí lên tới 30 giây, tùy thuộc vào kích thước của user message đầu vào và assistant message đầu ra. Trong suốt thời gian người dùng chờ phản hồi đó, chúng ta có thể chỉ hiển thị một vòng xoay chờ trên màn hình. Nhưng đó thực sự không phải là trải nghiệm người dùng tốt. Kỳ vọng của hầu hết người dùng là mỗi khi họ nhập một

> **EN [01:03]:** message, like what is quantum computing, they should almost immediately start to see some response up here on the screen. To get this better user experience, we are going to use a technique known as streaming. So let me tell you a little bit about how streaming works. Our server is still going to send an initial user message off to Claude, but then Claude is going to almost immediately send back an initial response to us. This initial response doesn't actually contain any text content. Instead, it is really just a sign to our server that Claude has received our initial request and that Claude is about to start to generate some amount of text. We are then going to start to receive a stream of events. We're going to go into a lot of detail around exactly what these events are, but right now, just understand that they contain pieces of the generated response that we want to send back and eventually display to our users. The number of events that we receive depends upon how much text we are generating. Each event is going to contain just a little bit of the overall message that is being generated. So maybe the first event just has the text, quantum, and then the second one says computing, and the third one is, and so on. Now each event doesn't just contain one

**VI [01:03]:** tin nhắn ban đầu nào đó, chẳng hạn như điện toán lượng tử là gì, họ sẽ thấy phản hồi bắt đầu xuất hiện gần như ngay lập tức trên màn hình. Để có được trải nghiệm người dùng tốt hơn này, chúng ta sẽ sử dụng một kỹ thuật gọi là streaming. Hãy để tôi giải thích một chút về cách streaming hoạt động. Server của chúng ta vẫn sẽ gửi user message ban đầu tới Claude, nhưng sau đó Claude sẽ gần như ngay lập tức gửi lại cho chúng ta một phản hồi ban đầu. Phản hồi ban đầu này thực chất không chứa bất kỳ nội dung văn bản nào. Thay vào đó, nó chỉ là một tín hiệu báo cho server của chúng ta biết rằng Claude đã nhận được yêu cầu ban đầu và sắp bắt đầu tạo văn bản. Tiếp theo, chúng ta sẽ bắt đầu nhận được một stream các event. Chúng ta sẽ đi sâu vào chi tiết xem các event này chính xác là gì, nhưng hiện tại bạn chỉ cần hiểu rằng chúng chứa từng phần của phản hồi được tạo ra mà chúng ta muốn gửi lại và cuối cùng là hiển thị cho người dùng. Số lượng event mà chúng ta nhận được phụ thuộc vào lượng văn bản đang được tạo. Mỗi event sẽ chỉ chứa một phần nhỏ trong toàn bộ message đang được tạo. Chẳng hạn, có thể event đầu tiên chỉ có chữ quantum, rồi event thứ hai là computing, event thứ ba là is, v.v. Tuy nhiên, mỗi event không chỉ chứa một

> **EN [02:06]:** word. It might contain many words, or even in entire sentence. It really just depends upon how much time it takes for Claude to generate each little bit of text. Now, as I mentioned, our server is going to receive these events and our server can optionally take the text out of each event and immediately send it back down to our web app or mobile app or whatever else where we can display that little chunk of text on the screen. We can then repeat this process for each additional event that we receive on our server. So the net effect is that a user is going to start to see some text, start to appear chunk by chunk in the chat interface. Let's now go back over to our notebook and we're going to write out a little bit of code to better understand how streaming works. All right, so back inside of my notebook, I still have these three helper functions put together. Now, we are going to ignore the chat function inside of this video, because when we start to use streaming, it doesn't work quite so well with the chat function as we have implemented it. So I'm going to instead, down here, make a list of messages, and then manually call the clientmessages.create function. So I'm going to make an empty list of messages. I'll add in a user message

**VI [02:06]:** từ. Nó có thể chứa nhiều từ, hoặc thậm chí cả một câu hoàn chỉnh. Điều này thực chất phụ thuộc vào thời gian Claude cần để tạo ra từng đoạn văn bản nhỏ đó. Như tôi đã đề cập, server của chúng ta sẽ nhận các event này và có thể tùy chọn lấy văn bản từ mỗi event rồi gửi ngay lập tức xuống ứng dụng web, ứng dụng di động hoặc bất kỳ nền tảng nào khác để hiển thị đoạn văn bản nhỏ đó lên màn hình. Sau đó, chúng ta có thể lặp lại quy trình này cho từng event tiếp theo nhận được trên server. Nhờ vậy, kết quả cuối cùng là người dùng sẽ thấy văn bản bắt đầu xuất hiện từng phần một trong giao diện chat. Bây giờ hãy quay lại notebook của chúng ta và viết một đoạn code nhỏ để hiểu rõ hơn cách streaming hoạt động. Được rồi, quay lại với notebook, tôi vẫn giữ nguyên ba hàm hỗ trợ đã tạo sẵn. Trong video này, chúng ta sẽ bỏ qua hàm chat, bởi vì khi bắt đầu dùng streaming, nó không hoạt động thực sự ổn với hàm chat theo cách chúng ta đã triển khai. Thay vào đó, ở phía dưới đây, tôi sẽ tạo một danh sách messages rồi gọi thủ công hàm client.messages.create. Vậy tôi sẽ tạo một danh sách messages rỗng, rồi thêm một user message

> **EN [03:10]:** to messages. And I'm going to ask Claude to write a one sentence description of a fake database. I'm then going to call client messages create. I will pass in the name of the model. Still need to provide a max tokens. Provide our list of messages. And then finally, we'll put in an additional keyword argument here of stream is true. And this is going to give us back not a final answer, but instead we're going to get a stream of different events. We can iterate through this thing because it is a normal iterator. So we can say for event in stream and then print out event.

**VI [03:10]:** vào messages. Và tôi sẽ yêu cầu Claude viết một câu mô tả về một cơ sở dữ liệu giả lập. Tiếp theo, tôi sẽ gọi client.messages.create. Tôi sẽ truyền vào tên model, vẫn cần cung cấp max_tokens, truyền danh sách messages của chúng ta, và cuối cùng thêm một tham số từ khóa ở đây là stream=True. Lệnh này sẽ không trả về cho chúng ta một câu trả lời cuối cùng, mà thay vào đó chúng ta sẽ nhận được một stream gồm các event khác nhau. Chúng ta có thể lặp qua đối tượng này vì nó là một iterator thông thường. Vì vậy ta có thể viết for event in stream rồi in event ra.

> **EN [03:51]:** Now, if I run this, we're going to very quickly see a stream of different events up here on screen. So each of these represents a different little chunk of data that is being sent back to us by Claude. You'll notice that we start off with a event named raw message store event. We then get a raw content block start, a raw content block delta. We get several of those as a matter of fact. And then, down towards the bottom, we eventually get a content block stop event, a message delt event, any message stop event. So these are all events that are being sent back to us inside of the context of a single request, all coming from Claude. Each of these different events has some meaning in the context of the overall response that we are getting back from Claude. However, there is one event type that we usually care about a little bit more than all the others, and that is the raw, content block Delta event. This event is what contains the actual text that is being generated by Claude and sent back to us chunk by chunk. In practice, we usually end up getting the same sequence of events over and over. So when we get a response back from Claude, we're almost

**VI [03:51]:** Bây giờ, nếu tôi chạy đoạn code này, chúng ta sẽ thấy rất nhanh một stream các event khác nhau trên màn hình. Mỗi event này đại diện cho một phần dữ liệu nhỏ khác nhau đang được Claude gửi trả về cho chúng ta. Bạn sẽ nhận thấy chúng ta bắt đầu với một event có tên là raw message start event. Sau đó ta nhận được raw content block start, rồi raw content block delta — thực tế là chúng ta nhận được khá nhiều event loại này. Và xuống phía dưới cùng, cuối cùng chúng ta nhận được một content block stop event, một message delta event và một message stop event. Tất cả những event này đều được gửi trả về cho chúng ta trong ngữ cảnh của một yêu cầu duy nhất, toàn bộ đều đến từ Claude. Mỗi loại event khác nhau này đều có một ý nghĩa nào đó trong ngữ cảnh tổng thể của phản hồi mà chúng ta nhận được từ Claude. Tuy nhiên, có một loại event mà chúng ta thường quan tâm hơn tất cả các loại còn lại một chút, đó là raw content block delta event. Event này chính là thứ chứa nội dung văn bản thực tế đang được Claude tạo ra và gửi trả về cho chúng ta từng phần một. Trên thực tế, chúng ta thường nhận được cùng một chuỗi thứ tự các event lặp đi lặp lại. Vì vậy khi nhận phản hồi từ Claude, chúng ta gần như

> **EN [04:54]:** always going to start off with getting a message start, then a content block start, and then we are going to get a sequence of content block deltas. And again, those are what contain the actual text. So we usually want to collect all those different events and extract the text from them and send that text back down to our web app or mobile app or whatever else we are using. Now, back inside of our notebook, inside this for loop right here, we could add in a check to take a look and figure out what kind of event we are dealing with. And then if it is one of those raw content block delta events, we could reach into it and get the text we actually care about. But that would require a lot of extra code from us. Thankfully, the Anthropic SDK exposes a different way of creating a stream than what I'm showing to you right here. This alternative way of creating a stream, which I'm going to show you in just one moment, makes it a lot easier to just get the text out of the response. And again, the text is usually the part of the response that we really care about. So let me show you an alternative way of streaming a response. I'm going to go down to the next code cell. So down here, I'm going to again make a list of messages, add a user message with

**VI [04:54]:** luôn bắt đầu bằng việc nhận được một sự kiện message start, tiếp theo là content block start, và sau đó chúng ta sẽ nhận được một chuỗi các sự kiện content block delta. Một lần nữa, đây chính là những sự kiện chứa nội dung văn bản thực tế. Vì vậy, chúng ta thường muốn thu thập tất cả các sự kiện đó, trích xuất văn bản từ chúng rồi gửi phần văn bản này về ứng dụng web, ứng dụng di động hoặc bất kỳ nền tảng nào khác đang sử dụng. Bây giờ, quay lại với notebook, ngay bên trong vòng lặp for này, chúng ta có thể thêm một bước kiểm tra để xem xét và xác định loại sự kiện đang xử lý. Nếu đó là một sự kiện raw content block delta, chúng ta có thể truy cập vào bên trong nó để lấy phần văn bản mà mình thực sự quan tâm. Tuy nhiên, cách này đòi hỏi chúng ta phải viết khá nhiều code thừa. Rất may là Anthropic SDK cung cấp một cách khác để tạo stream so với cách tôi vừa chỉ cho bạn. Cách thay thế này — mà tôi sẽ trình bày ngay sau đây — giúp việc chỉ lấy phần văn bản ra khỏi phản hồi trở nên dễ dàng hơn nhiều. Và một lần nữa, phần văn bản thường chính là thứ chúng ta thực sự quan tâm trong phản hồi. Hãy để tôi chỉ cho bạn cách thay thế để stream phản hồi này. Tôi sẽ chuyển xuống ô code tiếp theo. Ở đây, tôi sẽ tiếp tục tạo một danh sách `messages`, thêm vào một tin nhắn của người dùng với nội dung

> **EN [05:59]:** a write a one sentence description of a fake database. And then we're going to call a slightly different function and wrap it inside of a with block. So say with client messages dot stream. And inside of here, we will again put in our model, our max tokens, and our messages. But we do not need to add in the stream to true argument. We'll then say as stream, colon, all then indent, and inside of here, it will say for textinstream.textstream, like so. So now text is gonna be just the text part of those different events. So just the text we actually care about, again, that's almost always the thing that we actually really care about when we are streaming our response from Claude. Now to show you how this actually works, I'm going to add in a print statement and log out that text. I'm going to add in a end true of empty string. And true of empty string, just make sure that these print statements are not going to add in a new line

**VI [05:59]:** viết một mô tả dài một câu về một cơ sở dữ liệu giả. Và sau đó chúng ta sẽ gọi một hàm hơi khác một chút và bọc nó bên trong một khối `with`. Ta viết `with client.messages.stream`. Bên trong đây, chúng ta vẫn đưa vào `model`, `max_tokens` và `messages`. Nhưng chúng ta không cần truyền thêm đối số `stream` bằng `True`. Sau đó ta viết `as stream:`, rồi thụt lề, và bên trong khối này sẽ là `for text in stream.text_stream`, như thế này. Vậy bây giờ `text` sẽ chỉ là phần văn bản từ những sự kiện khác nhau đó. Chỉ là phần văn bản chúng ta thực sự quan tâm, và một lần nữa, đó gần như luôn là thứ chúng ta thực sự cần khi streaming phản hồi từ Claude. Bây giờ để cho bạn thấy cách nó thực sự hoạt động, tôi sẽ thêm một câu lệnh `print` và xuất `text` đó ra. Tôi sẽ thêm `end` bằng chuỗi rỗng. Đặt `end` bằng chuỗi rỗng chỉ để đảm bảo những câu lệnh `print` này sẽ không tự động thêm dòng mới

> **EN [07:01]:** character to the end of the print statement. So we'll see each bit of text logged out next to each other. Now I'm going to run this and it's going to occur really quickly, but you'll see that now we are getting a response streamed back to us chunk by chunk. So let me do that again. So run again. I'll see chunk, chunk, chunk. There we go. You'll notice that each chunk contains multiple different words. So again, we're not guaranteed to just get back one single word inside of each event. We might get several. There is one last feature here that I want to show you. Now, as I've mentioned, we very often want to stream a response back to a mobile app or a web app so that a user can see each chunk of text appear on the screen as soon as possible. But something else we very often want to do after completing a stream is take the entire message and maybe store it inside of a database.

**VI [07:01]:** vào cuối mỗi lần in. Nhờ vậy, chúng ta sẽ thấy từng đoạn văn bản được in nối tiếp nhau. Bây giờ tôi sẽ chạy đoạn code này — nó sẽ diễn ra rất nhanh, nhưng bạn sẽ thấy phản hồi được stream trả về từng phần (chunk) một. Để tôi chạy lại lần nữa nhé. Chạy lại nào. Chúng ta sẽ thấy từng chunk, chunk, chunk hiện ra. Đấy, bạn thấy rồi chứ. Bạn sẽ nhận thấy mỗi chunk chứa nhiều từ khác nhau. Vì vậy, một lần nữa, không có gì đảm bảo mỗi sự kiện sẽ chỉ trả về một từ duy nhất; chúng ta có thể nhận được nhiều từ cùng lúc. Còn một tính năng cuối cùng nữa ở đây mà tôi muốn giới thiệu cho bạn. Như tôi đã đề cập, chúng ta rất thường xuyên muốn stream phản hồi về cho ứng dụng di động hoặc ứng dụng web để người dùng thấy từng phần văn bản xuất hiện trên màn hình sớm nhất có thể. Nhưng một việc khác chúng ta cũng rất hay làm sau khi hoàn tất stream là lấy toàn bộ tin nhắn hoàn chỉnh để lưu vào cơ sở dữ liệu chẳng hạn.

> **EN [07:46]:** So we have a record of the entire conversation that was had with a particular user. Let me show you how we can collect all these different events and present them all assembled together inside of one single final message. I'm going to replace this print statement right here with a pass, just so we don't have any printing there. And then after it, I'll do a stream.getfinalmessage. And now if I run this again, we are still streaming back a response and we could print it if we wanted to, but we're also going to take all the individual events we get back and assemble them together into one final message, which we could then store inside the database or do whatever else we need to do with it.

**VI [07:46]:** Nhờ đó, chúng ta sẽ có bản ghi lại toàn bộ cuộc hội thoại đã diễn ra với một người dùng cụ thể. Hãy để tôi chỉ cho bạn cách thu thập tất cả các sự kiện này và ghép chúng lại thành một tin nhắn cuối cùng hoàn chỉnh. Tôi sẽ thay câu lệnh `print` ngay tại đây bằng `pass` để không in gì ra nữa. Ngay sau đó, tôi sẽ gọi `stream.get_final_message()`. Bây giờ nếu tôi chạy lại, phản hồi vẫn đang được stream về và chúng ta hoàn toàn có thể in ra nếu muốn, nhưng đồng thời chúng ta cũng thu thập tất cả các sự kiện riêng lẻ nhận được và ghép chúng lại thành một tin nhắn hoàn chỉnh cuối cùng, rồi từ đó lưu vào cơ sở dữ liệu hoặc thực hiện bất kỳ thao tác nào khác cần thiết.
