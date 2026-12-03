# 4.2 — Quy trình eval điển hình

- **Khóa học:** Claude trên Google Cloud · **Chương 4:** Đánh giá prompt
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289161
- **Bản tiếng Anh gốc:** [`02-a-typical-eval-workflow.en.md`](./02-a-typical-eval-workflow.en.md)

---

Một quy trình đánh giá prompt (eval) điển hình gồm năm bước cốt lõi giúp bạn cải thiện prompt một cách có hệ thống thông qua các phép đo khách quan. Dù có nhiều cách khác nhau để xây dựng những quy trình này cùng nhiều công cụ mã nguồn mở và trả phí, việc nắm vững quy trình cốt lõi sẽ giúp bạn bắt đầu từ quy mô nhỏ và mở rộng dần khi cần.

## Bước 1: Phác thảo Prompt

Hãy bắt đầu bằng việc viết một prompt ban đầu mà bạn muốn cải thiện. Trong ví dụ này, chúng ta sẽ dùng một prompt đơn giản:

```
prompt = f"""
Please answer the user's question:

{question}
"""
```

Prompt cơ bản này sẽ đóng vai trò làm mức cơ sở (baseline) để thử nghiệm và cải thiện.

## Bước 2: Tạo tập dữ liệu đánh giá

Tập dữ liệu đánh giá (evaluation dataset) của bạn chứa các đầu vào mẫu sẽ được đưa vào prompt. Vì prompt của chúng ta chỉ có một đầu vào (câu hỏi của người dùng), chúng ta cần một tập hợp các câu hỏi khác nhau để kiểm thử.

Tập dữ liệu này chứa các câu hỏi mà chúng ta sẽ ghép vào prompt. Bạn có thể tự tổng hợp các tập dữ liệu này thủ công hoặc tạo bằng Claude. Trong các bài eval thực tế, bạn có thể có hàng chục, hàng trăm, thậm chí hàng nghìn bản ghi khác nhau, nhưng trong ví dụ này chúng ta sẽ bắt đầu với ba câu hỏi:

- 2+2 bằng bao nhiêu?

- Làm thế nào để nấu cháo yến mạch?

- Mặt Trăng cách Trái Đất bao xa?

## Bước 3: Đưa qua Claude

Lấy từng câu hỏi trong tập dữ liệu và ghép vào mẫu prompt để tạo thành các prompt hoàn chỉnh. Sau đó, gửi từng prompt đến Claude và thu thập các câu trả lời.

Ví dụ, câu hỏi đầu tiên sẽ trở thành một prompt hoàn chỉnh để Claude xử lý và trả về câu trả lời như "2 + 2 = 4". Bạn lặp lại quy trình này cho toàn bộ các câu hỏi trong dataset của mình, từ đó xây dựng một tập hợp các cặp câu hỏi - câu trả lời.

## Bước 4: Đưa qua bộ chấm điểm (Grader)

Tiếp theo là bước quan trọng nhằm đo lường khách quan chất lượng các phản hồi của Claude. Bạn đưa từng cặp câu hỏi - câu trả lời vào một grader (bộ chấm điểm) để chấm điểm cho các câu trả lời đó.

Grader sẽ gán điểm (thường theo thang 1-10) dựa trên chất lượng câu trả lời:

- 10 = Câu trả lời hoàn hảo, không còn điểm nào cần cải thiện

- 4 = Đáp ứng ở mức cơ bản nhưng chắc chắn vẫn có thể cải thiện thêm

- Các mức điểm thấp hơn cho thấy câu trả lời kém chất lượng

Sau khi chấm điểm tất cả phản hồi, bạn tính trung bình cộng các điểm số lại. Trong ví dụ này, các điểm 10, 4 và 9 cho giá trị trung bình là 7.66, giúp bạn có một thước đo khách quan về hiệu năng của prompt.

## Bước 5: Chỉnh sửa Prompt và lặp lại

Khi đã có điểm cơ sở (baseline score), giờ bạn có thể chỉnh sửa prompt và chạy lại toàn bộ quy trình để xem các thay đổi có giúp cải thiện hiệu năng hay không.

Ví dụ, bạn có thể cải tiến prompt ban đầu bằng cách bổ sung các hướng dẫn cụ thể hơn:

