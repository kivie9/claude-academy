# 5.1 — Prompt engineering
**Tiêu đề (VI):** Kỹ thuật Prompt Engineering
- **Khóa học:** Claude on Google Cloud · **Chương 5:** Prompt engineering techniques
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289169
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
> - Set a goal - Define what you want your prompt to accomplish

**VI:** - Đặt mục tiêu - Xác định điều bạn muốn prompt thực hiện

> **EN:**
> - Write an initial prompt - Create a basic first attempt

**VI:** - Viết prompt ban đầu - Tạo phiên bản thử nghiệm cơ bản đầu tiên

> **EN:**
> - Evaluate the prompt - Test it against your criteria

**VI:** - Đánh giá prompt - Kiểm thử prompt dựa trên các tiêu chí của bạn

> **EN:**
> - Apply prompt engineering techniques - Use specific methods to improve performance

**VI:** - Áp dụng các kỹ thuật prompt engineering - Sử dụng các phương pháp cụ thể để cải thiện hiệu suất

> **EN:**
> - Re-evaluate - Verify that your changes actually improved the results

**VI:** - Đánh giá lại - Xác minh rằng các thay đổi của bạn thực sự đã cải thiện kết quả

> **EN:**
> You repeat the last two steps until you're satisfied with the performance. Each iteration should show measurable improvement in your evaluation scores.

**VI:** Bạn lặp lại hai bước cuối cho đến khi hài lòng với hiệu quả đạt được. Mỗi vòng lặp cần cho thấy sự cải thiện đo lường được trong điểm đánh giá của bạn.

## Example: Meal Planning for Athletes
## Ví dụ: Lập thực đơn cho vận động viên

> **EN:**
> Let's walk through a practical example. The goal is to create a prompt that generates a one-day meal plan for athletes based on their physical characteristics and requirements.

**VI:** Hãy cùng đi qua một ví dụ thực tế. Mục tiêu là tạo ra một prompt giúp lập thực đơn một ngày cho vận động viên dựa trên các đặc điểm thể chất và yêu cầu của họ.

> **EN:**
> The prompt takes these inputs and should produce a comprehensive meal plan with caloric totals, macronutrient breakdowns, and specific meal details with portions and timing.

**VI:** Prompt sẽ nhận các dữ liệu đầu vào này và cần tạo ra một thực đơn đầy đủ gồm tổng lượng calo, phân bổ các nhóm chất dinh dưỡng đa lượng (macronutrient), cùng chi tiết từng bữa ăn kèm khẩu phần và thời điểm cụ thể.

## Setting Up the Evaluation Framework
## Thiết lập khung đánh giá

> **EN:**
> To measure improvement systematically, you need a robust evaluation setup. The framework includes:

**VI:** Để đo lường mức độ cải thiện một cách có hệ thống, bạn cần một quy trình đánh giá (eval) vững chắc. Khung đánh giá này bao gồm:

> **EN:**
> - Dataset generation - Create test cases that represent real-world scenarios

**VI:** - Tạo tập dữ liệu - Xây dựng các test case mô phỏng các tình huống thực tế

> **EN:**
> - Automated scoring - Use consistent criteria to evaluate outputs

**VI:** - Chấm điểm tự động - Sử dụng các tiêu chí nhất quán để đánh giá kết quả đầu ra

> **EN:**
> - Performance tracking - Monitor improvements across iterations

**VI:** - Theo dõi hiệu suất - Giám sát mức độ cải thiện qua từng lần lặp

> **EN:**
> When setting up your evaluator, be mindful of API rate limits. Start with low concurrency (1-3 concurrent requests) and only increase if you don't encounter rate limiting errors.

**VI:** Khi thiết lập bộ đánh giá, hãy lưu ý đến giới hạn tần suất gọi API (rate limit). Hãy bắt đầu với mức concurrency (xử lý đồng thời) thấp (1-3 request đồng thời) và chỉ tăng lên nếu bạn không gặp lỗi giới hạn tần suất.

## Creating Your Initial Prompt
## Tạo prompt ban đầu

> **EN:**
> Start with something simple, even if you know it's not great. Here's an example of a basic first attempt:

