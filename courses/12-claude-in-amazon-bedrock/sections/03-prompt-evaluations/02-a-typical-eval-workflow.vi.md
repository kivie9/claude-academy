# 3.2 — Quy trình eval điển hình

- **Khóa học:** Claude với Amazon Bedrock · **Chương 3:** Đánh giá prompt
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276732
- **Bản tiếng Anh gốc:** [`02-a-typical-eval-workflow.en.md`](./02-a-typical-eval-workflow.en.md)

---

Một quy trình đánh giá prompt (eval workflow) điển hình tuân theo cách tiếp cận có hệ thống nhằm đo lường khách quan và cải thiện prompt của bạn. Dù có nhiều cách khác nhau để xây dựng các quy trình này cùng nhiều công cụ mã nguồn mở và trả phí, việc nắm vững quy trình cốt lõi sẽ giúp bạn bắt đầu từ quy mô nhỏ và mở rộng dần khi cần.

## Bước 1: Soạn thảo prompt ban đầu

Hãy bắt đầu bằng cách viết một prompt cơ bản mà bạn muốn cải thiện. Trong ví dụ này, chúng ta sẽ sử dụng một cấu trúc prompt đơn giản:

```
prompt = f"""
Please answer the user's question:

{question}
"""
```

Điều này tạo cho chúng ta một mức cơ sở (baseline) để làm việc. Chúng ta sẽ không biết prompt đó có hiệu quả hay không cho đến khi đánh giá nó bằng một phương pháp khách quan.

## Bước 2: Tạo tập dữ liệu đánh giá

Tập dữ liệu đánh giá (evaluation dataset) của bạn chứa các đầu vào mẫu sẽ được đưa vào prompt. Vì prompt của chúng ta chỉ có một đầu vào (câu hỏi của người dùng), chúng ta cần một tập hợp các câu hỏi khác nhau để kiểm thử.

Tập dữ liệu này chứa các câu hỏi mà chúng ta sẽ ghép vào prompt. Bạn có thể tự tổng hợp các tập dữ liệu này thủ công hoặc tạo bằng Claude. Trong các bài eval thực tế, bạn có thể có hàng chục, hàng trăm, thậm chí hàng nghìn bản ghi khác nhau, nhưng trong ví dụ này chúng ta sẽ bắt đầu với ba câu hỏi:

- 2+2 bằng bao nhiêu?

- Làm thế nào để nấu cháo yến mạch?

- Mặt Trăng cách Trái Đất bao xa?

## Bước 3: Đưa qua Claude

Lấy từng câu hỏi trong tập dữ liệu và ghép vào mẫu prompt để tạo thành các prompt hoàn chỉnh. Sau đó, gửi từng prompt đến Claude và thu thập các câu trả lời.

Chẳng hạn, câu hỏi đầu tiên sẽ trở thành một prompt hoàn chỉnh để Claude phản hồi. Bạn lặp lại quy trình này cho toàn bộ các bản ghi trong tập dữ liệu, nhận về những câu trả lời như "2 + 2 = 4", hướng dẫn chi tiết cách nấu cháo yến mạch và thông tin về khoảng cách tới Mặt Trăng.

## Bước 4: Đưa qua bộ chấm điểm (Grader)

Tiếp theo là bước quan trọng nhất: chấm điểm khách quan các phản hồi của Claude. Hãy lấy từng cặp câu hỏi – câu trả lời và đưa vào bộ chấm điểm (grader) để đánh giá chất lượng phản hồi của Claude.

Bộ chấm điểm sẽ gán điểm (thường từ 1–10) dựa trên chất lượng câu trả lời:

- 10 = Câu trả lời hoàn hảo, không còn điểm nào để cải thiện

- 4 = Chắc chắn vẫn còn chỗ để cải thiện

- 1 = Phản hồi kém hoặc sai

Trong ví dụ của chúng ta, các phản hồi có thể đạt điểm lần lượt là 10, 4 và 9. Tính trung bình cộng các điểm này để có một chỉ số hiệu năng tổng thể: 7.66.

## Bước 5: Chỉnh sửa Prompt và lặp lại

