# 2.2 — Streaming tool call: Không còn biểu tượng chờ bị đơ

- **Khóa học:** Tool use với Messages API · **Chương 2:** Tool call song song và dạng streaming
- **Link bài học gốc:** https://academy.claude.com/courses/tool-use-with-the-messages-api/streaming-tool-calls
- **Bản tiếng Anh gốc:** [`02-streaming-tool-calls-no-more-frozen-spinners.en.md`](./02-streaming-tool-calls-no-more-frozen-spinners.en.md)

---

Streaming tool call: Không còn biểu tượng chờ bị đơ

Tóm tắtBản chép lời

Agent của bạn mất tám giây để trả lời, và người dùng phải nhìn chằm chằm vào biểu tượng chờ đứng im suốt cả tám giây đó. Thực ra mô hình vẫn đang làm việc hữu ích suốt thời gian ấy, chỉ là giao diện UI của bạn không thể nhìn thấy mà thôi. Giả sử một agent hỗ trợ đang tra cứu thông tin dự án trong khi nhân viên ngồi chờ. Dưới đây là cách tool call hoạt động ở chế độ streaming, và cách biến tám giây im lặng đó thành một dòng trạng thái cập nhật theo thời gian thực.

Khi đặt stream: true, phản hồi sẽ trả về dưới dạng các server-sent events. Với văn bản thuần, bạn nhận được các sự kiện content_block_delta mang theo các chunk text_delta. Phần này ai cũng đã thấy rồi. Nhưng tool call khi streaming lại hơi khác một chút. Một tool call bắt đầu bằng content_block_start. Lúc này tên tool đã có, nhưng phần input vẫn còn trống.

Các tham số sẽ đến tiếp theo, dưới dạng một chuỗi sự kiện content_block_delta mang theo các chunk input_json_delta. Mỗi chunk chứa một chuỗi partial_json, tức là một mảnh của JSON đầu vào. Sau đó, content_block_stop sẽ đóng block lại, và message_delta ở cuối cùng sẽ mang stop_reason là tool_use — đó là tín hiệu để bạn thực sự chạy tool.

Hãy lưu ý rằng các mảnh JSON này có thể bị cắt ở bất kỳ đâu: giữa tên key, giữa giá trị, hoặc giữa một chuỗi escape — một chunk có thể chỉ là phần đầu như thế này, còn chunk tiếp theo mới là phần còn lại.

Thậm chí một số delta có thể là chuỗi rỗng. Vì vậy nguyên tắc là phải tích lũy các mảnh partial_json vào một buffer nào đó, và đừng parse cho đến khi nhận được content_block_stop. Nếu Claude thực hiện nhiều tool call trong một lượt, mỗi block sẽ có index riêng. Do đó, hãy giữ một buffer riêng cho từng index, nếu không các mảnh sẽ trộn lẫn vào nhau thành dữ liệu hỏng. Nếu bạn đang dùng SDK chính thức, messages.stream sẽ tự động xử lý phần buffer đó và cung cấp cho bạn các sự kiện đã tích lũy cùng với message cuối cùng đã được parse. Tuy nhiên, việc hiểu lớp dữ liệu thô vẫn rất quan trọng, vì đó chính là thứ bạn sẽ phải debug khi có sự cố xảy ra trên đường truyền.

Đây là giao diện hỗ trợ mà tôi đã xây dựng với hai phiên bản đặt cạnh nhau, làm chậm lại ba lần để chúng ta cùng quan sát. Bên trái không dùng streaming, chỉ có một biểu tượng chờ xoay tròn. Còn bên phải có dùng streaming. Bạn có thể thấy màn hình hiển thị "Checking MEG-2026-0142."

Code của tôi đã phát hiện ra mã dự án ngay cả trước khi tool kịp chạy. Còn bên trái thì vẫn cứ chờ. Ở tốc độ bình thường, cả hai đều mất khoảng bảy giây rưỡi. Thời gian chờ là như nhau, nhưng ở bên phải, tôi có thể hiển thị trực quan những gì thực sự đang diễn ra.

Nhờ vậy, tôi nhận được trạng thái chỉ sau 1,8 giây kể từ khi bắt đầu chạy. Còn đây là lớp dữ liệu thô ở bên dưới: các mảnh đang được gom dần vào buffer. Ngay khi mã dự án xuất hiện đầy đủ, trạng thái liền chuyển sang đang kiểm tra.

Input của tool được stream dưới dạng các mảnh input_json_delta với tên tool có trước và các tham số nhỏ giọt theo sau. Hãy buffer theo từng index của block, chỉ parse khi block kết thúc, và chạy tool khi stop_reason là tool_use.

Hãy để SDK lo phần tích lũy giúp bạn, nhưng vẫn cần nắm rõ định dạng truyền tải phòng khi có ngày bạn phải debug. Mô hình vốn dĩ chưa bao giờ bị đơ. Giờ thì giao diện UI của bạn cũng biết điều đó rồi.

*Video này được quay vào tháng 9 năm 2026 và phần code sử dụng Claude Sonnet 5 (`claude-sonnet-5`). Kết quả của bạn có thể khác trên các mô hình mới hơn.*

