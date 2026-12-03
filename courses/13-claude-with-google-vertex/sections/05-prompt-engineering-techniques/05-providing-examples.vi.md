# 5.5 — Cung cấp ví dụ

- **Khóa học:** Claude trên Google Cloud · **Chương 5:** Kỹ thuật thiết kế prompt (Prompt engineering)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289177
- **Bản tiếng Anh gốc:** [`05-providing-examples.en.md`](./05-providing-examples.en.md)

---

Cung cấp ví dụ trong prompt là một trong những kỹ thuật thiết kế prompt (prompt engineering) hiệu quả nhất mà bạn sẽ sử dụng. Cách tiếp cận này, thường được gọi là "one-shot" hoặc "multi-shot" prompting, bao gồm việc đưa cho Claude các cặp đầu vào/đầu ra mẫu để định hướng câu trả lời.

## Cách ví dụ hoạt động

Hãy cùng xem một ví dụ về phân tích sắc thái cảm xúc (sentiment analysis). Giả sử bạn muốn Claude phân loại xem một tweet mang tính tích cực hay tiêu cực:

Thách thức ở đây là sự châm biếm. Một tweet như "Yeah, sure, that was the best movie I've seen since 'Plan 9 from Outer Space'" thoạt nhìn có vẻ tích cực, nhưng thực chất lại mang ý mỉa mai và tiêu cực (Plan 9 nổi tiếng là một bộ phim cực kỳ tệ).

## Thêm ví dụ vào prompt của bạn

Để xử lý vấn đề này, bạn có thể thêm các ví dụ để chỉ cho Claude cách phản hồi chính xác:

Các thành phần chính bao gồm:

- Phần giới thiệu rõ ràng: "Here is a example input with an ideal response" (Dưới đây là một input mẫu kèm phản hồi lý tưởng)

- Các thẻ XML để tạo cấu trúc: `<sample_input>` và `<ideal_output>`

- Các ví dụ cụ thể minh họa hành vi mong muốn

## Xử lý các trường hợp biên (Corner Cases)

Multi-shot prompting (đưa nhiều ví dụ trong prompt) phát huy hiệu quả rõ rệt khi xử lý các trường hợp ngoại lệ (edge case). Với bài toán câu nói châm biếm, bạn có thể thêm:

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

Điều này cung cấp cho Claude một mẫu nhận diện rõ ràng để phát hiện nội dung châm biếm vốn rất dễ bị phân loại nhầm.

## Định dạng đầu ra phức tạp

Các ví dụ đặc biệt hữu ích khi bạn cần Claude tạo ra đầu ra có cấu trúc như đối tượng JSON hoặc báo cáo chi tiết. Thay vì chỉ mô tả định dạng, bạn minh họa chính xác một đầu ra tốt trông như thế nào.

## Tìm kiếm ví dụ tốt từ quá trình đánh giá (Evaluations)

Khi chạy các bài đánh giá prompt (prompt evaluation), hãy tìm những đầu ra đạt điểm cao nhất trong báo cáo HTML:

Hãy tìm các ví dụ đạt điểm 10 (hoặc mức điểm cao nhất bạn có) và dùng chính những cặp input/output đó làm ví dụ trong prompt. Cách này giúp Claude hiểu thế nào là kết quả "hoàn hảo" cho tác vụ cụ thể của bạn.

## Thêm ngữ cảnh cho ví dụ

Để đạt kết quả tốt hơn nữa, hãy giải thích lý do vì sao một ví dụ là lý tưởng. Sau khi đưa ra đầu ra mẫu, hãy thêm một đoạn giải thích ngắn gọn:

```
</ideal_output>
This meal plan is well-structured, provides detailed information on food choices and quantities, and aligns with the athlete's goals and restrictions.
```

Điều này giúp củng cố những tiêu chí cụ thể làm nên giá trị của đầu ra.

## Các thực hành tốt nhất

- Sử dụng thẻ XML để phân tách cấu trúc các ví dụ một cách rõ ràng

- Bắt đầu đơn giản với one-shot prompting (đưa một ví dụ), sau đó bổ sung thêm ví dụ khi cần

- Tập trung vào các edge case (trường hợp biên) mà Claude có thể gặp khó khăn

- Bổ sung giải thích về lý do vì sao các ví dụ đó là tốt bất cứ khi nào có thể

- Kiểm thử lặp đi lặp lại — bổ sung ví dụ dựa trên kết quả eval

Ví dụ đặc biệt hiệu quả vì chúng trực tiếp minh họa thay vì chỉ mô tả bằng lời. Thay vì cố gắng diễn giải từng sắc thái mong muốn, bạn trình bày trực tiếp kết quả mẫu. Điều này giúp prompt của bạn đáng tin cậy hơn và giúp Claude nắm bắt các yêu cầu phức tạp vốn khó giải thích chỉ bằng câu chữ.

