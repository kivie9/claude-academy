# 6.3 — Hàm công cụ (Tool functions)

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 6:** Tool use với Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287756
- **Bản tiếng Anh gốc:** [`03-tool-functions.en.md`](./03-tool-functions.en.md)

---

00:01

05:22

Khi xây dựng các ứng dụng AI với Claude, bạn sẽ thường xuyên cần cấp cho mô hình quyền truy cập vào thông tin thời gian thực hoặc khả năng thực hiện các hành động. Đó là lúc các tool function (hàm công cụ) phát huy tác dụng — đây là những hàm Python mà Claude có thể gọi khi cần thêm dữ liệu để hỗ trợ người dùng.

Hình trên minh họa ba công cụ thiết yếu mà chúng ta sẽ triển khai: lấy ngày/giờ hiện tại, cộng thêm khoảng thời gian vào ngày, và đặt lời nhắc. Hãy bắt đầu với công cụ đầu tiên.

## Tool Function là gì?

Một tool function là một hàm Python thuần túy được thực thi tự động khi Claude quyết định rằng nó cần thêm thông tin để hỗ trợ người dùng. Ví dụ, nếu ai đó hỏi "Bây giờ là mấy giờ?", Claude sẽ gọi công cụ ngày/giờ của bạn để lấy thời gian hiện tại.

Dưới đây là ví dụ về một tool function xem thời tiết. Hãy chú ý cách hàm này kiểm tra tính hợp lệ của dữ liệu đầu vào và cung cấp thông báo lỗi rõ ràng — đây là những nguyên tắc thực hành tốt rất quan trọng.

## Các nguyên tắc thực hành tốt cho Tool Function

Khi viết tool function, hãy tuân theo các hướng dẫn sau:

- Đặt tên mang tính mô tả: Cả tên hàm và tên tham số đều phải thể hiện rõ mục đích sử dụng

- Kiểm tra dữ liệu đầu vào: Đảm bảo các tham số bắt buộc không bị rỗng hoặc không hợp lệ, và ném ra lỗi khi vi phạm

- Cung cấp thông báo lỗi có ý nghĩa: Claude có thể đọc được thông báo lỗi và có thể thử gọi lại hàm với các tham số đã được điều chỉnh

Việc kiểm tra đầu vào đặc biệt quan trọng vì Claude có thể học từ lỗi. Nếu bạn ném ra một thông báo lỗi rõ ràng như "Location cannot be empty", Claude có thể thử gọi lại hàm với một giá trị địa điểm hợp lệ.

## Tool Function đầu tiên

Hãy cùng tạo một hàm để lấy ngày và giờ hiện tại. Hàm này sẽ nhận một tham số định dạng ngày để Claude có thể yêu cầu thời gian theo nhiều định dạng khác nhau:

```
def get_current_datetime(date_format="%Y-%m-%d %H:%M:%S"):
if not date_format:
raise ValueError("date_format cannot be empty")
return datetime.now().strftime(date_format)
```

Hàm này sử dụng module datetime của Python để lấy thời gian hiện tại và định dạng nó theo chuỗi định dạng được cung cấp. Định dạng mặc định sẽ trả về theo thứ tự năm-tháng-ngày giờ:phút:giây.

Bạn có thể kiểm thử hàm với nhiều định dạng khác nhau:

```
# Default format: "2024-01-15 14:30:25"
get_current_datetime()

# Just hour and minute: "14:30"
get_current_datetime("%H:%M")
```

Bước kiểm tra tính hợp lệ đảm bảo Claude không thể truyền vào một chuỗi rỗng cho định dạng ngày. Dù lỗi cụ thể này ít khi xảy ra, nó minh họa cho mẫu thiết kế kiểm tra đầu vào và cung cấp thông báo lỗi hữu ích để Claude có thể học hỏi từ đó.

## Các bước tiếp theo

