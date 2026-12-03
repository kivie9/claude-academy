# 3.3 — Tạo tập dữ liệu kiểm thử

- **Khóa học:** Claude với Amazon Bedrock · **Chương 3:** Đánh giá prompt
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276733
- **Bản tiếng Anh gốc:** [`03-generating-test-datasets.en.md`](./03-generating-test-datasets.en.md)

---

06:37

Việc xây dựng một quy trình đánh giá prompt tùy chỉnh bắt đầu bằng việc xác định mục tiêu rõ ràng và tạo dữ liệu kiểm thử. Trong trường hợp này, chúng ta sẽ xây dựng một prompt giúp người dùng viết mã chuyên biệt cho AWS — có thể là hàm Python, cấu hình JSON hoặc biểu thức chính quy (regular expression) — mà không kèm theo phần giải thích hay định dạng thừa.

## Thiết lập mục tiêu

Prompt cần tiếp nhận mô tả tác vụ từ người dùng và trả về một trong ba dạng đầu ra sau:

- Mã Python

- Cấu hình JSON

- Biểu thức chính quy (Regular expression)

Yêu cầu cốt lõi là phản hồi chỉ được chứa phần mã được yêu cầu, không có tiêu đề, chân trang hay giải thích đi kèm.

Bắt đầu từ một phiên bản đầu tiên đơn giản giúp mọi thứ dễ quản lý hơn. Mẫu prompt ban đầu rất trực diện: "Please provide a solution to the following task: {task}"

## Tạo bộ dữ liệu đánh giá

Một bộ dữ liệu đánh giá (evaluation dataset) chứa các ví dụ đầu vào để bạn đưa vào prompt của mình. Mỗi test case được kết hợp với prompt và gửi tới Claude, giúp bạn quan sát mức độ hiệu quả của prompt qua nhiều kịch bản khác nhau.

Bạn có thể tạo bộ dữ liệu theo hai cách:

- Tự viết thủ công từng test case

- Tạo tự động bằng Claude

Khi tạo tự động, việc dùng một model nhanh hơn như Haiku rất hợp lý vì bạn cần sinh ra nhiều test case.

## Tạo dữ liệu kiểm thử bằng mã nguồn

Hàm tạo bộ dữ liệu sử dụng Claude để sinh các kịch bản kiểm thử sát thực tế. Dưới đây là cấu trúc cơ bản:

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

Cách tiếp cận này sử dụng kỹ thuật điền sẵn tin nhắn assistant (pre-filled assistant message) kết hợp với chuỗi dừng (stop sequence) để trích xuất phản hồi JSON sạch. Tin nhắn assistant bắt đầu bằng "```json" và dừng ở dấu đóng "```", đảm bảo bạn nhận được dữ liệu đúng định dạng.

## Lưu bộ dữ liệu

Sau khi tạo xong, hãy lưu bộ dữ liệu lại để tránh phải tạo lại liên tục:

```
dataset = generate_dataset()
with open("dataset.json", "w") as f:
json.dump(dataset, f, indent=2)
```

Bộ dữ liệu được sinh ra tạo nên các tác vụ AWS thực tế như trích xuất account ID từ ARN, viết JSON schema cho cấu hình EC2 và tạo mẫu regex cho tên S3 bucket. Dù ba test case là đủ cho giai đoạn phát triển ban đầu, việc đánh giá ở môi trường production sẽ cần số lượng ví dụ lớn hơn đáng kể với độ đa dạng cao hơn.

Nền tảng này mang lại cho bạn một quy trình có thể lặp lại để tạo các bộ dữ liệu đánh giá phù hợp với từng use case cụ thể, làm tiền đề cho các bước tiếp theo là chạy đánh giá và đo lường hiệu năng của prompt.

``

#### Tải xuống

- [dataset.json](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276733) *(tải từ trang bài học)*

- [001_Prompt_Evals.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276733) *(tải từ trang bài học)*