**VI:** Hãy bắt đầu với một prompt đơn giản, ngay cả khi bạn biết nó chưa tốt. Dưới đây là ví dụ về phiên bản thử nghiệm cơ bản đầu tiên:

```
What should this person eat?

- Height: {prompt_inputs["height"]}
- Weight: {prompt_inputs["weight"]}
- Goal: {prompt_inputs["goal"]}
- Dietary restrictions: {prompt_inputs["restrictions"]}
```

> **EN:**
> This prompt is intentionally basic and will likely produce poor results. That's exactly what you want - a clear baseline to improve from.

**VI:** Prompt này được viết đơn giản một cách có chủ đích và nhiều khả năng sẽ cho kết quả kém. Đó chính xác là điều bạn cần — một mức cơ sở (baseline) rõ ràng để cải thiện dần.

## Establishing Evaluation Criteria
## Xác lập tiêu chí đánh giá

> **EN:**
> Define specific criteria that your prompt should meet. For the meal planning example, good output should include:

**VI:** Hãy xác định các tiêu chí cụ thể mà prompt của bạn cần đáp ứng. Với ví dụ lập thực đơn, một kết quả đầu ra tốt cần có:

> **EN:**
> - Daily caloric total

**VI:** - Tổng lượng calo hằng ngày

> **EN:**
> - Macronutrient breakdown

**VI:** - Phân bổ chất dinh dưỡng đa lượng

> **EN:**
> - Meals with exact foods, portions, and timing

**VI:** - Các bữa ăn kèm món ăn, khẩu phần và thời điểm chính xác

> **EN:**
> These criteria help the evaluation model grade outputs consistently and give you clear targets for improvement.

**VI:** Những tiêu chí này giúp model đánh giá chấm điểm đầu ra một cách nhất quán và cung cấp cho bạn các mục tiêu rõ ràng để cải thiện.

## Measuring Baseline Performance
## Đo lường hiệu suất cơ sở

> **EN:**
> Run your initial prompt through the evaluation framework. Don't be discouraged by low scores - a score of 2.3 out of 10 is actually perfect for a starting point. It gives you plenty of room to demonstrate improvement.

**VI:** Hãy chạy prompt ban đầu của bạn qua khung đánh giá. Đừng nản lòng trước điểm số thấp — mức điểm 2.3 trên 10 thực chất lại rất lý tưởng cho điểm xuất phát, vì nó cho bạn nhiều dư địa để chứng minh sự cải thiện.

## Analyzing Results
## Phân tích kết quả

> **EN:**
> Most evaluation frameworks generate detailed reports showing how each test case performed. These reports typically include:

**VI:** Hầu hết các khung đánh giá đều tạo ra báo cáo chi tiết cho thấy hiệu quả của từng test case. Các báo cáo này thường bao gồm:

> **EN:**
> - Individual test case results - See exactly what the model produced

**VI:** - Kết quả từng test case - Xem chính xác những gì model đã tạo ra

> **EN:**
> - Scoring breakdown - Understand why certain outputs scored poorly

**VI:** - Chi tiết điểm số - Hiểu rõ lý do một số kết quả bị chấm điểm thấp

> **EN:**
> - Reasoning - Get feedback on what's missing or incorrect

**VI:** - Lập luận đánh giá - Nhận phản hồi về những phần còn thiếu hoặc chưa chính xác

> **EN:**
> Use this detailed feedback to identify specific areas where your prompt needs improvement. Look for patterns across multiple test cases to understand systematic issues rather than one-off problems.

**VI:** Hãy sử dụng các phản hồi chi tiết này để xác định những điểm cụ thể cần cải thiện trong prompt của bạn. Tìm kiếm các quy luật lặp lại trên nhiều test case để nắm bắt các vấn đề mang tính hệ thống thay vì những lỗi đơn lẻ.

## Next Steps
## Các bước tiếp theo

> **EN:**
> With your baseline established and evaluation framework in place, you're ready to start applying specific prompt engineering techniques. Each technique you apply should result in measurable improvement in your evaluation scores, moving you closer to your ideal output quality.

