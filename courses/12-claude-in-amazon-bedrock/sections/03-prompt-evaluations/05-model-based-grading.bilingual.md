# 3.5 — Model based grading
**Tiêu đề (VI):** Chấm điểm dựa trên mô hình
- **Khóa học:** Claude with Amazon Bedrock · **Chương 3:** Prompt evaluations
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276738
- **Bản tiếng Anh nguyên gốc:** [`05-model-based-grading.en.md`](./05-model-based-grading.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building prompt evaluation workflows, graders provide objective signals about output quality. A grader takes model output and returns some kind of measurable feedback - typically a number between 1-10, where 10 represents high quality and 1 represents poor quality.

**VI:** Khi xây dựng quy trình đánh giá (eval) prompt, các bộ chấm điểm (grader) sẽ cung cấp những tín hiệu khách quan về chất lượng đầu ra. Một grader nhận đầu ra của mô hình và trả về một dạng phản hồi có thể đo lường được — thường là một con số từ 1-10, trong đó 10 thể hiện chất lượng cao và 1 thể hiện chất lượng kém.

## Types of Graders
## Các loại Grader

> **EN:**
> There are three main approaches to grading model outputs:

**VI:** Có ba hướng tiếp cận chính để chấm điểm đầu ra của mô hình:

> **EN:**
> - Code graders - Programmatically evaluate outputs using custom logic

**VI:** - Code grader - Đánh giá đầu ra bằng mã nguồn thông qua logic tùy chỉnh

> **EN:**
> - Model graders - Use another AI model to assess quality

**VI:** - Model grader - Sử dụng một mô hình AI khác để đánh giá chất lượng

> **EN:**
> - Human graders - Have people manually review and score outputs

**VI:** - Human grader - Để con người trực tiếp xem xét và chấm điểm đầu ra theo cách thủ công

### Code Graders
### Code Grader

> **EN:**
> Code graders let you implement any programmatic check you can imagine. Common uses include:

**VI:** Code grader cho phép bạn triển khai bất kỳ phép kiểm tra tự động nào mà bạn có thể nghĩ ra. Các cách dùng phổ biến bao gồm:

> **EN:**
> - Checking output length

**VI:** - Kiểm tra độ dài đầu ra

> **EN:**
> - Verifying output does/doesn't have certain words

**VI:** - Xác minh đầu ra có hoặc không chứa những từ nhất định

> **EN:**
> - Syntax validation for JSON, Python, or regex

**VI:** - Kiểm tra tính hợp lệ về cú pháp cho JSON, Python hoặc regex

> **EN:**
> - Readability scores

**VI:** - Chấm điểm mức độ dễ đọc (readability)

> **EN:**
> The only requirement is that your code returns some measurable signal when it runs.

**VI:** Yêu cầu duy nhất là mã nguồn của bạn phải trả về một tín hiệu có thể đo lường được khi chạy.

### Model Graders
### Model Grader

> **EN:**
> Model graders make an additional API request to evaluate the original output. This approach offers tremendous flexibility for assessing:

**VI:** Model grader thực hiện thêm một yêu cầu API để đánh giá đầu ra ban đầu. Cách tiếp cận này mang lại sự linh hoạt rất lớn khi đánh giá:

> **EN:**
> - Response quality

**VI:** - Chất lượng phản hồi

> **EN:**
> - Quality of instruction following

**VI:** - Mức độ tuân thủ hướng dẫn

> **EN:**
> - Completeness

**VI:** - Tính đầy đủ

> **EN:**
> - Helpfulness

**VI:** - Tính hữu ích

> **EN:**
> - Safety

**VI:** - Độ an toàn

### Human Graders
### Human Grader

> **EN:**
> Human graders provide the most flexibility but are time-intensive and tedious. They're useful for evaluating:

**VI:** Human grader mang lại mức độ linh hoạt cao nhất nhưng lại tốn nhiều thời gian và khá nhàm chán. Phương pháp này hữu ích khi đánh giá:

> **EN:**
> - General response quality

**VI:** - Chất lượng phản hồi tổng thể

> **EN:**
> - Comprehensiveness

**VI:** - Tính toàn diện

> **EN:**
> - Depth

**VI:** - Chiều sâu nội dung

> **EN:**
> - Conciseness

**VI:** - Sự súc tích

> **EN:**
> - Relevance

**VI:** - Mức độ liên quan

## Defining Evaluation Criteria
## Xác định tiêu chí đánh giá

> **EN:**
> Before implementing any grader, you need clear evaluation criteria. For a code generation prompt, you might focus on:

**VI:** Trước khi triển khai bất kỳ grader nào, bạn cần có các tiêu chí đánh giá rõ ràng. Với một prompt sinh code, bạn có thể tập trung vào:

> **EN:**
> - Format - Should return only Python, JSON, or Regex without explanation

**VI:** - Định dạng (Format) - Chỉ được trả về Python, JSON hoặc Regex mà không kèm theo giải thích

> **EN:**
> - Valid Syntax - Produced code should have valid syntax

**VI:** - Cú pháp hợp lệ (Valid Syntax) - Mã nguồn được tạo ra phải có cú pháp hợp lệ

> **EN:**
> - Task Following - Response should directly address the user's task with accurate code

**VI:** - Tuân thủ tác vụ (Task Following) - Phản hồi phải giải quyết trực tiếp yêu cầu của người dùng bằng mã nguồn chính xác

> **EN:**
> The first two criteria work well with code graders, while task following is better suited for model graders due to their flexibility.

**VI:** Hai tiêu chí đầu hoạt động rất tốt với code grader, trong khi tiêu chí hoàn thành đúng yêu cầu phù hợp hơn với model grader nhờ tính linh hoạt của nó.

## Implementing a Model Grader
## Triển khai Model Grader

> **EN:**
> Here's how to build a model grader function:

**VI:** Dưới đây là cách xây dựng một hàm model grader:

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

> **EN:**
> The key insight is asking for strengths, weaknesses, and reasoning alongside the score. Without this context, models tend to default to middling scores around 6.

**VI:** Điểm mấu chốt là yêu cầu mô hình nêu ra điểm mạnh, điểm yếu và lập luận đi kèm với điểm số. Nếu thiếu ngữ cảnh này, các mô hình có xu hướng mặc định chấm điểm ở mức trung bình khoảng 6.

## Integrating the Grader
## Tích hợp Grader

> **EN:**
> Update your test case function to use the model grader:

**VI:** Cập nhật hàm test case của bạn để sử dụng model grader:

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

## Calculating Average Scores
## Tính điểm trung bình

> **EN:**
> To get an overall performance metric, calculate the average score across all test cases:

**VI:** Để có được chỉ số hiệu năng tổng thể, hãy tính điểm trung bình trên toàn bộ các test case:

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

> **EN:**
> This gives you a concrete, objective metric to track prompt performance over time. While model graders can be somewhat inconsistent, they provide a starting point for measuring and improving your prompts systematically.

**VI:** Điều này mang lại cho bạn một chỉ số cụ thể và khách quan để theo dõi hiệu năng của prompt theo thời gian. Dù model grader đôi khi có thể thiếu nhất quán, chúng vẫn cung cấp một điểm khởi đầu vững chắc để đo lường và cải thiện prompt của bạn một cách có hệ thống.

> **EN:**
> ``

**VI:** ``

> **EN:**
> ``

**VI:** ``

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The next thing we're going to implement inside of our prompt evaluation workflow is a grading system. And as a reminder, a grader is going to take in some output coming from our model. And then our hope is that the grader is going to give us some kind of objective signal. It might be a number or a true or false value. It could be really anything, but very commonly, very frequently you're going to see a number output between one and 10, where 10 means that we got a very high quality output. And one means we got a very low quality output. Again , that's not a requirement. We don't have to get numbers out of these graders, but it's a very common practice you're going to see very often. There's three different kinds of graders that we're going to discuss in this video, code, model, and human. Let's first figure out what code base graders are all about.

**VI [00:00]:** Tiếp theo, chúng ta sẽ triển khai một hệ thống chấm điểm bên trong quy trình đánh giá (eval) prompt của mình. Xin nhắc lại, một grader sẽ nhận đầu ra từ mô hình của chúng ta, và kỳ vọng là grader sẽ trả về một dạng tín hiệu khách quan nào đó. Tín hiệu này có thể là một con số hoặc giá trị đúng/sai — thực tế có thể là bất kỳ dạng gì, nhưng rất phổ biến và thường gặp nhất là một con số từ 1 đến 10, trong đó 10 nghĩa là đầu ra có chất lượng rất cao, còn 1 nghĩa là đầu ra có chất lượng rất thấp. Một lần nữa, đây không phải là yêu cầu bắt buộc. Chúng ta không nhất thiết phải lấy ra con số từ các grader này, nhưng đó là cách làm rất phổ biến mà bạn sẽ thường xuyên bắt gặp. Trong video này, chúng ta sẽ thảo luận về ba loại grader khác nhau: code, model và human. Trước tiên, hãy cùng tìm hiểu xem code-based grader là gì nhé.

> **EN [00:42]:** With a code base grader, we're going to take the output from our model and feed it into a snippet of code that you and I author. Inside this code, we can do just about any kind of programmatic check you can imagine. So we might verify to make sure that the output from the model was not too long or too short. We might make sure that the output does have or doesn't have certain words. If we are returning JSON or code, we can do syntax validation programmatically. And we can even do more complex checks like implement a readability score, where we make sure that the generated text is at an appropriate reading level for our particular use case. The only requirement here is that when we run this code, we return some kind of actual signal we can use. And again, usually that's going to be a number between one and 10, but that is not a hybrid requirement.

**VI [00:42]:** Với code-based grader, chúng ta sẽ lấy đầu ra từ mô hình và đưa vào một đoạn mã nguồn do chính bạn và tôi viết. Bên trong đoạn mã này, chúng ta có thể thực hiện gần như mọi kiểu kiểm tra tự động mà bạn có thể hình dung. Chẳng hạn, chúng ta có thể xác minh để đảm bảo đầu ra của mô hình không quá dài hoặc quá ngắn. Chúng ta có thể kiểm tra xem đầu ra có chứa hoặc không chứa những từ nhất định nào đó hay không. Nếu đầu ra là JSON hoặc mã nguồn, chúng ta có thể kiểm tra tính hợp lệ của cú pháp theo cách tự động. Thậm chí, chúng ta còn có thể thực hiện các bước kiểm tra phức tạp hơn như triển khai điểm mức độ dễ đọc (readability score), để đảm bảo văn bản được tạo ra phù hợp với trình độ đọc hiểu cho trường hợp sử dụng cụ thể của mình. Yêu cầu duy nhất ở đây là khi chạy đoạn mã này, nó phải trả về một dạng tín hiệu thực tế mà chúng ta có thể sử dụng. Và một lần nữa, tín hiệu đó thường là một con số từ 1 đến 10, nhưng đây không phải là yêu cầu cứng nhắc.

> **EN [01:28]:** The next kind of grader that you're going to see very often is a model based grader. This is where we take the output from our original model call, so the one that we already made, and we feed it into an additional model. So this is another API request. When we use a model grader, we get a tremendous amount of flexibility. We can ask a model to evaluate a response based upon its general quality, maybe how well it followed prompt instructions, maybe the completeness of the response, really just about anything you can imagine. Once again, the only real requirement here is that the model gives us back some kind of hard objective signal, usually as a number between one and 10. And then finally, human based grading. With human based grading, we're going to take all the outputs from our model and then put them in front of an actual person.

**VI [01:28]:** Loại grader tiếp theo mà bạn sẽ rất thường thấy là model-based grader. Với cách này, chúng ta lấy đầu ra từ lần gọi mô hình ban đầu — tức là lần gọi mà chúng ta đã thực hiện — rồi đưa nó vào một mô hình khác. Như vậy, đây là một yêu cầu API bổ sung. Khi sử dụng model grader, chúng ta có được sự linh hoạt vô cùng lớn. Chúng ta có thể yêu cầu mô hình đánh giá một phản hồi dựa trên chất lượng tổng thể, mức độ tuân thủ hướng dẫn trong prompt, tính đầy đủ của phản hồi, hoặc gần như bất kỳ tiêu chí nào bạn có thể nghĩ ra. Một lần nữa, yêu cầu thực sự duy nhất ở đây là mô hình phải trả về cho chúng ta một dạng tín hiệu khách quan rõ ràng, thường là một con số từ 1 đến 10. Và cuối cùng là phương pháp chấm điểm dựa trên con người (human-based grading). Với phương pháp này, chúng ta sẽ lấy toàn bộ đầu ra từ mô hình rồi đưa cho một người thật xem xét.

> **EN [02:10]:** This person is then going to be in charge of evaluating these responses in some particular way. As you can imagine, humans are very flexible, so we can ask them to evaluate responses in just about any fashion or for any metric you can possibly imagine. The one big downside to human based grading is that it generally does take a lot of time, and it's certainly very tedious work. Now, no matter what style of grading you are using, you need to decide up front what your evaluation criteria is going to be. So in other words, exactly what aspects of these responses are you going to be focusing on? For our particular use case, I've centered on three different evaluation criteria. I think first off, we should evaluate the responses to make sure that we're only getting back Python, JSON, or regular expression without any additional explanation being provided by Claude.

**VI [02:10]:** Người này sau đó sẽ chịu trách nhiệm đánh giá các phản hồi này theo một cách thức cụ thể nào đó. Như bạn có thể hình dung, con người rất linh hoạt, nên chúng ta có thể nhờ họ đánh giá phản hồi theo gần như bất kỳ cách nào hoặc theo bất kỳ chỉ số nào bạn có thể nghĩ tới. Nhược điểm lớn duy nhất của human-based grading là nó thường tốn rất nhiều thời gian và chắc chắn là một công việc rất nhàm chán. Dù bạn đang sử dụng kiểu chấm điểm nào, bạn cũng cần quyết định trước các tiêu chí đánh giá của mình là gì. Nói cách khác, bạn sẽ tập trung vào chính xác những khía cạnh nào của các phản hồi này? Đối với trường hợp sử dụng cụ thể của chúng ta, tôi đã chốt ba tiêu chí đánh giá khác nhau. Trước hết, tôi nghĩ chúng ta nên đánh giá các phản hồi để đảm bảo rằng Claude chỉ trả về Python, JSON hoặc biểu thức chính quy (regular expression) mà không kèm theo bất kỳ lời giải thích bổ sung nào.

> **EN [02:55]:** Secondly, whenever we get that Python JSON or Reg Reg X, we should make sure that has some valid syntax so that there should be no typos in there or anything like that. And then finally, we should probably do some general task following and make sure that the model clearly address the user's task and answered it with some generally accurate code that doesn't contain any major errors or logic mistakes. So for these three different evaluation criteria, I think we can evaluate the first two with a code grader. So we can evaluate the format and make sure we got actual Python, JSON, or Reg X with code. And we can also validate the syntax of that code using, well, additional code. And then finally, the general response and making sure that the user's question was clearly addressed, that would be more appropriate to address through a model grader, given its flexibility. All right, let's start to implement first the model grader, because that's believe or not going to be the easiest one to put together.

**VI [02:55]:** Thứ hai, bất cứ khi nào nhận được Python, JSON hay Regex đó, chúng ta cần đảm bảo nó có cú pháp hợp lệ để không có lỗi chính tả hay sai sót tương tự nào bên trong. Và cuối cùng, chúng ta nên kiểm tra mức độ tuân thủ tác vụ nói chung, đảm bảo mô hình đã giải quyết rõ ràng yêu cầu của người dùng và trả lời bằng mã nguồn nhìn chung chính xác, không chứa lỗi nghiêm trọng hay sai sót về mặt logic. Với ba tiêu chí đánh giá này, tôi nghĩ chúng ta có thể đánh giá hai tiêu chí đầu bằng code grader. Tức là chúng ta có thể dùng mã nguồn để kiểm tra định dạng và đảm bảo đầu ra thực sự là Python, JSON hoặc Regex. Và chúng ta cũng có thể xác thực cú pháp của đoạn mã đó bằng... à, thêm một đoạn mã nguồn khác. Cuối cùng, với chất lượng phản hồi tổng thể và việc đảm bảo câu hỏi của người dùng được giải quyết rõ ràng, đánh giá qua model grader sẽ phù hợp hơn nhiều nhờ sự linh hoạt của nó. Được rồi, hãy bắt đầu triển khai model grader trước, vì tin hay không thì đây lại là phần dễ dựng lên nhất.

> **EN [03:54]:** I'm going to first begin by going back over to my notebook. I'm going to find that to do we had put together right here inside of our run test case function. And then right above that cell, I'm going to add a new cell with a function that I'm going to call grade by model. And I'm going to assume that I'm going to pass in my test case dictionary. Remember, the test case dictionary is essentially these objects right here, each of these data set values, these are our test cases. I'm also going to pass in the output from our original model call. And then inside of here, we're going to essentially make a call off to a model and ask it to grade the output. So for this, we usually end up writing a fairly long prompt. And again, just to save us a little bit of time, I'm going to copy paste a prompt in. So here we go. I'm going to paste this in. And yes, it is a little bit long, but this is kind of the bare minimum of what we want.

**VI [03:54]:** Trước tiên, tôi sẽ quay trở lại notebook của mình. Tôi sẽ tìm phần việc cần làm (TODO) mà chúng ta đã đặt sẵn ngay đây bên trong hàm run test case. Sau đó, ngay phía trên ô (cell) đó, tôi sẽ thêm một ô mới với hàm mà tôi sẽ đặt tên là grade by model. Tôi sẽ giả định rằng mình sẽ truyền vào từ điển test case của mình. Hãy nhớ rằng, từ điển test case về cơ bản chính là những đối tượng ngay đây, từng giá trị trong tập dữ liệu (dataset) này chính là các test case của chúng ta. Tôi cũng sẽ truyền vào đầu ra từ lần gọi mô hình ban đầu. Sau đó bên trong hàm này, về cơ bản chúng ta sẽ thực hiện một lệnh gọi tới một mô hình và yêu cầu nó chấm điểm đầu ra đó. Cho việc này, chúng ta thường phải viết một prompt khá dài. Và một lần nữa, để tiết kiệm chút thời gian, tôi sẽ sao chép và dán sẵn một prompt vào đây. Đây rồi, tôi sẽ dán vào. Và đúng là nó hơi dài một chút, nhưng đây có thể coi là mức tối thiểu cần thiết cho những gì chúng ta muốn.

> **EN [04:52]:** So this prompt is going to set a role. It's then going to ask very clearly for the model to evaluate a AI generated solution. We're then going to print out the task. We 're then going to list out the solution that was generated by the model. And then we're going to provide some directions on exactly how to respond. In this particular case, I'm asking the model to give me a list of strengths and weaknesses of the AI generated solution, along with some reasoning behind that and an actual score. Now we could just ask for a score by itself. But if you do so, you're going to see very often you tend to get scores of just six. So if you don't ask for any additional strengths or weaknesses or reasoning, you're going to very often just get very middling scores because the model kind of assumes, well, could be better, could be worse, we'll give it a six.

**VI [04:52]:** Như vậy, prompt này sẽ thiết lập một vai trò. Sau đó nó yêu cầu rất rõ ràng mô hình phải đánh giá một giải pháp do AI tạo ra. Tiếp theo, chúng ta sẽ in ra tác vụ (task). Sau đó, chúng ta sẽ liệt kê giải pháp đã được mô hình tạo ra. Và tiếp đến, chúng ta sẽ cung cấp một số hướng dẫn về chính xác cách mô hình cần phản hồi. Trong trường hợp cụ thể này, tôi yêu cầu mô hình đưa ra danh sách điểm mạnh và điểm yếu của giải pháp do AI tạo ra, kèm theo phần lập luận đằng sau đó và một điểm số cụ thể. Thực ra chúng ta hoàn toàn có thể chỉ yêu cầu mỗi điểm số. Nhưng nếu làm vậy, bạn sẽ thấy rất thường xuyên mô hình có xu hướng chỉ cho điểm 6. Nghĩa là nếu bạn không yêu cầu thêm điểm mạnh, điểm yếu hay lập luận, bạn sẽ rất hay nhận được những điểm số ở mức lưng chừng vì mô hình đại khái nghĩ rằng: ừm, có thể tốt hơn mà cũng có thể tệ hơn, thôi cho 6 điểm vậy.

> **EN [05:41]:** By asking the model to provide some reasoning, strengths and weaknesses, you really make it hone in and decide upon a more concrete score. So now we have that prompt in here. I'm going to call our additional grading model. So right underneath it, I'll again make a messages list. I'll add in a user message. And then because we are getting back some JSON here, we need to once again make sure we extract that cleanly by using a pre-filled assistant message and a stop sequence. So we'll add a assistant message with back ticks JSON. And then I'll get back some eval text. And we'll call chat with messages and a stop sequence or stop sequences of once again, closing back ticks. Now this eval text should be a JSON object with this kind of

**VI [05:41]:** Bằng cách yêu cầu mô hình đưa ra lập luận, điểm mạnh và điểm yếu, bạn thực sự buộc nó phải phân tích kỹ lưỡng và chốt một mức điểm cụ thể hơn. Vậy là bây giờ chúng ta đã có prompt ở đây. Tôi sẽ gọi mô hình chấm điểm bổ sung của chúng ta. Ngay bên dưới đó, tôi sẽ lại tạo một danh sách messages. Tôi sẽ thêm vào một user message. Và vì ở đây chúng ta cần nhận về JSON, nên một lần nữa chúng ta phải đảm bảo trích xuất nó thật gọn gàng bằng cách sử dụng assistant message được điền sẵn (pre-filled assistant message) và một stop sequence. Vì thế chúng ta sẽ thêm một assistant message với dấu backtick mở cùng chữ json. Sau đó tôi sẽ nhận về eval text. Chúng ta sẽ gọi chat với messages và stop sequence — một lần nữa là các dấu backtick đóng. Giờ thì eval text này sẽ là một đối tượng JSON có dạng như thế này

> **EN [06:42]:** structure right here. So I'm going to parse that and just return it. So I'll return a JSON.loads with eval text. Okay, so that is our model grader. That's really all it takes to at least get started. So now we need to make sure we actually call this grader. To call the grader, I'll go down to our to do right here. I'm going to replace score with model grade. And that's going to be coming from our grade by model function. And remember, we have to pass in the test case along with the output from actually running the prompt. And then from this, we're going to get a score from model grade. And I'm also going to extract from that dictionary that gets returned the reasoning behind the score. Inside of this model grade dictionary that we are returning, there is also going to be the strengths and weaknesses list. You could definitely extract

**VI [06:42]:** cấu trúc ngay tại đây. Vậy nên tôi sẽ parse phần đó và trả về luôn, bằng cách return JSON.loads với eval text. Được rồi, đó chính là bộ chấm điểm bằng model của chúng ta. Để bắt đầu thì thực sự chỉ cần bấy nhiêu thôi. Bây giờ chúng ta cần đảm bảo gọi bộ chấm điểm này. Để gọi nó, tôi sẽ đi xuống phần to-do ngay tại đây. Tôi sẽ thay score bằng model grade, lấy từ hàm grade by model của chúng ta. Và hãy nhớ, chúng ta phải truyền vào test case cùng với đầu ra thực tế khi chạy prompt. Sau đó, từ kết quả này, chúng ta sẽ lấy ra score từ model grade. Tôi cũng sẽ trích xuất từ dictionary trả về đó phần reasoning (lý do cho điểm số). Bên trong dictionary model grade được trả về này còn có danh sách strengths (điểm mạnh) và weaknesses (điểm yếu). Bạn hoàn toàn có thể trích xuất

> **EN [07:43]:** those as well as you want, but it's going to keep our example a little bit more concise. I'm going to take the score and reasoning and put them into this final output dictionary. So I will add in some additional keys here of score. Oh, I already have score right there. My mistakes. I don't need that. But I do need reasoning. And that will be reasoning. Okay, so that looks good. I'm now going to make sure I run these cells. It's going to run that one update run test case. And then I'm going to rerun my actual evaluation. That is going to take a while to complete. For me, it takes about 22 seconds this time around.

**VI [07:43]:** cả những phần đó nếu muốn, nhưng làm vậy sẽ giúp ví dụ của chúng ta ngắn gọn hơn một chút. Tôi sẽ lấy score và reasoning rồi đưa vào dictionary đầu ra cuối cùng này. Vậy tôi sẽ thêm vào đây một vài key bổ sung là score. À, tôi đã có sẵn score ngay ở đó rồi. Nhầm một chút, tôi không cần thêm key đó nữa. Nhưng tôi cần reasoning, và giá trị của nó sẽ là reasoning. Được rồi, trông ổn đấy. Bây giờ tôi sẽ chạy các cell này. Nó sẽ chạy cell cập nhật cho run test case đó, rồi sau đó tôi sẽ chạy lại phần đánh giá thực tế của mình. Quá trình này sẽ mất một lúc để hoàn tất. Với máy của tôi, lần này mất khoảng 22 giây.

> **EN [08:24]:** And now if I print out those results, let's see what we get. So I've now got the generated output here. And if I scroll down a little bit, I can take a look at the score that was generated by the model and some reasoning behind that score. So in this case, I got an eight and it's not bad. And that's why I got the eight. And if I keep going down, the next one got a seven. And then finally, I got a six. So last thing we would probably want to do here is take all these scores, add them together, get an average and print that out. So we get a final, very objective score to tell us how well our prompt is currently functioning. So to average all these scores out and print results, I

**VI [08:24]:** Và bây giờ nếu tôi in các kết quả đó ra, hãy xem chúng ta thu được gì nhé. Hiện tại tôi đã có đầu ra được tạo ở đây. Nếu cuộn xuống một chút, tôi có thể xem điểm số do model chấm cùng phần lý giải đằng sau điểm số đó. Trong trường hợp này, kết quả đạt 8 điểm, cũng không tệ, và đây là lý do tại sao nó được 8 điểm. Nếu tiếp tục kéo xuống, trường hợp tiếp theo được 7 điểm. Và cuối cùng, trường hợp sau cùng được 6 điểm. Vậy điều cuối cùng chúng ta có lẽ sẽ muốn làm ở đây là lấy tất cả các điểm số này, cộng lại, tính giá trị trung bình rồi in ra. Nhờ đó, chúng ta sẽ có một điểm số cuối cùng rất khách quan để biết prompt hiện tại của mình đang hoạt động tốt đến mức nào. Vậy để tính trung bình tất cả các điểm này và in kết quả ra, tôi
