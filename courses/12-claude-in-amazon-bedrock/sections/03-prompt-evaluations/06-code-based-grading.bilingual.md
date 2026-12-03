# 3.6 — Code based grading
**Tiêu đề (VI):** Chấm điểm dựa trên code
- **Khóa học:** Claude with Amazon Bedrock · **Chương 3:** Prompt evaluations
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276735
- **Bản tiếng Anh nguyên gốc:** [`06-code-based-grading.en.md`](./06-code-based-grading.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Code-based grading adds an extra layer of validation to your prompt evaluations by checking whether the model's output follows the correct format and has valid syntax. This is especially useful when you're asking models to generate code, JSON, or regular expressions.

**VI:** Chấm điểm dựa trên mã nguồn (code-based grading) bổ sung thêm một lớp kiểm tra cho các bài đánh giá prompt của bạn bằng cách xác minh xem đầu ra của mô hình có tuân thủ đúng định dạng và có cú pháp hợp lệ hay không. Điều này đặc biệt hữu ích khi bạn yêu cầu mô hình tạo mã nguồn, JSON hoặc biểu thức chính quy (regex).

## How Code Grading Works
## Cách thức hoạt động của chấm điểm bằng code

> **EN:**
> The code grader evaluates two main criteria:

**VI:** Bộ chấm điểm bằng mã nguồn (code grader) đánh giá hai tiêu chí chính:

> **EN:**
> - Format compliance - Does the output contain only the requested format (Python, JSON, or regex) without explanations?

**VI:** - Tuân thủ định dạng - Đầu ra có chỉ chứa đúng định dạng được yêu cầu (Python, JSON hoặc regex) mà không kèm phần giải thích nào hay không?

> **EN:**
> - Valid syntax - Can the output actually be parsed or compiled successfully?

**VI:** - Cú pháp hợp lệ - Đầu ra có thực sự phân tích cú pháp (parse) hoặc biên dịch thành công hay không?

> **EN:**
> The system uses separate validation functions for each format type. If the code parses successfully, it gets a perfect score of 10. If parsing fails with an error, it gets a score of 0.

**VI:** Hệ thống sử dụng các hàm kiểm tra hợp lệ riêng biệt cho từng loại định dạng. Nếu mã nguồn được parse thành công, kết quả đạt điểm tuyệt đối là 10. Nếu quá trình parse gặp lỗi, điểm số sẽ là 0.

## Setting Up Validation Functions
## Thiết lập các hàm kiểm tra hợp lệ

> **EN:**
> You'll need three helper functions to validate different output types:

**VI:** Bạn sẽ cần ba hàm trợ giúp (helper function) để kiểm tra các loại đầu ra khác nhau:

```
def validate_json(text):
try:
json.loads(text.strip())
return 10
except json.JSONDecodeError:
return 0

def validate_python(text):
try:
ast.parse(text.strip())
return 10
except SyntaxError:
return 0

def validate_regex(text):
try:
re.compile(text.strip())
return 10
except re.error:
return 0
```

> **EN:**
> These functions use Python's built-in parsing capabilities to check syntax validity. The `json.loads()` function validates JSON, `ast.parse()` creates a Python abstract syntax tree, and `re.compile()` validates regular expressions.

**VI:** Các hàm này sử dụng khả năng parse tích hợp sẵn của Python để kiểm tra tính hợp lệ của cú pháp. Hàm `json.loads()` kiểm tra JSON, `ast.parse()` tạo cây cú pháp trừu tượng (abstract syntax tree) của Python và `re.compile()` kiểm tra biểu thức chính quy.

## Adding Format Information to Test Cases
## Thêm thông tin định dạng vào các test case

> **EN:**
> Your test dataset needs to specify the expected output format for each task. Update your dataset generation prompt to include a format field:

**VI:** Tập dữ liệu kiểm thử của bạn cần chỉ rõ định dạng đầu ra mong muốn cho từng tác vụ. Hãy cập nhật prompt tạo tập dữ liệu để bổ sung thêm trường format:

```
{
"task": "Description of task",
"format": "python"
}
```

> **EN:**
> The format field should contain "json", "python", or "regex" depending on what type of output you expect from that particular task.

**VI:** Trường format nên chứa giá trị "json", "python" hoặc "regex" tùy thuộc vào loại đầu ra mà bạn mong đợi từ tác vụ cụ thể đó.

## Improving Your Prompt
## Cải thiện prompt của bạn

> **EN:**
> To get better results from the code grader, make your prompt instructions more specific:

**VI:** Để nhận được kết quả tốt hơn từ code grader, hãy viết các chỉ dẫn trong prompt cụ thể hơn:

```
* Respond only with Python, JSON, or a plain Regex
* Do not add any comments or commentary or explanation
```

> **EN:**
> You can also use a pre-filled assistant message with code blocks and stop sequences to ensure clean output formatting.

**VI:** Bạn cũng có thể sử dụng tin nhắn assistant điền sẵn (pre-filled assistant message) kèm khối mã và stop sequence để đảm bảo định dạng đầu ra gọn gàng.

## Combining Scores
## Kết hợp điểm số

> **EN:**
> The final step is merging your model grader score with the syntax grader score. A simple approach is to take the average of both scores:

**VI:** Bước cuối cùng là kết hợp điểm từ model grader với điểm từ bộ chấm cú pháp (syntax grader). Một cách tiếp cận đơn giản là lấy trung bình cộng của cả hai điểm số:

```
model_grade = grade_by_model(test_case, output)
model_score = model_grade["score"]
syntax_score = grade_syntax(output, test_case)

score = (model_score + syntax_score) / 2
```

> **EN:**
> This gives equal weight to both content quality (from the model grader) and technical correctness (from the code grader). You can adjust this weighting based on what matters more for your specific use case.

**VI:** Cách này đặt trọng số ngang nhau cho cả chất lượng nội dung (từ model grader) và độ chính xác kỹ thuật (từ code grader). Bạn có thể điều chỉnh trọng số này tùy theo yếu tố nào quan trọng hơn đối với trường hợp sử dụng cụ thể của mình.

## Interpreting Results
## Diễn giải kết quả

> **EN:**
> Once you run your evaluation, you'll get a combined score that reflects both the semantic quality and technical correctness of the generated code. Remember that a single score in isolation doesn't tell you much - the real value comes from comparing scores as you iterate on your prompt design.

**VI:** Sau khi chạy bài đánh giá, bạn sẽ nhận được một điểm số tổng hợp phản ánh cả chất lượng ngữ nghĩa lẫn độ chính xác kỹ thuật của mã nguồn được tạo ra. Hãy nhớ rằng một điểm số đơn lẻ tự nó không nói lên nhiều điều - giá trị thực sự đến từ việc so sánh các điểm số qua từng lần bạn lặp lại và tinh chỉnh thiết kế prompt.

> **EN:**
> Use this baseline score to test prompt improvements and see if your changes actually lead to better, more reliable code generation.

**VI:** Hãy sử dụng điểm số cơ sở (baseline score) này để kiểm thử các cải tiến prompt và xem liệu những thay đổi của bạn có thực sự giúp tạo mã tốt hơn và đáng tin cậy hơn hay không.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Next up we need to implement our code grader. So our code grader is gonna take in some output from the model and make sure that we get back just plain Python, JSON or regular expression without any kind of explanation. In addition, we should also make sure that we have valid syntax for whatever type of code we actually got. You might be kind of curious, how are we going to validate the syntax of say, Python at all? Well, we use a little trick for this. We're going to define three helper functions. One would be called validate JSON, another validate Python, and another validate RegEx. Then inside of each of those, we're gonna take whatever output we got from the model and try to either parse it as JSON, we'll try to parse it as a Python abstract syntax tree or AST, or we'll try to compile it as a regular expression.

**VI [00:00]:** Tiếp theo, chúng ta cần triển khai code grader của mình. Code grader sẽ nhận đầu ra từ mô hình và đảm bảo rằng chúng ta chỉ nhận về thuần túy mã Python, JSON hoặc biểu thức chính quy mà không có bất kỳ phần giải thích nào. Ngoài ra, chúng ta cũng cần đảm bảo cú pháp hợp lệ cho bất kỳ loại mã nào nhận được. Có thể bạn sẽ hơi tò mò, làm thế nào để kiểm tra tính hợp lệ về cú pháp của chẳng hạn như Python? Thực ra chúng ta dùng một mẹo nhỏ cho việc này. Chúng ta sẽ định nghĩa ba hàm trợ giúp. Một hàm tên là validate JSON, một hàm là validate Python và hàm còn lại là validate RegEx. Sau đó bên trong mỗi hàm đó, chúng ta sẽ lấy đầu ra nhận được từ mô hình và thử parse nó dưới dạng JSON, thử parse nó thành cây cú pháp trừu tượng Python hoặc AST, hoặc thử biên dịch nó dưới dạng biểu thức chính quy.

> **EN [00:47]:** And then for each of these, if we successfully parse or load or whatever else, we'll return a full score of 10. Otherwise, if we get an error during this parsing operation, we'll assume that we completely failed the syntax check and return a zero. There is one other thing to be aware of here. In order to know which of these different validators or these kind of grading functions to run, we need our test case data set to include the expected format that we're going to get back for each output. So in other words, back here inside of our data set, on our first task, for me at least, I was expecting to get back a Python function and then JSON and then a RegEx. So we need to update our data set to include something like a format key that will say, hey, this output should probably be Python.

**VI [00:47]:** Và với mỗi hàm này, nếu quá trình parse, load hoặc thao tác tương ứng thành công, chúng ta sẽ trả về điểm tuyệt đối là 10. Ngược lại, nếu gặp lỗi trong quá trình parse, chúng ta sẽ coi như bài kiểm tra cú pháp thất bại hoàn toàn và trả về 0. Có một điều nữa cần lưu ý ở đây. Để biết cần chạy bộ kiểm tra hợp lệ hay hàm chấm điểm nào trong số này, tập dữ liệu test case của chúng ta cần bao gồm định dạng mong muốn sẽ nhận lại cho mỗi đầu ra. Nói cách khác, quay lại với tập dữ liệu của chúng ta, ở tác vụ đầu tiên, ít nhất là với tôi, tôi mong đợi nhận lại một hàm Python, tiếp theo là JSON và sau đó là một RegEx. Vì vậy, chúng ta cần cập nhật tập dữ liệu để thêm vào một khóa như format để chỉ định rằng đầu ra này nên là Python.

> **EN [01:30]:** This one should be JSON and this one a RegEx. Now, of course, I could just edit this file manually, but instead we will update our prompt that is generating our data set so that we can eventually generate really large data sets for testing purposes. Now in total, to do all this stuff, couple of different steps we have to go through. So just to help you understand the code side of it and keep everything in line, I came up with this quick checklist of items that we're going to go through. So our first item, add in functions to validate JSON, Python, and regular expressions. For this, I'm going to flip back over to my notebook. I'm going to find the run test case cell. I'm going to add a new cell right above it.

**VI [01:30]:** Cái này nên là JSON và cái kia là một RegEx. Tất nhiên là tôi có thể sửa tệp này thủ công, nhưng thay vào đó chúng ta sẽ cập nhật prompt dùng để tạo tập dữ liệu để sau này có thể tạo ra những tập dữ liệu rất lớn phục vụ mục đích kiểm thử. Tổng cộng, để làm tất cả những việc này, chúng ta phải đi qua một vài bước khác nhau. Để giúp bạn hiểu rõ phần mã nguồn và theo dõi mọi thứ mạch lạc, tôi đã lập một danh sách kiểm tra nhanh gồm các mục mà chúng ta sẽ thực hiện. Mục đầu tiên: thêm các hàm để kiểm tra JSON, Python và biểu thức chính quy. Để làm điều này, tôi sẽ quay lại notebook của mình, tìm đến cell run test case và thêm một cell mới ngay phía trên nó.

> **EN [02:07]:** And then inside there, I'm going to add those three functions that you just saw inside that diagram. Once again, to save a little bit of time, I'm going to paste them in here. You can always copy the completed code out of the finished version of this notebook. So at the top of the cell, I'm importing these two helper modules. I've then got the three different validator functions that we just saw. And then at the bottom, I have kind of a general purpose function to figure out which these different validators to use. So I've got grades syntax right here. That's going to take a look at the test case. It's going to look at the format in particular. So we need to make sure our test cases have that format property that I just mentioned a moment ago.

**VI [02:07]:** Và bên trong đó, tôi sẽ thêm ba hàm mà bạn vừa thấy trong sơ đồ. Một lần nữa, để tiết kiệm thời gian, tôi sẽ dán chúng vào đây. Bạn luôn có thể sao chép đoạn mã hoàn chỉnh từ phiên bản đã làm xong của notebook này. Ở đầu cell, tôi đang import hai module hỗ trợ này. Tiếp theo là ba hàm kiểm tra hợp lệ mà chúng ta vừa xem. Và ở phía dưới, tôi có một hàm tổng quát để xác định nên sử dụng bộ kiểm tra nào. Tôi có hàm grades syntax ngay tại đây. Hàm này sẽ xem xét test case, cụ thể là nhìn vào thuộc tính format. Vì vậy, chúng ta cần đảm bảo các test case của mình có thuộc tính format mà tôi vừa đề cập lúc nãy.

> **EN [02:44]:** And then depending upon that, we're going to call the appropriate format function. Okay, that is step one. So step two, we need to update our data set to make sure we include that format key. So for that, we'll scroll up a little bit and find our data set. Here it is right here. So generate data set. And I'm going to add onto the example output. On task, I'm going to add a comma at the very end, and I'll add in a format key. And inside of here, we'll say simply JSON or Python. Or regex.

**VI [02:44]:** Và tùy thuộc vào giá trị đó, chúng ta sẽ gọi hàm xử lý định dạng tương ứng. Được rồi, đó là bước một. Sang bước hai, chúng ta cần cập nhật tập dữ liệu để đảm bảo có khóa format đó. Để làm vậy, hãy cuộn lên một chút và tìm tập dữ liệu của chúng ta. Nó nằm ngay đây, phần generate data set. Tôi sẽ thêm vào phần đầu ra mẫu. Ở mục task, tôi sẽ thêm một dấu phẩy ở cuối cùng, rồi thêm vào một khóa format. Và bên trong đây, chúng ta sẽ ghi đơn giản là JSON, Python hoặc regex.

> **EN [03:22]:** That's really all we have to do. So now if I rerun that cell and rerun the cell underneath it, that actually generates the data set. There we go. Now I'll go back over to my data set file. And I'll see, yes, I did in fact get the format inside there. And it looks like it matches up with the task perfectly. So the first task is create a JSON configuration. Got JSON, write Python, got Python, and then write a regular expression, and I got regex. Okay, onto step number three. Now this, we're going to update our draft prompt template, just to make sure that it's really clear that we only want JSON, Python, or regular expression.

**VI [03:22]:** Thực ra chỉ cần làm vậy thôi. Bây giờ nếu tôi chạy lại cell đó và chạy lại cell ngay bên dưới nó, thao tác này sẽ thực sự tạo ra tập dữ liệu. Xong rồi. Giờ tôi quay lại tệp tập dữ liệu của mình. Và tôi thấy đúng là đã có trường format ở trong đó. Có vẻ như nó khớp hoàn toàn với từng tác vụ. Tác vụ đầu tiên là tạo cấu hình JSON thì nhận được JSON, viết Python thì nhận được Python, và viết biểu thức chính quy thì nhận được regex. Được rồi, chuyển sang bước thứ ba. Ở bước này, chúng ta sẽ cập nhật mẫu prompt nháp để đảm bảo nêu thật rõ rằng chúng ta chỉ muốn nhận về JSON, Python hoặc biểu thức chính quy.

> **EN [04:04]:** 'Cause right now our draft prompt just kind of says, "Yeah, try to solve the task." So inevitably, we're going to get back some non-JSON or non-Python content, and we'll always be failing the actual validation check. So we're just going to give our prompt a little help here, give it some work that we know that it needs. So for step three, we'll go back down to our run prompt, which is where our draft prompt is, and I'm going to update the prompt just a little bit. I'm going to add in some notes, and I'll ask it to respond only with Python, JSON, or a plain regex. And do not add any comments or commentary or explanation.

**VI [04:04]:** Bởi vì hiện tại prompt nháp của chúng ta chỉ nói đại khái kiểu "Ừ, hãy thử giải quyết tác vụ này." Do đó chắc chắn chúng ta sẽ nhận lại những nội dung không phải JSON hay Python, và sẽ luôn trượt phần kiểm tra hợp lệ. Vì vậy chúng ta sẽ hỗ trợ cho prompt một chút, bổ sung thêm chỉ dẫn mà chúng ta biết là cần thiết. Đối với bước ba, hãy quay xuống phần run prompt, nơi chứa prompt nháp, và tôi sẽ chỉnh sửa prompt một chút. Tôi sẽ thêm vào một số ghi chú, yêu cầu mô hình chỉ phản hồi bằng Python, JSON hoặc một regex thuần túy. Và không thêm bất kỳ chú thích, bình luận hay lời giải thích nào.

> **EN [04:48]:** Next up, I'm going to make sure that we get back just that raw content that we really care about. And once again, to do so, we'll use a pre-filled Assistant message along with a stop sequence. So I'll add in a Assistant message right here. In my Assistant message, in this case, I'm going to put in three back ticks, and then usually, as we saw previously, we might put in something like JSON, or Bash, or Python right here. But in this particular case, we don't really know ahead of time the exact format that we expect to get back.

**VI [04:48]:** Tiếp theo, tôi sẽ đảm bảo chúng ta chỉ nhận lại phần nội dung thô mà mình thực sự quan tâm. Và một lần nữa, để làm được điều đó, chúng ta sẽ dùng tin nhắn Assistant điền sẵn kết hợp với một stop sequence. Vì vậy tôi sẽ thêm một tin nhắn Assistant ngay tại đây. Trong tin nhắn Assistant này, ở trường hợp này, tôi sẽ đặt ba dấu backtick — thông thường như chúng ta đã thấy trước đây, ta có thể ghi thêm thứ gì đó như JSON, Bash hoặc Python ngay tại đây. Nhưng trong trường hợp cụ thể này, chúng ta không thực sự biết trước định dạng chính xác mà mình mong đợi sẽ nhận lại.

> **EN [05:26]:** We don't know if we're going to get back Python, or JSON, or regex. So one little cheat code here, one will work around, we could just put in code, and that kind of pre-filled Assistant message and tells Claude, hey, you're going to put some code inside of here without us having to specifically say this is going to be Python, or JSON, or regex. I'm then going to add on the closing stop sequence with back ticks like so. Lastly, we need to actually merge the scores from our model grader and the code grader together. So for that, back over here, I'm going to scroll down once again, and we will find our run test case function.

**VI [05:26]:** Chúng ta không biết liệu mình sẽ nhận lại Python, JSON hay regex. Vì vậy có một mẹo nhỏ ở đây, một cách giải quyết tạm thời: chúng ta có thể chỉ cần ghi là code, kiểu tin nhắn Assistant điền sẵn đó sẽ báo cho Claude biết rằng bạn sẽ đặt mã nguồn vào bên trong đây mà chúng ta không cần phải chỉ rõ đây sẽ là Python, JSON hay regex. Sau đó, tôi sẽ thêm stop sequence đóng lại bằng các dấu backtick như thế này. Cuối cùng, chúng ta cần gộp điểm số từ model grader và code grader lại với nhau. Để làm việc đó, quay lại đây, tôi sẽ cuộn xuống một lần nữa và chúng ta sẽ tìm đến hàm run test case.

> **EN [06:06]:** So this is where we are running our model grader. Right underneath it, I'm going to put together the syntax grader for code grader, whichever you want to call it. So I'll say my syntax score, it's grade syntax. We need to pass in the output and our test case. And then finally, we're going to merge the syntax score together with the model score. I'm going to first rename score right here to model score just to be clear. And I'm going to take the average of these two scores. So I'll say score is going to be model score plus syntax score divided by two.

**VI [06:06]:** Đây là chỗ chúng ta chạy model grader. Ngay bên dưới nó, mình sẽ thiết lập syntax grader hay code grader, tùy bạn gọi thế nào cũng được. Mình sẽ gán syntax score bằng hàm grade syntax, truyền vào output và test case của chúng ta. Cuối cùng, chúng ta sẽ gộp syntax score với model score. Trước tiên, mình đổi tên score ở đây thành model score cho rõ ràng, rồi lấy trung bình cộng của hai điểm số này: score sẽ bằng model score cộng syntax score chia hai.

> **EN [06:42]:** And that should be it. So that's all it took to add in a little bit of code grading. So last thing to do is test this all out. To do so, we'll go down just a little bit here. So right underneath the run eval function is where we actually call run eval and calculate our overall average score. So I'm going to rerun this and remember it usually takes a decent number of seconds to complete. And after a short pause, I get a final score of 8.166. So now the question is, is this good or not? Well, the real answer to that is that we just don't know. The only way we're going to know is if we now try to change our prompt in some way and hopefully get a better score.

**VI [06:42]:** Thế là xong. Chỉ cần vậy thôi là chúng ta đã thêm được phần chấm điểm bằng code (code grading). Việc cuối cùng là chạy thử toàn bộ. Để làm vậy, chúng ta kéo xuống một chút ở đây. Ngay bên dưới hàm run eval là chỗ chúng ta gọi run eval và tính điểm trung bình tổng thể. Giờ mình sẽ chạy lại đoạn này — lưu ý là thường sẽ mất kha khá giây để hoàn tất. Sau một lát chờ đợi, mình nhận được điểm cuối cùng là 8.166. Vậy câu hỏi đặt ra lúc này là: điểm số này đã tốt hay chưa? Câu trả lời thực tế là chúng ta chưa thể biết được. Cách duy nhất để biết là thử chỉnh sửa prompt theo một cách nào đó và hy vọng đạt được điểm số cao hơn.

> **EN [07:19]:** So let's try out an exercise in the next video where we will try to change our prompt a little bit and hopefully improve our score.

**VI [07:19]:** Hãy cùng làm một bài tập trong video tiếp theo, nơi chúng ta sẽ thử điều chỉnh nhẹ prompt và hy vọng cải thiện được điểm số.