**VI:** Khi đã có mức cơ sở và khung đánh giá sẵn sàng, bạn có thể bắt đầu áp dụng các kỹ thuật prompt engineering cụ thể. Mỗi kỹ thuật được áp dụng đều nên mang lại sự cải thiện đo lường được trong điểm số đánh giá, đưa bạn tiến gần hơn đến chất lượng đầu ra lý tưởng.

> **EN:**
> The key is to make one change at a time, evaluate the impact, then decide whether to keep the change or try a different approach. This systematic process ensures you understand which techniques work best for your specific use case.

**VI:** Chìa khóa ở đây là mỗi lần chỉ thực hiện một thay đổi, đánh giá tác động của nó, rồi quyết định giữ lại thay đổi đó hay thử một hướng tiếp cận khác. Quy trình có hệ thống này đảm bảo bạn hiểu rõ kỹ thuật nào hiệu quả nhất cho bài toán cụ thể của mình.

#### Downloads
#### Tải xuống

> **EN:**
> - [001_prompting.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289169) *(tải từ trang bài học)*

**VI:** - [001_prompting.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289169) *(tải từ trang bài học)*

> **EN:**
> - [002_prompting_completed.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289169) *(tải từ trang bài học)*

**VI:** - [002_prompting_completed.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289169) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that we've got a handle on prompt evaluation, we're going to move on to the world of prompt engineering. Remember, prompt engineering is all about taking a prompt we've written and improving it in some way to get more reliable outputs and higher quality outputs. To understand prompt engineering, we're going to go through a series of videos in this module, and I want to very quickly help you understand how the module is set up. In this video and the next, we're going to write out an initial prompt. And then in the coming videos, we're going to try to improve it step by step by implementing new prompt engineering techniques on that original prompt. So in short, in this video, we're going to set a goal. So something we want our prompt to do, we're then going to write an initial version of that prompt. So kind of like a really poor first attempt.

**VI [00:00]:** Bây giờ khi đã nắm vững cách đánh giá prompt, chúng ta sẽ bước sang thế giới của prompt engineering. Hãy nhớ rằng, prompt engineering xoay quanh việc lấy một prompt chúng ta đã viết và cải thiện nó theo một cách nào đó để nhận được kết quả đầu ra ổn định và chất lượng cao hơn. Để hiểu về prompt engineering, chúng ta sẽ đi qua một loạt video trong học phần này, và tôi muốn giới thiệu nhanh để bạn hiểu cách học phần được thiết kế. Trong video này và video tiếp theo, chúng ta sẽ viết ra một prompt ban đầu. Sau đó trong các video kế tiếp, chúng ta sẽ tìm cách cải thiện nó từng bước bằng cách áp dụng các kỹ thuật prompt engineering mới lên chính prompt gốc đó. Nói ngắn gọn, trong video này, chúng ta sẽ đặt ra một mục tiêu — tức là điều chúng ta muốn prompt thực hiện — rồi viết phiên bản đầu tiên cho prompt đó, một bản thử nghiệm đầu tiên còn rất sơ khai.

> **EN [00:42]:** We will then eval the prompt, and then we're going to see right away we get a very poor evaluation score. And then as I mentioned in the coming videos, we're going to learn about and apply some different prompt engineering techniques. And as we apply each of these, we're going to run our evaluation again and see that we are getting better performance with every single improvement we make. Now to run these evals, we're going to use that same kind of eval pipeline that we put together in the previous module. Just one little twist here, something you really need to be aware of if you want to follow along and code with me. I took our original eval pipeline that we put together in the last module, and I made a couple of different improvements to it to make sure that it can work with just about any prompt, as opposed to the very specific prompt we were working on previously. So to get this updated notebook that has this more flexible evaluation pipeline, make sure you download the accompanying notebook named 001 underscore prompting. Before you open up that notebook, however, I want to very quickly tell you about the goal of our prompt.