```
prompt = f"""
Please answer the user's question:

{question}

Answer the question with ample detail
"""
```

## Chấm điểm Prompt

Sức mạnh của quy trình này nằm ở việc thu được các thước đo khách quan về hiệu năng của prompt. Bạn có thể so sánh điểm số giữa các phiên bản prompt khác nhau để xác định phiên bản nào hoạt động tốt hơn.

Trong ví dụ của chúng ta:

- Prompt v1 đạt 7.66 điểm

- Prompt v2 đạt 8.7 điểm

Điểm số cao hơn ở v2 là bằng chứng khách quan cho thấy việc thêm câu "Answer the question with ample detail" đã cải thiện hiệu năng của prompt. Sau đó, bạn có thể sử dụng phiên bản cho kết quả tốt hơn hoặc tiếp tục tinh chỉnh qua các vòng lặp để đạt điểm cao hơn nữa.

Cách tiếp cận có hệ thống này loại bỏ yếu tố phỏng đoán khi cải thiện prompt và mang lại cho bạn một framework đáng tin cậy để tối ưu hóa. Dù việc xây dựng các grader hiệu quả có độ phức tạp nhất định, quy trình này vẫn tạo nền tảng vững chắc để bạn tự xây dựng hệ thống eval cho riêng mình.

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong video này, chúng ta sẽ cùng đi qua toàn bộ các bước của một quy trình đánh giá (eval) prompt điển hình. Tuy nhiên, trước khi đi vào từng bước, tôi muốn bạn nắm rõ hai điều quan trọng. Thứ nhất, có rất nhiều cách khác nhau để bạn thiết lập một quy trình eval. Không có một phương pháp chuẩn mực cố định duy nhất nào được áp dụng cho mọi trường hợp; trên mạng có rất nhiều gói mã nguồn mở và cả các lựa chọn trả phí giúp bạn triển khai quy trình của riêng mình. Trong video và học phần này, chúng ta sẽ bắt đầu tự xây dựng một quy trình tùy chỉnh từ đầu ngay trong Jupyter notebook. Lý do làm vậy tất nhiên là để giúp bạn hiểu cách các quy trình này vận hành, đồng thời cho bạn thấy rằng bạn không nhất thiết phải dùng đến một giải pháp quá đồ sộ chỉ để thực hiện prompt eval. Bạn có thể bắt đầu từ quy mô nhỏ để làm quen và nắm bắt cách mọi thứ hoạt động, rồi mở rộng dần từ đó. Được rồi, hãy bắt đầu thôi. Bước một của một quy trình prompt eval điển hình: chúng ta sẽ viết bản nháp prompt đầu tiên. Tức là bạn và tôi sẽ ngồi lại và viết ra một prompt nào đó mà chúng ta muốn cải thiện theo một hướng nhất định. Với ví dụ này, chúng ta sẽ

**[01:03]** dùng một prompt rất đơn giản chỉ gồm nội dung: hãy trả lời câu hỏi của người dùng. Sau đó, chúng ta sẽ chèn dữ liệu đầu vào của người dùng vào, tức là một câu hỏi do người dùng cung cấp. Sang bước hai, chúng ta sẽ tạo một tập dữ liệu eval (evaluation dataset). Tập dữ liệu này sẽ chứa một số lượng các đầu vào khả dĩ mà bạn muốn đưa vào prompt. Ở đây, prompt của chúng ta chỉ có một đầu vào duy nhất là câu hỏi từ người dùng. Vì vậy, tập dữ liệu eval sẽ là một danh sách gồm các câu hỏi khác nhau mà chúng ta có thể đưa vào prompt. Tập dữ liệu của tôi chỉ gồm ba câu hỏi khác nhau. Nhưng trong các bài eval thực tế, bạn có thể có hàng chục, hàng trăm, thậm chí hàng nghìn bản ghi khác nhau trong dataset của mình. Bạn có thể tự tổng hợp các tập dữ liệu này thủ công, hoặc tất nhiên cũng có thể nhờ Claude tạo giúp bạn. Khi đã có tập dữ liệu eval, chúng ta sẽ lần lượt đưa từng câu hỏi này vào prompt. Nhờ đó, ta thu được một prompt hoàn chỉnh để gửi cho Claude xử lý. Chẳng hạn, ta có prompt thứ nhất ngay tại đây với nội dung: hãy trả lời

