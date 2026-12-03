# 6.9 — Sử dụng nhiều tool

- **Khóa học:** Claude trên Google Cloud · **Chương 6:** Tool use với Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289185
- **Bản tiếng Anh gốc:** [`09-using-multiple-tools.en.md`](./09-using-multiple-tools.en.md)

---

00:00

03:38

Việc thêm nhiều tool vào hệ thống tích hợp Claude của bạn sẽ trở nên rất đơn giản một khi đã có sẵn hạ tầng xử lý tool cốt lõi. Bài hướng dẫn này sẽ chỉ cho bạn cách tích hợp thêm các tool mới theo một mô hình đơn giản.

## Các tool sẽ thêm

Hệ thống nhắc lịch của chúng ta cần ba chức năng chính:

- Lấy ngày giờ hiện tại - Claude cần biết ngày và giờ hiện tại

- Cộng thêm khoảng thời gian vào ngày giờ - Claude chưa xử lý hoàn hảo các phép cộng ngày giờ

- Đặt lời nhắc - Cần có cách để thiết lập lời nhắc

Tin vui là phần lớn công việc cài đặt đã được thực hiện sẵn. Hàm `add_duration_to_datetime` xử lý nhiều đơn vị thời gian khác nhau (giây, phút, giờ, ngày, tuần, tháng) và trả về chuỗi ngày giờ được định dạng đúng chuẩn.

Hàm `set_reminder` chỉ là một hàm giữ chỗ (placeholder) đơn giản, in ra thông tin xác nhận thay vì thực sự đặt lời nhắc trên hệ thống.

## Thêm các tool vào cuộc hội thoại

Quy trình vẫn tuân theo mô hình chúng ta đã thiết lập trước đó. Đầu tiên, hãy cập nhật hàm `run_conversation` để bổ sung các tool schema mới:

```
response = chat(messages, tools=[
    get_current_datetime_schema,
    add_duration_to_datetime_schema,
    set_reminder_schema
])
```

Điều này giúp Claude biết được tất cả các tool hiện có mà nó có thể sử dụng trong suốt cuộc hội thoại.

## Xử lý thực thi tool

Tiếp theo, cập nhật hàm `run_tool` để xử lý các tool call mới:

```
def run_tool(tool_name, tool_input):
    if tool_name == "get_current_datetime":
        return get_current_datetime(**tool_input)
    elif tool_name == "add_duration_to_datetime":
        return add_duration_to_datetime(**tool_input)
    elif tool_name == "set_reminder":
        return set_reminder(**tool_input)
```

Mô hình này rất nhất quán: kiểm tra tên tool, gọi hàm tương ứng với đầu vào được cung cấp và trả về kết quả.

## Kiểm thử việc sử dụng nhiều tool

Hãy thử nghiệm với một yêu cầu phức tạp cần đến nhiều tool: "Đặt lời nhắc cho lịch hẹn khám bác sĩ của tôi. Thời gian là 177 ngày sau ngày 1 tháng 1 năm 2050."

Yêu cầu này buộc Claude phải:

- Tính ngày cách ngày 1 tháng 1 năm 2050 đúng 177 ngày

- Đặt lời nhắc cho ngày vừa tính được

Claude xử lý yêu cầu này bằng cách giải thích trước những việc cần làm, sau đó dùng tool `add_duration_to_datetime` để tính ra ngày 27 tháng 6 năm 2050, và cuối cùng gọi `set_reminder` với ngày chính xác đó.

## Hiểu rõ luồng tin nhắn

Khi xem lại lịch sử hội thoại, bạn sẽ thấy cách Claude quản lý nhiều tool trong cùng một phản hồi. Tin nhắn của trợ lý (assistant message) chứa cả một khối văn bản giải thích quy trình lẫn một khối tool use cho phép tính đầu tiên.

Sau khi nhận được kết quả từ tool, Claude tiếp tục bằng một tin nhắn khác gồm cả văn bản và một khối tool use khác để đặt lời nhắc. Điều này cho thấy cách Claude có thể xâu chuỗi nhiều tool call liên tiếp để hoàn thành các tác vụ phức tạp.

## Điểm chính cần nhớ

Khi bạn đã thiết lập xong hạ tầng tool cơ bản, việc thêm tool mới chỉ cần tuân theo quy trình ba bước đơn giản:

- Thêm tool schema vào danh sách các tool trong `run_conversation`

- Thêm một nhánh xử lý cho tool mới trong hàm `run_tool`

- Cài đặt hàm xử lý thực tế cho tool

Framework sẽ tự động xử lý toàn bộ việc truyền tin nhắn, định dạng kết quả tool và luồng hội thoại. Nhờ vậy, bạn có thể dễ dàng xây dựng những trợ lý AI tinh vi có khả năng thực hiện tuần tự nhiều tác vụ liên quan đến nhau.

#### Tải xuống

