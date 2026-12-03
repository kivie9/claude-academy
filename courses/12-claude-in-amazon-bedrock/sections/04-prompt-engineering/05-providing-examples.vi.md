# 4.5 — Cung cấp ví dụ

- **Khóa học:** Claude với Amazon Bedrock · **Chương 4:** Kỹ thuật thiết kế prompt (Prompt engineering)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276747
- **Bản tiếng Anh gốc:** [`05-providing-examples.en.md`](./05-providing-examples.en.md)

---

Cung cấp ví dụ trong prompt là một trong những kỹ thuật thiết kế prompt (prompt engineering) hiệu quả nhất mà bạn sẽ sử dụng. Cách tiếp cận này, thường được gọi là "one-shot" hoặc "multi-shot" prompting, bao gồm việc đưa cho Claude các cặp đầu vào/đầu ra mẫu để định hướng câu trả lời.

## Cách ví dụ hoạt động

Hãy cùng xem một ví dụ về phân tích sắc thái cảm xúc (sentiment analysis). Giả sử bạn muốn Claude phân loại xem một tweet mang tính tích cực hay tiêu cực:

Thách thức ở đây là sự châm biếm. Một tweet như "Yeah, sure, that was the best movie I've seen since 'Plan 9 from Outer Space'" (Ừ, chắc rồi, đó là bộ phim hay nhất tôi từng xem kể từ 'Plan 9 from Outer Space') thoạt nhìn có vẻ tích cực, nhưng thực chất lại mang tính mỉa mai và tiêu cực (Plan 9 from Outer Space nổi tiếng là một bộ phim cực kỳ tệ).

## Thêm ví dụ vào prompt của bạn

Để xử lý tình huống này, bạn có thể thêm các ví dụ minh họa chính xác cách Claude nên phản hồi:

Các thành phần chính bao gồm:

- Phần giới thiệu rõ ràng: "Here is a example input with an ideal response" (Dưới đây là một input mẫu kèm phản hồi lý tưởng)

- Các thẻ XML để tạo cấu trúc: `<sample_input>` và `<ideal_output>`

- Các ví dụ cụ thể minh họa hành vi mong muốn

## Xử lý các trường hợp biên (Corner Cases)

Đối với các tình huống khó như câu nói mỉa mai, bạn có thể cung cấp nhiều ví dụ (multi-shot prompting). Hãy bổ sung ngữ cảnh để làm nổi bật những điểm Claude cần lưu ý:

```
Be especially careful with tweets that contain sarcasm.
For example:
<sample_input>
Oh yeah, I really needed a flight delay tonight! Excellent!
</sample_input>
<ideal_output>
Negative
</ideal_output>
```

## Khi nào nên dùng ví dụ

Ví dụ đặc biệt hữu ích trong các trường hợp:

- Xử lý các trường hợp biên (corner cases) hoặc kịch bản ngoại lệ

- Định nghĩa các định dạng đầu ra phức tạp (như cấu trúc JSON cụ thể)

- Cho Claude thấy chính xác thế nào là một output "tốt"

## Tìm kiếm ví dụ tốt từ quá trình đánh giá (Evaluations)

Khi chạy các bài đánh giá prompt (prompt eval), hãy tìm những output đạt điểm cao nhất trong báo cáo HTML. Đây chính là những ví dụ tuyệt vời để đưa vào prompt của bạn.

Hãy tìm một phản hồi có điểm số cao (lý tưởng nhất là điểm 10, hoặc mức điểm cao nhất bạn có), sau đó sao chép cả phần input lẫn output để làm ví dụ.

## Thêm ngữ cảnh cho ví dụ

Bạn có thể tăng hiệu quả của ví dụ hơn nữa bằng cách giải thích lý do chúng tốt. Ngay sau phần output mẫu, hãy thêm một đoạn giải thích ngắn:

```
<ideal_output>
[Your example output here]
</ideal_output>

This example meal plan is well-structured, provides detailed information on food choices and quantities, and aligns with the athlete's goals and restrictions.
```

Điều này giúp Claude không chỉ hiểu cần phải tạo ra nội dung gì, mà còn hiểu tại sao output đó lại được xem là lý tưởng.

## Các thực hành tốt nhất

- Sử dụng thẻ XML để phân tách cấu trúc các ví dụ một cách rõ ràng

- Diễn đạt tường minh về những gì bạn đang cung cấp cho Claude

- Chọn các ví dụ mang tính đại diện, bao quát những use case quan trọng nhất của bạn

- Đưa vào các trường hợp biên (corner cases) có thể khiến mô hình dễ mắc lỗi

- Giải thích lý do ví dụ đó tốt khi điều này chưa thực sự hiển nhiên

One-shot và multi-shot prompting sẽ nhanh chóng trở thành những công cụ thiết yếu trong bộ kỹ năng prompt engineering của bạn, đặc biệt khi bạn cần output nhất quán, đúng định dạng hoặc muốn xử lý đáng tin cậy các trường hợp biên phức tạp.

---

## Phụ đề / Lời giảng Video

