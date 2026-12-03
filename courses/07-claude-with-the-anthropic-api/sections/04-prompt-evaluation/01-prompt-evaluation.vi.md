# 4.1 — Đánh giá prompt

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 4:** Đánh giá prompt
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287731
- **Bản tiếng Anh gốc:** [`01-prompt-evaluation.en.md`](./01-prompt-evaluation.en.md)

---

00:00 01:48

Khi làm việc với Claude, viết được một prompt tốt mới chỉ là bước khởi đầu. Để xây dựng các ứng dụng AI đáng tin cậy, bạn cần nắm vững hai khái niệm cốt lõi: prompt engineering (kỹ thuật thiết kế prompt) và prompt evaluation (đánh giá prompt). Prompt engineering cung cấp cho bạn các kỹ thuật để viết prompt tốt hơn, trong khi prompt evaluation giúp bạn đo lường mức độ hiệu quả thực tế của những prompt đó.

## Prompt Engineering và Prompt Evaluation

Prompt engineering là bộ công cụ giúp bạn xây dựng các prompt hiệu quả, bao gồm các kỹ thuật như:

- Multishot prompting (cung cấp nhiều ví dụ mẫu trong prompt)

- Cấu trúc prompt bằng các thẻ XML

- Nhiều phương pháp tối ưu (best practices) khác

Những kỹ thuật này giúp Claude hiểu chính xác điều bạn đang yêu cầu và cách bạn muốn mô hình phản hồi.

Prompt evaluation lại tiếp cận theo một hướng khác. Thay vì tập trung vào cách viết prompt, phương pháp này hướng tới việc đo lường mức độ hiệu quả của prompt thông qua kiểm thử tự động. Bạn có thể:

- Kiểm thử đối chiếu với các câu trả lời kỳ vọng

- So sánh các phiên bản khác nhau của cùng một prompt

- Rà soát các kết quả đầu ra để phát hiện lỗi

## Ba hướng đi sau khi viết xong một prompt

Sau khi đã phác thảo xong một prompt, bạn thường đứng trước ba lựa chọn cho bước tiếp theo:

**Lựa chọn 1:** Kiểm thử prompt một lần rồi kết luận là đã đủ tốt. Cách này tiềm ẩn rủi ro lớn khiến hệ thống gặp sự cố trong môi trường production khi người dùng đưa vào những dữ liệu đầu vào ngoài dự kiến.

**Lựa chọn 2:** Kiểm thử prompt vài lần và tinh chỉnh nhẹ để xử lý một hai trường hợp biên (corner case). Dù tốt hơn lựa chọn 1, người dùng thực tế thường sẽ dẫn tới những đầu ra rất bất ngờ mà bạn chưa từng tính đến.

**Lựa chọn 3:** Đưa prompt chạy qua một evaluation pipeline (quy trình đánh giá) để chấm điểm, sau đó cải tiến dần prompt dựa trên các chỉ số khách quan. Cách tiếp cận này đòi hỏi nhiều công sức và chi phí hơn, nhưng mang lại cho bạn sự tự tin cao hơn hẳn về độ tin cậy của prompt.

## Vì sao hầu hết kỹ sư đều rơi vào bẫy kiểm thử

Lựa chọn 1 và 2 là những cái bẫy phổ biến mà mọi kỹ sư đều dễ mắc phải, kể cả tôi. Rất tự nhiên khi chúng ta viết một prompt cho ứng dụng quan trọng nhưng lại không kiểm thử nó đủ kỹ. Chúng ta thường đánh giá thấp số lượng trường hợp biên (edge case) mà người dùng thực tế sẽ gặp phải.

Thực tế là khi bạn triển khai một prompt lên môi trường production, người dùng sẽ tương tác với nó theo những cách mà bạn không bao giờ lường trước được. Một prompt tưởng chừng rất ổn trong quá trình kiểm thử hạn chế của bạn có thể nhanh chóng sụp đổ khi đối mặt với sự đa dạng của dữ liệu thực tế.

## Cách tiếp cận ưu tiên đánh giá (Evaluation-First)

