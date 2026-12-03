# 4.6 — Chấm điểm dựa trên code

- **Khóa học:** Claude trên Google Cloud · **Chương 4:** Đánh giá prompt
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289167
- **Bản tiếng Anh gốc:** [`06-code-based-grading.en.md`](./06-code-based-grading.en.md)

---

Khi đánh giá các mô hình AI sinh code, bạn không thể chỉ kiểm tra xem phản hồi có hợp lý hay không. Bạn còn cần xác minh xem code được tạo ra có cú pháp hợp lệ và tuân thủ đúng định dạng hay không. Đây chính là lúc phương pháp chấm điểm dựa trên code (code-based grading) phát huy tác dụng.

## Cách thức hoạt động của chấm điểm bằng code

Chấm điểm bằng code xác thực hai khía cạnh quan trọng trong phản hồi do AI tạo ra:

- Định dạng - Phản hồi chỉ được trả về đúng loại mã được yêu cầu (Python, JSON hoặc Regex) mà không kèm giải thích

- Cú pháp hợp lệ - Đoạn mã được tạo ra phải phân tích cú pháp (parse) chính xác theo ngôn ngữ dự kiến

- Tuân thủ yêu cầu - Phản hồi phải giải quyết trực tiếp đúng yêu cầu được đặt ra và đảm bảo chính xác

Hai tiêu chí đầu tiên do bộ chấm điểm bằng code (code grader) đảm nhận, còn mức độ tuân thủ yêu cầu do bộ chấm điểm bằng mô hình (model grader) đánh giá. Kết hợp cả hai sẽ mang lại quy trình đánh giá toàn diện.

## Các hàm kiểm tra cú pháp

Để kiểm tra xem code được sinh ra có cú pháp hợp lệ hay không, bạn có thể tạo ba hàm hỗ trợ thực hiện việc thử phân tích cú pháp đầu ra:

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

Mỗi hàm sẽ thử phân tích chuỗi văn bản theo định dạng tương ứng. Nếu phân tích thành công, hàm trả về điểm tối đa là 10. Nếu gặp lỗi, cú pháp được coi là không hợp lệ và hàm trả về 0.

## Yêu cầu về định dạng tập dữ liệu

Để code grader biết cần dùng bộ kiểm tra nào, các test case của bạn phải chỉ rõ định dạng đầu ra mong đợi:

```
{
    "task": "Create a Python function to validate an AWS IAM username",
    "format": "python"
}
```

Bạn có thể cập nhật prompt tạo tập dữ liệu để tự động bổ sung trường format này bằng cách thêm nó vào cấu trúc đầu ra mẫu.

## Nâng cao độ rõ ràng cho prompt

Để nhận được kết quả tốt hơn từ mô hình AI, hãy viết chỉ dẫn trong prompt cụ thể hơn về định dạng đầu ra mong muốn:

```
* Respond only with Python, JSON, or a plain Regex
* Do not add any comments or commentary or explanation
```

Bạn cũng có thể dùng pre-filled assistant message (tin nhắn trợ lý được điền sẵn) kèm khối code để hướng mô hình chỉ trả về phần code thuần túy:

```
add_assistant_message(messages, "```code")
```

Điều này báo cho Claude biết cần bắt đầu tạo nội dung mã nguồn mà không cần phải chỉ định trước đó là Python, JSON hay Regex.

## Kết hợp điểm số

Bước cuối cùng là gộp điểm từ bộ chấm điểm bằng mô hình (model grader) với điểm từ bộ chấm điểm bằng mã nguồn (code grader). Một cách tiếp cận đơn giản là tính trung bình cộng của hai điểm này:

```
model_grade = grade_by_model(test_case, output)
model_score = model_grade["score"]
syntax_score = grade_syntax(output, test_case)

