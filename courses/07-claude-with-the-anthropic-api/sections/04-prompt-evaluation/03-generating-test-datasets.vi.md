# 4.3 — Tạo tập dữ liệu kiểm thử

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 4:** Đánh giá prompt
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287739
- **Bản tiếng Anh gốc:** [`03-generating-test-datasets.en.md`](./03-generating-test-datasets.en.md)

---

Việc xây dựng một quy trình đánh giá (eval) prompt tùy chỉnh bắt đầu từ việc tạo một prompt vững chắc, sau đó tạo dữ liệu kiểm thử để xem nó hoạt động tốt đến đâu. Hãy cùng đi qua các bước thiết lập hệ thống đánh giá cho một prompt giúp người dùng viết mã chuyên biệt cho AWS.

## Thiết lập mục tiêu

Prompt của chúng ta cần hỗ trợ người dùng viết ba loại đầu ra cụ thể cho các trường hợp sử dụng AWS:

- Mã Python

- Tệp cấu hình JSON

- Biểu thức chính quy (Regular expression)

Yêu cầu cốt lõi là khi người dùng yêu cầu hỗ trợ một tác vụ, chúng ta phải trả về đầu ra sạch theo đúng một trong các định dạng này mà không kèm theo bất kỳ giải thích, tiêu đề (header) hay phần chân (footer) nào.

Đây là prompt khởi đầu của chúng ta (phiên bản 1):

```
prompt = f"""
Please provide a solution to the following task:
{task}
"""
```

## Tạo tập dữ liệu đánh giá

Một tập dữ liệu đánh giá (evaluation dataset) chứa các đầu vào mà chúng ta sẽ đưa vào prompt. Với mỗi tổ hợp giữa prompt và đầu vào, chúng ta sẽ chạy prompt đó và phân tích kết quả.

Tập dữ liệu của chúng ta sẽ là một mảng các đối tượng JSON, trong đó mỗi đối tượng chứa một thuộc tính "task" mô tả điều chúng ta muốn Claude thực hiện. Chúng ta có thể tự tạo tập dữ liệu này bằng tay hoặc tạo tự động bằng Claude.

Vì chúng ta đang tạo dữ liệu kiểm thử, đây là cơ hội lý tưởng để sử dụng một model nhanh hơn như Haiku thay vì model Claude đầy đủ.

## Tạo dữ liệu kiểm thử bằng mã nguồn

Hãy tạo một hàm tự động sinh tập dữ liệu kiểm thử của chúng ta. Trước tiên, chúng ta sẽ cần các hàm trợ giúp để làm việc với Claude:

```
def add_user_message(messages, text):
 user_message = {"role": "user", "content": text}
 messages.append(user_message)

def add_assistant_message(messages, text):
 assistant_message = {"role": "assistant", "content": text}
 messages.append(assistant_message)

def chat(messages, system=None, temperature=1.0, stop_sequences=[]):
 params = {
 "model": model,
 "max_tokens": 1000,
 "messages": messages,
 "temperature": temperature
 }
 if system:
 params["system"] = system
 if stop_sequences:
 params["stop_sequences"] = stop_sequences

 response = client.messages.create(**params)
 return response.content[0].text
```

Bây giờ chúng ta sẽ tạo hàm sinh tập dữ liệu:

```
def generate_dataset():
 prompt = """
Generate an evaluation dataset for a prompt evaluation. The dataset will be used to evaluate prompts that generate Python, JSON, or Regex specifically for AWS-related tasks. Generate an array of JSON objects, each representing task that requires Python, JSON, or a Regex to complete.

Example output:
```json

