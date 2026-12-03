# 5.1 — Prompt engineering
**Tiêu đề (VI):** Kỹ thuật Prompt Engineering
- **Khóa học:** Building with the Claude API · **Chương 5:** Prompt engineering techniques
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287745
- **Bản tiếng Anh nguyên gốc:** [`01-prompt-engineering.en.md`](./01-prompt-engineering.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Prompt engineering is about taking a prompt you've written and improving it to get more reliable, higher-quality outputs. This process involves iterative refinement - starting with a basic prompt, evaluating its performance, then systematically applying engineering techniques to improve it.

**VI:** Prompt engineering xoay quanh việc lấy một prompt bạn đã viết và cải thiện nó để thu được kết quả đầu ra ổn định và chất lượng cao hơn. Quá trình này diễn ra theo chu trình tinh chỉnh lặp đi lặp lại — bắt đầu từ một prompt cơ bản, đánh giá hiệu quả của nó, sau đó áp dụng có hệ thống các kỹ thuật prompt engineering để cải thiện.

## The Iterative Improvement Process
## Quy trình cải thiện lặp đi lặp lại

> **EN:**
> The approach follows a clear cycle that you can repeat until you achieve your desired results:

**VI:** Phương pháp này tuân theo một chu trình rõ ràng mà bạn có thể lặp lại cho đến khi đạt được kết quả mong muốn:

> **EN:**
> - **Set a goal** - Define what you want your prompt to accomplish

**VI:** - **Đặt mục tiêu** - Xác định điều bạn muốn prompt của mình đạt được

> **EN:**
> - **Write an initial prompt** - Create a basic first attempt

**VI:** - **Viết prompt ban đầu** - Tạo bản thử nghiệm đầu tiên ở mức cơ bản

> **EN:**
> - **Evaluate the prompt** - Test it against your criteria

**VI:** - **Đánh giá prompt** - Kiểm thử prompt dựa trên các tiêu chí của bạn

> **EN:**
> - **Apply prompt engineering techniques** - Use specific methods to improve performance

**VI:** - **Áp dụng các kỹ thuật prompt engineering** - Sử dụng các phương pháp cụ thể để cải thiện hiệu quả

> **EN:**
> - **Re-evaluate** - Verify that your changes actually improved the results

**VI:** - **Đánh giá lại** - Xác minh rằng các thay đổi của bạn thực sự giúp kết quả tốt hơn

> **EN:**
> You repeat the last two steps until you're satisfied with the performance. Each iteration should show measurable improvement in your evaluation scores.

**VI:** Bạn lặp lại hai bước cuối cho đến khi hài lòng với hiệu quả đạt được. Mỗi vòng lặp cần cho thấy sự cải thiện đo lường được trong điểm đánh giá của bạn.

## Setting Up Your Evaluation Pipeline
## Thiết lập pipeline đánh giá

> **EN:**
> To demonstrate this process, we'll work with a practical example: creating a prompt that generates one-day meal plans for athletes. The prompt needs to take into account an athlete's height, weight, goals, and dietary restrictions, then produce a comprehensive meal plan.

**VI:** Để minh họa quy trình này, chúng ta sẽ làm việc với một ví dụ thực tế: tạo một prompt lập thực đơn một ngày cho vận động viên. Prompt cần xét đến chiều cao, cân nặng, mục tiêu và các chế độ ăn kiêng hoặc hạn chế thực phẩm của vận động viên, sau đó tạo ra một kế hoạch bữa ăn toàn diện.

> **EN:**
> The evaluation setup uses a `PromptEvaluator` class that handles dataset generation and model grading. When creating your evaluator instance, you can control concurrency with the `max_concurrent_tasks` parameter:

**VI:** Hệ thống đánh giá sử dụng lớp `PromptEvaluator` để xử lý việc tạo bộ dữ liệu và chấm điểm bằng model. Khi khởi tạo đối tượng evaluator, bạn có thể kiểm soát mức độ xử lý đồng thời thông qua tham số `max_concurrent_tasks`:

```
evaluator = PromptEvaluator(max_concurrent_tasks=5)
```

> **EN:**
> Start with a low concurrency value (like 3) to avoid rate limit errors. You can increase it if your API quota allows for faster processing.

**VI:** Hãy bắt đầu với giá trị đồng thời thấp (như 3) để tránh lỗi giới hạn tốc độ (rate limit). Bạn có thể tăng giá trị này nếu hạn mức API của bạn cho phép xử lý nhanh hơn.

## Generating Test Data
## Tạo dữ liệu kiểm thử

> **EN:**
> The evaluation system can automatically generate test cases based on your prompt requirements. You define what inputs your prompt needs:

**VI:** Hệ thống đánh giá có thể tự động tạo các test case dựa trên yêu cầu của prompt. Bạn chỉ cần định nghĩa những đầu vào mà prompt của bạn cần:

```
dataset = evaluator.generate_dataset(
 task_description="Write a compact, concise 1 day meal plan for a single athlete",
 prompt_inputs_spec={
 "height": "Athlete's height in cm",
 "weight": "Athlete's weight in kg",
 "goal": "Goal of the athlete",
 "restrictions": "Dietary restrictions of the athlete"
 },
 output_file="dataset.json",
 num_cases=3
)
```

> **EN:**
> Keep the number of test cases low (2-3) during development to speed up your iteration cycle. You can increase this for final validation.

**VI:** Hãy giữ số lượng test case ở mức thấp (2-3) trong quá trình phát triển để đẩy nhanh chu kỳ lặp. Bạn có thể tăng số lượng này khi kiểm định cuối cùng.

## Writing Your Initial Prompt
## Viết prompt ban đầu

> **EN:**
> Start with a simple, naive prompt to establish a baseline. Here's an example of a deliberately basic first attempt:

**VI:** Hãy bắt đầu bằng một prompt đơn giản, thô sơ để thiết lập mốc cơ sở (baseline). Dưới đây là ví dụ về một bản thử đầu tiên được viết đơn giản một cách có chủ đích:

```
def run_prompt(prompt_inputs):
 prompt = f"""
What should this person eat?

- Height: {prompt_inputs["height"]}
- Weight: {prompt_inputs["weight"]}
- Goal: {prompt_inputs["goal"]}
- Dietary restrictions: {prompt_inputs["restrictions"]}
"""

 messages = []
 add_user_message(messages, prompt)
 return chat(messages)
```

> **EN:**
> This basic prompt will likely produce poor results, but it gives you a starting point to measure improvement against.

**VI:** Prompt cơ bản này nhiều khả năng sẽ cho kết quả kém, nhưng nó cung cấp cho bạn điểm xuất phát để đo lường mức độ cải thiện về sau.

## Adding Evaluation Criteria
## Thêm tiêu chí đánh giá

> **EN:**
> When running your evaluation, you can specify additional criteria that the grading model should consider:

**VI:** Khi chạy đánh giá, bạn có thể chỉ định thêm các tiêu chí mà model chấm điểm cần cân nhắc:

```
results = evaluator.run_evaluation(
 run_prompt_function=run_prompt,
 dataset_file="dataset.json",
 extra_criteria="""
The output should include:
- Daily caloric total
- Macronutrient breakdown
- Meals with exact foods, portions, and timing
"""
)
```

> **EN:**
> This helps ensure your prompt is evaluated against the specific requirements that matter for your use case.

**VI:** Điều này giúp đảm bảo prompt của bạn được đánh giá dựa trên những yêu cầu cụ thể thực sự quan trọng đối với bài toán của bạn.

## Analyzing Results
## Phân tích kết quả

> **EN:**
> After running an evaluation, you'll get both a numerical score and a detailed HTML report. The report shows you exactly how each test case performed, including the model's reasoning for each score.

**VI:** Sau khi chạy đánh giá, bạn sẽ nhận được cả điểm số lẫn báo cáo HTML chi tiết. Báo cáo cho thấy chính xác từng test case hoạt động ra sao, bao gồm cả lập luận của model cho từng mức điểm.

> **EN:**
> Don't be discouraged by low initial scores - a score of 2.3 out of 10 is typical for a first attempt. The goal is to see consistent improvement as you apply engineering techniques.

**VI:** Đừng nản lòng trước điểm số ban đầu thấp — mức điểm 2.3 trên 10 là điều bình thường ở lần thử đầu tiên. Mục tiêu là thấy được sự cải thiện ổn định khi bạn áp dụng các kỹ thuật prompt engineering.

> **EN:**
> The detailed evaluation report helps you understand exactly where your prompt is failing and what improvements are needed. Use this feedback to guide your next iteration.

**VI:** Báo cáo đánh giá chi tiết giúp bạn hiểu chính xác prompt của mình đang yếu ở đâu và cần cải thiện những gì. Hãy sử dụng phản hồi này để định hướng cho vòng lặp tiếp theo.

## Next Steps
## Các bước tiếp theo

> **EN:**
> With your baseline established, you're ready to start applying specific prompt engineering techniques. Each technique you learn should result in measurable improvement in your evaluation scores, gradually transforming your basic prompt into a reliable, high-performing tool.

**VI:** Khi đã thiết lập xong mốc cơ sở, bạn đã sẵn sàng bắt đầu áp dụng các kỹ thuật prompt engineering cụ thể. Mỗi kỹ thuật bạn học đều sẽ mang lại sự cải thiện đo lường được trong điểm đánh giá, dần biến prompt cơ bản thành một công cụ đáng tin cậy và hiệu quả cao.

> **EN:**
> Remember that prompt engineering is an iterative process. The key is to make one change at a time, evaluate the impact, and build on what works. This systematic approach ensures you understand which techniques provide the most value for your specific use case.

**VI:** Hãy nhớ rằng prompt engineering là một quá trình lặp đi lặp lại. Bí quyết là mỗi lần chỉ thực hiện một thay đổi, đánh giá tác động của nó và phát triển tiếp trên những gì hiệu quả. Cách tiếp cận có hệ thống này đảm bảo bạn hiểu rõ kỹ thuật nào mang lại giá trị cao nhất cho trường hợp sử dụng cụ thể của mình.

#### Downloads
#### Tải xuống

> **EN:**
> - [001_prompting.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287745) *(tải từ trang bài học)*

**VI:** - [001_prompting.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287745) *(tải từ trang bài học)*

> **EN:**
> - [002_prompting_completed.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287745) *(tải từ trang bài học)*

**VI:** - [002_prompting_completed.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287745) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that we've got a handle on prompt evaluation, we're going to move on to the world of prompt engineering. Remember, prompt engineering is all about taking a prompt we've written and improving it in some way to get more reliable outputs and higher quality outputs. To understand prompt engineering, we're going to go through a series of videos in this module, and I want to very quickly help you understand how the module is set up. In this video and the next, we're going to write out an initial prompt. And then in the coming videos, we're going to try to improve it step by step by implementing new prompt engineering techniques on that original prompt. So in short, in this video, we're going to set a goal. So something we want our prompt to do, we're then going to write an initial version of that prompt. So kind of like a really poor first attempt.

**VI [00:00]:** Bây giờ khi đã nắm vững cách đánh giá prompt, chúng ta sẽ bước sang thế giới của prompt engineering. Hãy nhớ rằng, prompt engineering xoay quanh việc lấy một prompt chúng ta đã viết và cải thiện nó theo một cách nào đó để nhận được kết quả đầu ra ổn định và chất lượng cao hơn. Để hiểu về prompt engineering, chúng ta sẽ đi qua một loạt video trong học phần này, và tôi muốn giới thiệu nhanh để bạn hiểu cách học phần được thiết kế. Trong video này và video tiếp theo, chúng ta sẽ viết ra một prompt ban đầu. Sau đó trong các video kế tiếp, chúng ta sẽ tìm cách cải thiện nó từng bước bằng cách áp dụng các kỹ thuật prompt engineering mới lên chính prompt gốc đó. Nói ngắn gọn, trong video này, chúng ta sẽ đặt ra một mục tiêu — tức là điều chúng ta muốn prompt thực hiện — rồi viết phiên bản đầu tiên cho prompt đó, một bản thử nghiệm đầu tiên còn rất sơ khai.

> **EN [00:42]:** We will then eval the prompt, and then we're going to see right away we get a very poor evaluation score. And then as I mentioned in the coming videos, we're going to learn about and apply some different prompt engineering techniques. And as we apply each of these, we're going to run our evaluation again and see that we are getting better performance with every single improvement we make. Now to run these evals, we're going to use that same kind of eval pipeline that we put together in the previous module. Just one little twist here, something you really need to be aware of if you want to follow along and code with me. I took our original eval pipeline that we put together in the last module, and I made a couple of different improvements to it to make sure that it can work with just about any prompt, as opposed to the very specific prompt we were working on previously. So to get this updated notebook that has this more flexible evaluation pipeline, make sure you download the accompanying notebook named 001 underscore prompting. Before you open up that notebook, however, I want to very quickly tell you about the goal of our prompt.

**VI [00:42]:** Sau đó, chúng ta sẽ chạy eval cho prompt và sẽ thấy ngay rằng kết quả nhận được một điểm đánh giá rất thấp. Tiếp theo, như tôi đã đề cập, trong các video tới chúng ta sẽ tìm hiểu và áp dụng một số kỹ thuật prompt engineering khác nhau. Khi áp dụng từng kỹ thuật đó, chúng ta sẽ chạy lại đánh giá và thấy hiệu quả được cải thiện sau mỗi lần tinh chỉnh. Để chạy các bài eval này, chúng ta sẽ dùng lại cùng kiểu pipeline eval đã xây dựng ở học phần trước. Chỉ có một điểm thay đổi nhỏ mà bạn cần lưu ý nếu muốn làm theo và viết code cùng tôi: tôi đã lấy pipeline eval ban đầu ở học phần trước và cải tiến thêm một vài chỗ để đảm bảo nó có thể hoạt động với hầu hết mọi prompt, thay vì chỉ phục vụ duy nhất prompt cụ thể mà chúng ta làm trước đây. Vì vậy, để tải notebook cập nhật có pipeline đánh giá linh hoạt hơn này, bạn nhớ tải xuống notebook đi kèm có tên 001_prompting. Tuy nhiên, trước khi mở notebook đó lên, tôi muốn nói nhanh với bạn về mục tiêu của prompt lần này.

> **EN [01:42]:** So this initial prompt that we're going to write and exactly what it is intended to do. All right, so we're gonna make a prompt that's going to hopefully generate a one-day meal plan for an athlete based upon their height, weight, some kind of physical goal that they might have, and any dietary restrictions they might have. So you can imagine that we are going to take in some kind of sample input that describes an athlete. Maybe there are height, weight, goal, and dietary restrictions. We're then going to interpolate all those inputs into our prompt. And then we're going to send that off to our model. And hopefully we'll get back some kind of output, like what you see on the right-hand side. This is what we're really going for. This is our ideal output. In the first version of our prompt, we're going to get some output that looks nothing like what you see here on the right-hand side, but through a variety of different prompt-entering techniques, we're going to eventually refine the prompt and eventually hopefully get something that looks almost exactly like this. All right, so now that we understand our goal, let's open up that new notebook. So remember, 001 prompting. I can give you a very quick tour of it because there are a couple of

**VI [01:42]:** Tức là prompt ban đầu mà chúng ta sắp viết và chính xác thì nó được thiết kế để làm gì. Được rồi, chúng ta sẽ tạo một prompt nhằm lập ra thực đơn một ngày cho một vận động viên dựa trên chiều cao, cân nặng, một mục tiêu thể chất nào đó mà họ có, cũng như bất kỳ hạn chế ăn uống nào của họ. Bạn có thể hình dung chúng ta sẽ nhận vào một dữ liệu mẫu mô tả một vận động viên — có thể gồm chiều cao, cân nặng, mục tiêu và chế độ ăn kiêng. Sau đó chúng ta sẽ chèn toàn bộ các đầu vào đó vào prompt rồi gửi lên model. Và hy vọng chúng ta sẽ nhận lại được một kết quả đầu ra giống như những gì bạn thấy ở phía bên phải đây. Đây chính là thứ chúng ta đang hướng tới — đầu ra lý tưởng của chúng ta. Ở phiên bản đầu tiên của prompt, chúng ta sẽ nhận được kết quả chẳng giống chút nào với những gì hiển thị bên phải, nhưng thông qua nhiều kỹ thuật prompt engineering khác nhau, cuối cùng chúng ta sẽ tinh chỉnh prompt và hy vọng thu được kết quả gần như giống hệt như thế. Rồi, giờ khi đã hiểu rõ mục tiêu, hãy cùng mở notebook mới đó lên. Nhớ nhé, là 001_prompting. Tôi sẽ điểm qua thật nhanh nội dung bên trong vì có một vài

> **EN [02:44]:** things have changed compared to the last module. And just make sure everything inside there is super clear. We'll then use the notebook to generate our initial data set. All right, so I've opened up that notebook. Right away, you'll notice there are a couple of collapsed cells at the top. So this is a lot of different setup code. Just make sure you execute those cells at least one time. So I can do so right away. Next up, you'll see that I'm creating an instance of something called a prompt evaluator. Prompt evaluator is a class I created that wraps up all the data set generation, all the model grading, just about everything is wrapped up inside of this class. The class takes one argument, max concurrent tasks. So this class supports concurrency.

**VI [02:44]:** điểm đã thay đổi so với học phần trước, và để đảm bảo mọi thứ bên trong đều hoàn toàn rõ ràng. Sau đó chúng ta sẽ dùng notebook này để tạo bộ dữ liệu ban đầu. Rồi, tôi đã mở notebook đó lên. Ngay lập tức, bạn sẽ thấy có một vài cell đang được thu gọn ở phía trên cùng. Đây là phần code thiết lập ban đầu. Bạn chỉ cần nhớ chạy các cell đó ít nhất một lần. Tôi sẽ chạy ngay bây giờ. Tiếp theo, bạn sẽ thấy tôi tạo một đối tượng từ một lớp gọi là PromptEvaluator. PromptEvaluator là lớp tôi tạo ra để gói gọn toàn bộ việc tạo bộ dữ liệu, chấm điểm bằng model — gần như mọi thứ đều nằm gọn trong lớp này. Lớp này nhận một tham số là max_concurrent_tasks, tức là nó có hỗ trợ xử lý đồng thời.

> **EN [03:26]:** We can make multiple API calls at the same time. The upside to this is that it's going to dramatically speed up our eVal process and the data set generation process as well. But I do need you to be aware that depending upon your service quota, you may or may not very quickly start to run into some rate limit errors. So if you see any rate limit errors at all, as you go through this module, I would highly encourage you to change this value right here all the way down to the default of one. which means no concurrency at all. For me personally, I have super high rate limits. So I'm going to dial this all the way up to a concurrency of 50. Chances are you are not going to be able to use 50. So don't try 50. I would really recommend maybe starting off at three.

**VI [03:26]:** Chúng ta có thể thực hiện nhiều API call cùng một lúc. Lợi ích của việc này là nó sẽ tăng tốc đáng kể quá trình eval cũng như quá trình tạo tập dữ liệu (dataset). Tuy nhiên, bạn cần lưu ý rằng tùy thuộc vào hạn mức dịch vụ (service quota) của mình, bạn có thể nhanh chóng gặp phải các lỗi rate limit. Vì vậy, nếu bạn gặp bất kỳ lỗi rate limit nào khi thực hành module này, tôi đặc biệt khuyến khích bạn giảm giá trị ngay tại đây xuống mức mặc định là 1, tức là hoàn toàn không chạy đồng thời (concurrency). Cá nhân tôi có mức rate limit rất cao, nên tôi sẽ tăng mức concurrency này lên hẳn 50. Rất có thể bạn sẽ không dùng được mức 50 đâu, nên đừng thử 50 nhé. Tôi khuyên bạn nên bắt đầu với mức 3.

> **EN [04:08]:** And then if you see any rate limit errors, start to go down to two or one. Again, I'm going to use 50 just so you can see some immediate feedback on my screen as I run all these different steps. I'm going to make sure I run that cell. And then let's get started on generating our actual data set. So to generate the data set, I've added this new generate data set method for us. To use this method, we're going to describe the overall purpose of our prompt. So kind of what our prompt is supposed to do. For you and I, we're trying to work on a prompt that is going to write a compact, concise, one day meal plan for a single athlete. And then inside of this prompt input spec, we're gonna have a dictionary that's gonna list out all the different inputs that our prompt requires. As we saw just a moment ago, our prompt is gonna require a height, a weight, a goal, and some dietary restrictions. So these are some extra properties that are gonna be generated as a part of the data set. And eventually we're gonna take them, test case by test case, and interpolate them into our prompt.

**VI [04:08]:** Sau đó, nếu thấy bất kỳ lỗi rate limit nào, hãy hạ xuống 2 hoặc 1. Nhắc lại là tôi dùng 50 chỉ để bạn có thể thấy phản hồi ngay lập tức trên màn hình khi tôi chạy các bước khác nhau. Tôi sẽ chạy cell đó trước, rồi chúng ta bắt đầu tạo tập dữ liệu thực tế nhé. Để tạo tập dữ liệu, tôi đã thêm phương thức tạo tập dữ liệu mới này cho chúng ta. Khi sử dụng phương thức này, chúng ta sẽ mô tả mục đích tổng thể của prompt — tức là những gì prompt của chúng ta cần thực hiện. Với bài này, chúng ta đang xây dựng một prompt để viết thực đơn ăn uống trong một ngày thật gọn gàng, súc tích cho một vận động viên. Tiếp theo, bên trong phần đặc tả đầu vào của prompt (prompt input spec), chúng ta sẽ có một dictionary liệt kê tất cả các đầu vào khác nhau mà prompt yêu cầu. Như đã thấy ban nãy, prompt của chúng ta sẽ cần chiều cao, cân nặng, mục tiêu và các hạn chế về chế độ ăn uống. Đây là những thuộc tính bổ sung sẽ được tạo ra như một phần của tập dữ liệu. Cuối cùng, chúng ta sẽ lấy từng test case một và nội suy (interpolate) các giá trị đó vào prompt.

> **EN [05:12]:** So I'm gonna fill out all four of these different properties. My height is going to be the height in CM and just be clear I'll put in athlete's height. And I'm going to duplicate that because it's going to be just about the same. We're going to do our weight in kilograms. My goal is going to be the goal of the athlete and my restrictions will be a dietary restrictions of the athlete. And the last input for you to be aware of is number of test cases to generate. I would really recommend that you just leave this at three because it's going to allow you to get through this module way faster because the eVals are going to run much more quickly. Just remember, as I mentioned many times whenever we do an eVal in reality, we want to have a really solid, really large number of test cases. So I'm going to dial mine personally way up. I do not recommend you do this. I recommend you leave it at like two or three, just

**VI [05:12]:** Vậy tôi sẽ điền đầy đủ cả bốn thuộc tính này. Chiều cao sẽ tính bằng cm, và để rõ ràng hơn tôi sẽ ghi là chiều cao của vận động viên. Tôi sẽ nhân bản dòng đó vì cấu trúc gần như giống nhau: cân nặng sẽ tính bằng kilôgam. Mục tiêu sẽ là mục tiêu của vận động viên, còn hạn chế sẽ là các hạn chế về chế độ ăn uống của vận động viên. Đầu vào cuối cùng bạn cần lưu ý là số lượng test case cần tạo. Tôi thực sự khuyên bạn chỉ nên để ở mức 3, vì điều này giúp bạn đi qua module này nhanh hơn nhiều do các eval sẽ chạy nhanh hơn hẳn. Chỉ cần nhớ rằng, như tôi đã nhắc nhiều lần, khi thực hiện eval trong thực tế, chúng ta luôn muốn có một số lượng test case thật vững chắc và thật lớn. Vì vậy, cá nhân tôi sẽ tăng con số của mình lên rất cao. Tôi không khuyên bạn làm theo; tôi khuyên bạn nên để ở mức 2 hoặc 3 thôi,

> **EN [06:15]:** to make sure all your evals run very quickly. But again, I'm going to dial mine all the way up to 50. Once I put this all together, I'm going to run the cell and that's going to generate my data set. Once I have generated my data set, I can open up the data set.json file, which should be created in the same directory. And we're going to see all these different individual data sets have been generated. So they have a pretty similar structure to what we were doing on our previous module when we were talking about prompt eVals. I'm going to go back over to my notebook and then scroll down a little bit to the run prompt function. This is where we are going to write out our prompt and then eventually improve it over time. This function gets called one time for every test case that you generated. Whenever this function is called, it's going to receive your test cases prompt inputs as its only argument. So in other words, prompt inputs right there is going to be that dictionary. And then that function is going to be called again, and it will be that dictionary, and then again, and it will be that dictionary and so on. So we're going to take this dictionary and we're going to interpolate those inputs into this prompt that we're going to write out right

**VI [06:15]:** để đảm bảo tất cả các eval của bạn chạy thật nhanh. Nhưng nhắc lại, tôi sẽ tăng mức của mình lên hẳn 50. Sau khi thiết lập xong xuôi, tôi sẽ chạy cell này để tạo tập dữ liệu của mình. Khi đã tạo xong, tôi có thể mở tệp dataset.json được tạo trong cùng thư mục. Chúng ta sẽ thấy toàn bộ các mục dữ liệu riêng lẻ đã được tạo ra — cấu trúc của chúng khá giống với những gì chúng ta đã làm ở module trước khi nói về prompt eval. Tôi sẽ quay lại notebook và cuộn xuống một chút tới hàm chạy prompt. Đây là nơi chúng ta sẽ viết prompt của mình và dần cải thiện nó theo thời gian. Hàm này sẽ được gọi một lần cho mỗi test case mà bạn đã tạo. Mỗi khi được gọi, hàm sẽ nhận các đầu vào prompt của test case làm đối số duy nhất. Nói cách khác, đầu vào prompt ngay tại đó chính là dictionary kia; rồi hàm lại được gọi tiếp với dictionary tiếp theo, cứ thế lặp lại. Vậy nên chúng ta sẽ lấy dictionary này và nội suy các đầu vào đó vào prompt mà chúng ta sắp viết ngay

> **EN [07:18]:** here. Let's immediately write out a first version of our prompt. And it's going to be very simple, very naive. We're going to get a very bad eval score, but it will at least get us started. So I'm going to write in my initial starting frontier and I'm going to use a very bad prompt. I'll say, what should this person eat? And then I'm going to list out their height. their weight, their goal, and dietary restrictions. And then for each of these, I'm going to interpolate in a value from prompt inputs. So the first one will be the height. And I'm going to copy paste that just a save a little bit of time and update the keys on each one. So make sure you have first height and then we want the weight and then our goal and then restrictions. All right, once we have our starter prompt in here, I'm going to run that cell. And then let's do our eVal. So we can run our eVal down here at the very bottom. Now, before we run our eVal,

**VI [07:18]:** tại đây. Hãy viết ngay phiên bản đầu tiên cho prompt của chúng ta. Nó sẽ rất đơn giản, rất sơ khai. Chúng ta sẽ nhận được điểm eval rất tệ, nhưng ít nhất nó giúp chúng ta bắt đầu. Vậy tôi sẽ viết vào prompt khởi đầu của mình — và tôi sẽ cố tình dùng một prompt rất tệ. Tôi sẽ viết: "Người này nên ăn gì?" rồi liệt kê chiều cao, cân nặng, mục tiêu và các hạn chế về chế độ ăn uống của họ. Với mỗi mục này, tôi sẽ nội suy giá trị từ các đầu vào prompt. Đầu tiên sẽ là chiều cao. Tôi sẽ sao chép và dán lại để tiết kiệm chút thời gian rồi cập nhật các khóa (key) cho từng mục. Hãy đảm bảo bạn có chiều cao trước, tiếp theo là cân nặng, rồi mục tiêu và các hạn chế. Được rồi, khi đã có prompt khởi đầu ở đây, tôi sẽ chạy cell đó. Tiếp theo hãy thực hiện eval — chúng ta có thể chạy eval ở ngay phía dưới cùng này. Trước khi chạy eval,

> **EN [08:22]:** I want you to know that this function that's going to actually kick off the evaluation process, it takes in one additional keyword argument that I'm not showing here. It's called extra criteria. It's going to be a string. This string is going to be used during the model grading process. This extra criteria thing just allows you and I as developers to put in some extra criteria that the model should consider whenever it's doing some grading. So I'm going to say specifically to make sure that the output should include a daily caloric total, a macro nutrient breakdown. and meals with exact foods, portions, and timing.

**VI [08:22]:** tôi muốn bạn biết rằng hàm khởi chạy quá trình đánh giá (evaluation) này có nhận thêm một keyword argument nữa mà tôi chưa hiển thị ở đây. Nó được gọi là extra criteria (tiêu chí bổ sung) và có kiểu chuỗi (string). Chuỗi này sẽ được sử dụng trong quá trình model chấm điểm (grading). Tham số extra criteria này cho phép lập trình viên chúng ta đưa thêm một số tiêu chí mà model cần xem xét khi thực hiện chấm điểm. Vì vậy, tôi sẽ chỉ định cụ thể để đảm bảo đầu ra phải bao gồm tổng lượng calo hằng ngày, phân tích chi tiết các chất dinh dưỡng đa lượng (macronutrient), cùng các bữa ăn kèm món ăn, khẩu phần và thời gian cụ thể.

> **EN [09:06]:** Again, this is just going to add in a little bit of extra validation or a little bit of extra grading criteria. All right, so now let's run our evaluation for the first version of our prompt and see how we're doing. All right, we get a absolutely terrible score. I get a 2.32. Now, just you know, you are probably going to end up getting a much better score than I get. The reason I have a very bad score here is that I'm using a model since that is not super smart. So it's going to tend to give me really bad output unless I'm very specific in how I prompt it. I am using this very bad model just so you can see the increase in score over time as we go throughout this module and add in all these different prompt engineering techniques. So again, you are probably going to get a better score. That's totally fine. Now, before we move on, there's one last thing I want to mention really quickly. Whenever you run any valuation, a file will be created in the same directory as your notebook called output.html. If you

**VI [09:06]:** Nhắc lại, phần này chỉ nhằm bổ sung thêm một chút kiểm tra hợp lệ (validation) hoặc tiêu chí chấm điểm phụ trợ. Được rồi, giờ hãy chạy đánh giá cho phiên bản đầu tiên của prompt và xem kết quả thế nào nhé. Chà, chúng ta nhận được một điểm số cực kỳ tệ — tôi chỉ được 2.32 điểm. Lưu ý rằng rất có thể bạn sẽ nhận được điểm cao hơn tôi nhiều. Lý do tôi bị điểm rất thấp ở đây là vì tôi đang dùng một model không quá thông minh, nên nó có xu hướng trả về kết quả rất tệ trừ khi tôi viết prompt thật cụ thể. Tôi cố tình dùng model kém này chỉ để bạn có thể thấy rõ điểm số tăng dần theo thời gian khi chúng ta đi qua module này và bổ sung các kỹ thuật prompt engineering khác nhau. Vậy nên nếu bạn đạt điểm cao hơn thì hoàn toàn bình thường nhé. Trước khi đi tiếp, có một điều cuối cùng tôi muốn nhắc nhanh: mỗi khi bạn chạy một lượt đánh giá, một tệp có tên `output.html` sẽ được tạo ra trong cùng thư mục với notebook của bạn. Nếu bạn

> **EN [10:09]:** open up that file inside of your browser with a simple drag and drop, you're going to see a really nicely formatted report that gives you output on every single test case that was executed along with the score, the reasoning, solution criteria, and so on. And you can also see the actual output too. So I'm going to use this little dashboard quite a bit in order to take a look at the output of the Eval and understand how I actually need to improve my prompt. All right, I apologize for the long video here, but now hopefully you have an idea of some of the setup that we're doing inside of this module. So now all we really have to do, as you can see, we have really bad score right now. All we have to do is start to improve our prompt. So let's start to take a look at our first prompt engineering technique in the next video.

**VI [10:09]:** mở tệp đó trong trình duyệt chỉ bằng thao tác kéo và thả đơn giản, bạn sẽ thấy một báo cáo được trình bày rất đẹp mắt, hiển thị kết quả của từng test case đã chạy kèm theo điểm số, phần lập luận, tiêu chí đánh giá, v.v. Bạn cũng có thể xem được cả đầu ra thực tế nữa. Tôi sẽ sử dụng bảng điều khiển nhỏ này khá thường xuyên để xem xét đầu ra của eval và hiểu rõ mình cần cải thiện prompt như thế nào. Được rồi, xin lỗi bạn vì video này hơi dài, nhưng hy vọng giờ đây bạn đã nắm được phần thiết lập mà chúng ta đang thực hiện trong module này. Như bạn thấy đấy, điểm số hiện tại của chúng ta đang rất tệ, nên việc cần làm tiếp theo chỉ đơn giản là bắt đầu cải thiện prompt. Hãy cùng tìm hiểu kỹ thuật prompt engineering đầu tiên trong video tiếp theo nhé.
