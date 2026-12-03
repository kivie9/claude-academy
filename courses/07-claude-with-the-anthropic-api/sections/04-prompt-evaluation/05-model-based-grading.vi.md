# 4.5 — Chấm điểm dựa trên mô hình

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 4:** Đánh giá prompt
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287742
- **Bản tiếng Anh gốc:** [`05-model-based-grading.en.md`](./05-model-based-grading.en.md)

---

Khi xây dựng quy trình đánh giá (eval) prompt, các hệ thống chấm điểm sẽ cung cấp tín hiệu khách quan về chất lượng đầu ra. Một bộ chấm điểm (**grader**) nhận đầu ra của mô hình và trả về phản hồi có thể đo lường — thường là một con số từ 1 đến 10, trong đó 10 thể hiện chất lượng cao và 1 thể hiện chất lượng kém.

## Các loại Grader

Có ba hướng tiếp cận chính để chấm điểm đầu ra của mô hình:

- **Code grader** - Đánh giá đầu ra tự động bằng logic lập trình tùy chỉnh

- **Model grader** - Dùng một mô hình AI khác để đánh giá chất lượng

- **Human grader** - Nhờ con người xem xét và chấm điểm thủ công đầu ra

### Code Grader

Code grader cho phép bạn triển khai bất kỳ phép kiểm tra tự động nào mà bạn có thể nghĩ ra. Các cách dùng phổ biến bao gồm:

- Kiểm tra độ dài đầu ra

- Xác minh đầu ra có hoặc không chứa những từ nhất định

- Kiểm tra tính hợp lệ về cú pháp cho JSON, Python hoặc regex

- Chấm điểm mức độ dễ đọc (readability)

Yêu cầu duy nhất là đoạn code của bạn phải trả về một tín hiệu hữu ích nào đó — thường là một con số từ 1 đến 10.

### Model Grader

Model grader đưa đầu ra ban đầu của bạn vào một lời gọi API khác để đánh giá. Cách tiếp cận này mang lại sự linh hoạt rất lớn khi cần đánh giá:

- Chất lượng phản hồi

- Mức độ tuân thủ hướng dẫn

- Tính đầy đủ

- Tính hữu ích

- Độ an toàn

### Human Grader

Human grader mang lại mức độ linh hoạt cao nhất nhưng tốn thời gian và dễ gây mệt mỏi. Phương pháp này hữu ích để đánh giá:

- Chất lượng phản hồi tổng thể

- Tính toàn diện

- Chiều sâu nội dung

- Sự súc tích

- Mức độ liên quan

## Xác định tiêu chí đánh giá

Trước khi triển khai bất kỳ grader nào, bạn cần có các tiêu chí đánh giá rõ ràng. Với một prompt sinh code, bạn có thể tập trung vào:

- **Định dạng (Format)** - Chỉ được trả về Python, JSON hoặc Regex mà không kèm giải thích

- **Cú pháp hợp lệ (Valid Syntax)** - Đoạn code tạo ra phải có cú pháp hợp lệ

- **Hoàn thành đúng yêu cầu (Task Following)** - Phản hồi phải giải quyết trực tiếp yêu cầu của người dùng bằng code chính xác

Hai tiêu chí đầu hoạt động rất tốt với code grader, trong khi tiêu chí hoàn thành đúng yêu cầu phù hợp hơn với model grader nhờ tính linh hoạt của nó.

## Triển khai Model Grader

Dưới đây là cách xây dựng một hàm model grader:

```
def grade_by_model(test_case, output):
 # Create evaluation prompt
 eval_prompt = """
 You are an expert code reviewer. Evaluate this AI-generated solution.

 Task: {task}
 Solution: {solution}

 Provide your evaluation as a structured JSON object with:
 - "strengths": An array of 1-3 key strengths
 - "weaknesses": An array of 1-3 key areas for improvement
 - "reasoning": A concise explanation of your assessment
 - "score": A number between 1-10
 """

 messages = []
 add_user_message(messages, eval_prompt)
 add_assistant_message(messages, "```json")

 eval_text = chat(messages, stop_sequences=["```"])
 return json.loads(eval_text)

```

`

Điểm mấu chốt là yêu cầu mô hình nêu ra điểm mạnh, điểm yếu và lập luận đi kèm với điểm số. Nếu thiếu ngữ cảnh này, các mô hình có xu hướng mặc định chấm điểm ở mức trung bình khoảng 6.

Tích hợp chấm điểm vào quy trình làm việc của bạn

Cập nhật trình chạy test case của bạn để gọi grader:

