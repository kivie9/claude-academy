# 6.2 — Tổng quan dự án

- **Khóa học:** Claude trên Google Cloud · **Chương 6:** Tool use với Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289175
- **Bản tiếng Anh gốc:** [`02-project-overview.en.md`](./02-project-overview.en.md)

---

Chúng ta sẽ xây dựng một dự án thực tế hướng dẫn Claude cách đặt lời nhắc cho các mốc thời gian trong tương lai. Thoạt nghe có vẻ đơn giản, nhưng bài toán này lại mở ra một số thách thức thú vị mà bạn sẽ giải quyết bằng các tool tùy chỉnh.

Mục tiêu là có một cuộc hội thoại như thế này: bạn nói với Claude "Đặt lời nhắc cho lịch hẹn bác sĩ của tôi. Thời gian là một tuần kể từ thứ Năm," và Claude đáp lại "Được rồi, tôi sẽ nhắc bạn." Để làm được điều này, chúng ta cần hiểu tại sao việc này thực chất lại khó hơn vẻ bề ngoài.

## Tại sao bài toán này lại thách thức

Claude có sẵn một số kiến thức tích hợp về ngày và giờ, nhưng cũng có những hạn chế đáng kể:

- Claude có thể biết ngày hiện tại, nhưng không biết chính xác thời gian

- Claude không phải lúc nào cũng xử lý tốt phép cộng thời gian, đặc biệt là khi tính toán cho nhiều ngày trong tương lai

- Claude không biết cách đặt lời nhắc!

Những hạn chế này đồng nghĩa với việc ngay cả một yêu cầu đơn giản như "đặt lời nhắc sau 24 giờ nữa" cũng trở thành vấn đề. Claude không biết "sau 24 giờ nữa" thực sự là lúc nào nếu không biết thời gian hiện tại. Và ngay cả khi có thể tính đúng ngày, Claude cũng không có cơ chế nào để thực sự tạo ra một lời nhắc.

## Các tool cần thiết

Để giải quyết các vấn đề này, chúng ta sẽ tạo ba tool tùy chỉnh phối hợp hoạt động cùng nhau:

## Lấy ngày giờ hiện tại

Đây là tool khởi đầu của chúng ta — nó giúp Claude truy cập được cả ngày hiện tại lẫn thời gian chính xác. Điều này giải quyết vấn đề Claude không biết "hiện tại" thực sự là lúc nào.

## Cộng khoảng thời gian vào ngày giờ

Tool này xử lý phép toán cộng các khoảng thời gian vào ngày tháng. Thay vì trông cậy vào việc Claude tự tính đúng "379 ngày kể từ ngày 13 tháng 1 năm 1973 là ngày nào", chúng ta cung cấp cho Claude một tool đáng tin cậy có thể thực hiện các phép tính này một cách chính xác.

## Đặt lời nhắc

Cuối cùng, chúng ta cần một cách để Claude thực sự tạo được lời nhắc. Tool này sẽ cung cấp cơ chế mà Claude còn thiếu để thiết lập các thông báo trong tương lai.

Chúng ta sẽ triển khai từng tool một, bắt đầu với tool ngày giờ để hiểu cách hoạt động của tool calling, sau đó xây dựng dần lên các chức năng phức tạp hơn. Cuối cùng, Claude sẽ có thể xử lý các yêu cầu đặt lời nhắc bằng ngôn ngữ tự nhiên và chuyển đổi chúng thành các thông báo được lên lịch thực tế.

---

## Phụ đề / Lời giảng Video

**[00:00]** Để tìm hiểu sâu hơn về tool, chúng ta sẽ đặt ra một mục tiêu nhỏ. Đây là một dự án nhỏ mà bạn sẽ triển khai bên trong Jupyter notebook. Chúng ta sẽ hướng dẫn Claude cách đặt lời nhắc cho một thời điểm nào đó trong tương lai. Việc này đòi hỏi bạn phải triển khai nhiều tool khác nhau. Hiện tại, chúng ta sẽ tập trung vào từng tool một, nhưng bạn cần lưu ý rằng cuối cùng chúng ta vẫn sẽ phải làm việc với nhiều tool cùng lúc. Mục tiêu là tôi có thể gửi cho Claude một tin nhắn đại loại như: hãy đặt lời nhắc cho lịch hẹn khám bác sĩ, vào thứ Năm tuần sau. Và tôi muốn Claude phản hồi lại kiểu như: được rồi, tôi sẽ nhắc bạn vào thời điểm đó. Khi mới nhìn vào tác vụ này, bạn có thể thấy nó có vẻ rất dễ, nhưng thực tế lại có khá nhiều thách thức cần giải quyết, và chúng ta sẽ xử lý tất cả bằng cách sử dụng tool. Cụ thể hơn, Claude có biết ngày hiện tại. Nói cách khác, nếu bạn mở một prompt ngay bây giờ và hỏi hôm nay là ngày nào, Claude sẽ trả lời chính xác tuyệt đối.

**[00:57]** Tuy nhiên, Claude không phải lúc nào cũng biết chính xác giờ trong ngày. Vì vậy, nếu chúng ta yêu cầu Claude đặt lời nhắc sau 24 giờ nữa và kỳ vọng mốc thời gian phải đúng từng giờ, Claude sẽ không thực sự biết sau 24 giờ nữa là lúc nào vì nó không biết giờ hiện tại. Thứ hai, Claude không phải lúc nào cũng xử lý hoàn hảo phép cộng thời gian. Chẳng hạn, nếu tôi hỏi: 379 ngày kể từ ngày 13 tháng 1 năm 1973 là ngày nào? Claude thường sẽ trả lời đúng, nhưng đôi khi vẫn tính sai phép cộng đó. Và cuối cùng, Claude hoàn toàn không biết đặt lời nhắc nghĩa là gì vì không có khái niệm thực thi việc đó. Về mặt khái niệm, Claude hiểu đặt lời nhắc là gì, nhưng bên trong mô hình không hề có cơ chế nào để thiết lập lời nhắc cho tương lai. Để giải quyết từng vấn đề này, chúng ta sẽ tạo một tool chuyên biệt.

**[01:49]** Như vậy, chúng ta có ba vấn đề ở đây. Chúng ta sẽ tạo ba tool riêng biệt, từng cái một. Dưới đây là nhiệm vụ của từng tool. Đầu tiên sẽ là một tool rất đơn giản để chúng ta bắt đầu làm quen, giúp bạn hiểu bản chất của tool calling là gì. Nhiệm vụ duy nhất của nó là lấy ngày giờ hiện tại, tức là bao gồm cả ngày lẫn giờ. Tool thứ hai sẽ cộng thêm một khoảng thời gian vào một mốc ngày giờ. Nhờ đó, chúng ta có thể yêu cầu những việc như lấy ngày hiện tại cộng thêm 20 ngày và xem kết quả là ngày nào. Và cuối cùng, chúng ta cũng sẽ tạo một tool dùng để đặt lời nhắc.
