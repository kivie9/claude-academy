# 6.3 — Hàm công cụ (Tool functions)

- **Khóa học:** Claude trên Google Cloud · **Chương 6:** Tool use với Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289176
- **Bản tiếng Anh gốc:** [`03-tool-functions.en.md`](./03-tool-functions.en.md)

---

Khi xây dựng các ứng dụng AI với Claude, bạn sẽ thường xuyên cần cấp cho mô hình quyền truy cập vào thông tin thời gian thực hoặc khả năng thực hiện các hành động. Đó là lúc các tool function (hàm công cụ) phát huy tác dụng — đây là những hàm Python mà Claude có thể gọi khi cần thêm dữ liệu để hỗ trợ người dùng.

Hình trên minh họa ba công cụ thiết yếu mà chúng ta sẽ triển khai: lấy ngày/giờ hiện tại, cộng thêm khoảng thời gian vào ngày, và đặt lời nhắc. Hãy bắt đầu với công cụ đầu tiên.

## Tool Function là gì?

Tool function (hàm công cụ) là một hàm Python thông thường được thực thi tự động khi Claude xác định rằng nó cần thêm thông tin để hoàn thành một tác vụ. Ví dụ, nếu người dùng hỏi "Bây giờ là mấy giờ?", Claude sẽ gọi công cụ ngày/giờ của bạn để lấy thời gian hiện tại.

Dưới đây là một ví dụ về tool function thời tiết. Hãy chú ý cách hàm kiểm tra dữ liệu đầu vào và trả về thông báo lỗi rõ ràng — đây là những nguyên tắc thực hành tốt quan trọng mà chúng ta sẽ tuân theo.

## Các nguyên tắc thực hành tốt cho Tool Function

Khi viết các tool function, bạn cần ghi nhớ những nguyên tắc sau:

- Đặt tên mang tính mô tả: Cả tên hàm và tên tham số đều phải thể hiện rõ mục đích sử dụng

- Kiểm tra dữ liệu đầu vào: Luôn đảm bảo các tham số bắt buộc đều có mặt và hợp lệ

- Cung cấp thông báo lỗi có ý nghĩa: Nếu Claude gặp lỗi, nó có thể thử gọi lại hàm của bạn với các tham số đã được điều chỉnh

Việc xử lý lỗi đặc biệt quan trọng vì Claude có thể học từ những lần thất bại. Nếu bạn trả về một thông báo lỗi rõ ràng như "Location cannot be empty", Claude có thể thử gọi lại hàm với một giá trị địa điểm phù hợp.

## Xây dựng Tool Function đầu tiên của bạn

Hãy tạo một hàm để lấy ngày và giờ hiện tại. Hàm này sẽ nhận vào một chuỗi định dạng để kiểm soát cách hiển thị ngày giờ:

```
def get_current_datetime(date_format="%Y-%m-%d %H:%M:%S"):
    if not date_format:
        raise ValueError("date_format cannot be empty")
    return datetime.now().strftime(date_format)
```

Chuỗi định dạng mặc định `"%Y-%m-%d %H:%M:%S"` tạo ra kết quả có dạng như "2024-03-15 14:30:45". Bạn có thể tùy chỉnh định dạng này bằng cách truyền vào các chuỗi định dạng khác:

```
# Get just the time
get_current_datetime("%H:%M")  # Returns "14:30"

# Get a different date format
get_current_datetime("%B %d, %Y")  # Returns "March 15, 2024"
```

## Kiểm tra dữ liệu đầu vào

Câu lệnh kiểm tra `if not date_format:` đảm bảo chúng ta không cố định dạng ngày giờ bằng một chuỗi rỗng. Dù Claude hiếm khi mắc lỗi này, việc cung cấp thông báo lỗi rõ ràng giúp AI hiểu điều gì đã xảy ra và cách khắc phục.

Khi gặp lỗi, Claude sẽ nhìn thấy chính xác nội dung thông báo lỗi đó. Vòng phản hồi (feedback loop) này cho phép Claude điều chỉnh cách tiếp cận và thử lại với các tham số đúng hơn.