**VI [00:42]:** Sau đó, chúng ta sẽ chạy eval cho prompt và sẽ thấy ngay rằng kết quả nhận được một điểm đánh giá rất thấp. Tiếp theo, như tôi đã đề cập, trong các video tới chúng ta sẽ tìm hiểu và áp dụng một số kỹ thuật prompt engineering khác nhau. Khi áp dụng từng kỹ thuật đó, chúng ta sẽ chạy lại đánh giá và thấy hiệu quả được cải thiện sau mỗi lần tinh chỉnh. Để chạy các bài eval này, chúng ta sẽ dùng lại cùng kiểu pipeline eval đã xây dựng ở học phần trước. Chỉ có một điểm thay đổi nhỏ mà bạn cần lưu ý nếu muốn làm theo và viết code cùng tôi: tôi đã lấy pipeline eval ban đầu ở học phần trước và cải tiến thêm một vài chỗ để đảm bảo nó có thể hoạt động với hầu hết mọi prompt, thay vì chỉ phục vụ duy nhất prompt cụ thể mà chúng ta làm trước đây. Vì vậy, để tải notebook cập nhật có pipeline đánh giá linh hoạt hơn này, bạn nhớ tải xuống notebook đi kèm có tên 001_prompting. Tuy nhiên, trước khi mở notebook đó lên, tôi muốn nói nhanh với bạn về mục tiêu của prompt lần này.

> **EN [01:42]:** So this initial prompt that we're going to write and exactly what it is intended to do. All right, so we're gonna make a prompt that's going to hopefully generate a one-day meal plan for an athlete based upon their height, weight, some kind of physical goal that they might have, and any dietary restrictions they might have. So you can imagine that we are going to take in some kind of sample input that describes an athlete. Maybe there are height, weight, goal, and dietary restrictions. We're then going to interpolate all those inputs into our prompt. And then we're going to send that off to our model. And hopefully we'll get back some kind of output, like what you see on the right-hand side. This is what we're really going for. This is our ideal output. In the first version of our prompt, we're going to get some output that looks nothing like what you see here on the right-hand side, but through a variety of different prompt-engineering techniques, we're going to eventually refine the prompt and eventually hopefully get something that looks almost exactly like this. All right, so now that we understand our goal, let's open up that new notebook. So remember, 001 prompting. I can give you a very quick tour of it because there are a couple of

**VI [01:42]:** Đây là prompt ban đầu mà chúng ta sẽ viết và chính xác mục đích của nó. Được rồi, chúng ta sẽ tạo một prompt nhằm tạo ra thực đơn một ngày cho vận động viên dựa trên chiều cao, cân nặng, mục tiêu thể chất nào đó của họ và bất kỳ chế độ ăn kiêng hạn chế nào họ có thể có. Bạn có thể hình dung chúng ta sẽ nhận vào một dữ liệu đầu vào mẫu mô tả một vận động viên, chẳng hạn gồm chiều cao, cân nặng, mục tiêu và các hạn chế về ăn uống. Sau đó, chúng ta sẽ chèn (interpolate) tất cả các đầu vào đó vào prompt của mình rồi gửi tới model. Hy vọng chúng ta sẽ nhận lại được kết quả giống như những gì bạn thấy ở phía bên phải. Đây chính là mục tiêu chúng ta hướng tới — kết quả đầu ra lý tưởng. Ở phiên bản đầu tiên của prompt, kết quả nhận được sẽ chẳng giống gì với phần bên phải này, nhưng thông qua nhiều kỹ thuật prompt engineering khác nhau, chúng ta sẽ dần tinh chỉnh prompt và hy vọng cuối cùng sẽ thu được kết quả gần như y hệt như vậy. Được rồi, giờ chúng ta đã hiểu rõ mục tiêu, hãy mở notebook mới đó lên. Nhớ nhé, tệp 001 prompting. Tôi sẽ giới thiệu nhanh qua nó vì có một vài

> **EN [02:44]:** things have changed compared to the last module. And just make sure everything inside there is super clear. We'll then use the notebook to generate our initial data set. All right, so I've opened up that notebook. Right away, you'll notice there are a couple of collapsed cells at the top. So this is a lot of different setup code. Just make sure you execute those cells at least one time. So I can do so right away. Next up, you'll see that I'm creating an instance of something called a prompt evaluator. Prompt evaluator is a class I created that wraps up all the data set generation, all the model grading, just about everything is wrapped up inside of this class. The class takes one argument, max concurrent tasks. So this class supports concurrency.

