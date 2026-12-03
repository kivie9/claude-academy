# 9.7 — Computer Use

- **Khóa học:** Claude với Amazon Bedrock · **Chương 9:** Agent
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276807
- **Bản tiếng Anh gốc:** [`07-computer-use.en.md`](./07-computer-use.en.md)

---

Computer use là một tính năng mạnh mẽ cho phép Claude tương tác trực tiếp với môi trường desktop, về cơ bản mang lại cho Claude khả năng điều khiển máy tính như con người. Điều này mở ra những khả năng hoàn toàn mới cho việc tự động hóa, kiểm thử và các quy trình làm việc phức tạp vượt xa việc tạo văn bản đơn thuần.

## Computer Use có thể làm gì

Thay vì chỉ mô tả các bước cần làm hoặc tạo mã nguồn, Claude có thể trực tiếp thực hiện tác vụ bằng cách:

- Chụp ảnh màn hình để quan sát những gì đang hiển thị

- Nhấp vào các nút và liên kết

- Nhập văn bản vào biểu mẫu và ứng dụng

- Điều hướng giữa các ứng dụng và tab trình duyệt khác nhau

- Thực hiện các quy trình nhiều bước đòi hỏi phản hồi trực quan

Điều này khiến tính năng trở nên đặc biệt hữu ích cho các tác vụ như kiểm thử đảm bảo chất lượng (QA), nơi bạn cần tương tác với giao diện người dùng và xác minh mọi thứ hoạt động đúng như mong đợi.

## Ví dụ thực tế: Kiểm thử QA tự động

Dưới đây là một kịch bản thực tế cho thấy sức mạnh của computer use. Hãy hình dung bạn vừa xây dựng một React component có tính năng autocomplete (tự động gợi ý) - người dùng có thể gõ `@` để nhắc đến (mention) các tệp hoặc tài nguyên. Thoạt nhìn component này có vẻ hoạt động ổn, nhưng bạn muốn kiểm thử kỹ lưỡng cho các trường hợp biên (edge cases).

Thay vì tự mình kiểm thử thủ công từng kịch bản, bạn có thể thiết lập Claude với computer use để xử lý quy trình QA. Bạn cung cấp cho Claude các test case cụ thể để chạy:

- Xác minh rằng khi gõ "Did you read @", các tùy chọn autocomplete sẽ hiển thị

- Kiểm thử rằng khi nhấn Enter, một mention sẽ được thêm đúng cách vào vùng văn bản (text area)

- Kiểm tra rằng khi nhấn phím backspace sau khi đã thêm các mention, danh sách autocomplete vẫn hiển thị đúng vị trí

Claude sẽ lần lượt xử lý từng test case một cách có hệ thống: chụp ảnh màn hình, tương tác với giao diện và ghi lại những gì xảy ra. Trong ví dụ này, Claude phát hiện ra rằng dù hai bài kiểm thử đầu tiên đều đạt, bài kiểm thử thứ ba lại thất bại - danh sách thả xuống autocomplete xuất hiện sai vị trí khi người dùng nhấn phím backspace.

## Quy trình kiểm thử diễn ra như thế nào

Khi bạn giao cho Claude một tác vụ kiểm thử, Claude sẽ tuân theo một quy trình có cấu trúc:

- Mở trình duyệt và điều hướng đến ứng dụng của bạn

- Thực thi từng test case theo từng bước

- Chụp ảnh màn hình để xác minh hành vi hiển thị

- Làm mới trang giữa các lần kiểm thử để đảm bảo trạng thái sạch

- Ghi lại kết quả kèm chi tiết cụ thể về những gì đạt hoặc thất bại

- Cung cấp báo cáo tóm tắt cùng các phát hiện có thể hành động ngay

Ưu điểm nổi bật là Claude có thể phát hiện những lỗi mà bạn dễ bỏ sót khi kiểm thử thủ công, đồng thời chạy lại cùng bộ kiểm thử một cách nhất quán mỗi khi bạn thay đổi mã nguồn.

## Thiết lập Computer Use

Computer use chạy trong một môi trường cô lập để đảm bảo bảo mật. Thiết lập điển hình bao gồm:

- Một Docker container chạy môi trường desktop

- Một phiên bản trình duyệt mà Claude có thể điều khiển

- Một giao diện trò chuyện nơi bạn đưa ra hướng dẫn cho Claude

- Sự cô lập hoàn toàn khỏi hệ thống chính của bạn

Sự cô lập này đóng vai trò then chốt vì nó đồng nghĩa với việc Claude có thể tương tác với các ứng dụng và trang web mà không gây bất kỳ rủi ro nào cho dữ liệu cá nhân hay bảo mật hệ thống của bạn.

## Các thực hành tốt nhất cho Computer Use

Khi làm việc với computer use, hãy ghi nhớ những nguyên tắc sau:

- Nêu rõ ràng và cụ thể những gì bạn muốn Claude kiểm thử hoặc hoàn thành

- Cung cấp tiêu chí thành công rõ ràng cho từng tác vụ

- Chia nhỏ các quy trình phức tạp thành những bước nhỏ, dễ quản lý

- Luôn chạy computer use trong các môi trường cô lập

- Xem xét lại các phát hiện của Claude và tự kiểm chứng các kết quả quan trọng

