# 3.5 — Chấm điểm dựa trên mô hình

- **Khóa học:** Claude với Amazon Bedrock · **Chương 3:** Đánh giá prompt
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276738
- **Bản tiếng Anh gốc:** [`05-model-based-grading.en.md`](./05-model-based-grading.en.md)

---

Khi xây dựng quy trình đánh giá (eval) prompt, các bộ chấm điểm (grader) sẽ cung cấp những tín hiệu khách quan về chất lượng đầu ra. Một grader nhận đầu ra của mô hình và trả về một dạng phản hồi có thể đo lường được — thường là một con số từ 1-10, trong đó 10 thể hiện chất lượng cao và 1 thể hiện chất lượng kém.

## Các loại Grader

Có ba hướng tiếp cận chính để chấm điểm đầu ra của mô hình:

- Code grader - Đánh giá đầu ra bằng mã nguồn thông qua logic tùy chỉnh

- Model grader - Sử dụng một mô hình AI khác để đánh giá chất lượng

- Human grader - Để con người trực tiếp xem xét và chấm điểm đầu ra theo cách thủ công

### Code Grader

Code grader cho phép bạn triển khai bất kỳ phép kiểm tra tự động nào mà bạn có thể nghĩ ra. Các cách dùng phổ biến bao gồm:

- Kiểm tra độ dài đầu ra

- Xác minh đầu ra có hoặc không chứa những từ nhất định

- Kiểm tra tính hợp lệ về cú pháp cho JSON, Python hoặc regex

- Chấm điểm mức độ dễ đọc (readability)

Yêu cầu duy nhất là mã nguồn của bạn phải trả về một tín hiệu có thể đo lường được khi chạy.

### Model Grader

Model grader thực hiện thêm một yêu cầu API để đánh giá đầu ra ban đầu. Cách tiếp cận này mang lại sự linh hoạt rất lớn khi đánh giá:

- Chất lượng phản hồi

- Mức độ tuân thủ hướng dẫn

- Tính đầy đủ

- Tính hữu ích

- Độ an toàn

### Human Grader

Human grader mang lại mức độ linh hoạt cao nhất nhưng lại tốn nhiều thời gian và khá nhàm chán. Phương pháp này hữu ích khi đánh giá:

- Chất lượng phản hồi tổng thể

- Tính toàn diện

- Chiều sâu nội dung

- Sự súc tích

- Mức độ liên quan

## Xác định tiêu chí đánh giá

Trước khi triển khai bất kỳ grader nào, bạn cần có các tiêu chí đánh giá rõ ràng. Với một prompt sinh code, bạn có thể tập trung vào:

- Định dạng (Format) - Chỉ được trả về Python, JSON hoặc Regex mà không kèm theo giải thích

- Cú pháp hợp lệ (Valid Syntax) - Mã nguồn được tạo ra phải có cú pháp hợp lệ

- Tuân thủ tác vụ (Task Following) - Phản hồi phải giải quyết trực tiếp yêu cầu của người dùng bằng mã nguồn chính xác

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

Điểm mấu chốt là yêu cầu mô hình nêu ra điểm mạnh, điểm yếu và lập luận đi kèm với điểm số. Nếu thiếu ngữ cảnh này, các mô hình có xu hướng mặc định chấm điểm ở mức trung bình khoảng 6.

## Tích hợp Grader

Cập nhật hàm test case của bạn để sử dụng model grader:

