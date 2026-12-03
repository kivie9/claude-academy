# 2.2 — Streaming tool calls: No more frozen spinners
**Tiêu đề (VI):** Streaming tool call: Không còn biểu tượng chờ bị đơ
- **Khóa học:** Tool use with the Messages API · **Chương 2:** Parallel and streamed tool calls
- **Link bài học gốc:** https://academy.claude.com/courses/tool-use-with-the-messages-api/streaming-tool-calls
- **Bản tiếng Anh nguyên gốc:** [`02-streaming-tool-calls-no-more-frozen-spinners.en.md`](./02-streaming-tool-calls-no-more-frozen-spinners.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Streaming tool calls: No more frozen spinners

**VI:** Streaming tool call: Không còn biểu tượng chờ bị đơ

> **EN:**
> SummaryTranscript

**VI:** Tóm tắtBản chép lời

> **EN:**
> Your agent takes eight seconds to answer, and your user stares at a frozen spinner for all eight of them. The model was actually doing some useful work this whole time, but your UI just couldn't see it. Say a support agent is looking up a project while an employee waits. Here's how tool calls stream, and how to turn those eight silent seconds into a live status line.

**VI:** Agent của bạn mất tám giây để trả lời, và người dùng phải nhìn chằm chằm vào biểu tượng chờ đứng im suốt cả tám giây đó. Thực ra mô hình vẫn đang làm việc hữu ích suốt thời gian ấy, chỉ là giao diện UI của bạn không thể nhìn thấy mà thôi. Giả sử một agent hỗ trợ đang tra cứu thông tin dự án trong khi nhân viên ngồi chờ. Dưới đây là cách tool call hoạt động ở chế độ streaming, và cách biến tám giây im lặng đó thành một dòng trạng thái cập nhật theo thời gian thực.

> **EN:**
> Set stream: true and the response arrives as server-sent events. For plain text, you get content_block_delta events carrying text_delta chunks. Everyone's seen that part already. Tool calls stream a bit differently. A tool call starts with content_block_start. The tool name is there, but the input is empty.

**VI:** Khi đặt stream: true, phản hồi sẽ trả về dưới dạng các server-sent events. Với văn bản thuần, bạn nhận được các sự kiện content_block_delta mang theo các chunk text_delta. Phần này ai cũng đã thấy rồi. Nhưng tool call khi streaming lại hơi khác một chút. Một tool call bắt đầu bằng content_block_start. Lúc này tên tool đã có, nhưng phần input vẫn còn trống.

> **EN:**
> The arguments arrive next, as a series of content_block_delta events carrying input_json_delta chunks. Each chunk has a partial_json string, a fragment of the input JSON. Then content_block_stop closes the block, and the message_delta at the end carries stop_reason tool_use, which is your cue to actually run the tool.

**VI:** Các tham số sẽ đến tiếp theo, dưới dạng một chuỗi sự kiện content_block_delta mang theo các chunk input_json_delta. Mỗi chunk chứa một chuỗi partial_json, tức là một mảnh của JSON đầu vào. Sau đó, content_block_stop sẽ đóng block lại, và message_delta ở cuối cùng sẽ mang stop_reason là tool_use — đó là tín hiệu để bạn thực sự chạy tool.

> **EN:**
> Now, taking into consideration that the fragments of the JSON split anywhere. Mid-key, mid-value, mid-escape-sequence, a chunk might be this right here, and the next might be the rest of it.

**VI:** Hãy lưu ý rằng các mảnh JSON này có thể bị cắt ở bất kỳ đâu: giữa tên key, giữa giá trị, hoặc giữa một chuỗi escape — một chunk có thể chỉ là phần đầu như thế này, còn chunk tiếp theo mới là phần còn lại.

> **EN:**
> And some deltas could even be empty strings. So the rule is to accumulate partial_json fragments into a buffer of some sort. And don't parse until content_block_stop. If Claude makes several tool calls in one turn, each block has its own index. So keep one buffer per index or the fragments interleave into garbage. If you're using an official SDK, well, the messages.stream does the buffering for you and hands you an accumulated events plus a final parsed message. Knowing the raw layer still matters, though, because it's what you'll be debugging when something looks wrong on the wire.

**VI:** Thậm chí một số delta có thể là chuỗi rỗng. Vì vậy nguyên tắc là phải tích lũy các mảnh partial_json vào một buffer nào đó, và đừng parse cho đến khi nhận được content_block_stop. Nếu Claude thực hiện nhiều tool call trong một lượt, mỗi block sẽ có index riêng. Do đó, hãy giữ một buffer riêng cho từng index, nếu không các mảnh sẽ trộn lẫn vào nhau thành dữ liệu hỏng. Nếu bạn đang dùng SDK chính thức, messages.stream sẽ tự động xử lý phần buffer đó và cung cấp cho bạn các sự kiện đã tích lũy cùng với message cuối cùng đã được parse. Tuy nhiên, việc hiểu lớp dữ liệu thô vẫn rất quan trọng, vì đó chính là thứ bạn sẽ phải debug khi có sự cố xảy ra trên đường truyền.

> **EN:**
> So here's a support UI that I built with two builds side by side. Slow down three times so we can watch it. On the left here, we'll have no streaming, just a spinner. But on the right, we have streaming. You can see it says "Checking MEG-2026-0142."

**VI:** Đây là giao diện hỗ trợ mà tôi đã xây dựng với hai phiên bản đặt cạnh nhau, làm chậm lại ba lần để chúng ta cùng quan sát. Bên trái không dùng streaming, chỉ có một biểu tượng chờ xoay tròn. Còn bên phải có dùng streaming. Bạn có thể thấy màn hình hiển thị "Checking MEG-2026-0142."

> **EN:**
> My code spotted the project ID before the tool even ran. And then there's the left one. At normal speed, both take about seven and a half seconds. They both have the same wait, but on the right, I can visually simulate what's actually happening.

**VI:** Code của tôi đã phát hiện ra mã dự án ngay cả trước khi tool kịp chạy. Còn bên trái thì vẫn cứ chờ. Ở tốc độ bình thường, cả hai đều mất khoảng bảy giây rưỡi. Thời gian chờ là như nhau, nhưng ở bên phải, tôi có thể hiển thị trực quan những gì thực sự đang diễn ra.

> **EN:**
> So I kind of get a status 1.8 seconds into the run. So here's the raw layer underneath of it. The fragments are piling up in the buffer. Once the project ID is there, that's when the status switched to checking.

**VI:** Nhờ vậy, tôi nhận được trạng thái chỉ sau 1,8 giây kể từ khi bắt đầu chạy. Còn đây là lớp dữ liệu thô ở bên dưới: các mảnh đang được gom dần vào buffer. Ngay khi mã dự án xuất hiện đầy đủ, trạng thái liền chuyển sang đang kiểm tra.

> **EN:**
> Tool inputs stream as input_json_delta fragments with the name up front and the arguments trickling in. Buffer per block index, parse only at block stop, and run the tool when stop_reason says tool_use.

**VI:** Input của tool được stream dưới dạng các mảnh input_json_delta với tên tool có trước và các tham số nhỏ giọt theo sau. Hãy buffer theo từng index của block, chỉ parse khi block kết thúc, và chạy tool khi stop_reason là tool_use.

> **EN:**
> Let the SDK accumulate for you, but know the wire format for the day that you have to debug it. The model was never frozen. Now, your UI knows it too.

**VI:** Hãy để SDK lo phần tích lũy giúp bạn, nhưng vẫn cần nắm rõ định dạng truyền tải phòng khi có ngày bạn phải debug. Mô hình vốn dĩ chưa bao giờ bị đơ. Giờ thì giao diện UI của bạn cũng biết điều đó rồi.

> **EN:**
> *This video was recorded in September 2026, and its code uses Claude Sonnet 5 (`claude-sonnet-5`). Your results may differ on newer models.*

**VI:** *Video này được quay vào tháng 9 năm 2026 và phần code sử dụng Claude Sonnet 5 (`claude-sonnet-5`). Kết quả của bạn có thể khác trên các mô hình mới hơn.*

> **EN:**
> Say your user watches a spinner for eight seconds. That happens because your tool loop sends each request, waits, and gets back a finished response.

**VI:** Giả sử người dùng của bạn phải nhìn biểu tượng chờ suốt tám giây. Điều đó xảy ra là vì vòng lặp tool của bạn gửi từng request, chờ đợi, rồi mới nhận lại một phản hồi hoàn chỉnh.

> **EN:**
> In that time Claude picks a tool and writes its input, your code runs the tool, and Claude writes the answer. Your code sees each response only once it is finished, so your UI has nothing to show while Claude writes.

**VI:** Trong khoảng thời gian đó, Claude chọn một tool và viết input cho nó, code của bạn chạy tool, rồi Claude viết câu trả lời. Code của bạn chỉ nhìn thấy từng phản hồi sau khi nó đã hoàn tất, nên giao diện UI chẳng có gì để hiển thị trong lúc Claude đang viết.

> **EN:**
> Meridian has this problem today. Its support agent is written in Python and answers employees' questions about projects. When an employee asks "What's the status of the pump station job?" the screen says "thinking..." until the answer comes.

**VI:** Meridian hiện đang gặp đúng vấn đề này. Agent hỗ trợ của họ được viết bằng Python để trả lời câu hỏi của nhân viên về các dự án. Khi một nhân viên hỏi "Hạng mục trạm bơm đang ở trạng thái nào?", màn hình chỉ hiện "thinking..." cho đến khi có câu trả lời.

> **EN:**
> Streaming changes what that employee sees. **With streaming, your code gets the response piece by piece, before it is finished.** So Meridian's screen can say "Looking up project..." as soon as Claude picks the tool.

**VI:** Streaming sẽ thay đổi những gì nhân viên đó nhìn thấy. **Với streaming, code của bạn nhận được phản hồi từng phần một, ngay cả trước khi nó hoàn tất.** Nhờ vậy, màn hình của Meridian có thể hiển thị "Looking up project..." ngay khi Claude vừa chọn tool.

## What a streamed tool call looks like
## Một tool call được stream trông như thế nào

> **EN:**
> Where your tool loop sends its request, replace `client.messages.create(...)` with [client.messages.stream(...)](https://platform.claude.com/docs/en/build-with-claude/streaming#streaming-with-sdks). The response then arrives as a series of [server-sent events](https://platform.claude.com/docs/en/build-with-claude/streaming), small JSON messages that each have a `type`.

**VI:** Tại nơi vòng lặp tool gửi request, hãy thay `client.messages.create(...)` bằng [client.messages.stream(...)](https://platform.claude.com/docs/en/build-with-claude/streaming#streaming-with-sdks). Khi đó, phản hồi sẽ trả về dưới dạng một chuỗi [server-sent events](https://platform.claude.com/docs/en/build-with-claude/streaming) — các thông điệp JSON nhỏ mà mỗi thông điệp đều có một trường `type`.

> **EN:**
> A response is made of content blocks, or blocks for short, with one block for each stretch of Claude's text and one for each tool call. A tool call's block has the type `tool_use`. Current models can also add thinking blocks, which this lesson's code ignores.

**VI:** Một phản hồi được tạo thành từ các content block (gọi tắt là block), gồm một block cho mỗi đoạn văn bản của Claude và một block cho mỗi tool call. Block của tool call có `type` là `tool_use`. Các mô hình hiện tại cũng có thể thêm các thinking block, nhưng code trong bài học này bỏ qua chúng.

> **EN:**
> Picture a friend reading you a phone number over the phone. First they tell you whose number it is: "Here's the plumber's number." Then they read it out a few digits at a time, stopping wherever they like. Finally they say "That's it."

**VI:** Hãy hình dung một người bạn đang đọc số điện thoại cho bạn qua điện thoại. Đầu tiên, họ nói cho bạn biết đó là số của ai: "Đây là số của thợ sửa ống nước nhé." Sau đó, họ đọc từng vài chữ số một, ngắt ở bất kỳ chỗ nào họ muốn. Cuối cùng, họ nói "Hết rồi đấy."

> **EN:**
> **A tool call's block arrives the way the phone number did.** One event opens it, one or more events fill it, and one event closes it. Here are the events of Meridian's tool call.

**VI:** **Block của một tool call cũng đến theo đúng cách đọc số điện thoại đó.** Một sự kiện mở block ra, một hoặc nhiều sự kiện điền dữ liệu vào, và một sự kiện đóng block lại. Dưới đây là các sự kiện trong tool call của Meridian.

```text
{"type": "content_block_start", "index": 0,
 "content_block": {"type": "tool_use", "id": "toolu_01",
                   "name": "lookup_project_status", "input": {}}}
{"type": "content_block_delta", "index": 0,
 "delta": {"type": "input_json_delta", "partial_json": "{\"project_"}}
{"type": "content_block_delta", "index": 0,
 "delta": {"type": "input_json_delta", "partial_json": "id\": \"MEG-2"}}
{"type": "content_block_delta", "index": 0,
 "delta": {"type": "input_json_delta", "partial_json": "026-0142\"}"}}
{"type": "content_block_stop", "index": 0}
```

## Show the chosen tool as soon as its block opens
## Hiển thị tool được chọn ngay khi block của nó mở ra

> **EN:**
> **The tool's name is in `content_block_start`, the block's first event.** When that event arrives, your code can update the status line, the one line of text your UI shows while your user waits.

**VI:** **Tên của tool nằm trong `content_block_start`, sự kiện đầu tiên của block.** Khi sự kiện đó đến, code của bạn có thể cập nhật dòng trạng thái — dòng chữ duy nhất mà giao diện UI hiển thị trong lúc người dùng chờ đợi.

> **EN:**
> Meridian keeps a small dict, `STATUS`, that maps each tool's name to words for the user, so `lookup_project_status` becomes "Looking up project..." on the screen.

**VI:** Meridian lưu một dict nhỏ là `STATUS` để ánh xạ tên từng tool sang câu chữ dành cho người dùng, nhờ đó `lookup_project_status` sẽ hiển thị thành "Looking up project..." trên màn hình.

## Put the streaming request together
## Ghép hoàn chỉnh request streaming

> **EN:**
> **When the stream ends, call `stream.get_final_message()` to get the finished response, the same kind of object that `client.messages.create(...)` returns.** So the rest of your tool loop stays as it was.

**VI:** **Khi stream kết thúc, hãy gọi `stream.get_final_message()` để lấy phản hồi hoàn chỉnh — chính là loại đối tượng mà `client.messages.create(...)` trả về.** Vì vậy, phần còn lại của vòng lặp tool vẫn giữ nguyên như cũ.

> **EN:**
> Here is Meridian's streaming request. `on_status` is a function you write that shows a string as the status line.

**VI:** Dưới đây là request streaming của Meridian. `on_status` là hàm do bạn viết để hiển thị một chuỗi lên dòng trạng thái.

> **EN:**
> Select the line of the program that does this job.

**VI:** Hãy chọn dòng code trong chương trình thực hiện nhiệm vụ này.

> **EN:**
> Job 1 of 5

**VI:** Nhiệm vụ 1 / 5

> **EN:**
> You want to call your status line function with words for the tool Claude chose.

**VI:** Bạn muốn gọi hàm cập nhật dòng trạng thái với thông điệp tương ứng cho tool mà Claude đã chọn.

> **EN:**
> STATUS = {    "lookup_project_status": "Looking up project...",    "get_site_weather": "Checking site weather...",}

**VI:** STATUS = {    "lookup_project_status": "Looking up project...",    "get_site_weather": "Checking site weather...",}

> **EN:**
> with client.messages.stream(    model="claude-sonnet-5", max_tokens=1024,    tools=tools, messages=messages,) as stream:    for event in stream:        if event.type == "content_block_start":            if event.content_block.type == "tool_use":                on_status(STATUS[event.content_block.name])    resp = stream.get_final_message()

**VI:** with client.messages.stream(    model="claude-sonnet-5", max_tokens=1024,    tools=tools, messages=messages,) as stream:    for event in stream:        if event.type == "content_block_start":            if event.content_block.type == "tool_use":                on_status(STATUS[event.content_block.name])    resp = stream.get_final_message()

> **EN:**
> Next jobStart over

**VI:** Nhiệm vụ tiếp theoLàm lại từ đầu

## Key takeaways
## Điểm chính cần nhớ

> **EN:**
> - A streamed tool call arrives with the tool's name first, then its input in pieces.

**VI:** - Một tool call được stream sẽ gửi đến tên tool trước, sau đó mới đến các phần của input.

> **EN:**
> - As soon as `content_block_start` arrives, show the chosen tool in words your user understands.

**VI:** - Ngay khi `content_block_start` đến, hãy hiển thị tool được chọn bằng ngôn từ mà người dùng hiểu được.

> **EN:**
> - `stream.get_final_message()` returns the finished response, so the rest of your tool loop doesn't change.

**VI:** - `stream.get_final_message()` trả về phản hồi hoàn chỉnh, nên phần còn lại trong vòng lặp tool của bạn không cần thay đổi.