- [001_Prompt_Evals_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276733) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Hãy bắt đầu xây dựng quy trình đánh giá prompt tùy chỉnh của riêng chúng ta. Chúng ta sẽ viết một prompt, sau đó viết mã để đánh giá mức độ hiệu quả của prompt đó. Trước tiên, hãy tập trung vào việc tạo prompt. Mục tiêu của prompt này là hỗ trợ người dùng viết mã chuyên biệt cho các tình huống sử dụng AWS. Chúng ta sẽ cho phép người dùng nhập vào một tác vụ mà họ cần hỗ trợ, rồi phản hồi bằng một trong ba dạng đầu ra: mã Python, cấu hình JSON hoặc một biểu thức chính quy thuần túy. Đó là ba kết quả đầu ra khả dĩ. Vì vậy, chúng ta cần đảm bảo rằng mỗi khi người dùng yêu cầu hoàn thành một tác vụ nào đó, hệ thống chỉ trả về đúng một trong ba dạng đầu ra này mà không kèm theo bất kỳ giải thích, tiêu đề, chân trang hay nội dung thừa nào khác.

**[00:48]** Đó là mục tiêu tổng thể. Bước đầu tiên tất nhiên là viết bản nháp cho prompt. Tôi đã chuẩn bị sẵn phần này ở bên phải đây: chúng ta có phiên bản V1 của prompt với nội dung đơn giản là "please provide a solution to the following task", và chúng ta sẽ chèn tác vụ của người dùng vào đó. Bước hai là xây dựng bộ dữ liệu. Hãy nhớ rằng bộ dữ liệu sẽ chứa một số lượng đầu vào nhất định để đưa vào prompt, sau đó chúng ta sẽ chạy prompt cho từng cặp kết hợp giữa prompt và đầu vào. Trong trường hợp cụ thể này, chúng ta sẽ có một mảng các đối tượng JSON, trong đó mỗi đối tượng đều có thuộc tính task. Những tác vụ này sẽ mô tả công việc mà chúng ta muốn Claude thực hiện.

**[01:26]** Chúng ta sẽ lấy từng tác vụ này, đưa vào prompt rồi gửi kết quả cho Claude xử lý. Hãy nhớ rằng khi tạo bộ dữ liệu, bạn có thể tự soạn thủ công hoặc tạo tự động bằng Claude. Ngoài ra, nếu dùng Claude cho việc này thì đây là dịp rất phù hợp để chọn một model nhanh hơn như Haiku — và đó chính xác là điều chúng ta sẽ làm. Hãy quay lại Jupyter, mở notebook ra và viết một đoạn mã ngắn để tạo bộ dữ liệu mẫu giống như bạn thấy ở bên trái bằng Haiku. Được rồi, ở đây tôi đang ở trong một notebook mới với phần thiết lập rất giống các bài trước.

**[02:04]** Tôi đang khởi tạo một client và đã cập nhật model ID để trỏ tới một inference profile thuộc dòng model Haiku nhằm có được tốc độ cao hơn. Sau đó, tôi đã ghép sẵn ba hàm trợ giúp kia. Tôi sẽ cuộn xuống và tạo một cell mới. Bên trong cell này, tôi sẽ tạo một hàm trợ giúp tên là generate data set, rồi viết một prompt khá dài để yêu cầu Claude sinh ra bộ dữ liệu kiểm thử đánh giá như vậy cho chúng ta. Để tiết kiệm thời gian, tôi sẽ sao chép và dán thẳng prompt hoàn chỉnh vào đây thay vì để bạn ngồi đợi tôi gõ từng chữ.

**[02:43]** Hãy nhớ rằng nếu bạn cũng chỉ muốn sao chép và dán prompt, bạn luôn có thể mở phiên bản hoàn chỉnh của notebook này để tự sao chép. Bây giờ tôi sẽ dán đoạn prompt này vào. Đây là prompt của tôi: bạn sẽ thấy tôi đang yêu cầu Claude tạo một số tác vụ liên quan đến AWS và cung cấp sẵn ví dụ đầu ra ở đây. Lưu ý rằng trong ví dụ đầu ra, tôi yêu cầu cụ thể một mảng các đối tượng, mỗi đối tượng có thuộc tính task. Ở phía dưới, tôi cũng nêu rõ yêu cầu chỉ tạo đúng ba đối tượng riêng biệt — tức là ba tác vụ khác nhau. Hãy nhớ rằng trong tình huống thực tế, chúng ta sẽ cần nhiều hơn ba test case rất nhiều, nhưng hiện tại chừng này là đủ.