**[02:06]** câu hỏi của người dùng, kèm theo một câu hỏi mẫu từ bộ dữ liệu, chẳng hạn như hai cộng hai bằng mấy? Rồi chúng ta sẽ lặp lại tương tự cho tất cả các bản ghi còn lại trong bộ dữ liệu, tức là câu hai và câu ba. Tiếp theo, chúng ta gửi từng prompt này cho Claude và nhận về phản hồi thực tế từ Claude. Với câu đầu tiên, chúng ta có thể nhận lại câu trả lời đại loại như 2 cộng 2 bằng 4, tiếp theo là hướng dẫn cách nấu cháo yến mạch, và rồi là thông tin về khoảng cách tới Mặt Trăng. Khi đã có những câu trả lời thực tế từ Claude, chúng ta sẽ chấm điểm chúng theo một cách nào đó. Trong bước chấm điểm này, chúng ta sẽ lấy từng câu hỏi từ bộ dữ liệu và câu trả lời nhận được từ Claude, ghép cặp chúng lại với nhau, rồi lần lượt đưa từng cặp vào bộ chấm điểm (grader). Có nhiều cách khác nhau để triển khai grader này, và chúng ta sẽ tìm hiểu một số phương pháp cụ thể sau đó một chút. Sau đó, grader sẽ cho chúng ta một điểm số, chẳng hạn từ 1 đến 10, dựa trên chất lượng câu trả lời mà Claude tạo ra. Điểm 10 nghĩa là chúng ta nhận được một câu trả lời hoàn hảo và thực sự không thể cải thiện thêm được nữa. Còn mức điểm như 4 thì cho thấy chắc chắn vẫn còn nhiều chỗ cần cải thiện.

**[03:08]** Như bạn có thể đoán, có khá nhiều độ phức tạp ẩn sau một grader, vì hẳn bạn đang tò mò tự hỏi: rốt cuộc làm thế nào để chúng ta lấy được những điểm số này? Một lần nữa, đừng lo lắng. Chúng ta sẽ đi sâu vào các chi tiết về grader này kỹ hơn nhiều ngay sau đây. Sau khi có được các điểm số này, chúng ta sẽ tính trung bình cộng của tất cả lại. Trong trường hợp này, tôi cộng các điểm lại rồi chia cho ba, thu được điểm trung bình là 7.66. Như vậy, giờ tôi đã có một thước đo khách quan để mô tả mức độ hiệu quả của prompt ban đầu. Khi đã có điểm số này, chúng ta có thể chỉnh sửa prompt theo một cách nào đó rồi lặp lại toàn bộ quy trình. Nếu muốn cải thiện điểm số, tôi có thể thử thêm một chút chi tiết vào prompt để hy vọng dẫn dắt Claude rõ ràng hơn và giúp mô hình hiểu loại đầu ra mà chúng ta mong muốn. Chẳng hạn, tôi có thể thêm vào cuối prompt một câu đại loại như: hãy trả lời câu hỏi thật chi tiết và đầy đủ. Khi đã có phiên bản thứ hai của prompt, tôi sẽ cho nó chạy lại qua toàn bộ quy trình này một lần nữa.

**[04:06]** Khi đó, tôi sẽ có điểm số cho prompt phiên bản một và prompt phiên bản hai. Tôi có thể so sánh hai điểm số này để xem điểm nào lớn hơn hoặc cao hơn. Đây đóng vai trò như một dấu hiệu khách quan — chắc chắn tốt hơn là không có gì — cho tôi biết rằng prompt V2 trong trường hợp này có lẽ là phiên bản tốt hơn. Giờ thì bạn đã có cái nhìn tổng quan ở mức khái quát về toàn bộ quy trình này; như tôi đã đề cập, chúng ta sẽ bắt đầu triển khai eval framework tùy chỉnh của riêng mình trong Jupyter notebook. Hãy cùng bắt tay vào phần cài đặt thực tế ở video tiếp theo nhé.