**[00:00]** Tôi thực sự rất hào hứng với kỹ thuật prompt engineering tiếp theo mà chúng ta sắp thảo luận, vì đây có lẽ là một trong những kỹ thuật hiệu quả nhất mà bạn sẽ được biết. Đó là ý tưởng đưa các ví dụ trực tiếp vào bên trong prompt của bạn. Kỹ thuật này thường được gọi là one-shot prompting (dùng một ví dụ) hoặc multi-shot prompting (dùng nhiều ví dụ), tùy thuộc vào việc bạn cung cấp một hay nhiều ví dụ. Cách dễ nhất để hiểu khái niệm này chắc chắn là xem qua một ví dụ cụ thể, vì vậy hãy cùng bắt đầu ngay nhé. Hãy xem prompt ở phía bên phải. Tôi đang yêu cầu Claude phân loại sắc thái cảm xúc (sentiment) của một bài tweet. Nói rõ hơn, khi nhắc đến sắc thái cảm xúc, ý chúng ta là bài tweet này có vẻ vui vẻ, tích cực hay không hài lòng, tiêu cực. Trong trường hợp cụ thể này, tôi đã đưa vào một tweet đầu vào là: "Yeah, sure .

**[00:41]** That was the best movie I've ever seen since Plan 9 from outer space ." (Ừ, chắc rồi, đó là bộ phim hay nhất tôi từng xem kể từ Plan 9 from Outer Space.) Nếu bạn chưa biết, Plan 9 from Outer Space là một bộ phim nổi tiếng dở tệ. Vì vậy, nếu ai đó đăng tweet như thế này, rất có thể họ đang mỉa mai và thực chất họ chẳng hề thích bộ phim vừa xem chút nào. Do đó, chúng ta sẽ muốn phân loại tweet này là tiêu cực, nhưng Claude có thể gặp đôi chút khó khăn khi phân loại câu này. Một cách để giải quyết vấn đề là sử dụng multi-shot prompting. Đây là cách chúng ta khắc phục: lấy prompt ban đầu ở phía bên trái và thêm vào một vài ví dụ, như tôi đã bổ sung ở nửa dưới của prompt ngay tại đây. Để thêm ví dụ, chúng ta sẽ nói thẳng với Claude rằng chúng ta sắp cung cấp một vài input mẫu cùng với một phản hồi lý tưởng nhất có thể.

**[01:27]** Chúng ta hầu như luôn bọc các input và output này bên trong các thẻ XML để giúp prompt có cấu trúc tốt hơn và làm cho Claude hiểu cực kỳ rõ ràng mục đích của phần input và output. Trong ví dụ cụ thể này, tôi đã đưa ra một input mẫu là "great game tonight" (trận đấu tối nay thật tuyệt), rõ ràng mang sắc thái tích cực. Ngay sau đó, tôi đặt phần output lý tưởng chỉ đơn giản là "positive" (tích cực). Điều này mang lại cho Claude một ví dụ cụ thể, khách quan về cách xử lý một dạng input nhất định. Giờ đây, Claude biết rằng nếu sau này bắt gặp lại một input tương tự như vậy, nó nên gắn nhãn là tích cực, vì đó là cách đã được thực hiện trước đó.

**[02:04]** Chúng ta có thể tận dụng multi-shot prompting — tức là cung cấp nhiều ví dụ khác nhau — bất cứ khi nào muốn xử lý các trường hợp biên. Và việc xử lý những tweet mang tính châm biếm như thế này chắc chắn là một trường hợp biên mà chúng ta muốn nhấn mạnh cho Claude. Khi thêm các ví dụ làm nổi bật trường hợp biên, hãy bổ sung thêm ngữ cảnh cho Claude và dặn nó cần đặc biệt lưu ý đến một số kịch bản nhất định. Chẳng hạn, chúng ta có thể nói hãy đặc biệt cẩn thận với các tweet có chứa sự mỉa mai, rồi đưa ngay một ví dụ minh họa cho điều đó. Trong trường hợp này, tôi có một tweet ví dụ hay một input mẫu là: "Oh, yeah, I really needed a flight delayed tonight. Excellent." (Ồ vâng, tối nay tôi thực sự rất cần một chuyến bay bị hoãn đấy. Tuyệt vời.)

**[02:41]** Nếu không hiểu khái niệm châm biếm, câu này trông sẽ giống một tweet có sắc thái tích cực. Nhưng tất nhiên, chúng ta đều có thể nhận ra đây là lời mỉa mai, nên thực chất nó mang nghĩa tiêu cực. Một lần nữa, Claude có thể tham khảo ví dụ này khi đánh giá input gốc mà chúng ta đã cung cấp ở trên. Nhờ đó, Claude sẽ có khả năng nhận diện tốt hơn rằng: ồ đúng rồi, câu này trông cũng có vẻ mỉa mai, nên nhiều khả năng nó cũng mang sắc thái tiêu cực. Kỹ thuật multi-shot prompting như thế này không chỉ dùng để bao quát các trường hợp biên hay giúp Claude hiểu rõ hơn, mà còn giúp Claude nắm bắt được các định dạng output phức tạp hơn. Vì vậy, nếu bạn cần tạo một đối tượng JSON có cấu trúc khá phức tạp, bạn có thể cung cấp một input mẫu cùng một output mẫu để cho Claude thấy trực tiếp cấu trúc JSON phức tạp đó.

