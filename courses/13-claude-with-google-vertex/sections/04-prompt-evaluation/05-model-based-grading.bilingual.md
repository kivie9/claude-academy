# 4.5 — Model based grading
**Tiêu đề (VI):** Chấm điểm dựa trên mô hình
- **Khóa học:** Claude on Google Cloud · **Chương 4:** Prompt evaluation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289168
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
> - Code graders - Programmatically evaluate outputs using custom code

**VI:** - Code grader (bộ chấm điểm bằng mã) - Đánh giá đầu ra tự động bằng mã tùy chỉnh

> **EN:**
> - Model graders - Use another AI model to assess the quality

**VI:** - Model grader (bộ chấm điểm bằng mô hình) - Dùng một mô hình AI khác để đánh giá chất lượng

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
> - Verifying output does or doesn't contain certain words

**VI:** - Kiểm tra xem đầu ra có chứa hoặc không chứa một số từ nhất định hay không

> **EN:**
> - Syntax validation for JSON, Python, or regex

**VI:** - Kiểm tra tính hợp lệ về cú pháp cho JSON, Python hoặc regex

> **EN:**
> - Readability scores to ensure appropriate reading levels

**VI:** - Điểm dễ đọc (readability score) để đảm bảo mức độ đọc hiểu phù hợp

### Model Graders
### Model Grader

> **EN:**
> Model graders offer tremendous flexibility by using an additional API call to evaluate outputs. They're useful for assessing:

**VI:** Model grader mang lại sự linh hoạt rất lớn nhờ sử dụng thêm một lệnh gọi API để đánh giá đầu ra. Chúng hữu ích khi cần đánh giá:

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
> Human graders provide the most flexibility but come with significant downsides. While humans can evaluate responses for any criteria imaginable, the process is time-consuming and tedious.

**VI:** Human grader (người chấm điểm) mang lại độ linh hoạt cao nhất nhưng đi kèm nhiều nhược điểm đáng kể. Dù con người có thể đánh giá câu trả lời theo bất kỳ tiêu chí nào, quy trình này lại tốn nhiều thời gian và dễ gây nhàm chán.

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
> Model graders are often the easiest to implement. Here's a basic structure:

**VI:** Model grader thường là phương pháp dễ triển khai nhất. Dưới đây là cấu trúc cơ bản:

```
def grade_by_model(test_case, output):
    messages = []
    add_user_message(messages, eval_prompt)
    add_assistant_message(messages, "```json")
    eval_text = chat(messages, stop_sequences=["```"])
    return json.loads(eval_text)