score = (model_score + syntax_score) / 2
```

Cách này gán trọng số ngang nhau cho cả chất lượng nội dung lẫn độ chính xác về mặt kỹ thuật. Bạn có thể điều chỉnh các trọng số này tùy theo yếu tố nào quan trọng hơn cho trường hợp sử dụng cụ thể của mình.

## Kiểm thử phần triển khai của bạn

Sau khi đã triển khai phần chấm điểm bằng code, hãy chạy đánh giá để lấy điểm chuẩn ban đầu (baseline score). Bản thân con số này không mang nghĩa tốt hay xấu — điều quan trọng là bạn có thể cải thiện được nó bằng cách tinh chỉnh prompt hay không. Điều này cung cấp cho bạn một thước đo định lượng để theo dõi tiến độ tối ưu prompt (prompt engineering), thay vì chỉ dựa vào đánh giá chủ quan.

#### Tải xuống

- [001_prompt_evals_fns.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289167) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Tiếp theo, chúng ta cần triển khai bộ chấm điểm bằng code (code grader). Code grader sẽ nhận đầu ra từ mô hình và đảm bảo kết quả trả về chỉ là Python thuần, JSON hoặc biểu thức chính quy (regex) mà không kèm bất kỳ lời giải thích nào. Ngoài ra, chúng ta cũng phải chắc chắn rằng phần code nhận được có cú pháp hợp lệ theo đúng loại tương ứng. Có thể bạn đang tò mò làm thế nào để kiểm tra cú pháp của, chẳng hạn như Python? Chúng ta sẽ dùng một mẹo nhỏ cho việc này. Chúng ta sẽ định nghĩa ba hàm hỗ trợ: một hàm tên là Validate JSON, một hàm là Validate Python và một hàm nữa là Validate Reg X. Bên trong mỗi hàm, chúng ta lấy đầu ra từ mô hình rồi thử phân tích nó dưới dạng JSON, phân tích thành cây cú pháp trừu tượng (AST) của Python, hoặc thử biên dịch thành một biểu thức chính quy. Với từng hàm, nếu quá trình phân tích hoặc nạp dữ liệu thành công, chúng ta sẽ trả về điểm tối đa là 10.

**[00:54]** Ngược lại, nếu gặp lỗi trong quá trình phân tích cú pháp, chúng ta sẽ coi như bài kiểm tra cú pháp thất bại hoàn toàn và trả về điểm 0. Có một điểm nữa bạn cần lưu ý ở đây. Để biết cần chạy bộ kiểm tra hay hàm chấm điểm nào, tập dữ liệu test case của chúng ta phải bao gồm định dạng đầu ra mong đợi cho từng kết quả. Nói cách khác, quay lại tập dữ liệu của chúng ta: ở tác vụ đầu tiên, ít nhất là với tôi, tôi kỳ vọng nhận lại một hàm Python, tiếp theo là JSON, rồi đến một regex. Vì vậy, chúng ta cần cập nhật tập dữ liệu để thêm một khóa kiểu như format để chỉ ra rằng: kết quả này phải là Python, kết quả này là JSON, còn kết quả kia là regex. Tất nhiên tôi có thể sửa thủ công file này, nhưng thay vào đó, chúng ta sẽ cập nhật prompt dùng để sinh tập dữ liệu để về sau có thể tạo ra những tập dữ liệu thật lớn phục vụ kiểm thử. Để làm hết những việc này, chúng ta cần đi qua vài bước. Để giúp bạn dễ nắm bắt phần code và theo sát mọi thứ, tôi đã chuẩn bị sẵn một danh sách kiểm tra nhanh gồm các mục chúng ta sẽ lần lượt thực hiện. Mục đầu tiên là thêm các hàm để kiểm tra JSON, Python,

**[01:58]** và biểu thức chính quy. Để làm việc này, tôi sẽ quay lại notebook của mình, tìm ô chạy test case (run test case) và thêm một ô mới ngay phía trên nó. Sau đó, bên trong ô mới đó, tôi sẽ đưa vào ba hàm bạn vừa thấy trong sơ đồ. Một lần nữa, để tiết kiệm chút thời gian, tôi sẽ dán sẵn chúng vào đây. Bạn luôn có thể sao chép đoạn code hoàn chỉnh từ phiên bản đã làm xong của notebook này. Ở đầu ô, tôi import hai module hỗ trợ này. Tiếp theo là ba hàm kiểm tra khác nhau như vừa thấy. Và ở cuối ô, tôi có một hàm tổng quát để xác định xem nên dùng bộ kiểm tra nào. Đây là hàm grade syntax. Nó sẽ xem xét test case, cụ thể là nhìn vào thuộc tính format. Vì thế chúng ta cần đảm bảo các test case đều có thuộc tính format mà tôi vừa nhắc lúc nãy. Rồi tùy vào giá trị đó, hàm sẽ gọi đúng hàm kiểm tra định dạng tương ứng. Được rồi, đó là bước một. Giờ sang bước hai, chúng ta cần cập nhật tập dữ liệu để chắc chắn có chứa khóa format đó. Để làm vậy, chúng ta cuộn lên một chút và

**[03:00]** tìm tập dữ liệu của mình. Nó ở ngay đây rồi. Trong phần generate dataset, tôi sẽ bổ sung vào cấu trúc đầu ra mẫu. Ở mục task, tôi thêm dấu phẩy ở cuối cùng rồi thêm khóa format, và bên trong giá trị của nó, chúng ta chỉ cần ghi đơn giản là JSON, Python hoặc RegX. Thực ra chỉ cần làm vậy thôi. Bây giờ nếu tôi chạy lại ô đó rồi chạy lại ô bên dưới thực sự tạo ra tập dữ liệu, xong rồi đây. Giờ chúng ta mở lại file tập dữ liệu của tôi. Và tôi thấy, đúng là trường format đã xuất hiện bên trong rồi.

**[03:40]** Và nó khớp hoàn toàn với từng tác vụ. Tác vụ đầu tiên là tạo cấu hình JSON thì nhận được JSON, viết Python thì nhận được Python, rồi viết biểu thức chính quy thì nhận được regx. Được rồi, sang bước số ba. Ở bước này, chúng ta sẽ cập nhật mẫu prompt nháp (draft prompt) để đảm bảo chỉ dẫn thật rõ ràng rằng chúng ta chỉ muốn nhận về JSON, Python hoặc biểu thức chính quy. Bởi hiện tại, prompt nháp của chúng ta mới chỉ nói đại khái là hãy thử giải quyết tác vụ. Thế nên chắc chắn mô hình sẽ trả về những nội dung không phải JSON hay Python thuần và luôn trượt bước kiểm tra hợp lệ. Vì vậy, chúng ta sẽ tinh chỉnh prompt thêm một chút để đáp ứng đúng yêu cầu cần thiết. Với bước ba, chúng ta quay xuống phần run prompt, nơi đặt draft prompt. Tôi sẽ chỉnh sửa prompt một chút: thêm vào vài lưu ý, yêu cầu mô hình chỉ phản hồi bằng Python, JSON hoặc một regX thuần túy. Và không thêm bất kỳ chú thích,

**[04:47]** lời bình luận hay giải thích nào. Tiếp theo, tôi sẽ đảm bảo chúng ta chỉ nhận về đúng phần nội dung thô mà mình thực sự quan tâm. Một lần nữa, để làm được điều đó, chúng ta sẽ dùng pre-filled assistant message kết hợp với stop sequence. Vậy nên tôi sẽ thêm một assistant message ngay tại đây. Trong trường hợp này, ở assistant message tôi có thể đặt vào ba dấu backtick, và thông thường như bạn đã thấy trước đây, ta có thể viết thêm chữ JSON, Bash hoặc Python ngay sau đó. Nhưng ở trường hợp cụ thể này, chúng ta không thực sự biết trước định dạng chính xác mà mình kỳ vọng sẽ nhận được.

**[05:26]** Chúng ta chưa biết kết quả trả về sẽ là Python, JSON hay Regex. Vì vậy, có một mẹo nhỏ, một cách xử lý khéo ở đây là chúng ta chỉ cần điền `code` vào; cách này sẽ pre-fill tin nhắn của assistant và báo cho Claude biết rằng bạn sẽ đặt một đoạn code vào bên trong đây mà không cần phải chỉ định cụ thể đó là Python, JSON hay Regex. Sau đó, tôi sẽ thêm stop sequence đóng bằng các dấu backtick như thế này. Cuối cùng, chúng ta cần gộp điểm từ model grader và code grader lại với nhau. Để làm vậy, quay lại đây, tôi sẽ cuộn xuống một lần nữa để tìm hàm run test case. Đây là nơi chúng ta chạy model grader, và ngay bên dưới nó, tôi sẽ thiết lập syntax grader hay code grader — bạn muốn gọi thế nào cũng được. Vậy nên tôi sẽ gán syntax score bằng kết quả của grade syntax.

**[06:18]** Chúng ta cần truyền vào output và test case của mình. Và cuối cùng, chúng ta sẽ gộp syntax score với model score lại. Trước tiên, tôi sẽ đổi tên score ở ngay đây thành model score cho rõ ràng. Sau đó, tôi sẽ lấy trung bình cộng của hai điểm số này. Vậy nên tôi sẽ viết score bằng model score cộng syntax score chia cho hai. Thế là xong. Chỉ cần bấy nhiêu thôi là chúng ta đã thêm được một phần code grading rồi. Việc cuối cùng cần làm là kiểm tra thử toàn bộ quy trình này. Để làm vậy, chúng ta sẽ kéo xuống dưới một chút. Ngay bên dưới hàm runeval là nơi chúng ta thực sự gọi runeval và tính điểm trung bình tổng thể. Bây giờ tôi sẽ chạy lại đoạn này, và lưu ý là quá trình này thường mất vài chục giây để hoàn tất. Sau một lúc chờ đợi ngắn, tôi nhận được điểm cuối cùng là 8.166. Vậy câu hỏi đặt ra là: mức điểm này tốt hay chưa? Thực sự mà nói thì chúng ta vẫn chưa biết được. Cách duy nhất để biết là bây giờ thử thay đổi prompt theo một cách nào đó và hy vọng sẽ đạt được điểm số cao hơn. Vậy hãy cùng làm một bài tập trong video tiếp theo, nơi chúng ta sẽ

**[07:22]** thử chỉnh sửa prompt một chút và hy vọng sẽ cải thiện được điểm số của mình.
