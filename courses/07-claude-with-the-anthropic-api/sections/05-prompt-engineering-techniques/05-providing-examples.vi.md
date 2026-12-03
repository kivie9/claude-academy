# 5.5 — Cung cấp ví dụ

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 5:** Các kỹ thuật prompt engineering
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287746
- **Bản tiếng Anh gốc:** [`05-providing-examples.en.md`](./05-providing-examples.en.md)

---

00:01

06:44

Cung cấp ví dụ trong prompt là một trong những kỹ thuật thiết kế prompt (prompt engineering) hiệu quả nhất mà bạn sẽ sử dụng. Cách tiếp cận này, thường được gọi là "one-shot" hoặc "multi-shot" prompting, bao gồm việc đưa cho Claude các cặp đầu vào/đầu ra mẫu để định hướng câu trả lời.

## Cách ví dụ hoạt động

Hãy cùng xem một ví dụ về phân tích sắc thái cảm xúc (sentiment analysis). Giả sử bạn muốn Claude phân loại xem một tweet mang tính tích cực hay tiêu cực:

Thách thức ở đây nằm ở sự châm biếm. Một tweet như "Yeah, sure, that was the best movie I've seen since 'Plan 9 from Outer Space'" (Ờ, chắc chắn rồi, đó là bộ phim hay nhất tôi từng xem kể từ 'Plan 9 from Outer Space') thoạt nhìn có vẻ tích cực, nhưng thực chất lại mang tính châm biếm và tiêu cực (Plan 9 nổi tiếng là một trong những bộ phim tệ nhất từng được sản xuất).

## Thêm ví dụ để xử lý các trường hợp biên

Để giải quyết vấn đề này, bạn có thể thêm các ví dụ hướng dẫn Claude cách xử lý những trường hợp hóc búa:

Prompt sau khi cải thiện bao gồm:

- Một ví dụ tích cực rõ ràng: "Great game tonight!" (Trận đấu tối nay tuyệt quá!) → "Positive"

- Một ví dụ mang tính châm biếm: "Oh yeah, I really needed a flight delay tonight! Excellent!" (Ồ vâng, tối nay tôi đang rất cần bị hoãn chuyến bay đây! Tuyệt vời!) → "Negative"

- Ngữ cảnh giải thích lý do cần xử lý cẩn thận các câu mang tính châm biếm

Hãy chú ý cách các ví dụ được bọc trong các thẻ XML như `<sample_input>` và `<ideal_output>`. Cấu trúc này giúp Claude nhận biết cực kỳ rõ ràng ý nghĩa của từng phần.

## Khi nào nên dùng ví dụ

Ví dụ đặc biệt hữu ích trong các trường hợp:

- Xử lý các trường hợp biên (corner cases) hoặc kịch bản ngoại lệ

- Định nghĩa các định dạng đầu ra phức tạp (như cấu trúc JSON cụ thể)

- Minh họa chính xác văn phong hoặc giọng điệu mà bạn mong muốn

- Hướng dẫn cách xử lý các đầu vào mơ hồ, thiếu rõ ràng

## One-Shot so với Multi-Shot

One-Shot: Cung cấp một ví dụ duy nhất để thiết lập khuôn mẫu

Multi-Shot: Cung cấp nhiều ví dụ để bao quát các kịch bản khác nhau

Hãy dùng multi-shot khi bạn cần xử lý nhiều trường hợp biên hoặc muốn minh họa nhiều dạng phản hồi hợp lệ khác nhau.

## Tìm kiếm ví dụ tốt từ quá trình đánh giá (Evaluations)

Khi chạy eval cho prompt, hãy tìm những đầu ra đạt điểm cao nhất để làm ví dụ:

Hãy tìm các phản hồi đạt điểm 10 (hoặc điểm số cao nhất hiện có) và sử dụng các cặp đầu vào/đầu ra đó làm ví dụ trong prompt. Điều này giúp Claude hiểu rõ một đầu ra "hoàn hảo" trông như thế nào đối với trường hợp sử dụng cụ thể của bạn.

## Thêm ngữ cảnh cho ví dụ

Đừng chỉ đưa ra cặp đầu vào/đầu ra — hãy giải thích thêm vì sao đầu ra đó lại tốt:

```
<ideal_output>
[Your example output here]
</ideal_output>

This example is well-structured, provides detailed information
on food choices and quantities, and aligns with the athlete's
goals and restrictions.
```

Ngữ cảnh bổ sung này giúp Claude hiểu được lập luận đằng sau những phản hồi tốt, chứ không chỉ nắm bắt phần định dạng.

## Các phương pháp hay nhất (Best Practices)

- Luôn sử dụng thẻ XML để cấu trúc các ví dụ một cách rõ ràng

- Nêu rõ bạn đang minh họa điều gì: "Here is an example input with an ideal response" (Đây là một đầu vào mẫu kèm theo phản hồi lý tưởng)

- Đưa vào các ví dụ giải quyết những trường hợp lỗi phổ biến nhất của bạn

- Giải thích lý do vì sao các đầu ra mẫu đó được xem là lý tưởng

