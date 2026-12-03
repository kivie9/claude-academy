# 6.2 — Tổng quan dự án

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 6:** Tool use với Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287751
- **Bản tiếng Anh gốc:** [`02-project-overview.en.md`](./02-project-overview.en.md)

---

Chúng ta sẽ xây dựng một dự án thực tế hướng dẫn Claude cách đặt lời nhắc cho các mốc thời gian trong tương lai. Thoạt nghe có vẻ đơn giản, nhưng bài toán này lại mở ra một số thách thức thú vị mà bạn sẽ giải quyết bằng các tool tùy chỉnh.

Mục tiêu rất rõ ràng: chúng ta muốn có thể nói với Claude "Hãy đặt lời nhắc cho lịch hẹn khám bác sĩ vào thứ Năm tuần sau" và Claude sẽ phản hồi "Được rồi, tôi sẽ nhắc bạn." Tuy nhiên, để làm được điều này, bạn cần khắc phục một số hạn chế trong cách Claude xử lý thời gian và lời nhắc.

## Tại sao bài toán này lại thách thức

Dù Claude biết ngày hiện tại, vẫn có ba vấn đề cụ thể mà chúng ta cần giải quyết:

- Nhận thức thời gian hạn chế: Claude có thể biết ngày hiện tại, nhưng không biết chính xác giờ giấc

- Vấn đề tính toán ngày tháng: Claude không phải lúc nào cũng cộng trừ thời gian chính xác, đặc biệt là khi tính trước nhiều ngày trong tương lai

- Không có khả năng đặt lời nhắc: Claude không biết cách tạo lời nhắc — mô hình không có cơ chế tích hợp sẵn cho việc này

Mỗi hạn chế trên đều thể hiện khoảng cách giữa những gì Claude có thể làm một cách tự nhiên và những gì hệ thống nhắc nhở của bạn cần. Các tool chính là cầu nối giúp lấp đầy những khoảng trống đó.

## Các tool cần thiết

Chúng ta sẽ tạo ba tool riêng biệt để giải quyết từng thách thức:

- Lấy ngày giờ hiện tại: Claude cần biết chính xác cả ngày lẫn giờ hiện tại

- Cộng khoảng thời gian vào ngày giờ: Claude chưa hoàn hảo trong việc cộng trừ ngày giờ, nên bạn sẽ cung cấp cho mô hình một tool đáng tin cậy để thực hiện việc này

- Đặt lời nhắc: Bạn cần một cách để thực sự tạo lời nhắc trong hệ thống

Chúng ta sẽ triển khai lần lượt từng tool, bắt đầu từ tool đơn giản nhất. Cách tiếp cận này giúp bạn hiểu rõ cơ chế hoạt động của **tool calling** (gọi công cụ) trước khi xây dựng các chức năng phức tạp hơn. Cuối cùng, Claude sẽ có thể xử lý các yêu cầu bằng ngôn ngữ tự nhiên như "nhắc tôi sau một tuần nữa" bằng cách kết hợp các tool này để tính toán thời gian chính xác và đặt lời nhắc.

Dự án này minh họa một nguyên tắc cốt lõi khi làm việc với AI: khi mô hình có hạn chế, bạn hãy mở rộng năng lực của nó thông qua các tool thay vì cố gắng xoay xở để lách những hạn chế đó ngay trong prompt.

---

## Phụ đề / Lời giảng Video

**[00:00]** Để tìm hiểu sâu hơn về tool, chúng ta sẽ đặt ra một mục tiêu nhỏ. Đây là một dự án nhỏ mà bạn sẽ triển khai bên trong Jupyter notebook. Chúng ta sẽ hướng dẫn Claude cách đặt lời nhắc cho một thời điểm nào đó trong tương lai. Việc này đòi hỏi bạn phải triển khai nhiều tool khác nhau. Hiện tại, chúng ta sẽ tập trung vào từng tool một, nhưng bạn cần lưu ý rằng cuối cùng chúng ta vẫn sẽ phải làm việc với nhiều tool cùng lúc. Mục tiêu là tôi có thể gửi cho Claude một tin nhắn đại loại như: hãy đặt lời nhắc cho lịch hẹn khám bác sĩ, vào thứ Năm tuần sau. Và tôi muốn Claude phản hồi lại kiểu như: được rồi, tôi sẽ nhắc bạn vào thời điểm đó. Khi mới nhìn vào tác vụ này, bạn có thể thấy nó có vẻ rất dễ, nhưng thực tế lại có khá nhiều thách thức cần giải quyết, và chúng ta sẽ xử lý tất cả bằng cách sử dụng tool. Cụ thể hơn, Claude có biết ngày hiện tại. Nói cách khác, nếu bạn mở một prompt ngay bây giờ và hỏi hôm nay là ngày nào, Claude sẽ trả lời chính xác tuyệt đối.

**[00:57]** Tuy nhiên, Claude không phải lúc nào cũng biết chính xác giờ trong ngày. Vì vậy, nếu chúng ta yêu cầu Claude đặt lời nhắc sau 24 giờ nữa và kỳ vọng mốc thời gian phải đúng từng giờ, Claude sẽ không thực sự biết sau 24 giờ nữa là lúc nào vì nó không biết giờ hiện tại. Thứ hai, Claude không phải lúc nào cũng xử lý hoàn hảo phép cộng thời gian. Chẳng hạn, nếu tôi hỏi: 379 ngày kể từ ngày 13 tháng 1 năm 1973 là ngày nào? Claude thường sẽ trả lời đúng, nhưng đôi khi vẫn tính sai phép cộng đó. Và cuối cùng, Claude hoàn toàn không biết đặt lời nhắc nghĩa là gì vì không có khái niệm thực thi việc đó. Về mặt khái niệm, Claude hiểu đặt lời nhắc là gì, nhưng bên trong mô hình không hề có cơ chế nào để thiết lập lời nhắc cho tương lai. Để giải quyết từng vấn đề này, chúng ta sẽ tạo một tool chuyên biệt.

**[01:49]** Như vậy, chúng ta có ba vấn đề ở đây. Chúng ta sẽ tạo ba tool riêng biệt, từng cái một. Dưới đây là nhiệm vụ của từng tool. Đầu tiên sẽ là một tool rất đơn giản để chúng ta bắt đầu làm quen, giúp bạn hiểu bản chất của tool calling là gì. Nhiệm vụ duy nhất của nó là lấy ngày giờ hiện tại, tức là bao gồm cả ngày lẫn giờ. Tool thứ hai sẽ cộng thêm một khoảng thời gian vào một mốc ngày giờ. Nhờ đó, chúng ta có thể yêu cầu những việc như lấy ngày hiện tại cộng thêm 20 ngày và xem kết quả là ngày nào. Và cuối cùng, chúng ta cũng sẽ tạo một tool dùng để đặt lời nhắc.
