# 9.6 — Debug tự động

- **Khóa học:** Claude với Amazon Bedrock · **Chương 9:** Agent
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276812
- **Bản tiếng Anh gốc:** [`06-automated-debugging.en.md`](./06-automated-debugging.en.md)

---

Claude không chỉ giúp bạn viết code trong trình soạn thảo. Nó còn có thể giám sát các ứng dụng đang chạy trên môi trường production và tự động sửa lỗi ngay khi phát sinh. Điều này tạo nên một quy trình debug tự động mạnh mẽ, giúp phát hiện và xử lý sự cố trước khi chúng ảnh hưởng đến người dùng của bạn.

## Vấn đề: Lỗi chỉ xuất hiện trên production

Một trong những tình huống debug gây ức chế nhất là khi ứng dụng chạy hoàn hảo ở môi trường phát triển nhưng lại gặp lỗi trên production. Bạn có thể đã kiểm thử mọi thứ ở máy cục bộ (local), tự tin triển khai, để rồi phát hiện một số tính năng không hoạt động trên môi trường thực tế.

Hãy xem xét một ứng dụng chatbot đơn giản hoạt động trơn tru khi kiểm thử cục bộ. Bạn có thể đặt câu hỏi, tạo bảng tính với dữ liệu giả lập, và mọi thứ đều phản hồi đúng như kỳ vọng. Nhưng khi bạn triển khai chính đoạn code đó lên AWS Amplify và chạy các bài kiểm thử y hệt, tính năng tạo bảng tính lại âm thầm thất bại — request vẫn đi qua, nhưng không có dữ liệu nào xuất hiện.

## Cách debug truyền thống

Thông thường, bạn sẽ cần:

- Lục tìm trong log của CloudWatch để thấy thông báo lỗi

- Phân tích các chi tiết lỗi và stack trace phức tạp

- Debug thủ công để tìm hiểu vì sao code lại hành xử khác trên production

- Sửa lỗi và triển khai lại

Quá trình này có thể tốn rất nhiều thời gian, đặc biệt là khi phải đối mặt với những thông báo lỗi khó hiểu như "The provided model identifier is invalid" bị chôn vùi trong hàng loạt dữ liệu log khổng lồ.

## Tự động phát hiện và sửa lỗi

Thay vì debug thủ công, bạn có thể tạo một GitHub Action chạy tự động hằng ngày để giám sát môi trường production của mình. Quy trình này ủy thác toàn bộ quá trình debug cho Claude.

Dưới đây là cách quy trình tự động này vận hành:

- Thiết lập: GitHub Action sẽ checkout repository của bạn, cài đặt các dependency và thiết lập Claude

- Phân tích log: Sử dụng AWS CLI để lấy log từ CloudWatch trong 24 giờ qua

- Xử lý lỗi: Claude phân tích log, loại bỏ các mục trùng lặp và xác định các lỗi riêng biệt

- Triển khai bản sửa lỗi: Claude tìm cách sửa từng lỗi bằng cách chỉnh sửa đoạn code tương ứng

- Tạo pull request: Commit các thay đổi đã sửa và tự động mở một pull request để bạn review

## Ví dụ thực tế

Trong ví dụ ứng dụng chatbot, Claude phát hiện ra rằng môi trường production đang sử dụng một mã định danh model không hợp lệ. Lỗi xảy ra do một lỗi gõ nhầm (typo) ở tên model ID vốn chỉ được tham chiếu trong cấu hình của production.

Claude đã xác định được vấn đề, tìm ra định dạng model ID chính xác và cập nhật file cấu hình. Bản sửa lỗi sau đó được commit kèm theo lời giải thích rõ ràng về nguyên nhân gây lỗi và cách vấn đề đã được khắc phục.

## Lợi ích của việc debug tự động

- Giám sát chủ động: Phát hiện lỗi trước cả khi bạn nhận ra chúng tồn tại

- Tiết kiệm thời gian: Loại bỏ các công đoạn lục tìm log và debug thủ công

- Tài liệu rõ ràng: Mỗi bản sửa lỗi đều đi kèm phần giải thích chi tiết

