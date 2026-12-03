# 3.4 — Running the eval
**Tiêu đề (VI):** Chạy eval
- **Khóa học:** Claude with Amazon Bedrock · **Chương 3:** Prompt evaluations
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276736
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
> The evaluation pipeline consists of three main functions, each with a specific responsibility. Let's start with the simplest one - the function that handles individual prompt execution.

**VI:** Quy trình đánh giá (evaluation pipeline) gồm ba hàm chính, mỗi hàm đảm nhận một nhiệm vụ riêng. Hãy bắt đầu với hàm đơn giản nhất — hàm xử lý việc thực thi từng prompt riêng lẻ.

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
> Right now, we're keeping the prompt extremely simple. We're not including any formatting instructions, which means Claude will likely return more verbose output than we need. We'll refine this later as we iterate on our evaluation process.

**VI:** Hiện tại, chúng ta giữ prompt ở mức cực kỳ đơn giản. Chúng ta chưa thêm bất kỳ hướng dẫn định dạng nào, điều này đồng nghĩa với việc Claude nhiều khả năng sẽ trả về kết quả dài dòng hơn mức cần thiết. Chúng ta sẽ tinh chỉnh phần này sau khi lặp lại và cải tiến quy trình eval.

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
> For now, we're using a hardcoded score of 10. The grading logic is where we'll spend significant time in upcoming sections, but this placeholder lets us test the overall pipeline structure.

**VI:** Tạm thời, chúng ta sẽ gán cứng mức điểm là 10. Logic chấm điểm (grading) là phần chúng ta sẽ đầu tư nhiều thời gian trong các phần sắp tới, nhưng giá trị tạm thời này giúp bạn kiểm thử cấu trúc tổng thể của quy trình.

## The run_eval Function
## Hàm run_eval

> **EN:**
> This is the main orchestrator that processes the entire dataset:

**VI:** Đây là hàm điều phối chính xử lý toàn bộ bộ dữ liệu:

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
> This function loops through every test case in our dataset, processes each one, and collects all the results into a single list.

**VI:** Hàm này duyệt qua từng test case trong bộ dữ liệu, xử lý lần lượt từng trường hợp và gom toàn bộ kết quả vào một danh sách duy nhất.

## Running the Evaluation
## Chạy đánh giá

> **EN:**
> To execute our evaluation pipeline, we load the dataset and call our main function:

**VI:** Để chạy quy trình eval, chúng ta tải bộ dữ liệu lên và gọi hàm chính:

```
with open("dataset.json", "r") as f:
dataset = json.load(f)

results = run_eval(dataset)
```

> **EN:**
> The first time you run this, expect it to take some time - even with Claude Haiku, processing a full dataset can take 30+ seconds. We'll cover optimization techniques later, but for now, patience is key.

**VI:** Lần đầu chạy, quá trình này sẽ mất một khoảng thời gian — ngay cả khi dùng Claude Haiku, việc xử lý toàn bộ bộ dữ liệu cũng có thể mất hơn 30 giây. Chúng ta sẽ tìm hiểu các kỹ thuật tối ưu sau, còn hiện tại bạn hãy kiên nhẫn chờ một chút nhé.

## Examining the Results
## Kiểm tra kết quả

> **EN:**
> Once the evaluation completes, you can inspect the results with formatted JSON output:

**VI:** Sau khi quá trình eval hoàn tất, bạn có thể kiểm tra kết quả dưới dạng đầu ra JSON đã được định dạng:

```
print(json.dumps(results, indent=2))
```

> **EN:**
> The results structure contains an array of objects, where each object represents one test case execution. You'll see the Claude output (which tends to be quite verbose without formatting constraints), the original test case definition, and the score.

**VI:** Cấu trúc kết quả chứa một mảng các đối tượng (object), trong đó mỗi đối tượng đại diện cho một lần thực thi test case. Bạn sẽ thấy đầu ra của Claude (thường khá dài dòng khi chưa có ràng buộc định dạng), định nghĩa test case ban đầu và điểm số.

## What We've Accomplished
## Những gì chúng ta đã hoàn thành

> **EN:**
> At this point, we've successfully implemented the core evaluation pipeline. We can:

**VI:** Đến đây, chúng ta đã triển khai thành công quy trình eval cốt lõi. Chúng ta có thể:

> **EN:**
> - Take test cases from our dataset

**VI:** - Lấy các test case từ bộ dữ liệu

> **EN:**
> - Merge them with prompt templates

**VI:** - Kết hợp chúng với các mẫu prompt (prompt template)

> **EN:**
> - Get responses from Claude

**VI:** - Nhận phản hồi từ Claude

> **EN:**
> - Collect and organize all the results

**VI:** - Thu thập và sắp xếp toàn bộ kết quả

