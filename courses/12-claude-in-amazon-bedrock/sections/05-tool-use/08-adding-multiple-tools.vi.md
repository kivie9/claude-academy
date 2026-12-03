# 5.8 — Thêm nhiều tool

- **Khóa học:** Claude với Amazon Bedrock · **Chương 5:** Sử dụng tool (Tool use)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276761
- **Bản tiếng Anh gốc:** [`08-adding-multiple-tools.en.md`](./08-adding-multiple-tools.en.md)

---

Sau khi đã có một tool hoạt động ổn định, giờ là lúc thêm hai tool còn lại để hoàn thiện dự án: `add_duration_to_datetime` và `set_reminder`. Tin vui là một khi đã có sẵn nền tảng, việc bổ sung các tool mới rất đơn giản.

## Các hàm và schema dựng sẵn

Để tiết kiệm thời gian, phần triển khai cho cả hai hàm bổ sung đã được cung cấp sẵn cùng với đặc tả JSON schema của chúng. Bạn có thể tìm thấy chúng trong các cell code trước đó:

- add_duration_to_datetime - Xử lý các phép tính ngày giờ theo nhiều đơn vị thời gian khác nhau

- set_reminder - Tạo lời nhắc (hiện tại chỉ in kết quả ra màn hình, nhưng có thể mở rộng để tích hợp với các hệ thống nhắc nhở thực tế)

Mỗi hàm đều đi kèm một JSON schema tương ứng dùng để định nghĩa các tham số kỳ vọng cùng kiểu dữ liệu của chúng.

## Thêm các tool vào cuộc hội thoại

Bước đầu tiên là đưa các tool schema mới vào hàm hội thoại của bạn. Trong hàm `run_conversation`, hãy thêm các schema bổ sung này vào mảng tools:

```
tools=[
get_current_datetime_schema,
add_duration_to_datetime_schema,
set_reminder_schema
]
```

## Kết nối các hàm tool

Tiếp theo, bạn cần cập nhật hàm `run_tool` để xử lý các tên tool mới. Hãy thêm hai nhánh điều kiện bổ sung:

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

## Kiểm thử toàn bộ hệ thống

Khi tất cả các tool đã được kết nối, giờ đây bạn có thể kiểm thử các luồng xử lý phức tạp đòi hỏi nhiều tool call. Ví dụ, yêu cầu Claude "Set a reminder to go to the doctor. The appointment is in 100 days" (Đặt lời nhắc đi khám bác sĩ. Lịch hẹn là sau 100 ngày nữa) sẽ kích hoạt một chuỗi thao tác:

- Lấy ngày hôm nay bằng `get_current_datetime`

- Cộng thêm 100 ngày vào ngày đó bằng `add_duration_to_datetime`

- Tạo lời nhắc bằng `set_reminder`

Claude tự động chia nhỏ yêu cầu thành các bước logic và giải thích kế hoạch của mình trước khi thực thi từng tool call. Kết quả đầu ra sẽ hiển thị toàn bộ quy trình làm việc, bao gồm ngày trong tương lai đã được tính toán và xác nhận lời nhắc đã được thiết lập.

## Điểm cốt lõi cần nhớ

Một khi đã thiết lập xong hạ tầng tool use nền tảng, việc thêm các tool mới chỉ cần hai bước đơn giản: đưa schema vào mảng tools và thêm một nhánh xử lý tên tool trong hàm điều hướng của bạn. Phần thiết lập ban đầu có thể hơi phức tạp, nhưng việc mở rộng lên nhiều tool về sau sẽ trở nên rất dễ quản lý.

---

## Phụ đề / Lời giảng Video