Tạo hàm mới chỉ là bước đầu tiên. Tiếp theo, bạn sẽ cần viết một JSON schema để mô tả hàm đó cho Claude, sau đó tích hợp nó vào hệ thống chat của bạn. Cách tiếp cận bằng tool function này mang lại cho Claude những khả năng mạnh mẽ, đồng thời giữ cho mã nguồn của bạn gọn gàng và dễ bảo trì.

#### Tải xuống

- [001_tools.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287756) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Hãy bắt đầu xây dựng công cụ đầu tiên của chúng ta — công cụ cho phép Claude lấy ngày giờ hiện tại. Trước khi đi sâu hơn, tôi muốn bạn biết rằng tôi đã tạo sẵn một notebook mới để bạn sử dụng. Notebook này có tiêu đề 001 Tools và được đính kèm trong bài giảng này. Bên trong notebook, bạn sẽ thấy rất nhiều đoạn mã quen thuộc mà chúng ta đã viết trong khóa học. Tuy nhiên, tôi cũng đã thêm một cell mới ở bên dưới có tiêu đề Tools and Schemas. Trong cell này, tôi đã đặt sẵn khá nhiều mã khung (boilerplate code) để giúp chúng ta tiết kiệm thời gian ở các bước sau. Cụ thể, bạn sẽ thấy hàm add duration to date time mà chúng ta sẽ dùng đến lát nữa. Vì vậy, một lần nữa, tôi khuyến khích bạn tải về notebook đính kèm trong bài giảng này và dùng nó làm điểm khởi đầu. Được rồi. Bây giờ, chúng ta sẽ tập trung triển khai công cụ đầu tiên là lấy ngày giờ hiện tại. Tôi sẽ hướng dẫn bạn từng bước trong toàn bộ quy trình này. Chúng ta sẽ viết khá nhiều mã trong notebook và tạm thời chưa sử dụng bất kỳ hàm trợ giúp nào đã thiết lập sẵn trong đó, chẳng hạn như add user message hay add assistant message. Lý do là lát nữa bạn sẽ thấy chúng ta cần tái cấu trúc nhẹ các hàm đó để phù hợp với tool. Vì vậy, thay vì cố gắng vừa cập nhật

**[01:04]** các hàm trợ giúp đó vừa học về tool cùng một lúc — điều đó sẽ rất dễ gây rối. Thay vào đó, chúng ta sẽ chỉ tập trung vào việc thực hiện một tool call mà hạn chế tối đa việc dùng các hàm trợ giúp. Được rồi, hãy bắt tay vào làm thôi. Tôi đã chia toàn bộ quy trình này thành một số bước khác nhau. Bước một, mỗi khi muốn thêm một tool vào hệ thống của mình, là viết ra một tool function. Tool function là một hàm Python thuần túy sẽ được thực thi tự động vào một thời điểm nào đó khi Claude quyết định rằng nó cần lấy thêm thông tin để hỗ trợ người dùng theo một cách nào đó. Ở phía bên phải, tôi có một ví dụ về tool function tên là get weather. Claude có thể sử dụng tool function này để lấy thông tin thời tiết hiện tại tại một địa điểm bất kỳ trên thế giới. Có một vài nguyên tắc thực hành tốt xoay quanh tool function. Thứ nhất, chúng ta luôn muốn đặt tên tham số rõ ràng và mang tính mô tả. Bản thân tên hàm và các tham số truyền vào đều cần được đặt tên hợp lý, ít nhất là gợi ý được công dụng của chúng. Thứ hai, chúng ta cần kiểm tra tính hợp lệ của các dữ liệu đầu vào này và ném ra lỗi nếu đầu vào có vấn đề. Chẳng hạn như,

