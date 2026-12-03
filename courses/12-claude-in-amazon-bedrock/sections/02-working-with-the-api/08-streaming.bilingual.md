# 2.8 — Streaming
**Tiêu đề (VI):** Streaming
- **Khóa học:** Claude with Amazon Bedrock · **Chương 2:** Working with the API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276721
- **Bản tiếng Anh nguyên gốc:** [`08-streaming.en.md`](./08-streaming.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building chat interfaces with AI models, users expect to see responses appear immediately rather than waiting 10-30 seconds for a complete response. The `converse_stream` function solves this by streaming text as it's generated, creating a much better user experience.

**VI:** Khi xây dựng giao diện chat với các mô hình AI, người dùng thường kỳ vọng thấy phản hồi xuất hiện ngay lập tức thay vì phải chờ 10-30 giây để nhận toàn bộ câu trả lời. Hàm `converse_stream` giải quyết vấn đề này bằng cách stream văn bản ngay khi nó được tạo ra, mang lại trải nghiệm người dùng tốt hơn nhiều.

## How Streaming Works
## Cách streaming hoạt động

> **EN:**
> Instead of waiting for the entire response to be generated, streaming sends back pieces of text as soon as they're available. Here's how the flow changes:

**VI:** Thay vì chờ toàn bộ phản hồi được tạo xong, cơ chế streaming gửi trả từng phần văn bản ngay khi chúng sẵn sàng. Dưới đây là cách luồng xử lý thay đổi:

> **EN:**
> When you call `converse_stream`, you immediately get back an initial response that contains a `stream` object. This stream is a generator that yields events as the model generates text. Each event contains a small chunk of the overall response.

**VI:** Khi gọi `converse_stream`, bạn sẽ nhận lại ngay một phản hồi ban đầu chứa đối tượng `stream`. Stream này là một generator trả về (yield) các event khi mô hình tạo văn bản. Mỗi event chứa một phần nhỏ (chunk) của toàn bộ phản hồi.

## Basic Implementation
## Triển khai cơ bản

> **EN:**
> Here's how to use `converse_stream` in your code:

**VI:** Dưới đây là cách sử dụng `converse_stream` trong code của bạn:

```
messages = []
add_user_message(messages, "Write a 1 sentence description of a fake database")
response = client.converse_stream(messages=messages, modelId=model_id)

for event in response["stream"]:
    print(event)
```

> **EN:**
> This will print out all the different events as they arrive. You'll see the response come in chunks rather than all at once.

**VI:** Đoạn code này sẽ in ra tất cả các event khác nhau ngay khi chúng được gửi về. Bạn sẽ thấy phản hồi xuất hiện theo từng phần nhỏ thay vì hiện ra cùng một lúc.

## Understanding Stream Events
## Tìm hiểu về các Stream Event

> **EN:**
> The stream yields several types of events, each serving a different purpose:

**VI:** Stream này trả về một số loại event khác nhau, mỗi loại phục vụ một mục đích riêng:

> **EN:**
> For basic text generation, you only need to care about `contentBlockDelta` events. These contain the actual generated text chunks that you want to display to users.

**VI:** Đối với tác vụ tạo văn bản cơ bản, bạn chỉ cần quan tâm đến các event `contentBlockDelta`. Chúng chứa các phần văn bản thực sự được tạo ra mà bạn muốn hiển thị cho người dùng.

> **EN:**
> The events always arrive in a predictable order: `messageStart`, multiple `contentBlockDelta` events containing your text, then `contentBlockStop`, `messageStop`, and finally `metadata`.

**VI:** Các event luôn được gửi về theo một thứ tự cố định: `messageStart`, nhiều event `contentBlockDelta` chứa văn bản của bạn, tiếp theo là `contentBlockStop`, `messageStop`, và cuối cùng là `metadata`.

## Extracting the Text
## Trích xuất văn bản

> **EN:**
> To get just the generated text from each chunk, filter for `contentBlockDelta` events and extract the text:

**VI:** Để chỉ lấy phần văn bản được tạo từ mỗi chunk, hãy lọc các event `contentBlockDelta` và trích xuất văn bản:

```
text = ""
for event in response["stream"]:
    if "contentBlockDelta" in event:
        chunk = event["contentBlockDelta"]["delta"]["text"]
        print(chunk, end="")
        text += chunk

print("\n\nTotal Message:\n" + text)
```

> **EN:**
> The `end=""` parameter removes the automatic newline that Python's print function adds, making the streaming text appear more naturally.

**VI:** Tham số `end=""` loại bỏ ký tự xuống dòng tự động mà hàm print của Python thêm vào, giúp văn bản đang stream hiển thị tự nhiên hơn.

## Practical Applications
## Ứng dụng thực tế

> **EN:**
> In a real application, instead of printing each chunk, you'd typically:

**VI:** Trong một ứng dụng thực tế, thay vì in ra từng chunk, bạn thường sẽ:

> **EN:**
> - Send each chunk to your frontend via WebSockets or Server-Sent Events

**VI:** - Gửi từng chunk tới frontend qua WebSockets hoặc Server-Sent Events

> **EN:**
> - Update the UI to display the growing response in real-time

**VI:** - Cập nhật UI để hiển thị phản hồi đang được nối dài theo thời gian thực

> **EN:**
> - Store the complete message once streaming finishes

**VI:** - Lưu trữ tin nhắn hoàn chỉnh sau khi quá trình streaming kết thúc

> **EN:**
> - Handle any errors that might occur during streaming

**VI:** - Xử lý mọi lỗi có thể xảy ra trong quá trình streaming

> **EN:**
> This streaming approach transforms the user experience from "submit and wait" to "submit and watch the response appear," making your AI-powered applications feel much more responsive and engaging.

**VI:** Cách tiếp cận streaming này chuyển đổi trải nghiệm người dùng từ "gửi và chờ" sang "gửi và xem phản hồi xuất hiện", giúp các ứng dụng tích hợp AI của bạn phản hồi nhanh nhạy và cuốn hút hơn nhiều.

#### Downloads
#### Tải xuống

> **EN:**
> - [003_Streaming_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276721) *(tải từ trang bài học)*

**VI:** - [003_Streaming_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276721) *(tải từ trang bài học)*

> **EN:**
> - [003_Streaming.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276721) *(tải từ trang bài học)*

**VI:** - [003_Streaming.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276721) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** I want to think back to our original chat interface example just one more time. So remember, we've got a chat interface running on a website or maybe a mobile app. A user is gonna submit a question, or they're then going to take that text in our server, put it inside of a user message, send it off to bedrock, that's gonna give us back an assistant message, we'll extract some text from that, and then potentially send it down to the browser where the actual generated text can be displayed to the user. Now, this would all work, but there's one big downside to it. And that is that the time between sending that initial request with the user message and get a response can sometimes take a really long time, depending upon the length of the response that is being generated.

**VI [00:00]:** Hãy cùng nhìn lại ví dụ giao diện chat ban đầu của chúng ta một lần nữa. Hãy nhớ rằng chúng ta có một giao diện chat chạy trên trang web hoặc ứng dụng di động. Người dùng sẽ gửi một câu hỏi, sau đó server của chúng ta nhận đoạn văn bản đó, đưa vào một user message, gửi lên Bedrock, rồi nhận lại một assistant message, trích xuất văn bản từ đó và gửi xuống trình duyệt để hiển thị nội dung được tạo cho người dùng. Cách này hoạt động bình thường, nhưng có một nhược điểm lớn: khoảng thời gian từ lúc gửi request ban đầu kèm user message đến khi nhận được phản hồi đôi khi có thể mất rất lâu, tùy thuộc vào độ dài của câu trả lời đang được tạo.

> **EN [00:41]:** So it can take anywhere from maybe three seconds, but it could also take maybe 30 seconds. Most users' expectations are that whenever they enter in some kind of initial message, like how do I host a Postgres database, they want to immediately start seeing some content being generated on screen right away. But they don't want to wait 30 seconds. So to implement this kind of immediate feedback, we can use a function that's kind of like converse, it just works a little bit differently. And that is the converse stream function. Converse stream allows us to stream back a response. It streams back some generated text as it is being produced by our model. Let me show you a couple diagrams to make sure it's really clear how this thing works.

**VI [00:41]:** Thời gian đó có thể chỉ khoảng 3 giây, nhưng cũng có thể lên tới 30 giây. Phần lớn người dùng kỳ vọng rằng bất cứ khi nào họ nhập một tin nhắn mở đầu, chẳng hạn như làm thế nào để host một cơ sở dữ liệu Postgres, họ sẽ thấy nội dung bắt đầu xuất hiện trên màn hình ngay lập tức chứ không muốn chờ đợi 30 giây. Để triển khai kiểu phản hồi tức thì này, chúng ta có thể dùng một hàm tương tự như `converse`, chỉ khác một chút về cách hoạt động — đó là hàm `converse_stream`. `converse_stream` cho phép chúng ta stream phản hồi về, tức là trả về từng phần văn bản ngay trong lúc mô hình đang tạo ra chúng. Hãy để tôi minh họa qua vài sơ đồ để bạn nắm thật rõ cách thức hoạt động của nó.

> **EN [01:22]:** So once again, we're gonna have a user submitting an initial question to our server. We're then going to send a request off to bedrock, this time using the converse stream function. Then the response we get back is gonna be a little bit different in nature. Right away, we're going to immediately get back an initial response. There's not gonna be any generated text inside this initial response. It's really just gonna be a message from bedrock that says, "Hey, we received your request, "we are now generating some text." We're then going to start to receive a stream of events. We're gonna go into more detail around exactly what these events are. But for right now, just understand that they contain pieces of the generated response that we want to send back eventually to our user.

**VI [01:22]:** Một lần nữa, chúng ta có người dùng gửi câu hỏi mở đầu tới server. Sau đó chúng ta gửi một request lên Bedrock, nhưng lần này sử dụng hàm `converse_stream`. Phản hồi nhận về lúc này sẽ có bản chất hơi khác một chút. Ngay lập tức, bạn sẽ nhận được một phản hồi ban đầu. Bên trong phản hồi ban đầu này chưa hề có văn bản được tạo nào cả. Nó chỉ đơn giản là một thông báo từ Bedrock rằng: "Chúng tôi đã nhận được request của bạn và đang tạo văn bản." Tiếp theo, chúng ta sẽ bắt đầu nhận được một luồng các event. Chúng ta sẽ đi sâu hơn vào chi tiết các event này là gì, nhưng hiện tại bạn chỉ cần hiểu rằng chúng chứa từng phần của phản hồi được tạo mà cuối cùng chúng ta muốn gửi trả về cho người dùng.

> **EN [02:03]:** We're going to get a number of different events. The number that we get depends upon how much text we are generating. Each event is gonna contain just a little bit of the overall message that is being generated. So maybe this first event has the text, "You can," and then the next one, "Host A," and then the next one, "Postgres." In theory, we would probably have some additional events after that to really flush the message out. As we receive each event, we would take this generated text, send it down to the browser, and then hopefully our browser or mobile app would display that part of the generated message on the screen. And then we would repeat this process for each additional event.

**VI [02:03]:** Chúng ta sẽ nhận được nhiều event khác nhau. Số lượng event nhận được phụ thuộc vào lượng văn bản đang được tạo. Mỗi event chỉ chứa một phần nhỏ của toàn bộ tin nhắn đang được sinh ra. Ví dụ, event đầu tiên có thể chứa đoạn văn bản "You can", event tiếp theo là "host a", rồi đến "Postgres". Về lý thuyết, sẽ còn thêm các event khác sau đó để hoàn thiện đầy đủ nội dung câu trả lời. Khi nhận được từng event, chúng ta lấy phần văn bản được tạo này, gửi xuống trình duyệt, và trình duyệt hoặc ứng dụng di động sẽ hiển thị phần tin nhắn đó lên màn hình. Rồi chúng ta lặp lại quy trình này cho từng event tiếp theo.

> **EN [02:42]:** So we'd take the text, send it down to the browser, and show that on the screen. And eventually, we would stream in each chunk, and so the user can start to read the response right away as soon as possible. Now, I wanna spend a lot of time discussing the exact nature of these events, because that's really the kind of challenging part of understanding how a converse stream works. But first, let's write out a little bit of code just to get our hands on Converse Stream and really understand it. So back inside of a notebook, I've once again got an initial set of messages right here that starts off empty. I've added in one message that just says, write a one sentence description of a fake database.

**VI [02:42]:** Như vậy, chúng ta lấy văn bản, gửi xuống trình duyệt và hiển thị lên màn hình. Dần dần, từng chunk sẽ được stream về để người dùng có thể bắt đầu đọc câu trả lời ngay lập tức, sớm nhất có thể. Bây giờ, tôi muốn dành nhiều thời gian để thảo luận về bản chất chính xác của các event này, vì đây thực sự là phần hơi phức tạp khi tìm hiểu cách `converse_stream` hoạt động. Nhưng trước hết, hãy viết một chút code để tự tay thử nghiệm `converse_stream` và hiểu rõ nó. Quay lại trong notebook, tôi lại có một danh sách messages ban đầu khởi tạo rỗng ở đây. Tôi đã thêm vào một tin nhắn với nội dung chỉ là: viết một câu mô tả về một cơ sở dữ liệu giả lập.

> **EN [03:22]:** Now I'm going to get a response by calling clientConverseStream. I'm gonna pass in my list of messages. And of course, I still need to pass in my model ID. And remember, our model ID keyword is actually model capital ID, but our model ID that we specified earlier is model_id. I'm then going to print out just the response for right now. And when I run this cell, you'll notice that it only takes about a second for me to get the initial response back. So again, this is the initial response we saw in the diagram. It's this thing or right here. Inside of this initial response, there's not actually any generated text. Instead, we get this new key added inside of it of stream.

**VI [03:22]:** Bây giờ tôi sẽ lấy phản hồi bằng cách gọi `client.converse_stream`. Tôi truyền vào danh sách các tin nhắn của mình, và tất nhiên vẫn cần truyền vào model ID. Hãy nhớ rằng tham số từ khóa cho model ID thực chất là `modelId` (với chữ Id viết hoa), còn biến model ID mà chúng ta đã khai báo trước đó là `model_id`. Hiện tại tôi sẽ chỉ in ra biến `response` thôi. Khi chạy cell này, bạn sẽ thấy chỉ mất khoảng một giây để nhận lại phản hồi ban đầu. Một lần nữa, đây chính là phản hồi ban đầu mà chúng ta đã thấy trong sơ đồ — chính là đối tượng này đây. Bên trong phản hồi ban đầu này thực chất chưa có bất kỳ văn bản được tạo nào. Thay vào đó, chúng ta có một key mới được thêm vào bên trong là `stream`.

> **EN [04:03]:** Stream is an event stream object. Essentially, it's a generator that we can iterate over. And each value that gets emitted or yielded by that generator is going to be one of these different event objects. So let's update our code here a little bit. I'm gonna change it to for event in response. And remember that thing is specifically at the stream key inside the response object. I'm then going to print out that event. I'll then run this again. Let's see what we end up getting. So now we start to get a stream of different events being printed out. And even though it's a little bit hard to see, you might notice that when you run the cell, you first see the first print or two, like the first event print.

**VI [04:03]:** `stream` là một đối tượng event stream. Về bản chất, nó là một generator mà chúng ta có thể duyệt qua. Mỗi giá trị được generator này phát ra (yield) sẽ là một trong các đối tượng event khác nhau. Hãy cập nhật lại code một chút nhé. Tôi sẽ đổi thành `for event in response` — và nhớ rằng đối tượng đó nằm cụ thể tại key `stream` bên trong đối tượng `response`. Sau đó tôi sẽ in ra `event` đó và chạy lại cell này xem chúng ta nhận được gì. Lúc này, một luồng các event khác nhau bắt đầu được in ra. Dù hơi khó quan sát một chút, bạn có thể nhận thấy khi chạy cell, ban đầu bạn sẽ thấy một hoặc hai dòng đầu tiên được in ra trước, chẳng hạn như event đầu tiên.

> **EN [04:48]:** And then you start to see the other start to trickle in with a little delay in between each one. So let me show you a diagram that's gonna help you understand what these event things are all about. So again, whenever we make our request off to bedrock, we're gonna get back a series of these different events. There are several different kinds of events that are going to be yielded by that generator. And we can see these all being printed out when we run that cell. So we might see an event of type message start. We then might see an event of type content block start and then content block delta and so on. If I go back over to Jupiter, I'll see those right here. So here's message start. I've then got some content block deltas.

**VI [04:48]:** Và rồi bạn bắt đầu thấy các event tiếp theo lần lượt xuất hiện với một khoảng trễ nhỏ giữa mỗi lần. Hãy để tôi cho bạn xem một sơ đồ giúp bạn hiểu rõ tất cả những event này là gì. Một lần nữa, bất cứ khi nào chúng ta gửi request lên Bedrock, chúng ta sẽ nhận lại một chuỗi các event khác nhau này. Có nhiều loại event khác nhau được generator đó trả về, và chúng ta đều thấy chúng được in ra khi chạy cell vừa rồi. Chúng ta có thể thấy một event thuộc loại `messageStart`, tiếp theo là loại `contentBlockStart`, rồi `contentBlockDelta`, v.v. Nếu quay lại Jupyter, tôi sẽ thấy chúng ngay tại đây: đây là `messageStart`, và tiếp theo là một số `contentBlockDelta`.

> **EN [05:25]:** And if I scroll down, I eventually get a message stop and a metadata event. Now, each of these different events has a different meaning in the context of our response. For right now, the only event that we're really gonna be focused on is the content block delta. Each content block delta event contains a little piece of text that was generated by our model. And this is the actual text that we eventually want to probably show to a user or make use of in some way. So if I again, look at my log right here, I'll see that each of these content block deltas have nested inside them a delta and then a text. And then that is the actual text I care about.

**VI [05:25]:** Và nếu cuộn xuống dưới, cuối cùng tôi sẽ nhận được một sự kiện message stop và một sự kiện metadata. Mỗi sự kiện khác nhau này đều mang một ý nghĩa riêng trong ngữ cảnh phản hồi của chúng ta. Hiện tại, sự kiện duy nhất mà chúng ta thực sự cần tập trung là content block delta. Mỗi sự kiện content block delta chứa một mẩu văn bản nhỏ do mô hình tạo ra. Đây chính là phần văn bản thực tế mà cuối cùng chúng ta sẽ muốn hiển thị cho người dùng hoặc sử dụng theo một cách nào đó. Vì vậy, nếu nhìn lại phần log ngay đây, tôi sẽ thấy bên trong mỗi content block delta có lồng một trường delta rồi đến trường text. Và đó chính là đoạn văn bản thực tế mà tôi quan tâm.

> **EN [06:03]:** So for me, I would end up with a generated message here of the Xenonlin Q7 database is a revolutionary yet entirely blah, blah, you see, so on and so on. You are always gonna see these different events listed out in the same order. So we're always gonna end up seeing a message start event first. We'll then see some number of content block delta events, then a content block stop, message stop and metadata. Now, as we start to take a look at some more advanced features of our model, we might eventually see multiple content block start and stops. But for right now, when we're only generating text, we're only going to get back a single set of content block deltas and a single content block stop.

**VI [06:03]:** Như vậy, cuối cùng tôi sẽ nhận được thông điệp được tạo ra ở đây là "the Xenonlin Q7 database is a revolutionary yet entirely...", vân vân, như bạn thấy đấy. Bạn sẽ luôn thấy các sự kiện khác nhau này được liệt kê theo đúng một thứ tự như nhau. Đầu tiên, chúng ta sẽ luôn thấy sự kiện message start. Sau đó là một loạt các sự kiện content block delta, tiếp theo là content block stop, message stop và metadata. Khi chúng ta bắt đầu tìm hiểu những tính năng nâng cao hơn của mô hình, đôi lúc bạn có thể thấy nhiều cặp content block start và stop. Nhưng hiện tại, khi chỉ tạo văn bản thuần túy, chúng ta chỉ nhận về một chuỗi các content block delta và một content block stop duy nhất.

> **EN [06:43]:** We're not even going to actually see a content block start, even though that is an event. So that is an event, but we're not actually gonna see it if we're only generating text. It's only gonna be relevant once we start to go into tool use, which we're gonna cover a little bit later on. So again, for right now, the only event that we really care about when we only care about text is content block delta. So with that in mind, let's update our for loop back inside of our code. I want to collect all the different content block delta events. Whenever we get one of these, I want to try to print out the text inside of that event. So here's how we would do it. I'm going to update the contents of the for loop and I'll say if content block delta in event.

**VI [06:43]:** Thậm chí chúng ta còn không thực sự thấy sự kiện content block start, dù đúng là có sự kiện này. Nó có tồn tại, nhưng nếu chỉ tạo văn bản thì chúng ta sẽ không thấy nó xuất hiện. Sự kiện đó chỉ liên quan khi chúng ta bắt đầu chuyển sang phần tool use, nội dung mà chúng ta sẽ đề cập sau một chút. Vì vậy, nhắc lại là hiện tại, khi chỉ quan tâm đến văn bản, sự kiện duy nhất mà chúng ta thực sự chú ý là content block delta. Với điều đó trong đầu, hãy quay lại code và cập nhật vòng lặp for của chúng ta. Tôi muốn thu thập tất cả các sự kiện content block delta khác nhau. Mỗi khi nhận được một sự kiện như vậy, tôi sẽ thử in ra đoạn văn bản nằm bên trong nó. Đây là cách chúng ta sẽ làm: tôi sẽ cập nhật nội dung của vòng lặp for và viết là if content block delta in event.

> **EN [07:24]:** So I'm just checking for the presence of that string inside of this event dictionary. Then I want to get the chunk text, which I'll call chunk and that's going to be event at content block delta, delta text. And then I'll print out just that chunk. Whenever we print out a chunk using the print function of Python, it's gonna automatically append a new line to the end of the print statement. So it ends up being a little bit challenging to read like this. So I might recommend adding in the end keyword

**VI [07:24]:** Tức là tôi chỉ đang kiểm tra xem chuỗi đó có xuất hiện trong dictionary event này hay không. Tiếp theo, tôi muốn lấy đoạn văn bản của chunk — tôi sẽ đặt tên biến là chunk — bằng cách truy cập vào event tại content block delta, rồi delta, rồi text. Sau đó, tôi sẽ chỉ in ra đúng phần chunk đó. Tuy nhiên, mỗi lần chúng ta in một chunk bằng hàm print của Python, nó sẽ tự động thêm một ký tự xuống dòng vào cuối câu lệnh print. Thành ra kết quả hiển thị như vậy sẽ hơi khó đọc một chút. Vì thế, tôi khuyên bạn nên thêm từ khóa end.