**VI [02:44]:** điểm đã thay đổi so với học phần trước, và để đảm bảo mọi thứ bên trong đều hoàn toàn rõ ràng. Sau đó chúng ta sẽ dùng notebook này để tạo bộ dữ liệu ban đầu. Rồi, tôi đã mở notebook đó lên. Ngay lập tức, bạn sẽ thấy có một vài cell đang được thu gọn ở phía trên cùng. Đây là phần code thiết lập ban đầu. Bạn chỉ cần nhớ chạy các cell đó ít nhất một lần. Tôi sẽ chạy ngay bây giờ. Tiếp theo, bạn sẽ thấy tôi tạo một đối tượng từ một lớp gọi là PromptEvaluator. PromptEvaluator là lớp tôi tạo ra để gói gọn toàn bộ việc tạo bộ dữ liệu, chấm điểm bằng model — gần như mọi thứ đều nằm gọn trong lớp này. Lớp này nhận một tham số là max_concurrent_tasks, tức là nó có hỗ trợ xử lý đồng thời.

> **EN [03:26]:** We can make multiple API calls at the same time. The upside to this is that it's going to dramatically speed up our eval process and the data set generation process as well. But I do need you to be aware that depending upon your service quota, you may or may not very quickly start to run into some rate limit errors. So if you see any rate limit errors at all, as you go through this module, I would highly encourage you to change this value right here all the way down to the default of one. which means no concurrency at all. For me personally, I have super high rate limits. So I'm going to dial this all the way up to a concurrency of 50. Chances are you are not going to be able to use 50. So don't try 50. I would really recommend maybe starting off at three.

**VI [03:26]:** Chúng ta có thể thực hiện nhiều lời gọi API cùng một lúc. Lợi ích của việc này là nó sẽ tăng tốc đáng kể cả quá trình eval lẫn quá trình tạo tập dữ liệu. Tuy nhiên, tôi cần lưu ý với bạn rằng tùy thuộc vào hạn mức dịch vụ (service quota) của bạn, bạn có thể nhanh chóng gặp phải một số lỗi rate limit. Vì vậy, nếu bạn thấy bất kỳ lỗi rate limit nào khi thực hành học phần này, tôi thực sự khuyên bạn nên giảm giá trị ngay tại đây xuống mức mặc định là 1, tức là hoàn toàn không chạy đồng thời (concurrency). Cá nhân tôi có mức rate limit rất cao nên tôi sẽ tăng mức concurrency này lên tận 50. Khả năng cao là bạn sẽ không dùng được mức 50 đâu, nên đừng thử 50 nhé. Tôi thực sự khuyên bạn nên bắt đầu ở mức 3.

> **EN [04:08]:** And then if you see any rate limit errors, start to go down to two or one. Again, I'm going to use 50 just so you can see some immediate feedback on my screen as I run all these different steps. I'm going to make sure I run that cell. And then let's get started on generating our actual data set. So to generate the data set, I've added this new generate data set method for us. To use this method, we're going to describe the overall purpose of our prompt. So kind of what our prompt is supposed to do. For you and I, we're trying to work on a prompt that is going to write a compact, concise, one day meal plan for a single athlete. And then inside of this prompt input spec, we're gonna have a dictionary that's gonna list out all the different inputs that our prompt requires. As we saw just a moment ago, our prompt is gonna require a height, a weight, a goal, and some dietary restrictions. So these are some extra properties that are gonna be generated as a part of the data set. And eventually we're gonna take them, test case by test case, and interpolate them into our prompt.

