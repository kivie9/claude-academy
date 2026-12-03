# 4.5 — Model based grading
**Tiêu đề (VI):** Chấm điểm dựa trên mô hình
- **Khóa học:** Building with the Claude API · **Chương 4:** Prompt evaluation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287742
- **Bản tiếng Anh nguyên gốc:** [`05-model-based-grading.en.md`](./05-model-based-grading.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building prompt evaluation workflows, grading systems provide objective signals about output quality. A grader takes model output and returns some kind of measurable feedback - typically a number between 1 and 10, where 10 represents high quality and 1 represents poor quality.

**VI:** Khi xây dựng quy trình đánh giá (eval) prompt, các hệ thống chấm điểm sẽ cung cấp tín hiệu khách quan về chất lượng đầu ra. Một bộ chấm điểm (**grader**) nhận đầu ra của mô hình và trả về phản hồi có thể đo lường — thường là một con số từ 1 đến 10, trong đó 10 thể hiện chất lượng cao và 1 thể hiện chất lượng kém.

## Types of Graders
## Các loại Grader

> **EN:**
> There are three main approaches to grading model outputs:

**VI:** Có ba hướng tiếp cận chính để chấm điểm đầu ra của mô hình:

> **EN:**
> - **Code graders** - Programmatically evaluate outputs using custom logic

**VI:** - **Code grader** - Đánh giá đầu ra tự động bằng logic lập trình tùy chỉnh

> **EN:**
> - **Model graders** - Use another AI model to assess the quality

**VI:** - **Model grader** - Dùng một mô hình AI khác để đánh giá chất lượng

> **EN:**
> - **Human graders** - Have people manually review and score outputs

**VI:** - **Human grader** - Nhờ con người xem xét và chấm điểm thủ công đầu ra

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
> The only requirement is that your code returns some usable signal - usually a number between 1 and 10.

**VI:** Yêu cầu duy nhất là đoạn code của bạn phải trả về một tín hiệu hữu ích nào đó — thường là một con số từ 1 đến 10.

### Model Graders
### Model Grader

> **EN:**
> Model graders feed your original output into another API call for evaluation. This approach offers tremendous flexibility for assessing:

**VI:** Model grader đưa đầu ra ban đầu của bạn vào một lời gọi API khác để đánh giá. Cách tiếp cận này mang lại sự linh hoạt rất lớn khi cần đánh giá:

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
> Human graders provide the most flexibility but are time-consuming and tedious. They're useful for evaluating:

**VI:** Human grader mang lại mức độ linh hoạt cao nhất nhưng tốn thời gian và dễ gây mệt mỏi. Phương pháp này hữu ích để đánh giá:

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
> - **Format** - Should return only Python, JSON, or Regex without explanation

**VI:** - **Định dạng (Format)** - Chỉ được trả về Python, JSON hoặc Regex mà không kèm giải thích

> **EN:**
> - **Valid Syntax** - Produced code should have valid syntax

**VI:** - **Cú pháp hợp lệ (Valid Syntax)** - Đoạn code tạo ra phải có cú pháp hợp lệ

> **EN:**
> - **Task Following** - Response should directly address the user's task with accurate code

**VI:** - **Hoàn thành đúng yêu cầu (Task Following)** - Phản hồi phải giải quyết trực tiếp yêu cầu của người dùng bằng code chính xác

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
> `

**VI:** `

> **EN:**
> The key insight is asking for strengths, weaknesses, and reasoning alongside the score. Without this context, models tend to default to middling scores around 6.

**VI:** Điểm mấu chốt là yêu cầu mô hình nêu ra điểm mạnh, điểm yếu và lập luận đi kèm với điểm số. Nếu thiếu ngữ cảnh này, các mô hình có xu hướng mặc định chấm điểm ở mức trung bình khoảng 6.

> **EN:**
> Integrating Grading into Your Workflow

**VI:** Tích hợp chấm điểm vào quy trình làm việc của bạn

> **EN:**
> Update your test case runner to call the grader:

**VI:** Cập nhật trình chạy test case của bạn để gọi grader:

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

> **EN:**
> Finally, calculate an average score across all test cases:

**VI:** Cuối cùng, tính điểm trung bình trên toàn bộ các test case:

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
> This gives you an objective metric to track as you iterate on your prompt. While model graders can be somewhat capricious, they provide a consistent baseline for measuring improvements.
>  ` `
>  ` `

**VI:** Điều này cung cấp cho bạn một chỉ số khách quan để theo dõi khi tinh chỉnh prompt qua từng vòng lặp. Dù model grader đôi khi có thể hơi thất thường, chúng vẫn tạo ra một mức chuẩn nhất quán để đo lường mức độ cải thiện.
 ` `
 ` `

> **EN:**
> Downloads

**VI:** Tải xuống

> **EN:**
> 001_prompt_evals_grader.ipynb

**VI:** 001_prompt_evals_grader.ipynb

> **EN:**
> `

**VI:** `

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The next thing we're going to implement inside of our prompt evaluation workflow is a grading system. As a reminder, a grader is going to take in some output coming from our model. And then our hope is that the grader is going to give us some kind of objective signal. It might be a number or a true or false value. It could be really anything, but very commonly, very frequently, you're going to see a number output between 1 and 10. where 10 means that we got a very high quality output, and one means we got a very low quality output. Again, that's not a requirement. We don't have to get numbers out of these graders, but it's a very common practice that you're going to see very often. There's three different kinds of graders that we're going to discuss in this video. Code, model, and human. Let's first figure out what code-based graders are all about.

**VI [00:00]:** Phần tiếp theo mà chúng ta sẽ triển khai trong quy trình đánh giá (eval) prompt là một hệ thống chấm điểm. Nhắc lại một chút, grader sẽ nhận đầu ra từ mô hình của chúng ta, và kỳ vọng là grader sẽ trả về một loại tín hiệu khách quan nào đó. Đó có thể là một con số hoặc giá trị đúng/sai — thực ra là bất cứ thứ gì, nhưng rất phổ biến và thường gặp nhất là một con số đầu ra từ 1 đến 10, trong đó 10 nghĩa là đầu ra có chất lượng rất cao và 1 nghĩa là chất lượng rất thấp. Một lần nữa, đây không phải là quy định bắt buộc. Chúng ta không nhất thiết phải lấy ra con số từ các grader này, nhưng đó là cách làm rất phổ biến mà bạn sẽ thấy thường xuyên. Có ba loại grader khác nhau mà chúng ta sẽ thảo luận trong video này: code, model và human. Trước tiên hãy cùng tìm hiểu xem grader dựa trên code là gì.

> **EN [00:43]:** With a code-based grader, we're going to take the output from our model and feed it into a snippet of code that you and I author. Inside this code, we can do just about any kind of programmatic check you can imagine. So we might verify to make sure that the output from the model was not too long or too short. We might make sure that the output does have or doesn't have certain words. If we are returning JSON or code, we can do syntax validation programmatically, and we can even do more complex checks like implement a readability score, where we make sure that the generated text is at an appropriate reading level for our particular use case. The only requirement here is that when we run this code, we return some kind of actual signal we can use. And again, usually that's going to be a number between 1 and 10, but that is not a requirement.

**VI [00:43]:** Với code grader, chúng ta sẽ lấy đầu ra từ mô hình và đưa nó vào một đoạn code do chính chúng ta viết. Bên trong đoạn code này, chúng ta có thể thực hiện hầu như bất kỳ phép kiểm tra tự động nào có thể nghĩ ra. Chẳng hạn, chúng ta có thể kiểm tra để chắc chắn đầu ra của mô hình không quá dài hay quá ngắn, hoặc đảm bảo đầu ra có hay không chứa một số từ nhất định. Nếu đang trả về JSON hoặc code, chúng ta có thể kiểm tra tính hợp lệ của cú pháp bằng code, thậm chí thực hiện các bước kiểm tra phức tạp hơn như tính điểm độ dễ đọc (readability score) để đảm bảo văn bản tạo ra phù hợp với trình độ đọc của trường hợp sử dụng cụ thể. Yêu cầu duy nhất ở đây là khi chạy đoạn code này, chúng ta trả về được một tín hiệu thực tế có thể sử dụng. Và một lần nữa, thông thường đó sẽ là một con số từ 1 đến 10, nhưng không bắt buộc phải như vậy.

> **EN [01:28]:** The next kind of grader that you're going to see very often is a model-based grader. This is where we take the output from our original model call, so the one that we already made, and we feed it into an additional model. So this is another API request. When we use a model grader, we get a tremendous amount of flexibility. We can ask a model to evaluate a response based upon its general quality, maybe how well it followed prompt instructions, maybe the completeness of the response, really just about anything you can imagine. Once again, the only real requirement here is that the model gives us back some kind of hard objective signal, usually as a number between one and 10. And then finally, human-based grading. With human-based grading, we're going to take all the outputs from our model and then put them in front of an actual person. This person is then going to be in charge of evaluating these responses in some particular way. As you can imagine, humans are very flexible, so we can ask them to evaluate responses in just about any fashion or for any metric you can possibly imagine.

**VI [01:28]:** Loại grader tiếp theo mà bạn sẽ gặp rất thường xuyên là model grader. Đây là cách chúng ta lấy đầu ra từ lần gọi mô hình ban đầu — tức là lần gọi mà chúng ta đã thực hiện — rồi đưa nó vào một mô hình bổ sung khác. Như vậy đây là một API request khác. Khi dùng model grader, chúng ta có được sự linh hoạt cực kỳ lớn. Chúng ta có thể yêu cầu mô hình đánh giá phản hồi dựa trên chất lượng chung, mức độ tuân thủ hướng dẫn trong prompt, hay tính đầy đủ của phản hồi — thực tế là gần như bất kỳ tiêu chí nào bạn có thể nghĩ ra. Một lần nữa, yêu cầu thực sự duy nhất ở đây là mô hình phải trả về cho chúng ta một tín hiệu khách quan rõ ràng, thường là một con số từ 1 đến 10. Và cuối cùng là chấm điểm thủ công bởi con người (human-based grading). Với phương pháp này, chúng ta lấy toàn bộ đầu ra từ mô hình rồi đưa cho một người thật xem xét. Người này sẽ chịu trách nhiệm đánh giá các phản hồi đó theo một cách thức nhất định. Như bạn có thể hình dung, con người rất linh hoạt, nên chúng ta có thể yêu cầu họ đánh giá phản hồi theo hầu như bất kỳ phương thức hay chỉ số nào mà bạn có thể nghĩ tới.

> **EN [02:23]:** The one big downside to human-based grading is that it generally does take a lot of time, and it's certainly very tedious work. Now, no matter what style of grading you are using, you need to decide upfront what your evaluation criteria is going to be. So in other words, exactly what aspects of these responses are you going to be focusing on? For our particular use case, I've centered on three different evaluation criteria. I think first off, we should evaluate the responses to make sure that we're only getting back Python, JSON, or regular expression without any additional explanation being provided by Claude. Secondly, whenever we get that Python JSON or regex, we should make sure that it has some valid syntax so that there should be no typos in there or anything like that. And then finally, we should probably do some general task following and make sure that the model clearly addressed the user's task and answered it with some generally accurate code that doesn't contain any major errors or logic mistakes. So for these three different evaluation criteria, I think we can evaluate the first two with a code grader. So

**VI [02:23]:** Nhược điểm lớn duy nhất của việc chấm điểm bởi con người là nó thường tốn rất nhiều thời gian, và chắc chắn là một công việc khá nhàm chán. Giờ thì dù bạn đang sử dụng kiểu chấm điểm nào, bạn đều cần quyết định trước các tiêu chí đánh giá của mình là gì. Nói cách khác, bạn sẽ tập trung vào chính xác những khía cạnh nào của các phản hồi này? Đối với trường hợp sử dụng cụ thể của chúng ta, tôi đã chốt lại ba tiêu chí đánh giá khác nhau. Trước hết, tôi nghĩ chúng ta nên đánh giá các phản hồi để đảm bảo chỉ nhận về Python, JSON hoặc biểu thức chính quy (regular expression) mà không có thêm bất kỳ lời giải thích nào do Claude đưa vào. Thứ hai, bất cứ khi nào nhận được Python, JSON hay regex đó, chúng ta cần đảm bảo nó có cú pháp hợp lệ để không có lỗi đánh máy hay vấn đề tương tự bên trong. Và cuối cùng, chúng ta nên kiểm tra mức độ bám sát yêu cầu tổng thể, đảm bảo mô hình giải quyết rõ ràng nhiệm vụ của người dùng và trả lời bằng đoạn code nhìn chung là chính xác, không chứa lỗi nghiêm trọng hay sai sót về mặt logic. Trong ba tiêu chí đánh giá này, tôi nghĩ chúng ta có thể đánh giá hai tiêu chí đầu bằng code grader. Như vậy,

> **EN [03:26]:** we can evaluate the format and make sure we got actual Python JSON or regex with code. And we can also validate the syntax of that code using well, additional code. And then finally, the general response and making sure that the user's question was clearly addressed, that would be more appropriate to address through a model grader given its flexibility. All right, let's start to implement first the model grader because that's believe it or not can be the easiest one to put together. I'm going to first begin by going back over to my notebook. I'm going to find that to do. We had put together right here inside of our run test case function. And then right above that cell, I'm going to add a new cell with a function that I'm going to call grade by model. And I'm going to assume that I'm going to pass in my test case dictionary.

**VI [03:26]:** chúng ta có thể đánh giá định dạng và đảm bảo nhận về đúng Python, JSON hoặc regex bằng code. Chúng ta cũng có thể kiểm tra cú pháp của đoạn code đó bằng... ừm, thêm code nữa. Và cuối cùng, phản hồi tổng thể cũng như việc đảm bảo câu hỏi của người dùng được giải quyết rõ ràng sẽ phù hợp hơn nếu xử lý bằng model grader nhờ sự linh hoạt của nó. Được rồi, hãy bắt đầu triển khai model grader trước, bởi vì tin hay không thì đây có thể lại là phần dễ dựng nhất. Trước tiên tôi sẽ quay lại notebook của mình, tìm đến phần việc cần làm mà chúng ta đã đặt sẵn ngay bên trong hàm run test case. Sau đó ngay phía trên ô (cell) đó, tôi sẽ thêm một ô mới chứa một hàm mà tôi sẽ đặt tên là grade by model. Và tôi giả định rằng mình sẽ truyền vào từ điển (dictionary) test case của chúng ta.

> **EN [04:17]:** Remember, the test case dictionary is essentially these objects right here. Each of these data set values, these are our test cases. I'm also going to pass in the output from our original model call. And then inside of here, we're going to essentially make a call off to a model and ask it to grade the output. So for this, we usually end up writing a fairly long prompt. And again, just to save us a little bit of time, I'm going to copy paste a prompt in. So here we go. I'm going to paste this in. And yes, it is a little bit long, but this is kind of the bare minimum of what we want. So this prompt is going to set a role. It's then going to ask very clearly for the model to evaluate a AI generated solution. We're then going to print out the task. We're then going to list out the solution that was generated by the model. And then we're going to provide some directions on exactly how to respond. In this particular case, I'm asking the model to give me a list of strengths and weaknesses of the AI generated

**VI [04:17]:** Hãy nhớ rằng, từ điển test case về cơ bản chính là các đối tượng ngay tại đây — từng giá trị trong tập dữ liệu này chính là các test case của chúng ta. Tôi cũng sẽ truyền vào đầu ra từ lần gọi mô hình ban đầu. Sau đó bên trong hàm này, về cơ bản chúng ta sẽ gọi đến một mô hình và yêu cầu nó chấm điểm đầu ra đó. Với việc này, chúng ta thường phải viết một prompt khá dài. Và một lần nữa, để tiết kiệm chút thời gian, tôi sẽ sao chép và dán sẵn một prompt vào đây. Nào, tôi sẽ dán đoạn này vào. Và đúng là nó hơi dài một chút, nhưng đây gần như là mức tối thiểu mà chúng ta cần. Prompt này sẽ thiết lập một vai trò, sau đó yêu cầu thật rõ ràng để mô hình đánh giá một giải pháp do AI tạo ra. Tiếp theo chúng ta sẽ in ra nhiệm vụ, rồi liệt kê giải pháp đã được mô hình tạo ra, và sau đó đưa ra một số chỉ dẫn cụ thể về cách phản hồi. Trong trường hợp cụ thể này, tôi yêu cầu mô hình cung cấp cho tôi danh sách các điểm mạnh và điểm yếu của giải pháp do AI tạo ra đó.

> **EN [05:19]:** solution, along with some reasoning behind that and an actual score. Now we could just ask for a score by itself, but if you do so, you're gonna see very often you tend to get scores of just six. So if you don't ask for any additional strengths or weaknesses or reasoning, you're gonna very often just get very middling scores because the model kind of assumes, well, could be better, could be worse, we'll give it a six. By asking the model to provide some reasoning, strengths and weaknesses, you really make it hone in and decide upon a more concrete score. So now that we have that prompt in here, I'm going to call our additional grading model. So right underneath it, I'll again make a messages list.

**VI [05:19]:** giải pháp, kèm theo một số lập luận đằng sau đó và điểm số thực tế. Giờ thì chúng ta có thể chỉ yêu cầu mỗi điểm số thôi, nhưng nếu làm vậy, bạn sẽ thấy rất thường xuyên mình chỉ nhận được điểm 6. Tức là nếu bạn không yêu cầu thêm điểm mạnh, điểm yếu hay phần lập luận nào, bạn sẽ rất hay nhận được những mức điểm lưng chừng vì model kiểu như mặc định: ừm, có thể tốt hơn mà cũng có thể tệ hơn, thôi cho 6 điểm vậy. Bằng cách yêu cầu model đưa ra lập luận, điểm mạnh và điểm yếu, bạn thực sự buộc nó phải tập trung phân tích và chốt một mức điểm cụ thể hơn. Vậy là giờ đã có prompt ở đây, mình sẽ gọi model chấm điểm bổ sung. Ngay bên dưới nó, mình lại tạo một danh sách `messages`.

> **EN [06:01]:** I'll add in a user message. And then because we are getting back some JSON here, we need to once again, make sure we extract that cleanly by using a pre-filled assistant message and a stop sequence. So we'll add a assistant message. with `json` JSON, and then I'll get back some eval text, and we'll call chat with messages and a stop sequence or stop sequences of, once again, closing `json`. Now this eval text should be a JSON object with this kind of structure right here. So I'm going to parse that and just return it. So return a JSON dot loads with eval text.

**VI [06:01]:** Mình sẽ thêm vào một user message. Và vì ở đây chúng ta sẽ nhận lại dữ liệu JSON, một lần nữa chúng ta cần đảm bảo trích xuất nó thật gọn gàng bằng cách dùng một assistant message điền sẵn (pre-filled) và một stop sequence. Vì thế chúng ta sẽ thêm một assistant message với `json` JSON, rồi mình sẽ nhận lại một đoạn `eval text`, và chúng ta gọi `chat` với `messages` cùng stop sequence (hay `stop_sequences`) một lần nữa là thẻ đóng `json`. Giờ thì đoạn `eval text` này sẽ là một JSON object có cấu trúc như ngay tại đây. Vì vậy mình sẽ parse nó và trả về luôn: trả về `json.loads` với `eval text`.

> **EN [06:53]:** Okay, so that is our model grader. That's really all it takes to at least get started. So now we need to make sure we actually call this grader to call the grader. I'll go down to our to do right here. I'm going to replace score with model grade. And that's going to be coming from our grade by model function. And remember, we have to pass in the test case, along with the output from actually running the prompt. And then from this, we're going to get a score from model grade. And I'm also going to extract from that dictionary that gets returned the reasoning behind the score. Inside of this model grade dictionary that we are returning, there is also going to be the strengths and weaknesses list. You could definitely extract those as well as you want, but I'm just going to keep our example a little bit more concise. I'm going to take the score and reasoning and put them into this final output dictionary. So I will add in some additional keys here of score. Oh, I already have score right there. My mistake.

**VI [06:53]:** Được rồi, đó chính là bộ chấm điểm bằng model (model grader) của chúng ta. Để bắt đầu thì thực sự chỉ cần chừng đó thôi. Bây giờ chúng ta cần đảm bảo gọi thực tế bộ chấm điểm này. Để gọi nó, mình sẽ xuống phần TODO ngay đây. Mình sẽ thay `score` bằng `model grade`, giá trị này sẽ lấy từ hàm `grade by model`. Và nhớ là chúng ta phải truyền vào `test case`, cùng với đầu ra từ việc chạy prompt thực tế. Sau đó từ đây, chúng ta sẽ lấy `score` từ `model grade`. Mình cũng sẽ trích xuất phần lập luận (`reasoning`) đằng sau điểm số từ dictionary được trả về đó. Bên trong dictionary `model grade` mà chúng ta trả về cũng sẽ có danh sách điểm mạnh và điểm yếu (`strengths` và `weaknesses`). Bạn hoàn toàn có thể trích xuất thêm những phần đó nếu muốn, nhưng mình sẽ giữ cho ví dụ này gọn hơn một chút. Mình sẽ lấy `score` và `reasoning` rồi đưa vào dictionary đầu ra cuối cùng này. Vậy nên mình sẽ thêm vào đây một vài key bổ sung là `score`. Ồ, mình đã có sẵn `score` ở ngay đó rồi. Mình nhầm chút.

> **EN [07:58]:** I don't need that, but I do need reasoning. And that will be reasoning. Okay, so that looks good. I'm not going to make sure I run these cells. I'm going to run that one, update run test case. And then I'm going to rerun my actual evaluation. That is going to take a while to complete. For me, it takes about 22 seconds this time around. And now if I print out those results, let's see what we get. So I've now got the generated output here. And if I scroll down a little bit, I can take a look at the score that was generated by the model and some reasoning behind that score. So in this case, I got an eight. That's not bad. And that's why I got the eight. And if I keep going down, the next one got a seven. And then finally, I got a six. So the last thing we would probably want to do here is take all these scores, add them together, get an average, and print that out.

**VI [07:58]:** Mình không cần cái đó nữa, mà cần `reasoning`, và giá trị của nó sẽ là `reasoning`. Rồi, trông ổn rồi đấy. Bây giờ mình sẽ chạy các cell này. Mình sẽ chạy cell đó để cập nhật `run test case`, rồi chạy lại phần eval thực tế của mình. Việc này sẽ mất một lúc để hoàn tất; với mình lần này mất khoảng 22 giây. Và giờ nếu in các kết quả đó ra, hãy xem chúng ta nhận được gì. Mình đã có đầu ra được tạo ở đây. Nếu cuộn xuống một chút, mình có thể xem điểm số do model chấm cùng với phần lập luận đằng sau mức điểm đó. Trong trường hợp này, mình nhận được điểm 8. Không tệ chút nào, và đây là lý do tại sao đạt được điểm 8. Kéo xuống tiếp thì mẫu tiếp theo được điểm 7, và cuối cùng là điểm 6. Vậy việc cuối cùng chúng ta có lẽ sẽ muốn làm ở đây là lấy tất cả các điểm này, cộng lại, tính trung bình và in kết quả đó ra.

> **EN [08:54]:** So we get a final, very objective score to tell us how well our prompt is currently functioning. So to average all these scores out and print the results, I'm going to find the run eval function right here. And I will calculate the average score with a comprehension of result score for result in results. And I'm going to wrap that with a mean function call. And then I will import the mean function from the statistics package. One last step. Let's make sure we actually print out that average score. We'll do a print. average score like so. All right, now I'm going to run this code just one more time to make sure everything is working as expected. And after it runs, I see that I do get, in fact, an average score of 7.33. And once again, this gives us finally an actual objective metric. Yeah, it's being graded by a model that might be a little bit capricious sometimes.

**VI [08:54]:** Như vậy chúng ta sẽ có một điểm số cuối cùng thật khách quan để biết prompt hiện tại đang hoạt động tốt đến đâu. Để tính trung bình toàn bộ các điểm này và in kết quả ra, mình sẽ tìm đến hàm `run eval` ngay tại đây. Mình sẽ tính điểm trung bình bằng một comprehension lấy điểm của từng `result` trong `results`, rồi bọc nó trong lời gọi hàm `mean`, sau đó import hàm `mean` từ gói `statistics`. Một bước cuối cùng nữa: hãy đảm bảo chúng ta thực sự in điểm trung bình đó ra bằng lệnh `print` cho `average score` như thế này. Rồi, giờ mình sẽ chạy đoạn code này thêm một lần nữa để chắc chắn mọi thứ hoạt động đúng như mong đợi. Sau khi chạy xong, mình thấy đúng là nhận được điểm trung bình 7.33. Và một lần nữa, điều này cuối cùng cũng mang lại cho chúng ta một chỉ số khách quan thực sự. Đúng là nó được chấm bởi một model đôi khi có thể hơi thất thường một chút.

> **EN [09:54]:** And maybe we could give better guidance on how to grade things, but at least we have a score that we can start to focus on and try to increase.

**VI [09:54]:** Và có lẽ chúng ta có thể đưa ra hướng dẫn rõ ràng hơn về cách chấm điểm, nhưng ít nhất giờ đã có một con số để bắt đầu tập trung theo dõi và tìm cách cải thiện.