**[02:08]** nếu không nhận được địa điểm hoặc nếu địa điểm là một chuỗi rỗng, chúng ta sẽ muốn ném ra lỗi ngay lập tức. Và cuối cùng, bất cứ khi nào ném ra lỗi, chúng ta phải đảm bảo nó chứa một thông báo lỗi có ý nghĩa. Trong một số trường hợp, nếu Claude thử gọi một tool function và kết quả trả về lỗi, Claude sẽ nhìn thấy chính xác thông báo lỗi đó. Và Claude có thể quyết định thử gọi lại tool function của bạn theo một cách hơi khác nhằm khắc phục lỗi vừa rồi. Ví dụ, bạn có thể hình dung nếu Claude thử gọi hàm get weather này và truyền vào một chuỗi rỗng, bước kiểm tra đầu vào ở ngay đầu hàm sẽ thất bại và chúng ta sẽ ném ra lỗi. Claude sẽ thấy thông báo lỗi rằng địa điểm không được để trống (location cannot be empty). Khi đó, Claude có thể quyết định thử gọi lại tool function này, đảm bảo lần này không còn truyền vào chuỗi rỗng nữa. Được rồi, hãy quay lại notebook của chúng ta và bắt đầu viết tool function đầu tiên. Hãy nhớ, mục tiêu của công cụ chúng ta đang xây dựng là lấy ngày giờ hiện tại.

**[03:04]** Quay lại đây, tôi sẽ thêm một cell mới ở cuối cùng và định nghĩa một hàm mới tên là get current date time. Hàm này sẽ nhận một tham số mà tôi đặt tên là date format. Tôi sẽ gán cho nó một giá trị mặc định. Chuỗi này hơi phức tạp một chút: tôi sẽ nhập phần trăm chữ Y hoa, phần trăm chữ m thường, phần trăm chữ d thường, rồi một dấu cách, phần trăm H hai chấm, phần trăm M hai chấm, phần trăm S. Vì chuỗi này hơi rắc rối nên tôi khuyến khích bạn tạm dừng video ngay tại đây và kiểm tra kỹ lại chuỗi bạn đã nhập, đảm bảo nó khớp chính xác với chuỗi của tôi.

**[03:45]** Sau đó, bên trong hàm này, tôi sẽ dùng date format đó để lấy ngày giờ hiện tại và định dạng nó khớp với chuỗi định dạng ngày này. Vì vậy, tôi sẽ return datetime.now.strftime và truyền vào date format đó. Giờ hãy xem nhanh một ví dụ về cách chúng ta sử dụng hàm này trong thực tế: ta có thể gọi get current date time. Nếu chạy đúng như vậy, ta sẽ nhận lại ngày giờ theo định dạng năm, tháng, ngày, giờ, phút, giây. Hoặc cách khác, tôi có thể truyền vào một chuỗi định dạng ngày tùy chỉnh kiểu như phần trăm H, hai chấm, phần trăm M hoa. Lúc đó hàm sẽ chỉ in ra giờ và phút của thời điểm hiện tại. Một cải tiến tốt cho hàm này là bổ sung bước kiểm tra tính hợp lệ cho tham số date format.

**[04:27]** Rất tiếc là chúng ta không thể dễ dàng kiểm tra chính xác cấu trúc để đảm bảo giá trị này là một bộ định dạng chuỗi thời gian hợp lệ. Nhưng ít nhất, chúng ta có thể kiểm tra để chắc chắn rằng mình không truyền vào một chuỗi rỗng. Vì vậy, mình có thể thêm một bước kiểm tra nhỏ ở đây với điều kiện if not date format. Và nếu không vượt qua bước kiểm tra đó, mình có thể raise một value error với thông báo đại loại như "date format cannot be empty" (định dạng ngày không được để trống). Như vậy, giờ đây nếu mình thử gọi get current date time với một chuỗi rỗng, mình sẽ nhận được thông báo lỗi cho biết "date format cannot be empty". Thành thật mà nói, khả năng Claude mắc lỗi truyền vào chuỗi rỗng ở đây khá thấp, nhưng ít nhất trong trường hợp hi hữu điều đó xảy ra, chúng ta vẫn cung cấp được một tín hiệu phản hồi cho Claude và hướng dẫn cho nó cách khắc phục lỗi. Nó có thể thử gọi lại get current date time và đảm bảo truyền vào một định dạng ngày không rỗng.