Khi đã có điểm cơ sở, bạn có thể bắt đầu cải tiến lặp lại (iterate) cho prompt của mình. Hãy thử bổ sung các chỉ dẫn cụ thể hơn để định hướng câu trả lời của Claude:

```
prompt = f"""
Please answer the user's question:

{question}

Answer the question with ample detail
"""
```

Chạy lại prompt đã cải tiến này qua toàn bộ pipeline đánh giá một lần nữa. So sánh các mức điểm để xem phiên bản nào hoạt động tốt hơn.

## Chấm điểm và cải tiến lặp lại prompt

Sức mạnh của quy trình này nằm ở việc mang lại các phép đo khách quan cho từng phiên bản prompt. Bạn có thể so sánh điểm số giữa các vòng lặp khác nhau và sử dụng phiên bản có hiệu năng tốt nhất, hoặc tiếp tục tinh chỉnh để tìm ra hướng tiếp cận tối ưu hơn nữa.

Trong ví dụ của chúng ta:

- Prompt v1 đạt 7.66 điểm

- Prompt v2 đạt 8.7 điểm

Điểm số cao hơn ở v2 cho thấy việc thêm "Answer the question with ample detail" (Trả lời câu hỏi với đầy đủ chi tiết) đã cải thiện hiệu năng của prompt trên các trường hợp kiểm thử.

Cách tiếp cận có hệ thống này mang lại cho bạn phương pháp khách quan để đo lường mức độ cải thiện của prompt thay vì dựa vào đánh giá cảm tính. Bạn có thể bắt đầu với một cách triển khai đơn giản và dần bổ sung các tiêu chí đánh giá phức tạp hơn khi nhu cầu tăng lên.

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong video này, chúng ta sẽ đi qua toàn bộ các bước của một quy trình đánh giá prompt điển hình. Tuy nhiên, trước khi bắt đầu, tôi muốn bạn nắm rõ hai điểm quan trọng. Thứ nhất, có rất nhiều cách khác nhau để xây dựng một quy trình đánh giá; không có một phương pháp cố định duy nhất nào là chuẩn mực chung cho toàn ngành. Thứ hai, có rất nhiều thư viện mã nguồn mở và cả các giải pháp trả phí trực tuyến giúp bạn triển khai quy trình của riêng mình. Trong video và học phần này, chúng ta sẽ tự tay xây dựng một quy trình tùy chỉnh từ đầu ngay trong Jupyter notebook. Lý do làm vậy tất nhiên là để giúp bạn hiểu cách các quy trình này vận hành, đồng thời cho bạn thấy rằng bạn không nhất thiết phải dùng đến một giải pháp cồng kềnh mới có thể thực hiện prompt eval.

**[00:43]** Bạn hoàn toàn có thể bắt đầu từ quy mô nhỏ để làm quen, nắm được cách mọi thứ vận hành rồi mở rộng dần từ đó. Nào, chúng ta cùng bắt tay vào thực hiện. Bước một của một bài eval prompt điển hình: chúng ta sẽ viết bản nháp prompt ban đầu — tức là ngồi xuống và viết ra một prompt mà mình muốn cải thiện theo một hướng nào đó. Trong ví dụ này, chúng ta sẽ dùng một prompt rất đơn giản chỉ gồm nội dung đại ý là "hãy trả lời câu hỏi của người dùng", rồi chèn thêm phần đầu vào từ người dùng, tức là câu hỏi do người dùng cung cấp. Ở bước hai, chúng ta sẽ tạo một tập dữ liệu đánh giá (evaluation dataset). Tập dữ liệu này sẽ chứa một số đầu vào mẫu mà chúng ta muốn đưa vào prompt.

**[01:23]** Trong trường hợp của chúng ta, prompt chỉ có một đầu vào là câu hỏi do người dùng cung cấp. Vì vậy, tập dữ liệu eval sẽ là một danh sách gồm nhiều câu hỏi khác nhau có thể đưa vào prompt. Tập dữ liệu mẫu của tôi chỉ có ba câu hỏi, nhưng trong các bài eval thực tế, bạn có thể có hàng chục, hàng trăm, thậm chí hàng nghìn bản ghi khác nhau. Bạn có thể tự tổng hợp các tập dữ liệu này thủ công, hoặc tất nhiên cũng có thể nhờ Claude tạo giúp. Khi đã có tập dữ liệu eval, chúng ta sẽ lần lượt đưa từng câu hỏi vào prompt để tạo ra một prompt hoàn chỉnh sẵn sàng gửi cho Claude.

