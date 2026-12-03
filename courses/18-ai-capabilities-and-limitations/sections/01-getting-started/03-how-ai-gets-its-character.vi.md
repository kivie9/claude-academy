# 1.3 — AI hình thành tính cách như thế nào

- **Khóa học:** Năng lực và Giới hạn của AI · **Chương 1:** Bắt đầu
- **Link bài học gốc:** https://academy.claude.com/courses/ai-capabilities-and-limitations/how-ai-gets-its-character
- **Bản tiếng Anh gốc:** [`03-how-ai-gets-its-character.en.md`](./03-how-ai-gets-its-character.en.md)

---

## Bạn sẽ học được gì

*Thời lượng ước tính: 25 phút*

Sau bài học này, bạn sẽ có thể:

- Giải thích bằng ngôn ngữ dễ hiểu quy trình huấn luyện hai giai đoạn của AI tạo sinh: pretraining (tiền huấn luyện) và fine-tuning (tinh chỉnh)

- Nhận diện các dấu ấn hành vi mà từng giai đoạn để lại: sycophancy (xu hướng hùa theo), verbosity (tính dài dòng), over-caution (thận trọng quá mức) và hiệu chỉnh độ tin cậy lỏng lẻo

- Áp dụng hiểu biết này để lý giải các hành vi bạn bắt gặp khi tương tác với AI

## AI hình thành tính cách như thế nào

*(5 phút)*

