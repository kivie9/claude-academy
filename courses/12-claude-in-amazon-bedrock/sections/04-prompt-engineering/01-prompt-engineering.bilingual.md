# 4.1 — Prompt engineering
**Tiêu đề (VI):** Kỹ thuật Prompt Engineering
- **Khóa học:** Claude with Amazon Bedrock · **Chương 4:** Prompt engineering
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276749
- **Bản tiếng Anh nguyên gốc:** [`01-prompt-engineering.en.md`](./01-prompt-engineering.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Prompt engineering is about taking a prompt you've written and improving it to get more reliable, higher-quality outputs. This process involves writing an initial prompt, evaluating its performance, then systematically applying engineering techniques to improve it step by step.

**VI:** Prompt engineering là quá trình lấy một prompt bạn đã viết và cải thiện nó để thu được kết quả đầu ra đáng tin cậy hơn và có chất lượng cao hơn. Quy trình này bao gồm việc viết một prompt ban đầu, đánh giá hiệu suất của nó, sau đó áp dụng có hệ thống các kỹ thuật chuyên sâu để cải thiện dần qua từng bước.

## The Iterative Improvement Process
## Quy trình cải thiện lặp đi lặp lại

> **EN:**
> The approach follows a clear cycle: set a goal, write an initial prompt, evaluate it, apply a prompt engineering technique, then re-evaluate to verify better performance. This cycle repeats as you refine your prompt.

**VI:** Cách tiếp cận này tuân theo một chu trình rõ ràng: đặt mục tiêu, viết prompt ban đầu, đánh giá nó, áp dụng một kỹ thuật prompt engineering, rồi đánh giá lại để xác nhận hiệu suất đã cải thiện. Chu trình này lặp lại liên tục khi bạn tinh chỉnh prompt của mình.

> **EN:**
> For this tutorial series, we'll work on a practical example: creating a prompt that generates one-day meal plans for athletes based on their height, weight, physical goals, and dietary restrictions.

**VI:** Trong loạt bài hướng dẫn này, chúng ta sẽ làm việc với một ví dụ thực tế: tạo một prompt giúp xây dựng thực đơn một ngày cho vận động viên dựa trên chiều cao, cân nặng, mục tiêu thể chất và các chế độ ăn kiêng hoặc hạn chế dinh dưỡng của họ.

## Setting Up the Evaluation Pipeline
## Thiết lập pipeline đánh giá

> **EN:**
> The evaluation uses an improved version of the pipeline from previous modules, wrapped in a `PromptEvaluator` class that handles dataset generation and model grading. The class supports concurrency to speed up the evaluation process:

**VI:** Phần đánh giá sử dụng một phiên bản cải tiến của pipeline từ các học phần trước, được đóng gói trong lớp `PromptEvaluator` để xử lý việc tạo tập dữ liệu (dataset) và chấm điểm bằng mô hình. Lớp này hỗ trợ xử lý đồng thời (concurrency) nhằm tăng tốc quá trình đánh giá:

```
evaluator = PromptEvaluator(max_concurrent_tasks=5)
```

> **EN:**
> Start with a low concurrency value (like 3) to avoid rate limit errors. You can adjust this based on your API quota.

**VI:** Hãy bắt đầu với giá trị concurrency thấp (như 3) để tránh lỗi giới hạn tốc độ (rate limit). Bạn có thể điều chỉnh con số này tùy theo hạn mức API của mình.

## Generating Test Data
## Tạo dữ liệu kiểm thử

> **EN:**
> The `generate_dataset` method creates test cases for your prompt. You need to specify:

**VI:** Phương thức `generate_dataset` tạo ra các test case cho prompt của bạn. Bạn cần chỉ định:

> **EN:**
> - A task description explaining what your prompt should do

**VI:** - Mô tả tác vụ giải thích những gì prompt của bạn cần thực hiện

> **EN:**
> - A specification of the inputs your prompt requires

**VI:** - Đặc tả các đầu vào mà prompt của bạn yêu cầu

> **EN:**
> - The number of test cases to generate

**VI:** - Số lượng test case cần tạo

> **EN:**
> For the meal planning example:

**VI:** Đối với ví dụ lập thực đơn:

```
dataset = evaluator.generate_dataset(
task_description="Write a compact, concise 1 day meal plan for a single athlete",
prompt_inputs_spec={
"height": "Athlete's height in cm",
"weight": "Athlete's weight in kg",
"goal": "Goal of the athlete",
"restrictions": "Dietary restrictions of the athlete"
},
num_cases=3
)
```

## Writing Your Initial Prompt
## Viết prompt ban đầu

> **EN:**
> Start with a simple, naive prompt to establish a baseline. The `run_prompt` function receives the test case inputs and should return the model's response:

**VI:** Hãy bắt đầu với một prompt đơn giản, cơ bản để thiết lập mức nền (baseline). Hàm `run_prompt` nhận các đầu vào từ test case và trả về phản hồi của mô hình:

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

## Running the Evaluation
## Chạy đánh giá

> **EN:**
> The evaluation process compares your prompt's output against expected criteria. You can add extra criteria to guide the grading:

**VI:** Quá trình đánh giá sẽ đối chiếu đầu ra của prompt với các tiêu chí kỳ vọng. Bạn có thể thêm các tiêu chí bổ sung để định hướng việc chấm điểm:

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

## Analyzing Results
## Phân tích kết quả

> **EN:**
> The evaluation generates an `output.html` file that you can open in your browser. This report shows detailed results for each test case, including scores, reasoning, and the actual output generated by your prompt.

**VI:** Quá trình đánh giá sẽ tạo ra một tệp `output.html` mà bạn có thể mở trên trình duyệt. Báo cáo này hiển thị kết quả chi tiết cho từng test case, bao gồm điểm số, phần lập luận chấm điểm và đầu ra thực tế do prompt của bạn tạo ra.

> **EN:**
> Don't be discouraged by low initial scores - that's expected! The initial prompt in this example scored only 2.3 out of 10, but this gives you a clear baseline to improve from.

**VI:** Đừng nản lòng nếu điểm số ban đầu thấp — điều đó hoàn toàn bình thường! Prompt ban đầu trong ví dụ này chỉ đạt 2,3 trên 10 điểm, nhưng nó mang lại cho bạn một mốc tham chiếu rõ ràng để cải thiện.

## What's Next
## Bước tiếp theo

> **EN:**
> With your baseline established, you can now systematically apply prompt engineering techniques like being more specific, adding output formatting requirements, using structured prompts, and implementing multi-shot examples. Each technique should improve your evaluation score, giving you measurable progress toward your goal.

**VI:** Sau khi đã có mức nền ban đầu, giờ đây bạn có thể áp dụng có hệ thống các kỹ thuật prompt engineering như: diễn đạt cụ thể hơn, bổ sung yêu cầu về định dạng đầu ra, sử dụng prompt có cấu trúc và đưa vào các ví dụ mẫu (multi-shot examples). Mỗi kỹ thuật sẽ giúp cải thiện điểm đánh giá, mang lại tiến bộ đo lường được hướng tới mục tiêu của bạn.

#### Downloads
#### Tải xuống

> **EN:**
> - [002_prompting_completed.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276749) *(tải từ trang bài học)*

**VI:** - [002_prompting_completed.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276749) *(tải từ trang bài học)*

> **EN:**
> - [001_prompting.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276749) *(tải từ trang bài học)*

**VI:** - [001_prompting.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276749) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that we've got a handle on prompt evaluation, we're going to move on to the world of prompt engineering. Remember, prompt engineering is all about taking a prompt we've written and improving it in some way to get more reliable outputs and higher quality outputs. To understand prompt engineering, we're going to go through a series of videos in this module. And I want to very quickly help you understand how the module is set up. In this video and the next, we're going to write out an initial prompt. And then in the coming videos, we're going to try to improve it step by step by implementing new prompt engineering techniques on that original prompt. So in short, in this video, we're going to set a goal. So something we want our prompt to do, we're then going to write an initial version of that prompt. So kind of like a really poor first attempt, we will then eval the prompt. And then we're going to see right away, we get a very poor evaluation score. And then as I mentioned in the coming videos, we're going to learn about and apply some different prompt engineering techniques. And as we apply each of these, we're going to run our evaluation again, and see that we are getting better performance with every single improvement we make. Now to run these emails, we're going to use that

**VI [00:00]:** Sau khi đã nắm vững cách đánh giá prompt, chúng ta sẽ bước sang thế giới của prompt engineering. Hãy nhớ rằng, prompt engineering xoay quanh việc lấy một prompt chúng ta đã viết và cải thiện nó theo một cách nào đó để nhận được kết quả đầu ra đáng tin cậy và chất lượng cao hơn. Để hiểu rõ về prompt engineering, chúng ta sẽ đi qua một loạt video trong học phần này. Trước tiên, tôi muốn giới thiệu nhanh cách tổ chức của học phần này để bạn dễ theo dõi. Trong video này và video tiếp theo, chúng ta sẽ viết ra một prompt ban đầu. Sau đó, ở các video kế tiếp, chúng ta sẽ từng bước cải thiện nó bằng cách áp dụng các kỹ thuật prompt engineering mới lên prompt gốc đó. Nói ngắn gọn, trong video này, chúng ta sẽ đặt ra một mục tiêu — tức là điều chúng ta muốn prompt thực hiện — rồi viết một phiên bản đầu tiên cho prompt đó, giống như một bản nháp sơ khai còn nhiều hạn chế, sau đó tiến hành eval prompt. Chúng ta sẽ thấy ngay lập tức rằng điểm đánh giá nhận được rất thấp. Tiếp theo, như tôi đã đề cập, trong những video tới chúng ta sẽ tìm hiểu và áp dụng nhiều kỹ thuật prompt engineering khác nhau. Và mỗi khi áp dụng một kỹ thuật, chúng ta sẽ chạy lại quá trình đánh giá để thấy hiệu suất được cải thiện sau từng lần tinh chỉnh. Để chạy các lượt đánh giá này, chúng ta sẽ sử dụng

> **EN [01:03]:** same kind of eval pipeline that we put together in the previous module. Just one little twist here, something you really need to be aware of if you want to follow along and code with me. I took our original eval pipeline we put together in the last module, and I made a couple of different improvements to it to make sure that it can work with just about any prompt, as opposed to the very specific prompt we were working on previously. So to get this updated notebook that has this more flexible evaluation pipeline, make sure you download the accompanying notebook named 001 underscore prompting. Before you open up that notebook, however, I want to very quickly tell you about the goal of our prompt. So this initial prompt that we're going to write and exactly what it is intended to do.

**VI [01:03]:** chính loại eval pipeline mà chúng ta đã xây dựng trong học phần trước. Chỉ có một điểm thay đổi nhỏ mà bạn cần lưu ý nếu muốn thực hành và viết code cùng tôi. Tôi đã lấy eval pipeline ban đầu từ học phần trước và thực hiện một vài cải tiến để đảm bảo nó có thể hoạt động với hầu hết mọi prompt, thay vì chỉ gắn với prompt rất cụ thể mà chúng ta đã làm trước đây. Vì vậy, để có được notebook đã cập nhật với quy trình đánh giá linh hoạt hơn này, bạn nhớ tải về notebook đi kèm có tên `001_prompting`. Tuy nhiên, trước khi mở notebook đó lên, tôi muốn nói nhanh với bạn về mục tiêu của prompt — tức là prompt ban đầu chúng ta sắp viết và chính xác thì nó được thiết kế để làm gì.

> **EN [01:46]:** All right, so we're going to make a prompt that's going to hopefully generate a one day meal plan for an athlete based upon their height, weight, some kind of physical goal that they might have, and any dietary restrictions they might have. So you can imagine that we are going to take in some kind of sample input that describes an athlete, maybe their height, weight, goal, and dietary restrictions. We're then going to interpolate all those inputs into our prompt, and then we're going to send that off to our model, and hopefully we 'll get back some kind of output, like what you see on the right hand side. This is what we're really going for. This is our ideal output. In the first version of our prompt, we're going to get some output that looks nothing like what you see here on the right hand side, but through a variety of different prompt engineering techniques, we're going to eventually refine the prompt and eventually hopefully get something that looks almost exactly like this. All right, so now that we understand our goal, let's open up that new notebook. So remember 001 prompting, I can give you a very quick tour of it because there are a couple of things have changed compared to the last module, and just

**VI [01:46]:** Được rồi, chúng ta sẽ tạo một prompt nhằm xây dựng thực đơn một ngày cho một vận động viên dựa trên chiều cao, cân nặng, mục tiêu thể chất mà họ có thể đặt ra, cũng như bất kỳ hạn chế ăn uống nào của họ. Bạn có thể hình dung chúng ta sẽ nhận vào một dữ liệu đầu vào mẫu mô tả về vận động viên — chẳng hạn như chiều cao, cân nặng, mục tiêu và các lưu ý ăn kiêng. Sau đó, chúng ta sẽ chèn toàn bộ các đầu vào đó vào trong prompt rồi gửi cho mô hình, và hy vọng sẽ nhận lại được kết quả giống như những gì bạn thấy ở phía bên phải. Đây chính là điều chúng ta hướng tới — đầu ra lý tưởng của chúng ta. Ở phiên bản đầu tiên của prompt, kết quả trả về sẽ hoàn toàn không giống như hình bên phải, nhưng thông qua hàng loạt kỹ thuật prompt engineering khác nhau, cuối cùng chúng ta sẽ tinh chỉnh được prompt và hy vọng thu được kết quả gần như giống hệt như vậy. Bây giờ khi đã hiểu rõ mục tiêu, hãy cùng mở notebook mới đó lên. Nhớ là `001_prompting` nhé — tôi sẽ giới thiệu lướt qua một chút vì có một vài điểm đã thay đổi so với học phần trước, và

> **EN [02:46]:** make sure everything inside there is super clear. We'll then use the notebook to generate our initial data set. All right, so I've opened up that notebook. Right away, you 'll notice there are a couple of collapsed cells at the top. So this is a lot of different setup code. Just make sure you execute those cells at least one time. So I can do so right away. Next up, you'll see that I'm creating an instance of something called a prompt evaluator. Prompt evaluator is a class I created that wraps up all the data set generation, all the model grading, just about everything is wrapped up inside of this class. The class takes one argument, max concurrent tasks. So this class supports concurrency, we can make multiple API calls at the same time. The upside to this is that it's going to dramatically speed up our eval process and the data set generation process as well . But I do need you to be aware that depending upon your service quota, you may or may not very quickly start to run into some rate limit errors. So if you see any rate limit errors at all, as you go through this module,

**VI [02:46]:** đảm bảo mọi thứ bên trong đều thật rõ ràng. Sau đó chúng ta sẽ dùng notebook này để tạo tập dữ liệu ban đầu. Rồi, tôi đã mở notebook đó lên. Ngay lập tức, bạn sẽ thấy có một vài cell đang được thu gọn ở phía trên. Đây là phần code thiết lập ban đầu. Bạn chỉ cần nhớ chạy các cell đó ít nhất một lần, như tôi sẽ làm ngay bây giờ. Tiếp theo, bạn sẽ thấy tôi đang khởi tạo một đối tượng từ lớp có tên `PromptEvaluator`. `PromptEvaluator` là lớp tôi tạo ra để đóng gói toàn bộ quá trình tạo tập dữ liệu, chấm điểm bằng mô hình — gần như mọi thứ đều nằm gọn trong lớp này. Lớp này nhận một tham số là max concurrent tasks. Nhờ lớp này hỗ trợ xử lý đồng thời, chúng ta có thể thực hiện nhiều lời gọi API cùng một lúc. Ưu điểm là nó giúp tăng tốc đáng kể cả quá trình eval lẫn quá trình tạo tập dữ liệu. Tuy nhiên, tôi cần lưu ý bạn rằng tùy thuộc vào hạn mức dịch vụ của bạn, bạn có thể nhanh chóng gặp phải các lỗi rate limit. Vì vậy, nếu bạn thấy bất kỳ lỗi rate limit nào trong suốt quá trình thực hành học phần này,

> **EN [03:48]:** I would highly encourage you to change this value right here all the way down to the default of one, which means no concurrency at all. For me personally, I have super high rate limits. So I'm going to dial this all the way up to a concurrency of 50. Chances are you are not going to be able to use 50. So don't try 50. I would really recommend maybe starting off at three. And then if you see any rate limit errors, start to go down to two or one. Again, I'm going to use 50 just so you can see some immediate feedback on my screen as I run all these different steps. I'm going to make sure I run that cell. And then let's get started on generating our actual data set. So to generate the data set, I've added this new generate data set method for us. To use this method, we're going to describe the overall purpose of our prompt. So kind of what our prompt is supposed to do. For you and I, we're trying to work on a prompt that is going to write a compact, concise, one day meal plan for a single athlete. And then inside of this prompt input spec, we're going to

**VI [03:48]:** tôi thực sự khuyên bạn nên giảm giá trị ngay tại đây xuống mức mặc định là 1, tức là không chạy đồng thời nữa. Cá nhân tôi có giới hạn tốc độ rất cao nên tôi sẽ tăng mức concurrency lên tận 50. Nhiều khả năng bạn sẽ không dùng được mức 50 đâu, nên đừng thử 50 nhé. Tôi khuyên bạn nên bắt đầu ở mức 3, và nếu thấy lỗi rate limit thì giảm xuống 2 hoặc 1. Nhắc lại là tôi dùng 50 chỉ để bạn có thể thấy phản hồi ngay lập tức trên màn hình khi tôi chạy các bước này. Tôi sẽ chạy cell đó ngay bây giờ. Tiếp theo, hãy bắt đầu tạo tập dữ liệu thực tế. Để tạo tập dữ liệu, tôi đã bổ sung sẵn phương thức `generate_dataset` mới này. Khi sử dụng phương thức này, chúng ta sẽ mô tả mục đích tổng thể của prompt — tức là prompt của chúng ta cần làm gì. Đối với chúng ta, chúng ta đang xây dựng một prompt để viết một thực đơn một ngày ngắn gọn, súc tích cho một vận động viên. Và bên trong prompt input spec, chúng ta sẽ

> **EN [04:51]:** have a dictionary that's going to list out all the different inputs that our prompt requires. As we saw just a moment ago, our prompt is going to require a height, a weight, a goal, and some dietary restrictions. So these are some extra properties that are being generated as a part of the data set. And eventually, we're going to take them test case by test case and interpolate them into our prompt. So I'm going to fill out all four of these different properties. My height is going to be the height in cm. And just be clear, I'll put in athletes height. And I'm going to duplicate that because it's going to be just about the same, we're going to do our weight in kilograms.

**VI [04:51]:** sẽ có một dictionary liệt kê toàn bộ các đầu vào khác nhau mà prompt của chúng ta yêu cầu. Như vừa thấy lúc nãy, prompt sẽ cần chiều cao, cân nặng, mục tiêu và một số hạn chế về chế độ ăn uống. Đây là các thuộc tính bổ sung được tạo ra như một phần của tập dữ liệu. Cuối cùng, chúng ta sẽ lấy chúng theo từng test case và nội suy vào trong prompt. Vì vậy, tôi sẽ điền đầy đủ cả bốn thuộc tính này. Trường `height` sẽ là chiều cao tính theo cm — để rõ ràng hơn, tôi sẽ ghi là chiều cao của vận động viên. Sau đó tôi sẽ nhân bản dòng đó vì cấu trúc gần như giống hệt, và đổi sang `weight` là cân nặng tính bằng kilôgam.

> **EN [05:29]:** My goal is going to be the goal of the athlete. And my restrictions will be a dietary restrictions of the athlete. And the last input for you to be aware of is number of test cases to generate. I would really recommend that you just leave this at three, because it's going to allow you to get through this module way faster, because the emails are going to run much more quickly. Just remember, as I mentioned, many times whenever we do an eval in reality, we want to have a really solid, really large number of test cases. So I'm going to dial mine personally way up. I do not recommend you do this. I recommend you leave it at like two or three, just to make sure all your emails run very quickly. But again, I'm going to dial mine all the way up to 50.

**VI [05:29]:** Trường `goal` sẽ là mục tiêu của vận động viên, còn `restrictions` sẽ là các hạn chế về chế độ ăn uống của vận động viên đó. Đầu vào cuối cùng bạn cần lưu ý là số lượng test case cần tạo. Tôi thực sự khuyên bạn chỉ nên để giá trị này là 3, vì như vậy bạn sẽ hoàn thành học phần này nhanh hơn nhiều do các lượt chạy eval sẽ diễn ra nhanh hơn đáng kể. Chỉ cần nhớ rằng, như tôi đã nhắc nhiều lần, khi thực hiện eval trong thực tế, chúng ta luôn muốn có một số lượng test case thật sự lớn và chất lượng. Vì vậy, cá nhân tôi sẽ tăng con số này lên rất cao — nhưng tôi không khuyến khích bạn làm theo. Bạn nên để khoảng 2 hoặc 3 để đảm bảo mọi lượt chạy eval diễn ra thật nhanh. Còn ở đây, tôi sẽ tăng mức của mình lên hẳn 50.

> **EN [06:21]:** Once I put this all together, I'm going to run the cell, and that's going to generate my data set. Once I have generated my data set, I can open up the data set dot JSON file, which should be created in the same directory. And we're going to see all these different individual data sets have been generated. So they have a pretty similar structure to what we were doing on our previous module, when we were talking about prompt emails, I'm going to go back over to my notebook , and then scroll down a little bit to the run prompt function. This is where we are going to write out our prompt, and then eventually improve it over time. This function gets called one time for every test case that you generated. Whenever this function is called, it's going to receive your test cases prompt inputs as its only argument. So in other words, prompt inputs right there is going to be that dictionary. And then that function is going to be called again, and it will be that dictionary, and then again, and it will be that dictionary and so on. So we're going to take this dictionary, and we're going to interpolate those inputs into this prompt that we 're going to write out right here. Let's immediately write out a first version of our prompt. And it's going to be very simple,

**VI [06:21]:** Sau khi hoàn thiện phần này, tôi sẽ chạy cell để tạo tập dữ liệu. Khi tập dữ liệu đã được tạo xong, tôi có thể mở tệp `dataset.json` vừa được sinh ra trong cùng thư mục. Chúng ta sẽ thấy toàn bộ các mẫu dữ liệu riêng lẻ đã được tạo với cấu trúc khá tương đồng với phần học trước khi chúng ta nói về prompt eval. Bây giờ, tôi sẽ quay lại notebook và cuộn xuống một chút đến hàm `run prompt`. Đây là nơi chúng ta sẽ viết prompt và từng bước cải thiện nó theo thời gian. Hàm này được gọi một lần cho mỗi test case mà bạn đã tạo. Mỗi lần gọi, hàm sẽ nhận `prompt inputs` của test case làm đối số duy nhất. Nói cách khác, `prompt inputs` ở đây chính là dictionary đó — lần gọi này nhận dictionary này, lần gọi tiếp theo nhận dictionary tiếp theo, và cứ thế tiếp tục. Chúng ta sẽ lấy dictionary này và nội suy các đầu vào đó vào trong prompt mà ta sắp viết ngay tại đây. Hãy bắt đầu viết ngay phiên bản đầu tiên của prompt. Nó sẽ rất đơn giản,

> **EN [07:24]:** very naive. We're going to get a very bad eval score, but it will at least get us started. So I'm going to write in my initial starting prompt here. And I'm going to use a very bad prompt. I'll say, what should this person eat? And then I'm going to list out their height, their weight, their goal, and dietary restrictions. And then for each of these, I'm going to interpolate in a value from prompt inputs. So the first one will be the height. And I'm going to copy paste that just to save a little bit of time and update the keys on each one. So make sure you have first height. And then we want the weight, and then our goal. And then restrictions.

**VI [07:24]:** rất sơ khai. Chúng ta sẽ nhận được điểm eval rất thấp, nhưng ít nhất nó giúp ta bắt đầu. Vậy nên tôi sẽ viết prompt khởi đầu ngay tại đây, và tôi sẽ cố tình dùng một prompt rất tệ. Tôi sẽ viết: "Người này nên ăn gì?", sau đó liệt kê chiều cao, cân nặng, mục tiêu và các hạn chế về chế độ ăn uống của họ. Với mỗi mục này, tôi sẽ nội suy một giá trị từ `prompt inputs`. Đầu tiên sẽ là `height`. Tôi sẽ sao chép và dán đoạn đó để tiết kiệm chút thời gian rồi cập nhật lại tên key cho từng dòng. Hãy đảm bảo bạn có `height` đầu tiên, tiếp theo là `weight`, rồi `goal`, và cuối cùng là `restrictions`.

> **EN [08:08]:** All right, once we have our starter prompt in here, I'm going to run that cell. And then let's do our eval. So we can run our eval down here at the very bottom. Now, before we run our eval, I want to know that this function that's going to actually kick off the evaluation process, it takes in one additional keyword argument that I'm not showing here. It's called extra criteria. It's going to be a string.

**VI [08:08]:** Được rồi, sau khi đã có prompt khởi đầu ở đây, tôi sẽ chạy cell đó rồi tiến hành chạy eval. Chúng ta có thể chạy eval ở phần dưới cùng này. Trước khi chạy eval, tôi muốn lưu ý rằng hàm thực sự khởi chạy quá trình đánh giá này có nhận thêm một keyword argument bổ sung mà tôi chưa hiển thị ở đây. Nó có tên là `extra criteria` và là một chuỗi (string).