**[03:20]** Lưu ý rằng sau này chúng ta sẽ quay lại và thay đổi cấu trúc của đối tượng này. Hiện tại nó chỉ là một đối tượng phẳng, đơn giản, nhưng chúng ta sẽ điều chỉnh lại một chút ở phần sau. Lý do tôi nhắc trước điều này là nếu bạn mở xem mã nguồn hoàn chỉnh, bạn có thể thấy prompt ở đó hơi khác một chút. Được rồi, bây giờ khi đã ghép xong prompt ở phần dưới của hàm, tôi sẽ đảm bảo thụt lề đúng vì chúng ta vẫn đang ở bên trong hàm. Tiếp theo, tôi sẽ gửi prompt này tới Claude để yêu cầu sinh ra các tác vụ khác nhau. Chúng ta sẽ thêm một user message, và khi nhận phản hồi về, thứ chúng ta kỳ vọng nhận được sẽ là dữ liệu JSON.

**[04:01]** Để trích xuất phần JSON đó, chúng ta có thể dùng chính kỹ thuật đã học ở học phần trước: kết hợp điền sẵn tin nhắn assistant (pre-filled assistant message) với một stop sequence. Vì vậy, chúng ta sẽ gọi add assistant message và điền sẵn nội dung mở đầu là ba dấu backtick kèm chữ json. Sau đó, tôi sẽ gọi chat với danh sách messages và truyền vào stop sequence gồm ba dấu backtick. Khi nhận về chuỗi văn bản phản hồi ở đây, nội dung đó về bản chất phải là một đoạn JSON.

**[04:41]** Vì vậy, tôi sẽ thử phân tích cú pháp (parse) đoạn JSON đó ngay bằng module json rồi trả về từ hàm này, tức là gọi return json.loads với biến text. Tôi kiểm tra lại xem đã import module json ở phía trên cùng chưa — tôi đã import sẵn rồi, còn bạn có thể cần thêm câu lệnh import đó và chạy lại cell. Được rồi, hãy kiểm tra nhanh xem sao. Xuống dưới đây, tôi sẽ chạy cell này, rồi ở cell tiếp theo tôi sẽ gọi generate data set để xem kết quả thế nào.

**[05:17]** Vì mình đang dùng Haiku và chỉ tạo ba bản ghi nên quá trình này sẽ chạy khá nhanh. Xong rồi đây. Có vẻ các tác vụ này thực sự khá hợp lý. Một lần nữa, xin nhắc bạn rằng chắc chắn chúng ta sẽ muốn có nhiều hơn ba bản ghi ở đây, và cũng muốn đa dạng hơn nhiều về cấu trúc của các yêu cầu này. Nhưng ở thời điểm hiện tại thì mức này hoàn toàn phù hợp. Mình có một tác vụ mẫu để tạo hàm Python, một tác vụ viết JSON schema và một tác vụ viết biểu thức chính quy (regular expression) nữa. Nhìn chung kết quả trông khá ổn. Việc tiếp theo mình sẽ làm là lưu tập dữ liệu này vào một file JSON để không phải liên tục tạo lại tập dữ liệu mỗi lần chạy. Vì vậy, mình sẽ gán biến dataset bằng kết quả của quá trình tạo đó.

**[06:01]** Tiếp theo, mình sẽ mở một file tên là dataset.json ở chế độ ghi. Sau đó mình sẽ gọi json.dump với dataset và định dạng cho thật gọn đẹp phòng trường hợp sau này chúng ta muốn mở file đó ra xem thử. Rồi, mình sẽ ghi file đó. Bước này sẽ mất một chút thời gian vì mình đang tạo lại tập dữ liệu một lần nữa qua Haiku. Vậy là xong rồi đấy. Bây giờ nếu mình mở file dataset.json ra, đây chính là dữ liệu của chúng ta. Được rồi, đây là một khởi đầu tốt. Chúng ta đã hoàn thiện xong tập dữ liệu eval của mình.