- [001_tools_009.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289185) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Việc cuối cùng chúng ta cần làm là thêm tool Add Duration to DateTime và tool Set Reminder. Phần này có thể hơi nhẹ nhàng bất ngờ một chút vì video trước khá thử thách, còn video này sẽ rất dễ, ngắn gọn và trực diện. Thực ra tôi đã chuẩn bị sẵn phần lớn mã nguồn cần thiết cho việc này bên trong cell Tools and Schemas. Bạn sẽ thấy tôi đã viết sẵn phần cài đặt cho `add_duration_to_datetime` ngay trong đây. Và nếu cuộn xuống dưới, bạn sẽ thấy tôi cũng đã chuẩn bị xong hàm `set_reminder`. Lưu ý là `set_reminder` không thực sự đặt lời nhắc hay làm gì tương tự cả. Nó chỉ in ra một câu thông báo đại loại như: chúng tôi đã đặt một lời nhắc vào thời điểm này với nội dung cho trước. Tôi cũng đã cung cấp sẵn cho chúng ta schema cho `add_duration_to_datetime` và schema cho `set_reminder`.

**[00:41]** Vậy nên tất cả những gì chúng ta thực sự cần làm là truyền hai schema này cho Claude, đồng thời đảm bảo rằng nếu Claude yêu cầu sử dụng một trong hai tool đó, chúng ta sẽ gọi đúng hàm tương ứng. Hãy bắt tay vào làm thôi, mọi thứ khá đơn giản. Trước tiên, tôi sẽ tìm hàm `run_conversation`. Bên trong hàm này, tôi tìm đến danh sách các tool rồi thêm cả schema của `add_duration_to_datetime` và schema của `set_reminder` vào đó. Như vậy, giờ đây Claude đã nhận biết được sự tồn tại của hai tool mới này. Tiếp theo, tôi chỉ cần kéo lên phía trên một chút tới hàm `run_tool`. Đây là hàm sẽ nhận vào tên tool cùng một số tham số. Chúng ta chỉ cần tìm đúng lời gọi hàm của tool tương ứng, gọi nó và trả về kết quả. Việc bổ sung vào hàm này rất dễ. Hãy thêm một nhánh điều kiện `if` để kiểm tra xem tên tool có phải là `add_duration_to_datetime` hay không.

**[01:34]** Và nếu đúng như vậy, chúng ta sẽ trả về kết quả gọi hàm `add_duration_to_datetime` với `**tool_input`. Sau đó tôi lặp lại tương tự cho tool còn lại: nếu tên tool là `set_reminder`, trả về `set_reminder` với `**tool_input`. Thế là xong. Ngay khi bạn đã hoàn thiện hàm `run_tool` và hàm `run_conversation` này, sau bước khó khăn ban đầu đó, mọi thứ xoay quanh tool use bắt đầu trở nên cực kỳ dễ dàng và rõ ràng, bởi việc thêm các tool mới rất đơn giản. Chỉ cần cập nhật `run_tool`, thêm một tool schema, viết phần cài đặt cho chính hàm tool đó là xong xuôi. Bây giờ hãy cùng chạy thử nhé. Tôi sẽ đảm bảo chạy lại cell đó.

**[02:22]** Tôi sẽ chạy lại `run_conversation`. Rồi xuống tận phía dưới này, hãy cập nhật câu truy vấn của chúng ta. Tôi sẽ yêu cầu Claude đặt một lời nhắc, và nói rõ rằng lời nhắc cần được đặt vào thời điểm 177 ngày sau ngày 1 tháng 1 năm 2050. Yêu cầu này chắc chắn sẽ dẫn đến nhiều hơn một tool call. Trước tiên Claude sẽ phải gọi `add_duration_to_datetime`, rồi sau đó mới đặt lời nhắc. Hãy chạy thử xem Claude xử lý thế nào nhé. Ban đầu Claude cho chúng ta biết nó cần tính xem 177 ngày sau ngày 1 tháng 1 là ngày nào. Sau khi tính ra được, nó sẽ tiến hành đặt lời nhắc. Tiếp đó chúng ta thấy một dòng log ngay tại đây. Dòng log này xuất phát từ hàm `set_reminder`. Hãy nhớ rằng `set_reminder` không thực sự làm gì cả, nó chỉ in ra các tham số được truyền vào thôi. Và cuối cùng, chúng ta nhận được phản hồi từ Claude thông báo rằng lịch hẹn đã được đặt vào đúng ngày thứ Hai, 27 tháng 6 năm 2050.

**[03:10]** Chúng ta cũng có thể kéo xuống xem lịch sử tin nhắn của cuộc hội thoại. Một lần nữa, chúng ta có tin nhắn của người dùng, tin nhắn của assistant ngay đây với một khối văn bản. Và bên cạnh khối văn bản đó, lại có thêm một khối tool use. Vậy là thêm một lần nữa, chúng ta thấy ví dụ về một tin nhắn chứa nhiều khối khác nhau bên trong. Sau đó chúng ta phản hồi lại bằng kết quả từ tool. Tiếp theo chúng ta nhận được phản hồi nối tiếp. Và đến đây, tôi nghĩ bạn đã nắm được quy trình rồi. Được rồi, vậy là xong. Chúng ta đã kết nối thành công nhiều tool khác nhau vào trong notebook của mình. Tiến bộ rất tuyệt vời.