**VI [04:08]:** Sau đó, nếu thấy bất kỳ lỗi rate limit nào, hãy hạ xuống 2 hoặc 1. Nhắc lại là tôi dùng 50 chỉ để bạn có thể thấy phản hồi ngay lập tức trên màn hình khi tôi chạy các bước khác nhau. Tôi sẽ chạy cell đó trước, rồi chúng ta bắt đầu tạo tập dữ liệu thực tế nhé. Để tạo tập dữ liệu, tôi đã thêm phương thức tạo tập dữ liệu mới này cho chúng ta. Khi sử dụng phương thức này, chúng ta sẽ mô tả mục đích tổng thể của prompt — tức là những gì prompt của chúng ta cần thực hiện. Với bài này, chúng ta đang xây dựng một prompt để viết thực đơn ăn uống trong một ngày thật gọn gàng, súc tích cho một vận động viên. Tiếp theo, bên trong phần đặc tả đầu vào của prompt (prompt input spec), chúng ta sẽ có một dictionary liệt kê tất cả các đầu vào khác nhau mà prompt yêu cầu. Như đã thấy ban nãy, prompt của chúng ta sẽ cần chiều cao, cân nặng, mục tiêu và các hạn chế về chế độ ăn uống. Đây là những thuộc tính bổ sung sẽ được tạo ra như một phần của tập dữ liệu. Cuối cùng, chúng ta sẽ lấy từng test case một và nội suy (interpolate) các giá trị đó vào prompt.

> **EN [05:12]:** So I'm gonna fill out all four of these different properties. My height is going to be the height in CM and just be clear I'll put in athlete's height. And I'm going to duplicate that because it's going to be just about the same. We're going to do our weight in kilograms. My goal is going to be the goal of the athlete and my restrictions will be a dietary restrictions of the athlete. And the last input for you to be aware of is number of test cases to generate. I would really recommend that you just leave this at three because it's going to allow you to get through this module way faster because the evals are going to run much more quickly. Just remember, as I mentioned many times whenever we do an eval in reality, we want to have a really solid, really large number of test cases. So I'm going to dial mine personally way up. I do not recommend you do this. I recommend you leave it at like two or three, just

**VI [05:12]:** Vậy tôi sẽ điền đầy đủ cả bốn thuộc tính khác nhau này. Chiều cao sẽ tính bằng cm, và để rõ ràng tôi sẽ ghi là chiều cao của vận động viên. Tôi sẽ nhân bản phần đó vì nó gần như tương tự; chúng ta sẽ dùng cân nặng tính bằng kilôgam. Mục tiêu sẽ là mục tiêu của vận động viên, và phần hạn chế sẽ là các hạn chế về chế độ ăn của vận động viên. Tham số đầu vào cuối cùng bạn cần lưu ý là số lượng test case cần tạo. Tôi thực sự khuyên bạn chỉ nên giữ mức này là 3 vì như vậy bạn sẽ hoàn thành học phần này nhanh hơn nhiều do các bài eval chạy nhanh hơn hẳn. Chỉ cần nhớ rằng, như tôi đã đề cập nhiều lần, mỗi khi thực hiện eval trong thực tế, chúng ta muốn có một số lượng test case thật sự lớn và vững chắc. Vì vậy cá nhân tôi sẽ tăng mức của mình lên rất cao. Tôi không khuyến khích bạn làm theo đâu nhé; tôi khuyên bạn nên để khoảng 2 hoặc 3 thôi, chỉ

> **EN [06:15]:** to make sure all your evals run very quickly. But again, I'm going to dial mine all the way up to 50. Once I put this all together, I'm going to run the cell and that's going to generate my data set. Once I have generated my data set, I can open up the data set.json file, which should be created in the same directory. And we're going to see all these different individual data sets have been generated. So they have a pretty similar structure to what we were doing on our previous module when we were talking about prompt evals. I'm going to go back over to my notebook and then scroll down a little bit to the run prompt function. This is where we are going to write out our prompt and then eventually improve it over time. This function gets called one time for every test case that you generated. Whenever this function is called, it's going to receive your test cases prompt inputs as its only argument. So in other words, prompt inputs right there is going to be that dictionary. And then that function is going to be called again, and it will be that dictionary, and then again, and it will be that dictionary and so on. So we're going to take this dictionary and we're going to interpolate those inputs into this prompt that we're going to write out right