- Quy trình review: Pull request cho phép bạn kiểm tra kỹ bản sửa lỗi trước khi merge

- Cải thiện liên tục: Chạy tự động để kịp thời phát hiện các sự cố mới ngay khi chúng phát sinh

## Những điểm cần lưu ý khi triển khai

Khi thiết lập các quy trình debug tự động:

- Cấu hình quyền AWS phù hợp để truy cập CloudWatch

- Đặt giới hạn hợp lý cho số lượng lỗi được xử lý nhằm đảm bảo nằm gọn trong context window (cửa sổ ngữ cảnh)

- Bổ sung logic để khử trùng lặp các lỗi tương tự nhau

- Đảm bảo quy trình có đủ quyền ghi vào repository để tạo pull request

- Cân nhắc chạy quy trình vào những khung giờ thấp điểm

Cách tiếp cận tự động này biến việc debug từ một quy trình thủ công mang tính bị động thành một hệ thống tự động chủ động, giúp ứng dụng của bạn vận hành trơn tru với mức can thiệp tối thiểu.

---

## Phụ đề / Lời giảng Video

**[00:00]** Claude Code không chỉ giúp bạn viết code ngay trong trình soạn thảo. Nó còn có thể hỗ trợ bạn sau khi triển khai ứng dụng bằng cách giám sát lỗi và giúp sửa những lỗi đó ngay khi chúng phát sinh. Trong video này, tôi sẽ hướng dẫn bạn qua một quy trình mẫu, nơi chúng ta xem xét một ứng dụng production đang phát sinh lỗi nhưng chỉ xảy ra trên môi trường production. Chúng ta sẽ thấy cách tận dụng Claude Code để tự động tìm và sửa các lỗi đó. Trước tiên, hãy để tôi cho bạn xem một ứng dụng mẫu nhỏ mà tôi vừa dựng. Đây là một chatbot rất đơn giản và hiện tôi đang chạy nó cục bộ trên máy tính của mình. Bạn có thể thấy rõ điều đó: tôi đang ở địa chỉ localhost:3000. Nếu tôi hỏi bất kỳ câu hỏi nào ở đây, chẳng hạn như một cộng một bằng mấy, không vấn đề gì cả, tôi sẽ nhận lại câu trả lời khá nhanh.

**[00:43]** Ứng dụng chat này cũng có khả năng tạo các artifact đơn giản. Ví dụ, nó có thể hiển thị một bảng tính tích hợp sẵn. Tôi sẽ yêu cầu tạo một bảng tính với một ít dữ liệu giả lập. Và có vẻ như mọi thứ đều hoạt động 100% đúng như kỳ vọng. Hãy nhớ rằng ứng dụng này hiện đang chạy trong môi trường phát triển cục bộ của tôi. Nhưng vì mọi thứ đang hoạt động hoàn toàn ổn thỏa khi kiểm thử lúc này, tôi có thể quyết định tiến hành triển khai nó lên production. Tôi đã làm sẵn bước đó trước rồi. Tôi đã lấy chính ứng dụng này và triển khai lên AWS Amplify. Vậy đây là phiên bản production của cùng một ứng dụng đó, hiện đang được host trên Amplify. Tiếp theo, tôi sẽ thực hiện đúng bài kiểm thử y hệt như lúc nãy cho bạn xem.

**[01:21]** Đầu tiên, tôi sẽ hỏi một cộng một bằng mấy? Sau đó tôi sẽ tiếp tục gửi đúng yêu cầu mà tôi đã thực hiện lúc nãy trên ứng dụng chạy cục bộ: hãy tạo một bảng tính với một ít dữ liệu giả lập. Và chúng ta sẽ thấy rằng request vẫn đi qua. Nhưng tiếc là bản thân bảng tính lại hoàn toàn trống rỗng. Thực chất không có dữ liệu nào được tạo ra cả. Vậy là đã rõ: có điều gì đó trong môi trường production này đang không hoạt động đúng như kỳ vọng. Mọi thứ ở môi trường phát triển đều chạy tốt. Cùng một chuỗi thao tác y hệt, hoàn toàn bình thường ở môi trường phát triển, nhưng riêng trên môi trường production thì tôi lại gặp phải lỗi này. Để tìm hiểu vấn đề nằm ở đâu, tôi có thể kiểm tra log trong CloudWatch của mình.

