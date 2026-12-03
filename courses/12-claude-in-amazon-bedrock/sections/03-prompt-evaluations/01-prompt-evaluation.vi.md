# 3.1 — Đánh giá prompt

- **Khóa học:** Claude với Amazon Bedrock · **Chương 3:** Đánh giá prompt
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276731
- **Bản tiếng Anh gốc:** [`01-prompt-evaluation.en.md`](./01-prompt-evaluation.en.md)

---

Khi làm việc với Claude, viết được một prompt tốt mới chỉ là bước khởi đầu. Để xây dựng các ứng dụng AI đáng tin cậy, bạn cần nắm vững hai khái niệm cốt lõi: prompt engineering (kỹ thuật thiết kế prompt) và prompt evaluation (đánh giá prompt). Prompt engineering cung cấp cho bạn các kỹ thuật để tạo ra những prompt chất lượng hơn, còn prompt evaluation giúp bạn đo lường xem các prompt đó hoạt động hiệu quả đến đâu trên thực tế.

## Prompt Engineering và Prompt Evaluation

Prompt engineering là bộ công cụ giúp bạn viết và cải thiện prompt. Đây là tập hợp các phương pháp tối ưu giúp Claude hiểu chính xác yêu cầu của bạn cũng như cách bạn muốn mô hình phản hồi. Hãy hình dung đây là kỹ năng chế tác prompt — bao gồm các kỹ thuật như multishot prompting, cấu trúc hóa bằng thẻ XML, cùng nhiều phương pháp khác mà chúng ta sẽ tìm hiểu.

Ngược lại, prompt evaluation tập trung vào việc đo lường. Đây là quá trình kiểm thử tự động nhằm cung cấp các chỉ số khách quan về mức độ hiệu quả thực sự của prompt. Thay vì phải đoán xem prompt có hoạt động tốt hay không, việc đánh giá giúp bạn:

- Kiểm thử đối chiếu với các câu trả lời kỳ vọng

- So sánh các phiên bản khác nhau của cùng một prompt

- Rà soát các kết quả đầu ra để phát hiện lỗi

## Ba hướng đi sau khi viết prompt

Sau khi đã phác thảo xong một prompt, bạn thường đứng trước ba lựa chọn cho bước tiếp theo:

Lựa chọn 1: Kiểm thử prompt một lần rồi kết luận là đã đủ tốt. Cách làm này tiềm ẩn rủi ro rất lớn khiến hệ thống gặp sự cố trên môi trường production khi người dùng đưa vào các dữ liệu đầu vào ngoài dự kiến.

Lựa chọn 2: Kiểm thử prompt vài lần và tinh chỉnh để xử lý một hai trường hợp biên. Dù khá hơn lựa chọn 1, cách tiếp cận này vẫn khiến hệ thống dễ bị tổn thương vì người dùng thường dẫn đến những đầu ra rất bất ngờ mà bạn chưa từng tính đến.

Lựa chọn 3: Chạy prompt qua một pipeline đánh giá để chấm điểm, sau đó cải tiến lặp lại dựa trên dữ liệu khách quan. Cách này đòi hỏi nhiều công sức và chi phí ban đầu hơn, nhưng mang lại cho bạn sự tự tin cao hơn nhiều về độ tin cậy của prompt.

## Vì sao hầu hết kỹ sư đều rơi vào bẫy kiểm thử

Lựa chọn 1 và 2 là những cái bẫy mà mọi kỹ sư đều dễ mắc phải, kể cả bản thân tôi. Việc viết prompt cho một ứng dụng nghiêm túc nhưng lại kiểm thử chưa đủ kỹ lưỡng là điều rất thường gặp. Chúng ta thường có xu hướng kiểm thử bằng những dữ liệu đầu vào hiển nhiên đối với mình, nhưng người dùng thực tế sẽ tương tác với prompt theo những cách mà bạn không bao giờ lường trước được.

Giải pháp là áp dụng lựa chọn 3: đánh giá một cách có hệ thống. Khi chạy prompt qua các pipeline đánh giá bài bản, bạn sẽ nhận được điểm số khách quan cho thấy prompt hoạt động tốt ra sao trên nhiều kịch bản khác nhau. Cách tiếp cận dựa trên dữ liệu này giúp bạn tự tin tinh chỉnh lặp lại và phát hiện sớm vấn đề trước khi đưa lên production.

Hiểu về đánh giá trước sẽ tạo nền tảng giúp bạn đo lường mức độ cải thiện khi áp dụng các kỹ thuật prompt engineering. Một khi đã có thể đo lường đáng tin cậy hiệu quả của prompt, bạn có thể thử nghiệm nhiều phương pháp khác nhau và biết chắc chắn cách nào hoạt động tốt hơn.

---

## Phụ đề / Lời giảng Video

**[00:00]** Sau khi đã nắm được cách truy cập Claude, chúng ta sẽ chuyển trọng tâm một chút sang hai chủ đề mới: prompt engineering (kỹ thuật thiết kế prompt) và prompt evaluation (đánh giá prompt). Cả hai chủ đề này đều nhằm đảm bảo chúng ta viết được những prompt giúp nhận về kết quả đầu ra tốt nhất có thể từ Claude. Prompt engineering là một loạt các kỹ thuật mà bạn sẽ sử dụng bất cứ khi nào muốn viết hoặc chỉnh sửa một prompt. Những kỹ thuật này giúp Claude hiểu rõ yêu cầu của bạn cũng như cách bạn muốn mô hình phản hồi. Ngược lại, prompt evaluation là quá trình thực hiện kiểm thử tự động cho prompt, với mục tiêu thu về các chỉ số khách quan cho biết prompt đó có thực sự hiệu quả hay không.

**[00:37]** Trong phần này, chúng ta sẽ tập trung chủ yếu vào prompt evaluation. Sau khi hiểu cách đo lường hiệu quả của một prompt, chúng ta sẽ tiếp tục tìm hiểu một số kỹ thuật prompt engineering. Nào, hãy bắt đầu thôi. Điều đầu tiên tôi muốn làm là giúp bạn hiểu prompt evaluation nằm ở đâu trong quy trình viết prompt nói chung. Sau khi viết xong một prompt ban đầu, nhìn chung bạn sẽ có ba hướng đi khác nhau phía trước, ba cách tiếp cận mà bạn có thể lựa chọn. Với lựa chọn số một, bạn có thể lấy prompt vừa soạn, kiểm thử qua một hai lần rồi quyết định rằng nó đã đủ tốt để đưa vào môi trường production. Với lựa chọn số hai, bạn có thể kiểm thử prompt vài lần với các dữ liệu đầu vào tự tạo và chỉnh sửa đôi chút để xử lý một vài trường hợp biên mà bạn nhận thấy.

**[01:14]** Ngay lúc này, tôi muốn bạn hiểu rằng lựa chọn số một và số hai thực chất là những cái bẫy mà mọi kỹ sư đều hay mắc phải, kể cả bản thân tôi. Chuyện này xảy ra với tất cả mọi người. Chúng ta thường bắt đầu viết những prompt sẽ được dùng trong các ứng dụng nghiêm túc, nhưng lại không kiểm thử đủ nhiều để chắc chắn rằng chúng hoạt động đúng như kỳ vọng. Vì vậy, bất cứ khi nào viết prompt, tôi đặc biệt khuyên bạn nên chọn phương án số ba. Hãy chạy prompt qua một pipeline đánh giá để thu được điểm số khách quan phản ánh mức độ hiệu quả của prompt. Sau đó, bạn có thể tinh chỉnh lặp lại prompt một chút để đảm bảo nó đạt hiệu suất tốt nhất có thể.