```
def run_test_case(test_case):
 output = run_prompt(test_case)

 # Grade the output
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

Cuối cùng, tính điểm trung bình trên toàn bộ các test case:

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

Điều này cung cấp cho bạn một chỉ số khách quan để theo dõi khi tinh chỉnh prompt qua từng vòng lặp. Dù model grader đôi khi có thể hơi thất thường, chúng vẫn tạo ra một mức chuẩn nhất quán để đo lường mức độ cải thiện.
 ` `
 ` `

Tải xuống

001_prompt_evals_grader.ipynb

`

---

## Phụ đề / Lời giảng Video

**[00:00]** Phần tiếp theo mà chúng ta sẽ triển khai trong quy trình đánh giá (eval) prompt là một hệ thống chấm điểm. Nhắc lại một chút, grader sẽ nhận đầu ra từ mô hình của chúng ta, và kỳ vọng là grader sẽ trả về một loại tín hiệu khách quan nào đó. Đó có thể là một con số hoặc giá trị đúng/sai — thực ra là bất cứ thứ gì, nhưng rất phổ biến và thường gặp nhất là một con số đầu ra từ 1 đến 10, trong đó 10 nghĩa là đầu ra có chất lượng rất cao và 1 nghĩa là chất lượng rất thấp. Một lần nữa, đây không phải là quy định bắt buộc. Chúng ta không nhất thiết phải lấy ra con số từ các grader này, nhưng đó là cách làm rất phổ biến mà bạn sẽ thấy thường xuyên. Có ba loại grader khác nhau mà chúng ta sẽ thảo luận trong video này: code, model và human. Trước tiên hãy cùng tìm hiểu xem grader dựa trên code là gì.

**[00:43]** Với code grader, chúng ta sẽ lấy đầu ra từ mô hình và đưa nó vào một đoạn code do chính chúng ta viết. Bên trong đoạn code này, chúng ta có thể thực hiện hầu như bất kỳ phép kiểm tra tự động nào có thể nghĩ ra. Chẳng hạn, chúng ta có thể kiểm tra để chắc chắn đầu ra của mô hình không quá dài hay quá ngắn, hoặc đảm bảo đầu ra có hay không chứa một số từ nhất định. Nếu đang trả về JSON hoặc code, chúng ta có thể kiểm tra tính hợp lệ của cú pháp bằng code, thậm chí thực hiện các bước kiểm tra phức tạp hơn như tính điểm độ dễ đọc (readability score) để đảm bảo văn bản tạo ra phù hợp với trình độ đọc của trường hợp sử dụng cụ thể. Yêu cầu duy nhất ở đây là khi chạy đoạn code này, chúng ta trả về được một tín hiệu thực tế có thể sử dụng. Và một lần nữa, thông thường đó sẽ là một con số từ 1 đến 10, nhưng không bắt buộc phải như vậy.

**[01:28]** Loại grader tiếp theo mà bạn sẽ gặp rất thường xuyên là model grader. Đây là cách chúng ta lấy đầu ra từ lần gọi mô hình ban đầu — tức là lần gọi mà chúng ta đã thực hiện — rồi đưa nó vào một mô hình bổ sung khác. Như vậy đây là một API request khác. Khi dùng model grader, chúng ta có được sự linh hoạt cực kỳ lớn. Chúng ta có thể yêu cầu mô hình đánh giá phản hồi dựa trên chất lượng chung, mức độ tuân thủ hướng dẫn trong prompt, hay tính đầy đủ của phản hồi — thực tế là gần như bất kỳ tiêu chí nào bạn có thể nghĩ ra. Một lần nữa, yêu cầu thực sự duy nhất ở đây là mô hình phải trả về cho chúng ta một tín hiệu khách quan rõ ràng, thường là một con số từ 1 đến 10. Và cuối cùng là chấm điểm thủ công bởi con người (human-based grading). Với phương pháp này, chúng ta lấy toàn bộ đầu ra từ mô hình rồi đưa cho một người thật xem xét. Người này sẽ chịu trách nhiệm đánh giá các phản hồi đó theo một cách thức nhất định. Như bạn có thể hình dung, con người rất linh hoạt, nên chúng ta có thể yêu cầu họ đánh giá phản hồi theo hầu như bất kỳ phương thức hay chỉ số nào mà bạn có thể nghĩ tới.