```

> **EN:**
> The grading prompt should be comprehensive and include:

**VI:** Prompt chấm điểm cần toàn diện và bao gồm:

> **EN:**
> - Clear role definition for the grader

**VI:** - Xác định rõ vai trò cho bộ chấm điểm

> **EN:**
> - The original task

**VI:** - Tác vụ ban đầu

> **EN:**
> - The AI-generated solution to evaluate

**VI:** - Phương án do AI tạo ra cần được đánh giá

> **EN:**
> - Specific output format requirements

**VI:** - Yêu cầu cụ thể về định dạng đầu ra

> **EN:**
> Ask for more than just a score. Request strengths, weaknesses, and reasoning alongside the numerical score. This prevents the model from defaulting to middling scores like 6 and forces more thoughtful evaluation.

**VI:** Đừng chỉ yêu cầu mỗi điểm số. Hãy yêu cầu mô hình liệt kê cả điểm mạnh, điểm yếu và lập luận đi kèm với điểm số. Cách này giúp ngăn mô hình mặc định cho các điểm trung bình như 6 và buộc nó phải đánh giá kỹ lưỡng hơn.

## Integrating Graders into Your Workflow
## Tích hợp bộ chấm điểm vào quy trình làm việc

> **EN:**
> Once you have a grader function, integrate it into your test case runner:

**VI:** Khi đã có hàm chấm điểm, bạn hãy tích hợp nó vào trình chạy test case:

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

> **EN:**
> After running all test cases, calculate an average score to get an objective metric for your prompt's performance:

**VI:** Sau khi chạy xong toàn bộ các test case, hãy tính điểm trung bình để có được một chỉ số khách quan đánh giá hiệu quả của prompt:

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
> This gives you a concrete number to focus on improving. While model graders can be somewhat capricious and might benefit from better guidance, they provide a starting point for objective evaluation that you can iterate on and improve.

**VI:** Điều này mang lại cho bạn một con số cụ thể để tập trung cải thiện. Dù model grader đôi khi có thể hơi thất thường và sẽ hiệu quả hơn nếu được hướng dẫn rõ ràng hơn, chúng vẫn cung cấp một điểm khởi đầu để đánh giá khách quan, giúp bạn liên tục lặp lại và nâng cấp.

#### Downloads
#### Tải xuống

> **EN:**
> - [001_prompt_evals_grader.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289168) *(tải từ trang bài học)*

**VI:** - [001_prompt_evals_grader.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289168) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The next thing we're going to implement inside of our prompt evaluation workflow is a grading system. As a reminder, a grader is going to take in some output coming from our model. And then our hope is that the grader is going to give us some kind of objective signal. It might be a number or a true or false value. It could be really anything, but very commonly, very frequently, you're going to see a number output between 1 and 10. where 10 means that we got a very high quality output, and one means we got a very low quality output. Again, that's not a requirement. We don't have to get numbers out of these graders, but it's a very common practice that you're going to see very often. There's three different kinds of graders that we're going to discuss in this video. Code, model, and human. Let's first figure out what code-based graders are all about.

**VI [00:00]:** Phần tiếp theo mà chúng ta sẽ triển khai trong quy trình đánh giá (eval) prompt là một hệ thống chấm điểm. Nhắc lại một chút, grader sẽ nhận đầu ra từ mô hình của chúng ta, và kỳ vọng là grader sẽ trả về một loại tín hiệu khách quan nào đó. Đó có thể là một con số hoặc giá trị đúng/sai — thực ra là bất cứ thứ gì, nhưng rất phổ biến và thường gặp nhất là một con số đầu ra từ 1 đến 10, trong đó 10 nghĩa là đầu ra có chất lượng rất cao và 1 nghĩa là chất lượng rất thấp. Một lần nữa, đây không phải là quy định bắt buộc. Chúng ta không nhất thiết phải lấy ra con số từ các grader này, nhưng đó là cách làm rất phổ biến mà bạn sẽ thấy thường xuyên. Có ba loại grader khác nhau mà chúng ta sẽ thảo luận trong video này: code, model và human. Trước tiên hãy cùng tìm hiểu xem grader dựa trên code là gì.

> **EN [00:43]:** With a code-based grader, we're going to take the output from our model and feed it into a snippet of code that you and I author. Inside this code, we can do just about any kind of programmatic check you can imagine. So we might verify to make sure that the output from the model was not too long or too short. We might make sure that the output does have or doesn't have certain words. If we are returning JSON or code, we can do syntax validation programmatically, and we can even do more complex checks like implement a readability score, where we make sure that the generated text is at an appropriate reading level for our particular use case. The only requirement here is that when we run this code, we return some kind of actual signal we can use. And again, usually that's going to be a number between 1 and 10, but that is not a hard requirement.

**VI [00:43]:** Với code-based grader (bộ chấm điểm dựa trên mã), chúng ta sẽ lấy đầu ra từ mô hình và đưa vào một đoạn mã do bạn và tôi viết. Bên trong đoạn mã này, ta có thể thực hiện gần như mọi kiểu kiểm tra tự động nào mà bạn có thể hình dung. Chẳng hạn, ta có thể xác minh để đảm bảo đầu ra của mô hình không quá dài hoặc quá ngắn. Ta có thể kiểm tra xem đầu ra có chứa hoặc không chứa một số từ nhất định hay không. Nếu mô hình trả về JSON hoặc mã nguồn, ta có thể kiểm tra cú pháp tự động, thậm chí thực hiện các bước kiểm tra phức tạp hơn như tính điểm dễ đọc (readability score) để đảm bảo văn bản sinh ra có mức độ đọc hiểu phù hợp với trường hợp sử dụng cụ thể của mình. Yêu cầu duy nhất ở đây là khi chạy đoạn mã này, ta phải trả về một dạng tín hiệu thực tế có thể dùng được. Và như đã nói, thông thường đó sẽ là một con số từ 1 đến 10, nhưng đây không phải là yêu cầu bắt buộc.

> **EN [01:28]:** The next kind of grader that you're going to see very often is a model-based grader. This is where we take the output from our original model call, so the one that we already made, and we feed it into an additional model. So this is another API request. When we use a model grader, we get a tremendous amount of flexibility. We can ask a model to evaluate a response based upon its general quality, maybe how well it followed prompt instructions, maybe the completeness of the response, really just about anything you can imagine. Once again, the only real requirement here is that the model gives us back some kind of hard objective signal, usually as a number between one and 10. And then finally, human-based grading. With human-based grading, we're going to take all the outputs from our model and then put them in front of an actual person. This person is then going to be in charge of evaluating these responses in some particular way. As you can imagine, humans are very flexible, so we can ask them to evaluate responses in just about any fashion or for any metric you can possibly imagine.

**VI [01:28]:** Loại grader tiếp theo mà bạn sẽ gặp rất thường xuyên là model grader. Đây là cách chúng ta lấy đầu ra từ lần gọi mô hình ban đầu — tức là lần gọi mà chúng ta đã thực hiện — rồi đưa nó vào một mô hình bổ sung khác. Như vậy đây là một API request khác. Khi dùng model grader, chúng ta có được sự linh hoạt cực kỳ lớn. Chúng ta có thể yêu cầu mô hình đánh giá phản hồi dựa trên chất lượng chung, mức độ tuân thủ hướng dẫn trong prompt, hay tính đầy đủ của phản hồi — thực tế là gần như bất kỳ tiêu chí nào bạn có thể nghĩ ra. Một lần nữa, yêu cầu thực sự duy nhất ở đây là mô hình phải trả về cho chúng ta một tín hiệu khách quan rõ ràng, thường là một con số từ 1 đến 10. Và cuối cùng là chấm điểm thủ công bởi con người (human-based grading). Với phương pháp này, chúng ta lấy toàn bộ đầu ra từ mô hình rồi đưa cho một người thật xem xét. Người này sẽ chịu trách nhiệm đánh giá các phản hồi đó theo một cách thức nhất định. Như bạn có thể hình dung, con người rất linh hoạt, nên chúng ta có thể yêu cầu họ đánh giá phản hồi theo hầu như bất kỳ phương thức hay chỉ số nào mà bạn có thể nghĩ tới.

> **EN [02:23]:** The one big downside to human-based grading is that it generally does take a lot of time, and it's certainly very tedious work. Now, no matter what style of grading you are using, you need to decide upfront what your evaluation criteria is going to be. So in other words, exactly what aspects of these responses are you going to be focusing on? For our particular use case, I've centered on three different evaluation criteria. I think first off, we should evaluate the responses to make sure that we're only getting back Python, JSON, or regular expression without any additional explanation being provided by Claude. Secondly, whenever we get that Python JSON or regex, we should make sure that it has some valid syntax so that there should be no typos in there or anything like that. And then finally, we should probably do some general task following and make sure that the model clearly addressed the user's task and answered it with some generally accurate code that doesn't contain any major errors or logic mistakes. So for these three different evaluation criteria, I think we can evaluate the first two with a code grader. So

**VI [02:23]:** Nhược điểm lớn duy nhất của việc chấm điểm bởi con người là nó thường tốn rất nhiều thời gian, và chắc chắn là một công việc khá nhàm chán. Giờ thì dù bạn đang sử dụng kiểu chấm điểm nào, bạn đều cần quyết định trước các tiêu chí đánh giá của mình là gì. Nói cách khác, bạn sẽ tập trung vào chính xác những khía cạnh nào của các phản hồi này? Đối với trường hợp sử dụng cụ thể của chúng ta, tôi đã chốt lại ba tiêu chí đánh giá khác nhau. Trước hết, tôi nghĩ chúng ta nên đánh giá các phản hồi để đảm bảo chỉ nhận về Python, JSON hoặc biểu thức chính quy (regular expression) mà không có thêm bất kỳ lời giải thích nào do Claude đưa vào. Thứ hai, bất cứ khi nào nhận được Python, JSON hay regex đó, chúng ta cần đảm bảo nó có cú pháp hợp lệ để không có lỗi đánh máy hay vấn đề tương tự bên trong. Và cuối cùng, chúng ta nên kiểm tra mức độ bám sát yêu cầu tổng thể, đảm bảo mô hình giải quyết rõ ràng nhiệm vụ của người dùng và trả lời bằng đoạn code nhìn chung là chính xác, không chứa lỗi nghiêm trọng hay sai sót về mặt logic. Trong ba tiêu chí đánh giá này, tôi nghĩ chúng ta có thể đánh giá hai tiêu chí đầu bằng code grader. Như vậy,

> **EN [03:26]:** we can evaluate the format and make sure we got actual Python JSON or regex with code. And we can also validate the syntax of that code using well, additional code. And then finally, the general response and making sure that the user's question was clearly addressed, that would be more appropriate to address through a model grader given its flexibility. All right, let's start to implement first the model grader because that's believe it or not can be the easiest one to put together. I'm going to first begin by going back over to my notebook. I'm going to find that to-do. We had put together right here inside of our run test case function. And then right above that cell, I'm going to add a new cell with a function that I'm going to call grade_by_ model. And I'm going to assume that I'm going to pass in my test_case dictionary.

**VI [03:26]:** ta có thể đánh giá định dạng và đảm bảo mình nhận được đúng mã Python, JSON hoặc regex bằng chính mã nguồn. Ta cũng có thể kiểm tra cú pháp của đoạn mã đó bằng cách viết thêm mã kiểm tra. Cuối cùng, với câu trả lời tổng thể và việc đảm bảo câu hỏi của người dùng đã được giải đáp rõ ràng, việc xử lý qua một model grader sẽ phù hợp hơn nhờ tính linh hoạt của nó. Được rồi, hãy bắt đầu triển khai model grader trước, vì tin hay không thì đây có thể là phần dễ ghép lại nhất. Trước tiên, tôi sẽ quay lại notebook của mình. Tôi sẽ tìm phần to-do mà chúng ta đã đặt ngay bên trong hàm run_test_case. Sau đó, ngay phía trên ô đó, tôi sẽ thêm một ô mới chứa hàm mà tôi đặt tên là grade_by_model. Và tôi giả định rằng mình sẽ truyền vào dictionary test_case.

> **EN [04:17]:** Remember, the test_case dictionary is essentially these objects right here. Each of these dataset values, these are our test cases. I'm also going to pass in the output from our original model call. And then inside of here, we're going to essentially make a call off to a model and ask it to grade the output. So for this, we usually end up writing a fairly long prompt. And again, just to save us a little bit of time, I'm going to copy paste a prompt in. So here we go. I'm going to paste this in. And yes, it is a little bit long, but this is kind of the bare minimum of what we want. So this prompt is going to set a role. It's then going to ask very clearly for the model to evaluate a AI generated solution. We're then going to print out the task. We're then going to list out the solution that was generated by the model. And then we're going to provide some directions on exactly how to respond. In this particular case, I'm asking the model to give me a list of strengths and weaknesses of the AI generated

**VI [04:17]:** Hãy nhớ rằng dictionary test_case về cơ bản chính là những đối tượng ngay đây. Mỗi giá trị trong bộ dữ liệu này chính là một test case của chúng ta. Tôi cũng sẽ truyền vào đầu ra từ lệnh gọi mô hình ban đầu. Và bên trong hàm này, về cơ bản chúng ta sẽ gọi tới một mô hình và yêu cầu nó chấm điểm đầu ra đó. Vì thế, ta thường sẽ viết một prompt khá dài. Một lần nữa, để tiết kiệm chút thời gian, tôi sẽ sao chép và dán sẵn một prompt vào đây. Xong rồi, tôi dán nó vào nhé. Đúng là nó hơi dài một chút, nhưng đây gần như là mức tối thiểu mà chúng ta cần. Prompt này sẽ thiết lập một vai trò. Tiếp đó, nó yêu cầu rất rõ ràng để mô hình đánh giá một phương án do AI tạo ra. Sau đó, chúng ta sẽ in ra tác vụ, rồi liệt kê phương án mà mô hình đã tạo. Cuối cùng, ta cung cấp một số chỉ dẫn về cách phản hồi chính xác. Trong trường hợp cụ thể này, tôi yêu cầu mô hình đưa ra danh sách các điểm mạnh và điểm yếu của phương án do AI tạo ra

> **EN [05:19]:** solution, along with some reasoning behind that and an actual score. Now we could just ask for a score by itself, but if you do so, you're gonna see very often you tend to get scores of just six. So if you don't ask for any additional strengths or weaknesses or reasoning, you're gonna very often just get very middling scores because the model kind of assumes, well, could be better, could be worse, we'll give it a six. By asking the model to provide some reasoning, strengths and weaknesses, you really make it hone in and decide upon a more concrete score. So now that we have that prompt in here, I'm going to call our additional grading model. So right underneath it, I'll again make a messages list.

**VI [05:19]:** giải pháp, kèm theo một số lập luận đằng sau đó và điểm số thực tế. Giờ thì chúng ta có thể chỉ yêu cầu mỗi điểm số thôi, nhưng nếu làm vậy, bạn sẽ thấy rất thường xuyên mình chỉ nhận được điểm 6. Tức là nếu bạn không yêu cầu thêm điểm mạnh, điểm yếu hay phần lập luận nào, bạn sẽ rất hay nhận được những mức điểm lưng chừng vì model kiểu như mặc định: ừm, có thể tốt hơn mà cũng có thể tệ hơn, thôi cho 6 điểm vậy. Bằng cách yêu cầu model đưa ra lập luận, điểm mạnh và điểm yếu, bạn thực sự buộc nó phải tập trung phân tích và chốt một mức điểm cụ thể hơn. Vậy là giờ đã có prompt ở đây, mình sẽ gọi model chấm điểm bổ sung. Ngay bên dưới nó, mình lại tạo một danh sách `messages`.

> **EN [06:01]:** I'll add in a user message. And then because we are getting back some JSON here, we need to once again, make sure we extract that cleanly by using a pre-filled assistant message and a stop sequence. So we'll add an assistant message. with `json` JSON, and then I'll get back some eval_text, and we'll call chat_with_messages and a stop sequence or stop_sequences of, once again, closing `json`. Now this eval_text should be a JSON object with this kind of structure right here. So I'm going to parse that and just return it. So return a json.loads with eval_text.

**VI [06:01]:** Tôi sẽ thêm vào một user message. Sau đó, vì kết quả trả về là JSON, chúng ta một lần nữa cần đảm bảo trích xuất nó thật gọn gàng bằng cách dùng một assistant message điền sẵn (pre-filled) và một stop sequence. Vì vậy, ta sẽ thêm một assistant message với `json` JSON, rồi nhận về chuỗi eval_text, và gọi chat_with_messages cùng một stop sequence hay stop_sequences, một lần nữa là thẻ đóng `json`. Lúc này, eval_text sẽ là một đối tượng JSON có cấu trúc như thế này. Vậy nên tôi sẽ phân tích cú pháp nó và trả về luôn: return json.loads với eval_text.

> **EN [06:53]:** Okay, so that is our model grader. That's really all it takes to at least get started. So now we need to make sure we actually call this grader to call the grader. I'll go down to our to-do right here. I'm going to replace score with model_grade. And that's going to be coming from our grade_by_ model function. And remember, we have to pass in the test_case, along with the output from actually running the prompt. And then from this, we're going to get a score from model_grade. And I'm also going to extract from that dictionary that gets returned the reasoning behind the score. Inside of this model_grade dictionary that we are returning, there is also going to be the strengths and weaknesses list. You could definitely extract those as well as you want, but I'm just going to keep our example a little bit more concise. I'm going to take the score and reasoning and put them into this final output dictionary. So I will add in some additional keys here of score. Oh, I already have score right there. My mistake.

**VI [06:53]:** Được rồi, đó chính là model grader của chúng ta. Để bắt đầu thì chỉ cần chừng đó thôi. Giờ thì ta cần đảm bảo mình thực sự gọi bộ chấm điểm này. Để gọi nó, tôi sẽ kéo xuống phần to-do ngay đây. Tôi sẽ thay thế score bằng model_grade, và giá trị này sẽ lấy từ hàm grade_by_model của chúng ta. Hãy nhớ rằng ta phải truyền vào test_case cùng với đầu ra thực tế khi chạy prompt. Từ kết quả đó, ta sẽ lấy ra score từ model_grade. Đồng thời, từ dictionary được trả về đó, tôi cũng sẽ trích xuất phần reasoning (lập luận) đằng sau điểm số. Bên trong dictionary model_grade trả về này cũng sẽ có danh sách strengths (điểm mạnh) và weaknesses (điểm yếu). Bạn hoàn toàn có thể trích xuất thêm các phần đó nếu muốn, nhưng ở đây tôi sẽ giữ cho ví dụ gọn gàng hơn một chút. Tôi sẽ lấy score và reasoning rồi đưa vào dictionary đầu ra cuối cùng này. Vậy nên tôi sẽ thêm một vài khóa ở đây là score. Ồ, tôi đã có sẵn score ngay kia rồi. Tôi nhầm chút.

> **EN [07:58]:** I don't need that, but I do need reasoning. And that will be reasoning. Okay, so that looks good. I'm not going to make sure I run these cells. I'm going to run that one, update run_test_case. And then I'm going to rerun my actual evaluation. That is going to take a while to complete. For me, it takes about 22 seconds this time around. And now if I print out those results, let's see what we get. So I've now got the generated output here. And if I scroll down a little bit, I can take a look at the score that was generated by the model and some reasoning behind that score. So in this case, I got an eight. That's not bad. And that's why I got the eight. And if I keep going down, the next one got a seven. And then finally, I got a six. So the last thing we would probably want to do here is take all these scores, add them together, get an average, and print that out.

**VI [07:58]:** Tôi không cần dòng đó, nhưng tôi cần reasoning, và giá trị của nó sẽ là reasoning. Được rồi, trông ổn đấy. Giờ tôi cần đảm bảo chạy các ô này. Tôi sẽ chạy ô đó, cập nhật run_test_case, rồi chạy lại phần đánh giá thực tế của mình. Quá trình này sẽ mất một lúc để hoàn tất. Với tôi thì lần này mất khoảng 22 giây. Giờ nếu tôi in các kết quả đó ra, hãy xem ta nhận được gì. Tôi đã có đầu ra được tạo ngay đây. Nếu cuộn xuống một chút, tôi có thể xem điểm số do mô hình chấm cùng một số lập luận đằng sau điểm số đó. Trong trường hợp này, tôi được 8 điểm. Không tệ chút nào. Và đây là lý do tại sao tôi được 8 điểm. Nếu tiếp tục kéo xuống, trường hợp tiếp theo được 7 điểm. Và cuối cùng, tôi được 6 điểm. Vậy việc cuối cùng chúng ta có thể muốn làm ở đây là lấy tất cả các điểm số này cộng lại, tính trung bình và in kết quả đó ra.

> **EN [08:54]:** So we get a final, very objective score to tell us how well our prompt is currently functioning. So to average all these scores out and print the results, I'm going to find the run_eval function right here. And I will calculate the average score with a comprehension of result['score'] for result in results. And I'm going to wrap that with a mean function call. And then I will import the mean function from the statistics package. One last step. Let's make sure we actually print out that average score. We'll do a print("Average score: " + str(average_score)) like so. All right, now I'm going to run this code just one more time to make sure everything is working as expected. And after it runs, I see that I do get, in fact, an average score of 7.33. And once again, this gives us finally an actual objective metric. Yeah, it's being graded by a model that might be a little bit capricious sometimes.

**VI [08:54]:** Như vậy chúng ta có được một điểm số cuối cùng rất khách quan, cho biết prompt hiện tại đang hoạt động tốt đến đâu. Để tính trung bình toàn bộ các điểm này và in kết quả ra, tôi sẽ tìm hàm run_eval ngay đây. Tôi sẽ tính điểm trung bình bằng một biểu thức comprehension là result['score'] for result in results, rồi bọc nó trong lời gọi hàm mean. Sau đó, tôi sẽ import hàm mean từ gói statistics. Một bước cuối cùng nữa: hãy đảm bảo chúng ta thực sự in điểm trung bình đó ra. Ta sẽ viết print("Average score: " + str(average_score)) như thế này. Được rồi, giờ tôi sẽ chạy đoạn mã này thêm một lần nữa để chắc chắn mọi thứ hoạt động đúng như mong đợi. Sau khi chạy xong, tôi thấy mình nhận được điểm trung bình thực tế là 7.33. Và một lần nữa, điều này cuối cùng cũng mang lại cho ta một chỉ số khách quan thực thụ. Đúng là nó được chấm bởi một mô hình đôi khi có thể hơi thất thường một chút.

> **EN [09:54]:** And maybe we could give a better guidance on how to grade things, but at least we have a score that we can start to focus on and try to increase.

**VI [09:54]:** Và có lẽ chúng ta có thể đưa ra hướng dẫn rõ ràng hơn về cách chấm điểm, nhưng ít nhất ta đã có một điểm số để bắt đầu tập trung theo dõi và tìm cách cải thiện.