**[03:27]** Và giờ đây, nó sẽ hình dung rõ ràng hơn về cấu trúc output chính xác mà mình cần hướng tới. Việc cung cấp ví dụ đặc biệt hiệu quả mỗi khi bạn thực hiện đánh giá prompt (prompt eval) như chúng ta đang làm. Hãy nhớ rằng, bất cứ khi nào bạn chạy đánh giá prompt bằng framework nhỏ của chúng ta trong notebook, nó sẽ tạo ra một file HTML ngay trong cùng thư mục đó. Vì vậy, chúng ta có thể rà soát file này cho đến khi tìm được một điểm 10 hoàn hảo, hoặc ít nhất là một test case có điểm số thật cao. Nếu cuộn xuống, tôi sẽ thấy một điểm 10 ngay tại đây. Có thể trong kết quả của bạn sẽ không có điểm 10 nào. Nếu vậy thì cũng hoàn toàn bình thường thôi, bạn chỉ cần cố gắng tìm bản ghi có điểm số cao nhất. Đây là một ví dụ về trường hợp chúng ta có phần input và output được bộ chấm điểm mô hình (model grader) đánh giá là gần như tốt nhất có thể.

**[04:10]** Vì thế, chúng ta có thể quyết định đưa nội dung này vào làm một ví dụ ngay trong prompt của mình. Hy vọng điều đó sẽ định hướng Claude tạo ra các output giống như thế này thường xuyên hơn. Hãy cùng thử nghiệm nhé. Tôi sẽ sao chép phần input ngay tại đây, quay trở lại prompt của mình, cuộn xuống bên dưới mục hướng dẫn (guidelines) và nói rõ với Claude rằng tôi sắp cung cấp một ví dụ bao gồm một input mẫu và một output lý tưởng. Cụ thể, tôi sẽ viết: đây là một ví dụ kèm theo input mẫu và output lý tưởng. Sau đó, tôi đặt phần input mẫu và output lý tưởng của mình vào bên trong các thẻ XML.

**[04:57]** Và bên trong các thẻ đó, tôi sẽ quay lại báo cáo, sao chép phần output từ ngay đây rồi dán vào như thế này, đồng thời chỉnh lại chút thụt lề cho gọn. Trước khi chạy lại eval, có một điều cuối cùng tôi muốn chỉ cho bạn. Bước cuối này hoàn toàn không bắt buộc, nhưng cá nhân tôi đã đạt được kết quả rất tốt khi áp dụng nó. Việc giúp Claude hiểu chính xác tại sao đây là một output lý tưởng thường mang lại rất nhiều lợi ích. Nếu quay lại xem báo cáo, hãy nhớ rằng chúng ta có cột cuối cùng ở phía bên này, nơi giải thích rõ lý do tại sao bộ chấm điểm lại đánh giá đây là một output lý tưởng. Vì vậy, chúng ta có thể sao chép phần nửa đầu của đoạn nhận xét ở đây — chỗ nêu ra hoặc liệt kê những lý do vì sao đây là một phản hồi tốt.

**[05:36]** Hãy mang đoạn đó quay lại, và ngay bên dưới thẻ đóng ideal output, chúng ta có thể dán phần lập luận đó vào, rồi chỉnh sửa lại câu chữ một chút cho đúng ngữ pháp, chẳng hạn như: "Kế hoạch bữa ăn mẫu này có cấu trúc tốt...". Giờ đây, Claude đã hiểu rõ hơn lý do tại sao đây được xem là một output lý tưởng. Điều này sẽ củng cố mạnh mẽ hơn yêu cầu rằng Claude cần trả về một output có cấu trúc rõ ràng, chứa thông tin chi tiết về lựa chọn thực phẩm cũng như định lượng, và quan trọng nhất là phù hợp với mục tiêu cũng như các hạn chế ăn uống của vận động viên. Được rồi, bây giờ hãy chạy cell đó, sau đó chạy lại eval và xem kết quả thế nào nhé.

**[06:13]** Vậy giờ tôi sẽ chạy lại phần này xem kết quả sẽ tăng hay giảm nhé? Kết quả cuối cùng tăng nhẹ lên mức 7.96. Rồi, hãy cùng tổng kết lại nhé. Xin nhắc lại, kỹ thuật này thường được gọi là one-shot hoặc multi-shot prompting. One-shot là khi bạn cung cấp một ví dụ duy nhất, còn multi-shot là khi bạn cung cấp nhiều ví dụ. Và đây là kỹ thuật bạn sẽ rất hay dùng mỗi khi muốn đảm bảo Claude xử lý được các trường hợp biên (corner case), hoặc đặc biệt là khi muốn Claude tuân thủ chính xác một định dạng đầu ra phức tạp nào đó.
