# 6.6 — Sending tool results
**Tiêu đề (VI):** Gửi kết quả tool
- **Khóa học:** Building with the Claude API · **Chương 6:** Tool use with Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287752
- **Bản tiếng Anh nguyên gốc:** [`06-sending-tool-results.en.md`](./06-sending-tool-results.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> 00:00

**VI:** 00:00

> **EN:**
> 09:22

**VI:** 09:22

> **EN:**
> After Claude requests a tool call, you need to execute the function and send the results back. This completes the tool use workflow by providing Claude with the information it requested.

**VI:** Sau khi Claude yêu cầu một tool call, bạn cần thực thi hàm đó và gửi lại kết quả. Bước này hoàn tất quy trình tool use bằng cách cung cấp cho Claude thông tin mà nó đã yêu cầu.

## Running the Tool Function
## Chạy hàm tool

> **EN:**
> When Claude responds with a tool use block, you extract the input parameters and call your function. Here's how to access the tool parameters:

**VI:** Khi Claude phản hồi bằng một tool use block, bạn trích xuất các tham số đầu vào và gọi hàm của mình. Dưới đây là cách truy cập các tham số của tool:

```
response.content[1].input
```

> **EN:**
> This gives you a dictionary of the arguments Claude wants to pass to your function. Since your function expects keyword arguments rather than a dictionary, you use Python's unpacking syntax:

**VI:** Thao tác này trả về một dictionary chứa các đối số mà Claude muốn truyền vào hàm của bạn. Vì hàm của bạn nhận keyword arguments (đối số từ khóa) thay vì một dictionary, bạn hãy dùng cú pháp giải nén (unpacking) của Python:

```
get_current_datetime(**response.content[1].input)
```

## Tool Result Block
## Tool Result Block

> **EN:**
> After running the tool function, you need to send the results back to Claude using a tool result block. This block goes inside a user message and tells Claude what happened when you executed the tool.

**VI:** Sau khi chạy hàm tool, bạn cần gửi lại kết quả cho Claude bằng một tool result block. Block này nằm bên trong một user message (tin nhắn người dùng) và cho Claude biết điều gì đã xảy ra khi bạn thực thi tool.

> **EN:**
> The tool result block has several important properties:

**VI:** Tool result block có một số thuộc tính quan trọng:

> **EN:**
> - tool_use_id - Must match the id of the ToolUse block that this ToolResult corresponds to

**VI:** - tool_use_id - Phải khớp với id của block ToolUse tương ứng với ToolResult này

> **EN:**
> - content - Output from running your tool, serialized as a string

**VI:** - content - Kết quả đầu ra khi chạy tool của bạn, được tuần tự hóa (serialize) thành một chuỗi

> **EN:**
> - is_error - True if an error occurred

**VI:** - is_error - True nếu có lỗi xảy ra

## Handling Multiple Tool Calls
## Xử lý nhiều Tool Call

> **EN:**
> Claude can request multiple tool calls in a single response. For example, if a user asks "What's 10 + 10 and what's 30 + 30?", Claude might respond with two separate ToolUse blocks.

**VI:** Claude có thể yêu cầu nhiều tool call trong cùng một phản hồi. Ví dụ, nếu người dùng hỏi "10 + 10 bằng bao nhiêu và 30 + 30 bằng bao nhiêu?", Claude có thể phản hồi bằng hai block ToolUse riêng biệt.

> **EN:**
> Each tool call gets a unique ID, and you must match these IDs when sending back results. This ensures Claude knows which result corresponds to which request, even if the results arrive in a different order.

**VI:** Mỗi tool call có một ID duy nhất, và bạn phải đối khớp các ID này khi gửi lại kết quả. Điều này đảm bảo Claude biết kết quả nào tương ứng với yêu cầu nào, ngay cả khi các kết quả được gửi về theo thứ tự khác.

## Building the Follow-up Request
## Xây dựng yêu cầu tiếp theo

> **EN:**
> Your follow-up request to Claude must include the complete conversation history plus the new tool result. Here's the structure:

**VI:** Yêu cầu tiếp theo bạn gửi cho Claude phải bao gồm toàn bộ lịch sử hội thoại cùng với kết quả tool mới. Cấu trúc như sau:

```
messages.append({
"role": "user",
"content": [{
"type": "tool_result",
"tool_use_id": response.content[1].id,
"content": "15:04:22",
"is_error": False
}]
})
```

> **EN:**
> The complete message history now contains:

**VI:** Lịch sử tin nhắn đầy đủ lúc này bao gồm:

> **EN:**
> - Original user message

**VI:** - Tin nhắn gốc của người dùng (user message)

> **EN:**
> - Assistant message with tool use block

**VI:** - Tin nhắn của assistant kèm theo tool use block

> **EN:**
> - User message with tool result block

**VI:** - Tin nhắn của user kèm theo tool result block

## Making the Final Request
## Gửi yêu cầu cuối cùng

> **EN:**
> When sending the follow-up request, you must still include the tool schema even though you're not expecting Claude to make another tool call. Claude needs the schema to understand the tool references in your conversation history.

**VI:** Khi gửi yêu cầu tiếp theo, bạn vẫn phải đính kèm tool schema ngay cả khi không kỳ vọng Claude thực hiện thêm tool call nào nữa. Claude cần schema này để hiểu các tham chiếu đến tool trong lịch sử hội thoại của bạn.

```
client.messages.create(
model=model,
max_tokens=1000,
messages=messages,
tools=[get_current_datetime_schema]
)
```

> **EN:**
> Claude will then respond with a final message that incorporates the tool results into a natural response for the user. The tool use workflow is now complete - you've successfully enabled Claude to access real-time information through your custom function.

**VI:** Sau đó, Claude sẽ phản hồi bằng một tin nhắn cuối cùng kết hợp kết quả của tool thành câu trả lời tự nhiên cho người dùng. Quy trình tool use đến đây là hoàn tất - bạn đã giúp Claude truy cập được thông tin thời gian thực thông qua hàm tùy chỉnh của mình.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** On to step four, where we run the tool function that Claude requested us to run. Remember, in the last step, we got back a response from Claude, that included a tool use block. Let's print that out inside of our notebook really quickly. So back over here, remember we've got this response variable, I'm going to go down, create a new cell, and print out response. Now inside of here, we get back a message that has a content property, and the second block inside that list is a tool use block. So to access that thing, I would do response content at one. Then inside of here, we're given a input field. This is the input or the arguments that Claude is requesting that we pass into the get current date time function. So to get that dictionary right there, we would chain on a dot input.

**VI [00:00]:** Chúng ta chuyển sang bước bốn, nơi bạn chạy hàm tool mà Claude yêu cầu thực thi. Nhớ lại ở bước trước, chúng ta nhận được một phản hồi từ Claude có chứa tool use block. Hãy in nhanh nó ra trong notebook nhé. Quay lại đây, chúng ta có biến response này, mình sẽ xuống dưới, tạo một cell mới và in response ra. Bên trong này, chúng ta nhận được một message có thuộc tính content, và block thứ hai trong danh sách đó là một tool use block. Để truy cập block này, mình sẽ lấy response content ở vị trí 1. Bên trong đó có một trường input. Đây chính là phần đầu vào hay các đối số mà Claude yêu cầu chúng ta truyền vào hàm get current date time. Vậy để lấy được dictionary đó, chúng ta nối thêm .input.

> **EN [00:43]:** Now when we add on the dot input, you might end up getting a type error here. We're going to ignore type errors just in this video when we're going to come back very, very quickly and fix all the type errors. But just so you know, if you see any type errors in this video, totally fine. Just ignore them for right now. So now our goal is to take this dictionary right here and provide it to our get current date time function. Just one thing to be aware of here. Remember our get get current date time function. defined back up here doesn't take in a dictionary. It takes in a keyword argument of date format. So to convert that dictionary into a list of keyword arguments and apply them to the function, here's what we would do. I'm going to call it get current date time star star and the response content one input.

**VI [00:43]:** Lúc này khi bạn thêm .input vào, có thể bạn sẽ thấy một lỗi kiểu dữ liệu (type error) ở đây. Chúng ta sẽ tạm bỏ qua các lỗi kiểu trong video này và sẽ quay lại sửa toàn bộ ngay sau đây rất nhanh thôi. Nhưng mình nói trước để bạn biết, nếu thấy lỗi kiểu dữ liệu nào trong video này thì hoàn toàn bình thường nhé. Cứ tạm bỏ qua chúng lúc này. Bây giờ mục tiêu của chúng ta là lấy dictionary này và truyền vào hàm get current date time. Chỉ có một điểm cần lưu ý ở đây: hãy nhớ rằng hàm get current date time mà chúng ta định nghĩa ở phía trên không nhận vào một dictionary, mà nhận một keyword argument là date format. Do đó, để chuyển dictionary đó thành danh sách các keyword arguments và truyền vào hàm, đây là cách chúng ta sẽ làm: mình sẽ gọi hàm get current date time với dấu ** (star star) cùng với response content ở vị trí 1 chấm input.

> **EN [01:25]:** And now if I run that, I'll get back my current date time in the real world. So for me, it's 241 or 1441. Besides the type error that we need to fix up, that ended up being pretty easy. So let's now move on to step five. So in step five, we are now going to send a follow-up request back to Claude. This request is going to include our full conversation history. So we'll have our original user message. It'll have the assistant message that we just processed with a tool use block. And now we are going to append onto the very end another user message. This user message is going to have a new kind of block that we have not seen before called the tool result block. Let me tell you about how this block works. The tool result block is going to be placed inside of a user message. The tool result is going to contain the result of running a tool. So we're essentially taking whatever we get back from the tool function that we just called and we are feeding it right back into Claude. The tool result block is going to have a couple of different keys inside of it. And it's important for you to understand exactly what these keys are doing.

**VI [01:25]:** Và bây giờ khi chạy đoạn mã đó, mình sẽ nhận lại ngày giờ hiện tại theo thời gian thực. Ở chỗ mình hiện tại là 2 giờ 41 phút hoặc 14:41. Ngoài lỗi kiểu dữ liệu cần sửa lại sau, bước vừa rồi hóa ra khá đơn giản phải không. Bây giờ hãy chuyển sang bước năm. Ở bước năm, chúng ta sẽ gửi một yêu cầu tiếp theo (follow-up request) lại cho Claude. Yêu cầu này sẽ bao gồm toàn bộ lịch sử hội thoại của chúng ta. Tức là sẽ có tin nhắn gốc của người dùng, tin nhắn của assistant mà chúng ta vừa xử lý có chứa tool use block, và giờ chúng ta sẽ nối thêm vào cuối cùng một tin nhắn người dùng nữa. Tin nhắn người dùng này sẽ chứa một loại block mới mà chúng ta chưa từng thấy trước đây, gọi là tool result block. Để mình giải thích cách hoạt động của block này. Tool result block sẽ được đặt bên trong một tin nhắn người dùng. Tool result sẽ chứa kết quả của việc chạy một tool. Về cơ bản, chúng ta lấy bất cứ kết quả nào trả về từ hàm tool vừa gọi và đưa ngược lại cho Claude. Tool result block sẽ có một vài key khác nhau bên trong, và điều quan trọng là bạn phải hiểu chính xác từng key này dùng để làm gì.

> **EN [02:22]:** The first one is probably the trickiest to understand, the tool use ID. So let me very quickly tell you what the tool use ID is all about. I want you to imagine for just a moment that we create a new tool called calculator. And this tool is meant to evaluate a math expression. And then maybe a user sends in a message of something like, what's 10 plus 10? Also, what's 30 plus 30? In this case, Claude might want to make two separate calls to the calculator tool. One call to solve 10 plus 10 and a second to solve 30 plus 30. To do so, Claude will respond with an assistant message that has multiple tool use blocks inside of it. So we might have tool use block one right here, where the expression that we need to evaluate is 10 plus 10. And then in the second, we might have an expression of 30 plus 30. We would then execute our calculator tool twice, once for this expression and once for this expression. And then we would send a follow request back to Claude. Inside of our follow request, we would add in a user message that has two separate tool result blocks. So we'd have to result one and to result two. Now when we send these back into Claude, Claude needs to be able to figure out which result belongs with which

**VI [02:22]:** Key đầu tiên có lẽ là thứ khó hiểu nhất: tool use ID. Hãy để mình giải thích thật nhanh tool use ID là gì. Bạn hãy thử tưởng tượng trong giây lát rằng chúng ta tạo một tool mới tên là calculator, dùng để tính giá trị một biểu thức toán học. Sau đó giả sử người dùng gửi vào một tin nhắn kiểu như: 10 cộng 10 bằng bao nhiêu? Và 30 cộng 30 bằng bao nhiêu? Trong trường hợp này, Claude có thể muốn thực hiện hai lệnh gọi riêng biệt tới tool calculator: một lần để tính 10 cộng 10 và lần thứ hai để tính 30 cộng 30. Để làm vậy, Claude sẽ phản hồi bằng một tin nhắn của assistant có nhiều tool use block bên trong. Chúng ta có thể có tool use block thứ nhất ở đây với biểu thức cần tính là 10 cộng 10, và ở block thứ hai là biểu thức 30 cộng 30. Sau đó chúng ta sẽ thực thi tool calculator hai lần, một lần cho biểu thức này và một lần cho biểu thức kia. Tiếp theo, chúng ta gửi một yêu cầu tiếp theo lại cho Claude. Trong yêu cầu tiếp theo đó, chúng ta sẽ thêm một tin nhắn người dùng chứa hai tool result block riêng biệt: tool result một và tool result hai. Lúc này khi chúng ta gửi lại cho Claude, Claude cần xác định được kết quả nào thuộc về

> **EN [03:27]:** request. So we've got request one and request two, and then result one and result two. Claude doesn't want to just rely upon these things being ordered in the same order. Instead, it's going to make use of IDs. So inside the original tool use, we have an ID up here of AB3. And then in a second, we have the ID of PO9. Inside of our follow-up request, we send back to Claude. We need to make sure that the ID, so we put down here, match up with the output. So in other words, PO9. being tied to 30 plus 30, then we would want to make sure that we have P09 tied to 60 down here. And likewise, AB3 with 10 plus 10, we'd want to have that tied to AB3 with an output of 20. So that's what the tool use ID is all about. It helps us tie tool use requests to tool result outputs. The other properties on here that you need to be aware of is content, so asking me whatever output you get from your tool function. Even if your tool function will return something like a number or a dictionary or a list, you're just going to turn it into a string, usually by just converting into plain JSON. And then finally, optionally, we can

**VI [03:27]:** yêu cầu nào. Chúng ta có yêu cầu một và yêu cầu hai, rồi kết quả một và kết quả hai. Claude không muốn chỉ dựa vào việc chúng được sắp xếp theo đúng thứ tự như nhau. Thay vào đó, nó sử dụng các ID. Vì vậy trong tool use ban đầu, chúng ta có một ID ở trên này là AB3, và ở block thứ hai có ID là PO9. Trong yêu cầu tiếp theo gửi lại cho Claude, chúng ta cần đảm bảo các ID đặt ở dưới này khớp với kết quả đầu ra tương ứng. Nói cách khác, PO9 gắn với 30 cộng 30 thì ở dưới này chúng ta phải gắn P09 với 60. Tương tự, AB3 gắn với 10 cộng 10 thì ở dưới chúng ta cũng gắn AB3 với đầu ra là 20. Đó chính là vai trò của tool use ID: nó giúp gắn kết các yêu cầu tool use với đầu ra tool result. Thuộc tính khác ở đây mà bạn cần biết là content — tức là bất kỳ kết quả đầu ra nào bạn nhận được từ hàm tool. Ngay cả khi hàm tool của bạn trả về một số, một dictionary hay một list, bạn vẫn phải chuyển nó thành chuỗi, thường là bằng cách chuyển sang chuỗi JSON thuần túy. Và cuối cùng, tùy chọn, chúng ta có thể

> **EN [04:30]:** also put in an is-air field. If anything goes wrong with running your tool function, you will set this to be true. By default, it's always going to be false. Now that we have a better idea of what this tool result block is all about, I want to give you a quick reminder of what we need to do next. So we just got back an assistant message from Claude that asked us to run a tool. We know that was asking us to run a tool because it had a tool use block inside of it. We then executed our tool with the provided arguments. So now that we have the result of the tool function, we need to make a follow-up request back to Claude. Inside of this request, we're going to include our full message history. So it's going to be our original user message, the assistant message with a tool use block inside of it. And now we are going to append in one additional message, a user message, that has a tool-result block.

**VI [04:30]:** thêm vào trường is_error nữa. Nếu có bất kỳ sự cố nào xảy ra khi chạy hàm tool, bạn sẽ đặt giá trị này thành true. Mặc định nó luôn là false. Giờ khi đã hiểu rõ hơn về tool result block rồi, mình muốn nhắc nhanh lại bước tiếp theo chúng ta cần làm. Chúng ta vừa nhận được một tin nhắn từ assistant của Claude yêu cầu chạy một tool. Chúng ta biết đó là yêu cầu chạy tool vì bên trong có chứa một tool use block. Sau đó chúng ta đã thực thi tool với các đối số được cung cấp. Vậy nên giờ đã có kết quả của hàm tool, chúng ta cần gửi một yêu cầu tiếp theo lại cho Claude. Trong yêu cầu này, chúng ta sẽ đưa vào toàn bộ lịch sử tin nhắn: gồm tin nhắn gốc của người dùng, tin nhắn của assistant có chứa tool use block bên trong, và giờ chúng ta nối thêm một tin nhắn nữa — một tin nhắn người dùng có chứa tool result block.

> **EN [05:16]:** That's what we just discussed. So it's this thing right here. Inside of this tool result block, it's going to have the result of the actual function call. So let's now go back over to our notebook and we're going to get our list of messages and add in this new user message with the tool result block inside of it. All right, so back inside of my notebook, I'm going to get my list of messages. I'm going to append in a new message that has a role of user. And then a content list that will contain just one block, it's going to have a tool result block. So we'll give it a type of tool underscore result. a tool use ID that matches the ID of this tool use block right here. To get access to that ID right there, we will refer to response content 1.ID.

**VI [05:16]:** Đó chính là phần chúng ta vừa thảo luận — chính là khối ngay tại đây. Bên trong tool result block (khối kết quả công cụ) này sẽ chứa kết quả của lời gọi hàm thực tế. Giờ hãy quay lại notebook của chúng ta, lấy danh sách messages và thêm một user message mới có chứa tool result block ở bên trong. Được rồi, quay lại notebook, tôi sẽ lấy danh sách messages của mình, sau đó thêm vào một message mới có role là `user`, cùng với một danh sách `content` chỉ chứa đúng một block là tool result block. Chúng ta sẽ đặt `type` của nó là `tool_result`, và `tool use ID` khớp với ID của tool use block ngay tại đây. Để truy cập vào ID đó, chúng ta sẽ tham chiếu tới `response content 1.ID`.

> **EN [06:06]:** And when I put that in, I'm going to once again get a type error. Remember, we are toiliocave type errors for right now. We're going to ignore it and we'll fix it up very shortly. I'll then add in some content. So that's going to be the result of calling my function right here. So I'm going to assign the result of calling get current daytime to how about just result. You're going to rerun that. And then I'll refer to content result. And then finally, when we ran this function, there was no error. So I'll put in is error false, not strictly necessary, because that is the default, but I'll put it in there. Anyways, Okay, so now that we have updated our list of messages, I'm going to print out the list. just to make sure we are doing everything correctly. So now we have our entire conversation history here. We have the original user request. We've got Claude's request for us to use a tool. And now we have appended in a new user message that has a tool result block inside of it. So now the last thing you need to do is take this list of messages and send it

**VI [06:06]:** Và khi thêm dòng đó vào, tôi lại gặp một lỗi type error nữa. Hãy nhớ rằng hiện tại chúng ta tạm chấp nhận các lỗi type error này — cứ bỏ qua trước và sẽ sửa lại ngay sau đây. Tiếp theo, tôi sẽ thêm phần `content`. Đây sẽ là kết quả từ việc gọi hàm của tôi ngay tại đây. Vì vậy, tôi sẽ gán kết quả khi gọi hàm get current datetime cho biến `result`, rồi chạy lại cell đó. Sau đó, tôi sẽ truyền `result` vào phần `content`. Và cuối cùng, khi chạy hàm này thì không có lỗi nào xảy ra, nên tôi sẽ đặt `is error` là `false` — thực ra không bắt buộc vì đó là giá trị mặc định, nhưng tôi vẫn cứ thêm vào. Được rồi, giờ chúng ta đã cập nhật xong danh sách messages, tôi sẽ in danh sách này ra chỉ để chắc chắn mình đang làm đúng mọi thứ. Vậy là bây giờ chúng ta đã có toàn bộ lịch sử hội thoại ở đây: yêu cầu ban đầu của người dùng, yêu cầu sử dụng công cụ từ phía Claude, và bây giờ là user message mới được nối thêm vào với tool result block bên trong. Việc cuối cùng bạn cần làm là lấy danh sách messages này và gửi nó

> **EN [07:08]:** back into Claude. I'm going to add in another code cell down here at the bottom. And once again, call Claude messages create with my model max_tokens. the list of messages. And then whenever we make a follow up request that includes some tool use, we need to also include the original tool schema. Even though we are not probably going to use any tools here, we still have to tell Claude about the existence of this tool because we are referring to it inside of the tool use block right here and the tool result block right here as well. So we need to make sure that we still include our list of tools, which would be a list of get current date time schema. And that should be it. So now let's run this. And we should see a final response out of Claude. And so there it is right there. Here's our final response. We have a text block that says the current time is 1504.

**VI [07:08]:** trở lại cho Claude. Tôi sẽ thêm một code cell khác ở phía dưới cùng đây, và một lần nữa gọi hàm tạo message của Claude (`messages.create`) với `model`, `max_tokens` và danh sách `messages`. Lưu ý rằng mỗi khi gửi một yêu cầu tiếp theo (follow-up request) có chứa tool use, chúng ta cũng cần gửi kèm tool schema ban đầu. Dù có thể ở bước này chúng ta sẽ không gọi thêm công cụ nào nữa, chúng ta vẫn phải cho Claude biết về sự tồn tại của công cụ này vì nó đang được tham chiếu bên trong cả tool use block lẫn tool result block ngay tại đây. Vì vậy, hãy đảm bảo vẫn truyền vào danh sách `tools`, tức là danh sách chứa `get current date time schema`. Vậy là xong, giờ hãy chạy cell này và chúng ta sẽ thấy phản hồi cuối cùng từ Claude. Đây rồi, phản hồi cuối cùng của chúng ta đã hiện ra: một text block thông báo thời gian hiện tại là 15:04.

> **EN [08:01]:** Well, that is a successful tool call. So we've gone through the entire process. Let's do a very quick review. So everything began with us writing out a tool function and then writing a tool schema to describe it. The goal of the tool schema was to help Claude understand the different tools available to it and how to actually call those different tools. We have to include that tool schema with every request that we make from here on out. So that's why I'm showing it right here and down here as well. When Claude responded to us, it sent back an assistant message that had two separate blocks inside of it. So a text block right here and a tool use block right here. The text block is intended to be displayed to a user, so the user understands what's going on. And the tool use block includes some information about a tool that Claude wants to call. So it includes the name of the tool it wants to call along with some input arguments to it. Then on our server, we executed the tool function, and then we sent a follow-up request back to Claude. The follow-up request included the entire conversation history, along with the list of tool schemas as well. The final message inside of our request was a user message, then included a tool result block. The tool

**VI [08:01]:** Vậy là chúng ta đã thực hiện thành công một tool call và đi trọn vẹn cả quy trình. Hãy cùng ôn lại thật nhanh nhé. Mọi thứ bắt đầu từ việc chúng ta viết một hàm công cụ (tool function), sau đó viết một tool schema để mô tả hàm đó. Mục đích của tool schema là giúp Claude hiểu được những công cụ nào đang sẵn có và cách để gọi chúng. Từ bước đó trở đi, chúng ta phải gửi kèm tool schema này trong mọi yêu cầu mà mình tạo ra — đó là lý do tôi hiển thị nó ngay tại đây và cả ở dưới đây nữa. Khi Claude phản hồi lại, nó trả về một assistant message gồm hai block riêng biệt bên trong: một text block ngay tại đây và một tool use block ở đây. Text block dùng để hiển thị cho người dùng, giúp họ hiểu chuyện gì đang diễn ra. Còn tool use block chứa thông tin về công cụ mà Claude muốn gọi, bao gồm tên công cụ cùng các đối số đầu vào cho công cụ đó. Sau đó, trên server của mình, chúng ta thực thi hàm công cụ rồi gửi một yêu cầu tiếp theo trở lại cho Claude. Yêu cầu tiếp theo này bao gồm toàn bộ lịch sử hội thoại cùng với danh sách các tool schema. Message cuối cùng trong yêu cầu là một user message có chứa tool result block. Tool

> **EN [09:04]:** result block is used to inform Claude about the result of running some tool function. So inside this block, we put the current time, which is what Claude was really asking for. then Claude sent us one final result that was just an assistant message with only a text block. And it made use of the input that we fed into it through this tool result block.

**VI [09:04]:** result block được dùng để thông báo cho Claude về kết quả sau khi chạy một hàm công cụ nào đó. Bên trong block này, chúng ta đã đưa vào thời gian hiện tại — chính là thông tin mà Claude đang thực sự yêu cầu. Sau đó, Claude gửi lại cho chúng ta kết quả cuối cùng, chỉ là một assistant message với duy nhất một text block, và nó đã sử dụng dữ liệu đầu vào mà chúng ta cung cấp thông qua tool result block này.