**[00:00]** Bạn hẳn còn nhớ mục tiêu ban đầu của dự án này là tích hợp ba tool riêng biệt, và hiện tại chúng ta mới chỉ hoàn thành một tool là get current date time. Vì vậy trong video này, chúng ta sẽ thêm hai tool còn lại là add duration to date time và set a reminder. Tôi đã cung cấp sẵn phần triển khai của hai hàm này cùng với các đặc tả JSON schema để giúp chúng ta tiết kiệm đáng kể thời gian gõ code. Hãy cùng xem cách kết nối hai hàm bổ sung này cùng các đặc tả JSON schema đi kèm. Xin nhắc lại là tôi đã cài đặt sẵn chúng trong một trong các cell code trước đó. Ngay tại đây là add duration to date time. Và nếu bạn cuộn xuống một chút, bạn sẽ thấy set reminder. Hàm này chỉ đơn giản là in ra dấu thời gian cùng một số nội dung.

**[00:43]** Tức là chưa có một hệ thống nhắc nhở thực thụ nào ở đây, nhưng bạn có thể hình dung ra một vài cách khác nhau để chúng ta triển khai tính năng đó. Ngay bên dưới phần schema hiện có là add duration to date time schema, và cuối cùng là set reminders schema. Một lần nữa, tất cả những gì chúng ta cần làm chỉ là chỉnh sửa ở một vài vị trí để thêm các schema này vào và kết nối các hàm tool thực tế với hàm run tools của chúng ta. Bắt đầu thôi nào. Bước một, tôi sẽ tìm hàm run conversation. Nó nằm ngay đây, và tôi sẽ thêm hai schema bổ sung mà chúng ta vừa xem vào, gồm add duration to date time schema và set reminder schema.

**[01:27]** Sau đó, ở cell ngay phía trên — nơi chứa toàn bộ code chạy tool — tôi sẽ tìm hàm run tool. Chúng ta cần thêm hai nhánh điều kiện nữa vào câu lệnh if này để xử lý trường hợp Claude yêu cầu sử dụng hai hàm bổ sung vừa rồi. Một nhánh sẽ là elif khi tool name là set reminder, và nếu đúng trường hợp đó, tôi sẽ trả về lệnh gọi tới set reminder. Nhánh tiếp theo là elif khi tool name là add duration to date time, và khi đó chúng ta sẽ gọi hàm tương ứng.

**[02:14]** Vậy là gần như xong rồi. Giờ tôi sẽ đảm bảo chạy lại cell này, cuộn xuống dưới và chạy hàm run conversation. Bây giờ chúng ta đã có thể kiểm thử toàn bộ quy trình đặt lời nhắc. Tôi sẽ nhập yêu cầu là "Set a reminder to go to the doctor. The appointment is in 100 days" (Đặt lời nhắc đi khám bác sĩ. Lịch hẹn là sau 100 ngày nữa) rồi chạy thử. Có thể tôi sẽ gặp giới hạn tốc độ (rate limit) khá nhanh ở đây, vì hiện tại hạn mức dịch vụ của tôi khá thấp. Nhưng ít nhất tôi vẫn có thể thấy một vài bước xử lý. Hãy để ý cách Claude ngay lập tức đưa ra một kế hoạch rất rõ ràng về những gì nó cần làm.

**[02:53]** Đầu tiên nó sẽ thử lấy ngày hôm nay, và bước này diễn ra ở giữa hai thông báo này — chúng ta không thấy nó được in ra nhưng nó thực sự có chạy. Sau đó Claude nói rằng nó cần cộng thêm 100 ngày, nên nó sẽ dùng hàm add duration to date time. Cuối cùng, nó gọi luôn cả hàm set reminder. Và ngay tại đây chúng ta thấy kết quả hiển thị chính xác: đang đặt lời nhắc sau 100 ngày tính từ ngày hiện tại với nội dung đi khám bác sĩ. Thế là xong! Như bạn thấy đấy, một khi chúng ta đã viết xong toàn bộ phần code nền tảng để triển khai tool use, việc thêm các tool mới thực sự rất dễ dàng và trực quan. Chỉ có đoạn khởi đầu hơi thử thách một chút thôi, và tôi hy vọng bạn đã không mất kiên nhẫn với tôi ở phần trước của học phần này khi chúng ta phải đi qua tất cả những chi tiết xử lý message và part khác nhau đó.
