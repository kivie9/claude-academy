# 4.6 — Code based grading
**Tiêu đề (VI):** Chấm điểm dựa trên code
- **Khóa học:** Claude on Google Cloud · **Chương 4:** Prompt evaluation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289167
- **Bản tiếng Anh nguyên gốc:** [`06-code-based-grading.en.md`](./06-code-based-grading.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When evaluating AI models that generate code, you need more than just checking if the response makes sense. You also need to verify that the generated code actually has valid syntax and follows the correct format. This is where code-based grading comes in.

**VI:** Khi đánh giá các mô hình AI sinh code, bạn không thể chỉ kiểm tra xem phản hồi có hợp lý hay không. Bạn còn cần xác minh xem code được tạo ra có cú pháp hợp lệ và tuân thủ đúng định dạng hay không. Đây chính là lúc phương pháp chấm điểm dựa trên code (code-based grading) phát huy tác dụng.

## How Code Grading Works
## Cách thức hoạt động của chấm điểm bằng code

> **EN:**
> Code grading validates two key aspects of AI-generated responses:

**VI:** Chấm điểm bằng code xác thực hai khía cạnh quan trọng trong phản hồi do AI tạo ra:

> **EN:**
> - Format - The response should return only the requested code type (Python, JSON, or Regex) without explanations

**VI:** - Định dạng - Phản hồi chỉ được trả về đúng loại mã được yêu cầu (Python, JSON hoặc Regex) mà không kèm giải thích

> **EN:**
> - Valid Syntax - The generated code should actually parse correctly as the intended language

**VI:** - Cú pháp hợp lệ - Đoạn mã được tạo ra phải phân tích cú pháp (parse) chính xác theo ngôn ngữ dự kiến

> **EN:**
> - Task Following - The response should directly address what was asked and be accurate

**VI:** - Tuân thủ yêu cầu - Phản hồi phải giải quyết trực tiếp đúng yêu cầu được đặt ra và đảm bảo chính xác

> **EN:**
> The first two criteria are handled by the code grader, while task following is evaluated by the model grader. Together, they provide a comprehensive evaluation.

**VI:** Hai tiêu chí đầu tiên do bộ chấm điểm bằng code (code grader) đảm nhận, còn mức độ tuân thủ yêu cầu do bộ chấm điểm bằng mô hình (model grader) đánh giá. Kết hợp cả hai sẽ mang lại quy trình đánh giá toàn diện.

## Syntax Validation Functions
## Các hàm kiểm tra cú pháp

> **EN:**
> To check if generated code has valid syntax, you can create three helper functions that attempt to parse the output:

**VI:** Để kiểm tra xem code được sinh ra có cú pháp hợp lệ hay không, bạn có thể tạo ba hàm hỗ trợ thực hiện việc thử phân tích cú pháp đầu ra:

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
> Each function tries to parse the text as its respective format. If parsing succeeds, it returns a perfect score of 10. If it fails with an error, the syntax is invalid and returns 0.

**VI:** Mỗi hàm sẽ thử phân tích chuỗi văn bản theo định dạng tương ứng. Nếu phân tích thành công, hàm trả về điểm tối đa là 10. Nếu gặp lỗi, cú pháp được coi là không hợp lệ và hàm trả về 0.

## Dataset Format Requirements
## Yêu cầu về định dạng tập dữ liệu

> **EN:**
> For the code grader to know which validator to use, your test cases need to specify the expected output format:

**VI:** Để code grader biết cần dùng bộ kiểm tra nào, các test case của bạn phải chỉ rõ định dạng đầu ra mong đợi:

```
{
    "task": "Create a Python function to validate an AWS IAM username",
    "format": "python"
}
```

> **EN:**
> You can update your dataset generation prompt to automatically include this format field by adding it to the example output structure.

**VI:** Bạn có thể cập nhật prompt tạo tập dữ liệu để tự động bổ sung trường format này bằng cách thêm nó vào cấu trúc đầu ra mẫu.

## Improving Prompt Clarity
## Nâng cao độ rõ ràng cho prompt

> **EN:**
> To get better results from your AI model, make your prompt instructions more specific about the expected output format:

**VI:** Để nhận được kết quả tốt hơn từ mô hình AI, hãy viết chỉ dẫn trong prompt cụ thể hơn về định dạng đầu ra mong muốn:

```
* Respond only with Python, JSON, or a plain Regex
* Do not add any comments or commentary or explanation
```

> **EN:**
> You can also use a pre-filled assistant message with code blocks to encourage the model to return just the raw code:

**VI:** Bạn cũng có thể dùng pre-filled assistant message (tin nhắn trợ lý được điền sẵn) kèm khối code để hướng mô hình chỉ trả về phần code thuần túy:

```
add_assistant_message(messages, "```code")
```

> **EN:**
> This tells Claude to start generating code content without having to specify whether it's Python, JSON, or Regex upfront.

**VI:** Điều này báo cho Claude biết cần bắt đầu tạo nội dung mã nguồn mà không cần phải chỉ định trước đó là Python, JSON hay Regex.

## Combining Scores
## Kết hợp điểm số

> **EN:**
> The final step is merging the model grader score with the code grader score. A simple approach is to average them:

**VI:** Bước cuối cùng là gộp điểm từ bộ chấm điểm bằng mô hình (model grader) với điểm từ bộ chấm điểm bằng mã nguồn (code grader). Một cách tiếp cận đơn giản là tính trung bình cộng của hai điểm này:

```
model_grade = grade_by_model(test_case, output)
model_score = model_grade["score"]
syntax_score = grade_syntax(output, test_case)

score = (model_score + syntax_score) / 2
```

> **EN:**
> This gives equal weight to both content quality and technical correctness. You might adjust these weights based on what matters more for your specific use case.

**VI:** Cách này gán trọng số ngang nhau cho cả chất lượng nội dung lẫn độ chính xác về mặt kỹ thuật. Bạn có thể điều chỉnh các trọng số này tùy theo yếu tố nào quan trọng hơn cho trường hợp sử dụng cụ thể của mình.

## Testing Your Implementation
## Kiểm thử phần triển khai của bạn

> **EN:**
> Once you've implemented code grading, run your evaluation to get a baseline score. The score itself isn't inherently good or bad - what matters is whether you can improve it by refining your prompts. This gives you a quantitative way to measure prompt engineering progress rather than relying on subjective assessment.

**VI:** Sau khi đã triển khai phần chấm điểm bằng code, hãy chạy đánh giá để lấy điểm chuẩn ban đầu (baseline score). Bản thân con số này không mang nghĩa tốt hay xấu — điều quan trọng là bạn có thể cải thiện được nó bằng cách tinh chỉnh prompt hay không. Điều này cung cấp cho bạn một thước đo định lượng để theo dõi tiến độ tối ưu prompt (prompt engineering), thay vì chỉ dựa vào đánh giá chủ quan.

#### Downloads
#### Tải xuống

> **EN:**
> - [001_prompt_evals_fns.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289167) *(tải từ trang bài học)*

**VI:** - [001_prompt_evals_fns.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289167) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Next up, we need to implement our code grader. So our code grader is going to take in some output from the model and make sure that we get back just plain Python, JSON, or regular expression without any kind of explanation. In addition, we should also make sure that we have valid syntax for whatever type of code we actually got. You might be kind of curious, how are we going to validate the syntax of, say, Python at all? Well, we use a little trick for this. We're going to define three helper functions, one will be called Validate JSON, another Validate Python, and another Validate Reg X. Then inside of each of those, we're going to take whatever output we got from the model and try to either parse it as JSON, we'll try to parse it as a Python abstract syntax tree or AST, or we'll try to compile it as a regular expression. And for each of these, if we successfully parse or load or whatever else, we'll return a full score of 10.

**VI [00:00]:** Tiếp theo, chúng ta cần triển khai bộ chấm điểm bằng code (code grader). Code grader sẽ nhận đầu ra từ mô hình và đảm bảo kết quả trả về chỉ là Python thuần, JSON hoặc biểu thức chính quy (regex) mà không kèm bất kỳ lời giải thích nào. Ngoài ra, chúng ta cũng phải chắc chắn rằng phần code nhận được có cú pháp hợp lệ theo đúng loại tương ứng. Có thể bạn đang tò mò làm thế nào để kiểm tra cú pháp của, chẳng hạn như Python? Chúng ta sẽ dùng một mẹo nhỏ cho việc này. Chúng ta sẽ định nghĩa ba hàm hỗ trợ: một hàm tên là Validate JSON, một hàm là Validate Python và một hàm nữa là Validate Reg X. Bên trong mỗi hàm, chúng ta lấy đầu ra từ mô hình rồi thử phân tích nó dưới dạng JSON, phân tích thành cây cú pháp trừu tượng (AST) của Python, hoặc thử biên dịch thành một biểu thức chính quy. Với từng hàm, nếu quá trình phân tích hoặc nạp dữ liệu thành công, chúng ta sẽ trả về điểm tối đa là 10.

> **EN [00:54]:** Otherwise, if we get an error during this parsing operation, we'll assume that we completely failed the syntax check and return a zero. There is one other thing to be aware of here. In order to know which of these different validators or these kind of grading functions to run, we need our test case data set to include the expected format that we're going to get back for each output. So in other words, back here inside of our data set, On our first task, for me, at least, I was expecting to get back a Python function and then JSON and then a reg X. So we need to update our data set to include something like a format key that will say, hey, this output should probably be Python. This one should be JSON and this one a reg X. Now, of course, I could just edit this file manually, but instead, we will update our prompt that is generating our data set so that we can eventually generate really large data sets for testing purposes. Now, total to do all this stuff, couple of different steps we have to go through. So just to help you understand the code side of it and keep everything in line, I came up with this quick checklist of items that we're going to go through. So our first item, adding functions to validate JSON, Python,

**VI [00:54]:** Ngược lại, nếu gặp lỗi trong quá trình phân tích cú pháp, chúng ta sẽ coi như bài kiểm tra cú pháp thất bại hoàn toàn và trả về điểm 0. Có một điểm nữa bạn cần lưu ý ở đây. Để biết cần chạy bộ kiểm tra hay hàm chấm điểm nào, tập dữ liệu test case của chúng ta phải bao gồm định dạng đầu ra mong đợi cho từng kết quả. Nói cách khác, quay lại tập dữ liệu của chúng ta: ở tác vụ đầu tiên, ít nhất là với tôi, tôi kỳ vọng nhận lại một hàm Python, tiếp theo là JSON, rồi đến một regex. Vì vậy, chúng ta cần cập nhật tập dữ liệu để thêm một khóa kiểu như format để chỉ ra rằng: kết quả này phải là Python, kết quả này là JSON, còn kết quả kia là regex. Tất nhiên tôi có thể sửa thủ công file này, nhưng thay vào đó, chúng ta sẽ cập nhật prompt dùng để sinh tập dữ liệu để về sau có thể tạo ra những tập dữ liệu thật lớn phục vụ kiểm thử. Để làm hết những việc này, chúng ta cần đi qua vài bước. Để giúp bạn dễ nắm bắt phần code và theo sát mọi thứ, tôi đã chuẩn bị sẵn một danh sách kiểm tra nhanh gồm các mục chúng ta sẽ lần lượt thực hiện. Mục đầu tiên là thêm các hàm để kiểm tra JSON, Python,

> **EN [01:58]:** and regular expressions. For this, I'm going to flip back over to my notebook. I'm going to find the run test case cell. I'm going to add a new cell right above it. And then inside there, I'm going to add those three functions you just saw inside that diagram. Once again, to save a little bit of time, I'm going to paste them in here. You can always copy the completed code out of the finished version of this notebook. So at the top of the cell, I'm importing these two helper modules. I've then got the three different validator functions we just saw. And then at the bottom, I have kind of a general purpose function to figure out which these different validators to use. So I've got grade syntax right here. That's going to take a look at the test case. It's going to look at the format in particular. So we need to make sure our test cases have that format property that I just mentioned a moment ago. And then depending upon that, we're going to call the appropriate format function. Okay, that is step one. Now step two, we need to update our data set to make sure we include that format key. So for that, we'll scroll up a little bit and

**VI [01:58]:** và biểu thức chính quy. Để làm việc này, tôi sẽ quay lại notebook của mình, tìm ô chạy test case (run test case) và thêm một ô mới ngay phía trên nó. Sau đó, bên trong ô mới đó, tôi sẽ đưa vào ba hàm bạn vừa thấy trong sơ đồ. Một lần nữa, để tiết kiệm chút thời gian, tôi sẽ dán sẵn chúng vào đây. Bạn luôn có thể sao chép đoạn code hoàn chỉnh từ phiên bản đã làm xong của notebook này. Ở đầu ô, tôi import hai module hỗ trợ này. Tiếp theo là ba hàm kiểm tra khác nhau như vừa thấy. Và ở cuối ô, tôi có một hàm tổng quát để xác định xem nên dùng bộ kiểm tra nào. Đây là hàm grade syntax. Nó sẽ xem xét test case, cụ thể là nhìn vào thuộc tính format. Vì thế chúng ta cần đảm bảo các test case đều có thuộc tính format mà tôi vừa nhắc lúc nãy. Rồi tùy vào giá trị đó, hàm sẽ gọi đúng hàm kiểm tra định dạng tương ứng. Được rồi, đó là bước một. Giờ sang bước hai, chúng ta cần cập nhật tập dữ liệu để chắc chắn có chứa khóa format đó. Để làm vậy, chúng ta cuộn lên một chút và

> **EN [03:00]:** find our data set. Here it is right here. So generate data set and I'm going to add onto the example output. On task, I'm gonna add a comma at the very end and I'll add in a format key And inside of here, we'll say simply JSON or Python or RegX. That's really all we have to do. So now if I rerun that cell and rerun the cell underneath it that actually generates the data set, there we go. Now we'll go back over to my data set file. And I'll see, yes, I did, in fact, get the format inside there.

**VI [03:00]:** tìm tập dữ liệu của mình. Nó ở ngay đây rồi. Trong phần generate dataset, tôi sẽ bổ sung vào cấu trúc đầu ra mẫu. Ở mục task, tôi thêm dấu phẩy ở cuối cùng rồi thêm khóa format, và bên trong giá trị của nó, chúng ta chỉ cần ghi đơn giản là JSON, Python hoặc RegX. Thực ra chỉ cần làm vậy thôi. Bây giờ nếu tôi chạy lại ô đó rồi chạy lại ô bên dưới thực sự tạo ra tập dữ liệu, xong rồi đây. Giờ chúng ta mở lại file tập dữ liệu của tôi. Và tôi thấy, đúng là trường format đã xuất hiện bên trong rồi.

> **EN [03:40]:** And it looks like it matches up with the task perfectly. So the first task is create a JSON configuration, got JSON, write Python, got Python, and then write a regular expression, and I got regx. OK, on to step number three. Now this, we're going to update our draft prompt template, just to make sure that it's really clear that we only want JSON Python or regular expression. Because right now, our draft prompt just kind of says, yeah, try to solve the task. So inevitably, we're going to get back some non JSON or non Python content and we'll always be failing the actual validation check. So we're just going to give our prompt a little help here, give it some work that we know that it needs. So for step three, will go back down to our run prompt, which is where our draft prompt is. And I'm going to update the prompt just a little bit. I'm going to add in some notes, and I'll ask it to respond only with Python, JSON, or a plain regX. And do not add any comments,

**VI [03:40]:** Và nó khớp hoàn toàn với từng tác vụ. Tác vụ đầu tiên là tạo cấu hình JSON thì nhận được JSON, viết Python thì nhận được Python, rồi viết biểu thức chính quy thì nhận được regx. Được rồi, sang bước số ba. Ở bước này, chúng ta sẽ cập nhật mẫu prompt nháp (draft prompt) để đảm bảo chỉ dẫn thật rõ ràng rằng chúng ta chỉ muốn nhận về JSON, Python hoặc biểu thức chính quy. Bởi hiện tại, prompt nháp của chúng ta mới chỉ nói đại khái là hãy thử giải quyết tác vụ. Thế nên chắc chắn mô hình sẽ trả về những nội dung không phải JSON hay Python thuần và luôn trượt bước kiểm tra hợp lệ. Vì vậy, chúng ta sẽ tinh chỉnh prompt thêm một chút để đáp ứng đúng yêu cầu cần thiết. Với bước ba, chúng ta quay xuống phần run prompt, nơi đặt draft prompt. Tôi sẽ chỉnh sửa prompt một chút: thêm vào vài lưu ý, yêu cầu mô hình chỉ phản hồi bằng Python, JSON hoặc một regX thuần túy. Và không thêm bất kỳ chú thích,

> **EN [04:47]:** or commentary, or explanation. Next up, I'm going to make sure that we get back just that raw content that we really care about. And once again, to do so, we'll use a prefilled assistant message along with a stop sequence. So I'll add in a assistant message right here. In my assistant message, in this case, I can put in three backticks, and then usually, as we saw previously, we might put in something like JSON or Bash or Python right here. But in this particular case, we don't really know ahead of time the exact format that we expect to get back.

**VI [04:47]:** lời bình luận hay giải thích nào. Tiếp theo, tôi sẽ đảm bảo chúng ta chỉ nhận về đúng phần nội dung thô mà mình thực sự quan tâm. Một lần nữa, để làm được điều đó, chúng ta sẽ dùng pre-filled assistant message kết hợp với stop sequence. Vậy nên tôi sẽ thêm một assistant message ngay tại đây. Trong trường hợp này, ở assistant message tôi có thể đặt vào ba dấu backtick, và thông thường như bạn đã thấy trước đây, ta có thể viết thêm chữ JSON, Bash hoặc Python ngay sau đó. Nhưng ở trường hợp cụ thể này, chúng ta không thực sự biết trước định dạng chính xác mà mình kỳ vọng sẽ nhận được.

> **EN [05:26]:** We don't know if we're going to get back Python or JSON or RegX. So one little cheat code here, one little work around, we could just put in code and that kind of pre-fills the assistant message and tells Claude, hey, you're going to put some code inside of here without us having to specifically say this is going to be Python or JSON or reg X. I'm then going to add on the closing stop sequence with backticks like so. Lastly, we need to actually merge the scores from our model grader and the code grader together. So for that back over here, I'm going to scroll down once again, and we will find our run test case function. So this is where we are running our model grader right underneath it. I'm going to put together the syntax grader per code grader, whichever you want to call it. So I'll say my syntax score is grade syntax.

**VI [05:26]:** Chúng ta chưa biết kết quả trả về sẽ là Python, JSON hay Regex. Vì vậy, có một mẹo nhỏ, một cách xử lý khéo ở đây là chúng ta chỉ cần điền `code` vào; cách này sẽ pre-fill tin nhắn của assistant và báo cho Claude biết rằng bạn sẽ đặt một đoạn code vào bên trong đây mà không cần phải chỉ định cụ thể đó là Python, JSON hay Regex. Sau đó, tôi sẽ thêm stop sequence đóng bằng các dấu backtick như thế này. Cuối cùng, chúng ta cần gộp điểm từ model grader và code grader lại với nhau. Để làm vậy, quay lại đây, tôi sẽ cuộn xuống một lần nữa để tìm hàm run test case. Đây là nơi chúng ta chạy model grader, và ngay bên dưới nó, tôi sẽ thiết lập syntax grader hay code grader — bạn muốn gọi thế nào cũng được. Vậy nên tôi sẽ gán syntax score bằng kết quả của grade syntax.

> **EN [06:18]:** We need to pass in the output. and our test case. And then finally, we're going to merge the syntax score together with the model score. I'm going to first rename score right here to model score, just to be clear. And I'm going to take the average of these two scores. So I'll say score is going to be model score plus syntax score divided by two. And that should be it. So that's all it took to add in a little bit of code grading. So last thing to do is test this all out. To do so, we'll go down just a little bit here. So right underneath the runeval function is where we actually call runeval and calculate our overall average score. So I'm going to rerun this and remember it usually takes a decent number of seconds to complete. And after a short pause, I get a final score of 8.166. So now the question is, is this good or not? Well, the real answer to that is that we just don't know. The only way we're going to know is if we now try to change our prompt in somebody and hopefully get a better score. So let's try out an exercise in the next video where we will

**VI [06:18]:** Chúng ta cần truyền vào output và test case của mình. Và cuối cùng, chúng ta sẽ gộp syntax score với model score lại. Trước tiên, tôi sẽ đổi tên score ở ngay đây thành model score cho rõ ràng. Sau đó, tôi sẽ lấy trung bình cộng của hai điểm số này. Vậy nên tôi sẽ viết score bằng model score cộng syntax score chia cho hai. Thế là xong. Chỉ cần bấy nhiêu thôi là chúng ta đã thêm được một phần code grading rồi. Việc cuối cùng cần làm là kiểm tra thử toàn bộ quy trình này. Để làm vậy, chúng ta sẽ kéo xuống dưới một chút. Ngay bên dưới hàm runeval là nơi chúng ta thực sự gọi runeval và tính điểm trung bình tổng thể. Bây giờ tôi sẽ chạy lại đoạn này, và lưu ý là quá trình này thường mất vài chục giây để hoàn tất. Sau một lúc chờ đợi ngắn, tôi nhận được điểm cuối cùng là 8.166. Vậy câu hỏi đặt ra là: mức điểm này tốt hay chưa? Thực sự mà nói thì chúng ta vẫn chưa biết được. Cách duy nhất để biết là bây giờ thử thay đổi prompt theo một cách nào đó và hy vọng sẽ đạt được điểm số cao hơn. Vậy hãy cùng làm một bài tập trong video tiếp theo, nơi chúng ta sẽ

> **EN [07:22]:** try to change our prompt a little bit and hopefully improve our score.

**VI [07:22]:** thử chỉnh sửa prompt một chút và hy vọng sẽ cải thiện được điểm số của mình.