## Các bước tiếp theo

Tool function này mới chỉ là bước đầu tiên. Tiếp theo, bạn sẽ cần tạo một JSON schema để mô tả hàm này cho Claude, sau đó tích hợp nó vào hệ thống chat của bạn. Bản thân hàm này chỉ là mã Python đơn giản — phần phức tạp nằm ở việc kết nối đúng cách với hệ thống tool call của Claude.

#### Tải xuống

- [001_tools.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289176) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Hãy bắt đầu xây dựng công cụ đầu tiên của chúng ta — công cụ cho phép Claude lấy ngày giờ hiện tại. Trước khi đi sâu hơn, tôi muốn bạn biết rằng tôi đã tạo sẵn một notebook mới để bạn sử dụng. Notebook này có tiêu đề 001 Tools và được đính kèm trong bài giảng này. Bên trong notebook, bạn sẽ thấy rất nhiều đoạn mã quen thuộc mà chúng ta đã viết trong khóa học. Tuy nhiên, tôi cũng đã thêm một cell mới ở bên dưới có tiêu đề Tools and Schemas. Trong cell này, tôi đã đặt sẵn khá nhiều mã khung (boilerplate code) để giúp chúng ta tiết kiệm thời gian ở các bước sau. Cụ thể, bạn sẽ thấy hàm add duration to date time mà chúng ta sẽ dùng đến lát nữa. Vì vậy, một lần nữa, tôi khuyến khích bạn tải về notebook đính kèm trong bài giảng này và dùng nó làm điểm khởi đầu. Được rồi. Bây giờ, chúng ta sẽ tập trung triển khai công cụ đầu tiên là lấy ngày giờ hiện tại. Tôi sẽ hướng dẫn bạn từng bước trong toàn bộ quy trình này. Chúng ta sẽ viết khá nhiều mã trong notebook và tạm thời chưa sử dụng bất kỳ hàm trợ giúp nào đã thiết lập sẵn trong đó, chẳng hạn như add user message hay add assistant message. Lý do là lát nữa bạn sẽ thấy chúng ta cần tái cấu trúc nhẹ các hàm đó để phù hợp với tool. Vì vậy, thay vì cố gắng vừa cập nhật

**[01:04]** các hàm trợ giúp đó vừa học về tool cùng một lúc — điều đó sẽ rất dễ gây rối. Thay vào đó, chúng ta sẽ chỉ tập trung vào việc thực hiện một tool call mà hạn chế tối đa việc dùng các hàm trợ giúp. Được rồi, hãy bắt tay vào làm thôi. Tôi đã chia toàn bộ quy trình này thành một số bước khác nhau. Bước một, mỗi khi muốn thêm một tool vào hệ thống của mình, là viết ra một tool function. Tool function là một hàm Python thuần túy sẽ được thực thi tự động vào một thời điểm nào đó khi Claude quyết định rằng nó cần lấy thêm thông tin để hỗ trợ người dùng theo một cách nào đó. Ở phía bên phải, tôi có một ví dụ về tool function tên là get weather. Claude có thể sử dụng tool function này để lấy thông tin thời tiết hiện tại tại một địa điểm bất kỳ trên thế giới. Có một vài nguyên tắc thực hành tốt xoay quanh tool function. Thứ nhất, chúng ta luôn muốn đặt tên tham số rõ ràng và mang tính mô tả. Bản thân tên hàm và các tham số truyền vào đều cần được đặt tên hợp lý, ít nhất là gợi ý được công dụng của chúng. Thứ hai, chúng ta cần kiểm tra tính hợp lệ của các dữ liệu đầu vào này và ném ra lỗi nếu đầu vào có vấn đề. Chẳng hạn như,

