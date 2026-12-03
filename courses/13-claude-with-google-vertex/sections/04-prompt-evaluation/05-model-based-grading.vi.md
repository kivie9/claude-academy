# 4.5 — Chấm điểm dựa trên mô hình

- **Khóa học:** Claude trên Google Cloud · **Chương 4:** Đánh giá prompt
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289168
- **Bản tiếng Anh gốc:** [`05-model-based-grading.en.md`](./05-model-based-grading.en.md)

---

Khi xây dựng quy trình đánh giá (eval) prompt, các hệ thống chấm điểm sẽ cung cấp tín hiệu khách quan về chất lượng đầu ra. Một bộ chấm điểm (**grader**) nhận đầu ra của mô hình và trả về phản hồi có thể đo lường — thường là một con số từ 1 đến 10, trong đó 10 thể hiện chất lượng cao và 1 thể hiện chất lượng kém.

## Các loại Grader

Có ba hướng tiếp cận chính để chấm điểm đầu ra của mô hình:

- Code grader (bộ chấm điểm bằng mã) - Đánh giá đầu ra tự động bằng mã tùy chỉnh

- Model grader (bộ chấm điểm bằng mô hình) - Dùng một mô hình AI khác để đánh giá chất lượng

- Human grader - Để con người trực tiếp xem xét và chấm điểm đầu ra theo cách thủ công

### Code Grader

Code grader cho phép bạn triển khai bất kỳ phép kiểm tra tự động nào mà bạn có thể nghĩ ra. Các cách dùng phổ biến bao gồm:

- Kiểm tra độ dài đầu ra

- Kiểm tra xem đầu ra có chứa hoặc không chứa một số từ nhất định hay không

- Kiểm tra tính hợp lệ về cú pháp cho JSON, Python hoặc regex

- Điểm dễ đọc (readability score) để đảm bảo mức độ đọc hiểu phù hợp

### Model Grader

Model grader mang lại sự linh hoạt rất lớn nhờ sử dụng thêm một lệnh gọi API để đánh giá đầu ra. Chúng hữu ích khi cần đánh giá:

- Chất lượng phản hồi

- Mức độ tuân thủ hướng dẫn

- Tính đầy đủ

- Tính hữu ích

- Độ an toàn

### Human Grader

Human grader (người chấm điểm) mang lại độ linh hoạt cao nhất nhưng đi kèm nhiều nhược điểm đáng kể. Dù con người có thể đánh giá câu trả lời theo bất kỳ tiêu chí nào, quy trình này lại tốn nhiều thời gian và dễ gây nhàm chán.

## Xác định tiêu chí đánh giá

Trước khi triển khai bất kỳ grader nào, bạn cần có các tiêu chí đánh giá rõ ràng. Với một prompt sinh code, bạn có thể tập trung vào:

- Định dạng (Format) - Chỉ được trả về Python, JSON hoặc Regex mà không kèm theo giải thích

- Cú pháp hợp lệ (Valid Syntax) - Mã nguồn được tạo ra phải có cú pháp hợp lệ

- Tuân thủ tác vụ (Task Following) - Phản hồi phải giải quyết trực tiếp yêu cầu của người dùng bằng mã nguồn chính xác

Hai tiêu chí đầu hoạt động rất tốt với code grader, trong khi tiêu chí hoàn thành đúng yêu cầu phù hợp hơn với model grader nhờ tính linh hoạt của nó.

## Triển khai Model Grader

Model grader thường là phương pháp dễ triển khai nhất. Dưới đây là cấu trúc cơ bản:

```
def grade_by_model(test_case, output):
    messages = []
    add_user_message(messages, eval_prompt)
    add_assistant_message(messages, "```json")
    eval_text = chat(messages, stop_sequences=["```"])
    return json.loads(eval_text)
```

Prompt chấm điểm cần toàn diện và bao gồm:

- Xác định rõ vai trò cho bộ chấm điểm

- Tác vụ ban đầu

- Phương án do AI tạo ra cần được đánh giá

- Yêu cầu cụ thể về định dạng đầu ra

Đừng chỉ yêu cầu mỗi điểm số. Hãy yêu cầu mô hình liệt kê cả điểm mạnh, điểm yếu và lập luận đi kèm với điểm số. Cách này giúp ngăn mô hình mặc định cho các điểm trung bình như 6 và buộc nó phải đánh giá kỹ lưỡng hơn.

## Tích hợp bộ chấm điểm vào quy trình làm việc

Khi đã có hàm chấm điểm, bạn hãy tích hợp nó vào trình chạy test case:

```
def run_test_case(test_case):
    output = run_prompt(test_case)

    # Call the model grader
    model_grade = grade_by_model(test_case, output)
    score = model_grade["score"]
    reasoning = model_grade["reasoning"]

    return {
        "output": output,
        "test_case": test_case,
        "score": score,
        "reasoning": reasoning
    }
