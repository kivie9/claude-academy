# 5.7 — Multi-Turn conversations with tools
**Tiêu đề (VI):** Hội thoại nhiều lượt với tool
- **Khóa học:** Claude with Amazon Bedrock · **Chương 5:** Tool use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276759
- **Bản tiếng Anh nguyên gốc:** [`07-multi-turn-conversations-with-tools.en.md`](./07-multi-turn-conversations-with-tools.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Building multi-turn conversations with tool use requires handling different response types from Claude. When Claude responds, it might need to use a tool, or it might provide a direct answer. Your code needs to handle both scenarios gracefully.

**VI:** Việc xây dựng các cuộc hội thoại nhiều lượt (multi-turn) có tích hợp tool use đòi hỏi bạn phải xử lý được nhiều kiểu phản hồi khác nhau từ Claude. Khi Claude trả lời, mô hình có thể cần sử dụng một tool hoặc có thể đưa ra câu trả lời trực tiếp. Code của bạn cần xử lý mượt mà cả hai trường hợp này.

## The Problem with Simple Tool Integration
## Vấn đề khi tích hợp tool một cách đơn giản

> **EN:**
> If you just add tool results to every conversation, you'll run into issues. When Claude answers a simple question like "What is 1+1?", it doesn't need any tools. But if your code always tries to process tool results, you'll end up adding empty messages to your conversation history.

**VI:** Nếu bạn cứ mặc định thêm kết quả của tool vào mọi cuộc hội thoại, bạn sẽ gặp rắc rối. Khi Claude trả lời một câu hỏi đơn giản như "1+1 bằng mấy?", mô hình không cần dùng bất kỳ tool nào. Nhưng nếu code của bạn lúc nào cũng cố xử lý kết quả tool, bạn sẽ vô tình thêm các tin nhắn rỗng vào lịch sử hội thoại.

> **EN:**
> The solution is to check the `stop_reason` that comes back with every Claude response. This tells you why Claude stopped generating - whether it finished naturally or because it wants to use a tool.

**VI:** Giải pháp là kiểm tra trường `stop_reason` đi kèm trong mỗi phản hồi của Claude. Trường này cho bạn biết lý do Claude dừng sinh nội dung — là do mô hình đã hoàn thành câu trả lời một cách tự nhiên hay vì nó muốn sử dụng một tool.

## Stop Reasons
## Các lý do dừng (Stop Reasons)

> **EN:**
> Claude can stop for several reasons:

**VI:** Claude có thể dừng vì một số lý do sau:

> **EN:**
> - `"tool_use"` - The model wants to call a tool

**VI:** - `"tool_use"` - Mô hình muốn gọi một tool

> **EN:**
> - `"end_turn"` - Model finished generating its response

**VI:** - `"end_turn"` - Mô hình đã sinh xong phản hồi

> **EN:**
> - `"max_tokens"` - Hit the output limit

**VI:** - `"max_tokens"` - Đã chạm giới hạn token đầu ra

> **EN:**
> - `"stop_sequence"` - Encountered a stop sequence you provided

**VI:** - `"stop_sequence"` - Gặp chuỗi dừng (stop sequence) mà bạn đã cung cấp

## Improving the Chat Function
## Cải thiện hàm chat

> **EN:**
> First, update your chat function to return more information. Instead of just returning text and parts separately, return a dictionary with everything you need:

**VI:** Trước tiên, hãy cập nhật hàm chat để trả về nhiều thông tin hơn. Thay vì chỉ trả về riêng lẻ phần văn bản và các parts, hãy trả về một dictionary chứa đầy đủ mọi thứ bạn cần:

```
def chat(messages, tools=None, system=None, **kwargs):
# ... existing code ...

return {
"parts": parts,
"stop_reason": response["stopReason"],
"text": "\n".join([p["text"] for p in parts if "text" in p])
}
```

> **EN:**
> This approach extracts all text content from the response parts, which is more robust than assuming the first part is always text.

**VI:** Cách tiếp cận này trích xuất toàn bộ nội dung văn bản từ các phần của phản hồi, giúp xử lý chắc chắn hơn so với việc mặc định phần đầu tiên luôn là văn bản.

## Building a Conversation Loop
## Xây dựng vòng lặp hội thoại

> **EN:**
> Create a function that handles the full conversation flow:

**VI:** Tạo một hàm xử lý toàn bộ luồng hội thoại:

```
def run_conversation(messages):
while True:
result = chat(messages, tools=[get_current_datetime_schema])

add_assistant_message(messages, result["parts"])
print(result["text"])

if result["stop_reason"] != "tool_use":
break

tool_result_parts = run_tools(result["parts"])
add_user_message(messages, tool_result_parts)

return messages
```

> **EN:**
> This loop continues until Claude stops for a reason other than tool use. Each iteration:

**VI:** Vòng lặp này tiếp tục chạy cho đến khi Claude dừng vì một lý do khác ngoài tool use. Ở mỗi lần lặp, hàm sẽ:

> **EN:**
> - Sends the current messages to Claude

**VI:** - Gửi danh sách tin nhắn hiện tại tới Claude

> **EN:**
> - Adds Claude's response to the message history

**VI:** - Thêm phản hồi của Claude vào lịch sử tin nhắn

> **EN:**
> - Checks if Claude wants to use a tool

**VI:** - Kiểm tra xem Claude có muốn sử dụng tool hay không

> **EN:**
> - If so, runs the tools and adds results back to the conversation

**VI:** - Nếu có, chạy các tool và thêm kết quả trở lại cuộc hội thoại

> **EN:**
> - If not, exits the loop

**VI:** - Nếu không, thoát khỏi vòng lặp

## Testing the Implementation
## Kiểm thử phần triển khai

> **EN:**
> This approach handles both tool-requiring and simple questions:

**VI:** Cách làm này xử lý tốt cả những câu hỏi cần dùng tool lẫn những câu hỏi đơn giản:

```
# Tool-requiring question
messages = []
add_user_message(messages, "What time is it?")
run_conversation(messages)

# Simple question
messages = []
add_user_message(messages, "What is 1+1?")
run_conversation(messages)
```

> **EN:**
> For time questions, Claude will use the datetime tool. For math questions, it responds directly without any tool calls. The conversation loop adapts automatically based on Claude's stop reason.

**VI:** Với các câu hỏi về thời gian, Claude sẽ sử dụng tool datetime. Còn với các câu hỏi toán học, mô hình sẽ trả lời trực tiếp mà không thực hiện bất kỳ tool call nào. Vòng lặp hội thoại sẽ tự động thích ứng dựa trên stop reason của Claude.

> **EN:**
> This pattern scales well when you add more tools - the same loop handles any combination of tool use and direct responses, making your conversational AI more robust and natural.

**VI:** Mẫu thiết kế này mở rộng rất tốt khi bạn bổ sung thêm nhiều tool — cùng một vòng lặp đó có thể xử lý mọi tổ hợp giữa tool use và phản hồi trực tiếp, giúp hệ thống AI hội thoại của bạn ổn định và tự nhiên hơn.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The next thing I want to show you is how to have a long running conversation that includes tool use you'll notice that I collapsed the cell that has our run tools implementation just make things a little bit easier to read. Now as we saw at the end of last video right now everything works just fine, but I want you to notice what happens if I change the original query right here and if I instead say something like what is one plus one. So if I run that I will get back it responds really quickly. I'll then add in the result of running tools to messages and print out messages and let's see what happens. So in this scenario we got back a response from the assistant that did not include any tool use requests. So we kind of erroneously added in this completely empty message right here.

**VI [00:00]:** Tiếp theo, tôi muốn hướng dẫn bạn cách duy trì một cuộc hội thoại kéo dài nhiều lượt có tích hợp tool use. Bạn sẽ thấy tôi đã thu gọn cell chứa phần triển khai `run_tools` để màn hình dễ theo dõi hơn một chút. Như chúng ta đã thấy ở cuối video trước, hiện tại mọi thứ đều hoạt động ổn thỏa, nhưng hãy để ý điều gì xảy ra nếu tôi thay đổi câu truy vấn ban đầu ngay tại đây, ví dụ chuyển sang hỏi "1 cộng 1 bằng mấy?". Khi chạy thử, tôi nhận được phản hồi rất nhanh. Sau đó tôi thêm kết quả chạy tool vào messages rồi in messages ra, hãy xem chuyện gì xảy ra. Trong tình huống này, chúng ta nhận được phản hồi từ assistant mà không hề có bất kỳ yêu cầu tool use nào. Thế là chúng ta đã vô tình chèn thêm một tin nhắn hoàn toàn trống rỗng ngay tại đây.

> **EN [00:43]:** In order to have a long running conversation that includes tools what we should really do is take a look at the stop reason that comes back inside response. Remember whenever we get a response back from Claude it's going to include a stop reason we should really consider the stop reason in deciding whether or not we need to process any tool use requests. So let's do a little refactor here back inside of my notebook. I'm going to first do a little bit of code cleanup. I'm going to find the example conversation we had right here. I'm going to delete that cell . I'm going to delete this example one right here and this one right here.

**VI [00:43]:** Để duy trì được một cuộc hội thoại dài có sử dụng tool, điều chúng ta thực sự nên làm là kiểm tra stop reason đi kèm trong response. Hãy nhớ rằng bất cứ khi nào nhận được phản hồi từ Claude, phản hồi đó luôn có một stop reason, và chúng ta nên dựa vào giá trị này để quyết định xem có cần xử lý yêu cầu tool use nào hay không. Vậy nên hãy cùng refactor lại một chút ngay trong notebook này. Trước hết, tôi sẽ dọn dẹp code một chút: tìm đoạn hội thoại ví dụ ở đây và xóa cell đó đi, rồi xóa luôn cell ví dụ này và cell này nữa.

> **EN [01:19]:** Next up I'm going to go up to the very top where we have our helper functions defined inside of here we can find the chat function. Now remember we did refactor here just a little bit ago to always return text in parts but now I also want to return the stop reason. We could add in another multiple return element right here so I could just put in stop reason if we wanted to but that's starting to get a little bit challenging to work with. So I'm going to change the return structure of this chat function just a little bit. First I'm going to delete text right there. I'm still going to keep parts and now I'm going to return a dictionary that is going to have the list of parts.

**VI [01:19]:** Tiếp theo, tôi sẽ kéo lên trên cùng nơi chúng ta định nghĩa các hàm hỗ trợ, trong đó có hàm chat. Trước đó chúng ta đã refactor nhẹ để hàm này luôn trả về text và parts, nhưng giờ tôi muốn trả về thêm cả stop reason. Tất nhiên ta có thể thêm một phần tử nữa vào kiểu trả về nhiều giá trị ngay đây, kiểu như thêm stop reason vào, nhưng làm vậy sẽ bắt đầu hơi khó thao tác. Vì thế tôi sẽ thay đổi cấu trúc trả về của hàm chat một chút. Đầu tiên, tôi xóa text ở chỗ đó đi, vẫn giữ lại parts, và bây giờ tôi sẽ trả về một dictionary có chứa danh sách parts.

> **EN [02:00]:** I'm going to return a stop reason which will come from response stop reason with a capital R and then I will still return text and I'm going to do a little fix here on text at the same time. You see what we had previously we always tried to access the first part of a message and we always assumed it was a text part. That's not necessarily always going to be true. So to fix things up just a little bit I'm going to scan through the list of parts. I'm going to find all the text parts and just join all the text together. So I'll put in a new line and I'm going to join on a comprehension with P text for P in parts if text in P like so.

**VI [02:00]:** Tôi sẽ trả về thêm stop reason lấy từ `response.stopReason` với chữ R viết hoa, và tôi vẫn trả về text đồng thời nhân tiện sửa lại phần xử lý text một chút. Bạn thấy đấy, trước đây chúng ta luôn cố truy cập vào phần tử đầu tiên của tin nhắn và mặc định rằng nó luôn là một phần tử văn bản. Điều đó không phải lúc nào cũng đúng. Để khắc phục, tôi sẽ duyệt qua danh sách parts, tìm tất cả các phần chứa văn bản rồi ghép toàn bộ lại với nhau. Cụ thể là dùng ký tự xuống dòng để join trên một comprehension lấy text của từng phần tử trong parts nếu có text trong đó như thế này.

> **EN [02:42]:** All right so now we are getting a list of parts we got the text and our stop reason. We could at this point kind of just return the entire response object but doing this pre processing just kind of a nice little thing to add in. Now I'm going to rerun that cell and now let me show you how we are going to use that improved chat function. I'm going to add a new code block here at the bottom and inside of here we are going to make a new function that's going to handle a multi turn conversation for us that involves tool use. So I'm going to make a new function called run conversation. It's going to take in a list of messages and inside of here I'll do a while true and I'll say result will come from calling chat with the list of messages and my list of tools.

**VI [02:42]:** Được rồi, giờ chúng ta đã có danh sách parts, có text và có stop reason. Thực ra đến đây ta có thể trả về luôn toàn bộ đối tượng response, nhưng việc tiền xử lý như thế này giúp mọi thứ gọn gàng hơn hẳn. Giờ tôi chạy lại cell đó, rồi để tôi cho bạn xem cách chúng ta dùng hàm chat vừa cải tiến này. Tôi sẽ thêm một khối code mới ở bên dưới, và bên trong đó chúng ta sẽ viết một hàm mới để xử lý hội thoại nhiều lượt có liên quan đến tool use. Tôi đặt tên hàm mới là run conversation. Hàm này nhận vào một danh sách messages, bên trong tôi dùng vòng lặp while True, và gán result bằng kết quả gọi hàm chat với danh sách messages cùng danh sách các tool của tôi.

> **EN [03:31]:** Right now we only have one tool schema which is get current date time schema. Then I'm going to add assistant message to messages with result parts . So that's where we are taking all those tool use parts and potentially text parts and adding them into our message history as an assistant message. I'm then going to print out whatever result text we got back just so we can kind of monitor the conversation. If the results stop reason is not equal to tool use. Then I'm going to break out of the while loop.

**VI [03:31]:** Hiện tại chúng ta mới chỉ có một tool schema duy nhất là schema lấy ngày giờ hiện tại. Sau đó tôi sẽ thêm tin nhắn của assistant vào messages với parts từ kết quả. Đây chính là bước chúng ta gom toàn bộ các phần tool use và cả các phần văn bản nếu có để lưu vào lịch sử tin nhắn dưới dạng tin nhắn của assistant. Tiếp theo, tôi in ra phần text nhận được từ kết quả để tiện theo dõi diễn biến cuộc hội thoại. Nếu stop reason của kết quả khác tool use, tôi sẽ break để thoát khỏi vòng lặp while.

> **EN [04:14]:** So in other words if we're not asking for a tool that means we must have hit some other reason to stop the conversation and we don't need to continue inside this while loop anymore. Otherwise if we continue that means that we must have a need to run some tools. So I'm going to get my tool result parts by calling run tools and pass in those parts and add that as a user message to messages. And that's it. So now whenever we run this function we'll pass in a list of messages. We're going to get back a result.

**VI [04:14]:** Nói cách khác, nếu mô hình không yêu cầu gọi tool, điều đó có nghĩa là cuộc hội thoại đã dừng vì một lý do khác và chúng ta không cần tiếp tục chạy trong vòng lặp while này nữa. Ngược lại, nếu vòng lặp vẫn tiếp tục, tức là mô hình đang cần chạy một số tool. Vì vậy tôi sẽ lấy các phần kết quả của tool bằng cách gọi run tools, truyền các parts đó vào, rồi thêm kết quả này vào messages như một tin nhắn từ phía user. Chỉ vậy thôi. Từ giờ mỗi khi chạy hàm này, ta chỉ cần truyền vào một danh sách messages và sẽ nhận lại được kết quả.

> **EN [04:50]:** If we have need of calling any tools we will do so and continue inside of the while loop again until we finally get a response back that does not ask us to do any kind of tool use. At the very bottom here outside of the while loop I will return messages. So I'm going to run this and let's do a test down here. I'll ask what we need to make our list of messages first my mistake. I'll add a user message of what time is it and call run conversation with the messages.

**VI [04:50]:** Nếu có nhu cầu gọi tool nào, hàm sẽ thực thi và tiếp tục quay lại trong vòng lặp while cho đến khi nhận được một phản hồi cuối cùng không còn yêu cầu tool use nữa. Ở cuối hàm, bên ngoài vòng lặp while, tôi sẽ return messages. Giờ tôi chạy cell này và cùng kiểm thử ở bên dưới. À nhầm, trước hết mình cần tạo danh sách messages đã. Tôi sẽ thêm một tin nhắn của user với nội dung "Bây giờ là mấy giờ?" rồi gọi run conversation với danh sách messages đó.

> **EN [05:32]:** So now let's test this and see how we're doing and we should see the conversation kind of progress as Claude figures out what is going on. Okay so there we go we've got first I can help you figure out the current time let me use a tool to figure out the current time for you . I then get the current time and then I see my entire log of messages right here and you can absolutely go through this and just verify that we have the correct ordering of messages. We've got our original user we've got the tool use request we've got the tool result being sent back to Claude and then a final assistant message coming back that does not ask for any tools. So the nice thing about this approach is it should very easily also support questions that don't require required tool use at all.

**VI [05:32]:** Giờ hãy chạy thử để xem hoạt động ra sao nhé, chúng ta sẽ thấy cuộc hội thoại diễn tiến từng bước khi Claude xử lý yêu cầu. Rồi, kết quả đây: đầu tiên mô hình trả lời là "Tôi có thể giúp bạn xem giờ hiện tại, để tôi dùng tool kiểm tra giúp bạn". Sau đó tôi nhận được thời gian hiện tại, và bên dưới là toàn bộ log tin nhắn — bạn hoàn toàn có thể rà soát lại để kiểm chứng thứ tự các tin nhắn đã chuẩn xác chưa. Chúng ta có tin nhắn ban đầu của user, tiếp theo là yêu cầu tool use, rồi kết quả tool được gửi ngược lại cho Claude, và cuối cùng là một tin nhắn từ assistant không yêu cầu thêm tool nào nữa. Điểm hay của cách tiếp cận này là nó cũng hỗ trợ cực kỳ mượt mà những câu hỏi không hề cần dùng đến tool.

> **EN [06:12]:** So if I ask what is one plus one we should just about immediately see a response back and yes there we go. Alright so this is excellent the last thing we really have to do to finish up this section is go through adding in multiple tools because right now we just have one just adds in the current time not super useful so we're going to add in those last little pieces in just a moment.

**VI [06:12]:** Chẳng hạn nếu tôi hỏi "1 cộng 1 bằng mấy?", gần như ngay lập tức chúng ta sẽ nhận được câu trả lời, và đúng như thế thật. Tuyệt vời! Việc cuối cùng chúng ta cần làm để hoàn thiện phần này là bổ sung thêm nhiều tool, bởi hiện tại mới chỉ có một tool lấy giờ hiện tại thì chưa thực sự hữu ích lắm — chúng ta sẽ thêm nốt những mảnh ghép cuối cùng đó ngay sau đây.