**VI [06:15]:** để đảm bảo tất cả các bài eval của bạn chạy thật nhanh. Nhưng nhắc lại, tôi sẽ tăng mức của mình lên tận 50. Khi đã thiết lập xong toàn bộ, tôi sẽ chạy cell này để tạo tập dữ liệu. Sau khi đã tạo xong tập dữ liệu, tôi có thể mở tệp data set.json được tạo ra trong cùng thư mục. Và chúng ta sẽ thấy toàn bộ các mục dữ liệu riêng lẻ này đã được sinh ra. Chúng có cấu trúc khá tương đồng với những gì chúng ta đã làm ở học phần trước khi nói về đánh giá prompt (prompt eval). Tôi sẽ quay lại notebook của mình và cuộn xuống một chút tới hàm run prompt. Đây là nơi chúng ta sẽ viết prompt và sau đó cải thiện nó dần theo thời gian. Hàm này được gọi một lần cho mỗi test case mà bạn đã tạo. Mỗi khi hàm được gọi, nó sẽ nhận prompt inputs của test case làm đối số duy nhất. Nói cách khác, prompt inputs ngay tại đây chính là dictionary đó. Sau đó hàm lại được gọi tiếp và nhận dictionary tiếp theo, rồi lại gọi nữa với dictionary tiếp theo, cứ thế tiếp tục. Vì vậy chúng ta sẽ lấy dictionary này và chèn các giá trị đầu vào đó vào prompt mà chúng ta sắp viết ngay

> **EN [07:18]:** here. Let's immediately write out a first version of our prompt. And it's going to be very simple, very naive. We're going to get a very bad eval score, but it will at least get us started. So I'm going to write in my initial starting frontier and I'm going to use a very bad prompt. I'll say, what should this person eat? And then I'm going to list out their height. their weight, their goal, and dietary restrictions. And then for each of these, I'm going to interpolate in a value from prompt inputs. So the first one will be the height. And I'm going to copy paste that just to save a little bit of time and update the keys on each one. So make sure you have first height and then we want the weight and then our goal and then restrictions. All right, once we have our starter prompt in here, I'm going to run that cell. And then let's do our eval. So we can run our eval down here at the very bottom. Now, before we run our eval,

**VI [07:18]:** tại đây. Hãy viết ngay phiên bản đầu tiên cho prompt của chúng ta. Nó sẽ rất đơn giản, rất sơ khai. Chúng ta sẽ nhận được một điểm eval rất tệ, nhưng ít nhất nó giúp chúng ta bắt đầu. Vậy nên tôi sẽ viết prompt khởi đầu ngay tại đây và cố tình dùng một prompt rất tệ. Tôi sẽ ghi là: "What should this person eat?" (Người này nên ăn gì?). Sau đó tôi sẽ liệt kê chiều cao, cân nặng, mục tiêu và các hạn chế ăn uống của họ. Rồi với từng mục này, tôi sẽ chèn giá trị tương ứng từ prompt inputs vào. Đầu tiên sẽ là chiều cao. Tôi sẽ sao chép và dán để tiết kiệm một chút thời gian rồi cập nhật lại các key cho từng dòng. Hãy đảm bảo bạn có chiều cao trước, tiếp theo là cân nặng, rồi mục tiêu và cuối cùng là các hạn chế. Được rồi, khi đã có prompt khởi đầu ở đây, tôi sẽ chạy cell này. Và sau đó hãy thực hiện đánh giá. Chúng ta có thể chạy eval ở ngay phía dưới cùng này. Bây giờ, trước khi chạy eval,

> **EN [08:22]:** I want you to know that this function that's going to actually kick off the evaluation process, it takes in one additional keyword argument that I'm not showing here. It's called extra criteria. It's going to be a string. This string is going to be used during the model grading process. This extra criteria thing just allows you and I as developers to put in some extra criteria that the model should consider whenever it's doing some grading. So I'm going to say specifically to make sure that the output should include a daily caloric total, a macro nutrient breakdown, and meals with exact foods, portions, and timing.

**VI [08:22]:** Mình muốn lưu ý với bạn rằng hàm dùng để khởi chạy quá trình đánh giá này nhận thêm một keyword argument nữa mà mình chưa hiển thị ở đây. Tham số này có tên là extra criteria, có kiểu chuỗi (string), và sẽ được sử dụng trong quá trình model chấm điểm (model grading). Tham số extra criteria này cho phép các lập trình viên như bạn và mình bổ sung thêm một số tiêu chí để model cân nhắc mỗi khi chấm điểm. Cụ thể ở đây, mình sẽ yêu cầu đảm bảo kết quả đầu ra phải bao gồm tổng lượng calo hằng ngày, bảng phân tích các chất dinh dưỡng đa lượng (macronutrient), cũng như các bữa ăn với thực phẩm, khẩu phần và thời gian ăn chính xác.

