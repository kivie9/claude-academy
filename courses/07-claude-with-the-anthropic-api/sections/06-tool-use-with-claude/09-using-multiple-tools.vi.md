# 6.9 — Sử dụng nhiều tool

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 6:** Tool use với Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287749
- **Bản tiếng Anh gốc:** [`09-using-multiple-tools.en.md`](./09-using-multiple-tools.en.md)

---

Việc thêm nhiều tool vào hệ thống tích hợp Claude của bạn sẽ trở nên rất đơn giản một khi đã có sẵn hạ tầng xử lý tool cốt lõi. Bài hướng dẫn này sẽ chỉ cho bạn cách tích hợp thêm các tool mới theo một mô hình đơn giản.

## Các tool sẽ thêm

Hệ thống nhắc lịch của chúng ta cần ba chức năng chính:

- Lấy ngày giờ hiện tại - Claude cần biết ngày và giờ hiện tại

- Cộng thêm khoảng thời gian vào ngày giờ - Claude chưa xử lý hoàn hảo các phép cộng ngày giờ

- Đặt lời nhắc - Cần có cách để thiết lập lời nhắc

Tin vui là phần lớn công việc triển khai đã được làm sẵn. Hàm `add_duration_to_datetime` và hàm `set_reminder` đã được cung cấp sẵn, kèm theo các schema tương ứng của chúng.

## Thêm các tool vào cuộc hội thoại

Đầu tiên, hãy cập nhật hàm `run_conversation` để bổ sung các tool schema mới vào danh sách tools:

```
response = chat(messages, tools=[
get_current_datetime_schema,
add_duration_to_datetime_schema,
set_reminder_schema
])
```

Thao tác này giúp Claude nhận biết cả ba tool hiện có mà nó có thể sử dụng trong suốt cuộc hội thoại.

## Cập nhật bộ định tuyến tool

Tiếp theo, hãy chỉnh sửa hàm `run_tool` để xử lý các tool call mới. Thêm các nhánh elif cho từng tool mới:

```
def run_tool(tool_name, tool_input):
if tool_name == "get_current_datetime":
return get_current_datetime(**tool_input)
elif tool_name == "add_duration_to_datetime":
return add_duration_to_datetime(**tool_input)
elif tool_name == "set_reminder":
return set_reminder(**tool_input)
```

Quy trình rất đơn giản: kiểm tra tên tool, gọi hàm tương ứng với đầu vào được cung cấp và trả về kết quả.

## Kiểm thử việc sử dụng nhiều tool

Để kiểm thử hệ thống, hãy thử một yêu cầu đòi hỏi nhiều tool: "Đặt lời nhắc cho lịch hẹn khám bác sĩ của tôi. Thời điểm đó là 177 ngày sau ngày 1 tháng 1 năm 2050."

Yêu cầu này buộc Claude phải:

- Tính toán ngày tháng (sử dụng `add_duration_to_datetime`)

- Đặt lời nhắc (sử dụng `set_reminder`)

Claude xử lý yêu cầu này bằng cách giải thích việc cần làm trước, sau đó thực hiện tuần tự các tool call phù hợp. Cuộc hội thoại cho thấy Claude tính ra ngày mục tiêu là 27 tháng 6 năm 2050, rồi đặt lời nhắc cho ngày đó.

## Hiểu rõ luồng tin nhắn

Khi xem lại lịch sử hội thoại, bạn sẽ thấy cấu trúc tin nhắn hoàn chỉnh gồm:

- Tin nhắn của người dùng chứa yêu cầu

- Tin nhắn của assistant chứa cả khối văn bản lẫn khối tool use

- Các tin nhắn chứa kết quả trả về từ tool

- Các tin nhắn phản hồi tiếp theo của assistant

Điều này cho thấy Claude có thể đưa nhiều khối nội dung vào trong một tin nhắn duy nhất — kết hợp văn bản giải thích với các yêu cầu sử dụng tool.

## Mô hình đơn giản để thêm tool mới

Một khi bạn đã có hạ tầng xử lý tool cốt lõi, việc thêm các tool mới sẽ tuân theo quy trình sau:

- Viết phần triển khai hàm cho tool

- Định nghĩa tool schema

- Thêm schema vào danh sách tools trong `run_conversation`

- Thêm một nhánh xử lý cho tool đó trong `run_tool`

Cách tiếp cận theo module này giúp bạn dễ dàng mở rộng khả năng của trợ lý AI mà không cần tái cấu trúc mã nguồn hiện có. Mỗi tool mới đều tích hợp mượt mà với luồng hội thoại và logic xử lý tool sẵn có.

#### Tải xuống

