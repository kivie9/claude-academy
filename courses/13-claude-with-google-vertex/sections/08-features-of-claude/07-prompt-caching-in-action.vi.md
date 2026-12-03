# 8.7 — Prompt caching trong thực tế

- **Khóa học:** Claude trên Google Cloud · **Chương 8:** Các tính năng của Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289200
- **Bản tiếng Anh gốc:** [`07-prompt-caching-in-action.en.md`](./07-prompt-caching-in-action.en.md)

---

Prompt caching là một tính năng tối ưu hóa mạnh mẽ giúp các request rẻ hơn và nhanh hơn khi bạn gửi lặp đi lặp lại cùng một nội dung tới Claude. Request đầu tiên sẽ ghi dữ liệu vào cache, còn các request tiếp theo có thể đọc trực tiếp từ đó. Cache có thời gian sống 5 phút và cực kỳ hữu ích vì nhiều ứng dụng thường xuyên gửi lặp lại các tool schema, system prompt hoặc lịch sử tin nhắn giống hệt nhau.

## Cách Prompt Caching hoạt động

Khi bạn đánh dấu nội dung để cache, Claude sẽ xử lý nội dung đó một lần và lưu lại kết quả. Các request tiếp theo chứa chính xác nội dung đó có thể bỏ qua bước xử lý và đọc thẳng từ cache. Cơ chế này chỉ hoạt động khi nội dung được cache giống hệt nhau — chỉ cần thay đổi một ký tự cũng sẽ làm cache mất hiệu lực.

Bạn có thể đặt nhiều điểm ngắt cache (cache breakpoint) trong cùng một request. Thứ tự cache tuân theo trình tự sau:

- Tool schemas

- System prompt

- Lịch sử tin nhắn

## Thiết lập Caching cho Tool Schema

Để cache các tool schema, bạn cần thêm trường `cache_control` vào tool cuối cùng trong danh sách. Dưới đây là cách thực hiện đúng mà không làm thay đổi các tool schema gốc của bạn:

```
if tools:
tools_clone = tools.copy()
last_tool = tools_clone[-1].copy()
last_tool["cache_control"] = {"type": "ephemeral"}
tools_clone[-1] = last_tool
params["tools"] = tools_clone
```

Cách tiếp cận này tạo bản sao của cả danh sách tools lẫn tool schema cuối cùng trước khi thêm trường cache control. Điều này giúp tránh vô tình chỉnh sửa các định nghĩa tool gốc, vốn có thể gây sự cố nếu sau này bạn sắp xếp lại thứ tự các tool.

## Caching cho System Prompt

Đối với system prompt, bạn cần cấu trúc tham số system dưới dạng một danh sách gồm khối văn bản có chứa trường cache control:

```
if system:
params["system"] = [
{
"type": "text",
"text": system,
"cache_control": {"type": "ephemeral"}
}
]
```

## Hiểu về hành vi của Cache

Khi bạn gửi request đầu tiên với nội dung có thể cache, bạn sẽ thấy `cache_creation_input_tokens` trong trường usage. Giá trị này cho biết số token mà Claude đã ghi vào cache. Ở các request tiếp theo với nội dung giống hệt, bạn sẽ thấy `cache_read_input_tokens` thay thế.

Nếu cùng một request có cả nội dung đã cache và nội dung mới, bạn có thể thấy cả lượt đọc cache lẫn lượt ghi cache. Ví dụ, nếu bạn giữ nguyên các tool schema nhưng thay đổi system prompt, hệ thống sẽ đọc các tool từ cache trong khi ghi system prompt mới vào cache.

## Vô hiệu hóa cache

Cache cực kỳ nhạy với các thay đổi. Chỉ cần chỉnh sửa một ký tự trong phần mô tả tool schema, system prompt hoặc bất kỳ nội dung nào được cache, mục cache đó sẽ bị vô hiệu hóa. Khi điều này xảy ra, Claude coi đó là nội dung hoàn toàn mới và tạo một mục cache mới.

Độ nhạy này có nghĩa là bạn nên cân nhắc kỹ lưỡng những gì cần cache. Các tool schema và system prompt giữ nguyên ổn định qua nhiều request là những ứng cử viên lý tưởng. Nội dung động thay đổi thường xuyên sẽ không nhận được lợi ích từ việc caching.

## Triển khai thực tế

Trong thực tế, bạn nên tích hợp sẵn caching vào các hàm chat của mình theo mặc định. Hầu hết các ứng dụng đều sử dụng cùng một bộ tool schema và system prompt qua nhiều request, khiến chúng trở nên hoàn hảo cho việc caching. Lợi ích về hiệu năng và chi phí là rất đáng kể khi bạn thực hiện nhiều request có nội dung tương tự nhau.

Hãy nhớ rằng caching có giá trị nhất khi bạn gửi lặp đi lặp lại cùng một nội dung. Vì điều này xảy ra rất thường xuyên trong các ứng dụng thực tế — đặc biệt là với tool schema và system prompt — việc triển khai caching sớm trong quá trình phát triển sẽ mang lại lợi ích lớn khi ứng dụng của bạn mở rộng quy mô.