> **EN [09:06]:** Again, this is just going to add in a little bit of extra validation or a little bit of extra grading criteria. All right, so now let's run our evaluation for the first version of our prompt and see how we're doing. All right, we get a absolutely terrible score. I get a 2.32. Now, just so you know, you are probably going to end up getting a much better score than I get. The reason I have a very bad score here is that I'm using a model, an older model, that is not super smart. So it's going to tend to give me really bad output unless I'm very specific in how I prompt it. I am using this very bad model just so you can see the increase in score over time as we go throughout this module and add in all these different prompt engineering techniques. So again, you are probably going to get a better score. That's totally fine. Now, before we move on, there's one last thing I want to mention really quickly. Whenever you run any valuation, a file will be created in the same directory as your notebook called output.html. If you

**VI [09:06]:** Nhắc lại là phần này chỉ giúp bổ sung thêm một lớp kiểm tra hoặc một vài tiêu chí chấm điểm phụ thôi. Được rồi, giờ hãy chạy đánh giá cho phiên bản prompt đầu tiên và xem kết quả thế nào nhé. Ôi, điểm số tệ thật sự luôn. Mình chỉ được 2.32 điểm. À, lưu ý trước là khả năng cao bạn sẽ đạt điểm cao hơn mình nhiều đấy. Lý do điểm của mình ở đây rất thấp là vì mình đang dùng một model đời cũ, không quá thông minh. Vì thế, nó có xu hướng cho ra kết quả khá tệ trừ khi mình viết prompt thật sự chi tiết và cụ thể. Mình cố tình dùng model kém hơn này để bạn có thể thấy rõ điểm số tăng dần theo thời gian khi chúng ta đi qua từng phần của học phần này và áp dụng các kỹ thuật prompt engineering khác nhau. Vậy nên, nhiều khả năng bạn sẽ nhận được điểm cao hơn, điều đó hoàn toàn bình thường nhé. Trước khi chuyển sang phần tiếp theo, còn một điểm cuối cùng mình muốn nhắc nhanh với bạn. Mỗi khi bạn chạy đánh giá, một file tên là output.html sẽ được tạo ra trong cùng thư mục với notebook của bạn. Nếu bạn

> **EN [10:09]:** open up that file inside of your browser with a simple drag and drop, you're going to see a really nicely formatted report that gives you output on every single test case that was executed along with the score, the reasoning, solution criteria, and so on. And you can also see the actual output too. So I'm going to use this little dashboard quite a bit in order to take a look at the output of the eval and understand how I actually need to improve my prompt. All right, I apologize for the long video here, but now hopefully you have an idea of some of the setup that we're doing inside of this module. So now all we really have to do, as you can see, we have really bad score right now. All we have to do is start to improve our prompt. So let's start to take a look at our first prompt engineering technique in the next video.

**VI [10:09]:** kéo thả để mở file đó ngay trong trình duyệt, bạn sẽ thấy một báo cáo được trình bày rất gọn đẹp, hiển thị kết quả của từng test case đã chạy kèm theo điểm số, phần giải thích lý do, các tiêu chí lời giải (solution criteria), v.v. Bạn cũng có thể xem được kết quả đầu ra thực tế nữa. Mình sẽ dùng bảng điều khiển nhỏ này khá thường xuyên để xem xét đầu ra của quá trình eval và hiểu xem mình cần cải thiện prompt như thế nào. Được rồi, xin lỗi bạn vì video này hơi dài, nhưng hy vọng đến đây bạn đã hình dung được phần thiết lập mà chúng ta đang sử dụng trong học phần này. Giờ thì, như bạn thấy đấy, điểm số hiện tại của chúng ta đang rất thấp. Việc còn lại chỉ là bắt đầu cải thiện prompt thôi. Hãy cùng tìm hiểu kỹ thuật prompt engineering đầu tiên trong video tiếp theo nhé.