- Giữ các ví dụ bám sát vào tác vụ cụ thể của bạn

Ví dụ đặc biệt hiệu quả vì chúng "làm mẫu" thay vì chỉ "nói suông". Thay vì cố gắng diễn tả chính xác điều bạn muốn bằng lời, bạn trình bày trực tiếp điều đó. Cách này giúp prompt trở nên đáng tin cậy hơn nhiều và hỗ trợ Claude nắm bắt các yêu cầu tinh tế vốn khó truyền đạt nếu chỉ dùng chỉ dẫn thông thường.

---

## Phụ đề / Lời giảng Video

**[00:00]** Tôi thực sự rất hào hứng với kỹ thuật prompt engineering tiếp theo mà chúng ta sắp thảo luận, bởi vì đây có lẽ là một trong những kỹ thuật hiệu quả nhất mà bạn sẽ bắt gặp. Đó là ý tưởng cung cấp các ví dụ ngay bên trong prompt của bạn. Kỹ thuật này thường được gọi là one-shot hoặc multi-shot prompting, tùy thuộc vào việc bạn chỉ cung cấp một ví dụ hay nhiều ví dụ. Cách dễ nhất để hiểu khái niệm này chắc chắn là xem qua một ví dụ cụ thể, vậy hãy bắt đầu ngay nhé. Hãy xem prompt ở phía bên phải. Tôi đang yêu cầu Claude phân loại sắc thái cảm xúc của một tweet. Nói rõ hơn, khi nhắc đến sắc thái cảm xúc, ý chúng tôi là liệu tweet này mang tính vui vẻ, tích cực hay không vui, tiêu cực. Trong trường hợp cụ thể này, tôi đã đưa vào một tweet đầu vào là: "Yeah, sure, that was the best movie I've ever seen since Plan 9 from Outer Space".

**[00:45]** Nếu bạn chưa biết, Plan 9 from Outer Space là một bộ phim dở tệ nổi tiếng. Vì vậy, nếu ai đó đăng một tweet như thế này, nhiều khả năng họ đang châm biếm và thực chất chẳng thích bộ phim vừa xem chút nào. Do đó, chúng ta sẽ muốn phân loại tweet này là tiêu cực. Tuy nhiên, Claude có thể sẽ gặp chút khó khăn khi phân loại câu này. Một cách để giải quyết vấn đề là sử dụng multi-shot prompting. Và đây là cách chúng ta khắc phục. Ta sẽ lấy prompt ban đầu ở phía bên trái và thêm vào một số ví dụ, như tôi đã bổ sung ở nửa dưới của prompt ngay tại đây. Để thêm ví dụ, ta sẽ nói rất trực tiếp với Claude rằng ta sắp cung cấp cho nó một đầu vào mẫu và một phản hồi lý tưởng, hoàn hảo. Chúng ta gần như luôn bọc các đầu vào và đầu ra này trong các thẻ XML, nhằm cấu trúc prompt tốt hơn và giúp Claude thấy cực kỳ rõ ràng mục đích của cặp đầu vào và đầu ra đó. Trong ví dụ cụ thể này, tôi đã đưa ra một đầu vào mẫu là "Great game tonight", câu này chắc chắn mang tính tích cực.

**[01:44]** Ngay sau đó, tôi sẽ đặt một đầu ra lý tưởng chỉ đơn giản là "Positive". Điều này mang đến cho Claude một ví dụ khách quan, cụ thể về cách xử lý một dạng đầu vào nào đó. Nhờ vậy, từ nay về sau, nếu Claude bắt gặp một đầu vào tương tự, nó sẽ gán nhãn là tích cực vì trước đó đã được hướng dẫn làm như vậy. Chúng ta có thể tận dụng multi-shot prompting — tức là cung cấp nhiều ví dụ khác nhau — bất cứ khi nào cần xử lý các trường hợp biên. Và việc xử lý các tweet châm biếm như thế này chắc chắn là một trường hợp biên mà ta muốn lưu ý cho Claude. Khi thêm các ví dụ làm nổi bật trường hợp biên, hãy bổ sung thêm ngữ cảnh cho Claude và nhắc nó đặc biệt chú ý đến một số kịch bản nhất định. Chẳng hạn, ta có thể nói: hãy đặc biệt cẩn thận với các tweet có chứa yếu tố châm biếm, rồi đưa ngay một ví dụ minh họa cho điều đó. Trong trường hợp này, tôi có một tweet mẫu hay đầu vào mẫu là: "Oh yeah, I really need a flight delayed tonight, excellent".

**[02:41]** Nếu không hiểu khái niệm châm biếm, câu này nghe qua sẽ giống một tweet mang sắc thái tích cực. Nhưng tất nhiên, chúng ta có thể nhận ra đây là lời châm biếm và thực chất mang nghĩa tiêu cực. Một lần nữa, Claude có thể tham khảo ví dụ này khi đánh giá đầu vào gốc của chúng ta ở phía trên, và Claude sẽ có cơ hội nhận diện tốt hơn rằng: à đúng rồi, câu này trông cũng giống châm biếm đấy, khả năng cao cũng mang tính tiêu cực. Không chỉ dùng để bao quát các trường hợp biên hay làm rõ hơn cho Claude, multi-shot prompting như thế này còn giúp Claude hiểu được các định dạng đầu ra phức tạp hơn. Vì vậy, nếu bạn cần tạo ra một đối tượng JSON có cấu trúc khá phức tạp, bạn có thể cung cấp một đầu vào mẫu kèm một đầu ra ví dụ để cho Claude thấy trực tiếp cấu trúc JSON phức tạp đó.