```

Sau khi chạy xong toàn bộ các test case, hãy tính điểm trung bình để có được một chỉ số khách quan đánh giá hiệu quả của prompt:

```
from statistics import mean

def run_eval(dataset):
    results = []
    for test_case in dataset:
        result = run_test_case(test_case)
        results.append(result)

    average_score = mean([result["score"] for result in results])
    print(f"Average score: {average_score}")

    return results
```

Điều này mang lại cho bạn một con số cụ thể để tập trung cải thiện. Dù model grader đôi khi có thể hơi thất thường và sẽ hiệu quả hơn nếu được hướng dẫn rõ ràng hơn, chúng vẫn cung cấp một điểm khởi đầu để đánh giá khách quan, giúp bạn liên tục lặp lại và nâng cấp.

#### Tải xuống

- [001_prompt_evals_grader.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289168) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Phần tiếp theo mà chúng ta sẽ triển khai trong quy trình đánh giá (eval) prompt là một hệ thống chấm điểm. Nhắc lại một chút, grader sẽ nhận đầu ra từ mô hình của chúng ta, và kỳ vọng là grader sẽ trả về một loại tín hiệu khách quan nào đó. Đó có thể là một con số hoặc giá trị đúng/sai — thực ra là bất cứ thứ gì, nhưng rất phổ biến và thường gặp nhất là một con số đầu ra từ 1 đến 10, trong đó 10 nghĩa là đầu ra có chất lượng rất cao và 1 nghĩa là chất lượng rất thấp. Một lần nữa, đây không phải là quy định bắt buộc. Chúng ta không nhất thiết phải lấy ra con số từ các grader này, nhưng đó là cách làm rất phổ biến mà bạn sẽ thấy thường xuyên. Có ba loại grader khác nhau mà chúng ta sẽ thảo luận trong video này: code, model và human. Trước tiên hãy cùng tìm hiểu xem grader dựa trên code là gì.

**[00:43]** Với code-based grader (bộ chấm điểm dựa trên mã), chúng ta sẽ lấy đầu ra từ mô hình và đưa vào một đoạn mã do bạn và tôi viết. Bên trong đoạn mã này, ta có thể thực hiện gần như mọi kiểu kiểm tra tự động nào mà bạn có thể hình dung. Chẳng hạn, ta có thể xác minh để đảm bảo đầu ra của mô hình không quá dài hoặc quá ngắn. Ta có thể kiểm tra xem đầu ra có chứa hoặc không chứa một số từ nhất định hay không. Nếu mô hình trả về JSON hoặc mã nguồn, ta có thể kiểm tra cú pháp tự động, thậm chí thực hiện các bước kiểm tra phức tạp hơn như tính điểm dễ đọc (readability score) để đảm bảo văn bản sinh ra có mức độ đọc hiểu phù hợp với trường hợp sử dụng cụ thể của mình. Yêu cầu duy nhất ở đây là khi chạy đoạn mã này, ta phải trả về một dạng tín hiệu thực tế có thể dùng được. Và như đã nói, thông thường đó sẽ là một con số từ 1 đến 10, nhưng đây không phải là yêu cầu bắt buộc.

**[01:28]** Loại grader tiếp theo mà bạn sẽ gặp rất thường xuyên là model grader. Đây là cách chúng ta lấy đầu ra từ lần gọi mô hình ban đầu — tức là lần gọi mà chúng ta đã thực hiện — rồi đưa nó vào một mô hình bổ sung khác. Như vậy đây là một API request khác. Khi dùng model grader, chúng ta có được sự linh hoạt cực kỳ lớn. Chúng ta có thể yêu cầu mô hình đánh giá phản hồi dựa trên chất lượng chung, mức độ tuân thủ hướng dẫn trong prompt, hay tính đầy đủ của phản hồi — thực tế là gần như bất kỳ tiêu chí nào bạn có thể nghĩ ra. Một lần nữa, yêu cầu thực sự duy nhất ở đây là mô hình phải trả về cho chúng ta một tín hiệu khách quan rõ ràng, thường là một con số từ 1 đến 10. Và cuối cùng là chấm điểm thủ công bởi con người (human-based grading). Với phương pháp này, chúng ta lấy toàn bộ đầu ra từ mô hình rồi đưa cho một người thật xem xét. Người này sẽ chịu trách nhiệm đánh giá các phản hồi đó theo một cách thức nhất định. Như bạn có thể hình dung, con người rất linh hoạt, nên chúng ta có thể yêu cầu họ đánh giá phản hồi theo hầu như bất kỳ phương thức hay chỉ số nào mà bạn có thể nghĩ tới.

**[02:23]** Nhược điểm lớn duy nhất của việc chấm điểm bởi con người là nó thường tốn rất nhiều thời gian, và chắc chắn là một công việc khá nhàm chán. Giờ thì dù bạn đang sử dụng kiểu chấm điểm nào, bạn đều cần quyết định trước các tiêu chí đánh giá của mình là gì. Nói cách khác, bạn sẽ tập trung vào chính xác những khía cạnh nào của các phản hồi này? Đối với trường hợp sử dụng cụ thể của chúng ta, tôi đã chốt lại ba tiêu chí đánh giá khác nhau. Trước hết, tôi nghĩ chúng ta nên đánh giá các phản hồi để đảm bảo chỉ nhận về Python, JSON hoặc biểu thức chính quy (regular expression) mà không có thêm bất kỳ lời giải thích nào do Claude đưa vào. Thứ hai, bất cứ khi nào nhận được Python, JSON hay regex đó, chúng ta cần đảm bảo nó có cú pháp hợp lệ để không có lỗi đánh máy hay vấn đề tương tự bên trong. Và cuối cùng, chúng ta nên kiểm tra mức độ bám sát yêu cầu tổng thể, đảm bảo mô hình giải quyết rõ ràng nhiệm vụ của người dùng và trả lời bằng đoạn code nhìn chung là chính xác, không chứa lỗi nghiêm trọng hay sai sót về mặt logic. Trong ba tiêu chí đánh giá này, tôi nghĩ chúng ta có thể đánh giá hai tiêu chí đầu bằng code grader. Như vậy,

**[03:26]** ta có thể đánh giá định dạng và đảm bảo mình nhận được đúng mã Python, JSON hoặc regex bằng chính mã nguồn. Ta cũng có thể kiểm tra cú pháp của đoạn mã đó bằng cách viết thêm mã kiểm tra. Cuối cùng, với câu trả lời tổng thể và việc đảm bảo câu hỏi của người dùng đã được giải đáp rõ ràng, việc xử lý qua một model grader sẽ phù hợp hơn nhờ tính linh hoạt của nó. Được rồi, hãy bắt đầu triển khai model grader trước, vì tin hay không thì đây có thể là phần dễ ghép lại nhất. Trước tiên, tôi sẽ quay lại notebook của mình. Tôi sẽ tìm phần to-do mà chúng ta đã đặt ngay bên trong hàm run_test_case. Sau đó, ngay phía trên ô đó, tôi sẽ thêm một ô mới chứa hàm mà tôi đặt tên là grade_by_model. Và tôi giả định rằng mình sẽ truyền vào dictionary test_case.

**[04:17]** Hãy nhớ rằng dictionary test_case về cơ bản chính là những đối tượng ngay đây. Mỗi giá trị trong bộ dữ liệu này chính là một test case của chúng ta. Tôi cũng sẽ truyền vào đầu ra từ lệnh gọi mô hình ban đầu. Và bên trong hàm này, về cơ bản chúng ta sẽ gọi tới một mô hình và yêu cầu nó chấm điểm đầu ra đó. Vì thế, ta thường sẽ viết một prompt khá dài. Một lần nữa, để tiết kiệm chút thời gian, tôi sẽ sao chép và dán sẵn một prompt vào đây. Xong rồi, tôi dán nó vào nhé. Đúng là nó hơi dài một chút, nhưng đây gần như là mức tối thiểu mà chúng ta cần. Prompt này sẽ thiết lập một vai trò. Tiếp đó, nó yêu cầu rất rõ ràng để mô hình đánh giá một phương án do AI tạo ra. Sau đó, chúng ta sẽ in ra tác vụ, rồi liệt kê phương án mà mô hình đã tạo. Cuối cùng, ta cung cấp một số chỉ dẫn về cách phản hồi chính xác. Trong trường hợp cụ thể này, tôi yêu cầu mô hình đưa ra danh sách các điểm mạnh và điểm yếu của phương án do AI tạo ra

**[05:19]** giải pháp, kèm theo một số lập luận đằng sau đó và điểm số thực tế. Giờ thì chúng ta có thể chỉ yêu cầu mỗi điểm số thôi, nhưng nếu làm vậy, bạn sẽ thấy rất thường xuyên mình chỉ nhận được điểm 6. Tức là nếu bạn không yêu cầu thêm điểm mạnh, điểm yếu hay phần lập luận nào, bạn sẽ rất hay nhận được những mức điểm lưng chừng vì model kiểu như mặc định: ừm, có thể tốt hơn mà cũng có thể tệ hơn, thôi cho 6 điểm vậy. Bằng cách yêu cầu model đưa ra lập luận, điểm mạnh và điểm yếu, bạn thực sự buộc nó phải tập trung phân tích và chốt một mức điểm cụ thể hơn. Vậy là giờ đã có prompt ở đây, mình sẽ gọi model chấm điểm bổ sung. Ngay bên dưới nó, mình lại tạo một danh sách `messages`.

**[06:01]** Tôi sẽ thêm vào một user message. Sau đó, vì kết quả trả về là JSON, chúng ta một lần nữa cần đảm bảo trích xuất nó thật gọn gàng bằng cách dùng một assistant message điền sẵn (pre-filled) và một stop sequence. Vì vậy, ta sẽ thêm một assistant message với `json` JSON, rồi nhận về chuỗi eval_text, và gọi chat_with_messages cùng một stop sequence hay stop_sequences, một lần nữa là thẻ đóng `json`. Lúc này, eval_text sẽ là một đối tượng JSON có cấu trúc như thế này. Vậy nên tôi sẽ phân tích cú pháp nó và trả về luôn: return json.loads với eval_text.

**[06:53]** Được rồi, đó chính là model grader của chúng ta. Để bắt đầu thì chỉ cần chừng đó thôi. Giờ thì ta cần đảm bảo mình thực sự gọi bộ chấm điểm này. Để gọi nó, tôi sẽ kéo xuống phần to-do ngay đây. Tôi sẽ thay thế score bằng model_grade, và giá trị này sẽ lấy từ hàm grade_by_model của chúng ta. Hãy nhớ rằng ta phải truyền vào test_case cùng với đầu ra thực tế khi chạy prompt. Từ kết quả đó, ta sẽ lấy ra score từ model_grade. Đồng thời, từ dictionary được trả về đó, tôi cũng sẽ trích xuất phần reasoning (lập luận) đằng sau điểm số. Bên trong dictionary model_grade trả về này cũng sẽ có danh sách strengths (điểm mạnh) và weaknesses (điểm yếu). Bạn hoàn toàn có thể trích xuất thêm các phần đó nếu muốn, nhưng ở đây tôi sẽ giữ cho ví dụ gọn gàng hơn một chút. Tôi sẽ lấy score và reasoning rồi đưa vào dictionary đầu ra cuối cùng này. Vậy nên tôi sẽ thêm một vài khóa ở đây là score. Ồ, tôi đã có sẵn score ngay kia rồi. Tôi nhầm chút.

**[07:58]** Tôi không cần dòng đó, nhưng tôi cần reasoning, và giá trị của nó sẽ là reasoning. Được rồi, trông ổn đấy. Giờ tôi cần đảm bảo chạy các ô này. Tôi sẽ chạy ô đó, cập nhật run_test_case, rồi chạy lại phần đánh giá thực tế của mình. Quá trình này sẽ mất một lúc để hoàn tất. Với tôi thì lần này mất khoảng 22 giây. Giờ nếu tôi in các kết quả đó ra, hãy xem ta nhận được gì. Tôi đã có đầu ra được tạo ngay đây. Nếu cuộn xuống một chút, tôi có thể xem điểm số do mô hình chấm cùng một số lập luận đằng sau điểm số đó. Trong trường hợp này, tôi được 8 điểm. Không tệ chút nào. Và đây là lý do tại sao tôi được 8 điểm. Nếu tiếp tục kéo xuống, trường hợp tiếp theo được 7 điểm. Và cuối cùng, tôi được 6 điểm. Vậy việc cuối cùng chúng ta có thể muốn làm ở đây là lấy tất cả các điểm số này cộng lại, tính trung bình và in kết quả đó ra.

**[08:54]** Như vậy chúng ta có được một điểm số cuối cùng rất khách quan, cho biết prompt hiện tại đang hoạt động tốt đến đâu. Để tính trung bình toàn bộ các điểm này và in kết quả ra, tôi sẽ tìm hàm run_eval ngay đây. Tôi sẽ tính điểm trung bình bằng một biểu thức comprehension là result['score'] for result in results, rồi bọc nó trong lời gọi hàm mean. Sau đó, tôi sẽ import hàm mean từ gói statistics. Một bước cuối cùng nữa: hãy đảm bảo chúng ta thực sự in điểm trung bình đó ra. Ta sẽ viết print("Average score: " + str(average_score)) như thế này. Được rồi, giờ tôi sẽ chạy đoạn mã này thêm một lần nữa để chắc chắn mọi thứ hoạt động đúng như mong đợi. Sau khi chạy xong, tôi thấy mình nhận được điểm trung bình thực tế là 7.33. Và một lần nữa, điều này cuối cùng cũng mang lại cho ta một chỉ số khách quan thực thụ. Đúng là nó được chấm bởi một mô hình đôi khi có thể hơi thất thường một chút.

**[09:54]** Và có lẽ chúng ta có thể đưa ra hướng dẫn rõ ràng hơn về cách chấm điểm, nhưng ít nhất ta đã có một điểm số để bắt đầu tập trung theo dõi và tìm cách cải thiện.