**[02:23]** Nhược điểm lớn duy nhất của việc chấm điểm bởi con người là nó thường tốn rất nhiều thời gian, và chắc chắn là một công việc khá nhàm chán. Giờ thì dù bạn đang sử dụng kiểu chấm điểm nào, bạn đều cần quyết định trước các tiêu chí đánh giá của mình là gì. Nói cách khác, bạn sẽ tập trung vào chính xác những khía cạnh nào của các phản hồi này? Đối với trường hợp sử dụng cụ thể của chúng ta, tôi đã chốt lại ba tiêu chí đánh giá khác nhau. Trước hết, tôi nghĩ chúng ta nên đánh giá các phản hồi để đảm bảo chỉ nhận về Python, JSON hoặc biểu thức chính quy (regular expression) mà không có thêm bất kỳ lời giải thích nào do Claude đưa vào. Thứ hai, bất cứ khi nào nhận được Python, JSON hay regex đó, chúng ta cần đảm bảo nó có cú pháp hợp lệ để không có lỗi đánh máy hay vấn đề tương tự bên trong. Và cuối cùng, chúng ta nên kiểm tra mức độ bám sát yêu cầu tổng thể, đảm bảo mô hình giải quyết rõ ràng nhiệm vụ của người dùng và trả lời bằng đoạn code nhìn chung là chính xác, không chứa lỗi nghiêm trọng hay sai sót về mặt logic. Trong ba tiêu chí đánh giá này, tôi nghĩ chúng ta có thể đánh giá hai tiêu chí đầu bằng code grader. Như vậy,

**[03:26]** chúng ta có thể đánh giá định dạng và đảm bảo nhận về đúng Python, JSON hoặc regex bằng code. Chúng ta cũng có thể kiểm tra cú pháp của đoạn code đó bằng... ừm, thêm code nữa. Và cuối cùng, phản hồi tổng thể cũng như việc đảm bảo câu hỏi của người dùng được giải quyết rõ ràng sẽ phù hợp hơn nếu xử lý bằng model grader nhờ sự linh hoạt của nó. Được rồi, hãy bắt đầu triển khai model grader trước, bởi vì tin hay không thì đây có thể lại là phần dễ dựng nhất. Trước tiên tôi sẽ quay lại notebook của mình, tìm đến phần việc cần làm mà chúng ta đã đặt sẵn ngay bên trong hàm run test case. Sau đó ngay phía trên ô (cell) đó, tôi sẽ thêm một ô mới chứa một hàm mà tôi sẽ đặt tên là grade by model. Và tôi giả định rằng mình sẽ truyền vào từ điển (dictionary) test case của chúng ta.

**[04:17]** Hãy nhớ rằng, từ điển test case về cơ bản chính là các đối tượng ngay tại đây — từng giá trị trong tập dữ liệu này chính là các test case của chúng ta. Tôi cũng sẽ truyền vào đầu ra từ lần gọi mô hình ban đầu. Sau đó bên trong hàm này, về cơ bản chúng ta sẽ gọi đến một mô hình và yêu cầu nó chấm điểm đầu ra đó. Với việc này, chúng ta thường phải viết một prompt khá dài. Và một lần nữa, để tiết kiệm chút thời gian, tôi sẽ sao chép và dán sẵn một prompt vào đây. Nào, tôi sẽ dán đoạn này vào. Và đúng là nó hơi dài một chút, nhưng đây gần như là mức tối thiểu mà chúng ta cần. Prompt này sẽ thiết lập một vai trò, sau đó yêu cầu thật rõ ràng để mô hình đánh giá một giải pháp do AI tạo ra. Tiếp theo chúng ta sẽ in ra nhiệm vụ, rồi liệt kê giải pháp đã được mô hình tạo ra, và sau đó đưa ra một số chỉ dẫn cụ thể về cách phản hồi. Trong trường hợp cụ thể này, tôi yêu cầu mô hình cung cấp cho tôi danh sách các điểm mạnh và điểm yếu của giải pháp do AI tạo ra đó.

**[05:19]** giải pháp, kèm theo một số lập luận đằng sau đó và điểm số thực tế. Giờ thì chúng ta có thể chỉ yêu cầu mỗi điểm số thôi, nhưng nếu làm vậy, bạn sẽ thấy rất thường xuyên mình chỉ nhận được điểm 6. Tức là nếu bạn không yêu cầu thêm điểm mạnh, điểm yếu hay phần lập luận nào, bạn sẽ rất hay nhận được những mức điểm lưng chừng vì model kiểu như mặc định: ừm, có thể tốt hơn mà cũng có thể tệ hơn, thôi cho 6 điểm vậy. Bằng cách yêu cầu model đưa ra lập luận, điểm mạnh và điểm yếu, bạn thực sự buộc nó phải tập trung phân tích và chốt một mức điểm cụ thể hơn. Vậy là giờ đã có prompt ở đây, mình sẽ gọi model chấm điểm bổ sung. Ngay bên dưới nó, mình lại tạo một danh sách `messages`.