[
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

Để phân tích cú pháp (parse) phản hồi JSON một cách chuẩn xác, chúng ta sẽ sử dụng kỹ thuật prefilling và stop sequence:

```
 messages = []
 add_user_message(messages, prompt)
 add_assistant_message(messages, "```json")
 text = chat(messages, stop_sequences=["```"])
 return json.loads(text)
```

## Kiểm thử việc tạo tập dữ liệu

Hãy chạy hàm của chúng ta và xem nhận được những test case nào:

```
dataset = generate_dataset()
print(dataset)
```

Thao tác này sẽ trả về ba test case khác nhau bao phủ các đầu ra mục tiêu — hàm Python, cấu hình JSON và biểu thức chính quy cho các tác vụ chuyên biệt trên AWS.

## Lưu tập dữ liệu

Khi đã có tập dữ liệu, chúng ta sẽ lưu nó vào tệp để có thể dễ dàng tải lại sau này trong quá trình đánh giá:

```
with open('dataset.json', 'w') as f:
 json.dump(dataset, f, indent=2)
```

Lệnh này tạo một tệp `dataset.json` trong cùng thư mục với notebook của bạn, chứa danh sách các tác vụ sẵn sàng cho việc đánh giá prompt.

Với nền tảng này, bạn đã có một phương pháp bài bản để tạo dữ liệu kiểm thử nhằm đánh giá mức độ hiệu quả của prompt qua các loại tác vụ lập trình liên quan đến AWS khác nhau.

#### Tải xuống

- [001_prompt_evals.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287739) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Hãy bắt đầu xây dựng quy trình eval prompt tùy chỉnh của riêng chúng ta. Chúng ta sẽ viết một prompt, rồi viết thêm mã nguồn để đánh giá xem nó hoạt động tốt đến đâu. Trước tiên, hãy tập trung vào việc tạo prompt. Mục tiêu của prompt là giúp người dùng viết mã chuyên biệt cho các trường hợp sử dụng AWS. Chúng ta sẽ cho phép người dùng nhập vào một tác vụ nào đó mà họ cần hỗ trợ. Sau đó, chúng ta sẽ phản hồi bằng một trong ba loại đầu ra: mã Python, cấu hình JSON, hoặc một biểu thức chính quy (regular expression) thuần túy. Đó là ba đầu ra khả dĩ của chúng ta. Vì vậy, chúng ta cần đảm bảo rằng bất cứ khi nào người dùng yêu cầu hoàn thành một tác vụ, chúng ta đều trả về kết quả theo đúng một trong ba định dạng cụ thể này mà không kèm theo bất kỳ giải thích, tiêu đề, phần chân hay thứ gì tương tự. Đó là mục tiêu tổng thể. Bước đầu tiên tất nhiên là viết ra một bản nháp prompt. Tôi đã chuẩn bị sẵn phần đó ở phía bên phải đây. Tôi có phiên bản V1 của prompt, trong đó chỉ đơn giản yêu cầu cung cấp giải pháp cho tác vụ sau, rồi chúng ta sẽ chèn tác vụ của người dùng vào đó. Bước thứ hai

**[01:03]** là chuẩn bị một tập dữ liệu (dataset). Hãy nhớ rằng tập dữ liệu sẽ chứa một số lượng đầu vào nhất định để chúng ta đưa vào prompt, và sau đó chúng ta sẽ chạy prompt cho mọi tổ hợp giữa prompt và đầu vào. Trong trường hợp cụ thể này, chúng ta sẽ có một mảng các đối tượng JSON, với mỗi đối tượng có một thuộc tính task. Các tác vụ này mô tả điều chúng ta muốn Claude thực hiện, nên chúng ta sẽ lấy từng tác vụ, đưa vào prompt của mình, rồi gửi kết quả đó cho Claude. Lưu ý rằng khi tạo một tập dữ liệu, chúng ta có thể tự lắp ghép thủ công hoặc tạo tự động bằng Claude. Ngoài lề một chút, nếu bạn dùng Claude cho việc như thế này thì đây là cơ hội rất tốt để sử dụng một model nhanh hơn như Haiku. Và đó chính là điều chúng ta sẽ làm ở đây. Hãy quay lại Jupyter, chúng ta sẽ mở notebook của mình và viết một đoạn mã nhỏ để tạo tập dữ liệu mẫu, giống như cái bạn thấy ở phía bên trái, bằng Haiku. Trở lại đây, tôi đã tạo một notebook mới với rất nhiều đoạn mã quen thuộc mà chúng ta đã làm việc xuyên suốt khóa học. Ở ô trên cùng, tôi khởi tạo một client, nạp một số biến môi trường, và tạo lại đúng ba hàm trợ giúp mà chúng ta đã phát triển.

**[02:08]** Tiếp theo, xuống dưới một chút, tôi đã định nghĩa một hàm tên là generate dataset. Bên trong hàm này, tôi đã soạn sẵn một prompt khá dài để bắt đầu. Tôi đã đính kèm notebook này vào bài giảng, nên tôi khuyến khích bạn tải notebook về và sao chép prompt ngay tại đây, hoặc dùng trực tiếp notebook này để đỡ phải gõ lại nhiều. Prompt này sẽ yêu cầu Claude tạo ra một số test case khác nhau cho chúng ta. Các test case sẽ được biểu diễn dưới dạng một mảng các đối tượng JSON, và mỗi đối tượng có thuộc tính task mô tả tác vụ cần thực hiện. Hiện tại, tôi chỉ yêu cầu Claude tạo ba đối tượng như vậy. Bấy nhiêu là đủ để khởi đầu và đảm bảo chúng ta thực sự có thể tạo được một tập dữ liệu. Bây giờ hãy thêm mã vào hàm generate dataset mà chúng ta đang viết. Nó sẽ lấy prompt này, gửi cho Claude, nhận lại danh sách tác vụ, rồi phân tích cú pháp (parse) chúng dưới dạng JSON. Để parse JSON, chúng ta sẽ áp dụng đúng phương pháp prefilling và stop sequence mà mình đã nhắc tới lúc trước. Bắt tay vào làm thôi. Xuống dưới đây bên trong hàm, tôi cần đảm bảo thụt lề vào trong, tôi

**[03:11]** sẽ khai báo một danh sách messages. Tôi thêm một user message chứa prompt đó, rồi thêm một assistant message với nội dung là ba dấu backtick kèm JSON. Sau đó tôi gọi hàm chat với danh sách messages của chúng ta cùng một số stop sequence. Trong trường hợp này, stop sequence duy nhất sẽ là ba dấu backtick. Cuối cùng, tôi sẽ trả về json.loads(text). Được rồi, tôi sẽ chạy ô này để đảm bảo hàm được định nghĩa, và chúng ta sẽ thử nghiệm nhanh ngay bên dưới. Rồi hãy in tập dữ liệu đó ra để kiểm tra xem chúng ta có nhận lại được dữ liệu trông thực tế không. Tuyệt, xong rồi đây. Vậy là đã có ba test case khác nhau: một trường hợp viết hàm Python, một trường hợp viết cấu hình JSON, và một trường hợp viết biểu thức chính quy. Đây có thể xem là một khởi đầu tốt. Tiếp theo, tôi muốn lấy tập dữ liệu này và ghi vào một tệp để chúng ta có thể tải lại rất dễ dàng khi bắt đầu eval prompt. Để làm vậy, chúng ta

**[04:15]** sẽ mở một tệp ở chế độ ghi (write mode). Tôi sẽ đặt tên tệp là dataset.json, rồi gọi json.dump với mức thụt lề là hai. Tôi sẽ chạy lại đoạn này. Sau khi ô đó chạy xong, ngay trong cùng thư mục với notebook của tôi, tôi sẽ thấy tệp dataset.json và bên trong đó chính là danh sách các tác vụ của chúng ta. Được rồi, đây là một bước khởi đầu thuận lợi. Chúng ta đã chuẩn bị xong tập dữ liệu eval của mình.
