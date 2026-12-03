# 6.9 — Using multiple tools
**Tiêu đề (VI):** Sử dụng nhiều tool
- **Khóa học:** Claude on Google Cloud · **Chương 6:** Tool use with Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289185
- **Bản tiếng Anh nguyên gốc:** [`09-using-multiple-tools.en.md`](./09-using-multiple-tools.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> 00:00

**VI:** 00:00

> **EN:**
> 03:38

**VI:** 03:38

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
> The good news is that most of the implementation work is already done. The `add_duration_to_datetime` function handles various time units (seconds, minutes, hours, days, weeks, months) and returns properly formatted datetime strings.

**VI:** Tin vui là phần lớn công việc cài đặt đã được thực hiện sẵn. Hàm `add_duration_to_datetime` xử lý nhiều đơn vị thời gian khác nhau (giây, phút, giờ, ngày, tuần, tháng) và trả về chuỗi ngày giờ được định dạng đúng chuẩn.

> **EN:**
> The `set_reminder` function is a simple placeholder that prints out confirmation details rather than actually setting system reminders.

**VI:** Hàm `set_reminder` chỉ là một hàm giữ chỗ (placeholder) đơn giản, in ra thông tin xác nhận thay vì thực sự đặt lời nhắc trên hệ thống.

## Adding Tools to the Conversation
## Thêm các tool vào cuộc hội thoại

> **EN:**
> The process follows the same pattern we established earlier. First, update the `run_conversation` function to include the new tool schemas:

**VI:** Quy trình vẫn tuân theo mô hình chúng ta đã thiết lập trước đó. Đầu tiên, hãy cập nhật hàm `run_conversation` để bổ sung các tool schema mới:

```
response = chat(messages, tools=[
    get_current_datetime_schema,
    add_duration_to_datetime_schema,
    set_reminder_schema
])
```

> **EN:**
> This tells Claude about all available tools it can use during the conversation.

**VI:** Điều này giúp Claude biết được tất cả các tool hiện có mà nó có thể sử dụng trong suốt cuộc hội thoại.

## Handling Tool Execution
## Xử lý thực thi tool

> **EN:**
> Next, update the `run_tool` function to handle the new tool calls:

**VI:** Tiếp theo, cập nhật hàm `run_tool` để xử lý các tool call mới:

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
> The pattern is consistent: check the tool name, call the corresponding function with the provided input, and return the result.

**VI:** Mô hình này rất nhất quán: kiểm tra tên tool, gọi hàm tương ứng với đầu vào được cung cấp và trả về kết quả.

## Testing Multiple Tool Usage
## Kiểm thử việc sử dụng nhiều tool

> **EN:**
> Let's test with a complex request that requires multiple tools: "Set a reminder for my doctors appointment. Its 177 days after Jan 1st, 2050."

**VI:** Hãy thử nghiệm với một yêu cầu phức tạp cần đến nhiều tool: "Đặt lời nhắc cho lịch hẹn khám bác sĩ của tôi. Thời gian là 177 ngày sau ngày 1 tháng 1 năm 2050."

> **EN:**
> This request forces Claude to:

**VI:** Yêu cầu này buộc Claude phải:

> **EN:**
> - Calculate the date 177 days after January 1st, 2050

**VI:** - Tính ngày cách ngày 1 tháng 1 năm 2050 đúng 177 ngày

> **EN:**
> - Set a reminder for that calculated date

**VI:** - Đặt lời nhắc cho ngày vừa tính được

> **EN:**
> Claude handles this by first explaining what it needs to do, then using the `add_duration_to_datetime` tool to calculate June 27, 2050, and finally calling `set_reminder` with the correct date.

**VI:** Claude xử lý yêu cầu này bằng cách giải thích trước những việc cần làm, sau đó dùng tool `add_duration_to_datetime` để tính ra ngày 27 tháng 6 năm 2050, và cuối cùng gọi `set_reminder` với ngày chính xác đó.

## Understanding the Message Flow
## Hiểu rõ luồng tin nhắn

> **EN:**
> Looking at the conversation history reveals how Claude manages multiple tools in a single response. The assistant message contains both a text block explaining the process and a tool use block for the first calculation.

**VI:** Khi xem lại lịch sử hội thoại, bạn sẽ thấy cách Claude quản lý nhiều tool trong cùng một phản hồi. Tin nhắn của trợ lý (assistant message) chứa cả một khối văn bản giải thích quy trình lẫn một khối tool use cho phép tính đầu tiên.

> **EN:**
> After receiving the tool result, Claude continues with another message containing both text and another tool use block for setting the reminder. This demonstrates how Claude can chain multiple tool calls together to complete complex tasks.

**VI:** Sau khi nhận được kết quả từ tool, Claude tiếp tục bằng một tin nhắn khác gồm cả văn bản và một khối tool use khác để đặt lời nhắc. Điều này cho thấy cách Claude có thể xâu chuỗi nhiều tool call liên tiếp để hoàn thành các tác vụ phức tạp.

## Key Takeaways
## Điểm chính cần nhớ

> **EN:**
> Once you have the basic tool infrastructure set up, adding new tools follows a simple three-step process:

**VI:** Khi bạn đã thiết lập xong hạ tầng tool cơ bản, việc thêm tool mới chỉ cần tuân theo quy trình ba bước đơn giản:

> **EN:**
> - Add the tool schema to the tools list in `run_conversation`

**VI:** - Thêm tool schema vào danh sách các tool trong `run_conversation`

> **EN:**
> - Add a case for the new tool in the `run_tool` function

**VI:** - Thêm một nhánh xử lý cho tool mới trong hàm `run_tool`

> **EN:**
> - Implement the actual tool function

**VI:** - Cài đặt hàm xử lý thực tế cho tool

> **EN:**
> The framework handles all the message passing, tool result formatting, and conversation flow automatically. This makes it easy to build sophisticated AI assistants that can perform multiple related tasks in sequence.

**VI:** Framework sẽ tự động xử lý toàn bộ việc truyền tin nhắn, định dạng kết quả tool và luồng hội thoại. Nhờ vậy, bạn có thể dễ dàng xây dựng những trợ lý AI tinh vi có khả năng thực hiện tuần tự nhiều tác vụ liên quan đến nhau.

#### Downloads
#### Tải xuống

> **EN:**
> - [001_tools_009.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289185) *(tải từ trang bài học)*

**VI:** - [001_tools_009.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289185) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The last thing we need to do is add in the Add Duration to DateTime tool and the Set Reminder tool. This is going to be a little bit anti-climactic because last video was rather challenging. This one is going to be really easy, short and straightforward. Turns out I've already put together a lot of the code that we need for this inside of the Tools and Schemas cell. You'll find that I've already got an implementation of add_duration_to_datetime, but together inside of here. And if you scroll down, you'll see I've also got our set_reminder function put together. Now set_reminder doesn't actually set a reminder or anything like that. It's just going to print out a statement that says, hey, we set a reminder at this time with some given content. I've also provided us a add_duration_to_datetime schema and a set_reminder schema.

**VI [00:00]:** Việc cuối cùng chúng ta cần làm là thêm tool Add Duration to DateTime và tool Set Reminder. Phần này có thể hơi nhẹ nhàng bất ngờ một chút vì video trước khá thử thách, còn video này sẽ rất dễ, ngắn gọn và trực diện. Thực ra tôi đã chuẩn bị sẵn phần lớn mã nguồn cần thiết cho việc này bên trong cell Tools and Schemas. Bạn sẽ thấy tôi đã viết sẵn phần cài đặt cho `add_duration_to_datetime` ngay trong đây. Và nếu cuộn xuống dưới, bạn sẽ thấy tôi cũng đã chuẩn bị xong hàm `set_reminder`. Lưu ý là `set_reminder` không thực sự đặt lời nhắc hay làm gì tương tự cả. Nó chỉ in ra một câu thông báo đại loại như: chúng tôi đã đặt một lời nhắc vào thời điểm này với nội dung cho trước. Tôi cũng đã cung cấp sẵn cho chúng ta schema cho `add_duration_to_datetime` và schema cho `set_reminder`.

> **EN [00:41]:** So all we really need to do is pass these two schemas into Claude, and we also need to make sure that if Claude ever asks to use either tool, we call the appropriate tool function. So let's get to it. Should be pretty straightforward. First off, I'm going to find the run_conversation function. Inside of here, I'm going to find the list of tools, and I'm going to add into it, add_duration_to_datetime, schema and the set_reminder schema as well. So now Claude is aware of the existence of these two other tools. Next, all I have to do is go up a little bit here to the run_tool function. So this is the function where we're going to get a tool name and some arguments. All we have to do is find the appropriate tool function call, call it, and return result. So adding into the thing is really easy. Let's add in an if case. So check and see if the tool name is add_duration_to_datetime.

**VI [00:41]:** Vậy nên tất cả những gì chúng ta thực sự cần làm là truyền hai schema này cho Claude, đồng thời đảm bảo rằng nếu Claude yêu cầu sử dụng một trong hai tool đó, chúng ta sẽ gọi đúng hàm tương ứng. Hãy bắt tay vào làm thôi, mọi thứ khá đơn giản. Trước tiên, tôi sẽ tìm hàm `run_conversation`. Bên trong hàm này, tôi tìm đến danh sách các tool rồi thêm cả schema của `add_duration_to_datetime` và schema của `set_reminder` vào đó. Như vậy, giờ đây Claude đã nhận biết được sự tồn tại của hai tool mới này. Tiếp theo, tôi chỉ cần kéo lên phía trên một chút tới hàm `run_tool`. Đây là hàm sẽ nhận vào tên tool cùng một số tham số. Chúng ta chỉ cần tìm đúng lời gọi hàm của tool tương ứng, gọi nó và trả về kết quả. Việc bổ sung vào hàm này rất dễ. Hãy thêm một nhánh điều kiện `if` để kiểm tra xem tên tool có phải là `add_duration_to_datetime` hay không.

> **EN [01:34]:** And if it is, we'll return a call to add_duration_to_datetime and **tool_input. I'll then repeat that for the other tool. So the tool name is set_reminder, return set_reminder with **tool_input. And that's it. So as soon as you put together this run_tool function and the run_conversation function, after that initial difficulty, everything around tool use starts to become really easy and straightforward, because adding in additional tools is super simple. Just update run_tool, add in a tool schema, add in an implementation for the actual tool function itself, and that's it. You're all done. So now let's test this out. I'm going to make sure I rerun that cell.

**VI [01:34]:** Và nếu đúng như vậy, chúng ta sẽ trả về kết quả gọi hàm `add_duration_to_datetime` với `**tool_input`. Sau đó tôi lặp lại tương tự cho tool còn lại: nếu tên tool là `set_reminder`, trả về `set_reminder` với `**tool_input`. Thế là xong. Ngay khi bạn đã hoàn thiện hàm `run_tool` và hàm `run_conversation` này, sau bước khó khăn ban đầu đó, mọi thứ xoay quanh tool use bắt đầu trở nên cực kỳ dễ dàng và rõ ràng, bởi việc thêm các tool mới rất đơn giản. Chỉ cần cập nhật `run_tool`, thêm một tool schema, viết phần cài đặt cho chính hàm tool đó là xong xuôi. Bây giờ hãy cùng chạy thử nhé. Tôi sẽ đảm bảo chạy lại cell đó.

> **EN [02:22]:** I'm going to rerun run_conversation. And then down here at the very bottom, let's update our query. I'm going to ask Claude to set a reminder. And I'm going to say that the reminder needs to be set 177 days after January 1st, 2050. This is definitely going to result in more than one tool call. Claude is going to first have to add_duration_to_datetime, and then set a reminder after that. Let's then run this and see how it does. Claude initially tells us that it needs to figure out 177 days after January 1st. Once it figures that out, it's then going to attempt to set the reminder. Then we see a log statement right here. This log statement is coming from the set_reminder function. Remember, set_reminder doesn't actually do anything, it just prints out the arguments that it's given. And then finally, we get a response from Claude telling us that our appointment has been set on the correct date of Monday, June 27th of 2050.

**VI [02:22]:** Tôi sẽ chạy lại `run_conversation`. Rồi xuống tận phía dưới này, hãy cập nhật câu truy vấn của chúng ta. Tôi sẽ yêu cầu Claude đặt một lời nhắc, và nói rõ rằng lời nhắc cần được đặt vào thời điểm 177 ngày sau ngày 1 tháng 1 năm 2050. Yêu cầu này chắc chắn sẽ dẫn đến nhiều hơn một tool call. Trước tiên Claude sẽ phải gọi `add_duration_to_datetime`, rồi sau đó mới đặt lời nhắc. Hãy chạy thử xem Claude xử lý thế nào nhé. Ban đầu Claude cho chúng ta biết nó cần tính xem 177 ngày sau ngày 1 tháng 1 là ngày nào. Sau khi tính ra được, nó sẽ tiến hành đặt lời nhắc. Tiếp đó chúng ta thấy một dòng log ngay tại đây. Dòng log này xuất phát từ hàm `set_reminder`. Hãy nhớ rằng `set_reminder` không thực sự làm gì cả, nó chỉ in ra các tham số được truyền vào thôi. Và cuối cùng, chúng ta nhận được phản hồi từ Claude thông báo rằng lịch hẹn đã được đặt vào đúng ngày thứ Hai, 27 tháng 6 năm 2050.

> **EN [03:10]:** We can also go down to the message conversation history. So once again, we've got the user message, the assistant right here that has a text block. And in addition to the text block, once again, a tool use block. So yet again, we're seeing an example here of a message with multiple different blocks inside of it. We then respond with the tool results. We then get some follow up. And from there, I think you understand the process. All right, so that's it. We have wired in multiple different tools to our notebook. Excellent progress.

**VI [03:10]:** Chúng ta cũng có thể kéo xuống xem lịch sử tin nhắn của cuộc hội thoại. Một lần nữa, chúng ta có tin nhắn của người dùng, tin nhắn của assistant ngay đây với một khối văn bản. Và bên cạnh khối văn bản đó, lại có thêm một khối tool use. Vậy là thêm một lần nữa, chúng ta thấy ví dụ về một tin nhắn chứa nhiều khối khác nhau bên trong. Sau đó chúng ta phản hồi lại bằng kết quả từ tool. Tiếp theo chúng ta nhận được phản hồi nối tiếp. Và đến đây, tôi nghĩ bạn đã nắm được quy trình rồi. Được rồi, vậy là xong. Chúng ta đã kết nối thành công nhiều tool khác nhau vào trong notebook của mình. Tiến bộ rất tuyệt vời.
