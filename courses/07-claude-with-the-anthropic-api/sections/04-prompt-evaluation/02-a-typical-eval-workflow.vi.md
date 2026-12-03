# 4.2 — Quy trình eval điển hình

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 4:** Đánh giá prompt
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287736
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

## Bước 2: Tạo bộ dữ liệu Eval

Bộ dữ liệu đánh giá (eval dataset) của bạn chứa các đầu vào mẫu đại diện cho những loại câu hỏi hoặc yêu cầu mà prompt sẽ xử lý trong môi trường production. Bộ dữ liệu này nên bao gồm các câu hỏi sẽ được chèn vào mẫu prompt (prompt template) của bạn.

Trong ví dụ này, bộ dữ liệu của chúng ta gồm ba câu hỏi:

- "2+2 bằng mấy?"

- "Làm sao để nấu cháo yến mạch?"

- "Mặt Trăng cách bao xa?"

Trong các bài eval thực tế, bạn có thể có hàng chục, hàng trăm, thậm chí hàng nghìn bản ghi. Bạn có thể tự tổng hợp các bộ dữ liệu này thủ công hoặc nhờ Claude tạo giúp.

## Bước 3: Đưa qua Claude

Lấy từng câu hỏi trong bộ dữ liệu và ghép vào prompt template để tạo thành các prompt hoàn chỉnh. Sau đó, gửi từng prompt đến Claude để nhận phản hồi.

Ví dụ, câu hỏi đầu tiên sẽ trở thành:

```
Please answer the user's question:
What's 2+2?
```

Claude có thể trả lời "2 + 2 = 4" cho câu hỏi toán học, cung cấp hướng dẫn nấu cháo yến mạch cho câu hỏi thứ hai, và đưa ra khoảng cách tới Mặt Trăng cho câu hỏi thứ ba.

## Bước 4: Đưa qua bộ chấm điểm (Grader)

Bộ chấm điểm (grader) đánh giá chất lượng phản hồi của Claude bằng cách xem xét cả câu hỏi gốc lẫn câu trả lời của Claude. Bước này cung cấp điểm số khách quan, thường theo thang điểm từ 1 đến 10, trong đó 10 là câu trả lời hoàn hảo và điểm thấp hơn cho thấy vẫn còn chỗ để cải thiện.

Trong ví dụ của chúng ta, bộ chấm điểm có thể chấm:

- Câu hỏi toán học: 10 (câu trả lời hoàn hảo)

- Câu hỏi nấu cháo yến mạch: 4 (cần cải thiện)

- Câu hỏi về Mặt Trăng: 9 (câu trả lời rất tốt)

Điểm trung bình trên tất cả các câu hỏi mang lại cho bạn một phép đo khách quan: (10 + 4 + 9) ÷ 3 = 7.66

## Bước 5: Chỉnh sửa Prompt và lặp lại

Khi đã có điểm số cơ sở, bạn có thể chỉnh sửa prompt và chạy lại toàn bộ quy trình để xem các thay đổi có cải thiện hiệu suất hay không.

Ví dụ, bạn có thể bổ sung thêm hướng dẫn vào prompt:

```
prompt = f"""
Please answer the user's question:

{question}

Answer the question with ample detail
"""
```

Sau khi chạy prompt đã cải tiến này qua cùng quy trình đánh giá, bạn có thể đạt điểm trung bình cao hơn là 8.7, cho thấy phần hướng dẫn bổ sung đã giúp Claude đưa ra câu trả lời tốt hơn.

## Chấm điểm Prompt

Lợi ích cốt lõi của quy trình này là có được các phép đo khách quan về hiệu suất của prompt. Bạn có thể:

- So sánh các phiên bản prompt khác nhau bằng con số cụ thể

- Sử dụng phiên bản đạt điểm cao nhất

- Tiếp tục lặp lại quy trình để tìm ra những cách tiếp cận tốt hơn nữa

Cách tiếp cận có hệ thống này loại bỏ sự phỏng đoán trong kỹ thuật viết prompt (prompt engineering) và mang lại cho bạn sự tự tin rằng các thay đổi thực sự là cải tiến chứ không chỉ là những biến thể khác biệt đơn thuần.

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong video này, chúng ta sẽ cùng đi qua toàn bộ các bước được triển khai trong một quy trình đánh giá prompt điển hình. Tuy nhiên, trước khi đi vào từng bước, tôi muốn bạn nắm rõ hai điều quan trọng. Thứ nhất, có rất nhiều cách khác nhau để bạn xây dựng một quy trình như vậy. Không có một phương pháp luận cố định nào là tiêu chuẩn chung duy nhất; ngoài kia có rất nhiều gói mã nguồn mở và cả các giải pháp trả phí trực tuyến giúp bạn tự triển khai quy trình của riêng mình. Trong video và học phần này, chúng ta sẽ bắt đầu tự triển khai một quy trình tùy chỉnh từ đầu ngay bên trong một Jupyter notebook. Lý do chúng ta làm điều này, tất nhiên, là để giúp bạn hiểu cách các quy trình này vận hành, đồng thời giúp bạn thấy rằng bạn không cần đến một giải pháp quá cồng kềnh mới làm được prompt eval. Bạn có thể bắt đầu từ quy mô nhỏ để làm quen và nắm được cách mọi thứ hoạt động, rồi mở rộng dần từ đó. Được rồi, hãy bắt tay vào thôi. Bước một của một quy trình prompt eval điển hình: ở bước một, chúng ta sẽ viết ra một bản nháp prompt ban đầu. Tức là bạn và tôi sẽ ngồi xuống và viết một prompt bất kỳ mà chúng ta muốn cải thiện theo một hướng nào đó. Trong ví dụ này, chúng ta sẽ

