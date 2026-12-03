# 6.8 — Implementing multiple turns
**Tiêu đề (VI):** Triển khai hội thoại nhiều lượt
- **Khóa học:** Building with the Claude API · **Chương 6:** Tool use with Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287758
- **Bản tiếng Anh nguyên gốc:** [`08-implementing-multiple-turns.en.md`](./08-implementing-multiple-turns.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Building a conversation system with tools requires implementing a loop that keeps calling Claude until it stops requesting tool usage. When Claude no longer asks for tools, that signals it has a final response ready for the user.

**VI:** Việc xây dựng một hệ thống hội thoại sử dụng tool đòi hỏi bạn phải triển khai một vòng lặp liên tục gọi Claude cho đến khi Claude ngừng yêu cầu dùng tool. Khi Claude không còn yêu cầu tool nữa, đó là tín hiệu cho thấy Claude đã có câu trả lời cuối cùng sẵn sàng gửi đến người dùng.

## Detecting Tool Requests
## Phát hiện yêu cầu gọi tool

> **EN:**
> The key to knowing whether Claude wants to use a tool lies in the `stop_reason` field of the response message. When Claude decides it needs to call a tool, this field gets set to `"tool_use"`. This gives us a clean way to check if we need to continue the conversation loop:

**VI:** Chìa khóa để biết Claude có muốn sử dụng tool hay không nằm ở trường `stop_reason` của tin nhắn phản hồi. Khi Claude quyết định cần gọi một tool, trường này sẽ được đặt thành `"tool_use"`. Điều này giúp bạn kiểm tra một cách gọn gàng xem có cần tiếp tục vòng lặp hội thoại hay không:

```
if response.stop_reason != "tool_use":
break # Claude is done, no more tools needed
```

## The Conversation Loop
## Vòng lặp hội thoại

> **EN:**
> The main conversation function follows a simple pattern:

**VI:** Hàm hội thoại chính tuân theo một cấu trúc đơn giản:

```
def run_conversation(messages):
while True:
response = chat(messages, tools=[get_current_datetime_schema])
add_assistant_message(messages, response)
print(text_from_message(response))

if response.stop_reason != "tool_use":
break

tool_results = run_tools(response)
add_user_message(messages, tool_results)

return messages
```

> **EN:**
> This loop continues until Claude provides a final answer without requesting any tools.

**VI:** Vòng lặp này tiếp tục chạy cho đến khi Claude đưa ra câu trả lời cuối cùng mà không yêu cầu thêm bất kỳ tool nào.

## Handling Multiple Tool Calls
## Xử lý nhiều tool call

> **EN:**
> Claude can request multiple tools in a single response. The message content contains a list of blocks, and we need to process each tool use block separately:

**VI:** Claude có thể yêu cầu nhiều tool trong cùng một phản hồi. Nội dung tin nhắn chứa một danh sách các block, và bạn cần xử lý riêng từng tool use block:

> **EN:**
> The `run_tools` function handles this by filtering for tool use blocks and processing each one:

**VI:** Hàm `run_tools` xử lý việc này bằng cách lọc ra các tool use block và xử lý từng block một:

```
def run_tools(message):
tool_requests = [
block for block in message.content if block.type == "tool_use"
]
tool_result_blocks = []

for tool_request in tool_requests:
# Process each tool request...
```

## Tool Result Blocks
## Các tool result block

> **EN:**
> Each tool use block must be answered with a corresponding tool result block. The connection between them is maintained through matching IDs:

**VI:** Mỗi tool use block phải được phản hồi bằng một tool result block tương ứng. Mối liên kết giữa chúng được duy trì thông qua các ID khớp nhau:

> **EN:**
> The tool result block structure includes:

**VI:** Cấu trúc của một tool result block bao gồm:

```
tool_result_block = {
"type": "tool_result",
"tool_use_id": tool_request.id,
"content": json.dumps(tool_output),
"is_error": False
}
```

## Error Handling
## Xử lý lỗi

> **EN:**
> Robust tool execution requires handling potential errors. When a tool fails, we still need to provide a result block to Claude:

**VI:** Để thực thi tool một cách ổn định, bạn cần xử lý các lỗi tiềm ẩn. Khi một tool gặp lỗi, bạn vẫn phải cung cấp một result block cho Claude:

```
try:
tool_output = run_tool(tool_request.name, tool_request.input)
tool_result_block = {
"type": "tool_result",
"tool_use_id": tool_request.id,
"content": json.dumps(tool_output),
"is_error": False
}
except Exception as e:
tool_result_block = {
"type": "tool_result",
"tool_use_id": tool_request.id,
"content": f"Error: {e}",
"is_error": True
}
```

## Scalable Tool Routing
## Định tuyến tool có khả năng mở rộng

> **EN:**
> To support multiple tools, create a routing function that maps tool names to their implementations:

**VI:** Để hỗ trợ nhiều tool, hãy tạo một hàm định tuyến ánh xạ tên tool tới phần triển khai tương ứng của chúng:

```
def run_tool(tool_name, tool_input):
if tool_name == "get_current_datetime":
return get_current_datetime(**tool_input)
elif tool_name == "another_tool":
return another_tool(**tool_input)
# Add more tools as needed
```

> **EN:**
> This approach makes it easy to add new tools without modifying the core conversation logic.

**VI:** Cách tiếp cận này giúp bạn dễ dàng bổ sung tool mới mà không cần sửa đổi logic hội thoại cốt lõi.

## Complete Workflow
## Quy trình hoàn chỉnh

> **EN:**
> The complete multi-turn conversation works like this:

**VI:** Quy trình hội thoại nhiều lượt hoàn chỉnh hoạt động như sau:

> **EN:**
> - Send user message to Claude with available tools

**VI:** - Gửi tin nhắn của người dùng tới Claude kèm theo các tool khả dụng

> **EN:**
> - Claude responds with text and/or tool requests

**VI:** - Claude phản hồi bằng văn bản và/hoặc yêu cầu gọi tool

> **EN:**
> - Execute all requested tools and create result blocks

**VI:** - Thực thi tất cả các tool được yêu cầu và tạo các result block

> **EN:**
> - Send tool results back as a user message

**VI:** - Gửi kết quả thực thi tool trở lại dưới dạng tin nhắn người dùng

> **EN:**
> - Repeat until Claude provides a final answer

**VI:** - Lặp lại cho đến khi Claude đưa ra câu trả lời cuối cùng

> **EN:**
> This creates a seamless experience where Claude can use multiple tools across several turns to fully answer complex user requests. The conversation history maintains the complete context, allowing Claude to build upon previous tool results to provide comprehensive responses.

**VI:** Điều này tạo nên một trải nghiệm liền mạch, nơi Claude có thể sử dụng nhiều tool xuyên suốt nhiều lượt hội thoại để trả lời trọn vẹn các yêu cầu phức tạp của người dùng. Lịch sử hội thoại duy trì đầy đủ ngữ cảnh, cho phép Claude kế thừa kết quả từ các tool trước đó để đưa ra phản hồi toàn diện.

#### Downloads
#### Tải xuống

> **EN:**
> - [001_tools_008.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287758) *(tải từ trang bài học)*

**VI:** - [001_tools_008.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287758) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that we are done with that refactor, we are going to start to implement a function like this run conversation function. And reality, our real implementation is going to look almost identical to what you see here on the right-hand side. Remember, the entire goal of this function is to keep calling Claude until it no longer asks to use a tool. When it doesn't ask to use a tool anymore, that is a sign to us that Claude has a final response that is ready for us to send back to our users. And the first thing for us to really understand here is how we know if Claude wants to use a tool or not. We could just take a look at the response message and see if there's a tool use block inside there. But there's a little bit more convenient way of doing this. Back inside my notebook, I'm going to run that little sample again where I'm making use of client messages, create directly, not using our chat function. I can run that, and here's my message response. Now very inside of here, you'll notice that there is a field named Stop Reason, and it is set to a string of tool underscore use.

**VI [00:00]:** Sau khi đã hoàn tất phần tái cấu trúc đó, chúng ta sẽ bắt đầu triển khai một hàm tương tự như hàm run conversation này. Thực tế, phần triển khai thật của chúng ta sẽ trông gần như giống hệt những gì bạn thấy ở phía bên phải đây. Hãy nhớ rằng mục tiêu cốt lõi của hàm này là liên tục gọi Claude cho đến khi Claude không còn yêu cầu sử dụng tool nữa. Khi Claude không còn yêu cầu dùng tool, đó là dấu hiệu cho thấy Claude đã có câu trả lời cuối cùng sẵn sàng để gửi lại cho người dùng. Và điều đầu tiên bạn cần nắm rõ ở đây là làm thế nào để biết Claude có muốn sử dụng tool hay không. Bạn có thể xem trực tiếp tin nhắn phản hồi và kiểm tra xem bên trong có tool use block nào không, nhưng có một cách tiện hơn một chút. Quay lại trong notebook, tôi sẽ chạy lại ví dụ nhỏ dùng trực tiếp client messages create, thay vì dùng hàm chat của chúng ta. Chạy xong, đây là tin nhắn phản hồi thu được. Ngay bên trong này, bạn sẽ thấy có một trường tên là Stop Reason và nó đang được gán chuỗi tool underscore use.

> **EN [00:55]:** So let me tell you about that field just a little bit. This field tells us about why Claude decided to stop generating any more text. Our current value of tool use is a sign to us that Claude has decided that it needs to call a tool. So if our response message, the assistant message that we get back from Claude has a stop reason of tool use, that is a very clear and immediate sign that Claude wants to use a tool. There are some other possible values of stop reason. And we could definitely check for these, but definitely the one you're going to check for the most is probably going to be tool use. So that's how we're going to implement that little if statement right there. All right, so let's go back over to our notebook. We're going to start to implement this run conversation function. So back over here. I'm going to clear out that cell. It was just there for demonstration purposes. I'm going to define my run conversation function. It's going to take in a list of messages, and then we will set up our loop. Inside of here, we will get a response from calling Claude through our newly upgraded chat function, which now supports tools. So I'll pass in my list of messages, along with some tools that Claude can call. In this case, we currently only have one

**VI [00:55]:** Để tôi giải thích thêm một chút về trường này. Trường này cho biết lý do vì sao Claude quyết định dừng tạo thêm văn bản. Giá trị tool use hiện tại là dấu hiệu cho thấy Claude đã quyết định cần phải gọi một tool. Vì vậy, nếu tin nhắn phản hồi — tức là assistant message mà bạn nhận lại từ Claude — có stop reason là tool use, thì đó là dấu hiệu rất rõ ràng và trực tiếp rằng Claude muốn dùng tool. Vẫn có một số giá trị khác cho stop reason mà bạn hoàn toàn có thể kiểm tra, nhưng chắc chắn giá trị bạn sẽ kiểm tra nhiều nhất là tool use. Đó là cách chúng ta sẽ triển khai câu lệnh if nhỏ ngay tại đó. Được rồi, hãy quay lại notebook để bắt đầu triển khai hàm run conversation này. Tôi sẽ xóa cell vừa rồi vì nó chỉ dùng để minh họa. Giờ tôi sẽ định nghĩa hàm run conversation. Hàm này nhận vào một danh sách tin nhắn, sau đó chúng ta sẽ thiết lập vòng lặp. Bên trong vòng lặp, chúng ta sẽ nhận phản hồi bằng cách gọi Claude thông qua hàm chat vừa được nâng cấp để hỗ trợ tool. Tôi sẽ truyền vào danh sách tin nhắn cùng với các tool mà Claude có thể gọi. Trong trường hợp này, hiện tại chúng ta mới chỉ có một

> **EN [02:00]:** tool. So I'll add in right here. It's our get current date time schema. Then I'm going to take that response I get back and add it into my message conversation history using the newly upgraded add assistant message function. I'm then going to print out that response using the text from message function we just put together. I'm printing it out just we have an understanding of what Claude is currently doing. So I'll print out text from message with response. Okay, now here is the part where we are going to use the stop reason. We need to take a look at the message that we just got back from Claude and understand whether or not Claude wants to use a tool. If it doesn't want to use a tool, then we want to immediately break out of this while loop. So we'll say if, response dot stop underscore reason is not equal to tool underscore use, then that is a sign that Claude is all done and it doesn't need to make use of any more tools. So we will immediately break.

**VI [02:00]:** tool, nên tôi sẽ thêm nó ngay đây — đó là schema get current date time của chúng ta. Tiếp theo, tôi sẽ lấy phản hồi nhận được và thêm vào lịch sử hội thoại bằng hàm add assistant message vừa được nâng cấp. Sau đó tôi sẽ in phản hồi đó ra bằng hàm text from message mà chúng ta vừa viết. Tôi in ra như vậy để chúng ta nắm được Claude đang làm gì. Vậy là tôi sẽ in kết quả text from message với response. Rồi, giờ đến phần chúng ta sử dụng stop reason. Chúng ta cần xem xét tin nhắn vừa nhận lại từ Claude để biết Claude có muốn dùng tool hay không. Nếu không muốn dùng tool, chúng ta sẽ thoát ngay khỏi vòng lặp while này. Vậy nên ta viết: nếu response chấm stop underscore reason khác tool underscore use, thì đó là dấu hiệu cho thấy Claude đã hoàn thành và không cần dùng thêm tool nào nữa, nên ta sẽ break ngay lập tức.

> **EN [02:58]:** If we get past that if statement, then we know that Claude wants to call a tool. So we're going to put together a new function in just a moment. We're going to call it Run Tools. We're going to pass in the message that we just got back from Claude. The goal of Run Tools is to take a look at all the tool use blocks inside this message and run the appropriate tool for each one. I'm going to define the Run Tools function in a new cell right above Run Conversation. So up here, I will put together a new function called Run Tools, and this is going to take in a single message. Now this function is going to be just a little tricky to put together because we have to write it out assuming that there might be multiple tool calls inside of here. So let me show you a diagram to just make sure it's really clear what needs to happen inside of run tools. As a very quick reminder, whenever Claude gives us back an assistant message, it can possibly have more than one tool use block inside of it. And we took a look at this earlier. So if we ask Claude initially to add together 10 plus 10 and 30 plus 30, it can send back to us two separate tool use blocks. One might ask us to run a calculator tool to evaluate 10 plus 10. And

**VI [02:58]:** Nếu đi qua được câu lệnh if đó, ta biết rằng Claude muốn gọi tool. Vì vậy ngay sau đây chúng ta sẽ viết một hàm mới đặt tên là Run Tools, và truyền vào tin nhắn vừa nhận lại từ Claude. Mục tiêu của Run Tools là duyệt qua toàn bộ các tool use block bên trong tin nhắn này và chạy tool phù hợp cho từng block. Tôi sẽ định nghĩa hàm Run Tools trong một cell mới ngay phía trên Run Conversation. Ở đây, tôi sẽ tạo hàm Run Tools nhận vào một tin nhắn duy nhất. Hàm này sẽ hơi lắt léo một chút khi viết vì bạn phải giả định rằng bên trong có thể chứa nhiều tool call. Hãy để tôi cho bạn xem một sơ đồ để đảm bảo thật rõ ràng những gì cần diễn ra bên trong run tools. Nhắc nhanh lại một chút: bất cứ khi nào Claude trả về một assistant message, bên trong có thể chứa nhiều hơn một tool use block, như chúng ta đã thấy trước đó. Chẳng hạn, nếu ban đầu bạn yêu cầu Claude tính 10 cộng 10 và 30 cộng 30, Claude có thể gửi lại hai tool use block riêng biệt: một block yêu cầu chạy tool máy tính để tính 10 cộng 10, và

> **EN [04:01]:** the second tool use block might ask us to evaluate 30 plus 30. So we need to set up this run tools function, assuming that we might have more than one tool use block. So here's how this function is going to work. We're going to take a look at that message that we just got, specifically the content property on it. Remember that content property is going to be a list of blocks. Inside there, we might have a text block that tells us what Claude is currently thinking or what it's currently doing. We don't really care about that text block too much, so I'm going to delete it out of this diagram. And then we're left with just the two separate or possibly more for that matter, tool use blocks. So inside this RunTools function, we are going to iterate over all the different tool use blocks we got. And for each one, we're going to run the specified tool with a given inputs. So we'll take a look at this name field right here. We'll find the appropriate tool function to run, and we'll run it with the given input.

**VI [04:01]:** tool use block thứ hai có thể yêu cầu bạn tính 30 cộng 30. Vì vậy chúng ta cần thiết kế hàm run tools này với giả định có thể có nhiều hơn một tool use block. Cách hàm này hoạt động sẽ như sau: chúng ta sẽ kiểm tra tin nhắn vừa nhận được, cụ thể là thuộc tính content trên đó. Hãy nhớ rằng thuộc tính content sẽ là một danh sách các block. Bên trong đó có thể có một text block cho biết Claude đang suy nghĩ hay đang làm gì. Chúng ta không cần quan tâm nhiều đến text block đó nên tôi sẽ xóa nó khỏi sơ đồ này. Khi ấy, chúng ta chỉ còn lại hai — hoặc thậm chí nhiều hơn — các tool use block riêng biệt. Vì thế, bên trong hàm RunTools này, chúng ta sẽ duyệt qua tất cả các tool use block nhận được. Và với mỗi block, chúng ta sẽ chạy tool được chỉ định cùng các tham số đầu vào tương ứng. Cụ thể, ta sẽ xem trường name ngay tại đây, tìm hàm tool phù hợp để chạy, rồi thực thi nó với đầu vào đã cho.

> **EN [04:54]:** Then we're going to take all the outputs from each of these different tool runs, and we're going to assemble them into separate tool result blocks. Remember, a tool result block is how we communicate the result of running a tool back over to Claude. Once we have assembled all these different tool-resolved blocks, we're going to put them all together into a list and return them from the Run Tools function. Okay, so let's try to implement this. I know it's confusing. I know there's a lot going on here, but the code itself is actually not as bad as it might seem initially. So back over here, inside of Run Tools, first thing I'm going to do is take a look at this message's content property. That is the list of blocks.

**VI [04:54]:** Sau đó, chúng ta sẽ lấy toàn bộ đầu ra từ từng lần chạy tool này và ghép chúng thành các tool result block riêng biệt. Hãy nhớ rằng tool result block là cách chúng ta truyền kết quả chạy tool ngược lại cho Claude. Khi đã tạo xong tất cả các tool result block này, chúng ta sẽ gộp chúng lại thành một danh sách và trả về từ hàm `run_tools`. Được rồi, hãy thử triển khai phần này nhé. Tôi biết phần này hơi rối và có khá nhiều thứ diễn ra cùng lúc, nhưng bản thân đoạn code thực ra không phức tạp như vẻ ngoài ban đầu đâu. Quay lại đây, bên trong hàm `run_tools`, việc đầu tiên tôi sẽ làm là kiểm tra thuộc tính `content` của message này. Đó chính là danh sách các block.

> **EN [05:32]:** And I'm going to extract only the tool use blocks. So I'll say tool request. is block for block in message.content if block.type is equal to tool use. So again, a little bit of a filter operation here. We are getting just the tool use blocks because those are the only ones we care about. And I'm calling this specifically tool request because I think it makes a little bit more sense than tool use. These are requests by Claude for us to use a tool. Then I'm going to make an empty list called tool result blocks. This is going to eventually contain all the different tool results that we create. Then I'm going to iterate over all these different tool requests.

**VI [05:32]:** Và tôi sẽ chỉ trích xuất các tool use block. Vậy nên tôi sẽ viết `tool_requests` bằng `[block for block in message.content if block.type == "tool_use"]`. Một lần nữa, đây chỉ là một thao tác lọc đơn giản. Chúng ta chỉ lấy các tool use block vì đó là những block duy nhất mà chúng ta quan tâm. Và tôi đặt tên biến này là `tool_requests` vì tôi thấy nó dễ hiểu hơn một chút so với `tool_use`. Đây chính là các yêu cầu từ Claude đề nghị chúng ta sử dụng một tool. Tiếp theo, tôi sẽ tạo một danh sách rỗng tên là `tool_result_blocks`. Danh sách này sau cùng sẽ chứa tất cả các kết quả tool mà chúng ta tạo ra. Sau đó, tôi sẽ duyệt qua toàn bộ các `tool_request` này.

> **EN [06:16]:** So for tool request in tool request. So now we are iterating over each individual tool request. So this is where we now need to run a specified tool with the given inputs. And we know which tool we want to run based upon this name property. So we will say if toolrequest.name is equal to curly the only tool that we have which is get current date time. Then I want to run the get current date time function with the star star inputs from the tool request. So tool request dot input. That's going to give me some tool output.

**VI [06:16]:** Viết là `for tool_request in tool_requests:`. Vậy là giờ chúng ta đang duyệt qua từng `tool_request` riêng lẻ. Đây là lúc chúng ta cần chạy một tool được chỉ định với các input đã cho. Và chúng ta biết mình cần chạy tool nào dựa trên thuộc tính `name` này. Vì vậy chúng ta sẽ viết `if tool_request.name ==` tool duy nhất mà chúng ta hiện có là `get_current_datetime`. Khi đó, tôi muốn chạy hàm `get_current_datetime` với `**` các input lấy từ `tool_request`, tức là `tool_request.input`. Thao tác đó sẽ trả về cho tôi `tool_output`.

> **EN [06:57]:** And I'm now going to take this tool output and use it to assemble a brand new tool result block. It has been a while since we have made use of a tool result block, so let me just give you a quick reminder on what these things are. All right, so on the left hand side is a tool use block. This is what we are currently working with. This is Claude's request to use a tool. On the right hand side is a tool result block. So this is the response that we are formulating to Claude's request to run a tool. Remember that a tool result block has a couple of different properties that we need to assign to it. First, it's going to have a tool use ID. This needs to be exactly equal to the ID from the tool use block that is causing us to run a particular tool. Note here that the ID field over here on the left-hand side, it's called ID, and then on the tool result block, it's a totally different property. It's a tool use ID, but they need to be exactly equal. Then content is going to be the output from our tool run, so the actual tool function. We need to make sure we just encode it as a string, no problem there. We can then also add on that optional is air property, if an air occurred when we ran the tool. And then finally, we also

**VI [06:57]:** Và bây giờ tôi sẽ lấy `tool_output` này để tạo thành một tool result block hoàn toàn mới. Đã khá lâu rồi kể từ lần cuối chúng ta dùng đến tool result block, nên hãy để tôi nhắc lại nhanh cho bạn biết chúng là gì nhé. Được rồi, bên tay trái là một tool use block. Đây là thứ mà chúng ta đang xử lý. Đây là yêu cầu của Claude muốn sử dụng một tool. Bên tay phải là một tool result block. Đây chính là phản hồi mà chúng ta đang tạo ra cho yêu cầu chạy tool của Claude. Hãy nhớ rằng một tool result block có vài thuộc tính khác nhau mà chúng ta cần gán giá trị cho nó. Đầu tiên, nó sẽ có một `tool_use_id`. Giá trị này cần phải khớp chính xác với `id` từ tool use block đã kích hoạt việc chạy tool đó. Lưu ý ở đây là trường ID ở bên tay trái được gọi là `id`, còn trên tool result block thì nó là một thuộc tính hoàn toàn khác tên là `tool_use_id`, nhưng giá trị của chúng phải giống hệt nhau. Tiếp theo, `content` sẽ là đầu ra từ lần chạy tool của chúng ta, tức là kết quả từ hàm tool thực tế. Chúng ta chỉ cần đảm bảo mã hóa nó thành chuỗi là được, không có vấn đề gì cả. Sau đó, chúng ta cũng có thể thêm thuộc tính tùy chọn `is_error` nếu có lỗi xảy ra khi chúng ta chạy tool. Và cuối cùng, chúng ta cũng

> **EN [08:00]:** need to add in a type of tool underscore result. All right, so back over here, now that we have our tool output, we're going to assemble our tool result block. And it's going to have all those properties I just pointed out to you. It will have a type of tool result, a tool use ID of the tool request.id. It will have a content And I'm going to take whatever I get out of my tool, and I'm going to encode it as JSON using JSON dump string. I need to make sure that I import JSON, so I'll do that at the top this cell. There we go. And then finally, the is air. I'm going to set that to false for right now, and we're going to add in a little bit more robust air handling in just a moment. So now that we have created our tool result block, we're going to add it into our list of two result blocks. So I'll then do a tool result, blocks

**VI [08:00]:** cần thêm vào thuộc tính `type` là `tool_result`. Được rồi, quay trở lại đây, giờ khi đã có `tool_output`, chúng ta sẽ tạo tool result block của mình. Nó sẽ có đầy đủ các thuộc tính mà tôi vừa chỉ cho bạn: `type` là `"tool_result"`, `tool_use_id` là `tool_request.id`, và thuộc tính `content`. Tôi sẽ lấy bất cứ kết quả nào nhận được từ tool và mã hóa nó thành JSON bằng `json.dumps`. Tôi cần đảm bảo đã import `json`, nên tôi sẽ thêm lệnh import đó ở đầu cell này. Xong rồi. Và cuối cùng là `is_error`. Hiện tại tôi sẽ đặt giá trị này thành `False`, và chỉ một lát nữa thôi chúng ta sẽ bổ sung cơ chế xử lý lỗi chặt chẽ hơn. Bây giờ khi đã tạo xong tool result block, chúng ta sẽ thêm nó vào danh sách `tool_result_blocks`. Vì vậy tôi sẽ gọi `tool_result_blocks`

> **EN [09:05]:** append in tool result block. And then finally, outside of the for loop, I will return tool result blocks. Okay, so this is the start to our run tools function. So we've at least got an idea of what it does for us. We're going to filter out all the different tool use blocks for each one. We're going to run some given tool function and then put the result into a tool result block, assemble all the results and return that list. So now we're going to add in two quick improvements to this function. First, we're going to add in a little bit better air handling. So we are currently always saying that there is no air. That's definitely not accurate. There might be a scenario where we run into some kind of air when we are running our tool function. So I'm going to immediately make a small improvement here to capture any air that might occur as we run our tool to do so. I'm going to wrap that with a try. Except statement. I'm going to fix my indentation like so. And

**VI [09:05]:** `.append(tool_result_block)`. Và cuối cùng, ở bên ngoài vòng lặp `for`, tôi sẽ `return tool_result_blocks`. Được rồi, vậy đây là phần khởi đầu cho hàm `run_tools` của chúng ta. Ít nhất chúng ta đã hình dung được nó làm gì: lọc ra tất cả các tool use block, với mỗi block sẽ chạy hàm tool tương ứng rồi đưa kết quả vào một tool result block, gộp tất cả các kết quả lại và trả về danh sách đó. Bây giờ chúng ta sẽ thêm nhanh hai cải tiến cho hàm này. Đầu tiên, chúng ta sẽ bổ sung phần xử lý lỗi tốt hơn một chút. Hiện tại chúng ta luôn mặc định rằng không có lỗi nào xảy ra. Điều đó chắc chắn không chính xác. Có thể có trường hợp chúng ta gặp phải một lỗi nào đó khi chạy hàm tool. Vì vậy tôi sẽ cải tiến ngay tại đây để bắt lại mọi lỗi có thể xảy ra trong quá trình chạy tool. Để làm vậy, tôi sẽ bọc đoạn đó bằng câu lệnh `try` / `except`. Tôi sẽ chỉnh lại phần thụt lề như thế này. Và

> **EN [10:08]:** then if I get down into the accept statement down here, I still want to put together a tool result block and add it into this list. But now I want to have an is error of true. And I probably want to take the error message and put it into the content field right here so that Claude gets some better understanding of what error just occurred. So I'm going to copy tool result block right here, paste it down inside of the accept statement. I'm going to change is error to true. And then for content, I'm going to put in an F string where I put in air with E. So again, I'm providing some information back to Claude, help you understand why an air occurred. And remember, whenever an air does occur, Claude might try to run your tool again with some better arguments or better formed arguments.

**VI [10:08]:** sau đó nếu luồng chạy rơi vào khối `except` ở dưới đây, tôi vẫn muốn tạo một tool result block và thêm nó vào danh sách này. Nhưng lúc này tôi muốn đặt `is_error` thành `True`. Và có lẽ tôi cũng muốn lấy thông báo lỗi đưa vào trường `content` ngay tại đây để Claude hiểu rõ hơn lỗi nào vừa xảy ra. Vì vậy tôi sẽ sao chép `tool_result_block` ở đây, dán xuống bên trong khối `except`. Tôi sẽ đổi `is_error` thành `True`. Còn đối với `content`, tôi sẽ dùng một f-string chứa thông báo lỗi cùng với biến `e`. Một lần nữa, tôi đang cung cấp lại thông tin cho Claude để giúp nó hiểu tại sao lỗi xảy ra. Và hãy nhớ rằng, bất cứ khi nào có lỗi xảy ra, Claude có thể thử chạy lại tool của bạn với các đối số tốt hơn hoặc đúng định dạng hơn.

> **EN [10:52]:** Okay, so that's our first improvement. Now, the second improvement I want to make right now, we only are considering one single type of tool, the get current date time tool. Remember, later on, we might have multiple different tools. So besides just get current date time, we're going to eventually support adoration to date time and set a reminder. And honestly, we're going to add in another one even after that. So using this pattern right here, where we have an if statement that's just checking for get current date time, not really going to scale too well. So to figure out what tool to run and actually run it, I'm going to make another helper function right above run tools. And I'm going to call it run tool. This is going to take in a tool name and an input to that tool. And then inside of here, this is where we are going to do a series of if statements or any kind of check to figure out which tool function we need to run and then actually run it and return the results. So if tool name is get current date time, Then I'm going to return, get current, date time, with star star, tool, input.

**VI [10:52]:** Được rồi, đó là cải tiến đầu tiên của chúng ta. Bây giờ là cải tiến thứ hai mà tôi muốn thực hiện: hiện tại, chúng ta mới chỉ xét một loại tool duy nhất là `get_current_datetime`. Hãy nhớ rằng về sau chúng ta có thể có nhiều tool khác nhau. Ngoài `get_current_datetime`, sau này chúng ta sẽ hỗ trợ thêm `add_duration_to_datetime` và `set_reminder`. Và thành thật mà nói, sau đó chúng ta còn thêm một tool khác nữa. Vì vậy, việc dùng mẫu code ngay tại đây — nơi chúng ta chỉ có một câu lệnh `if` kiểm tra `get_current_datetime` — sẽ không dễ mở rộng cho lắm. Do đó, để xác định cần chạy tool nào và thực thi nó, tôi sẽ tạo một hàm hỗ trợ khác ngay phía trên `run_tools` và đặt tên là `run_tool`. Hàm này sẽ nhận vào `tool_name` và `tool_input` cho tool đó. Bên trong hàm này, chúng ta sẽ viết một loạt câu lệnh `if` hoặc kiểm tra tương tự để xác định hàm tool nào cần chạy, sau đó thực thi nó và trả về kết quả. Vì vậy, nếu `tool_name` là `"get_current_datetime"`, thì tôi sẽ `return get_current_datetime(**tool_input)`.

> **EN [11:57]:** So now with this approach, if we ever add in additional tools, we can just put in additional if checks right here. So if tool name is whatever other tool we have, we can run that particular tool function. So we are going to very shortly come back to run tool and add in some additional tools in just a little bit. All right, so now to make use of that function, I'll come back down here. I'm going to indent that block right there to the try, the accept, and the tool results. I'm going to remove the if statement and then replace get current daytime right here with run tool. And I'm going to pass into it our tool request.name and tool request.input.

**VI [11:57]:** Với cách tiếp cận này, nếu sau này chúng ta thêm các tool mới, ta chỉ cần bổ sung thêm các nhánh kiểm tra `if` ngay tại đây. Tức là nếu `tool_name` khớp với bất kỳ tool nào khác mà chúng ta có, ta có thể chạy hàm tool tương ứng đó. Chỉ một chút nữa thôi chúng ta sẽ quay lại `run_tool` và bổ sung thêm vài tool nữa. Được rồi, giờ để sử dụng hàm đó, tôi sẽ quay xuống dưới đây. Tôi sẽ chỉnh lại thụt lề cho khối lệnh gồm `try`, `except` và `tool_result` ngay tại đó. Tôi sẽ xóa câu lệnh `if` đi rồi thay `get_current_datetime` ở đây bằng `run_tool`, và truyền vào đó `tool_request.name` cùng `tool_request.input`.

> **EN [12:36]:** There we go. Okay, so this was a little bit of a painful refactor, but this is our run tools function. No more changes required. It's going to work pretty well. And we've also got our run tool function put together, also working pretty well. So now the very last thing we need to do is go back down to our conversation function and make use of run tools. So here's our call to run tools right here. So run tools is now going to return our list of tool result blocks. So I get tool results. I'm going to add that into my conversation history. So add user message with messages and tool results. then outside of the while loop, so I'm making sure them outside of while I'll return the list of messages. And that's it. Okay, so now this run conversation function captures that entire loop that we discussed. So whenever we go into run conversation, we're going to call Claude, we're going to get back some assistant message.

**VI [12:36]:** Xong rồi đấy. Được rồi, đợt refactor này hơi vất vả một chút, nhưng đây chính là hàm `run_tools` của chúng ta. Không cần chỉnh sửa thêm gì nữa, nó sẽ hoạt động rất ổn. Và chúng ta cũng đã hoàn thiện hàm `run_tool`, cũng chạy rất trơn tru. Vậy nên việc cuối cùng chúng ta cần làm bây giờ là quay xuống hàm `run_conversation` và gọi sử dụng `run_tools`. Đây là chỗ gọi `run_tools` ngay tại đây. Giờ `run_tools` sẽ trả về danh sách các tool result block, tức là ta nhận được `tool_results`. Tôi sẽ thêm nó vào lịch sử hội thoại bằng cách gọi `add_user_message` với `messages` và `tool_results`. Sau đó ở bên ngoài vòng lặp `while` — tôi đảm bảo mình đặt nó ngoài `while` — tôi sẽ `return` danh sách `messages`. Vậy là xong. Bây giờ hàm `run_conversation` này đã bao trọn toàn bộ vòng lặp mà chúng ta đã thảo luận: mỗi khi đi vào `run_conversation`, chúng ta sẽ gọi Claude và nhận về một assistant message.

> **EN [13:35]:** If the assistant message is asking for any tools, then we're going to continue on past the if statement. We're going to run those tools, get the results, and add them in as a user message to our list of messages. Then we're going to go back up to the top of the while loop again, and call Claude another time with the list of tool results inside of those messages. And we're going to repeat this process over and over again until Claude doesn't ask for a tool use anymore. So now here's the point where hopefully everything's going to work. We'll do a quick test down here. So I'm going to make a list of messages. I'll add a user message to it. And I'm going to ask Claude to do something that's going to probably require two separate tool calls. So I'm going to ask Claude what the current time is in our hour, hour, minute format, and then same thing for second format. So in theory, Claude is probably going to break this up into two separate tool calls. I will then call run. conversation and passing the list messages. I'm going to rerun all the cells inside this notebook because we have now changed a tremendous amount, so we'll do a run all, and then we'll take a look at the response we get.

**VI [13:35]:** Nếu assistant message có yêu cầu gọi bất kỳ tool nào, chúng ta sẽ đi tiếp qua câu lệnh `if` đó. Chúng ta sẽ chạy các tool đó, lấy kết quả, và thêm chúng vào danh sách `messages` dưới dạng một user message. Sau đó, chúng ta quay lại đầu vòng lặp `while` và gọi Claude thêm một lần nữa kèm theo danh sách tool result nằm trong các message đó. Chúng ta sẽ lặp đi lặp lại quy trình này cho đến khi Claude không còn yêu cầu tool use nữa. Đến đây là lúc hy vọng mọi thứ sẽ hoạt động trơn tru. Chúng ta sẽ thử kiểm tra nhanh ngay bên dưới. Mình sẽ tạo một danh sách `messages`, thêm vào đó một user message, và yêu cầu Claude làm một việc có khả năng sẽ cần đến hai tool call riêng biệt. Cụ thể, mình sẽ hỏi Claude thời gian hiện tại theo định dạng giờ-giờ-phút, và tương tự với định dạng giây. Về lý thuyết, Claude có thể sẽ tách yêu cầu này thành hai tool call riêng biệt. Tiếp theo, mình sẽ gọi `run conversation` và truyền danh sách `messages` vào. Mình sẽ chạy lại toàn bộ các cell trong notebook này vì chúng ta vừa thay đổi rất nhiều thứ, nên mình sẽ chạy tất cả (Run All) rồi cùng xem phản hồi nhận được.

> **EN [14:40]:** So it looks like it definitely is the right answer right here, but I want to take a look at the list of messages to really understand what is happening. So initially, we have our user message. We then get the initial response back from Claude. It has a text block and a tool use block. So once again, a message with multiple blocks inside of it. And this is why it's so critical now to make sure that all of our code will correctly handle multiple different blocks. Inside this first message, we have a tool use block where Claude is trying to get the current time in our minute format. We then respond with a tool result. And then here's the interesting part. Claude then decides to make a second tool call back to us. So in the second tool call, we don't have a text part anymore, once again highlighting the importance of correctly handling multiple different tool parts inside of a single message. Inside this second message, we've now got a tool use block. Claude is now going to try to call get current daytime in seconds format. We then send the result back to Claude, and then we get a final response from Claude that has just a text block that says, here's the answer to your original query. So this is a perfect result that definitely highlights every

**VI [14:40]:** Có vẻ đây chính xác là câu trả lời đúng rồi, nhưng mình muốn xem kỹ danh sách `messages` để thực sự hiểu chuyện gì đang diễn ra. Ban đầu, chúng ta có user message. Sau đó, chúng ta nhận được phản hồi đầu tiên từ Claude, bao gồm một text block và một tool use block — một lần nữa lại là một message có nhiều block bên trong. Đây là lý do vì sao việc đảm bảo toàn bộ code của chúng ta xử lý đúng nhiều block khác nhau lại quan trọng đến vậy. Trong message đầu tiên này, có một tool use block mà ở đó Claude đang tìm cách lấy thời gian hiện tại theo định dạng phút. Sau đó, chúng ta phản hồi lại bằng một tool result. Và đây mới là phần thú vị: Claude quyết định thực hiện tiếp một tool call thứ hai gửi về cho chúng ta. Ở lần gọi thứ hai này, không còn phần text nào nữa, điều này một lần nữa nhấn mạnh tầm quan trọng của việc xử lý đúng nhiều phần tool khác nhau trong cùng một message. Bên trong message thứ hai này, chúng ta có một tool use block; lúc này Claude đang thử gọi `get current daytime` theo định dạng giây. Sau đó, chúng ta gửi kết quả trở lại cho Claude, và nhận được phản hồi cuối cùng từ Claude chỉ có một text block nói rằng: đây là câu trả lời cho câu hỏi ban đầu của bạn. Đây thực sự là một kết quả hoàn hảo, thể hiện rõ nét từng

> **EN [15:43]:** step that we just went through. The entire process of running our conversation until we have a response that is not asking for tool use. And inside of our run tools function, the importance of taking a look at all the different blocks we get back, pulling out just the tool use blocks, and then running a tool for each of those blocks, formulating the response into a tool result, and then sending all the different tool results back into Claude. This video has been long and probably rather confusing, but we've now got an excellent example of multi-turn tool calling. So now the last thing for us to do inside of this project is make sure that we can support multiple different tools. We need to add and support for the adoration to daytime tool and the set reminder tool as well.

**VI [15:43]:** bước mà chúng ta vừa đi qua: toàn bộ quy trình chạy hội thoại cho đến khi có được một phản hồi không còn yêu cầu tool use nữa. Và trong hàm `run tools`, điều quan trọng là phải kiểm tra tất cả các block nhận về, tách riêng các tool use block ra, chạy tool tương ứng cho từng block đó, đóng gói phản hồi thành một tool result, rồi gửi toàn bộ các tool result khác nhau trở lại cho Claude. Video này khá dài và có lẽ hơi khó hiểu một chút, nhưng giờ đây chúng ta đã có một ví dụ xuất sắc về **multi-turn tool calling** (gọi tool qua nhiều lượt). Việc cuối cùng chúng ta cần làm trong dự án này là đảm bảo có thể hỗ trợ nhiều tool khác nhau. Chúng ta cũng cần thêm phần hỗ trợ cho tool `adoration to daytime` và tool `set reminder` nữa.
