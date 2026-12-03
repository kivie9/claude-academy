# 6.5 — Handling message blocks
**Tiêu đề (VI):** Xử lý message block
- **Khóa học:** Building with the Claude API · **Chương 6:** Tool use with Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287757
- **Bản tiếng Anh nguyên gốc:** [`05-handling-message-blocks.en.md`](./05-handling-message-blocks.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> 00:00

**VI:** 00:00

> **EN:**
> 05:44

**VI:** 05:44

> **EN:**
> When working with Claude's tool functionality, you'll encounter a new type of response structure that's different from the simple text responses you've seen before. Instead of just getting back a single text block, Claude can now return multi-block messages that contain both text and tool usage information.

**VI:** Khi làm việc với tính năng tool của Claude, bạn sẽ gặp một dạng cấu trúc phản hồi mới, khác với các phản hồi văn bản đơn giản trước đây. Thay vì chỉ trả về một text block duy nhất, giờ đây Claude có thể trả về các multi-block message (tin nhắn nhiều block) chứa cả văn bản lẫn thông tin sử dụng tool.

## Making Tool-Enabled API Calls
## Thực hiện các API call có bật tool

> **EN:**
> To enable Claude to use tools, you need to include a `tools` parameter in your API call. Here's how to structure the request:

**VI:** Để cho phép Claude sử dụng tool, bạn cần truyền thêm tham số `tools` vào lời gọi API. Dưới đây là cách cấu trúc request:

```
messages = []
messages.append({
"role": "user",
"content": "What is the exact time, formatted as HH:MM:SS?"
})

response = client.messages.create(
model=model,
max_tokens=1000,
messages=messages,
tools=[get_current_datetime_schema],
)
```

> **EN:**
> The `tools` parameter takes a list of JSON schemas that describe the available functions Claude can call.

**VI:** Tham số `tools` nhận vào một danh sách các JSON schema mô tả những hàm có sẵn mà Claude có thể gọi.

## Understanding Multi-Block Messages
## Hiểu về các multi-block message

> **EN:**
> When Claude decides to use a tool, it returns an assistant message with multiple blocks in the content list. This is a significant change from the simple text-only responses you've worked with before.

**VI:** Khi Claude quyết định sử dụng một tool, nó sẽ trả về một assistant message với nhiều block trong danh sách content. Đây là một thay đổi đáng kể so với các phản hồi chỉ có văn bản đơn thuần mà bạn đã làm việc trước đây.

> **EN:**
> A multi-block message typically contains:

**VI:** Một multi-block message thường bao gồm:

> **EN:**
> - Text Block - Human-readable text explaining what Claude is doing (like "I can help you find out the current time. Let me find that information for you")

**VI:** - Text Block - Đoạn văn bản dễ đọc dành cho người dùng, giải thích Claude đang làm gì (chẳng hạn như "Tôi có thể giúp bạn xem thời gian hiện tại. Hãy để tôi tìm thông tin đó cho bạn")

> **EN:**
> - ToolUse Block - Instructions for your code about which tool to call and what parameters to use

**VI:** - ToolUse Block - Chỉ dẫn cho mã nguồn của bạn về việc cần gọi tool nào và sử dụng các tham số gì

> **EN:**
> The ToolUse block includes:

**VI:** ToolUse block bao gồm:

> **EN:**
> - An ID for tracking the tool call

**VI:** - Một ID để theo dõi tool call

> **EN:**
> - The name of the function to call (like "get_current_datetimarameters formatted as a dictionary

**VI:** - Tên hàm cần gọi (chẳng hạn như "get_current_datetimarameters được định dạng dưới dạng dictionary

> **EN:**
> - The type designation "tool_use"

**VI:** - Giá trị chỉ định loại là "tool_use"

## Managing Conversation History with Multi-Block Messages
## Quản lý lịch sử hội thoại với Multi-Block Message

> **EN:**
> Remember that Claude doesn't store conversation history - you need to manage it manually. When working with tool responses, you must preserve the entire content structure, including all blocks.

**VI:** Hãy nhớ rằng Claude không tự lưu lịch sử hội thoại — bạn cần tự quản lý phần này. Khi làm việc với các phản hồi sử dụng tool, bạn phải giữ nguyên toàn bộ cấu trúc content, bao gồm tất cả các block.

> **EN:**
> Here's how to properly append a multi-block assistant message to your conversation history:

**VI:** Dưới đây là cách nối (append) một assistant message có nhiều block vào lịch sử hội thoại đúng cách:

```
messages.append({
"role": "assistant",
"content": response.content
})
```

> **EN:**
> This preserves both the text block and the tool use block, which is crucial for maintaining the conversation context when you make subsequent API calls.

**VI:** Cách làm này giữ lại cả text block lẫn tool use block — điều rất quan trọng để duy trì ngữ cảnh hội thoại khi bạn thực hiện các lời gọi API tiếp theo.

## The Complete Tool Usage Flow
## Luồng sử dụng tool hoàn chỉnh

> **EN:**
> The tool usage process follows this pattern:

**VI:** Quy trình sử dụng tool diễn ra theo các bước sau:

> **EN:**
> - Send user message with tool schema to Claude

**VI:** - Gửi user message kèm theo tool schema tới Claude

> **EN:**
> - Receive assistant message with text block and tool use block

**VI:** - Nhận assistant message chứa text block và tool use block

> **EN:**
> - Extract tool information and execute the actual function

**VI:** - Trích xuất thông tin tool và thực thi hàm tương ứng

> **EN:**
> - Send tool result back to Claude along with complete conversation history

**VI:** - Gửi kết quả của tool trở lại cho Claude cùng với toàn bộ lịch sử hội thoại

> **EN:**
> - Receive final response from Claude

**VI:** - Nhận phản hồi cuối cùng từ Claude

> **EN:**
> Each step requires careful handling of the message structure to ensure Claude has the full context it needs to provide accurate responses.

**VI:** Mỗi bước đều đòi hỏi xử lý cẩn thận cấu trúc tin nhắn để đảm bảo Claude có đầy đủ ngữ cảnh cần thiết nhằm đưa ra câu trả lời chính xác.

## Updating Helper Functions
## Cập nhật các hàm trợ giúp (Helper Function)

> **EN:**
> If you've been using helper functions like `add_user_message()` and `add_assistant_message()`, you'll need to update them to handle multi-block content. The current versions likely only support single text blocks, but now they need to accommodate the more complex content structures that include tool use blocks.

**VI:** Nếu bạn đang sử dụng các hàm trợ giúp như `add_user_message()` và `add_assistant_message()`, bạn sẽ cần cập nhật chúng để xử lý nội dung nhiều block. Phiên bản hiện tại có thể chỉ hỗ trợ một text block đơn lẻ, nhưng giờ đây chúng cần đáp ứng được cấu trúc content phức tạp hơn có chứa cả các tool use block.

> **EN:**
> This multi-block message handling is essential for building robust applications that can seamlessly integrate Claude's tool capabilities while maintaining proper conversation flow.

**VI:** Việc xử lý multi-block message này là yếu tố thiết yếu để xây dựng các ứng dụng ổn định, có thể tích hợp mượt mà khả năng dùng tool của Claude mà vẫn duy trì đúng luồng hội thoại.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** On to step three, we're going to call Claude with his JSON schema and some user message. So from our server, we're going to make a request off to Claude just as we've been doing before, but now we're going to also include this tool schema. This helps Claude understand that there is a tool available to it. Let's go back over to our notebook and we're going to try to make this request by hand without using any of those helper functions we previously put together, like the chat function. Okay, so back over here, I'm going to go down and create a new cell. I'm going to make an empty list of messages. I'm going to append in there manually a new message with a role of user and a content of what is the exact time formatted as our minute seconds. Then, underneath that, I'm going to do a call off to the clientmessages.create function. So I get a response from clientmessagescreate, all designate my model, my max tokens, My list of messages, and now we want to also include

**VI [00:00]:** Sang bước ba, chúng ta sẽ gọi Claude kèm theo JSON schema này và một user message. Từ server của mình, chúng ta sẽ gửi một request tới Claude giống như trước đây, nhưng lần này sẽ đính kèm thêm tool schema này. Điều này giúp Claude hiểu rằng nó có sẵn một tool để sử dụng. Hãy quay lại notebook và thử tự tay tạo request này mà không dùng bất kỳ hàm trợ giúp nào mà chúng ta đã viết trước đó, chẳng hạn như hàm chat. Được rồi, quay lại đây, tôi sẽ kéo xuống và tạo một cell mới. Tôi sẽ khởi tạo một danh sách messages rỗng. Tôi sẽ tự thêm (append) vào đó một tin nhắn mới với role là user và nội dung là câu hỏi về thời gian chính xác được định dạng theo giờ, phút, giây. Tiếp theo bên dưới, tôi sẽ gọi hàm client.messages.create. Để nhận response từ client.messages.create, tôi sẽ chỉ định model, max tokens, danh sách messages, và giờ chúng ta cũng muốn truyền thêm

> **EN [01:04]:** this JSON schema that tells Claude that it has a tool available to it. To do so, we'll include a Tools keyword argument. This is going to be a list, and inside of it is going to be all the different JSON schema specs that we have created. At this point in time, you and I have only created one, and it's called Get Current Daytime Schema. So we're going to take that and put it in right here. Then I'm going to print out response at the very bottom and let's run this and see what happens. We're going to get a response message back here that has a structure that we have not quite seen before. All the messages that we have ever received before would have a content field that has a list and inside there would be a text block. And as I mentioned many times before inside the text block is the text that we actually want to display to the user. But now that we are making use of tools, this content list is going to be a little bit different. So you might notice that inside the content list, there's a second block called a tool use block. So here's that entire structure right here. Let me show you a diagram just to make sure this thing is really clear.

**VI [01:04]:** JSON schema này để báo cho Claude biết nó có sẵn một tool để dùng. Để làm vậy, chúng ta sẽ truyền thêm tham số từ khóa tools. Tham số này là một danh sách chứa tất cả các đặc tả JSON schema khác nhau mà chúng ta đã tạo. Tại thời điểm này, chúng ta mới chỉ tạo một schema duy nhất tên là Get Current Daytime Schema. Vậy nên ta sẽ lấy nó và đặt vào ngay đây. Sau đó, tôi sẽ in response ra ở dòng cuối cùng, rồi cùng chạy thử xem chuyện gì xảy ra nhé. Chúng ta sẽ nhận lại được một response message có cấu trúc hơi khác so với những gì từng thấy trước đây. Tất cả những tin nhắn trước đây chúng ta nhận được đều có trường content là một danh sách và bên trong chỉ có một text block. Như tôi đã đề cập nhiều lần trước đó, bên trong text block chính là phần văn bản mà ta thực sự muốn hiển thị cho người dùng. Nhưng giờ đây khi sử dụng tool, danh sách content này sẽ hơi khác một chút. Bạn có thể nhận thấy bên trong danh sách content có một block thứ hai gọi là tool use block. Đây là toàn bộ cấu trúc đó. Để tôi cho bạn xem một sơ đồ minh họa để phần này thật sự rõ ràng nhé.

> **EN [02:03]:** Okay, so this is our first experience with a multi-block message. Remember, a message is either an assistant message or a user message. We are often going to have some amount of text stored inside of a message, and that's what we've always seen previously. But in addition to just text, there are other types of data that can be stored inside of a message. When Claude decides to make use of a tool, it's very often going to send us back an assistant message that contains both a text block and a tool use block. The text block is intended to be some text that is displayed to the user to help them understand what is going on. So in this case, the text block might contain something like, I can help you find the current time. Let me find that information for you. Then in addition to this text block is the tool use block.

**VI [02:03]:** Được rồi, đây là lần đầu tiên chúng ta làm việc với một multi-block message. Hãy nhớ rằng một tin nhắn có thể là assistant message hoặc user message. Thông thường chúng ta sẽ có một đoạn văn bản được lưu bên trong tin nhắn, và đó là những gì ta vẫn luôn thấy trước đây. Nhưng ngoài văn bản thuần túy, còn có những loại dữ liệu khác có thể được lưu bên trong một tin nhắn. Khi Claude quyết định sử dụng một tool, nó rất thường gửi trả về một assistant message chứa cả text block lẫn tool use block. Text block dùng để lưu đoạn văn bản hiển thị cho người dùng, giúp họ hiểu chuyện gì đang diễn ra. Trong trường hợp này, text block có thể chứa nội dung như: "Tôi có thể giúp bạn tìm thời gian hiện tại. Hãy để tôi tìm thông tin đó cho bạn." Và bên cạnh text block này là tool use block.

> **EN [02:45]:** This tool use block is a sign to a UNI as developers that Claude wants to make use of a tool. The tool use block is going to list out the name of the tool function that it wants to call. So in this case, Claude wants to call the Get Current Daytime function we put together. And then it also provides some inputs or essentially arguments that we need to pass into that function. So the next thing we're going to do as a part of this entire process is to find the appropriate tool and actually run it. But before that, there's something really critical that we need to take care of around this idea of having a content list with multiple blocks inside of it. Okay, so here's just a quick reminder for you. At this point in time, we have made a request from our server off to Claude, and in that request we had a single user message that also included a tool schema. We have now gotten a response back. And inside this response, there is the assistant message, and it has two separate blocks inside the content list, a text block and a tool use block. Now, there's something I want to remind you about Claude. Remember that Claude does not store any message history or anything about the conversation you are having.

**VI [02:45]:** Tool use block này là dấu hiệu cho bạn và tôi — với tư cách là lập trình viên — biết rằng Claude muốn sử dụng một tool. Tool use block sẽ liệt kê tên của hàm tool mà nó muốn gọi. Trong trường hợp này, Claude muốn gọi hàm Get Current Daytime mà chúng ta đã viết. Ngoài ra, nó cũng cung cấp các đầu vào, hay nói cách khác là các đối số (argument) mà chúng ta cần truyền vào hàm đó. Vì vậy, bước tiếp theo trong toàn bộ quy trình này là tìm đúng tool và thực thi nó. Nhưng trước đó, có một điểm rất quan trọng mà chúng ta cần xử lý liên quan đến việc danh sách content có nhiều block bên trong. Đây là một lời nhắc nhanh dành cho bạn: tại thời điểm này, chúng ta đã gửi một request từ server tới Claude, trong request đó có một user message duy nhất kèm theo một tool schema. Chúng ta đã nhận được phản hồi trả về, và bên trong phản hồi này là assistant message với hai block riêng biệt trong danh sách content: một text block và một tool use block. Bây giờ, có một điều tôi muốn nhắc lại về Claude: hãy nhớ rằng Claude không lưu trữ bất kỳ lịch sử tin nhắn hay thông tin nào về cuộc hội thoại bạn đang thực hiện.

> **EN [03:46]:** If you ever want to maintain a conversation or a history with Claude, you have to manage it manually. And what this means is that when we eventually take this tool use block and eventually call some actual function, we need to eventually respond back to Claude. And when we do so, here's the critical part, we need to make sure we include the entire conversation history just as we've been doing throughout the course. So we already have an idea of how to do this. The only difference this time around is that we need to make sure that we deal with messages that might have multiple blocks inside them. So let me show you how we would do this by hand. And then eventually a little bit later on inside this section, we are going to go back to our helper functions, specifically add user message and add assistant message and make sure that these can support messages that have multiple blocks inside them. Because right now they only support single text blocks. Okay, so to manage these messages, I'm going to go back down to our bottom code cell where we are currently getting our response. I'm going to take our response and make sure I append in a new assistant message to our list of messages. So I'm going to delete response right there. We'll say messages

**VI [03:46]:** Nếu bạn muốn duy trì cuộc hội thoại hoặc lịch sử trao đổi với Claude, bạn phải tự quản lý việc đó. Điều này có nghĩa là sau khi lấy tool use block và gọi hàm thực tế, cuối cùng chúng ta cần gửi phản hồi lại cho Claude. Và khi làm vậy, đây là phần cốt lõi: chúng ta phải đảm bảo gửi kèm toàn bộ lịch sử hội thoại giống như cách vẫn làm xuyên suốt khóa học. Chúng ta đã biết cách thực hiện điều này rồi. Điểm khác biệt duy nhất lần này là chúng ta cần xử lý đúng các tin nhắn có thể chứa nhiều block bên trong. Hãy để tôi chỉ cho bạn cách làm thủ công trước. Sau đó một chút trong phần này, chúng ta sẽ quay lại các hàm trợ giúp — cụ thể là add_user_message và add_assistant_message — để cập nhật sao cho chúng hỗ trợ các tin nhắn có nhiều block bên trong, vì hiện tại chúng mới chỉ hỗ trợ một text block đơn lẻ. Được rồi, để quản lý các tin nhắn này, tôi sẽ quay xuống code cell cuối cùng nơi chúng ta đang nhận response. Tôi sẽ lấy response đó và đảm bảo nối (append) một assistant message mới vào danh sách messages. Vậy nên tôi sẽ xóa phần in response ở đó đi và viết messages

> **EN [04:49]:** dot append. I'm going to put in a new role of assistant. And then our content is going to be the exact list of content blocks out of the response we just got back. So all we have to do is add in response dot content. There we go. So now if I print out messages and run the cell again, We should see that we end up with our user. So that's our original message right there. We now have our assistant message. And inside there is a text block and the tool use block. So now we are correctly building up our conversation history over time by including all the different blocks from all these different messages that we are collecting. So once again, I just want to remind you that we are going to eventually have to go back to the add user message and add assistant message, those two helper functions, and update them to account for dealing with multiple blocks like this.

**VI [04:49]:** .append. Mình sẽ thêm một role mới là assistant. Sau đó, phần content sẽ chính là danh sách các content block từ response mà chúng ta vừa nhận lại. Vì vậy, tất cả những gì chúng ta cần làm là đưa response.content vào. Xong rồi đấy. Giờ nếu mình in messages ra và chạy lại cell, chúng ta sẽ thấy kết quả có phần user. Đó chính là tin nhắn ban đầu của chúng ta ngay tại đây. Giờ chúng ta đã có tin nhắn assistant. Và bên trong đó có một text block cùng với tool use block. Như vậy, giờ đây chúng ta đang xây dựng lịch sử hội thoại theo thời gian một cách chính xác bằng việc đưa vào tất cả các block khác nhau từ mọi tin nhắn đang thu thập được. Một lần nữa, mình chỉ muốn nhắc bạn rằng cuối cùng chúng ta sẽ vẫn phải quay lại hai hàm hỗ trợ add user message và add assistant message để cập nhật chúng, giúp xử lý được nhiều block như thế này.