**[03:27]** Và lúc đó nó sẽ hình dung chính xác hơn về cấu trúc đầu ra cần hướng tới. Việc cung cấp ví dụ đặc biệt hiệu quả khi bạn đang chạy prompt eval như chúng ta đang làm hiện tại. Hãy nhớ rằng mỗi khi bạn chạy prompt eval bằng framework nhỏ của chúng ta trong notebook, nó sẽ tạo ra một file HTML ngay trong cùng thư mục. Nhờ đó, ta có thể dò tìm trong file này cho đến khi thấy một trường hợp đạt điểm 10 tuyệt đối, hoặc ít nhất là một test case có điểm số khá cao. Khi cuộn qua danh sách, tôi tìm thấy một kết quả đạt điểm 10 ngay đây. Có thể trong kết quả của bạn không có điểm 10 nào. Nếu vậy cũng hoàn toàn bình thường, cứ tìm bản ghi có điểm cao nhất là được. Đây chính là một ví dụ về cặp đầu vào và đầu ra được trình chấm điểm bằng mô hình (model grader) đánh giá là tốt nhất có thể rồi. Vì vậy, ta có thể quyết định đưa nó vào làm ví dụ trong prompt của mình. Và hy vọng rằng điều đó sẽ dẫn hướng Claude tạo ra các đầu ra có chất lượng tương tự thường xuyên hơn.

**[04:19]** Hãy cùng thử nhé. Tôi sẽ sao chép đầu vào ngay tại đây, quay lại prompt của mình, cuộn xuống bên dưới phần hướng dẫn (guideline), và nói rõ với Claude rằng tôi sắp cung cấp cho nó một ví dụ gồm một đầu vào mẫu và một đầu ra lý tưởng. Tôi sẽ viết: "Here is an example with a sample input and an ideal output". Sau đó tôi đặt đầu vào mẫu vào bên trong thẻ XML, cùng với một đầu ra lý tưởng. Bên trong các thẻ đó, tôi quay lại sao chép và dán phần đầu ra từ ngay đây vào, rồi chỉnh lại một chút phần thụt lề cho gọn. Trước khi chạy lại eval, còn một điều cuối cùng tôi muốn cho bạn xem.

**[05:10]** Bước cuối cùng này hoàn toàn không bắt buộc, nhưng cá nhân tôi đã áp dụng và thấy rất thành công. Việc giúp Claude hiểu chính xác tại sao đây là đầu ra lý tưởng thường mang lại hiệu quả rất cao. Nếu quay lại phần báo cáo của chúng ta, bạn hãy nhớ ở đây có cột cuối cùng giải thích chính xác lý do tại sao bộ chấm điểm cho rằng đây là một đầu ra lý tưởng. Vì vậy, chúng ta có thể sao chép khoảng nửa đầu của thông báo ở đây, phần nêu hoặc liệt kê lý do vì sao đây là một phản hồi tốt. Đưa phần đó quay lại, rồi ngay bên dưới thẻ đóng ideal output, chúng ta có thể dán phần lập luận đó vào. Sau đó có thể chỉnh sửa lại ngữ pháp một chút để viết thành: kế hoạch bữa ăn mẫu này có cấu trúc tốt, v.v. Nhờ vậy, giờ đây Claude sẽ hiểu rõ hơn lý do chính xác khiến nội dung này được xem là đầu ra lý tưởng. Và điều này sẽ củng cố tốt hơn yêu cầu rằng Claude cần trả về một đầu ra có cấu trúc rõ ràng, chứa thông tin chi tiết về các lựa chọn thực phẩm cùng định lượng, và quan trọng nhất là phù hợp với mục tiêu cũng như các hạn chế ăn uống của vận động viên. Được rồi, bây giờ hãy chạy cell đó rồi chạy lại eval của chúng ta xem kết quả thế nào nhé. Giờ thì

**[06:13]** tôi sẽ chạy lại phần này, xem điểm số sẽ tăng hay giảm nhé. Cuối cùng chúng ta tăng nhẹ lên mức 7.96. Nào, hãy cùng tổng kết lại nhé. Nhắc lại một chút, kỹ thuật này thường được gọi là one-shot hoặc multi-shot prompting. One-shot là khi bạn cung cấp một ví dụ duy nhất, còn multi-shot là khi bạn cung cấp nhiều ví dụ. Và đây là kỹ thuật mà bạn sẽ sử dụng rất thường xuyên bất cứ khi nào muốn đảm bảo Claude xử lý được các trường hợp biên (corner cases), hoặc đặc biệt là khi bạn muốn chắc chắn Claude tuân thủ một định dạng đầu ra phức tạp nào đó.