#### Tải xuống

- [003_caching.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289200) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Đã đến lúc bắt tay vào thực hành với prompt caching. Tôi đã tạo một notebook mới tên là 003 caching. Tất nhiên bạn sẽ thấy tệp này được đính kèm trong bài giảng. Bên trong đây, bạn sẽ thấy một phần có tên là prompt dài 6K token. Phần này dùng để làm system prompt. Chúng ta sẽ sử dụng nó ngay sau đây. Ngoài ra còn có một phần tool schema với nhiều tool schema khác nhau được định nghĩa bên trong. Tất cả các tool schema này cộng lại tổng cộng khoảng 1.7K token. Chúng ta sẽ cập nhật hàm `chat` nằm trong cell phía trên có tên là helper functions. Chúng ta sẽ đảm bảo rằng hàm `chat` luôn bật mặc định prompt caching cho cả tool schema và system prompt. Hãy để tôi chỉ cho bạn cách thực hiện. Trong cell helper functions, tôi sẽ cuộn xuống hàm `chat` của chúng ta. Nó nằm ngay đây. Cuộn xuống thêm một chút, bạn sẽ thấy tôi đã thêm hai mục việc cần làm (to-do). Thứ nhất, nếu danh sách `tools` được truyền vào, tôi muốn luôn cache danh sách tools đó. Thứ hai, nếu chúng ta truyền vào một system prompt, tôi cũng muốn cache nó luôn. Hãy nhớ rằng chúng ta có thể có nhiều cache breakpoint khác nhau trong cùng một request. Vì vậy, nếu chúng ta truyền cả

**[01:04]** một system prompt và một danh sách `tools`, chúng ta sẽ thiết lập hai cache breakpoint khác nhau. Trước tiên, hãy xử lý việc cache danh sách `tools`. Để làm điều này, hãy nhớ rằng chúng ta cần chỉnh sửa tool schema cuối cùng mà chúng ta truyền vào Claude. Cụ thể là chúng ta cần thêm trường cache control vào đó. Chúng ta có thể làm kiểu như thế này: chỉ cần lấy `tools[-1]` rồi đặt trường cache control với `type` là `ephemeral`. Như thế này. Cách này chắc chắn chạy được, nhưng không phải là kỹ thuật lập trình tốt nhất. Bạn thấy đấy, việc này thực chất sẽ làm thay đổi trực tiếp tool schema của chúng ta bằng cách gắn trường cache control vào nó. Có thể có một số tình huống trong ứng dụng mà sau này chúng ta quyết định thay đổi thứ tự các tool schema truyền vào. Và nếu làm vậy, chúng ta sẽ vô tình có nhiều cache breakpoint khác nhau được thiết lập bên trong danh sách tool schema, điều mà có lẽ không phải là thứ chúng ta mong muốn. Vậy nên một cách làm tốt hơn một chút là trước tiên tạo một bản sao của danh sách `tools`.

**[02:03]** Sau đó, chúng ta sẽ nhân bản tool schema cuối cùng ở bên trong và thêm trường cache control vào đó. Hãy xem cách thực hiện nhé. Tôi sẽ tạo một biến mới gọi là tools clone bằng cách gọi `tools.copy`. Lệnh này sẽ tạo một bản sao hoàn toàn của danh sách. Tiếp theo, tôi sẽ sao chép tool cuối cùng ở bên trong đó, rồi thêm trường cache control vào tool schema cuối cùng với type là ephemeral. Sau đó, tôi sẽ ghi đè phần tử cuối cùng trong tools clone bằng bản sao tool schema vừa tạo — tools clone ở vị trí -1 sẽ là tool cuối cùng — rồi gán tools clone cho tham số tools. Nhắc lại nhanh một chút ở đây, toàn bộ logic sao chép này thực ra không hoàn toàn bắt buộc, nhưng đây là thói quen tốt phòng trường hợp sau này chúng ta muốn thay đổi danh sách tool vào một lúc nào đó. Tiếp theo, chúng ta sẽ xử lý phần TODO thứ hai. Nếu chúng ta truyền vào một system prompt, tôi

**[03:06]** muốn đảm bảo rằng chúng ta luôn đặt một cache breakpoint trên đó. Để làm vậy, tôi sẽ xóa dòng chú thích đi. Tôi sẽ thay thế `system` bằng một danh sách. Chúng ta sẽ đặt vào bên trong đây một khối văn bản (text block). Vậy nó sẽ là một dictionary có `type` là `text`, `text` là `system`, và cuối cùng là `cache_control` với `type` là `ephemeral`. Vậy là xong. Được rồi, giờ hãy chạy cell này. Chúng ta sẽ đi xuống tận dưới cùng để kiểm tra cơ chế caching vừa thiết lập. Ở dưới cùng đây, tôi đã định nghĩa sẵn một danh sách `tools`. Đây là các tool schema được định nghĩa trong cell ngay phía trên. Chúng ta cũng có system prompt rất lớn ở ngay đây mang tên `prompt`. Trước tiên, hãy thử không truyền gì vào cả. Tức là không có danh sách `tools`, cũng chẳng có system prompt nào. Chúng ta chỉ xem số lượng token được sử dụng để xử lý tin nhắn "1 cộng 1 bằng mấy?" và tạo phản hồi. Khi tôi chạy đoạn này, tôi nhận được kết quả đầu ra và có thể thấy một trường `usage` bên trong. Có vẻ như chúng ta đã gửi vào 14 token và nhận ra 11 token. Giờ hãy thử thêm