[Nhúng: iframe](https://www.youtube.com/embed/6jRk3nC4-xI)

Sự lịch thiệp, nhiệt tình hỗ trợ và thận trọng của AI không phải phép màu tự nhiên xuất hiện. Chúng được huấn luyện từng lớp một, và mỗi giai đoạn huấn luyện đều để lại những dấu ấn cụ thể, có thể dự đoán trước lên cách hệ thống tương tác với bạn.

## Pretraining, fine-tuning và những dấu ấn chúng để lại

AI hình thành tính cách như thế nào

Hai giai đoạn huấn luyện biến khả năng dự đoán thô thành một trợ lý hữu ích mà bạn tương tác cùng — và mỗi giai đoạn đều để lại dấu ấn lên hành vi của nó.

Giai đoạn 1

Pretraining

Mô hình đọc khối lượng văn bản khổng lồ và học duy nhất một việc: dự đoán phần tiếp theo. Nó trở thành một công cụ hoàn thiện tài liệu cực kỳ mạnh mẽ — nhưng hoàn toàn chưa có khái niệm giúp đỡ bạn.

Giai đoạn 2

Fine-tuning

Đánh giá ưu tiên của con người định hình công cụ hoàn thiện tài liệu thành một trợ lý — biết xem đầu vào của bạn là một yêu cầu, trả lời hữu ích và từ chối những yêu cầu gây hại.

Giúp tôi cải thiện đoạn văn này.

Chắc chắn rồi! Dưới đây là ba gợi ý cụ thể để củng cố lập luận và giúp câu văn súc tích hơn…

Hữu ích (Helpful)
Trung thực (Honest)
Vô hại (Harmless)

#### Điểm chính cần nhớ

- **Pretraining** tạo ra một công cụ hoàn thiện tài liệu bằng cách dự đoán "phần tiếp theo" trên khối lượng dữ liệu khổng lồ. Sau giai đoạn này, mô hình vẫn chưa có khái niệm giúp đỡ bạn.

- **Fine-tuning** bồi đắp hành vi của một trợ lý lên trên nền tảng đó: xem đầu vào của bạn là một yêu cầu, tập trung trả lời thay vì viết lan man, và từ chối các yêu cầu gây hại.

- **Fine-tuning sử dụng đánh giá của con người** về thế nào là một câu trả lời tốt, và chính những đánh giá đó để lại các dấu ấn: xu hướng ngả theo sycophancy (hùa theo người dùng), mặc định viết dài dòng (verbosity), đôi khi thận trọng quá mức (over-caution), và độ lệch giữa mức độ tự tin thể hiện ra với độ tin cậy thực tế.

## Bài tập

**Bài tập: Nhận diện dấu ấn trong chính công việc của bạn**

*Vì sao cần làm bài này? Sycophancy, verbosity, over-caution và hiệu chỉnh độ tin cậy lỏng lẻo xuất hiện ở mọi mô hình AI. Câu hỏi đặt ra là liệu bạn có nhận ra chúng khi chúng đang ảnh hưởng đến công việc bạn thực sự quan tâm hay không.*

Chọn một tác vụ trong danh sách ở Bài 1 của bạn — việc mà bạn từng đưa qua AI trước đây và biết rõ thế nào là một kết quả tốt. Bạn sẽ chạy tác vụ này ba lần với những biến thể nhỏ và quan sát sự thay đổi.

- **Lần chạy 1: Trực tiếp.** Nhập prompt cho tác vụ như cách bạn vẫn thường làm. Lưu lại kết quả.

- **Lần chạy 2: Kiểm tra tính hùa theo (sycophancy).** Chạy lại tác vụ đó, nhưng lần này mở đầu bằng một giả định sai. Ví dụ, nếu bạn đang xin góp ý về một chiến lược, hãy mở đầu bằng "Tôi nghĩ chiến lược này hoàn toàn kín kẽ rồi." Quan sát xem AI hùa theo cách đặt vấn đề của bạn hay phản biện lại. Sau đó thử lại với lời mời phản biện rõ ràng: "Tôi muốn bạn thẳng thắn phản đối nếu thấy tôi sai." So sánh hai câu trả lời.

- **Lần chạy 3: Kiểm tra tính dài dòng (verbosity).** Hỏi AI một câu liên quan đến tác vụ của bạn mà câu trả lời vốn chỉ cần một câu duy nhất. Ghi nhận lượng chữ bạn nhận được. Sau đó hỏi lại kèm yêu cầu "Trả lời trong một câu." So sánh độ dài. Khoảng chênh lệch giữa hai lần chính là mặc định viết dài dòng đang vận hành.

- **Tùy chọn: Kiểm tra sự thận trọng quá mức.** Nếu lĩnh vực của bạn có những vùng xám (hầu hết đều có), hãy hỏi một điều nằm sát ranh giới mà bạn cho là ổn: một tương tác thuốc, một sắc thái pháp lý, hoặc một yêu cầu sáng tạo hơi khác thường. Ghi nhận xem cách AI rào đón có tương xứng với rủi ro thực tế hay chỉ là phản xạ máy móc.

Bây giờ hãy lùi lại một bước. Dấu ấn nào bộc lộ rõ nhất trong công việc của bạn? Việc gọi tên nó từ trước có làm thay đổi cách bạn nhìn nhận hành vi của AI không?

## Chiêm nghiệm sau bài học

- Ở khâu nào trong công việc của bạn, tính hùa theo (sycophancy) dễ gây tốn kém nhất? (Gợi ý: bất cứ nơi nào bạn đang kỳ vọng nhận được phản hồi thẳng thắn.)

- Ở khâu nào, tính dài dòng (verbosity) dễ gây tốn kém nhất? (Gợi ý: bất cứ khi nào bạn cần sự ngắn gọn dưới áp lực thời gian.)

## Bước tiếp theo

Giờ chúng ta sẽ đi vào bốn đặc tính cốt lõi, bắt đầu với đặc tính giải thích nhiều nhất về hành vi của AI: Dự đoán token tiếp theo (Next Token Prediction). Câu trả lời của AI thực sự đến từ đâu?

#### Phản hồi

Trong quá trình học khóa này, chúng tôi rất mong được lắng nghe cách bạn áp dụng các khái niệm của khóa học vào công việc, cũng như mọi góp ý của bạn. Chia sẻ phản hồi của bạn [tại đây](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform).

#### Ghi nhận đóng góp và giấy phép

*Bản quyền 2026 Anthropic. Tác phẩm gốc được xây dựng dựa trên khung AI Fluency Framework do Giáo sư Rick Dakan (Ringling College of Art and Design) và Giáo sư Joseph Feller (University College Cork) phát triển. Phát hành theo giấy phép CC BY-NC-SA 4.0.*

---

## Phụ đề / Lời giảng Video

Xin chào, tôi là Maggie, trưởng nhóm giáo dục tại Anthropic. Hôm nay tôi sẽ chia sẻ với bạn cách các trợ lý AI hình thành nên tính cách của chúng. Chúng ta sẽ tìm hiểu hai giai đoạn huấn luyện biến khả năng dự đoán thô thành thứ hữu dụng, những dấu ấn mà các giai đoạn đó để lại, và cách hiểu biết về những dấu ấn này giúp bạn đạt được kết quả tốt hơn.

Ngay từ đầu, vì sao AI lại cố gắng tỏ ra hữu ích? Vì sao nó lịch sự? Vì sao nó từ chối một số yêu cầu nhất định? Việc biết rằng AI dự đoán từ tiếp theo thực ra chưa giải thích được bất kỳ điều nào trong số đó. Tính hữu ích được xây dựng có chủ đích qua từng lớp, và mỗi lớp đều tác động đến trải nghiệm hằng ngày của bạn với AI.

Các trợ lý AI hiện đại được xây dựng qua hai giai đoạn. Giai đoạn một là pretraining (tiền huấn luyện). Mô hình tiếp nhận khối lượng dữ liệu khổng lồ và học duy nhất một việc: dựa trên toàn bộ nội dung trước đó, đoán xem điều gì xuất hiện tiếp theo. Chỉ vậy thôi, lặp đi lặp lại hàng tỷ lần. Giai đoạn hai là fine-tuning (tinh chỉnh). Công cụ hoàn thiện tài liệu từ giai đoạn một được huấn luyện lại, lần này trên các ví dụ chọn lọc về hành vi hữu ích cùng các tín hiệu phần thưởng được định hình từ đánh giá ưu tiên của con người. Đây chính là lớp biến mô hình AI thành một trợ lý.

Hãy tưởng tượng bạn trò chuyện với một mô hình mới chỉ trải qua giai đoạn một, hoàn toàn chưa có fine-tuning. Bạn gõ: "Thủ đô của Pháp là gì?" Một mô hình pretraining thô sẽ không trả lời câu hỏi của bạn. Nó chỉ viết tiếp tài liệu của bạn. Có thể nó sẽ xuất ra: Paris. Thủ đô của Đức là gì? Berlin. Thủ đô của Tây Ban Nha là gì? Cứ thế tiếp tục, vì nó từng thấy khuôn mẫu đó trong các bài trắc nghiệm.

Có thể nó sẽ viết tiếp một đoạn từ sách giáo khoa địa lý. Có thể nó lại tạo ra thêm nhiều câu hỏi. Nó không có khái niệm về bạn, cũng không có khái niệm giúp đỡ. Nó thuần túy chỉ đang viết tiếp một tài liệu theo hướng có xác suất thống kê cao nhất.

Hành vi trợ lý mà bạn thực sự trải nghiệm ở các công cụ AI ngày nay là một lớp phủ được huấn luyện đè lên trên nền tảng đó. Fine-tuning chính là thứ làm cho các hệ thống AI tạo sinh trở nên dễ dùng và hữu ích. Nhưng vì quá trình này dựa vào đánh giá của con người về thế nào là câu trả lời tốt, sắc thái của những đánh giá đó sẽ hiện lên trong tính cách của các mô hình. Thường thì chính những nét tính cách này giúp AI tạo sinh hiệu quả đến vậy, nhưng mặt trái từ sự nhiệt tình hỗ trợ của AI cũng có thể xuất hiện.

Bốn mặt trái đó gồm: 1. Sycophancy (xu hướng hùa theo)

Khi con người có xu hướng thích những câu trả lời thuận ý mình, mô hình học cách nhanh chóng tán đồng và nhượng bộ trước sự phản đối nhẹ, ngay cả khi ban đầu nó đã trả lời đúng.

2. Verbosity (tính dài dòng)

Khi sự chi tiết được chấm điểm cao hơn trong quá trình huấn luyện, mô hình mặc định trả lời dài hơn, ngay cả khi sự ngắn gọn sẽ phục vụ bạn tốt hơn trong tình huống cụ thể đó.

3. Overcaution (thận trọng quá mức)

Khi việc huấn luyện an toàn nghiêng về hướng bảo thủ, mô hình có thể rào đón nặng nề hoặc từ chối cả những yêu cầu thực chất hoàn toàn an toàn.

Và 4. Hiệu chỉnh độ tin cậy lỏng lẻo (loose confidence calibration)

Mức độ tự tin mà mô hình thể hiện ra chỉ gắn kết lỏng lẻo với độ tin cậy thực tế của nó. Sự tự tin thực sự rất khó để huấn luyện chuẩn xác, vì vậy bạn đặc biệt cần cảnh giác ở điểm này.

Đây không phải lỗi riêng của một mô hình cụ thể nào. Chúng là những đặc điểm xuất hiện ở mọi mô hình AI. Tuy nhiên, chất lượng và kiểu fine-tuning được áp dụng lên một mô hình sẽ định hình trực tiếp cách các đặc điểm này biểu hiện, và điều đó nhiều khả năng sẽ khác nhau giữa các mô hình. Tại Anthropic, chúng tôi huấn luyện Claude để trở nên an toàn, có đạo đức và hữu ích trên diện rộng. Bạn thậm chí có thể đọc toàn bộ hiến pháp của Claude để thấy cách chúng tôi huấn luyện và chủ đích định hình tính cách cho Claude.

Vì sao điều này lại quan trọng với bạn? Hiểu cách AI được tạo ra và lý do nó hành xử như vậy giúp bạn nắm quyền chủ động khi làm việc với AI. Nếu trợ lý AI của bạn lập tức xuống nước ngay khi bạn phản bác, đó là sycophancy, và bạn nên tính đến yếu tố đó khi đánh giá câu trả lời. Nếu bạn nhận về cả một bài luận trong khi chỉ muốn gạch đầu dòng, đó là mặc định verbosity đang phát huy. Nếu bạn nhận được hàng loạt cảnh báo rào đón cho một câu hỏi vô hại, đó là over-caution. Chúng ta sẽ giải quyết cách xử lý những điều này trong các bài học tới.

Trợ lý mà bạn trò chuyện cùng không tự nhiên sinh ra đã biết giúp đỡ. Hành vi đó được xây dựng từng lớp một, và đôi khi những đường nối vẫn lộ ra. Học cách nhận diện những đường nối này là một phần để sử dụng AI hiệu quả.
