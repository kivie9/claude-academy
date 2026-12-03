# 11.6 — Kiểm tra môi trường

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 11:** Agents và workflows
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287798
- **Bản tiếng Anh gốc:** [`06-environment-inspection.en.md`](./06-environment-inspection.en.md)

---

Khi xây dựng AI agent, có một khái niệm cực kỳ quan trọng thường bị bỏ qua: **environment inspection** (kiểm tra môi trường). Claude vốn hoạt động một cách "mù mờ" — nó cần có khả năng quan sát và hiểu được kết quả từ các hành động của mình để làm việc hiệu quả.

## Tại sao kiểm tra môi trường lại quan trọng

Hãy nghĩ về cách Claude hoạt động với tính năng computer use. Mỗi lần Claude thực hiện một hành động như nhập văn bản hoặc nhấp vào một nút, nó sẽ lập tức nhận lại ảnh chụp màn hình để hiểu chuyện gì đã xảy ra. Đây không chỉ là một tính năng phụ trợ — mà là yếu tố thiết yếu.

Từ góc nhìn của Claude, việc nhấp vào một nút có thể dẫn đến một trang mới, mở ra một menu, hoặc kích hoạt vô số thay đổi khác. Nếu không thể nhìn thấy kết quả, Claude sẽ không có cách nào biết hành động của mình đã thành công hay chưa, hoặc trạng thái mới của môi trường đang như thế nào.

## Đọc trước khi ghi

Nguyên tắc tương tự cũng áp dụng cho các thao tác với tệp tin. Trước khi có thể chỉnh sửa bất kỳ tệp nào, Claude cần hiểu nội dung hiện tại của tệp đó. Điều này nghe có vẻ hiển nhiên, nhưng đây là một nguyên mẫu bạn luôn nên tuân thủ khi xây dựng agent.

Trong ví dụ trên, khi được yêu cầu thêm một route mới vào tệp Python, Claude sẽ đọc đoạn code hiện có trước để nắm được cấu trúc hiện tại. Chỉ sau đó nó mới có thể thực hiện các thay đổi được yêu cầu một cách an toàn mà không làm hỏng các chức năng sẵn có.

## System prompt cho việc kiểm tra môi trường

Bạn có thể hướng dẫn Claude kiểm tra môi trường của nó thông qua system prompt. Với các tác vụ phức tạp như tạo video, điều này lại càng trở nên đặc biệt quan trọng.

Hãy xét một agent tạo video cần thực hiện các việc sau:

- Tạo nội dung video bằng các công cụ như FFmpeg

- Xác minh rằng phần thoại âm thanh được đặt đúng vị trí

- Kiểm tra xem các yếu tố hình ảnh có hiển thị đúng như mong đợi không

Bạn có thể đưa vào system prompt các chỉ dẫn như:

- Sử dụng công cụ bash để chạy whisper.cpp và tạo tệp phụ đề có dấu thời gian nhằm xác minh vị trí lời thoại

- Sử dụng FFmpeg để trích xuất ảnh chụp màn hình từ video theo các khoảng thời gian đều đặn nhằm kiểm tra trực quan đầu ra

- Đối chiếu nội dung được tạo ra với các yêu cầu ban đầu

## Lợi ích của việc kiểm tra môi trường

Khi Claude có thể kiểm tra môi trường của mình, nhiều khía cạnh sẽ được cải thiện:

- Theo dõi tiến độ tốt hơn — Claude có thể ước lượng được mình đã đi đến đâu trên lộ trình hoàn thành tác vụ

- Xử lý lỗi — Các kết quả ngoài ý muốn có thể được phát hiện và khắc phục

- Đảm bảo chất lượng — Đầu ra có thể được kiểm chứng trước khi coi tác vụ là hoàn tất

- Hành vi thích ứng — Claude có thể điều chỉnh cách tiếp cận dựa trên những gì nó quan sát được

## Triển khai thực tế

Khi thiết kế agent cho riêng mình, bạn hãy luôn tự hỏi: "Làm thế nào Claude biết được hành động này có thành công hay không?". Dù bạn đang làm việc với tệp tin, API hay giao diện người dùng, hãy cung cấp các công cụ và chỉ dẫn cho phép Claude quan sát kết quả hành động của nó.

Điều này có thể bao gồm:

- Đọc nội dung tệp trước khi chỉnh sửa

- Chụp ảnh màn hình sau các tương tác UI

- Kiểm tra phản hồi API để tìm dữ liệu kỳ vọng

- Xác thực nội dung được tạo ra dựa trên các yêu cầu

Kiểm tra môi trường giúp biến Claude từ một cỗ máy thực thi lệnh một cách mù quáng thành một agent thực sự có khả năng thấu hiểu và thích ứng với môi trường làm việc của mình.

---

## Phụ đề / Lời giảng Video