---

## Phụ đề / Lời giảng Video

**[00:00]** Tôi thực sự hào hứng với kỹ thuật prompt engineering tiếp theo mà chúng ta sắp thảo luận, vì đây có lẽ là một trong những kỹ thuật hiệu quả nhất bạn từng gặp. Ý tưởng của nó là cung cấp các ví dụ ngay bên trong prompt. Kỹ thuật này thường được gọi là one-shot prompting hoặc multi-shot prompting, tùy thuộc vào việc bạn cung cấp chỉ một ví dụ hay nhiều ví dụ. Cách dễ nhất để hiểu khái niệm này chắc chắn là xem qua một ví dụ cụ thể, nên hãy bắt đầu ngay nhé. Hãy xem prompt ở phía bên phải. Tôi đang yêu cầu Claude phân loại sắc thái cảm xúc (sentiment) của một tweet. Nói rõ hơn, khi nhắc đến sentiment, ý chúng ta là liệu nội dung này có vẻ vui vẻ, tích cực hay không vui, tiêu cực. Trong trường hợp cụ thể này, tôi đã đưa vào một tweet đầu vào là: "Yeah, sure, that was the best movie I've ever seen since Plan 9 from Outer Space".

**[00:45]** Nếu bạn chưa biết thì Plan 9 from Outer Space là một bộ phim nổi tiếng dở tệ. Vì vậy, nếu ai đó đăng một tweet như thế này, rất có thể họ đang nói mỉa mai và thực sự chẳng thích bộ phim vừa xem chút nào. Do đó, chúng ta sẽ muốn phân loại tweet này là tiêu cực. Nhưng Claude có thể sẽ gặp chút khó khăn khi phân loại trường hợp này. Một cách để giải quyết vấn đề là sử dụng multi-shot prompting. Đây là cách chúng ta sẽ khắc phục: lấy prompt ban đầu ở phía bên trái và thêm vào một số ví dụ, như phần tôi đã bổ sung ở nửa dưới của prompt ngay tại đây. Để thêm ví dụ, chúng ta sẽ nói thẳng với Claude rằng mình sắp cung cấp một input mẫu kèm theo một phản hồi lý tưởng, hoàn hảo. Chúng ta gần như luôn bọc các input và output này trong các thẻ XML để cấu trúc prompt gọn gàng hơn và giúp Claude thấy thật rõ mục đích của input và output là gì. Trong ví dụ cụ thể này, tôi đã đưa ra một input mẫu là "great game tonight", nội dung này rõ ràng mang tính tích cực.

**[01:44]** Ngay sau đó, tôi sẽ đặt một output lý tưởng đơn giản chỉ là "positive". Điều này mang lại cho Claude một ví dụ cụ thể, khách quan về cách xử lý một dạng input nhất định. Giờ đây Claude hiểu rằng nếu sau này gặp lại kiểu input tương tự, nó nên gắn nhãn là "positive" vì đó là cách đã được làm trước đây. Chúng ta có thể tận dụng multi-shot prompting — tức là cung cấp nhiều ví dụ khác nhau — bất cứ khi nào muốn xử lý các trường hợp ngoại lệ (corner case). Và việc xử lý những tweet châm biếm như thế này chắc chắn là một corner case mà chúng ta muốn nhấn mạnh cho Claude. Khi thêm các ví dụ làm nổi bật corner case, hãy cung cấp thêm ngữ cảnh và dặn Claude cần đặc biệt lưu ý một số tình huống nhất định. Ví dụ, chúng ta có thể viết: hãy đặc biệt cẩn thận với các tweet chứa yếu tố châm biếm, rồi đưa ngay một ví dụ minh họa cho điều đó. Vậy trong trường hợp này, tôi có một tweet ví dụ hay input mẫu là: "Oh yeah, I really need a flight delayed tonight, excellent."

**[02:41]** Nếu không hiểu khái niệm châm biếm, câu này nghe qua sẽ giống một tweet mang sắc thái tích cực. Nhưng tất nhiên, chúng ta có thể nhận ra đây là lời châm biếm và thực chất mang nghĩa tiêu cực. Một lần nữa, Claude có thể tham khảo ví dụ này khi đánh giá đầu vào gốc của chúng ta ở phía trên, và Claude sẽ có cơ hội nhận diện tốt hơn rằng: à đúng rồi, câu này trông cũng giống châm biếm đấy, khả năng cao cũng mang tính tiêu cực. Không chỉ dùng để bao quát các trường hợp biên hay làm rõ hơn cho Claude, multi-shot prompting như thế này còn giúp Claude hiểu được các định dạng đầu ra phức tạp hơn. Vì vậy, nếu bạn cần tạo ra một đối tượng JSON có cấu trúc khá phức tạp, bạn có thể cung cấp một đầu vào mẫu kèm một đầu ra ví dụ để cho Claude thấy trực tiếp cấu trúc JSON phức tạp đó.