**[02:03]** Chẳng hạn, chúng ta có prompt đầu tiên với nội dung hãy trả lời câu hỏi của người dùng kèm theo một câu hỏi mẫu từ tập dữ liệu, như "2 cộng 2 bằng bao nhiêu?", rồi lặp lại tương tự cho toàn bộ các bản ghi còn lại trong tập dữ liệu — ở đây là câu số 2 và câu số 3. Tiếp theo, chúng ta gửi từng prompt này cho Claude và nhận về các phản hồi thực tế. Với câu đầu tiên, chúng ta có thể nhận được câu trả lời đại loại như "2 cộng 2 bằng 4", tiếp đến là hướng dẫn cách nấu cháo yến mạch, và thông tin về khoảng cách tới Mặt Trăng. Khi đã có các câu trả lời thực tế từ Claude, chúng ta sẽ tiến hành chấm điểm chúng. Ở bước chấm điểm này, ta sẽ lấy từng câu hỏi trong tập dữ liệu cùng câu trả lời tương ứng nhận được từ Claude.

**[02:43]** Chúng ta ghép chúng thành từng cặp rồi lần lượt đưa vào bộ chấm điểm (grader). Có rất nhiều cách khác nhau để triển khai bộ chấm điểm này; lát nữa chúng ta sẽ tìm hiểu một số phương pháp phổ biến. Bộ chấm điểm sau đó sẽ trả về một mức điểm, chẳng hạn từ 1 đến 10, dựa trên chất lượng câu trả lời mà Claude tạo ra. Điểm 10 nghĩa là câu trả lời hoàn hảo, gần như không thể cải thiện thêm được nữa, còn mức như điểm 4 cho thấy chắc chắn vẫn còn nhiều chỗ cần cải thiện. Như bạn có thể đoán, phía sau bộ chấm điểm ẩn chứa khá nhiều điểm phức tạp, bởi hẳn bạn đang tò mò không biết làm thế nào để thực sự cho ra được những con số điểm đó. Đừng lo, chúng ta sẽ đi sâu chi tiết vào các cơ chế chấm điểm này ngay sau đây.

**[03:21]** Sau khi có các điểm số này, chúng ta sẽ tính trung bình cộng của chúng. Trong trường hợp này, tôi cộng các điểm lại rồi chia cho ba để ra điểm trung bình là 7.66. Như vậy, tôi đã có một thước đo khách quan để mô tả mức độ hiệu quả của prompt ban đầu. Khi đã có điểm số này, ta có thể chỉnh sửa prompt theo một hướng nào đó và lặp lại toàn bộ quy trình. Nếu muốn cải thiện điểm số, tôi có thể thử bổ sung thêm chi tiết vào prompt để định hướng Claude rõ hơn, giúp mô hình hiểu kiểu đầu ra mà chúng ta mong muốn — chẳng hạn thêm vào cuối prompt một câu như "hãy trả lời câu hỏi với đầy đủ chi tiết".

**[04:00]** Khi đã có phiên bản thứ hai của prompt, tôi sẽ cho nó chạy lại qua toàn bộ pipeline này một lần nữa. Lúc đó, tôi sẽ có điểm số cho cả prompt phiên bản 1 và prompt phiên bản 2. Tôi có thể so sánh hai mức điểm này; phiên bản nào có điểm cao hơn sẽ là một tín hiệu khách quan — tốt hơn nhiều so với cảm tính — cho thấy trong trường hợp này prompt v2 có lẽ là phiên bản tốt hơn. Vậy là chúng ta đã có cái nhìn tổng quan ở mức khái niệm về toàn bộ quy trình. Như đã đề cập, chúng ta sẽ bắt đầu tự triển khai framework eval tùy chỉnh của riêng mình trong Jupyter notebook. Hãy cùng bắt tay vào phần cài đặt thực hành trong video tiếp theo nhé.