**[06:01]** Mình sẽ thêm vào một user message. Và vì ở đây chúng ta sẽ nhận lại dữ liệu JSON, một lần nữa chúng ta cần đảm bảo trích xuất nó thật gọn gàng bằng cách dùng một assistant message điền sẵn (pre-filled) và một stop sequence. Vì thế chúng ta sẽ thêm một assistant message với `json` JSON, rồi mình sẽ nhận lại một đoạn `eval text`, và chúng ta gọi `chat` với `messages` cùng stop sequence (hay `stop_sequences`) một lần nữa là thẻ đóng `json`. Giờ thì đoạn `eval text` này sẽ là một JSON object có cấu trúc như ngay tại đây. Vì vậy mình sẽ parse nó và trả về luôn: trả về `json.loads` với `eval text`.

**[06:53]** Được rồi, đó chính là bộ chấm điểm bằng model (model grader) của chúng ta. Để bắt đầu thì thực sự chỉ cần chừng đó thôi. Bây giờ chúng ta cần đảm bảo gọi thực tế bộ chấm điểm này. Để gọi nó, mình sẽ xuống phần TODO ngay đây. Mình sẽ thay `score` bằng `model grade`, giá trị này sẽ lấy từ hàm `grade by model`. Và nhớ là chúng ta phải truyền vào `test case`, cùng với đầu ra từ việc chạy prompt thực tế. Sau đó từ đây, chúng ta sẽ lấy `score` từ `model grade`. Mình cũng sẽ trích xuất phần lập luận (`reasoning`) đằng sau điểm số từ dictionary được trả về đó. Bên trong dictionary `model grade` mà chúng ta trả về cũng sẽ có danh sách điểm mạnh và điểm yếu (`strengths` và `weaknesses`). Bạn hoàn toàn có thể trích xuất thêm những phần đó nếu muốn, nhưng mình sẽ giữ cho ví dụ này gọn hơn một chút. Mình sẽ lấy `score` và `reasoning` rồi đưa vào dictionary đầu ra cuối cùng này. Vậy nên mình sẽ thêm vào đây một vài key bổ sung là `score`. Ồ, mình đã có sẵn `score` ở ngay đó rồi. Mình nhầm chút.

**[07:58]** Mình không cần cái đó nữa, mà cần `reasoning`, và giá trị của nó sẽ là `reasoning`. Rồi, trông ổn rồi đấy. Bây giờ mình sẽ chạy các cell này. Mình sẽ chạy cell đó để cập nhật `run test case`, rồi chạy lại phần eval thực tế của mình. Việc này sẽ mất một lúc để hoàn tất; với mình lần này mất khoảng 22 giây. Và giờ nếu in các kết quả đó ra, hãy xem chúng ta nhận được gì. Mình đã có đầu ra được tạo ở đây. Nếu cuộn xuống một chút, mình có thể xem điểm số do model chấm cùng với phần lập luận đằng sau mức điểm đó. Trong trường hợp này, mình nhận được điểm 8. Không tệ chút nào, và đây là lý do tại sao đạt được điểm 8. Kéo xuống tiếp thì mẫu tiếp theo được điểm 7, và cuối cùng là điểm 6. Vậy việc cuối cùng chúng ta có lẽ sẽ muốn làm ở đây là lấy tất cả các điểm này, cộng lại, tính trung bình và in kết quả đó ra.

**[08:54]** Như vậy chúng ta sẽ có một điểm số cuối cùng thật khách quan để biết prompt hiện tại đang hoạt động tốt đến đâu. Để tính trung bình toàn bộ các điểm này và in kết quả ra, mình sẽ tìm đến hàm `run eval` ngay tại đây. Mình sẽ tính điểm trung bình bằng một comprehension lấy điểm của từng `result` trong `results`, rồi bọc nó trong lời gọi hàm `mean`, sau đó import hàm `mean` từ gói `statistics`. Một bước cuối cùng nữa: hãy đảm bảo chúng ta thực sự in điểm trung bình đó ra bằng lệnh `print` cho `average score` như thế này. Rồi, giờ mình sẽ chạy đoạn code này thêm một lần nữa để chắc chắn mọi thứ hoạt động đúng như mong đợi. Sau khi chạy xong, mình thấy đúng là nhận được điểm trung bình 7.33. Và một lần nữa, điều này cuối cùng cũng mang lại cho chúng ta một chỉ số khách quan thực sự. Đúng là nó được chấm bởi một model đôi khi có thể hơi thất thường một chút.

**[09:54]** Và có lẽ chúng ta có thể đưa ra hướng dẫn rõ ràng hơn về cách chấm điểm, nhưng ít nhất giờ đã có một con số để bắt đầu tập trung theo dõi và tìm cách cải thiện.
