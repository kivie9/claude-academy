# 4.4 — Running the eval
**Tiêu đề (VI):** Chạy eval
- **Khóa học:** Claude on Google Cloud · **Chương 4:** Prompt evaluation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289166
- **Bản tiếng Anh nguyên gốc:** [`04-running-the-eval.en.md`](./04-running-the-eval.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Now that we have our evaluation dataset ready, it's time to build the core evaluation pipeline. This involves taking each test case, merging it with our prompt, feeding it to Claude, and then grading the results.

**VI:** Giờ đây khi bộ dữ liệu đánh giá (evaluation dataset) đã sẵn sàng, đã đến lúc xây dựng quy trình đánh giá (evaluation pipeline) cốt lõi. Quy trình này bao gồm việc lấy từng test case, ghép với prompt của chúng ta, đưa vào Claude, rồi chấm điểm kết quả.

> **EN:**
> The evaluation process follows a clear workflow: we take our dataset of test cases, combine each one with our prompt template, send it to Claude for processing, and then evaluate the output using a grader system.

**VI:** Quá trình đánh giá tuân theo một luồng xử lý rõ ràng: ta lấy bộ dữ liệu gồm các test case, kết hợp từng test case với prompt template, gửi đến Claude để xử lý, rồi đánh giá đầu ra bằng hệ thống chấm điểm (grader).

## Building the Core Functions
## Xây dựng các hàm cốt lõi

> **EN:**
> The evaluation pipeline consists of three main functions, each with a specific responsibility. Let's start with the simplest one - the function that handles individual prompts.

**VI:** Evaluation pipeline gồm ba hàm chính, mỗi hàm đảm nhận một nhiệm vụ cụ thể. Hãy bắt đầu với hàm đơn giản nhất — hàm xử lý từng prompt riêng lẻ.

## The run_prompt Function
## Hàm run_prompt

> **EN:**
> This function takes a test case and merges it with our prompt template:

**VI:** Hàm này nhận vào một test case và ghép nó với prompt template của chúng ta:

```
def run_prompt(test_case):
    """Merges the prompt and test case input, then returns the result"""
    prompt = f"""
Please solve the following task:

{test_case["task"]}
"""

    messages = []
    add_user_message(messages, prompt)
    output = chat(messages)
    return output
```

> **EN:**
> Right now, we're keeping the prompt extremely simple. We're not including any formatting instructions, so Claude will likely return more verbose output than we need. We'll refine this later as we iterate on our prompt design.

**VI:** Hiện tại, chúng ta giữ prompt ở mức cực kỳ đơn giản. Vì chưa đưa vào bất kỳ hướng dẫn định dạng nào, Claude nhiều khả năng sẽ trả về đầu ra dài dòng hơn mức cần thiết. Chúng ta sẽ tinh chỉnh phần này sau khi cải tiến dần thiết kế prompt.

## The run_test_case Function
## Hàm run_test_case

> **EN:**
> This function orchestrates running a single test case and grading the result:

**VI:** Hàm này điều phối việc chạy một test case đơn lẻ và chấm điểm kết quả:

```
def run_test_case(test_case):
    """Calls run_prompt, then grades the result"""
    output = run_prompt(test_case)

    # TODO - Grading
    score = 10

    return {
        "output": output,
        "test_case": test_case,
        "score": score
    }
```

> **EN:**
> For now, we're using a hardcoded score of 10. The grading logic is where we'll spend significant time in upcoming sections, but this placeholder lets us test the overall pipeline.

**VI:** Tạm thời, chúng ta đang gán cứng điểm số là 10. Logic chấm điểm sẽ là phần chúng ta đầu tư nhiều thời gian trong các phần sắp tới, nhưng giá trị giữ chỗ này giúp ta kiểm thử được toàn bộ pipeline.

## The run_eval Function
## Hàm run_eval

> **EN:**
> This function coordinates the entire evaluation process:

**VI:** Hàm này điều phối toàn bộ quá trình đánh giá:

```
def run_eval(dataset):
    """Loads the dataset and calls run_test_case with each case"""
    results = []

    for test_case in dataset:
        result = run_test_case(test_case)
        results.append(result)

    return results
```

> **EN:**
> This function processes every test case in our dataset and collects all the results into a single list.

**VI:** Hàm này xử lý mọi test case trong bộ dữ liệu và gom toàn bộ kết quả vào một danh sách duy nhất.

## Running the Evaluation
## Chạy đánh giá

> **EN:**
> To execute our evaluation pipeline, we load our dataset and run it through our functions:

**VI:** Để thực thi evaluation pipeline, chúng ta nạp bộ dữ liệu và cho chạy qua các hàm vừa tạo:

```
with open("dataset.json", "r") as f:
    dataset = json.load(f)

results = run_eval(dataset)
```

> **EN:**
> The first time you run this, expect it to take some time - even with Claude Haiku, it can take around 30 seconds to process a full dataset. We'll cover optimization techniques later.

**VI:** Ở lần chạy đầu tiên, bạn hãy chuẩn bị tinh thần rằng quá trình này sẽ mất một khoảng thời gian — ngay cả với Claude Haiku, việc xử lý trọn bộ dữ liệu cũng có thể mất khoảng 30 giây. Chúng ta sẽ tìm hiểu các kỹ thuật tối ưu hóa ở phần sau.

## Examining the Results
## Kiểm tra kết quả

> **EN:**
> The evaluation returns a structured JSON array where each object represents one test case result:

**VI:** Quá trình đánh giá trả về một mảng JSON có cấu trúc, trong đó mỗi đối tượng đại diện cho kết quả của một test case:

```
print(json.dumps(results, indent=2))
```

> **EN:**
> Each result contains three key pieces of information:

**VI:** Mỗi kết quả gồm ba thông tin chính:

> **EN:**
> - output : The complete response from Claude

**VI:** - output : Phản hồi hoàn chỉnh từ Claude

> **EN:**
> - test_case : The original test case that was processed

**VI:** - test_case : Test case gốc đã được xử lý

> **EN:**
> - score : The evaluation score (currently hardcoded)

**VI:** - score : Điểm đánh giá (hiện đang được hardcode)

> **EN:**
> As you can see in the output, Claude generates quite verbose responses since we haven't provided specific formatting instructions yet. This is exactly the kind of issue we'll address as we refine our prompts.

**VI:** Như bạn có thể thấy ở phần đầu ra, Claude tạo ra các phản hồi khá dài dòng vì chúng ta chưa cung cấp hướng dẫn định dạng cụ thể. Đây chính xác là kiểu vấn đề chúng ta sẽ giải quyết khi tinh chỉnh prompt.

## What We've Accomplished
## Những gì chúng ta đã hoàn thành

> **EN:**
> At this point, we've successfully built the core evaluation pipeline. We can take our dataset, process it through Claude, and collect structured results. The major missing piece is the grading system - that hardcoded score of 10 needs to be replaced with actual evaluation logic.

**VI:** Đến thời điểm này, chúng ta đã xây dựng thành công evaluation pipeline cốt lõi. Ta có thể lấy bộ dữ liệu, xử lý qua Claude và thu thập các kết quả có cấu trúc. Mảnh ghép lớn còn thiếu là hệ thống chấm điểm — điểm số 10 đang gán cứng cần được thay thế bằng logic đánh giá thực tế.

> **EN:**
> This pipeline represents the foundation of most AI evaluation systems. While it may seem simple, you've just built the majority of what an eval pipeline actually does. The complexity comes in the details - better prompts, sophisticated grading, and performance optimizations.

**VI:** Pipeline này chính là nền tảng của hầu hết các hệ thống đánh giá AI. Dù trông có vẻ đơn giản, bạn vừa xây dựng được phần lớn những gì một eval pipeline thực sự làm. Độ phức tạp nằm ở các chi tiết — prompt tốt hơn, cơ chế chấm điểm tinh vi hơn và các tối ưu về hiệu năng.

> **EN:**
> Next, we'll dive into the critical topic of graders, which will transform our hardcoded scores into meaningful evaluations of Claude's performance.

**VI:** Tiếp theo, chúng ta sẽ đi sâu vào chủ đề then chốt về các grader (bộ chấm điểm), giúp chuyển đổi những điểm số gán cứng thành các đánh giá có ý nghĩa về hiệu suất của Claude.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** With our data set generation complete, we now need to take every record in that data set, which we're going to refer to as a test case. So we're going to take each test case and merge it with the prompt. We're then going to take the result and feed it into Claude. And then once we have all these different outputs, we're going to feed them through our grader. Remember, we have not discussed graders just yet. Don't worry, that's going to come up very quickly. And once again, just to save a little bit of time, I've written out a little bit of code here just to help guide this next phase of our workflow. I put together three separate functions with a very clear comment on what each one does. The first one that's easiest to understand is the run prompt function. This is going to be called with a test case.

**VI [00:00]:** Khi việc tạo bộ dữ liệu đã hoàn tất, giờ chúng ta cần lấy từng bản ghi trong bộ dữ liệu đó — thứ mà ta sẽ gọi là test case. Chúng ta sẽ lấy từng test case rồi ghép với prompt, sau đó đưa kết quả vào Claude. Khi đã có đầy đủ các đầu ra khác nhau này, ta sẽ đưa chúng qua grader. Hãy nhớ là chúng ta vẫn chưa bàn đến grader đâu nhé. Đừng lo, phần đó sẽ tới rất nhanh thôi. Một lần nữa, để tiết kiệm chút thời gian, mình đã viết sẵn một ít code ở đây nhằm dẫn dắt giai đoạn tiếp theo của quy trình. Mình đã gom thành ba hàm riêng biệt kèm chú thích rất rõ về nhiệm vụ của từng hàm. Hàm đầu tiên dễ hiểu nhất là hàm `run_prompt`. Hàm này sẽ được gọi với một test case.

> **EN [00:42]:** And those JSON objects we generated just a moment ago, each of these is a test case. So you can imagine that each of these one by one are going to flow into the run prompt function. So inside of here, our goal is to merge that task that we generated with our prompt, generate some text with Claude, and then return the result. So let's do that right away. I'm going to put in my V1 prompt right here, which is very simple. Remember, we are starting off as simple as possible here. So it'll just say something like, please solve the following task. And I want this to be a F string and I'm going to put in test case task.

**VI [00:42]:** Và những đối tượng JSON mà chúng ta vừa tạo lúc nãy, mỗi đối tượng chính là một test case. Bạn có thể hình dung từng đối tượng này sẽ lần lượt đi vào hàm `run_prompt`. Bên trong hàm này, mục tiêu của chúng ta là ghép task vừa tạo với prompt, sinh văn bản bằng Claude rồi trả về kết quả. Hãy làm ngay nhé. Mình sẽ đặt prompt V1 ở đây, rất đơn giản thôi. Nhớ rằng ở bước này ta bắt đầu đơn giản nhất có thể. Vì vậy nội dung chỉ đại loại là: hãy giải quyết tác vụ sau đây. Và mình muốn nó là một f-string, rồi chèn phần task của test case vào.

> **EN [01:27]:** Next up, we want to send this off to Claude. So I'll make a list of messages. I'll add in a user message. I'm then going to pass this off to Claude by calling chat. And we're going to get back some resulting text, some result, or maybe we'll call it output this time around. And then for right now, I'll just return the output. Now remember, we don't have any kind of formatting included or any formatting instructions inside the prompt right now. So we're going to probably get back a lot more output than we ever asked for. The real goal of our prompt is to make sure that we get just Python or JSON or that regular expression. And we don't have anything for that right now. So we'll almost definitely have to come back and make some improvements. But for right now, we at least have a start to run prompt. The next thing we're going to work on is run test case.

**VI [01:27]:** Tiếp theo, chúng ta muốn gửi nội dung này cho Claude. Vì thế mình sẽ tạo một danh sách `messages`, thêm vào một tin nhắn của user, rồi chuyển cho Claude bằng cách gọi `chat`. Ta sẽ nhận lại phần văn bản kết quả — hay lần này ta gọi nó là `output` đi. Hiện tại, mình chỉ cần trả về `output` là được. Lưu ý rằng lúc này chúng ta chưa đưa bất kỳ quy định định dạng hay hướng dẫn định dạng nào vào bên trong prompt cả. Do đó, nhiều khả năng ta sẽ nhận về lượng đầu ra dài hơn nhiều so với mong muốn. Mục tiêu thực sự của prompt là đảm bảo ta chỉ nhận đúng đoạn Python, JSON hay biểu thức chính quy (regular expression) đó thôi. Hiện tại chúng ta chưa có gì cho việc đó, nên gần như chắc chắn sẽ phải quay lại cải thiện thêm. Nhưng ít nhất lúc này ta đã có bước khởi đầu cho `run_prompt`. Phần tiếp theo chúng ta sẽ làm là `run_test_case`.

> **EN [02:19]:** The goal of this function is to take in one of those individual cases, call the run prompt function we just put together, get some output from Claude, and then grade the result and return a dictionary describing the and everything that happened there. Now that sounds really complicated, but in reality, it's going to be surprisingly simple. So let me show you all we have to do here. We're going to put in output that's going to come from calling the function that we were just working on a moment ago. So this run prompt function. Put in our test case and then we're going to do some grading right here that's going to be a to do.

**VI [02:19]:** Mục tiêu của hàm này là nhận vào một test case riêng lẻ, gọi hàm `run_prompt` mà ta vừa viết, lấy đầu ra từ Claude, rồi chấm điểm kết quả và trả về một dictionary mô tả toàn bộ những gì đã diễn ra. Nghe có vẻ rất phức tạp, nhưng thực tế lại đơn giản đến bất ngờ. Để mình chỉ cho bạn tất cả những gì cần làm ở đây. Chúng ta sẽ gán biến `output` bằng giá trị trả về từ việc gọi hàm vừa làm lúc nãy — chính là hàm `run_prompt` này — truyền test case vào, rồi thực hiện bước chấm điểm ngay tại đây, tạm thời phần đó sẽ là một việc cần làm sau (TODO).

> **EN [02:57]:** Right now, I'll just say that we have a hard coded score of 10. So we definitely have to come back and do a lot of heavy lifting right there. And then at the bottom, we're just going to return some information that summarizes everything about running this test case. So I'll return a dictionary with some output. Give me whatever got back from Claude. I'll include the test case. And then our score. And then one final step here, we have to implement RunEval. So this function is going to load up our data set or receive it as an argument, either one is fine. And then we're going to loop through that data set. And for every test case, we will call run test case and then just assemble all the results together. So for our implementation here, I'll say results.

**VI [02:57]:** Hiện tại, mình cứ tạm gán cứng điểm số là 10. Chắc chắn chúng ta sẽ phải quay lại xử lý rất nhiều công việc nặng ký ở chỗ đó. Sau đó ở cuối hàm, ta chỉ cần trả về thông tin tóm tắt mọi thứ về lần chạy test case này. Mình sẽ trả về một dictionary gồm `output` — chứa mọi thứ nhận lại từ Claude, kèm theo `test_case`, và `score`. Rồi bước cuối cùng ở đây là cài đặt `run_eval`. Hàm này sẽ nạp bộ dữ liệu hoặc nhận nó làm tham số đầu vào, cách nào cũng được. Sau đó ta sẽ duyệt qua bộ dữ liệu đó, với mỗi test case thì gọi `run_test_case` và gom toàn bộ kết quả lại với nhau. Để cài đặt hàm này, mình sẽ tạo biến `results`.

> **EN [03:46]:** It's going to start off as an empty list. And for every test case in data set, I'm going to get our result. from calling run test case and pass in the test case to it. And then add that into our list of results. And then down here, I'm just going to print up all of our results. Actually, let's actually just go ahead and return results. That's a little bit better. Okay, so there's the outline for our three major functions. Now believe it or not, this is like a vast majority of what a Eval pipeline is. We just put together the vast majority with the obvious exception of grading. So as you can see, there's not a whole lot of code that goes into this.

**VI [03:46]:** Nó sẽ bắt đầu bằng một danh sách rỗng. Với mỗi test case trong bộ dữ liệu, tôi sẽ lấy kết quả bằng cách gọi run test case và truyền test case đó vào. Sau đó thêm kết quả vào danh sách results của chúng ta. Tiếp theo ở phía dưới này, tôi sẽ in ra toàn bộ kết quả. Thực ra, cứ return results luôn đi, như vậy sẽ tốt hơn một chút. Được rồi, đó là phần khung cho ba hàm chính của chúng ta. Tin hay không thì tùy, nhưng đây gần như đã là phần lớn của một Eval pipeline rồi. Chúng ta vừa ghép nối xong phần lớn pipeline, ngoại trừ bước chấm điểm (grading) là rõ ràng chưa có. Như bạn thấy đấy, lượng code cần viết cho việc này không hề nhiều.

> **EN [04:35]:** Let's now test this out. So down here in the next cell down, I'm going to go into open up our data set JSON file. And parse it as JSON. And then call the runEval function. That's the one that we were just putting together right here with the entire data set. Finally, I'm going to assign the result to that to results. I'm going to rerun all the cells above, just to make sure that I executed all of them, and then I'm going to run the cell. We'll see what happens. And just so you know, the first time you run this, it is going to take a pretty good amount of time, even if you are using high-coup. It's going to end up taking me about 31 seconds to complete this with high-coup. I'm going to show you some techniques for speeding up our Eval run time, but for right now, we're just going to have it take a little bit longer, but don't worry, we will speed it up.

**VI [04:35]:** Bây giờ hãy chạy thử xem sao. Ở cell tiếp theo ngay bên dưới này, tôi sẽ mở file JSON chứa bộ dữ liệu của chúng ta, parse nó dưới dạng JSON, rồi gọi hàm runEval — chính là hàm chúng ta vừa xây dựng ở đây — với toàn bộ bộ dữ liệu. Cuối cùng, tôi sẽ gán kết quả đó vào results. Tôi sẽ chạy lại toàn bộ các cell phía trên để chắc chắn rằng mình đã thực thi hết chúng, sau đó chạy cell này. Hãy xem điều gì sẽ xảy ra. Và để bạn biết trước, lần đầu tiên chạy đoạn này sẽ mất khá nhiều thời gian, ngay cả khi bạn đang dùng Haiku. Với Haiku, tôi cũng phải mất khoảng 31 giây mới hoàn thành. Tôi sẽ chỉ cho bạn một số kỹ thuật để tăng tốc thời gian chạy Eval, nhưng hiện tại thì cứ để nó chạy lâu hơn một chút nhé — đừng lo, chúng ta sẽ tăng tốc nó sau.

> **EN [05:33]:** So now let's take a look at results and see what we have. Results is going to be a rather large JSON object. So I'm going to print it out really nicely with a print, JSON dumps, with results, and an indent of two. There we go. So now we get an array of objects. Every object represents the output from one of our individual test cases. I've got the output right here. That's the output coming from Claude. And we can see there is a lot of stuff generated here. And if I scroll down a little bit, I'll see the definition of the test case that this was based upon. And then the score, which again right now is just hard coded at 10. And then that's just going to repeat over and over again. All right, so at this point in time, we have successfully gone through this step right here. We merged together our data set with our test prompt and we got some output from Claude and we kind of collated all this stuff together.

**VI [05:33]:** Bây giờ hãy cùng xem qua results để xem chúng ta có gì nhé. Results sẽ là một đối tượng JSON khá lớn, vì vậy tôi sẽ in nó ra thật gọn đẹp bằng lệnh print, JSON dumps với results và mức thụt lề (indent) là 2. Xong rồi. Giờ chúng ta có một mảng các đối tượng. Mỗi đối tượng đại diện cho đầu ra từ một trong các test case riêng lẻ của chúng ta. Tôi có phần đầu ra ngay tại đây. Đó là đầu ra trả về từ Claude, và bạn có thể thấy có rất nhiều nội dung được tạo ra ở đây. Nếu cuộn xuống một chút, tôi sẽ thấy phần định nghĩa của test case làm cơ sở cho đầu ra này. Sau đó là điểm số, nhắc lại là hiện tại giá trị này vẫn đang được gán cứng (hard-code) là 10. Cấu trúc này sẽ cứ thế lặp lại cho các mục tiếp theo. Được rồi, vậy là đến thời điểm này, chúng ta đã hoàn thành bước ngay tại đây: chúng ta đã kết hợp dataset với test prompt của mình, nhận được đầu ra từ Claude và tổng hợp tất cả những dữ liệu này lại với nhau.

> **EN [06:27]:** So now the last thing we really have to do here is take the input and the result that we got out of Claude and feed it into one of these different graders. So this finally is the time where we're going to start to learn about graders. We're going to start to discuss them in the next video.

**VI [06:27]:** Vậy việc cuối cùng chúng ta thực sự cần làm ở đây là lấy dữ liệu đầu vào cùng với kết quả thu được từ Claude, rồi đưa vào một trong các loại grader khác nhau này. Cuối cùng thì cũng đến lúc chúng ta bắt đầu tìm hiểu về grader. Chúng ta sẽ bắt đầu thảo luận về chúng trong video tiếp theo.