**[02:08]** nếu không nhận được địa điểm hoặc địa điểm là một chuỗi rỗng, chúng ta sẽ muốn báo lỗi ngay lập tức. Và cuối cùng, bất cứ khi nào báo lỗi, chúng ta cũng cần đảm bảo thông báo lỗi đó mang một ý nghĩa rõ ràng. Trong một số trường hợp, nếu Claude thử gọi một tool function và gặp lỗi, Claude sẽ nhìn thấy chính xác thông báo lỗi đó. Khi ấy, Claude có thể quyết định thử gọi lại tool function của bạn theo một cách hơi khác một chút để cố gắng khắc phục lỗi. Ví dụ, bạn có thể hình dung nếu Claude thử gọi hàm get Weather này và truyền vào một chuỗi rỗng, bước kiểm tra ở ngay đầu hàm sẽ không đạt và chúng ta sẽ báo lỗi. Claude sẽ thấy thông báo lỗi là location cannot be empty. Sau đó, Claude có thể quyết định gọi lại tool function này và đảm bảo không truyền chuỗi rỗng nữa. Được rồi, bây giờ hãy quay lại notebook của chúng ta để cùng viết tool function đầu tiên. Hãy nhớ rằng mục tiêu của công cụ chúng ta đang xây dựng là lấy ngày giờ hiện tại.

**[03:04]** Quay lại đây, tôi sẽ thêm một cell mới ở dưới cùng và định nghĩa một hàm mới có tên là get current date time. Hàm này sẽ nhận vào một đối số mà tôi đặt tên là date format. Tôi sẽ gán cho nó một giá trị mặc định. Chuỗi này sẽ hơi phức tạp một chút. Tôi sẽ nhập vào phần trăm Y viết hoa, phần trăm m viết thường, phần trăm d viết thường, rồi một khoảng trắng, phần trăm H hai chấm, phần trăm M hai chấm, phần trăm s. Vì chuỗi này khá rắc rối, tôi khuyên bạn nên tạm dừng video ngay tại đây và kiểm tra kỹ lại chuỗi bạn vừa nhập để đảm bảo nó khớp chính xác với chuỗi của tôi.

**[03:45]** Sau đó ở bên trong hàm này, tôi sẽ dùng date format đó để lấy ngày giờ hiện tại và định dạng nó theo đúng chuỗi định dạng ngày giờ này. Vì vậy tôi sẽ trả về datetime.now rồi gọi string format time và truyền vào date format đó. Bây giờ, để xem nhanh cách chúng ta thực sự sử dụng hàm này, chúng ta có thể gọi get current date time. Nếu chạy nguyên như vậy, chúng ta sẽ nhận lại ngày giờ theo định dạng năm, tháng, ngày, giờ, phút, giây. Hoặc một cách khác, tôi có thể truyền vào một chuỗi định dạng ngày giờ tùy chỉnh, chẳng hạn như phần trăm H, dấu hai chấm, phần trăm M viết hoa. Khi đó hàm sẽ chỉ in ra giờ và phút của thời điểm hiện tại. Một cải tiến tốt cho hàm này là thêm phần kiểm tra tính hợp lệ cho đối số date format.

**[04:30]** Tiếc là chúng ta không thể dễ dàng kiểm tra chính xác cấu trúc để đảm bảo chuỗi này là một bộ định dạng string format time hợp lệ. Nhưng ít nhất chúng ta có thể kiểm tra để chắc chắn rằng không có chuỗi rỗng nào được truyền vào. Vì vậy, tôi có thể thêm một bước kiểm tra nhỏ ở đây với câu lệnh if not date format. Và nếu không vượt qua bước kiểm tra đó, tôi sẽ raise một ValueError với nội dung đại loại như date format cannot be empty. Nhờ vậy, giờ nếu tôi thử gọi get current date time với một chuỗi rỗng, tôi sẽ nhận được một thông báo lỗi cho biết date format cannot be empty. Thực lòng mà nói, khả năng Claude mắc phải lỗi truyền vào chuỗi rỗng ở đây là khá thấp, nhưng ít nhất trong trường hợp hy hữu đó xảy ra, chúng ta đã cung cấp một tín hiệu phản hồi cho Claude và gợi ý cho nó cách sửa lỗi. Nó có thể thử gọi lại get current date time và đảm bảo truyền vào một date format không rỗng.