**[00:00]** Ý tưởng tiếp theo xoay quanh agent mà chúng ta sẽ thảo luận là environment inspection (kiểm tra môi trường). Khi xem xét tính năng computer use trước đây, có thể bạn còn nhớ một điều thú vị. Sau mỗi một hành động được ghi nhận ở phía bên trái, chẳng hạn như gõ phím hay di chuyển chuột, chúng ta luôn thấy một ảnh chụp màn hình xuất hiện ngay sau đó — và đó chính là điều tôi đang minh họa cho bạn trong sơ đồ ngay tại đây. Claude đã thử nhập một đoạn văn bản, chúng ta thấy thao tác đó được ghi lại ở khung đầu tiên phía trên, và ngay sau đó là một ảnh chụp màn hình hiện ra tức thì. Tôi muốn bạn nhìn nhận computer use từ góc độ của Claude. Claude thử gõ hoặc nhấp chuột vào đâu đó và nhiều khả năng trang web sẽ thay đổi, nhưng Claude không thực sự biết nó thay đổi thế nào. Việc nhấp vào một nút có thể điều hướng sang trang mới hoặc mở ra một menu. Để hiểu kết quả của bất kỳ hành động nào vừa thực hiện, Claude cần một ảnh chụp màn hình để nắm bắt trạng thái mới hoặc môi trường hiện tại mà nó đang tương tác. Tư duy tương tự cũng đúng với mọi agent mà chúng ta xây dựng. Sau khi thực hiện một hành động — và đôi khi là cả trước khi hành động — Claude thực sự cần một cách để đánh giá kết quả của hành động đó, thường là vượt ra ngoài những gì mà riêng một công cụ trả về.

**[01:01]** Bằng cách giúp Claude hiểu được môi trường của mình, nó có thể ước lượng tốt hơn tiến độ hướng tới việc hoàn thành tác vụ, cũng như xử lý tốt hơn các kết quả ngoài ý muốn hoặc lỗi phát sinh. Chúng ta cũng thấy một ý tưởng rất giống vậy khi sử dụng Claude Code. Trong ảnh chụp màn hình này, ở ngay phía trên cùng, tôi đã yêu cầu Claude cập nhật tệp main.py. Nhiệm vụ tôi giao cho Claude ở đây — thêm một route mới — thực ra rất đơn giản. Nhưng trước khi có thể chỉnh sửa tệp đó theo bất kỳ cách nào, điều này nghe sẽ rất hiển nhiên: Claude cần hiểu đoạn code hiện tại bên trong tệp trước đã. Vì vậy Claude cần một cách nào đó để đọc nội dung của tệp. Một lần nữa, tôi biết điều này nghe có vẻ quá rõ ràng, nhưng tôi khuyến khích bạn hãy luôn nghĩ đến nguyên tắc đọc tệp trước khi ghi vào tệp bất cứ khi nào bạn tự xây dựng agent cho riêng mình. Ý tưởng này thậm chí còn áp dụng được cho agent làm video mạng xã hội của chúng ta. Mỗi khi gửi yêu cầu cho Claude, chúng ta có thể giao cho nó một tác vụ như tạo một video về Python và đăng lên tài khoản mạng xã hội của tôi, kèm theo danh sách công cụ. Sau đó, chúng ta có thể cung cấp một số chỉ dẫn đặc biệt bên trong system prompt, giúp Claude hiểu cách kiểm tra môi trường của nó sau khi tạo xong video. Cá nhân tôi, nếu

**[02:04]** trông cậy vào Claude sử dụng FFmpeg để tạo video, tôi cũng sẽ lường trước rằng đôi khi nó có thể mắc sai sót trong việc sắp xếp vị trí lời thoại — cụ thể là thời điểm các đoạn âm thanh được phát ra từ tính năng chuyển văn bản thành giọng nói. Để giúp Claude nắm bắt tốt hơn tiến độ hoàn thành tác vụ khi làm những video kiểu này, tôi có thể đưa cho nó một số chỉ dẫn sử dụng công cụ bash để chạy một chương trình cụ thể là whisper.cpp. Đây là chương trình chúng ta có thể dùng để tự động tạo tệp phụ đề từ một video. Và các tệp phụ đề đó có chứa dấu thời gian bên trong, nhờ vậy Claude có thể dùng chương trình này để đảm bảo lời thoại được đặt đúng chỗ. Chúng ta cũng có thể hướng dẫn Claude dùng công cụ bash để chạy FFmpeg, vốn có khả năng trích xuất ảnh chụp màn hình từ video.

**[02:48]** Chúng ta có thể bảo Claude trích xuất một ảnh chụp màn hình ở mỗi giây hoặc mỗi 10 giây, rồi xem lại các ảnh chụp đó để chắc chắn rằng video trông đúng như những gì nó kỳ vọng. Điều này cho phép Claude kiểm tra kết quả hành động của mình — chính là video thực tế vừa được tạo ra — và đảm bảo nó đang hoàn thành tác vụ đúng như yêu cầu.