> **EN:**
> The missing piece is intelligent grading - right now we're just assigning a fixed score to every response. The next step is building graders that can actually evaluate whether Claude's outputs are correct, which is where the real sophistication of evaluation systems comes into play.

**VI:** Mảnh ghép còn thiếu là cơ chế chấm điểm thông minh — hiện tại chúng ta mới chỉ gán một điểm số cố định cho mọi phản hồi. Bước tiếp theo là xây dựng các bộ chấm điểm (grader) thực sự có khả năng đánh giá xem đầu ra của Claude có chính xác hay không, và đó cũng là nơi thể hiện sự tinh tế thực sự của một hệ thống eval.

> **EN:**
> This pipeline structure might seem simple, but it represents the foundation that most AI evaluation systems are built on. The complexity comes in the grading logic and prompt optimization, not in the basic orchestration of running tests.

**VI:** Cấu trúc quy trình này thoạt nhìn có vẻ đơn giản, nhưng lại là nền tảng mà hầu hết các hệ thống eval AI đều dựa trên đó. Độ phức tạp nằm ở logic chấm điểm và tối ưu hóa prompt, chứ không nằm ở phần điều phối cơ bản khi chạy kiểm thử.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** With our data set generation complete, we now need to take every record in that data set, which we're going to refer to as a test case , so we're going to take each test case and merge it with the prompt, where they're going to take the result and feed it into Claude. And then once we have all these different outputs, we're going to feed them through our grader. Remember, we have not discussed graders just yet. Don't worry, that's going to come up very quickly. Now, once again, just to save a little bit of time, I've written out a little bit of code here just to help guide this next phase of our workflow. I put together three separate functions with a very clear comment on what each one does. The first one that's easiest to understand is the run prompt function .

**VI [00:00]:** Sau khi đã tạo xong bộ dữ liệu, bước tiếp theo là lấy từng bản ghi trong bộ dữ liệu đó — mà chúng ta sẽ gọi là một test case — kết hợp từng test case với prompt, rồi đưa nội dung đó vào Claude. Sau khi thu được tất cả các đầu ra này, chúng ta sẽ đưa chúng qua bộ chấm điểm (grader). Nhớ là chúng ta chưa bàn đến grader ngay lúc này, nhưng đừng lo, phần đó sẽ đến rất nhanh thôi. Một lần nữa, để tiết kiệm chút thời gian, tôi đã viết sẵn một đoạn mã nhỏ ở đây nhằm định hướng cho giai đoạn tiếp theo trong quy trình làm việc. Tôi đã chuẩn bị ba hàm riêng biệt với chú thích rất rõ ràng về chức năng của từng hàm. Hàm đầu tiên dễ hiểu nhất chính là hàm run prompt.

> **EN [00:39]:** This is going to be called with a test case. And those JSON objects that we generated just a moment ago, each of these is a test case. So you can imagine that each of these one by one are going to flow into the run prompt function. So inside of here, our goal is to merge that task that we generated with our prompt, generate some text with Claude, and then return the result. So let's do that right away. I'm going to put in my V1 prompt right here, which is very simple. Remember, we are starting off as simple as possible here, so it'll just say something like, please solve the following task. And I want this to be a F string, and I'm going to put in test case task.

**VI [00:39]:** Hàm này sẽ được gọi với đầu vào là một test case. Những đối tượng JSON mà chúng ta vừa tạo cách đây ít phút, mỗi đối tượng chính là một test case. Bạn có thể hình dung từng đối tượng này sẽ lần lượt đi vào hàm run prompt. Bên trong hàm này, mục tiêu của chúng ta là kết hợp tác vụ (task) đã tạo với prompt, nhờ Claude sinh văn bản, rồi trả về kết quả. Hãy làm điều đó ngay bây giờ. Tôi sẽ đưa vào đây prompt V1 rất đơn giản. Hãy nhớ rằng chúng ta bắt đầu ở mức đơn giản nhất có thể, nên prompt sẽ chỉ đại loại như: hãy giải quyết tác vụ sau đây. Và tôi muốn dùng một f-string để chèn task của test case vào.

> **EN [01:27]:** Next up, we want to send this off to Claude, so I'll make a list of messages. I'll add in a user message. I'm then going to pass this off to Claude by calling chat. And we're going to get back some resulting text, some result, or maybe we'll call it output this time around. And then for right now, I'll just return the output. Now, remember, we don't have any kind of formatting included or any formatting instructions inside the prompt right now. So we're going to probably get back a lot more output than we ever asked for. The real goal of our prompt is to make sure that we get just Python or JSON or that regular expression, and we don't have anything for that right now.

