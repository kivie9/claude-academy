# 9.8 — Cách hoạt động của Computer Use

- **Khóa học:** Claude với Amazon Bedrock · **Chương 9:** Agent
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276805
- **Bản tiếng Anh gốc:** [`08-how-computer-use-works.en.md`](./08-how-computer-use-works.en.md)

---

Computer use trong Claude hoạt động hoàn toàn giống với tool use thông thường — nó được xây dựng trên cùng nền tảng mà bạn đã quen thuộc. Điểm khác biệt cốt lõi là thay vì gọi một API thời tiết hay hàm truy vấn cơ sở dữ liệu, Claude sẽ gửi các yêu cầu để điều khiển giao diện máy tính.

## Ôn lại về Tool Use

Trước khi đi sâu vào computer use, hãy cùng ôn nhanh cách hoạt động của tool use tiêu chuẩn. Khi bạn muốn Claude sử dụng một tool, bạn gửi một yêu cầu bao gồm cả tin nhắn của người dùng lẫn một tool schema. Tool schema này mô tả chức năng bổ sung mà bạn muốn cung cấp cho Claude.

Dưới đây là luồng xử lý điển hình:

- Bạn gửi cho Claude một câu hỏi kèm theo các tool schema hiện có

- Claude phân tích yêu cầu và quyết định rằng nó cần sử dụng một tool

- Claude phản hồi bằng một yêu cầu tool use chứa tên tool và các đầu vào cần thiết

- Server của bạn thực thi hàm của tool đó và trả về kết quả

- Bạn gửi lại kết quả của tool cho Claude

Ví dụ: nếu bạn hỏi về thời tiết ở San Francisco, Claude có thể gọi hàm `get_weather` với tham số vị trí, server của bạn lấy dữ liệu thời tiết, rồi bạn trả kết quả đó về cho Claude.

## Computer Use: Cùng một luồng, khác biệt ở Tool

Computer use tuân theo đúng khuôn mẫu này. Điểm khác biệt nằm ở việc "tool" thực sự làm gì — thay vì lấy dữ liệu thời tiết, nó mô phỏng các thao tác trên máy tính như nhấp chuột và nhập từ bàn phím.

Khi bạn bật computer use, bạn gửi cho Claude một tool schema đặc biệt và schema này sẽ tự động được mở rộng ở phía sau. Thứ bắt đầu chỉ là một schema đơn giản ở phía bạn sẽ trở thành một giao diện toàn diện cho Claude biết nó có thể thực hiện các hành động như:

- Di chuyển và nhấp chuột

- Nhập liệu bàn phím và các tổ hợp phím

- Chụp ảnh màn hình

- Cuộn trang và các tương tác giao diện khác

Tool schema bạn gửi đi rất tối giản, nhưng nó tự động chuyển đổi thành một đặc tả chi tiết bao gồm đầy đủ các khả năng tương tác máy tính mà Claude cần.

## Triển khai kỹ thuật

Để computer use hoạt động, bạn cần một môi trường máy tính có thể thực thi theo chương trình các hành động mà Claude yêu cầu. Bản triển khai tham chiếu (reference implementation) sử dụng một Docker container chạy Firefox, cùng với mã nguồn có khả năng mô phỏng thao tác nhấn phím và di chuyển chuột.

Khi Claude quyết định tương tác với máy tính, nó sẽ gửi một yêu cầu tool use giống hệt như bất kỳ tool nào khác. Server của bạn nhận yêu cầu này và thực thi hành động tương ứng trong môi trường container — dù đó là nhấp vào một nút, gõ văn bản hay chụp ảnh màn hình.

Điều quan trọng cần hiểu là Claude không trực tiếp điều khiển máy tính. Nó chỉ gửi các yêu cầu tool, còn hạ tầng của bạn sẽ chuyển những yêu cầu đó thành các tương tác máy tính thực tế.

## Bắt đầu sử dụng

Bạn không cần phải tự xây dựng hạ tầng này từ đầu. Anthropic đã cung cấp sẵn một bản triển khai tham chiếu xử lý toàn bộ các phần phức tạp giúp bạn.

Để thiết lập computer use, bạn cần:

- Một Docker runtime đã được cài đặt trên hệ thống

- Một AWS profile được cấu hình cục bộ (thường là "default")

- Bản triển khai tham chiếu từ repository quickstarts của Anthropic

Khi đã có đủ các điều kiện tiên quyết này, bạn có thể khởi chạy Docker container chỉ với một câu lệnh. Việc này cấp cho bạn quyền truy cập vào cùng giao diện đã thấy trong phần minh họa — một giao diện chat ở bên trái để trò chuyện với Claude, và một môi trường trình duyệt ở bên phải nơi Claude có thể tương tác với các trang web và ứng dụng.

Quá trình thiết lập rất đơn giản, và hướng dẫn cài đặt đầy đủ có sẵn trong repository quickstarts của Anthropic trên GitHub. Bản triển khai tham chiếu này cung cấp mọi thứ bạn cần để bắt đầu thử nghiệm các khả năng computer use của Claude trong một môi trường an toàn, được cô lập.

---

## Phụ đề / Lời giảng Video