**[01:59]** Tôi đã mở chúng lên, rà soát qua các bản log đó và tìm thấy nguồn gốc của lỗi này. Đây là thông báo lỗi tôi nhận được, nó ghi rằng: the provided model identifier is invalid (mã định danh model được cung cấp không hợp lệ). Và kèm theo đó còn có rất nhiều thông tin debug ở đây nữa. Với tư cách là một kỹ sư, tôi có thể lấy thông báo lỗi mà mình vừa phải lần tìm trong log này và tiến hành debug một chút ở máy cục bộ để tìm ra lý do vì sao nó lại lỗi trên production nhưng không lỗi ở local. Hoặc một cách khác, tôi có thể ủy thác toàn bộ công việc này cho Claude. Hãy để tôi cho bạn xem cách tôi thiết lập bên trong GitHub repository của dự án này: tôi đã tạo một GitHub Action, nó sẽ tự động chạy hằng ngày vào sáng sớm.

**[02:36]** Ngay trên màn hình lúc này là kết quả của một lần chạy mẫu từ đầu ngày hôm nay. Tôi sẽ cho bạn xem một số đoạn log từ GitHub Action này ngay sau đây. Nhưng trước hết, hãy xem qua một sơ đồ giúp bạn hiểu rõ điều gì đang diễn ra bên trong quy trình này. Được rồi, mỗi khi GitHub Action này chạy, nó sẽ checkout repository của tôi, cài đặt một số dependency, rồi cài đặt và thiết lập Claude Code. Sau đó tôi cũng cài thêm AWS CLI, giúp kết nối và lấy log từ CloudWatch. Tiếp theo, tôi truyền một số chỉ dẫn cho Claude Code. Tôi yêu cầu nó truy cập CloudWatch và tìm toàn bộ các lỗi đã xảy ra trong 24 giờ qua. Tôi cũng đưa vào đó một số logic để loại bỏ các lỗi trùng lặp và thu gọn tổng số lượng lỗi xuống mức vừa đủ để Claude xử lý gọn trong context window của mình.

**[03:18]** Một khi Claude đã có danh sách các lỗi, nó sẽ duyệt qua từng lỗi một và tìm cách sửa chúng. Và khi Claude đã sửa xong các lỗi này như kỳ vọng, nó sẽ commit những thay đổi đó và tự động mở một pull request để tôi có thể xem lại công việc của nó. Như trong trường hợp này, như chúng ta vừa thấy, tôi đang gặp một lỗi trên môi trường production và đã thấy lỗi đó trong log. Nếu bây giờ tôi chuyển sang danh sách pull request ngay tại đây, bạn sẽ thấy Claude đã tự động chạy. Nó tự động tìm ra vấn đề, áp dụng bản sửa lỗi, rồi tạo một pull request. Nhờ vậy, giờ tôi có thể dễ dàng review pull request này ngay tại đây. Toàn bộ vấn đề được giải thích cho tôi một cách rành mạch, chi tiết. Và trong trường hợp này, hóa ra chỉ là một lỗi gõ nhầm của chính tôi.

**[03:56]** Tôi đã vô tình nhập một model ID không hợp lệ vốn chỉ được dùng trong môi trường production. Claude đã phát hiện ra lỗi đó, tìm được model ID chính xác, cập nhật lại và commit các thay đổi. Vậy nên giờ đây tôi có thể dễ dàng xem lại các thay đổi và merge pull request. Đây chỉ là một quy trình mẫu mà bạn có thể sử dụng để tự động giám sát và sửa lỗi cho ứng dụng của mình trong môi trường production. Hãy nhớ rằng, Claude Code rất linh hoạt và bạn có thể tự tạo các quy trình tùy chỉnh riêng giống như thế này để hỗ trợ quá trình gỡ lỗi của mình.