**VI [01:27]:** Tiếp theo, chúng ta cần gửi nội dung này cho Claude, nên tôi sẽ tạo một danh sách các tin nhắn (messages) và thêm vào một user message. Sau đó tôi gửi nó cho Claude bằng cách gọi hàm chat. Chúng ta sẽ nhận lại văn bản kết quả — hay lần này tôi sẽ gọi nó là output. Và tạm thời ở đây, tôi sẽ chỉ trả về output đó. Hãy nhớ rằng hiện tại chúng ta chưa đưa bất kỳ yêu cầu hay hướng dẫn định dạng nào vào trong prompt. Vì vậy, nhiều khả năng chúng ta sẽ nhận lại lượng đầu ra dài hơn nhiều so với mong muốn. Mục tiêu thực sự của prompt là đảm bảo chỉ nhận về mã Python, JSON hoặc biểu thức chính quy (regular expression), nhưng hiện tại chúng ta chưa có gì cho phần đó.

> **EN [02:09]:** So we'll almost definitely have to come back and make some improvements. But for right now, we at least have a start to run prompt. The next thing we're going to work on is run test case. The goal of this function is to take in one of those individual cases , call the run prompt function we just put together, get some output from Claude, and then grade the result and return a dictionary describing the, and everything that happened there. Now, that sounds really complicated, but in reality, it's going to be surprisingly simple. So let me show you all we have to do here. We're going to put in output that's going to come from calling the function that we were just working on a moment ago.

**VI [02:09]:** Vì vậy gần như chắc chắn chúng ta sẽ phải quay lại để cải thiện thêm. Nhưng hiện tại, ít nhất chúng ta đã có bước khởi đầu cho hàm run prompt. Phần tiếp theo chúng ta sẽ làm là hàm run test case. Mục tiêu của hàm này là nhận vào một trong các test case riêng lẻ, gọi hàm run prompt vừa viết, lấy đầu ra từ Claude, rồi chấm điểm kết quả và trả về một dictionary mô tả toàn bộ những gì đã diễn ra. Nghe có vẻ rất phức tạp, nhưng thực tế lại đơn giản đến bất ngờ. Hãy để tôi cho bạn thấy tất cả những gì cần làm ở đây. Chúng ta sẽ tạo biến output nhận giá trị từ việc gọi hàm mà ta vừa xây dựng lúc nãy.

> **EN [02:47]:** So this run prompt function put in our test case and then we're going to do some grading right here. That's going to be a to do. For right now, I'll just say that we have a hard coded score of 10. So we definitely have to come back and do a lot of heavy lifting right there. And then at the bottom, we're just going to return some information that summarizes everything about running this test case. So I will return a dictionary with some output. Whatever we got back from Claude, I'll include the test case and then our score.

**VI [02:47]:** Chúng ta truyền test case vào hàm run prompt này, rồi sẽ thực hiện bước chấm điểm ngay tại đây. Phần đó tạm để là một việc cần làm sau (to-do). Hiện tại, tôi chỉ đặt cứng điểm số là 10, nên chắc chắn chúng ta sẽ phải quay lại và xử lý khá nhiều việc nặng nhọc ở chỗ này. Sau đó ở cuối hàm, chúng ta chỉ cần trả về thông tin tóm tắt mọi thứ về quá trình chạy test case này. Vì vậy tôi sẽ trả về một dictionary chứa output nhận được từ Claude, kèm theo test case và điểm số.

> **EN [03:25]:** And then one final step here, we have to implement run eval. So this function is going to load up our data set or receive it as an argument. Either one is fine. And then we're going to loop through that data set. And for every test case, we will call run test case and then just assemble all the results together. So for implementation here, I'll say results is going to start off as an empty list. And for every test case in data set, I'm going to get our result from calling run test case and pass in the test case to it. And then add that into our list of results.

**VI [03:25]:** Và bước cuối cùng ở đây là chúng ta phải triển khai hàm run eval. Hàm này sẽ tải bộ dữ liệu lên hoặc nhận bộ dữ liệu qua tham số, cách nào cũng được. Sau đó chúng ta sẽ duyệt qua bộ dữ liệu đó. Với mỗi test case, ta gọi hàm run test case rồi tổng hợp tất cả kết quả lại với nhau. Để triển khai, tôi sẽ khởi tạo results là một danh sách rỗng. Với từng test case trong bộ dữ liệu, tôi lấy kết quả bằng cách gọi run test case và truyền test case đó vào, sau đó thêm kết quả vào danh sách results.

> **EN [04:08]:** And then down here, I'm just going to print up all of our results. Actually, you know what, let's actually just go ahead and return results. I mean, that's a little bit better. Okay, so there's the outline for our three major functions. Now, believe it or not, this is like a vast majority of what a eval pipeline is. We just put together the vast majority with the obvious exception of grading. So as you can see, there's not a whole lot of code that goes into this. Let's now test this out. So down here in the next cell down, I'm going to go into open up our data set JSON file.