**[00:00]** Sau khi đã xem phần minh họa về computer use, giờ hãy cùng tìm hiểu sâu hơn cách computer use thực sự hoạt động ở phía sau. Để giúp bạn hiểu rõ computer use, trước tiên chúng ta sẽ nhắc lại nhanh cách tool use hoạt động với Claude. Bất cứ khi nào muốn dùng một tool, chúng ta sẽ gửi một yêu cầu tới Claude bao gồm tin nhắn của người dùng và một tool schema nào đó. Tool schema này mô tả một số chức năng bổ sung mà chúng ta muốn cung cấp cho Claude. Vì vậy trong ví dụ này, tôi có thể gửi qua một tool schema kiểu như get weather, cho phép Claude lấy thông tin thời tiết tại một địa điểm cụ thể, chẳng hạn như San Francisco. Claude sẽ xem xét tin nhắn của người dùng và nhận ra nó không thể tự trả lời câu hỏi này, nên nó quyết định sử dụng tool get weather đó. Để dùng tool, Claude sẽ phản hồi bằng một phần tool use. Phần này sẽ có tool use ID, tên tool và một số đầu vào mà nó muốn truyền vào tool. Trong trường hợp này, đầu vào có thể là địa điểm San Francisco. Sau đó, server của chúng ta sẽ có sẵn đoạn code do chính chúng ta viết để nhận địa điểm đó và trả về thời tiết hiện tại ở nơi đó. Tiếp theo, chúng ta lấy kết quả đó và gửi lại

**[01:02]** cho Claude bên trong một phần tool result. Vậy nên chúng ta có thể tóm tắt toàn bộ quy trình này qua một sơ đồ như thế này. Ban đầu chúng ta gửi cho Claude một câu hỏi cùng danh sách các tool. Claude quyết định sử dụng một tool. Chúng ta chạy một đoạn code hoặc thực hiện một tác vụ thay mặt cho Claude rồi gửi kết quả lại cho Claude. Hóa ra computer use cũng tuân theo chính xác luồng xử lý đó vì bản thân computer use thực chất được xây dựng trên cùng hệ thống tool này. Vậy cách computer use thực sự hoạt động là như sau. Chúng ta gửi một yêu cầu tới Claude kèm theo một tool schema rất đặc biệt. Schema chúng ta gửi đi rất nhỏ. Nó chính xác là những gì bạn thấy ở phía bên trái và không giống cấu trúc thông thường của một tool schema. Ở phía sau, schema này sẽ được mở rộng thành một cấu trúc lớn hơn rất nhiều như những gì bạn thấy ở bên phải. Và cấu trúc lớn hơn này mới là thứ thực sự được đưa vào Claude. Schema lớn này cho Claude biết nó có thể gọi một hàm action. Và hàm action đó nhận các đối số như di chuyển chuột, nhấp chuột trái, chụp ảnh màn hình, v.v. Sau đó Claude có thể quyết định sử dụng tool đó theo một cách nào đó. Vì vậy nó sẽ gửi lại cho chúng ta một phần tool use. Hãy nhớ lại những gì chúng ta

**[02:05]** đã thấy lúc nãy với hàm get weather. Bất cứ khi nào Claude quyết định dùng một tool, trách nhiệm của chúng ta — những lập trình viên — là thực hiện yêu cầu tool use đó của Claude theo một cách nào đó. Vì vậy, để mô phỏng một môi trường máy tính cho Claude, chúng ta có thể thiết lập một Docker container chạy một chương trình có khả năng thực thi theo lập trình các thao tác nhấn phím và di chuyển chuột. Sau khi thực thi thao tác nhấn phím hoặc di chuyển chuột được yêu cầu, chúng ta gửi phản hồi lại cho Claude. Tóm lại, đây chính xác là những gì đang diễn ra ở phía sau với computer use. Claude không thực sự trực tiếp điều khiển một máy tính. Thay vào đó, computer use được triển khai thông qua hệ thống tool, và việc cung cấp môi trường máy tính thực tế là phần việc của chúng ta. Điều cuối cùng tôi muốn chia sẻ là cách bạn có thể tự bắt đầu với computer use. May mắn là bạn không phải tự tay tạo Docker container đó từ đầu. Anthropic đã xây dựng sẵn một bản triển khai tham chiếu. Đây là một Docker container đã chứa sẵn mã nguồn để nhận yêu cầu tool từ Claude và thực thi các thao tác di chuyển chuột cũng như nhấn phím theo lập trình bên trong container. Tôi đã cung cấp liên kết đến bản triển khai tham chiếu ở phía bên trái. Việc thiết lập bản triển khai này

**[03:09]** thực sự rất dễ dàng. Tất cả những gì bạn cần là cài đặt Docker trên máy. Có thể bạn đã cài sẵn rồi. Sau đó bạn cũng cần một AWS profile cục bộ. Và khi đã có cả hai thứ đó, bạn chỉ cần chạy một câu lệnh Docker đơn giản. Thao tác đó sẽ cho phép bạn truy cập vào đúng giao diện tôi vừa cho bạn xem lúc nãy. Sau đó bạn có thể chat trực tiếp với Claude ở phía bên trái màn hình và thử nghiệm chức năng computer use của Claude.