Giả sử người dùng của bạn phải nhìn biểu tượng chờ suốt tám giây. Điều đó xảy ra là vì vòng lặp tool của bạn gửi từng request, chờ đợi, rồi mới nhận lại một phản hồi hoàn chỉnh.

Trong khoảng thời gian đó, Claude chọn một tool và viết input cho nó, code của bạn chạy tool, rồi Claude viết câu trả lời. Code của bạn chỉ nhìn thấy từng phản hồi sau khi nó đã hoàn tất, nên giao diện UI chẳng có gì để hiển thị trong lúc Claude đang viết.

Meridian hiện đang gặp đúng vấn đề này. Agent hỗ trợ của họ được viết bằng Python để trả lời câu hỏi của nhân viên về các dự án. Khi một nhân viên hỏi "Hạng mục trạm bơm đang ở trạng thái nào?", màn hình chỉ hiện "thinking..." cho đến khi có câu trả lời.

Streaming sẽ thay đổi những gì nhân viên đó nhìn thấy. **Với streaming, code của bạn nhận được phản hồi từng phần một, ngay cả trước khi nó hoàn tất.** Nhờ vậy, màn hình của Meridian có thể hiển thị "Looking up project..." ngay khi Claude vừa chọn tool.

## Một tool call được stream trông như thế nào

Tại nơi vòng lặp tool gửi request, hãy thay `client.messages.create(...)` bằng [client.messages.stream(...)](https://platform.claude.com/docs/en/build-with-claude/streaming#streaming-with-sdks). Khi đó, phản hồi sẽ trả về dưới dạng một chuỗi [server-sent events](https://platform.claude.com/docs/en/build-with-claude/streaming) — các thông điệp JSON nhỏ mà mỗi thông điệp đều có một trường `type`.

Một phản hồi được tạo thành từ các content block (gọi tắt là block), gồm một block cho mỗi đoạn văn bản của Claude và một block cho mỗi tool call. Block của tool call có `type` là `tool_use`. Các mô hình hiện tại cũng có thể thêm các thinking block, nhưng code trong bài học này bỏ qua chúng.

Hãy hình dung một người bạn đang đọc số điện thoại cho bạn qua điện thoại. Đầu tiên, họ nói cho bạn biết đó là số của ai: "Đây là số của thợ sửa ống nước nhé." Sau đó, họ đọc từng vài chữ số một, ngắt ở bất kỳ chỗ nào họ muốn. Cuối cùng, họ nói "Hết rồi đấy."

**Block của một tool call cũng đến theo đúng cách đọc số điện thoại đó.** Một sự kiện mở block ra, một hoặc nhiều sự kiện điền dữ liệu vào, và một sự kiện đóng block lại. Dưới đây là các sự kiện trong tool call của Meridian.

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

## Hiển thị tool được chọn ngay khi block của nó mở ra

**Tên của tool nằm trong `content_block_start`, sự kiện đầu tiên của block.** Khi sự kiện đó đến, code của bạn có thể cập nhật dòng trạng thái — dòng chữ duy nhất mà giao diện UI hiển thị trong lúc người dùng chờ đợi.

Meridian lưu một dict nhỏ là `STATUS` để ánh xạ tên từng tool sang câu chữ dành cho người dùng, nhờ đó `lookup_project_status` sẽ hiển thị thành "Looking up project..." trên màn hình.

## Ghép hoàn chỉnh request streaming

**Khi stream kết thúc, hãy gọi `stream.get_final_message()` để lấy phản hồi hoàn chỉnh — chính là loại đối tượng mà `client.messages.create(...)` trả về.** Vì vậy, phần còn lại của vòng lặp tool vẫn giữ nguyên như cũ.

Dưới đây là request streaming của Meridian. `on_status` là hàm do bạn viết để hiển thị một chuỗi lên dòng trạng thái.

Hãy chọn dòng code trong chương trình thực hiện nhiệm vụ này.

Nhiệm vụ 1 / 5

Bạn muốn gọi hàm cập nhật dòng trạng thái với thông điệp tương ứng cho tool mà Claude đã chọn.

STATUS = {    "lookup_project_status": "Looking up project...",    "get_site_weather": "Checking site weather...",}

with client.messages.stream(    model="claude-sonnet-5", max_tokens=1024,    tools=tools, messages=messages,) as stream:    for event in stream:        if event.type == "content_block_start":            if event.content_block.type == "tool_use":                on_status(STATUS[event.content_block.name])    resp = stream.get_final_message()

Nhiệm vụ tiếp theoLàm lại từ đầu

## Điểm chính cần nhớ

- Một tool call được stream sẽ gửi đến tên tool trước, sau đó mới đến các phần của input.

- Ngay khi `content_block_start` đến, hãy hiển thị tool được chọn bằng ngôn từ mà người dùng hiểu được.

- `stream.get_final_message()` trả về phản hồi hoàn chỉnh, nên phần còn lại trong vòng lặp tool của bạn không cần thay đổi.
