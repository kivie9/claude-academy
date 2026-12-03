# 6.9 — Using multiple tools
**Tiêu đề (VI):** Sử dụng nhiều tool
- **Khóa học:** Building with the Claude API · **Chương 6:** Tool use with Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287749
- **Bản tiếng Anh nguyên gốc:** [`09-using-multiple-tools.en.md`](./09-using-multiple-tools.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Adding multiple tools to your Claude implementation becomes straightforward once you have the core tool-handling infrastructure in place. This tutorial shows how to integrate additional tools by following a simple pattern.

**VI:** Việc thêm nhiều tool vào hệ thống tích hợp Claude của bạn sẽ trở nên rất đơn giản một khi đã có sẵn hạ tầng xử lý tool cốt lõi. Bài hướng dẫn này sẽ chỉ cho bạn cách tích hợp thêm các tool mới theo một mô hình đơn giản.

## The Tools We're Adding
## Các tool sẽ thêm

> **EN:**
> We need three main capabilities for our reminder system:

**VI:** Hệ thống nhắc lịch của chúng ta cần ba chức năng chính:

> **EN:**
> - Get current date time - Claude needs to know the current date and time

**VI:** - Lấy ngày giờ hiện tại - Claude cần biết ngày và giờ hiện tại

> **EN:**
> - Add duration to date time - Claude isn't perfect with date time addition

**VI:** - Cộng thêm khoảng thời gian vào ngày giờ - Claude chưa xử lý hoàn hảo các phép cộng ngày giờ

> **EN:**
> - Set a reminder - Need a way to set a reminder

**VI:** - Đặt lời nhắc - Cần có cách để thiết lập lời nhắc

> **EN:**
> The good news is that most of the implementation work is already done. The `add_duration_to_datetime` function and `set_reminder` function are provided, along with their corresponding schemas.

**VI:** Tin vui là phần lớn công việc triển khai đã được làm sẵn. Hàm `add_duration_to_datetime` và hàm `set_reminder` đã được cung cấp sẵn, kèm theo các schema tương ứng của chúng.

## Adding Tools to the Conversation
## Thêm các tool vào cuộc hội thoại

> **EN:**
> First, update the `run_conversation` function to include the new tool schemas in the tools list:

**VI:** Đầu tiên, hãy cập nhật hàm `run_conversation` để bổ sung các tool schema mới vào danh sách tools:

```
response = chat(messages, tools=[
get_current_datetime_schema,
add_duration_to_datetime_schema,
set_reminder_schema
])
```

> **EN:**
> This tells Claude about all three available tools it can use during the conversation.

**VI:** Thao tác này giúp Claude nhận biết cả ba tool hiện có mà nó có thể sử dụng trong suốt cuộc hội thoại.

## Updating the Tool Router
## Cập nhật bộ định tuyến tool

> **EN:**
> Next, modify the `run_tool` function to handle the new tool calls. Add elif cases for each new tool:

**VI:** Tiếp theo, hãy chỉnh sửa hàm `run_tool` để xử lý các tool call mới. Thêm các nhánh elif cho từng tool mới:

```
def run_tool(tool_name, tool_input):
if tool_name == "get_current_datetime":
return get_current_datetime(**tool_input)
elif tool_name == "add_duration_to_datetime":
return add_duration_to_datetime(**tool_input)
elif tool_name == "set_reminder":
return set_reminder(**tool_input)
```

> **EN:**
> The pattern is simple: check the tool name, call the corresponding function with the provided input, and return the result.

**VI:** Quy trình rất đơn giản: kiểm tra tên tool, gọi hàm tương ứng với đầu vào được cung cấp và trả về kết quả.

## Testing Multiple Tool Usage
## Kiểm thử việc sử dụng nhiều tool

> **EN:**
> To test the system, try a request that requires multiple tools: "Set a reminder for my doctors appointment. Its 177 days after Jan 1st, 2050."

**VI:** Để kiểm thử hệ thống, hãy thử một yêu cầu đòi hỏi nhiều tool: "Đặt lời nhắc cho lịch hẹn khám bác sĩ của tôi. Thời điểm đó là 177 ngày sau ngày 1 tháng 1 năm 2050."

> **EN:**
> This request forces Claude to:

**VI:** Yêu cầu này buộc Claude phải:

> **EN:**
> - Calculate the date (using `add_duration_to_datetime`)

**VI:** - Tính toán ngày tháng (sử dụng `add_duration_to_datetime`)

> **EN:**
> - Set the reminder (using `set_reminder`)

**VI:** - Đặt lời nhắc (sử dụng `set_reminder`)

> **EN:**
> Claude handles this by first explaining what it needs to do, then making the appropriate tool calls in sequence. The conversation shows Claude calculating June 27, 2050 as the target date, then setting the reminder for that date.

**VI:** Claude xử lý yêu cầu này bằng cách giải thích việc cần làm trước, sau đó thực hiện tuần tự các tool call phù hợp. Cuộc hội thoại cho thấy Claude tính ra ngày mục tiêu là 27 tháng 6 năm 2050, rồi đặt lời nhắc cho ngày đó.

## Understanding the Message Flow
## Hiểu rõ luồng tin nhắn

> **EN:**
> When you examine the conversation history, you'll see the complete message structure:

**VI:** Khi xem lại lịch sử hội thoại, bạn sẽ thấy cấu trúc tin nhắn hoàn chỉnh gồm:

> **EN:**
> - User message with the request

**VI:** - Tin nhắn của người dùng chứa yêu cầu

> **EN:**
> - Assistant message containing both text and tool use blocks

**VI:** - Tin nhắn của assistant chứa cả khối văn bản lẫn khối tool use

> **EN:**
> - Tool result messages

**VI:** - Các tin nhắn chứa kết quả trả về từ tool

> **EN:**
> - Follow-up assistant messages

**VI:** - Các tin nhắn phản hồi tiếp theo của assistant

> **EN:**
> This demonstrates how Claude can include multiple blocks in a single message - combining explanatory text with tool usage requests.

**VI:** Điều này cho thấy Claude có thể đưa nhiều khối nội dung vào trong một tin nhắn duy nhất — kết hợp văn bản giải thích với các yêu cầu sử dụng tool.

## The Simple Pattern for Adding Tools
## Mô hình đơn giản để thêm tool mới

> **EN:**
> Once you have the core tool infrastructure, adding new tools follows this pattern:

**VI:** Một khi bạn đã có hạ tầng xử lý tool cốt lõi, việc thêm các tool mới sẽ tuân theo quy trình sau:

> **EN:**
> - Create the tool function implementation

**VI:** - Viết phần triển khai hàm cho tool

> **EN:**
> - Define the tool schema

**VI:** - Định nghĩa tool schema

> **EN:**
> - Add the schema to the tools list in `run_conversation`

**VI:** - Thêm schema vào danh sách tools trong `run_conversation`

> **EN:**
> - Add a case for the tool in `run_tool`

**VI:** - Thêm một nhánh xử lý cho tool đó trong `run_tool`

> **EN:**
> This modular approach makes it easy to expand your AI assistant's capabilities without restructuring existing code. Each new tool integrates seamlessly with the existing conversation flow and tool-handling logic.

**VI:** Cách tiếp cận theo module này giúp bạn dễ dàng mở rộng khả năng của trợ lý AI mà không cần tái cấu trúc mã nguồn hiện có. Mỗi tool mới đều tích hợp mượt mà với luồng hội thoại và logic xử lý tool sẵn có.

#### Downloads
#### Tải xuống

> **EN:**
> - [001_tools_009.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287749) *(tải từ trang bài học)*

**VI:** - [001_tools_009.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287749) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The last thing we need to do is add in the Add Duration to DateTime tool and the Set Reminder tool. This is going to be a little bit anti-climactic because last video was rather challenging. This one is going to be really easy, short and straightforward. Turns out I've already put together a lot of the code that we need for this inside of the Tools and Schemas cell. You'll find that I've already got an implementation of add_duration_to_datetime, but together inside of here. And if you scroll down, you'll see I've also got our set_reminder function put together. Now the set_reminder doesn't actually set a reminder or anything like that. It's just going to print out a statement that says, hey, we set a reminder at this time with some given content. I've also provided us a add_duration_to_date time schema and a set_reminder schema.

**VI [00:00]:** Việc cuối cùng chúng ta cần làm là thêm tool Add Duration to DateTime và tool Set Reminder. Phần này sẽ hơi nhẹ nhàng một chút vì video trước khá thử thách, còn video này sẽ rất dễ, ngắn gọn và trực diện. Thực ra tôi đã chuẩn bị sẵn phần lớn mã nguồn cần thiết cho phần này bên trong cell Tools and Schemas rồi. Bạn sẽ thấy tôi đã viết sẵn phần triển khai cho add_duration_to_datetime ở trong đây. Và nếu cuộn xuống dưới, bạn cũng sẽ thấy hàm set_reminder đã được tôi chuẩn bị sẵn. Lưu ý là hàm set_reminder không thực sự đặt lời nhắc hay làm gì tương tự đâu. Nó chỉ in ra một thông báo cho biết chúng ta đã đặt lời nhắc vào thời điểm này với một nội dung cho trước. Tôi cũng đã cung cấp sẵn cho chúng ta schema add_duration_to_datetime và schema set_reminder.

> **EN [00:41]:** So all we really need to do is pass these two schemas into Claude, and we also need to make sure that if Claude ever asked to use either tool, we call the appropriate tool function. So let's get to it. Should be pretty straightforward. First off, I'm going to find the run_conversation function. Inside of here, I'm going to find the list of tools, and I'm going to add into it, add_duration_to_date time schema, and the set_reminder schema as well. So now Claude is aware of the existence of these two other tools. Next, all I have to do is go up a little bit here to the run_tool function. So this is the function where we're going to get a tool name and some arguments. All we have to do is find the appropriate tool function call, call it, and return result. So adding into the thing is really easy. Let's add in an if case. So check and see if the tool name is add_duration_to_date time. And if it is, we'll return a call to add_duration_to_date time and **tool_input. I'll then repeat that for the other tool.

**VI [00:41]:** Vậy nên tất cả những gì chúng ta thực sự cần làm là truyền hai schema này vào cho Claude, đồng thời đảm bảo rằng nếu Claude yêu cầu sử dụng một trong hai tool đó, chúng ta sẽ gọi đúng hàm tool tương ứng. Bây giờ hãy bắt tay vào làm, mọi thứ sẽ khá đơn giản thôi. Đầu tiên, tôi sẽ tìm hàm run_conversation. Bên trong hàm này, tôi tìm danh sách tools và thêm cả schema add_duration_to_datetime lẫn schema set_reminder vào đó. Vậy là giờ Claude đã biết đến sự tồn tại của hai tool mới này. Tiếp theo, tôi chỉ cần kéo lên trên một chút đến hàm run_tool. Đây là hàm mà chúng ta sẽ nhận vào tên tool cùng một số tham số. Việc cần làm chỉ là tìm lời gọi hàm tool phù hợp, gọi nó và trả về kết quả. Vì vậy việc bổ sung vào đây rất dễ. Hãy thêm một nhánh if. Kiểm tra xem tên tool có phải là add_duration_to_datetime hay không. Nếu đúng, chúng ta sẽ trả về kết quả gọi hàm add_duration_to_datetime với **tool_input. Sau đó tôi sẽ lặp lại tương tự cho tool còn lại.

> **EN [01:43]:** So the tool name is set_reminder return set_reminder with **tool_input. And that's it. So set_reminder with tool input. And that's it. So as soon as you put together this run_tool function and the run_conversation function, after that initial difficulty, everything around tool use starts to become really easy and straightforward, because adding in additional tools is super simple. Just update run_tool, add in a tool schema, add in an implementation for the actual tool function itself, and that's it. You're all done. So now let's test this out. I'm going to make sure I rerun that cell.

**VI [01:43]:** Nếu tên tool là set_reminder thì trả về kết quả gọi hàm set_reminder với **tool_input. Vậy là xong. Chỉ cần gọi set_reminder với tool input như thế là hoàn tất. Một khi bạn đã dựng xong hàm run_tool và hàm run_conversation này, sau bước khó khăn ban đầu đó, mọi thứ xoay quanh tool use bắt đầu trở nên cực kỳ dễ dàng và trực quan, bởi vì việc thêm các tool mới vào sau này rất đơn giản. Bạn chỉ cần cập nhật run_tool, thêm một tool schema, thêm phần triển khai cho chính hàm tool đó, vậy là xong. Bây giờ hãy cùng chạy thử nhé. Tôi sẽ đảm bảo chạy lại cell đó.

> **EN [02:22]:** I'm going to rerun run_conversation. And then down here at the very bottom, let's update our query. I'm going to ask Claude to set a reminder. And I'm going to say that the reminder needs to be set 177 days after January 1st, 2050. This is definitely going to result in more than one tool call. Claude is going to first have to add_duration_to_datetime, and then set a reminder after that. Let's then run this and see how it does. Claude initially tells us that it needs to figure out 177 days after January 1st. Once it figures that out, it's then going to attempt to set the reminder. Then we see a log statement right here. This log statement is coming from the set_reminder function. Remember, set_reminder doesn't actually do anything, it just prints out the argument that it's given. And then finally, we get a response from Claude telling us that our appointment has been set on the correct date of Monday, June 27th of 2050.

**VI [02:22]:** Tôi sẽ chạy lại run_conversation. Sau đó ở phía dưới cùng đây, hãy cập nhật câu truy vấn của chúng ta. Tôi sẽ yêu cầu Claude đặt một lời nhắc. Và tôi sẽ nói rằng lời nhắc cần được đặt sau ngày 1 tháng 1 năm 2050 đúng 177 ngày. Yêu cầu này chắc chắn sẽ dẫn đến nhiều hơn một tool call. Trước tiên Claude sẽ phải gọi add_duration_to_datetime, rồi sau đó mới đặt lời nhắc. Hãy chạy thử và xem Claude xử lý thế nào nhé. Ban đầu Claude cho chúng ta biết nó cần tính xem 177 ngày sau ngày 1 tháng 1 là ngày nào. Sau khi tính ra, nó sẽ tiến hành đặt lời nhắc. Tiếp đó, chúng ta thấy một dòng log ngay tại đây. Dòng log này xuất phát từ hàm set_reminder. Hãy nhớ rằng set_reminder không thực sự thực hiện hành động gì ngoài việc in ra tham số được truyền vào. Và cuối cùng, chúng ta nhận được phản hồi từ Claude thông báo rằng lịch hẹn của bạn đã được đặt đúng vào thứ Hai, ngày 27 tháng 6 năm 2050.

> **EN [03:10]:** We can also go down to the message conversation history. So once again, we've got the user message, the assistant right here that has a text block. And in addition to the text block, once again, a tool use block. So yet again, we're seeing an example here of a message with multiple different blocks inside of it. We then respond with the tool results. We then get some follow up. And from there, I think you understand the process. All right, so that's it. We have wired in multiple different tools to our notebook. Excellent progress.

**VI [03:10]:** Chúng ta cũng có thể kéo xuống xem lịch sử tin nhắn của cuộc hội thoại. Một lần nữa, chúng ta có tin nhắn của người dùng, tin nhắn của assistant ngay đây với một khối văn bản. Và bên cạnh khối văn bản đó, lại có thêm một khối tool use. Vậy là thêm một lần nữa, chúng ta thấy ví dụ về một tin nhắn chứa nhiều khối khác nhau bên trong. Sau đó chúng ta phản hồi lại bằng kết quả từ tool. Tiếp theo chúng ta nhận được phản hồi nối tiếp. Và đến đây, tôi nghĩ bạn đã nắm được quy trình rồi. Được rồi, vậy là xong. Chúng ta đã kết nối thành công nhiều tool khác nhau vào trong notebook của mình. Tiến bộ rất tuyệt vời.
