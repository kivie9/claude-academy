# 6.4 — Tool schema

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 6:** Tool use với Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287753
- **Bản tiếng Anh gốc:** [`04-tool-schemas.en.md`](./04-tool-schemas.en.md)

---

00:01

04:39

Sau khi viết xong hàm cho tool, bước tiếp theo là tạo một JSON schema để cho Claude biết hàm của bạn nhận những tham số nào và cách sử dụng nó ra sao. Schema này đóng vai trò như tài liệu hướng dẫn để Claude đọc và hiểu khi nào cũng như cách gọi các tool của bạn.

## Tìm hiểu về JSON Schema

JSON Schema không phải là thứ dành riêng cho AI hay việc gọi tool — đây là một đặc tả xác thực dữ liệu được sử dụng rộng rãi và đã tồn tại từ nhiều năm nay. Cộng đồng AI áp dụng nó vì đây là cách thuận tiện để mô tả các tham số của hàm và xác thực dữ liệu.

Một đặc tả tool hoàn chỉnh gồm ba phần chính:

- name - Tên rõ ràng, mang tính mô tả cho tool của bạn (chẳng hạn như "get_weather")

- description - Mô tả chức năng của tool, thời điểm sử dụng và dữ liệu mà nó trả về

- input_schema - Phần JSON schema thực tế mô tả các tham số của hàm

## Viết mô tả hiệu quả

Phần mô tả tool đóng vai trò rất quan trọng giúp Claude hiểu khi nào nên dùng hàm của bạn. Các best practice (thực hành tốt nhất) bao gồm:

- Viết khoảng 3-4 câu giải thích tool này làm gì

- Mô tả thời điểm Claude nên sử dụng tool

- Giải thích loại dữ liệu mà tool trả về

- Cung cấp mô tả chi tiết cho từng tham số

## Cách đơn giản để tạo Schema

Thay vì tự viết JSON schema từ đầu, bạn có thể dùng chính Claude để tạo ra chúng. Quy trình thực hiện như sau:

- Sao chép mã nguồn hàm tool của bạn

- Mở Claude và yêu cầu viết một JSON schema cho việc gọi tool

- Đưa tài liệu về tool use của Anthropic vào làm ngữ cảnh

- Để Claude tạo ra một schema đúng định dạng và tuân theo các best practice

Prompt nên có nội dung tương tự như sau: "Hãy viết một đặc tả JSON schema hợp lệ phục vụ cho việc gọi tool đối với hàm này. Tuân theo các best practice được nêu trong tài liệu đính kèm."

## Triển khai Schema trong mã nguồn

Khi Claude đã tạo xong schema, hãy sao chép nó vào tệp mã nguồn của bạn. Dưới đây là một quy ước đặt tên tốt mà bạn nên áp dụng:

```
def get_current_datetime(date_format="%Y-%m-%d %H:%M:%S"):
if not date_format:
raise ValueError("date_format cannot be empty")
return datetime.now().strftime(date_format)

get_current_datetime_schema = {
"name": "get_current_datetime",
"description": "Returns the current date and time formatted according to the specified format",
"input_schema": {
"type": "object",
"properties": {
"date_format": {
"type": "string",
"description": "A string specifying the format of the returned datetime. Uses Python's strftime format codes.",
"default": "%Y-%m-%d %H:%M:%S"
}
},
"required": []
}
}
```

Hãy sử dụng quy ước `function_name` đi kèm với `function_name_schema` để giữ cho các schema được sắp xếp gọn gàng và dễ đối chiếu với hàm tương ứng.

## Bổ sung Type Safety

Để kiểm tra kiểu dữ liệu (type checking) tốt hơn, hãy import và sử dụng kiểu `ToolParam` từ thư viện Anthropic:

```
from anthropic.types import ToolParam

get_current_datetime_schema = ToolParam({
"name": "get_current_datetime",
"description": "Returns the current date and time formatted according to the specified format",
# ... rest of schema
})
```

Dù không bắt buộc phải có để code chạy được, việc này giúp ngăn ngừa lỗi kiểu dữ liệu khi bạn dùng schema với API của Claude và giúp mã nguồn của bạn chặt chẽ hơn.

---

## Phụ đề / Lời giảng Video

**[00:00]** Sau khi đã hoàn thiện hàm tool, chúng ta sẽ chuyển sang bước thứ hai: viết một JSON schema. Cuối cùng, chúng ta sẽ gửi toàn bộ cấu hình này cho Claude. Claude sẽ dựa vào đó để hiểu các hàm tool hiện có cũng như những tham số cần truyền vào các hàm này. Điều đầu tiên tôi muốn bạn nắm rõ là bản chất của JSON schema. Toàn bộ đối tượng mà bạn thấy ở phía bên phải thực ra chưa hẳn chỉ là một JSON schema thuần túy. Thay vào đó, ở trên cùng có phần tên (`name`) và phần mô tả (`description`). Tôi sẽ giải thích về hai phần này ngay sau đây. Bên dưới đó có một khóa là `input_schema`, và gán cho khóa đó chính là dictionary kia. Phần mà tôi vừa bôi đen đó mới thực sự là JSON schema theo đúng nghĩa kỹ thuật. Để tôi cung cấp thêm một chút bối cảnh: ý tưởng về JSON schema không gắn riêng với các mô hình ngôn ngữ hay việc gọi tool gì cả. JSON schema là một đặc tả dùng để xác thực dữ liệu — tức là một bộ quy tắc có thể dùng để kiểm tra tính hợp lệ của bất kỳ dữ liệu JSON nào, chứ không dành riêng cho mô hình ngôn ngữ hay tool.