```
def run_test_case(test_case):
output = run_prompt(test_case)

# Get model evaluation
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

## Tính điểm trung bình

Để có được chỉ số hiệu năng tổng thể, hãy tính điểm trung bình trên toàn bộ các test case:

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

Điều này mang lại cho bạn một chỉ số cụ thể và khách quan để theo dõi hiệu năng của prompt theo thời gian. Dù model grader đôi khi có thể thiếu nhất quán, chúng vẫn cung cấp một điểm khởi đầu vững chắc để đo lường và cải thiện prompt của bạn một cách có hệ thống.

``

``

---

## Phụ đề / Lời giảng Video

**[00:00]** Tiếp theo, chúng ta sẽ triển khai một hệ thống chấm điểm bên trong quy trình đánh giá (eval) prompt của mình. Xin nhắc lại, một grader sẽ nhận đầu ra từ mô hình của chúng ta, và kỳ vọng là grader sẽ trả về một dạng tín hiệu khách quan nào đó. Tín hiệu này có thể là một con số hoặc giá trị đúng/sai — thực tế có thể là bất kỳ dạng gì, nhưng rất phổ biến và thường gặp nhất là một con số từ 1 đến 10, trong đó 10 nghĩa là đầu ra có chất lượng rất cao, còn 1 nghĩa là đầu ra có chất lượng rất thấp. Một lần nữa, đây không phải là yêu cầu bắt buộc. Chúng ta không nhất thiết phải lấy ra con số từ các grader này, nhưng đó là cách làm rất phổ biến mà bạn sẽ thường xuyên bắt gặp. Trong video này, chúng ta sẽ thảo luận về ba loại grader khác nhau: code, model và human. Trước tiên, hãy cùng tìm hiểu xem code-based grader là gì nhé.

**[00:42]** Với code-based grader, chúng ta sẽ lấy đầu ra từ mô hình và đưa vào một đoạn mã nguồn do chính bạn và tôi viết. Bên trong đoạn mã này, chúng ta có thể thực hiện gần như mọi kiểu kiểm tra tự động mà bạn có thể hình dung. Chẳng hạn, chúng ta có thể xác minh để đảm bảo đầu ra của mô hình không quá dài hoặc quá ngắn. Chúng ta có thể kiểm tra xem đầu ra có chứa hoặc không chứa những từ nhất định nào đó hay không. Nếu đầu ra là JSON hoặc mã nguồn, chúng ta có thể kiểm tra tính hợp lệ của cú pháp theo cách tự động. Thậm chí, chúng ta còn có thể thực hiện các bước kiểm tra phức tạp hơn như triển khai điểm mức độ dễ đọc (readability score), để đảm bảo văn bản được tạo ra phù hợp với trình độ đọc hiểu cho trường hợp sử dụng cụ thể của mình. Yêu cầu duy nhất ở đây là khi chạy đoạn mã này, nó phải trả về một dạng tín hiệu thực tế mà chúng ta có thể sử dụng. Và một lần nữa, tín hiệu đó thường là một con số từ 1 đến 10, nhưng đây không phải là yêu cầu cứng nhắc.

**[01:28]** Loại grader tiếp theo mà bạn sẽ rất thường thấy là model-based grader. Với cách này, chúng ta lấy đầu ra từ lần gọi mô hình ban đầu — tức là lần gọi mà chúng ta đã thực hiện — rồi đưa nó vào một mô hình khác. Như vậy, đây là một yêu cầu API bổ sung. Khi sử dụng model grader, chúng ta có được sự linh hoạt vô cùng lớn. Chúng ta có thể yêu cầu mô hình đánh giá một phản hồi dựa trên chất lượng tổng thể, mức độ tuân thủ hướng dẫn trong prompt, tính đầy đủ của phản hồi, hoặc gần như bất kỳ tiêu chí nào bạn có thể nghĩ ra. Một lần nữa, yêu cầu thực sự duy nhất ở đây là mô hình phải trả về cho chúng ta một dạng tín hiệu khách quan rõ ràng, thường là một con số từ 1 đến 10. Và cuối cùng là phương pháp chấm điểm dựa trên con người (human-based grading). Với phương pháp này, chúng ta sẽ lấy toàn bộ đầu ra từ mô hình rồi đưa cho một người thật xem xét.

**[02:10]** Người này sau đó sẽ chịu trách nhiệm đánh giá các phản hồi này theo một cách thức cụ thể nào đó. Như bạn có thể hình dung, con người rất linh hoạt, nên chúng ta có thể nhờ họ đánh giá phản hồi theo gần như bất kỳ cách nào hoặc theo bất kỳ chỉ số nào bạn có thể nghĩ tới. Nhược điểm lớn duy nhất của human-based grading là nó thường tốn rất nhiều thời gian và chắc chắn là một công việc rất nhàm chán. Dù bạn đang sử dụng kiểu chấm điểm nào, bạn cũng cần quyết định trước các tiêu chí đánh giá của mình là gì. Nói cách khác, bạn sẽ tập trung vào chính xác những khía cạnh nào của các phản hồi này? Đối với trường hợp sử dụng cụ thể của chúng ta, tôi đã chốt ba tiêu chí đánh giá khác nhau. Trước hết, tôi nghĩ chúng ta nên đánh giá các phản hồi để đảm bảo rằng Claude chỉ trả về Python, JSON hoặc biểu thức chính quy (regular expression) mà không kèm theo bất kỳ lời giải thích bổ sung nào.

**[02:55]** Thứ hai, bất cứ khi nào nhận được Python, JSON hay Regex đó, chúng ta cần đảm bảo nó có cú pháp hợp lệ để không có lỗi chính tả hay sai sót tương tự nào bên trong. Và cuối cùng, chúng ta nên kiểm tra mức độ tuân thủ tác vụ nói chung, đảm bảo mô hình đã giải quyết rõ ràng yêu cầu của người dùng và trả lời bằng mã nguồn nhìn chung chính xác, không chứa lỗi nghiêm trọng hay sai sót về mặt logic. Với ba tiêu chí đánh giá này, tôi nghĩ chúng ta có thể đánh giá hai tiêu chí đầu bằng code grader. Tức là chúng ta có thể dùng mã nguồn để kiểm tra định dạng và đảm bảo đầu ra thực sự là Python, JSON hoặc Regex. Và chúng ta cũng có thể xác thực cú pháp của đoạn mã đó bằng... à, thêm một đoạn mã nguồn khác. Cuối cùng, với chất lượng phản hồi tổng thể và việc đảm bảo câu hỏi của người dùng được giải quyết rõ ràng, đánh giá qua model grader sẽ phù hợp hơn nhiều nhờ sự linh hoạt của nó. Được rồi, hãy bắt đầu triển khai model grader trước, vì tin hay không thì đây lại là phần dễ dựng lên nhất.

**[03:54]** Trước tiên, tôi sẽ quay trở lại notebook của mình. Tôi sẽ tìm phần việc cần làm (TODO) mà chúng ta đã đặt sẵn ngay đây bên trong hàm run test case. Sau đó, ngay phía trên ô (cell) đó, tôi sẽ thêm một ô mới với hàm mà tôi sẽ đặt tên là grade by model. Tôi sẽ giả định rằng mình sẽ truyền vào từ điển test case của mình. Hãy nhớ rằng, từ điển test case về cơ bản chính là những đối tượng ngay đây, từng giá trị trong tập dữ liệu (dataset) này chính là các test case của chúng ta. Tôi cũng sẽ truyền vào đầu ra từ lần gọi mô hình ban đầu. Sau đó bên trong hàm này, về cơ bản chúng ta sẽ thực hiện một lệnh gọi tới một mô hình và yêu cầu nó chấm điểm đầu ra đó. Cho việc này, chúng ta thường phải viết một prompt khá dài. Và một lần nữa, để tiết kiệm chút thời gian, tôi sẽ sao chép và dán sẵn một prompt vào đây. Đây rồi, tôi sẽ dán vào. Và đúng là nó hơi dài một chút, nhưng đây có thể coi là mức tối thiểu cần thiết cho những gì chúng ta muốn.

**[04:52]** Như vậy, prompt này sẽ thiết lập một vai trò. Sau đó nó yêu cầu rất rõ ràng mô hình phải đánh giá một giải pháp do AI tạo ra. Tiếp theo, chúng ta sẽ in ra tác vụ (task). Sau đó, chúng ta sẽ liệt kê giải pháp đã được mô hình tạo ra. Và tiếp đến, chúng ta sẽ cung cấp một số hướng dẫn về chính xác cách mô hình cần phản hồi. Trong trường hợp cụ thể này, tôi yêu cầu mô hình đưa ra danh sách điểm mạnh và điểm yếu của giải pháp do AI tạo ra, kèm theo phần lập luận đằng sau đó và một điểm số cụ thể. Thực ra chúng ta hoàn toàn có thể chỉ yêu cầu mỗi điểm số. Nhưng nếu làm vậy, bạn sẽ thấy rất thường xuyên mô hình có xu hướng chỉ cho điểm 6. Nghĩa là nếu bạn không yêu cầu thêm điểm mạnh, điểm yếu hay lập luận, bạn sẽ rất hay nhận được những điểm số ở mức lưng chừng vì mô hình đại khái nghĩ rằng: ừm, có thể tốt hơn mà cũng có thể tệ hơn, thôi cho 6 điểm vậy.

**[05:41]** Bằng cách yêu cầu mô hình đưa ra lập luận, điểm mạnh và điểm yếu, bạn thực sự buộc nó phải phân tích kỹ lưỡng và chốt một mức điểm cụ thể hơn. Vậy là bây giờ chúng ta đã có prompt ở đây. Tôi sẽ gọi mô hình chấm điểm bổ sung của chúng ta. Ngay bên dưới đó, tôi sẽ lại tạo một danh sách messages. Tôi sẽ thêm vào một user message. Và vì ở đây chúng ta cần nhận về JSON, nên một lần nữa chúng ta phải đảm bảo trích xuất nó thật gọn gàng bằng cách sử dụng assistant message được điền sẵn (pre-filled assistant message) và một stop sequence. Vì thế chúng ta sẽ thêm một assistant message với dấu backtick mở cùng chữ json. Sau đó tôi sẽ nhận về eval text. Chúng ta sẽ gọi chat với messages và stop sequence — một lần nữa là các dấu backtick đóng. Giờ thì eval text này sẽ là một đối tượng JSON có dạng như thế này

**[06:42]** cấu trúc ngay tại đây. Vậy nên tôi sẽ parse phần đó và trả về luôn, bằng cách return JSON.loads với eval text. Được rồi, đó chính là bộ chấm điểm bằng model của chúng ta. Để bắt đầu thì thực sự chỉ cần bấy nhiêu thôi. Bây giờ chúng ta cần đảm bảo gọi bộ chấm điểm này. Để gọi nó, tôi sẽ đi xuống phần to-do ngay tại đây. Tôi sẽ thay score bằng model grade, lấy từ hàm grade by model của chúng ta. Và hãy nhớ, chúng ta phải truyền vào test case cùng với đầu ra thực tế khi chạy prompt. Sau đó, từ kết quả này, chúng ta sẽ lấy ra score từ model grade. Tôi cũng sẽ trích xuất từ dictionary trả về đó phần reasoning (lý do cho điểm số). Bên trong dictionary model grade được trả về này còn có danh sách strengths (điểm mạnh) và weaknesses (điểm yếu). Bạn hoàn toàn có thể trích xuất

**[07:43]** cả những phần đó nếu muốn, nhưng làm vậy sẽ giúp ví dụ của chúng ta ngắn gọn hơn một chút. Tôi sẽ lấy score và reasoning rồi đưa vào dictionary đầu ra cuối cùng này. Vậy tôi sẽ thêm vào đây một vài key bổ sung là score. À, tôi đã có sẵn score ngay ở đó rồi. Nhầm một chút, tôi không cần thêm key đó nữa. Nhưng tôi cần reasoning, và giá trị của nó sẽ là reasoning. Được rồi, trông ổn đấy. Bây giờ tôi sẽ chạy các cell này. Nó sẽ chạy cell cập nhật cho run test case đó, rồi sau đó tôi sẽ chạy lại phần đánh giá thực tế của mình. Quá trình này sẽ mất một lúc để hoàn tất. Với máy của tôi, lần này mất khoảng 22 giây.

**[08:24]** Và bây giờ nếu tôi in các kết quả đó ra, hãy xem chúng ta thu được gì nhé. Hiện tại tôi đã có đầu ra được tạo ở đây. Nếu cuộn xuống một chút, tôi có thể xem điểm số do model chấm cùng phần lý giải đằng sau điểm số đó. Trong trường hợp này, kết quả đạt 8 điểm, cũng không tệ, và đây là lý do tại sao nó được 8 điểm. Nếu tiếp tục kéo xuống, trường hợp tiếp theo được 7 điểm. Và cuối cùng, trường hợp sau cùng được 6 điểm. Vậy điều cuối cùng chúng ta có lẽ sẽ muốn làm ở đây là lấy tất cả các điểm số này, cộng lại, tính giá trị trung bình rồi in ra. Nhờ đó, chúng ta sẽ có một điểm số cuối cùng rất khách quan để biết prompt hiện tại của mình đang hoạt động tốt đến mức nào. Vậy để tính trung bình tất cả các điểm này và in kết quả ra, tôi
