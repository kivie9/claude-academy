# 4.3 — Generating test datasets
**Tiêu đề (VI):** Tạo tập dữ liệu kiểm thử
- **Khóa học:** Claude on Google Cloud · **Chương 4:** Prompt evaluation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289163
- **Bản tiếng Anh nguyên gốc:** [`03-generating-test-datasets.en.md`](./03-generating-test-datasets.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Building a custom prompt evaluation workflow starts with creating a solid prompt and then generating test data to see how well it performs. Let's walk through setting up an evaluation system for a prompt that helps users write AWS-specific code.

**VI:** Việc xây dựng một quy trình đánh giá (eval) prompt tùy chỉnh bắt đầu từ việc tạo một prompt vững chắc, sau đó tạo dữ liệu kiểm thử để xem nó hoạt động tốt đến đâu. Hãy cùng đi qua các bước thiết lập hệ thống đánh giá cho một prompt giúp người dùng viết mã chuyên biệt cho AWS.

## Setting Up the Goal
## Thiết lập mục tiêu

> **EN:**
> Our prompt needs to assist users in writing three specific types of output for AWS use cases:

**VI:** Prompt của chúng ta cần hỗ trợ người dùng viết ba loại đầu ra cụ thể cho các trường hợp sử dụng AWS:

> **EN:**
> - Python code

**VI:** - Mã Python

> **EN:**
> - JSON configuration files

**VI:** - Tệp cấu hình JSON

> **EN:**
> - Regular expressions

**VI:** - Biểu thức chính quy (Regular expression)

> **EN:**
> The key requirement is that when a user requests help with a task, we return clean output in one of these formats without any extra explanations, headers, or footers.

**VI:** Yêu cầu cốt lõi là khi người dùng yêu cầu hỗ trợ một tác vụ, chúng ta phải trả về đầu ra sạch theo đúng một trong các định dạng này mà không kèm theo bất kỳ giải thích, tiêu đề (header) hay phần chân (footer) nào.

> **EN:**
> Here's our initial prompt template:

**VI:** Dưới đây là prompt template ban đầu của chúng ta:

```
prompt = f"""
Please provide a solution to the following task:
{task}
"""
```

## Creating an Evaluation Dataset
## Tạo tập dữ liệu đánh giá

> **EN:**
> An evaluation dataset contains inputs that we'll feed into our prompt to test its performance. For our case, we need an array of JSON objects where each object has a "task" property describing what we want Claude to accomplish.

**VI:** Một bộ dữ liệu đánh giá (evaluation dataset) chứa các đầu vào mà chúng ta sẽ đưa vào prompt để kiểm tra hiệu năng của nó. Trong trường hợp này, chúng ta cần một mảng các đối tượng JSON, trong đó mỗi đối tượng có thuộc tính "task" mô tả điều chúng ta muốn Claude thực hiện.

> **EN:**
> You can create datasets in two ways:

**VI:** Bạn có thể tạo bộ dữ liệu theo hai cách:

> **EN:**
> - Assemble them manually

**VI:** - Tự tổng hợp thủ công

> **EN:**
> - Generate them automatically using Claude

**VI:** - Tạo tự động bằng Claude

> **EN:**
> For automatic generation, using a faster model like Haiku makes sense since we're generating test data rather than production output.

**VI:** Đối với việc tạo tự động, sử dụng một model nhanh hơn như Haiku là hợp lý vì chúng ta đang tạo dữ liệu kiểm thử chứ không phải đầu ra cho môi trường production.

## Generating Test Data with Code
## Tạo dữ liệu kiểm thử bằng mã nguồn

> **EN:**
> Let's build a function that asks Claude to generate test cases for us. The function will create a comprehensive prompt that requests specific types of AWS-related tasks.

**VI:** Hãy xây dựng một hàm yêu cầu Claude tạo các test case cho chúng ta. Hàm này sẽ tạo một prompt chi tiết yêu cầu các loại tác vụ cụ thể liên quan đến AWS.

> **EN:**
> Here's the core function structure:

**VI:** Dưới đây là cấu trúc hàm cốt lõi:

```
def generate_dataset():
    prompt = """
    Generate an evaluation dataset for a prompt evaluation. The dataset will be used to evaluate prompts
    that generate Python, JSON, or Regex specifically for AWS-related tasks. Generate an array of objects,
    each representing task that requires Python, JSON, or a Regex to complete.

    Example output:
    ```json

> **EN:**
> [
>         {
>             "task": "Description of task",
>         },
>         ...additional
>     ]

**VI:** [
        {
            "task": "Mô tả tác vụ",
        },
        ...các mục bổ sung
    ]

    ```

    * Focus on tasks that can be solved by writing a single Python function, a single JSON object, or a single regex
    * Focus on tasks that do not require writing much code

    Please generate 3 objects.
    """
```

## Implementing the Generation Logic
## Triển khai logic tạo dữ liệu

> **EN:**
> To get clean JSON output from Claude, we'll use the pre-filling technique with stop sequences:

**VI:** Để nhận được đầu ra JSON sạch từ Claude, chúng ta sẽ sử dụng kỹ thuật pre-filling (điền trước phần mở đầu phản hồi) kết hợp với các stop sequence:

```
messages = []
add_user_message(messages, prompt)
add_assistant_message(messages, "```json")
text = chat(messages, stop_sequences=["```"])
return json.loads(text)
```

> **EN:**
> This approach ensures Claude starts its response with properly formatted JSON and stops at the closing markdown fence.

**VI:** Cách tiếp cận này đảm bảo Claude bắt đầu phản hồi với JSON được định dạng đúng chuẩn và dừng lại ở dấu đóng khối mã Markdown.

## Testing and Saving the Dataset
## Kiểm thử và lưu bộ dữ liệu

> **EN:**
> After running the generation function, you should get back realistic test cases like:

**VI:** Sau khi chạy hàm tạo dữ liệu, bạn sẽ nhận được các test case thực tế như sau:

> **EN:**
> - Create a Python function to extract the AWS region from an ARN

**VI:** - Tạo một hàm Python để trích xuất AWS region từ một ARN

> **EN:**
> - Write a JSON configuration for an AWS Lambda function

**VI:** - Viết cấu hình JSON cho một hàm AWS Lambda

> **EN:**
> - Develop a regular expression to validate an AWS S3 bucket name

**VI:** - Xây dựng một biểu thức chính quy (regular expression) để kiểm tra tính hợp lệ của tên AWS S3 bucket

> **EN:**
> Save your generated dataset to a file for easy reuse:

**VI:** Lưu bộ dữ liệu vừa tạo vào file để dễ dàng tái sử dụng:

```
dataset = generate_dataset()

with open('dataset.json', 'w') as f:
    json.dump(dataset, f, indent=2)
```

> **EN:**
> This creates a `dataset.json` file in your notebook directory containing all your test cases, ready to use for prompt evaluation in the next steps of your workflow.

**VI:** Thao tác này tạo ra file `dataset.json` trong thư mục notebook của bạn, chứa toàn bộ các test case và sẵn sàng cho việc đánh giá prompt ở các bước tiếp theo trong quy trình làm việc.

#### Downloads
#### Tải xuống

> **EN:**
> - [001_prompt_evals.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289163) *(tải từ trang bài học)*

**VI:** - [001_prompt_evals.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289163) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Let's get started on building our own custom prompt evaluation workflow. We're going to be writing out a prompt and then writing out some code to evaluate how well it performs. So let's first focus on making a prompt. The goal of our prompt is to help users in writing out some code specific for AWS use cases. So we're going to allow user to enter in some kind of task that they need help with. And then we're going to respond with one of three types of output. We're either going to output Python, JSON configuration, or a raw, just plain regular expression. Those are our three possible outputs. So we need to make sure that whenever a user asks for us to complete some kind of task, we give them some output in one of these three particular outputs without any other kind of explanation, or header, or footer, or anything like that. So that's the overall goal. Now, the first step of our goal is, of course, to write out a draft prompt. Now, I've kind of already done that for us on the right-hand side here. I've got V1 of our prompt, where it just says, please provide a solution to the following task, and we'll put the user's task in there. Step two

**VI [00:00]:** Hãy bắt đầu xây dựng quy trình eval prompt tùy chỉnh của riêng chúng ta. Chúng ta sẽ viết một prompt, rồi viết thêm mã nguồn để đánh giá xem nó hoạt động tốt đến đâu. Trước tiên, hãy tập trung vào việc tạo prompt. Mục tiêu của prompt là giúp người dùng viết mã chuyên biệt cho các trường hợp sử dụng AWS. Chúng ta sẽ cho phép người dùng nhập vào một tác vụ nào đó mà họ cần hỗ trợ. Sau đó, chúng ta sẽ phản hồi bằng một trong ba loại đầu ra: mã Python, cấu hình JSON, hoặc một biểu thức chính quy (regular expression) thuần túy. Đó là ba đầu ra khả dĩ của chúng ta. Vì vậy, chúng ta cần đảm bảo rằng bất cứ khi nào người dùng yêu cầu hoàn thành một tác vụ, chúng ta đều trả về kết quả theo đúng một trong ba định dạng cụ thể này mà không kèm theo bất kỳ giải thích, tiêu đề, phần chân hay thứ gì tương tự. Đó là mục tiêu tổng thể. Bước đầu tiên tất nhiên là viết ra một bản nháp prompt. Tôi đã chuẩn bị sẵn phần đó ở phía bên phải đây. Tôi có phiên bản V1 của prompt, trong đó chỉ đơn giản yêu cầu cung cấp giải pháp cho tác vụ sau, rồi chúng ta sẽ chèn tác vụ của người dùng vào đó. Bước thứ hai

> **EN [01:03]:** is to assemble a data set. Remember that a data set is going to contain some number of inputs that we're going to feed into our prompt, and then we're going to run our prompt for every combination of prompt and input. For our particular case, we're going to have an array of JSON objects, where every object has a task property. These tasks are going to describe something that we want to be done by Claude, so we're going to take each of these tasks, put them into our prompt, and then feed the result into Claude. Remember that when we make a data set, we can either assemble it by hand, or we can generate it automatically with Claude. Now, as a side note, if you're using Claude for something like this, this would be a really good opportunity to use a faster model like Haiku. And that's what we're going to be doing here. Let's go back on to Jupyter, we're going to open up our notebook, and we're going to write out a little bit of code that's going to generate a sample data set, like the one you see on the left-hand side, using Haiku. Back over here, I've created a new notebook, it has a lot of the same code that we've been working on throughout the course. So I'm creating a client inside the top cell and also loading some environment variables, and I create those same three helper functions that we've been developing.

**VI [01:03]:** là chuẩn bị một tập dữ liệu (dataset). Hãy nhớ rằng tập dữ liệu sẽ chứa một số lượng đầu vào nhất định để chúng ta đưa vào prompt, và sau đó chúng ta sẽ chạy prompt cho mọi tổ hợp giữa prompt và đầu vào. Trong trường hợp cụ thể này, chúng ta sẽ có một mảng các đối tượng JSON, với mỗi đối tượng có một thuộc tính task. Các tác vụ này mô tả điều chúng ta muốn Claude thực hiện, nên chúng ta sẽ lấy từng tác vụ, đưa vào prompt của mình, rồi gửi kết quả đó cho Claude. Lưu ý rằng khi tạo một tập dữ liệu, chúng ta có thể tự lắp ghép thủ công hoặc tạo tự động bằng Claude. Ngoài lề một chút, nếu bạn dùng Claude cho việc như thế này thì đây là cơ hội rất tốt để sử dụng một model nhanh hơn như Haiku. Và đó chính là điều chúng ta sẽ làm ở đây. Hãy quay lại Jupyter, chúng ta sẽ mở notebook của mình và viết một đoạn mã nhỏ để tạo tập dữ liệu mẫu, giống như cái bạn thấy ở phía bên trái, bằng Haiku. Trở lại đây, tôi đã tạo một notebook mới với rất nhiều đoạn mã quen thuộc mà chúng ta đã làm việc xuyên suốt khóa học. Ở ô trên cùng, tôi khởi tạo một client, nạp một số biến môi trường, và tạo lại đúng ba hàm trợ giúp mà chúng ta đã phát triển.

> **EN [02:08]:** Then, a little bit lower, I've defined a function called generate data set. And inside of here, I've put together a rather large prompt to get us started. Now, I've taken this notebook and attached it to this lecture. So I would encourage you to download this notebook and copy the prompt right here, or just use this notebook directly to save yourself a whole bunch of typing. This prompt is going to ask Claude to go ahead and generate some different test cases for us. Our test cases are going to be represented by an array of JSON objects, and each object is going to have a task property that describes the task to be done. For right now, I'm just asking Claude to generate three such objects. This is enough to definitely get us started and make sure that we can actually create a data set. So now let's add in some code to this generate dataset function that we are in. It will actually take this prompt, send off to Claude, get back a list of tasks, and then parse them as JSON. To parse the JSON, we're going to make sure that we use that same prefilling and stop sequence method. We spoke about a little bit ago. So let's get to it. Down here inside of the function, so I'm going to make sure that I do indent in, I

**VI [02:08]:** Tiếp theo, xuống dưới một chút, tôi đã định nghĩa một hàm tên là generate dataset. Bên trong hàm này, tôi đã soạn sẵn một prompt khá dài để bắt đầu. Tôi đã đính kèm notebook này vào bài giảng, nên tôi khuyến khích bạn tải notebook về và sao chép prompt ngay tại đây, hoặc dùng trực tiếp notebook này để đỡ phải gõ lại nhiều. Prompt này sẽ yêu cầu Claude tạo ra một số test case khác nhau cho chúng ta. Các test case sẽ được biểu diễn dưới dạng một mảng các đối tượng JSON, và mỗi đối tượng có thuộc tính task mô tả tác vụ cần thực hiện. Hiện tại, tôi chỉ yêu cầu Claude tạo ba đối tượng như vậy. Bấy nhiêu là đủ để khởi đầu và đảm bảo chúng ta thực sự có thể tạo được một tập dữ liệu. Bây giờ hãy thêm mã vào hàm generate dataset mà chúng ta đang viết. Nó sẽ lấy prompt này, gửi cho Claude, nhận lại danh sách tác vụ, rồi phân tích cú pháp (parse) chúng dưới dạng JSON. Để parse JSON, chúng ta sẽ áp dụng đúng phương pháp prefilling và stop sequence mà mình đã nhắc tới lúc trước. Bắt tay vào làm thôi. Xuống dưới đây bên trong hàm, tôi cần đảm bảo thụt lề vào trong, tôi

> **EN [03:11]:** will declare a list of messages. I'll add a user message, of that prompt, I'll then add in an assistant message, and I'm going to put in backtick, backtick, backtick, JSON. I'll then call it chat with our listed messages and some stop sequences. In this case, our only stop sequence is going to be backtick, backtick, backtick. And then finally, I will return JSON.loads, text. OK, so I'm going to run the cell to make sure that function gets defined, and we'll test it out down here really quickly. And then let's print up that data set just to make sure that we are getting back some realistic looking data. Okay, there we go. So there's our three different test cases. We are getting a case in which we are going to get a Python function, write some JSON configuration, and then write a regular expression. So let's say this is a good start. Next, I would like to take this data set and write it into a file. So we can very easily load it up later on when we start to evaluate our prompt to do so. We

**VI [03:11]:** sẽ khai báo một danh sách messages. Tôi thêm một user message chứa prompt đó, rồi thêm một assistant message với nội dung là ba dấu backtick kèm JSON. Sau đó tôi gọi hàm chat với danh sách messages của chúng ta cùng một số stop sequence. Trong trường hợp này, stop sequence duy nhất sẽ là ba dấu backtick. Cuối cùng, tôi sẽ trả về json.loads(text). Được rồi, tôi sẽ chạy ô này để đảm bảo hàm được định nghĩa, và chúng ta sẽ thử nghiệm nhanh ngay bên dưới. Rồi hãy in tập dữ liệu đó ra để kiểm tra xem chúng ta có nhận lại được dữ liệu trông thực tế không. Tuyệt, xong rồi đây. Vậy là đã có ba test case khác nhau: một trường hợp viết hàm Python, một trường hợp viết cấu hình JSON, và một trường hợp viết biểu thức chính quy. Đây có thể xem là một khởi đầu tốt. Tiếp theo, tôi muốn lấy tập dữ liệu này và ghi vào một tệp để chúng ta có thể tải lại rất dễ dàng khi bắt đầu eval prompt. Để làm vậy, chúng ta

> **EN [04:15]:** will open up a file in my right mode. I'm going to call the file dataset.json. And then json.dump with an indent of two. So I'm going to run this again. After that cell runs inside the same directory as my notebook, I should find a dataset.json file and inside there should be our list of tasks. Okay, this is a good start. We've got our eval dataset put together.

**VI [04:15]:** sẽ mở một file ở chế độ ghi. Tôi sẽ đặt tên file là dataset.json. Sau đó gọi json.dump với indent bằng 2. Giờ tôi sẽ chạy lại đoạn này. Sau khi cell đó chạy xong, ngay trong cùng thư mục với notebook của tôi, tôi sẽ thấy có file dataset.json và bên trong đó chính là danh sách các tác vụ của chúng ta. Được rồi, đây là một khởi đầu tốt. Chúng ta đã hoàn thành việc tạo bộ dữ liệu eval.