**[01:03]** Đến một thời điểm nào đó, cộng đồng phát triển mô hình ngôn ngữ nhận thấy rằng JSON schema là một cách cực kỳ thuận tiện để kết nối và xử lý các tool call. Đây là một công nghệ phổ biến đã tồn tại từ rất nhiều năm. Hiện tại tôi vẫn chưa giải thích chi tiết đặc tả JSON schema gồm những gì. Nhìn chung, toàn bộ cấu trúc này dùng để thông báo cho Claude biết những tool nào đang sẵn sàng để sử dụng. Chúng ta sẽ cung cấp tên cho tool — trong trường hợp này có thể là `get_weather` — rồi đến phần mô tả cho tool đó. Phần mô tả này nhằm cho Claude biết tool làm gì, khi nào nên dùng và loại dữ liệu mà nó sẽ trả về. Best practice là hãy viết phần mô tả dài khoảng ba đến bốn câu. Vì vậy, dù ở đây tôi chỉ hiển thị ngắn gọn là lấy thời tiết hiện tại, nhưng trong thực tế tôi chắc chắn sẽ muốn viết mô tả dài và chi tiết hơn thế nhiều. Tiếp theo, bên dưới khóa `input_schema` sẽ là phần đặc tả JSON schema thực sự. Phần này mô tả các tham số cần truyền vào hàm của chúng ta. Chẳng hạn trong ví dụ bên này, nếu tôi có một hàm `get_weather` chỉ nhận một tham số là địa điểm (`location`), tôi sẽ đưa `location` vào trong `input_schema`, chỉ định kiểu của nó phải là chuỗi (`string`), kèm theo phần mô tả mục đích

**[02:08]** của tham số đó. Tương tự, chúng ta cũng muốn phần mô tả cho tham số này dài khoảng ba đến bốn câu, giúp Claude hiểu chính xác tham số này kiểm soát điều gì và ảnh hưởng ra sao đến toàn bộ lệnh gọi hàm. Như tôi đã đề cập, có thể bạn sẽ thấy hơi ngại khi nghĩ đến việc phải tự tay viết toàn bộ cấu hình này. May mắn là tôi có một mẹo giúp bạn tạo ra một đặc tả JSON schema gần như hoàn hảo cho mọi tool mà bạn từng xây dựng. Hãy để tôi chỉ cho bạn mẹo đó. Đầu tiên, tôi quay lại trình soạn thảo code và tìm đến hàm tool của mình. Trong bài này, đó là hàm `get_current_date_time`. Sau đó tôi sẽ mang hàm này sang cửa sổ Claude — ở đây tôi đang mở Claude.ai. Tôi sẽ viết một prompt rất đơn giản, yêu cầu Claude viết một đặc tả JSON schema hợp lệ phục vụ cho việc gọi tool đối với hàm này.

**[02:58]** Và sau đó tôi cũng sẽ yêu cầu Claude tuân theo các best practice được liệt kê trong tài liệu đính kèm. Tiếp theo, tôi dán hàm tool của mình vào như thế này. Và đây mới là bí quyết thực sự: tôi chuyển sang trang tài liệu API của Anthropic. Trong mục Hướng dẫn sử dụng (User Guide), có hẳn một trang về chủ đề sử dụng tool (tool use) với Claude. Toàn bộ trang này chứa rất nhiều best practice cùng các ví dụ về mô tả tool tốt và chưa tốt. Vì vậy, tôi chỉ việc sao chép toàn bộ nội dung văn bản ở đây, quay lại cửa sổ Claude, dán vào dưới dạng tệp đính kèm rồi chạy. Sau đó Claude sẽ phản hồi lại với một đặc tả JSON schema rất chất lượng. Giờ tôi sẽ sao chép kết quả này, mang trở lại trình soạn thảo và dán ngay bên dưới hàm `get_current_date_time` hiện có, đặt tên là `get_current_date_time_schema` như thế này. Có một quy ước đặt tên nhỏ mà tôi thích áp dụng ở đây: tôi đặt cho hàm tool bất kỳ cái tên nào tôi muốn, còn schema đi kèm với nó

**[04:02]** sẽ có hậu tố `_schema` — tức là cùng tên hàm rồi thêm `_schema`. Cách này giúp theo dõi các schema khác nhau dễ dàng hơn rất nhiều. Còn một bước cuối cùng tôi sẽ làm: ở đầu cell code, tôi sẽ thêm một câu lệnh import từ `anthropic.types` để nhập `ToolParam`. Sau đó tôi lấy `ToolParam` này bọc lấy toàn bộ dictionary vừa rồi. Tôi đặt `ToolParam` ở đây, mở ngoặc đơn, rồi đóng ngoặc đơn ở phía dưới cùng. Việc thêm `ToolParam` này thực ra không bắt buộc — nói cách khác, code của chúng ta vẫn chạy bình thường nếu thiếu nó — nhưng nó sẽ giúp ngăn ngừa lỗi kiểu dữ liệu về sau khi chúng ta thực sự đem schema này ra sử dụng.