**[04:11]** danh sách `tools` của chúng ta vào. Khi tôi thêm nó vào và chạy lại, bây giờ chúng ta sẽ thấy một trường `usage` rất khác. Lúc này `usage` của chúng ta có `cache_creation_input_tokens` là 1700. Điều đó có nghĩa là Claude đã nhận thấy chúng ta muốn cache các schema của mình. Vì vậy nó đã ghi vào cache tổng cộng khoảng 1700 token. Bây giờ nếu chúng ta thực hiện ngay một request tiếp theo mà không thay đổi bất cứ điều gì, chúng ta sẽ thấy rằng mình sẽ đọc một số lượng token nhất định từ cache. Vậy là bây giờ chúng ta có `cache_read` là 1700. Điều đó có nghĩa là chúng ta đã lưu trữ thành công các schema vào trong cache và sau đó truy xuất lại chúng ở một thời điểm tiếp theo. Bây giờ, nếu chúng ta thay đổi tin nhắn của người dùng ở đây theo bất kỳ cách nào, chẳng hạn bằng cách xóa dấu chấm hỏi ở cuối rồi chạy lại, chúng ta vẫn sẽ đọc được từ cache vì hãy nhớ rằng thứ tự caching là danh sách `tools`, sau đó đến system prompt, rồi mới đến các tin nhắn. Vì vậy chúng ta vẫn sẽ đọc từ cache như thế này. Tuy nhiên, nếu chúng ta thay đổi bất kỳ tool nào theo bất cứ cách nào đi chăng nữa, chúng ta sẽ làm mất hiệu lực của cache. Vì vậy nếu tôi đi tới

**[05:15]** danh sách tools, tôi sẽ thay đổi phần mô tả ở ngay tool đầu tiên. Tôi sẽ bỏ chữ S ở từ ads, để giờ chỉ còn là add a specified duration. Lúc này nếu tôi chạy lại cell, tôi đã làm thay đổi tool schema của mình. Điều đó có nghĩa là cache breakpoint mà chúng ta đã áp dụng cho toàn bộ các tool sẽ không còn hiệu lực nữa. Nếu tôi chạy lại cell dưới cùng một lần nữa, chúng ta sẽ thấy giá trị usage được cập nhật. Vậy là bây giờ chúng ta lại có một lần ghi cache (cache write) nữa, chứ không còn đọc cache nữa. Chúng ta quay lại trạng thái ghi vì đã gửi lên một danh sách tools mà đối với Claude thì hoàn toàn khác so với trước. Được rồi, giờ hãy thử thêm system prompt vào nhé. Tôi sẽ vào hàm chat và thêm vào phần mã system prompt. Khi chúng ta thực hiện request này, hãy nhớ thứ tự caching là: tools trước, rồi đến system prompt, và cuối cùng là danh sách messages.

**[06:04]** Vì chúng ta giữ nguyên hoàn toàn danh sách tools nhưng lại thay đổi system prompt, tôi kỳ vọng sẽ thấy cả một phần đọc cache (cache read) và một phần ghi cache (cache write) diễn ra cùng lúc. Phần đọc cache mà chúng ta thấy là nhờ việc tái sử dụng cùng một danh sách tools. Còn phần ghi cache xảy ra vì chúng ta đang tạo thêm một cache breakpoint mới khi gửi lên prompt mới này. Giờ tôi sẽ chạy đoạn này. Và bây giờ chúng ta sẽ thấy... đây rồi, một lượt đọc cache là 1700 và một lượt ghi cache là 6.3. Tương tự như với danh sách tools, nếu chúng ta quay lên phần system prompt và thay đổi prompt này theo bất kỳ cách nào, chẳng hạn chỉ cần xóa từ builder ở ngay cuối đây rồi chạy lại cell đó. Thì một lần nữa, đối với Claude, nếu chúng ta gửi thêm một request khác, đây sẽ là một system prompt hoàn toàn khác.

**[06:52]** Do đó, chúng ta sẽ mất toàn bộ dữ liệu cache đã có trước đó cho phần system prompt. Giờ tôi sẽ gửi lại request này, và một lần nữa chúng ta thấy lượng đọc cache khoảng 1.7, đây rồi. Sau đó, chúng ta lại ghi phần system prompt hoàn toàn mới này vào cache, thêm 6.3 nữa. Được rồi các bạn, đó chính là prompt caching. Nhắc lại một lần nữa, bạn sẽ rất thường xuyên sử dụng prompt caching bất cứ khi nào bạn gửi nội dung giống hệt nhau, dù là dưới dạng cùng một danh sách messages, cùng các tool schemas, hay cùng một system prompt.