**VI [04:08]:** Và ở phía dưới này, tôi sẽ in toàn bộ kết quả ra. Thực ra thì, tốt hơn hết là chúng ta cứ trả về results luôn, như vậy sẽ hợp lý hơn một chút. Được rồi, đó là khung sườn cho ba hàm chính của chúng ta. Dù bạn có tin hay không thì đây gần như đã là phần lớn của một quy trình eval rồi. Chúng ta vừa dựng xong phần lớn quy trình, ngoại trừ phần chấm điểm là hiển nhiên chưa có. Như bạn thấy đấy, không cần phải viết quá nhiều mã cho phần này. Bây giờ hãy thử nghiệm nhé. Ở cell tiếp theo bên dưới, tôi sẽ mở tệp JSON chứa bộ dữ liệu của chúng ta.

> **EN [04:51]:** And parse it as JSON. And then call the run eval function. That's the one that we were just putting together right here with the entire data set. Finally, I'm going to assign the results to that to results. I'm going to rerun all the cells above, just to make sure that I executed all of them. And then I'm going to run the cell and we'll see what happens. And just so you know, the first time you run this, it is going to take a pretty good amount of time, even if you are using Haiku. It's going to end up taking me about 31 seconds to complete this with Haiku. I'm going to show you some techniques for speeding up our eval runtime.

**VI [04:51]:** Rồi phân tích cú pháp (parse) nó dưới dạng JSON. Sau đó gọi hàm run eval — chính là hàm chúng ta vừa viết ở trên — với toàn bộ bộ dữ liệu. Cuối cùng, tôi gán kết quả trả về cho biến results. Tôi sẽ chạy lại toàn bộ các cell phía trên để đảm bảo tất cả đều đã được thực thi, rồi chạy cell này để xem điều gì xảy ra. Xin lưu ý trước rằng lần đầu bạn chạy đoạn này sẽ mất khá nhiều thời gian, ngay cả khi bạn đang dùng Haiku. Với tôi, chạy bằng Haiku mất khoảng 31 giây để hoàn tất. Tôi sẽ chỉ cho bạn một số kỹ thuật giúp tăng tốc thời gian chạy eval.

> **EN [05:29]:** But right now, we're just going to have it take a little bit longer, but don't worry if we will speed it up. So now let's take a look at results and see what we have. Results is going to be a rather large JSON object. So I'm going to print it out really nicely with a print JSON dumps with results and an indent of two. There we go. So now we get an array of objects. Every object represents the output from one of our individual test cases. I've got the output right here. That's the output coming from Claude. And we can see there is a lot of stuff generated here. And if I scroll down a little bit, I'll see the definition of the test case that this was based upon.

**VI [05:29]:** Nhưng hiện tại cứ để nó chạy lâu hơn một chút đã, đừng lo vì rồi chúng ta sẽ tăng tốc nó lên. Bây giờ hãy xem biến results để biết ta thu được gì. Kết quả sẽ là một đối tượng JSON khá lớn, nên tôi sẽ in nó ra thật gọn đẹp bằng print JSON dumps với results và indent bằng 2. Xong rồi. Giờ chúng ta có một mảng các đối tượng, mỗi đối tượng đại diện cho đầu ra của một test case riêng lẻ. Tôi có phần output ngay đây — chính là đầu ra từ Claude. Bạn có thể thấy có rất nhiều nội dung được sinh ra ở đây. Và nếu cuộn xuống thêm một chút, tôi sẽ thấy định nghĩa của test case gốc được dùng để tạo ra kết quả này.

> **EN [06:08]:** And then the score, which again right now is just hard coded at 10. And then that's just going to repeat over and over again. All right. So at this point in time, we have successfully gone through this step right here. We merged together our data set with our test prompt and we got some output from Claude and we kind of collated all this stuff together. So now the last thing we really have to do here is take the input and the result that we got out of Claude and feed it into one of these different graders. So this finally is the time where we're going to start to learn about graders. We're going to start to discuss them in the next video.

**VI [06:08]:** Và tiếp theo là điểm số — như đã đề cập, hiện tại giá trị này vẫn đang được gán cứng là 10. Và quy trình đó cứ thế lặp đi lặp lại. Được rồi. Vậy là đến thời điểm này, chúng ta đã đi qua thành công bước ngay tại đây. Chúng ta đã kết hợp dataset với prompt thử nghiệm, nhận được output từ Claude và tổng hợp toàn bộ những thứ này lại với nhau. Vì vậy, việc cuối cùng chúng ta thực sự cần làm ở đây là lấy phần đầu vào cùng kết quả thu được từ Claude, rồi đưa vào một trong các grader (bộ chấm điểm) khác nhau này. Vậy là cuối cùng cũng đến lúc chúng ta bắt đầu tìm hiểu về grader. Chúng ta sẽ bắt đầu thảo luận về chúng trong video tiếp theo.
