# 6.7 — Multi-turn conversations with tools
**Tiêu đề (VI):** Hội thoại nhiều lượt với tools
- **Khóa học:** Building with the Claude API · **Chương 6:** Tool use with Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287750
- **Bản tiếng Anh nguyên gốc:** [`07-multi-turn-conversations-with-tools.en.md`](./07-multi-turn-conversations-with-tools.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building applications with multiple tools, you need to handle scenarios where Claude might need to call several tools in sequence to answer a single user question. For example, if a user asks "What day is 103 days from today?", Claude needs to first get the current date, then add 103 days to it.

**VI:** Khi xây dựng ứng dụng với nhiều tool, bạn cần xử lý các tình huống mà Claude có thể phải gọi liên tiếp nhiều tool để trả lời một câu hỏi của người dùng. Ví dụ, nếu người dùng hỏi "103 ngày nữa tính từ hôm nay là ngày nào?", trước tiên Claude cần lấy ngày hiện tại, sau đó cộng thêm 103 ngày vào đó.

> **EN:**
> This creates a multi-turn conversation pattern where Claude makes multiple tool requests before providing a final answer. Your application needs to handle this automatically.

**VI:** Điều này tạo ra mô hình hội thoại nhiều lượt (multi-turn conversation), trong đó Claude thực hiện nhiều yêu cầu gọi tool trước khi đưa ra câu trả lời cuối cùng. Ứng dụng của bạn cần xử lý quy trình này một cách tự động.

## The Multi-Turn Tool Pattern
## Mô hình gọi tool nhiều lượt

> **EN:**
> Here's what happens behind the scenes when Claude needs multiple tools:

**VI:** Dưới đây là những gì diễn ra ở phía sau khi Claude cần sử dụng nhiều tool:

> **EN:**
> - User asks: "What day is 103 days from today?"

**VI:** - Người dùng hỏi: "103 ngày nữa tính từ hôm nay là ngày nào?"

> **EN:**
> - Claude responds with a tool use block requesting `get_current_datetime`

**VI:** - Claude phản hồi bằng một tool use block yêu cầu gọi `get_current_datetime`

> **EN:**
> - Your server calls the function and returns the result

**VI:** - Server của bạn gọi hàm đó và trả về kết quả

> **EN:**
> - Claude realizes it needs more information and requests `add_duration_to_datetime`

**VI:** - Claude nhận thấy cần thêm thông tin và yêu cầu gọi `add_duration_to_datetime`

> **EN:**
> - Your server calls that function and returns the result

**VI:** - Server của bạn gọi hàm đó và trả về kết quả

> **EN:**
> - Claude now has enough information to provide the final answer

**VI:** - Lúc này Claude đã có đủ thông tin để đưa ra câu trả lời cuối cùng

## Building a Conversation Loop
## Xây dựng vòng lặp hội thoại

> **EN:**
> To handle this pattern, you need a conversation loop that continues until Claude stops requesting tools:

**VI:** Để xử lý mô hình này, bạn cần một vòng lặp hội thoại tiếp tục chạy cho đến khi Claude ngừng yêu cầu gọi tool:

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

## Refactoring Helper Functions
## Refactor các hàm trợ giúp

> **EN:**
> Before implementing the conversation loop, you need to update your helper functions to handle multiple message blocks properly.

**VI:** Trước khi triển khai vòng lặp hội thoại, bạn cần cập nhật các hàm trợ giúp để xử lý đúng nhiều message block.

### Updating Message Handlers
### Cập nhật các hàm xử lý message

> **EN:**
> Your `add_user_message` and `add_assistant_message` functions currently assume you're always working with plain text. Update them to handle full message objects:

**VI:** Các hàm `add_user_message` và `add_assistant_message` hiện tại của bạn đang mặc định rằng bạn luôn làm việc với văn bản thuần túy. Hãy cập nhật chúng để xử lý các đối tượng message đầy đủ:

```
from anthropic.types import Message

def add_user_message(messages, message):
user_message = {
"role": "user",
"content": message.content if isinstance(message, Message) else message
}
messages.append(user_message)
```

> **EN:**
> This allows you to pass in either a string, a list of blocks, or a complete message object.

**VI:** Điều này cho phép bạn truyền vào một chuỗi, một danh sách các block hoặc một đối tượng message hoàn chỉnh.

### Updating the Chat Function
### Cập nhật hàm Chat

> **EN:**
> Modify your chat function to accept a list of tools and return the full message instead of just text:

**VI:** Chỉnh sửa hàm chat của bạn để nhận vào một danh sách tool và trả về toàn bộ message thay vì chỉ trả về văn bản:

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

### Extracting Text from Messages
### Trích xuất văn bản từ Message

> **EN:**
> Since you're now returning full message objects, create a helper to extract text when needed:

**VI:** Vì giờ đây bạn trả về các đối tượng message đầy đủ, hãy tạo một hàm trợ giúp để trích xuất văn bản khi cần:

```
def text_from_message(message):
return "\n".join(
[block.text for block in message.content if block.type == "text"]
)
```

> **EN:**
> This function finds all text blocks in a message and joins them together, which is useful when you need to display the final response to users.

**VI:** Hàm này tìm tất cả các text block trong một message và nối chúng lại với nhau, rất hữu ích khi bạn cần hiển thị phản hồi cuối cùng cho người dùng.

## Key Improvements
## Các cải tiến chính

> **EN:**
> These refactoring steps prepare your code for robust tool handling:

**VI:** Những bước refactor này giúp mã nguồn của bạn sẵn sàng xử lý tool một cách ổn định:

> **EN:**
> - Flexible message handling - Your helper functions can now work with different message formats

**VI:** - Xử lý message linh hoạt - Các hàm trợ giúp của bạn giờ đây có thể làm việc với nhiều định dạng message khác nhau

> **EN:**
> - Tool support in chat - The chat function can receive and pass through tool schemas

**VI:** - Hỗ trợ tool trong hàm chat - Hàm chat có thể nhận và truyền tiếp các tool schema

> **EN:**
> - Full message returns - You get complete message objects instead of just text, preserving all blocks

**VI:** - Trả về message đầy đủ - Bạn nhận được các đối tượng message hoàn chỉnh thay vì chỉ văn bản, giúp giữ nguyên toàn bộ các block

> **EN:**
> - Text extraction utility - Easy way to get readable text from complex messages

**VI:** - Tiện ích trích xuất văn bản - Cách đơn giản để lấy phần văn bản dễ đọc từ các message phức tạp

> **EN:**
> With these foundations in place, you're ready to implement the conversation loop that handles multiple tool calls automatically, creating a seamless experience where Claude can use as many tools as needed to answer user questions.

**VI:** Khi đã có những nền tảng này, bạn đã sẵn sàng triển khai vòng lặp hội thoại tự động xử lý nhiều tool call, tạo ra trải nghiệm liền mạch để Claude có thể sử dụng bao nhiêu tool tùy ý nhằm trả lời câu hỏi của người dùng.

#### Downloads
#### Tải xuống

> **EN:**
> - [001_tools_007.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287750) *(tải từ trang bài học)*

**VI:** - [001_tools_007.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287750) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** We've now gone through an example of wiring up one single tool to Claude. But as a reminder, the goal of this project is to wire up multiple different tools to Claude. So we want to have three different tools in total. I want to think about what's going to happen inside of our code when we wire up three different tools to Claude. So let's go through a quick example. Let's imagine that we submit a user message to Claude asking it what day is 103 days from today. Now to answer this, Claude needs to use two separate tools. First, it needs to use Get Current Date Time to find out what the current date is, and then it needs to use Add duration to date time to add 103 days to that. So here's what's gonna go on behind the scenes. Initially, Claude is going to immediately respond back to us with a tool use block asking us to call Get Current Date Time. We will call that function, and then respond back to Claude, telling it what the current date is. After that, Claude is going to realize that it doesn't quite have enough information to answer the user's original question. It now needs to take the current date and add 103 days to it.

**VI [00:00]:** Chúng ta vừa đi qua một ví dụ về việc kết nối một tool đơn lẻ với Claude. Nhưng xin nhắc lại, mục tiêu của dự án này là kết nối nhiều tool khác nhau với Claude. Cụ thể, chúng ta muốn có tổng cộng ba tool khác nhau. Tôi muốn cùng xem xét điều gì sẽ xảy ra bên trong mã nguồn khi chúng ta kết nối ba tool khác nhau với Claude. Hãy cùng đi qua một ví dụ nhanh nhé. Giả sử chúng ta gửi một user message cho Claude hỏi xem 103 ngày nữa tính từ hôm nay là ngày nào. Để trả lời câu hỏi này, Claude cần sử dụng hai tool riêng biệt. Trước tiên, nó cần dùng Get Current Date Time để biết ngày hiện tại là ngày nào, sau đó cần dùng Add duration to date time để cộng thêm 103 ngày vào đó. Vậy đây là những gì sẽ diễn ra ở phía sau. Ban đầu, Claude sẽ phản hồi ngay lại cho chúng ta bằng một tool use block yêu cầu gọi Get Current Date Time. Chúng ta sẽ gọi hàm đó, rồi phản hồi lại cho Claude biết ngày hiện tại. Sau đó, Claude sẽ nhận ra mình vẫn chưa có đủ thông tin để trả lời câu hỏi ban đầu của người dùng. Lúc này, nó cần lấy ngày hiện tại và cộng thêm 103 ngày vào đó.

> **EN [00:56]:** So Claude is then going to respond to us with another separate tool use block asking us to call add duration to date time. We will call it, and then pass the response back onto Claude. And now Claude has enough information to respond to our actual query. Now here's why I'm showing you this example in particular. If we are getting our input for our original user message from an actual user, like an actual person, we can't always predict exactly what they are going to be asking of Claude. So a user might ask some wild query that's going to require multiple different tool calls in order to actually answer. So when we add tool calling into our application, we really need to allow for this kind of situation. Whenever we submit some query to Claude, we need to assume that Claude might want to use multiple tools in a row. And whenever Claude responds to us, we need to take a look at the response and see if Claude is asking to use a tool. If it isn't, then we know that we have a final response that we can finally deliver back to our user. Here's a pseudo code example of how we might implement this. We could make a function called something like Run Conversation that would take in an initial list of messages. Then inside of a while

**VI [00:56]:** Vì vậy, Claude sẽ tiếp tục phản hồi lại cho chúng ta bằng một tool use block riêng biệt khác, yêu cầu gọi add duration to date time. Chúng ta sẽ gọi hàm đó rồi truyền kết quả trở lại cho Claude. Và lúc này Claude đã có đủ thông tin để trả lời truy vấn thực sự của chúng ta. Đây là lý do tôi đưa ra ví dụ cụ thể này cho bạn. Nếu chúng ta nhận đầu vào cho user message ban đầu từ một người dùng thực tế, tức là một con người thật, chúng ta không phải lúc nào cũng đoán trước được chính xác họ sẽ hỏi Claude điều gì. Một người dùng có thể đặt ra một câu hỏi phức tạp đòi hỏi nhiều tool call khác nhau để trả lời được. Vì thế, khi thêm tính năng gọi tool vào ứng dụng, chúng ta thực sự cần hỗ trợ tình huống kiểu này. Bất cứ khi nào gửi một truy vấn cho Claude, chúng ta cần mặc định rằng Claude có thể muốn dùng nhiều tool liên tiếp. Và mỗi khi Claude phản hồi, chúng ta cần xem xét phản hồi đó để kiểm tra xem Claude có đang yêu cầu sử dụng tool hay không. Nếu không, thì chúng ta biết mình đã có phản hồi cuối cùng để gửi lại cho người dùng. Dưới đây là một ví dụ mã giả (pseudo code) về cách chúng ta có thể triển khai điều này. Chúng ta có thể tạo một hàm đại loại tên là Run Conversation nhận vào một danh sách message ban đầu. Sau đó, bên trong một vòng lặp while

> **EN [01:59]:** loop, we'll reach out to Claude, get a response back. We'll then take a look at that response. And if Claude is not asking for a tool use, then we know that we have some response we're ready to send back to a user. Otherwise, if Claude does want to use a tool, we can run the tool, get the resulting tool, result blocks, add them into a user message, and then run Claude all over again, still inside of the while loop. In the remainder of this video, we are going to spend some time to refactor our notebook, to build up a function just like this. So we are going to build out a function like run conversation that's going to go through the exact same series of operations. In order to put this function together, however, we are going to have to do a little bit of work. We're going to have to do a little bit of a refactor on our add user message and add assistant message helpers and the chat function as well. I've put together a list of all the things that we're going to do inside of our notebook to get ready for defining this run conversation function. In step one, we are going to upgrade our add user message and add assistant message helper functions so that they can better deal with multiple message blocks.

**VI [01:59]:** chúng ta sẽ gọi tới Claude và nhận phản hồi về. Tiếp đó, chúng ta kiểm tra phản hồi đó. Nếu Claude không yêu cầu tool use, thì chúng ta biết đã có phản hồi sẵn sàng gửi lại cho người dùng. Ngược lại, nếu Claude muốn sử dụng một tool, chúng ta sẽ chạy tool đó, lấy các tool result block trả về, thêm chúng vào một user message, rồi gọi lại Claude một lần nữa, vẫn ở bên trong vòng lặp while. Trong phần còn lại của video này, chúng ta sẽ dành thời gian refactor lại notebook để xây dựng một hàm giống như vậy. Tức là chúng ta sẽ viết một hàm như run conversation thực hiện chính xác chuỗi thao tác đó. Tuy nhiên, để ghép được hàm này lại, chúng ta sẽ phải xử lý thêm một chút. Chúng ta cần refactor nhẹ các hàm trợ giúp add user message và add assistant message, cũng như hàm chat nữa. Tôi đã tổng hợp một danh sách tất cả những việc chúng ta sẽ làm trong notebook để chuẩn bị cho việc định nghĩa hàm run conversation này. Ở bước một, chúng ta sẽ nâng cấp hai hàm trợ giúp add user message và add assistant message để chúng xử lý tốt hơn với nhiều message block.

> **EN [03:01]:** Remember that whenever we start working with tools, we are going to get back responses from Claude that might have multiple different blocks inside them. And at present, our add user message and add assistant message helper functions are entirely set up, always assuming that we are always working with a plain text block and nothing else. So let's take care of that back inside of our notebook right away. Back over here, I'm still inside of the exact same notebook we have been working on. I just deleted a couple of the cells at the bottom that had some of the example tool calls, just so you can better see what I'm doing on the screen. All right, so I'm going to expand the helper function cell. I'm going to find add user message and add assistant message. So once again, right now we are assuming that we are always getting back some piece of text and we are assigning that directly to the content property. So now we want to allow for a little bit more flexibility here. So here's how we are going to do it.

**VI [03:01]:** Hãy nhớ rằng bất cứ khi nào bắt đầu làm việc với tools, chúng ta sẽ nhận được từ Claude các phản hồi có thể chứa nhiều block khác nhau bên trong. Và hiện tại, các hàm trợ giúp add user message và add assistant message của chúng ta được viết hoàn toàn theo giả định rằng chúng ta chỉ làm việc với một khối văn bản thuần túy chứ không có gì khác. Vậy hãy quay lại notebook để xử lý ngay phần đó. Quay lại đây, tôi vẫn đang ở trong chính notebook mà chúng ta đã làm việc từ đầu. Tôi vừa xóa một vài cell ở phía dưới có chứa các lời gọi tool mẫu, chỉ để bạn dễ quan sát những gì tôi đang làm trên màn hình hơn. Được rồi, tôi sẽ mở rộng cell chứa các hàm trợ giúp. Tôi sẽ tìm đến add user message và add assistant message. Nhắc lại một lần nữa, hiện tại chúng ta đang giả định rằng mình luôn nhận về một đoạn văn bản và gán trực tiếp nó vào thuộc tính content. Giờ đây chúng ta muốn cho phép sự linh hoạt hơn một chút ở đây. Và đây là cách chúng ta sẽ thực hiện.

> **EN [03:48]:** At the top of the cell, I'm going to add an import from Anthropic.types. I will import message. Then I'm going to rename the second argument right here. Instead of text, I'm going to call it message. I'm going to expand this dictionary like so. And I'm going to update text to be message.content if isinstance(message, Message) else message else message assistant message as well. So down here, I'm going to rename that to message. I will expand the dictionary. And then to save time, I will copy that statement right there to right there. All right, so now I'm going to rerun the cell and I'll show you what this refactor is going to do for us. So back down here. I'm going to add in a quick example call like so. So I'm just asking Claude to print out the current time in our minute second format. And I'm providing our get current daytime tool. I'm then going to print out the message or response

**VI [03:48]:** Ở đầu cell, tôi sẽ thêm một câu lệnh import từ Anthropic.types. Tôi sẽ import message. Sau đó, tôi sẽ đổi tên tham số thứ hai ngay tại đây. Thay vì text, tôi sẽ đặt tên nó là message. Tôi sẽ mở rộng dictionary này ra như thế này. Và tôi sẽ cập nhật text thành message.content if isinstance(message, Message) else message, và làm tương tự cho add assistant message nữa. Ở dưới này, tôi sẽ đổi tên tham số đó thành message. Tôi sẽ mở rộng dictionary ra. Rồi để tiết kiệm thời gian, tôi sẽ sao chép dòng lệnh ngay ở đó xuống ngay vị trí này. Được rồi, giờ tôi sẽ chạy lại cell này và cho bạn thấy việc refactor này mang lại gì cho chúng ta. Quay xuống dưới đây, tôi sẽ thêm một lệnh gọi ví dụ nhanh như thế này. Tôi chỉ yêu cầu Claude in ra thời gian hiện tại theo định dạng giờ, phút, giây. Và tôi truyền vào tool get current datetime của chúng ta. Sau đó tôi sẽ in ra message hoặc phản hồi

> **EN [04:52]:** we get back. So if I run this, we'll see that we get the usual message like so. And inside there is the content property that has both a text block and a tool use block. So now to very easily add this in to my message history as a assistant message, I would call Add Assistant Message with Messages, and then I can now put in that entire response, the entire message that I just got back. So I'll call that and then print out Messages on the next cell down. And there we go. I've got my entire message history being built up. Another way that I could run this is to put in response.content, like so. This will work just as well. So if I do that, and then printout messages, I still get the correct thing. And then, of course, if I want to, I could always put in a plain string here as well. And printout messages. And we'll see that yep, still building up that response history. So now we have a much more flexible helper function in add user message and add assistant message. We could put in a plain string or a list of blocks or an entire

**VI [04:52]:** mà chúng ta nhận lại. Vậy nếu tôi chạy đoạn này, ta sẽ thấy mình nhận được một message quen thuộc như thế này. Bên trong có thuộc tính content chứa cả một text block và một tool use block. Giờ để thêm nó vào lịch sử tin nhắn dưới dạng assistant message một cách thật dễ dàng, tôi sẽ gọi add assistant message với messages, rồi truyền toàn bộ response đó vào—toàn bộ message tôi vừa nhận lại. Tôi sẽ gọi hàm đó rồi in messages ra ở cell tiếp theo bên dưới. Và thế là xong. Toàn bộ lịch sử tin nhắn đã được xây dựng dần lên. Một cách khác để chạy là truyền response.content vào như thế này. Cách này cũng hoạt động tốt tương tự. Nếu tôi làm vậy rồi in messages ra, tôi vẫn nhận được kết quả đúng. Và tất nhiên, nếu muốn, tôi cũng luôn có thể truyền vào đây một chuỗi văn bản thuần túy, rồi in messages ra. Ta sẽ thấy đúng vậy, lịch sử phản hồi vẫn được tích lũy bình thường. Như vậy giờ đây chúng ta đã có hai hàm trợ giúp linh hoạt hơn nhiều là add user message và add assistant message. Bạn có thể truyền vào một chuỗi thuần túy, một danh sách các block, hoặc cả một

> **EN [05:55]:** message and it will deconstruct the thing for us. This is going to make dealing with a message that has some tool use blocks inside of it much easier down the line. Onto step two of our refactor. We are going to update the chat function to receive a list of tool schemas. And we'll take that list of schemas and pass it through to the client messages create function call. In addition, from the chat function, we are no longer going to return plain text out of the first block that comes inside of the assistant message. Instead, we will return the entire message that we got back from Claude. Once again, this is because we are now anticipating getting back responses from Claude that have multiple blocks inside them. And at present, our chat function is always assuming that we are only ever getting back one block, just a single text block and nothing else. So back over here, here's the chat function. I'm going to add in a tools.

**VI [05:55]:** message hoàn chỉnh và hàm sẽ tự bóc tách phần dữ liệu đó cho chúng ta. Điều này sẽ giúp việc xử lý những message có chứa các tool use block trở nên dễ dàng hơn nhiều về sau. Sang bước thứ hai của quá trình refactor. Chúng ta sẽ cập nhật hàm chat để nhận thêm một danh sách các tool schema. Sau đó lấy danh sách schema này và truyền thẳng vào lời gọi hàm client messages create. Ngoài ra, trong hàm chat, chúng ta sẽ không còn trả về văn bản thuần từ block đầu tiên bên trong assistant message nữa. Thay vào đó, ta sẽ trả về toàn bộ message nhận được từ Claude. Một lần nữa, lý do là vì giờ đây chúng ta dự kiến sẽ nhận lại từ Claude những phản hồi có nhiều block bên trong. Còn hiện tại, hàm chat của chúng ta luôn mặc định rằng ta chỉ nhận về duy nhất một block—chỉ một text block đơn lẻ chứ không có gì khác. Quay lại đây, đây là hàm chat. Tôi sẽ thêm vào một tham số tools.

> **EN [06:45]:** They'll be defaulted to be none. And then we are going to wire it up in the same way that we did system right here. So we'll say if there are any tools that were passed in, we will add that in as the tools parameter. Next up, I'm going to go down to the return statement. So right here. As I just mentioned a moment ago, our chat function is currently set up assuming that we're always going to get back a single block from Claude, and that the block is always going to be a text block. That's why we have this code right here. We are making a really big assumption that we're always getting back that one single block and it's always going to contain some text. Because we are now making use of tools, that is no longer the case. We might get back a message that has multiple blocks inside it, so multiple entries inside this content list. One of them might be a text block, but we don't necessarily have a guarantee. So rather than always making this assumption, I'm now going to return the entire message. This is going to be a little bit less convenient for us because now if we ever want to get access to the text, we're going to have to do a little bit more work, but it's definitely a lot safer because again, this really reflects reality.

**VI [06:45]:** Tham số này sẽ có giá trị mặc định là None. Sau đó chúng ta sẽ kết nối nó theo đúng cách đã làm với system ngay tại đây. Tức là nếu có bất kỳ tools nào được truyền vào, ta sẽ thêm nó vào làm tham số tools. Tiếp theo, tôi sẽ đi xuống câu lệnh return ngay bên dưới này. Như tôi vừa nhắc đến lúc nãy, hàm chat hiện tại đang được thiết lập dựa trên giả định rằng ta luôn nhận về một block duy nhất từ Claude, và block đó luôn là text block. Đó là lý do chúng ta có đoạn code ngay đây. Chúng ta đang đặt một giả định rất lớn rằng mình luôn nhận về đúng một block duy nhất và nó luôn chứa văn bản. Vì giờ đã sử dụng tools, điều đó không còn đúng nữa. Ta có thể nhận về một message chứa nhiều block bên trong, tức là nhiều phần tử trong danh sách content này. Một trong số đó có thể là text block, nhưng không có gì đảm bảo chắc chắn cả. Vì vậy, thay vì luôn đặt giả định như vậy, giờ tôi sẽ trả về toàn bộ message. Cách này sẽ hơi kém tiện lợi hơn một chút vì sau này mỗi khi muốn lấy phần văn bản, ta sẽ phải xử lý thêm đôi chút, nhưng chắc chắn an toàn hơn nhiều vì nó phản ánh đúng thực tế.

> **EN [07:45]:** Okay, that's that. So now on that same kind of note, we're going to now add in a little helper function. We're going to call it text from message. And the goal here is to take a look at a message, take a look at all the blocks, find all the text blocks, and just extract the text from those. So this is kind of replacing the functionality that we just removed. It's going to make it a lot easier to extract all the text out of a given message. So I'm going to add in that helper function right underneath chat. I'll call it text from message. It's going to receive a message. And inside of here, I'm going to return a new log new line that is going to join together a comprehension with block.text.for block in message.content if block.type is equal to text. So this is going to take a look at all the different blocks inside of a message. And if the block is a text block, then we're going to just extract the blocks text and then join all the block text together and return it. So again, just a helper function to make it a little bit easier

**VI [07:45]:** Rồi, vậy là xong phần đó. Tiếp theo, vẫn theo mạch này, chúng ta sẽ thêm một hàm trợ giúp nhỏ. Ta sẽ đặt tên nó là text from message. Mục tiêu ở đây là duyệt qua một message, kiểm tra tất cả các block, tìm toàn bộ text block và chỉ trích xuất phần văn bản từ chúng. Hàm này về cơ bản sẽ thay thế cho phần chức năng mà chúng ta vừa bỏ đi, giúp việc trích xuất toàn bộ văn bản từ một message trở nên dễ dàng hơn nhiều. Tôi sẽ thêm hàm trợ giúp đó ngay bên dưới chat. Tôi đặt tên là text from message, nhận vào một message. Bên trong hàm, tôi sẽ return một ký tự xuống dòng để join một biểu thức comprehension với block.text cho mỗi block trong message.content nếu block.type bằng text. Như vậy hàm sẽ xem xét tất cả các block khác nhau bên trong message, và nếu block là một text block thì chỉ việc trích xuất phần text của block đó, sau đó nối toàn bộ lại với nhau và trả về. Một lần nữa, đây chỉ là hàm trợ giúp để làm cho việc

> **EN [08:48]:** to get all the text out of a particular message. All right, so we've taken care of most of our refactor. So now the last step, which we're going to take care of in just a moment, is add in support for multiple tool calls inside of a single conversation. So essentially, we need to implement a function like this. We need to make a function that's going to take in the list of messages, and then continue calling Claude until we get back a sign that Claude doesn't want to call a tool anymore.

**VI [08:48]:** lấy toàn bộ văn bản ra khỏi một message cụ thể trở nên dễ dàng hơn. Được rồi, vậy là chúng ta đã hoàn tất phần lớn quá trình refactor. Giờ bước cuối cùng, mà ta sẽ xử lý ngay sau đây, là bổ sung hỗ trợ cho nhiều tool call trong cùng một cuộc hội thoại. Về cơ bản, chúng ta cần triển khai một hàm như thế này: hàm sẽ nhận vào danh sách các message, rồi tiếp tục gọi Claude cho đến khi nhận được dấu hiệu cho thấy Claude không còn muốn gọi tool nữa.