Lựa chọn 3 đại diện cho một cách tiếp cận có hệ thống hơn trong việc phát triển prompt. Khi chạy prompt qua một evaluation pipeline, bạn sẽ thu được các chỉ số khách quan về hiệu suất của nó trên một tập các ca kiểm thử (test case) rộng hơn. Phương pháp dựa trên dữ liệu này giúp bạn:

- Phát hiện các điểm yếu trước khi chúng trở thành sự cố trên môi trường production

- So sánh các phiên bản prompt khác nhau một cách khách quan

- Tự tin cải tiến dần dựa trên những mức độ tiến bộ đo lường được

- Xây dựng các ứng dụng AI đáng tin cậy hơn

Dù cách tiếp cận này đòi hỏi đầu tư nhiều hơn ngay từ đầu về thời gian và hạ tầng kiểm thử, nó sẽ mang lại thành quả xứng đáng về độ tin cậy và tính ổn định cho ứng dụng cuối cùng của bạn. Mục tiêu là phát hiện vấn đề ngay trong giai đoạn phát triển, thay vì để người dùng của bạn phải gặp phải chúng sau này.

---

## Phụ đề / Lời giảng Video

**[00:00]** Giờ đây khi đã hiểu cách truy cập và sử dụng Claude, chúng ta sẽ chuyển hướng một chút sang tìm hiểu hai chủ đề mới: prompt engineering và prompt evaluation. Cả hai chủ đề này đều xoay quanh việc đảm bảo chúng ta viết được những prompt mang lại kết quả đầu ra tốt nhất có thể từ Claude. Prompt engineering là một tập hợp các kỹ thuật bạn sẽ sử dụng mỗi khi muốn viết mới hoặc chỉnh sửa một prompt. Những kỹ thuật này sẽ hỗ trợ Claude hiểu rõ điều chúng ta đang yêu cầu và cách chúng ta muốn nó phản hồi. Ngược lại, prompt evaluation là quá trình thực hiện kiểm thử tự động một prompt với mục tiêu thu được những chỉ số khách quan cho biết prompt đó có hiệu quả hay không. Trong phần này, chúng ta sẽ tập trung chủ yếu vào prompt evaluation.

**[00:40]** Sau khi hiểu cách đo lường mức độ hiệu quả của một prompt, chúng ta sẽ tiếp tục tìm hiểu một số kỹ thuật prompt engineering. Nào, hãy bắt đầu thôi. Điều đầu tiên tôi muốn làm là giúp bạn hiểu vị trí của prompt evaluation trong quy trình viết prompt nói chung. Mỗi khi bạn mới viết một prompt, thường sẽ có ba hướng đi khác nhau trước mắt bạn — ba cách khác nhau để bạn tiếp tục từ đó. Với lựa chọn số một, bạn có thể lấy prompt mình vừa soạn, thử kiểm tra một hoặc hai lần rồi quyết định rằng nó đã đủ tốt để dùng trong môi trường production. Với lựa chọn số hai, bạn có thể thử nghiệm prompt vài lần với các dữ liệu đầu vào tự tạo của riêng mình, rồi tinh chỉnh một chút để xử lý một hai trường hợp biên mà bạn tình cờ nhận thấy. Ngay lúc này, tôi muốn bạn hiểu rằng lựa chọn số một và số hai thực chất là những cái bẫy mà tất cả các kỹ sư đều hay mắc phải, bao gồm cả bản thân tôi. Chuyện này xảy ra với bất kỳ ai. Tất cả chúng ta đều bắt đầu viết ra những prompt rồi sẽ được dùng trong các ứng dụng nghiêm túc, nhưng lại không thực sự kiểm thử chúng đủ kỹ để chắc chắn rằng chúng đang hoạt động đúng như kỳ vọng.

**[01:32]** Vì vậy, bất cứ khi nào bạn viết một prompt, tôi thực sự khuyên bạn nên chọn phương án số ba. Hãy chạy prompt của bạn qua một evaluation pipeline để lấy được điểm số khách quan, giúp bạn biết prompt đang hoạt động tốt đến đâu. Sau đó, bạn có thể tinh chỉnh và cải tiến dần prompt của mình để đảm bảo nó đạt hiệu suất tốt nhất có thể.