**[03:27]** và giờ đây Claude sẽ hình dung rõ hơn về cấu trúc output chính xác mà mình cần hướng tới. Việc cung cấp ví dụ đặc biệt hiệu quả bất cứ khi nào bạn thực hiện prompt eval như chúng ta đang làm hiện tại. Hãy nhớ rằng mỗi lần bạn chạy một prompt eval bằng framework nhỏ của chúng ta trong notebook, nó sẽ tạo ra một file HTML trong cùng thư mục. Nhờ đó, chúng ta có thể tìm kiếm trong file này cho đến khi thấy một kết quả đạt điểm 10 tuyệt đối, hoặc ít nhất là một test case có điểm số khá cao. Nếu cuộn xuống, tôi sẽ thấy một kết quả điểm 10 ngay đây. Tất nhiên, có thể trong đầu ra của bạn không có điểm 10 nào. Nếu không có cũng hoàn toàn bình thường, bạn chỉ cần tìm bản ghi có điểm số cao nhất. Đây chính là một ví dụ về cặp input và output được model chấm điểm đánh giá là gần như tốt nhất có thể rồi. Vì vậy, chúng ta có thể quyết định đưa cặp này làm ví dụ vào trong prompt. Hy vọng điều đó sẽ định hướng Claude tạo ra các output có chất lượng tương tự thường xuyên hơn.

**[04:19]** Hãy thử làm điều này nhé. Tôi sẽ sao chép phần input ngay tại đây, quay trở lại prompt của mình và cuộn xuống bên dưới phần hướng dẫn. Tiếp theo, tôi sẽ nói rõ với Claude rằng tôi sắp cung cấp cho nó một ví dụ gồm input mẫu và output lý tưởng. Vì vậy tôi sẽ viết đại ý là: đây là một ví dụ với input mẫu và output lý tưởng. Sau đó, tôi đặt input mẫu vào bên trong các thẻ XML, cùng với thẻ output lý tưởng. Và bên trong các thẻ đó, tôi quay lại sao chép và dán phần output từ đây sang. Tôi dán vào như thế này rồi chỉnh lại một chút thụt đầu dòng. Trước khi chạy lại eval, còn một điều cuối cùng tôi muốn chỉ cho bạn.

**[05:10]** Bước cuối cùng này hoàn toàn là tùy chọn, nhưng cá nhân tôi thấy nó mang lại hiệu quả rất cao. Việc giúp Claude hiểu chính xác vì sao đây là một output lý tưởng thường mang lại rất nhiều lợi ích. Nếu quay lại phần báo cáo, bạn nhớ là chúng ta có cột cuối cùng ở đây giải thích cụ thể lý do bộ chấm điểm đánh giá đây là một output lý tưởng. Vì vậy, chúng ta có thể sao chép nửa đầu của đoạn nhận xét liệt kê lý do vì sao đây là một phản hồi tốt. Mang đoạn đó quay lại, rồi dán phần lập luận này ngay bên dưới thẻ đóng ideal output. Sau đó có thể chỉnh lại câu chữ một chút cho mượt, chẳng hạn như: thực đơn mẫu này có cấu trúc rõ ràng, v.v. Nhờ vậy, Claude sẽ hiểu rõ hơn tại sao kết quả này được xem là lý tưởng. Điều đó cũng giúp củng cố yêu cầu rằng Claude cần trả về một output có cấu trúc chặt chẽ, chứa thông tin chi tiết về lựa chọn thực phẩm và định lượng, và quan trọng nhất là phù hợp với mục tiêu cũng như các hạn chế của vận động viên. Được rồi, giờ hãy chạy cell đó rồi chạy lại eval xem kết quả ra sao nhé.

**[06:13]** tôi sẽ chạy lại phần này, xem điểm số sẽ tăng hay giảm nhé. Cuối cùng chúng ta tăng nhẹ lên mức 7.96. Nào, hãy cùng tổng kết lại nhé. Nhắc lại một chút, kỹ thuật này thường được gọi là one-shot hoặc multi-shot prompting. One-shot là khi bạn cung cấp một ví dụ duy nhất, còn multi-shot là khi bạn cung cấp nhiều ví dụ. Và đây là kỹ thuật mà bạn sẽ sử dụng rất thường xuyên bất cứ khi nào muốn đảm bảo Claude xử lý được các trường hợp biên (corner cases), hoặc đặc biệt là khi bạn muốn chắc chắn Claude tuân thủ một định dạng đầu ra phức tạp nào đó.