**[01:03]** có một prompt rất đơn giản chỉ yêu cầu: hãy trả lời câu hỏi của người dùng. Sau đó, chúng ta sẽ chèn vào một số dữ liệu đầu vào từ người dùng, tức là một câu hỏi do người dùng cung cấp. Sang bước hai, chúng ta sẽ tạo một bộ dữ liệu đánh giá (evaluation dataset). Bộ dữ liệu này sẽ chứa một số lượng các đầu vào khả dĩ mà chúng ta muốn đưa vào prompt. Với trường hợp của chúng ta, prompt chỉ có một đầu vào duy nhất là câu hỏi do người dùng cung cấp. Vì vậy, đối với bộ dữ liệu eval, chúng ta sẽ có một danh sách các câu hỏi khác nhau có thể đưa vào prompt. Bộ dữ liệu của tôi sẽ chỉ có ba câu hỏi bên trong. Nhưng trong các bài eval thực tế, bạn có thể có hàng chục, hàng trăm, thậm chí hàng nghìn bản ghi khác nhau trong bộ dữ liệu của mình. Bạn có thể tự tổng hợp các bộ dữ liệu này bằng tay, hoặc tất nhiên cũng có thể dùng Claude để tạo chúng giúp bạn. Khi đã có bộ dữ liệu eval, chúng ta sẽ đưa từng câu hỏi này vào prompt, để tạo ra một prompt hoàn chỉnh sẵn sàng gửi cho Claude. Như vậy ở đây chúng ta có thể có prompt số một, gồm nội dung hãy trả lời

**[02:06]** câu hỏi của người dùng, kèm theo một câu hỏi mẫu từ bộ dữ liệu, chẳng hạn như hai cộng hai bằng mấy? Rồi chúng ta sẽ lặp lại tương tự cho tất cả các bản ghi còn lại trong bộ dữ liệu, tức là câu hai và câu ba. Tiếp theo, chúng ta gửi từng prompt này cho Claude và nhận về phản hồi thực tế từ Claude. Với câu đầu tiên, chúng ta có thể nhận lại câu trả lời đại loại như 2 cộng 2 bằng 4, tiếp theo là hướng dẫn cách nấu cháo yến mạch, và rồi là thông tin về khoảng cách tới Mặt Trăng. Khi đã có những câu trả lời thực tế từ Claude, chúng ta sẽ chấm điểm chúng theo một cách nào đó. Trong bước chấm điểm này, chúng ta sẽ lấy từng câu hỏi từ bộ dữ liệu và câu trả lời nhận được từ Claude, ghép cặp chúng lại với nhau, rồi lần lượt đưa từng cặp vào bộ chấm điểm (grader). Có nhiều cách khác nhau để triển khai grader này, và chúng ta sẽ tìm hiểu một số phương pháp cụ thể sau đó một chút. Sau đó, grader sẽ cho chúng ta một điểm số, chẳng hạn từ 1 đến 10, dựa trên chất lượng câu trả lời mà Claude tạo ra. Điểm 10 nghĩa là chúng ta nhận được một câu trả lời hoàn hảo và thực sự không thể cải thiện thêm được nữa. Còn mức điểm như 4 thì cho thấy chắc chắn vẫn còn nhiều chỗ cần cải thiện.

**[03:08]** Như bạn có thể đoán, có khá nhiều độ phức tạp ẩn sau một grader, vì hẳn bạn đang tò mò tự hỏi: rốt cuộc làm thế nào để chúng ta lấy được những điểm số này? Một lần nữa, đừng lo lắng. Chúng ta sẽ đi sâu vào các chi tiết về grader này kỹ hơn nhiều ngay sau đây. Sau khi có được các điểm số này, chúng ta sẽ tính trung bình cộng của tất cả lại. Trong trường hợp này, tôi cộng các điểm lại rồi chia cho ba, thu được điểm trung bình là 7.66. Như vậy, giờ tôi đã có một thước đo khách quan để mô tả mức độ hiệu quả của prompt ban đầu. Khi đã có điểm số này, chúng ta có thể chỉnh sửa prompt theo một cách nào đó rồi lặp lại toàn bộ quy trình. Nếu muốn cải thiện điểm số, tôi có thể thử thêm một chút chi tiết vào prompt để hy vọng dẫn dắt Claude rõ ràng hơn và giúp mô hình hiểu loại đầu ra mà chúng ta mong muốn. Chẳng hạn, tôi có thể thêm vào cuối prompt một câu đại loại như: hãy trả lời câu hỏi thật chi tiết và đầy đủ. Khi đã có phiên bản thứ hai của prompt, tôi sẽ cho nó chạy lại qua toàn bộ quy trình này một lần nữa.

**[04:06]** Lúc đó tôi sẽ có điểm số cho phiên bản prompt thứ nhất và phiên bản prompt thứ hai. Sau đó tôi có thể so sánh hai mức điểm này, và phiên bản nào có điểm lớn hơn hay cao hơn sẽ là một dấu hiệu khách quan — có còn hơn không — cho tôi biết rằng prompt phiên bản 2 trong trường hợp này có lẽ là phiên bản tốt hơn. Vậy là bây giờ chúng ta đã có cái nhìn tổng quan ở mức cao về toàn bộ quy trình này; như tôi đã đề cập, chúng ta sẽ bắt đầu tự triển khai framework eval tùy chỉnh của riêng mình bên trong một Jupyter notebook. Hãy cùng bắt tay vào phần triển khai trong video tiếp theo nhé.
