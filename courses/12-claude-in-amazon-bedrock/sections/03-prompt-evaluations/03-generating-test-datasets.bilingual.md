# 3.3 — Generating test datasets
**Tiêu đề (VI):** Tạo tập dữ liệu kiểm thử
- **Khóa học:** Claude with Amazon Bedrock · **Chương 3:** Prompt evaluations
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276733
- **Bản tiếng Anh nguyên gốc:** [`03-generating-test-datasets.en.md`](./03-generating-test-datasets.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> 06:37

**VI:** 06:37

> **EN:**
> Building a custom prompt evaluation workflow starts with creating a clear goal and generating test data. In this case, we're building a prompt that helps users write AWS-specific code - either Python functions, JSON configurations, or regular expressions - with no extra explanations or formatting.

**VI:** Việc xây dựng một quy trình đánh giá prompt tùy chỉnh bắt đầu bằng việc xác định mục tiêu rõ ràng và tạo dữ liệu kiểm thử. Trong trường hợp này, chúng ta sẽ xây dựng một prompt giúp người dùng viết mã chuyên biệt cho AWS — có thể là hàm Python, cấu hình JSON hoặc biểu thức chính quy (regular expression) — mà không kèm theo phần giải thích hay định dạng thừa.

## Setting Up the Goal
## Thiết lập mục tiêu

> **EN:**
> The prompt should take a user's task description and return one of three output types:

**VI:** Prompt cần tiếp nhận mô tả tác vụ từ người dùng và trả về một trong ba dạng đầu ra sau:

> **EN:**
> - Python code

**VI:** - Mã Python

> **EN:**
> - JSON configuration

**VI:** - Cấu hình JSON

> **EN:**
> - Regular expressions

**VI:** - Biểu thức chính quy (Regular expression)

> **EN:**
> The key requirement is that responses should contain only the requested code without headers, footers, or explanations.

**VI:** Yêu cầu cốt lõi là phản hồi chỉ được chứa phần mã được yêu cầu, không có tiêu đề, chân trang hay giải thích đi kèm.

> **EN:**
> Starting with a simple first version keeps things manageable. The initial prompt template is straightforward: "Please provide a solution to the following task: {task}"

**VI:** Bắt đầu từ một phiên bản đầu tiên đơn giản giúp mọi thứ dễ quản lý hơn. Mẫu prompt ban đầu rất trực diện: "Please provide a solution to the following task: {task}"

## Creating Evaluation Datasets
## Tạo bộ dữ liệu đánh giá

> **EN:**
> An evaluation dataset contains input examples that you'll feed into your prompt. Each test case gets combined with your prompt and sent to Claude, letting you see how well the prompt performs across different scenarios.

**VI:** Một bộ dữ liệu đánh giá (evaluation dataset) chứa các ví dụ đầu vào để bạn đưa vào prompt của mình. Mỗi test case được kết hợp với prompt và gửi tới Claude, giúp bạn quan sát mức độ hiệu quả của prompt qua nhiều kịch bản khác nhau.

> **EN:**
> You can create datasets in two ways:

**VI:** Bạn có thể tạo bộ dữ liệu theo hai cách:

> **EN:**
> - Manually write test cases by hand

**VI:** - Tự viết thủ công từng test case

> **EN:**
> - Generate them automatically using Claude

**VI:** - Tạo tự động bằng Claude

> **EN:**
> For automatic generation, using a faster model like Haiku makes sense since you're generating multiple test cases.

**VI:** Khi tạo tự động, việc dùng một model nhanh hơn như Haiku rất hợp lý vì bạn cần sinh ra nhiều test case.

## Generating Test Data with Code
## Tạo dữ liệu kiểm thử bằng mã nguồn

> **EN:**
> The dataset generation function uses Claude to create realistic test scenarios. Here's the basic structure:

**VI:** Hàm tạo bộ dữ liệu sử dụng Claude để sinh các kịch bản kiểm thử sát thực tế. Dưới đây là cấu trúc cơ bản:

```
def generate_dataset():
prompt = """
Generate 3 AWS-related tasks that require Python, JSON, or Regex solutions.

Focus on tasks that can be solved by writing a single Python function,
a single JSON object, or tasks that do not require writing much code.

Example output:
[
": "Description of task"
},
...additional
]

Please generate 3 objects.
"""

messages = []
add_user_message(messages, prompt)
add_assistant_message(messages, "```json")
text = chat(messages, stop_sequences=["```"])
return json.loads(text)
```

> **EN:**
> This approach uses the pre-filled assistant message technique with stop sequences to extract clean JSON responses. The assistant message starts with "```json" and stops at the closing "```", ensuring you get properly formatted data.

**VI:** Cách tiếp cận này sử dụng kỹ thuật điền sẵn tin nhắn assistant (pre-filled assistant message) kết hợp với chuỗi dừng (stop sequence) để trích xuất phản hồi JSON sạch. Tin nhắn assistant bắt đầu bằng "```json" và dừng ở dấu đóng "```", đảm bảo bạn nhận được dữ liệu đúng định dạng.

## Saving Your Dataset
## Lưu bộ dữ liệu

> **EN:**
> Once generated, save the dataset to avoid regenerating it constantly:

**VI:** Sau khi tạo xong, hãy lưu bộ dữ liệu lại để tránh phải tạo lại liên tục:

```
dataset = generate_dataset()
with open("dataset.json", "w") as f:
json.dump(dataset, f, indent=2)
```

> **EN:**
> The generated dataset creates realistic AWS tasks like extracting account IDs from ARNs, writing JSON schemas for EC2 configurations, and creating regex patterns for S3 bucket names. While three test cases work for initial development, production evaluation would need significantly more examples with greater variety.

**VI:** Bộ dữ liệu được sinh ra tạo nên các tác vụ AWS thực tế như trích xuất account ID từ ARN, viết JSON schema cho cấu hình EC2 và tạo mẫu regex cho tên S3 bucket. Dù ba test case là đủ cho giai đoạn phát triển ban đầu, việc đánh giá ở môi trường production sẽ cần số lượng ví dụ lớn hơn đáng kể với độ đa dạng cao hơn.

> **EN:**
> This foundation gives you a repeatable process for creating evaluation datasets that match your specific use case, setting up the next steps of running evaluations and measuring prompt performance.

**VI:** Nền tảng này mang lại cho bạn một quy trình có thể lặp lại để tạo các bộ dữ liệu đánh giá phù hợp với từng use case cụ thể, làm tiền đề cho các bước tiếp theo là chạy đánh giá và đo lường hiệu năng của prompt.

> **EN:**
> ``

**VI:** ``

#### Downloads
#### Tải xuống

> **EN:**
> - [dataset.json](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276733) *(tải từ trang bài học)*

**VI:** - [dataset.json](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276733) *(tải từ trang bài học)*

> **EN:**
> - [001_Prompt_Evals.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276733) *(tải từ trang bài học)*

**VI:** - [001_Prompt_Evals.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276733) *(tải từ trang bài học)*

> **EN:**
> - [001_Prompt_Evals_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276733) *(tải từ trang bài học)*

**VI:** - [001_Prompt_Evals_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276733) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Let's get started on building our own custom prompt evaluation workflow. We're going to be writing out a prompt and then writing out some code to evaluate how well it performs. So let's first focus on making a prompt. The goal of our prompt is to help users in writing out some code specific for AWS use cases. So we're going to allow user to enter in some kind of task that they need help with. And then we're going to respond with one of three types of output. We're either going to output Python, JSON configuration, or a raw just plain regular expression. Those are our three possible outputs. So we need to make sure that whenever a user asks for us to complete some kind of task, we give them some output in one of these three particular outputs without any other kind of explanation or header or footer or anything like that.

**VI [00:00]:** Hãy bắt đầu xây dựng quy trình đánh giá prompt tùy chỉnh của riêng chúng ta. Chúng ta sẽ viết một prompt, sau đó viết mã để đánh giá mức độ hiệu quả của prompt đó. Trước tiên, hãy tập trung vào việc tạo prompt. Mục tiêu của prompt này là hỗ trợ người dùng viết mã chuyên biệt cho các tình huống sử dụng AWS. Chúng ta sẽ cho phép người dùng nhập vào một tác vụ mà họ cần hỗ trợ, rồi phản hồi bằng một trong ba dạng đầu ra: mã Python, cấu hình JSON hoặc một biểu thức chính quy thuần túy. Đó là ba kết quả đầu ra khả dĩ. Vì vậy, chúng ta cần đảm bảo rằng mỗi khi người dùng yêu cầu hoàn thành một tác vụ nào đó, hệ thống chỉ trả về đúng một trong ba dạng đầu ra này mà không kèm theo bất kỳ giải thích, tiêu đề, chân trang hay nội dung thừa nào khác.

> **EN [00:48]:** So that's the overall goal. Now, the first step of our goal is, of course, to write out a draft prompt. Now, I've kind of already done that for us on the right hand side here. I've got V one of our prompt, where it just says, please provide a solution to the following task, and we'll put the user's task in there. Step two is to assemble a data set. Remember that a data set is going to contain some number of inputs that we're going to feed into our prompt. And then we're going to run our prompt for every combination of prompt and input. For our particular case, we're going to have an array of JSON objects , where every object has a task property. These tasks are going to describe something that we want to be done by Claude.

**VI [00:48]:** Đó là mục tiêu tổng thể. Bước đầu tiên tất nhiên là viết bản nháp cho prompt. Tôi đã chuẩn bị sẵn phần này ở bên phải đây: chúng ta có phiên bản V1 của prompt với nội dung đơn giản là "please provide a solution to the following task", và chúng ta sẽ chèn tác vụ của người dùng vào đó. Bước hai là xây dựng bộ dữ liệu. Hãy nhớ rằng bộ dữ liệu sẽ chứa một số lượng đầu vào nhất định để đưa vào prompt, sau đó chúng ta sẽ chạy prompt cho từng cặp kết hợp giữa prompt và đầu vào. Trong trường hợp cụ thể này, chúng ta sẽ có một mảng các đối tượng JSON, trong đó mỗi đối tượng đều có thuộc tính task. Những tác vụ này sẽ mô tả công việc mà chúng ta muốn Claude thực hiện.

> **EN [01:26]:** So we're going to take each of these tasks, put them into our prompt, and then feed the result into Claude. Remember that when we make a data set, we can either assemble it by hand, or we can generate it automatically with Claude. Now, as a side note, if you're using Claude for something like this, this would be a really good opportunity to use a faster model like Haiku. iku. And that's what we're going to be doing here. Let's go back over to Jupiter. We're going to open up our notebook, and we're going to write out a little bit of code that's going to generate a sample data set, like the one you see on the left hand side, using Haiku. Okay, so back over here, I'm inside of a new notebook, and once again, very similar setup to all the others we have worked on.

**VI [01:26]:** Chúng ta sẽ lấy từng tác vụ này, đưa vào prompt rồi gửi kết quả cho Claude xử lý. Hãy nhớ rằng khi tạo bộ dữ liệu, bạn có thể tự soạn thủ công hoặc tạo tự động bằng Claude. Ngoài ra, nếu dùng Claude cho việc này thì đây là dịp rất phù hợp để chọn một model nhanh hơn như Haiku — và đó chính xác là điều chúng ta sẽ làm. Hãy quay lại Jupyter, mở notebook ra và viết một đoạn mã ngắn để tạo bộ dữ liệu mẫu giống như bạn thấy ở bên trái bằng Haiku. Được rồi, ở đây tôi đang ở trong một notebook mới với phần thiết lập rất giống các bài trước.

> **EN [02:04]:** I'm creating a client. I have updated my model ID to use a inference profile that's referring to a Haiku series model, just so I get that additional speed. I've then got those three helper functions put together. I'm going to scroll down and make a new cell. And inside of here, I'm going to make a helper function called generate data set. And then inside, I'm going to write out a rather lengthy prompt that's going to ask Claude to generate this kind of evaluation test set for us. Just to save some time, I'm going to copy paste the completed prompt in here, rather than asking you to sit around and watch me type it out.

**VI [02:04]:** Tôi đang khởi tạo một client và đã cập nhật model ID để trỏ tới một inference profile thuộc dòng model Haiku nhằm có được tốc độ cao hơn. Sau đó, tôi đã ghép sẵn ba hàm trợ giúp kia. Tôi sẽ cuộn xuống và tạo một cell mới. Bên trong cell này, tôi sẽ tạo một hàm trợ giúp tên là generate data set, rồi viết một prompt khá dài để yêu cầu Claude sinh ra bộ dữ liệu kiểm thử đánh giá như vậy cho chúng ta. Để tiết kiệm thời gian, tôi sẽ sao chép và dán thẳng prompt hoàn chỉnh vào đây thay vì để bạn ngồi đợi tôi gõ từng chữ.

> **EN [02:43]:** Remember, if you want to just copy paste a prompt, you can always open up the completed version of this notebook and copy paste the prompt yourself as well. So I'm going to paste this thing in. So here's my prompt. You'll notice that I am asking it to generate some tasks related to AWS. And I'm giving it some example output here. And notice that the example output I'm asking for specifically an array of objects, each of which has a task. And then at the bottom, I'm also clarifying asking it to generate just three separate objects. So essentially three different tasks here. Remember that in a real world scenario, we would want to have way more than just three different test cases. But right now, this is enough.

**VI [02:43]:** Hãy nhớ rằng nếu bạn cũng chỉ muốn sao chép và dán prompt, bạn luôn có thể mở phiên bản hoàn chỉnh của notebook này để tự sao chép. Bây giờ tôi sẽ dán đoạn prompt này vào. Đây là prompt của tôi: bạn sẽ thấy tôi đang yêu cầu Claude tạo một số tác vụ liên quan đến AWS và cung cấp sẵn ví dụ đầu ra ở đây. Lưu ý rằng trong ví dụ đầu ra, tôi yêu cầu cụ thể một mảng các đối tượng, mỗi đối tượng có thuộc tính task. Ở phía dưới, tôi cũng nêu rõ yêu cầu chỉ tạo đúng ba đối tượng riêng biệt — tức là ba tác vụ khác nhau. Hãy nhớ rằng trong tình huống thực tế, chúng ta sẽ cần nhiều hơn ba test case rất nhiều, nhưng hiện tại chừng này là đủ.

> **EN [03:20]:** Do note that we are going to eventually come back and change the structure of this object. So for right now, it's going to be just a very plain, flat, simple object, but we will come back later and change it up a little bit. And the only reason I mentioned that is that if you go and look at the completed code, you might notice that this prompt looks a little bit different. All right. So now that we have this prompt put together at the bottom of the function, I'm going to make sure I indent because we are still inside of a function here. I'm then going to send this prompt off to Claude and ask it to generate some different tasks for us. So we'll add a user message. And then when we get our response back, we are expecting to receive some JSON.

**VI [03:20]:** Lưu ý rằng sau này chúng ta sẽ quay lại và thay đổi cấu trúc của đối tượng này. Hiện tại nó chỉ là một đối tượng phẳng, đơn giản, nhưng chúng ta sẽ điều chỉnh lại một chút ở phần sau. Lý do tôi nhắc trước điều này là nếu bạn mở xem mã nguồn hoàn chỉnh, bạn có thể thấy prompt ở đó hơi khác một chút. Được rồi, bây giờ khi đã ghép xong prompt ở phần dưới của hàm, tôi sẽ đảm bảo thụt lề đúng vì chúng ta vẫn đang ở bên trong hàm. Tiếp theo, tôi sẽ gửi prompt này tới Claude để yêu cầu sinh ra các tác vụ khác nhau. Chúng ta sẽ thêm một user message, và khi nhận phản hồi về, thứ chúng ta kỳ vọng nhận được sẽ là dữ liệu JSON.

> **EN [04:01]:** And to extract that JSON, we can use the same technique we covered in the last module, which is to use a combination of a pre-filled assistant module, or some assistant message, and a stop sequence. So we'll do a add assistant message. And I want to pre-fill message with Backtix 123 JSON. I'm going to call chat with messages. And I want to provide that stop sequence of three backticks as well. And now when we get this response back right here of text, this is really supposed to be some JSON.

**VI [04:01]:** Để trích xuất phần JSON đó, chúng ta có thể dùng chính kỹ thuật đã học ở học phần trước: kết hợp điền sẵn tin nhắn assistant (pre-filled assistant message) với một stop sequence. Vì vậy, chúng ta sẽ gọi add assistant message và điền sẵn nội dung mở đầu là ba dấu backtick kèm chữ json. Sau đó, tôi sẽ gọi chat với danh sách messages và truyền vào stop sequence gồm ba dấu backtick. Khi nhận về chuỗi văn bản phản hồi ở đây, nội dung đó về bản chất phải là một đoạn JSON.

> **EN [04:41]:** So I'm going to immediately try to parse that JSON using the JSON module and then return it from this function. So I will do a return JSON dot loads with text. I'm going to make sure that I imported that JSON module up here at the top. I did already. You might need to add in that import statement and rerun that cell. All right, then let's test this out really quickly. So back down here, I'm going to run that cell. And in the next down, I will call generate data set. And we'll see how we are doing.

**VI [04:41]:** Vì vậy, tôi sẽ thử phân tích cú pháp (parse) đoạn JSON đó ngay bằng module json rồi trả về từ hàm này, tức là gọi return json.loads với biến text. Tôi kiểm tra lại xem đã import module json ở phía trên cùng chưa — tôi đã import sẵn rồi, còn bạn có thể cần thêm câu lệnh import đó và chạy lại cell. Được rồi, hãy kiểm tra nhanh xem sao. Xuống dưới đây, tôi sẽ chạy cell này, rồi ở cell tiếp theo tôi sẽ gọi generate data set để xem kết quả thế nào.

> **EN [05:17]:** Because I'm using Haiku and I'm only generating three records, this should generate pretty quickly. And there we go. So it looks like these tasks are actually pretty reasonable. Once again, just reminding you that we would definitely want to have more than three here. And we would also want to have a lot more variety and kind of the structure of these requests. But again, for right now, this is definitely appropriate. I have a sample task to generate a Python function to write out a JSON schema and one regular expression as well. So this is overall looking pretty solid. The next thing I'm going to do is save this data set into a JSON file , just so I don't have to constantly regenerate the data set. So I'm going to say data set, it's going to be the result of that generation.

**VI [05:17]:** Vì mình đang dùng Haiku và chỉ tạo ba bản ghi nên quá trình này sẽ chạy khá nhanh. Xong rồi đây. Có vẻ các tác vụ này thực sự khá hợp lý. Một lần nữa, xin nhắc bạn rằng chắc chắn chúng ta sẽ muốn có nhiều hơn ba bản ghi ở đây, và cũng muốn đa dạng hơn nhiều về cấu trúc của các yêu cầu này. Nhưng ở thời điểm hiện tại thì mức này hoàn toàn phù hợp. Mình có một tác vụ mẫu để tạo hàm Python, một tác vụ viết JSON schema và một tác vụ viết biểu thức chính quy (regular expression) nữa. Nhìn chung kết quả trông khá ổn. Việc tiếp theo mình sẽ làm là lưu tập dữ liệu này vào một file JSON để không phải liên tục tạo lại tập dữ liệu mỗi lần chạy. Vì vậy, mình sẽ gán biến dataset bằng kết quả của quá trình tạo đó.

> **EN [06:01]:** I'm then going to open up a file called data set dot JSON in right mode. And I'll do a JSON dot dump data set. And I'll format it really nicely just in case we ever want to open up that file and see what it looks like. So I'll write that file. It's going to take a moment just because I'm regenerating the data set again through Haiku. And that should be it. So now if I open up that data set dot JSON, here is my data. Okay, this is a good start. We've got our eval data set put together.

**VI [06:01]:** Tiếp theo, mình sẽ mở một file tên là dataset.json ở chế độ ghi. Sau đó mình sẽ gọi json.dump với dataset và định dạng cho thật gọn đẹp phòng trường hợp sau này chúng ta muốn mở file đó ra xem thử. Rồi, mình sẽ ghi file đó. Bước này sẽ mất một chút thời gian vì mình đang tạo lại tập dữ liệu một lần nữa qua Haiku. Vậy là xong rồi đấy. Bây giờ nếu mình mở file dataset.json ra, đây chính là dữ liệu của chúng ta. Được rồi, đây là một khởi đầu tốt. Chúng ta đã hoàn thiện xong tập dữ liệu eval của mình.