- [001_tools_009.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287749) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Việc cuối cùng chúng ta cần làm là thêm tool Add Duration to DateTime và tool Set Reminder. Phần này sẽ hơi nhẹ nhàng một chút vì video trước khá thử thách, còn video này sẽ rất dễ, ngắn gọn và trực diện. Thực ra tôi đã chuẩn bị sẵn phần lớn mã nguồn cần thiết cho phần này bên trong cell Tools and Schemas rồi. Bạn sẽ thấy tôi đã viết sẵn phần triển khai cho add_duration_to_datetime ở trong đây. Và nếu cuộn xuống dưới, bạn cũng sẽ thấy hàm set_reminder đã được tôi chuẩn bị sẵn. Lưu ý là hàm set_reminder không thực sự đặt lời nhắc hay làm gì tương tự đâu. Nó chỉ in ra một thông báo cho biết chúng ta đã đặt lời nhắc vào thời điểm này với một nội dung cho trước. Tôi cũng đã cung cấp sẵn cho chúng ta schema add_duration_to_datetime và schema set_reminder.

**[00:41]** Vậy nên tất cả những gì chúng ta thực sự cần làm là truyền hai schema này vào cho Claude, đồng thời đảm bảo rằng nếu Claude yêu cầu sử dụng một trong hai tool đó, chúng ta sẽ gọi đúng hàm tool tương ứng. Bây giờ hãy bắt tay vào làm, mọi thứ sẽ khá đơn giản thôi. Đầu tiên, tôi sẽ tìm hàm run_conversation. Bên trong hàm này, tôi tìm danh sách tools và thêm cả schema add_duration_to_datetime lẫn schema set_reminder vào đó. Vậy là giờ Claude đã biết đến sự tồn tại của hai tool mới này. Tiếp theo, tôi chỉ cần kéo lên trên một chút đến hàm run_tool. Đây là hàm mà chúng ta sẽ nhận vào tên tool cùng một số tham số. Việc cần làm chỉ là tìm lời gọi hàm tool phù hợp, gọi nó và trả về kết quả. Vì vậy việc bổ sung vào đây rất dễ. Hãy thêm một nhánh if. Kiểm tra xem tên tool có phải là add_duration_to_datetime hay không. Nếu đúng, chúng ta sẽ trả về kết quả gọi hàm add_duration_to_datetime với **tool_input. Sau đó tôi sẽ lặp lại tương tự cho tool còn lại.

**[01:43]** Nếu tên tool là set_reminder thì trả về kết quả gọi hàm set_reminder với **tool_input. Vậy là xong. Chỉ cần gọi set_reminder với tool input như thế là hoàn tất. Một khi bạn đã dựng xong hàm run_tool và hàm run_conversation này, sau bước khó khăn ban đầu đó, mọi thứ xoay quanh tool use bắt đầu trở nên cực kỳ dễ dàng và trực quan, bởi vì việc thêm các tool mới vào sau này rất đơn giản. Bạn chỉ cần cập nhật run_tool, thêm một tool schema, thêm phần triển khai cho chính hàm tool đó, vậy là xong. Bây giờ hãy cùng chạy thử nhé. Tôi sẽ đảm bảo chạy lại cell đó.

**[02:22]** Tôi sẽ chạy lại run_conversation. Sau đó ở phía dưới cùng đây, hãy cập nhật câu truy vấn của chúng ta. Tôi sẽ yêu cầu Claude đặt một lời nhắc. Và tôi sẽ nói rằng lời nhắc cần được đặt sau ngày 1 tháng 1 năm 2050 đúng 177 ngày. Yêu cầu này chắc chắn sẽ dẫn đến nhiều hơn một tool call. Trước tiên Claude sẽ phải gọi add_duration_to_datetime, rồi sau đó mới đặt lời nhắc. Hãy chạy thử và xem Claude xử lý thế nào nhé. Ban đầu Claude cho chúng ta biết nó cần tính xem 177 ngày sau ngày 1 tháng 1 là ngày nào. Sau khi tính ra, nó sẽ tiến hành đặt lời nhắc. Tiếp đó, chúng ta thấy một dòng log ngay tại đây. Dòng log này xuất phát từ hàm set_reminder. Hãy nhớ rằng set_reminder không thực sự thực hiện hành động gì ngoài việc in ra tham số được truyền vào. Và cuối cùng, chúng ta nhận được phản hồi từ Claude thông báo rằng lịch hẹn của bạn đã được đặt đúng vào thứ Hai, ngày 27 tháng 6 năm 2050.

**[03:10]** Chúng ta cũng có thể kéo xuống xem lịch sử tin nhắn của cuộc hội thoại. Một lần nữa, chúng ta có tin nhắn của người dùng, tin nhắn của assistant ngay đây với một khối văn bản. Và bên cạnh khối văn bản đó, lại có thêm một khối tool use. Vậy là thêm một lần nữa, chúng ta thấy ví dụ về một tin nhắn chứa nhiều khối khác nhau bên trong. Sau đó chúng ta phản hồi lại bằng kết quả từ tool. Tiếp theo chúng ta nhận được phản hồi nối tiếp. Và đến đây, tôi nghĩ bạn đã nắm được quy trình rồi. Được rồi, vậy là xong. Chúng ta đã kết nối thành công nhiều tool khác nhau vào trong notebook của mình. Tiến bộ rất tuyệt vời.
