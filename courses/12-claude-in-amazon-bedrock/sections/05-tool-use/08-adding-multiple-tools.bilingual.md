# 5.8 — Adding multiple tools
**Tiêu đề (VI):** Thêm nhiều tool
- **Khóa học:** Claude with Amazon Bedrock · **Chương 5:** Tool use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276761
- **Bản tiếng Anh nguyên gốc:** [`08-adding-multiple-tools.en.md`](./08-adding-multiple-tools.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Now that we have one tool working, it's time to add the remaining two tools to complete our project: `add_duration_to_datetime` and `set_reminder`. The good news is that once you have the foundation in place, adding new tools is straightforward.

**VI:** Sau khi đã có một tool hoạt động ổn định, giờ là lúc thêm hai tool còn lại để hoàn thiện dự án: `add_duration_to_datetime` và `set_reminder`. Tin vui là một khi đã có sẵn nền tảng, việc bổ sung các tool mới rất đơn giản.

## Pre-built Functions and Schemas
## Các hàm và schema dựng sẵn

> **EN:**
> To save time, the implementations for both additional functions are already provided, along with their JSON schema specifications. You can find these in the earlier code cells:

**VI:** Để tiết kiệm thời gian, phần triển khai cho cả hai hàm bổ sung đã được cung cấp sẵn cùng với đặc tả JSON schema của chúng. Bạn có thể tìm thấy chúng trong các cell code trước đó:

> **EN:**
> - add_duration_to_datetime - Handles date arithmetic for various time units

**VI:** - add_duration_to_datetime - Xử lý các phép tính ngày giờ theo nhiều đơn vị thời gian khác nhau

> **EN:**
> - set_reminder - Creates reminders (currently just prints output, but could be extended to integrate with actual reminder systems)

**VI:** - set_reminder - Tạo lời nhắc (hiện tại chỉ in kết quả ra màn hình, nhưng có thể mở rộng để tích hợp với các hệ thống nhắc nhở thực tế)

> **EN:**
> Each function comes with a corresponding JSON schema that defines the expected parameters and their types.

**VI:** Mỗi hàm đều đi kèm một JSON schema tương ứng dùng để định nghĩa các tham số kỳ vọng cùng kiểu dữ liệu của chúng.

## Adding Tools to the Conversation
## Thêm các tool vào cuộc hội thoại

> **EN:**
> The first step is to include the new tool schemas in your conversation function. In the `run_conversation` function, add the additional schemas to the tools array:

**VI:** Bước đầu tiên là đưa các tool schema mới vào hàm hội thoại của bạn. Trong hàm `run_conversation`, hãy thêm các schema bổ sung này vào mảng tools:

```
tools=[
get_current_datetime_schema,
add_duration_to_datetime_schema,
set_reminder_schema
]
```

## Wiring Up the Tool Functions
## Kết nối các hàm tool

> **EN:**
> Next, you need to update the `run_tool` function to handle the new tool names. Add two additional conditional branches:

**VI:** Tiếp theo, bạn cần cập nhật hàm `run_tool` để xử lý các tên tool mới. Hãy thêm hai nhánh điều kiện bổ sung:

```
def run_tool(tool_name, tool_input):
if tool_name == "get_current_datetime":
return get_current_datetime(**tool_input)
elif tool_name == "set_reminder":
return set_reminder(**tool_input)
elif tool_name == "add_duration_to_datetime":
return add_duration_to_datetime(**tool_input)
else:
raise Exception(f"Unknown tool name: {tool_name}")
```

## Testing the Complete System
## Kiểm thử toàn bộ hệ thống

> **EN:**
> With all tools connected, you can now test complex workflows that require multiple tool calls. For example, asking Claude to "Set a reminder to go to the doctor. The appointment is in 100 days" will trigger a sequence of operations:

**VI:** Khi tất cả các tool đã được kết nối, giờ đây bạn có thể kiểm thử các luồng xử lý phức tạp đòi hỏi nhiều tool call. Ví dụ, yêu cầu Claude "Set a reminder to go to the doctor. The appointment is in 100 days" (Đặt lời nhắc đi khám bác sĩ. Lịch hẹn là sau 100 ngày nữa) sẽ kích hoạt một chuỗi thao tác:

> **EN:**
> - Get today's date using `get_current_datetime`

**VI:** - Lấy ngày hôm nay bằng `get_current_datetime`

> **EN:**
> - Add 100 days to that date using `add_duration_to_datetime`

**VI:** - Cộng thêm 100 ngày vào ngày đó bằng `add_duration_to_datetime`

> **EN:**
> - Create the reminder using `set_reminder`

**VI:** - Tạo lời nhắc bằng `set_reminder`

> **EN:**
> Claude automatically breaks down the request into logical steps and explains its plan before executing each tool call. The output shows the complete workflow, including the calculated future date and confirmation of the reminder being set.

**VI:** Claude tự động chia nhỏ yêu cầu thành các bước logic và giải thích kế hoạch của mình trước khi thực thi từng tool call. Kết quả đầu ra sẽ hiển thị toàn bộ quy trình làm việc, bao gồm ngày trong tương lai đã được tính toán và xác nhận lời nhắc đã được thiết lập.

## Key Takeaway
## Điểm cốt lõi cần nhớ

> **EN:**
> Once you have the foundational tool use infrastructure in place, adding new tools requires just two simple steps: including the schema in your tools array and adding a case to handle the tool name in your routing function. The initial setup might feel complex, but scaling to multiple tools becomes very manageable.

**VI:** Một khi đã thiết lập xong hạ tầng tool use nền tảng, việc thêm các tool mới chỉ cần hai bước đơn giản: đưa schema vào mảng tools và thêm một nhánh xử lý tên tool trong hàm điều hướng của bạn. Phần thiết lập ban đầu có thể hơi phức tạp, nhưng việc mở rộng lên nhiều tool về sau sẽ trở nên rất dễ quản lý.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** You might recall that the original goal of this project was to add in three separate tools, and right now we have only done one, just the get current date time. So now in this video, we're going to add in those two remaining tools, add duration to date time and set a reminder. Now I have already provided implementations of these other two functions for you, along with JSON schema specs, just to save us a lot of time with a lot of typing that we would need. So let's take a look at how we would wire up these additional functions along with their accompanying JSON schema specs. Now as a reminder, I've already got these implemented inside of one of the earlier code cells. So right here is add duration to date time. And then if you scroll down a little bit, there is set reminder. All it does is print out the timestamp and some content.

**VI [00:00]:** Bạn hẳn còn nhớ mục tiêu ban đầu của dự án này là tích hợp ba tool riêng biệt, và hiện tại chúng ta mới chỉ hoàn thành một tool là get current date time. Vì vậy trong video này, chúng ta sẽ thêm hai tool còn lại là add duration to date time và set a reminder. Tôi đã cung cấp sẵn phần triển khai của hai hàm này cùng với các đặc tả JSON schema để giúp chúng ta tiết kiệm đáng kể thời gian gõ code. Hãy cùng xem cách kết nối hai hàm bổ sung này cùng các đặc tả JSON schema đi kèm. Xin nhắc lại là tôi đã cài đặt sẵn chúng trong một trong các cell code trước đó. Ngay tại đây là add duration to date time. Và nếu bạn cuộn xuống một chút, bạn sẽ thấy set reminder. Hàm này chỉ đơn giản là in ra dấu thời gian cùng một số nội dung.

> **EN [00:43]:** So there's not an actual reminder system here, but you can kind of imagine a couple of different ways in which we might implement that. And then underneath that, the existing schema, here is the add duration to date time schema. And then finally, the set reminders schema. So again, all we really have to do is touch a couple of places to add in these schemas and wire the actual tool functions up to our run tools function. So let's get to it. Step one, I'm going to find the run conversation function. Here it is right here, and I'm going to add in those two additional schema that we just saw. So I have add duration to date time schema and set reminder schema.

**VI [00:43]:** Tức là chưa có một hệ thống nhắc nhở thực thụ nào ở đây, nhưng bạn có thể hình dung ra một vài cách khác nhau để chúng ta triển khai tính năng đó. Ngay bên dưới phần schema hiện có là add duration to date time schema, và cuối cùng là set reminders schema. Một lần nữa, tất cả những gì chúng ta cần làm chỉ là chỉnh sửa ở một vài vị trí để thêm các schema này vào và kết nối các hàm tool thực tế với hàm run tools của chúng ta. Bắt đầu thôi nào. Bước một, tôi sẽ tìm hàm run conversation. Nó nằm ngay đây, và tôi sẽ thêm hai schema bổ sung mà chúng ta vừa xem vào, gồm add duration to date time schema và set reminder schema.

> **EN [01:27]:** Then in the cell right above it, which is where we have all the tool running code, I will find the run tool function. And we need to add in two additional cases to this if statement to handle the case where Claude asked to use those two additional functions that we were just looking at. So one will be L if tool name is set reminder. And if that's the case, then I'm going to return a call to set reminder. And then L if tool name, add duration to date time. And if that's the case, we will call the appropriate function.

**VI [01:27]:** Sau đó, ở cell ngay phía trên — nơi chứa toàn bộ code chạy tool — tôi sẽ tìm hàm run tool. Chúng ta cần thêm hai nhánh điều kiện nữa vào câu lệnh if này để xử lý trường hợp Claude yêu cầu sử dụng hai hàm bổ sung vừa rồi. Một nhánh sẽ là elif khi tool name là set reminder, và nếu đúng trường hợp đó, tôi sẽ trả về lệnh gọi tới set reminder. Nhánh tiếp theo là elif khi tool name là add duration to date time, và khi đó chúng ta sẽ gọi hàm tương ứng.

> **EN [02:14]:** And that should be it. So now I'm going to make sure I rerun the cell . I will scroll down. I'll make sure I run run conversation. And now we should be able to test out the entire process of setting a reminder. So I'm going to say set a reminder to go to the doctor. The appointment is in 100 days. And run it. Now I might run into a rate limit here rather quickly, because at present, I have a rather low service quota. But I should at least be able to see a couple of steps here. Notice how right away Claude is giving us a great plan of what it needs to do.

**VI [02:14]:** Vậy là gần như xong rồi. Giờ tôi sẽ đảm bảo chạy lại cell này, cuộn xuống dưới và chạy hàm run conversation. Bây giờ chúng ta đã có thể kiểm thử toàn bộ quy trình đặt lời nhắc. Tôi sẽ nhập yêu cầu là "Set a reminder to go to the doctor. The appointment is in 100 days" (Đặt lời nhắc đi khám bác sĩ. Lịch hẹn là sau 100 ngày nữa) rồi chạy thử. Có thể tôi sẽ gặp giới hạn tốc độ (rate limit) khá nhanh ở đây, vì hiện tại hạn mức dịch vụ của tôi khá thấp. Nhưng ít nhất tôi vẫn có thể thấy một vài bước xử lý. Hãy để ý cách Claude ngay lập tức đưa ra một kế hoạch rất rõ ràng về những gì nó cần làm.

> **EN [02:53]:** So it's going to try to get today's date. And that kind of like happens in between these two messages. We don't see it printed, but it does happen. Then Claude says, I need to add 100 days. So it's going to use the add duration to date time. And then finally, it calls the set reminder function as well. And so we see correctly right here, setting the following reminder for 100 days from my current date. Go to the doctor appointment. And that's it. So as you can see, once we write out all that kind of base code for implementing tool use, adding additional tools is really, really easy and straightforward. It's just that first little bit is a little bit challenging. And I hope you didn't lose your patience with me earlier on inside this module when we had to go over all that different message and part handling stuff.

**VI [02:53]:** Đầu tiên nó sẽ thử lấy ngày hôm nay, và bước này diễn ra ở giữa hai thông báo này — chúng ta không thấy nó được in ra nhưng nó thực sự có chạy. Sau đó Claude nói rằng nó cần cộng thêm 100 ngày, nên nó sẽ dùng hàm add duration to date time. Cuối cùng, nó gọi luôn cả hàm set reminder. Và ngay tại đây chúng ta thấy kết quả hiển thị chính xác: đang đặt lời nhắc sau 100 ngày tính từ ngày hiện tại với nội dung đi khám bác sĩ. Thế là xong! Như bạn thấy đấy, một khi chúng ta đã viết xong toàn bộ phần code nền tảng để triển khai tool use, việc thêm các tool mới thực sự rất dễ dàng và trực quan. Chỉ có đoạn khởi đầu hơi thử thách một chút thôi, và tôi hy vọng bạn đã không mất kiên nhẫn với tôi ở phần trước của học phần này khi chúng ta phải đi qua tất cả những chi tiết xử lý message và part khác nhau đó.