Computer use đánh dấu một bước tiến lớn về năng lực của AI, chuyển từ việc tạo văn bản mô tả tác vụ sang trực tiếp thực hiện chúng. Dù bạn đang kiểm thử QA, tự động hóa các quy trình lặp đi lặp lại hay khám phá các ứng dụng phức tạp, tính năng này đều có thể giúp tiết kiệm đáng kể thời gian mà vẫn mang lại kết quả nhất quán và được ghi chép đầy đủ.

---

## Phụ đề / Lời giảng Video

**[00:00]** Hãy cùng tìm hiểu tính năng computer use bên trong Claude. Chúng ta sẽ đi qua nội dung này theo ba phần. Đầu tiên, tôi sẽ trình diễn nhanh về computer use và giúp bạn hiểu lý do vì sao tính năng này hữu ích. Tiếp theo, chúng ta sẽ xem xét cơ chế phía sau để hiểu cách computer use hoạt động. Sau đó, tôi sẽ hướng dẫn bạn cách thiết lập bản triển khai tham chiếu (reference implementation) để bạn có thể tự mình trải nghiệm computer use. Bắt đầu thôi nào. Trước hết, hãy cùng xem phần trình diễn nhanh về computer use. Cho phần demo này, tôi đã dựng sẵn một ứng dụng web rất nhỏ. Tất cả những gì nó làm là hiển thị một vùng văn bản hỗ trợ khả năng nhắc đến (mention) một tệp hoặc một tài nguyên nào đó bằng ký hiệu @. Vì vậy, nếu tôi nhập test rồi gõ @, tôi có thể cuộn qua nhiều tùy chọn khác nhau và nhấn Enter để chọn tùy chọn mong muốn.

**[00:41]** Thoạt nhìn, mọi thứ có vẻ hoạt động bình thường. Tôi có thể thêm bao nhiêu mention tùy thích. Nhưng nếu dùng thêm một chút, chúng ta sẽ bắt đầu thấy rất nhiều hành vi lỗi vặt (janky). Ví dụ, nếu tôi thêm hai mention rồi nhấn phím backspace, tôi sẽ thấy một cửa sổ bật lên đột ngột xuất hiện ở góc trên bên trái màn hình. Rõ ràng là thành phần này không hoạt động đúng như mong đợi. Lúc này, với tư cách là một kỹ sư phần mềm, tôi có thể tự ngồi lần mò mọi trường hợp khiến component này gặp lỗi. Hoặc cách khác, tôi có thể giao tác vụ này cho computer use của Claude. Để tôi chỉ cho bạn cách chúng ta làm điều đó. Hiện tại tôi đã thiết lập sẵn một môi trường computer use ngay trong cửa sổ này.

**[01:21]** Đây là bản demo mà lát nữa bạn và tôi sẽ cùng thiết lập trên máy tính của bạn trong phần này. Ở phía bên phải là một trình duyệt đang chạy bên trong một Docker container. Nhờ vậy, trình duyệt này hoàn toàn cô lập với phần còn lại của hệ thống. Còn ở phía bên trái, tôi có một giao diện trò chuyện nơi tôi có thể gửi hướng dẫn trực tiếp cho Claude và yêu cầu Claude tương tác với trình duyệt này theo một cách cụ thể. Trong giao diện trò chuyện đó, tôi sẽ nhập một prompt khá dài cho Claude. Tôi sẽ thông báo với Claude rằng nó sẽ thực hiện kiểm thử QA trên một React component được host tại một địa chỉ cụ thể. Sau đó tôi phác thảo quy trình kiểm thử cho Claude cùng một số test case khác nhau cần đi qua.

**[01:59]** Và ở phần cuối cùng, tôi yêu cầu Claude viết ra một báo cáo ngắn gọn tóm tắt kết quả của tất cả các bài kiểm thử này. Một lần nữa, ở đây tôi đang dùng tính năng computer use của Claude để tự động hóa công việc kiểm thử QA, nhằm tiết kiệm thời gian cho bản thân. Tôi sẽ lấy prompt dài này, nhập vào giao diện trò chuyện. Ngay lập tức, Claude sẽ bắt tay vào hành động. Claude sẽ làm theo các hướng dẫn tôi đã liệt kê bên trong đó. Nó sẽ truy cập vào trang web nơi tôi host ứng dụng này rồi lần lượt đi qua từng test case. Test case đầu tiên chỉ đơn giản là xác minh các tùy chọn autocomplete có xuất hiện hay không. Test case thứ hai sẽ xác minh việc nhấn Enter có chèn đúng một mention hay không.

**[02:38]** Và test case thứ ba sẽ đảm bảo rằng việc nhấn phím backspace hiển thị các tùy chọn autocomplete ngay bên dưới chính mention đó, chứ không phải ở góc trên bên trái. Sau khi tất cả test case chạy xong, chúng ta sẽ thấy kết quả hiển thị trong cửa sổ trò chuyện. Nó báo cho tôi biết bài kiểm thử thứ nhất và thứ hai đã đạt, nhưng bài thứ ba thất bại. Đây là dấu hiệu cho thấy có lẽ tôi cần tự mình kiểm tra lại test case này và tìm cách sửa lỗi. Dù thế nào đi nữa, tính năng computer use của Claude đã giúp một lập trình viên như tôi tiết kiệm rất nhiều thời gian trong quy trình QA này.
