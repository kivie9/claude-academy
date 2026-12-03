# 3.6 — Chấm điểm dựa trên code

- **Khóa học:** Claude với Amazon Bedrock · **Chương 3:** Đánh giá prompt
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276735
- **Bản tiếng Anh gốc:** [`06-code-based-grading.en.md`](./06-code-based-grading.en.md)

---

Chấm điểm dựa trên mã nguồn (code-based grading) bổ sung thêm một lớp kiểm tra cho các bài đánh giá prompt của bạn bằng cách xác minh xem đầu ra của mô hình có tuân thủ đúng định dạng và có cú pháp hợp lệ hay không. Điều này đặc biệt hữu ích khi bạn yêu cầu mô hình tạo mã nguồn, JSON hoặc biểu thức chính quy (regex).

## Cách thức hoạt động của chấm điểm bằng code

Bộ chấm điểm bằng mã nguồn (code grader) đánh giá hai tiêu chí chính:

- Tuân thủ định dạng - Đầu ra có chỉ chứa đúng định dạng được yêu cầu (Python, JSON hoặc regex) mà không kèm phần giải thích nào hay không?

- Cú pháp hợp lệ - Đầu ra có thực sự phân tích cú pháp (parse) hoặc biên dịch thành công hay không?

Hệ thống sử dụng các hàm kiểm tra hợp lệ riêng biệt cho từng loại định dạng. Nếu mã nguồn được parse thành công, kết quả đạt điểm tuyệt đối là 10. Nếu quá trình parse gặp lỗi, điểm số sẽ là 0.

## Thiết lập các hàm kiểm tra hợp lệ

Bạn sẽ cần ba hàm trợ giúp (helper function) để kiểm tra các loại đầu ra khác nhau:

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

Các hàm này sử dụng khả năng parse tích hợp sẵn của Python để kiểm tra tính hợp lệ của cú pháp. Hàm `json.loads()` kiểm tra JSON, `ast.parse()` tạo cây cú pháp trừu tượng (abstract syntax tree) của Python và `re.compile()` kiểm tra biểu thức chính quy.

## Thêm thông tin định dạng vào các test case

Tập dữ liệu kiểm thử của bạn cần chỉ rõ định dạng đầu ra mong muốn cho từng tác vụ. Hãy cập nhật prompt tạo tập dữ liệu để bổ sung thêm trường format:

```
{
"task": "Description of task",
"format": "python"
}
```

Trường format nên chứa giá trị "json", "python" hoặc "regex" tùy thuộc vào loại đầu ra mà bạn mong đợi từ tác vụ cụ thể đó.

## Cải thiện prompt của bạn

Để nhận được kết quả tốt hơn từ code grader, hãy viết các chỉ dẫn trong prompt cụ thể hơn:

```
* Respond only with Python, JSON, or a plain Regex
* Do not add any comments or commentary or explanation
```

Bạn cũng có thể sử dụng tin nhắn assistant điền sẵn (pre-filled assistant message) kèm khối mã và stop sequence để đảm bảo định dạng đầu ra gọn gàng.

## Kết hợp điểm số

Bước cuối cùng là kết hợp điểm từ model grader với điểm từ bộ chấm cú pháp (syntax grader). Một cách tiếp cận đơn giản là lấy trung bình cộng của cả hai điểm số:

```
model_grade = grade_by_model(test_case, output)
model_score = model_grade["score"]
syntax_score = grade_syntax(output, test_case)

score = (model_score + syntax_score) / 2
```

Cách này đặt trọng số ngang nhau cho cả chất lượng nội dung (từ model grader) và độ chính xác kỹ thuật (từ code grader). Bạn có thể điều chỉnh trọng số này tùy theo yếu tố nào quan trọng hơn đối với trường hợp sử dụng cụ thể của mình.

## Diễn giải kết quả

Sau khi chạy bài đánh giá, bạn sẽ nhận được một điểm số tổng hợp phản ánh cả chất lượng ngữ nghĩa lẫn độ chính xác kỹ thuật của mã nguồn được tạo ra. Hãy nhớ rằng một điểm số đơn lẻ tự nó không nói lên nhiều điều - giá trị thực sự đến từ việc so sánh các điểm số qua từng lần bạn lặp lại và tinh chỉnh thiết kế prompt.

Hãy sử dụng điểm số cơ sở (baseline score) này để kiểm thử các cải tiến prompt và xem liệu những thay đổi của bạn có thực sự giúp tạo mã tốt hơn và đáng tin cậy hơn hay không.

---

## Phụ đề / Lời giảng Video

**[00:00]** Tiếp theo, chúng ta cần triển khai code grader của mình. Code grader sẽ nhận đầu ra từ mô hình và đảm bảo rằng chúng ta chỉ nhận về thuần túy mã Python, JSON hoặc biểu thức chính quy mà không có bất kỳ phần giải thích nào. Ngoài ra, chúng ta cũng cần đảm bảo cú pháp hợp lệ cho bất kỳ loại mã nào nhận được. Có thể bạn sẽ hơi tò mò, làm thế nào để kiểm tra tính hợp lệ về cú pháp của chẳng hạn như Python? Thực ra chúng ta dùng một mẹo nhỏ cho việc này. Chúng ta sẽ định nghĩa ba hàm trợ giúp. Một hàm tên là validate JSON, một hàm là validate Python và hàm còn lại là validate RegEx. Sau đó bên trong mỗi hàm đó, chúng ta sẽ lấy đầu ra nhận được từ mô hình và thử parse nó dưới dạng JSON, thử parse nó thành cây cú pháp trừu tượng Python hoặc AST, hoặc thử biên dịch nó dưới dạng biểu thức chính quy.

**[00:47]** Và với mỗi hàm này, nếu quá trình parse, load hoặc thao tác tương ứng thành công, chúng ta sẽ trả về điểm tuyệt đối là 10. Ngược lại, nếu gặp lỗi trong quá trình parse, chúng ta sẽ coi như bài kiểm tra cú pháp thất bại hoàn toàn và trả về 0. Có một điều nữa cần lưu ý ở đây. Để biết cần chạy bộ kiểm tra hợp lệ hay hàm chấm điểm nào trong số này, tập dữ liệu test case của chúng ta cần bao gồm định dạng mong muốn sẽ nhận lại cho mỗi đầu ra. Nói cách khác, quay lại với tập dữ liệu của chúng ta, ở tác vụ đầu tiên, ít nhất là với tôi, tôi mong đợi nhận lại một hàm Python, tiếp theo là JSON và sau đó là một RegEx. Vì vậy, chúng ta cần cập nhật tập dữ liệu để thêm vào một khóa như format để chỉ định rằng đầu ra này nên là Python.

**[01:30]** Cái này nên là JSON và cái kia là một RegEx. Tất nhiên là tôi có thể sửa tệp này thủ công, nhưng thay vào đó chúng ta sẽ cập nhật prompt dùng để tạo tập dữ liệu để sau này có thể tạo ra những tập dữ liệu rất lớn phục vụ mục đích kiểm thử. Tổng cộng, để làm tất cả những việc này, chúng ta phải đi qua một vài bước khác nhau. Để giúp bạn hiểu rõ phần mã nguồn và theo dõi mọi thứ mạch lạc, tôi đã lập một danh sách kiểm tra nhanh gồm các mục mà chúng ta sẽ thực hiện. Mục đầu tiên: thêm các hàm để kiểm tra JSON, Python và biểu thức chính quy. Để làm điều này, tôi sẽ quay lại notebook của mình, tìm đến cell run test case và thêm một cell mới ngay phía trên nó.

**[02:07]** Và bên trong đó, tôi sẽ thêm ba hàm mà bạn vừa thấy trong sơ đồ. Một lần nữa, để tiết kiệm thời gian, tôi sẽ dán chúng vào đây. Bạn luôn có thể sao chép đoạn mã hoàn chỉnh từ phiên bản đã làm xong của notebook này. Ở đầu cell, tôi đang import hai module hỗ trợ này. Tiếp theo là ba hàm kiểm tra hợp lệ mà chúng ta vừa xem. Và ở phía dưới, tôi có một hàm tổng quát để xác định nên sử dụng bộ kiểm tra nào. Tôi có hàm grades syntax ngay tại đây. Hàm này sẽ xem xét test case, cụ thể là nhìn vào thuộc tính format. Vì vậy, chúng ta cần đảm bảo các test case của mình có thuộc tính format mà tôi vừa đề cập lúc nãy.

**[02:44]** Và tùy thuộc vào giá trị đó, chúng ta sẽ gọi hàm xử lý định dạng tương ứng. Được rồi, đó là bước một. Sang bước hai, chúng ta cần cập nhật tập dữ liệu để đảm bảo có khóa format đó. Để làm vậy, hãy cuộn lên một chút và tìm tập dữ liệu của chúng ta. Nó nằm ngay đây, phần generate data set. Tôi sẽ thêm vào phần đầu ra mẫu. Ở mục task, tôi sẽ thêm một dấu phẩy ở cuối cùng, rồi thêm vào một khóa format. Và bên trong đây, chúng ta sẽ ghi đơn giản là JSON, Python hoặc regex.

**[03:22]** Thực ra chỉ cần làm vậy thôi. Bây giờ nếu tôi chạy lại cell đó và chạy lại cell ngay bên dưới nó, thao tác này sẽ thực sự tạo ra tập dữ liệu. Xong rồi. Giờ tôi quay lại tệp tập dữ liệu của mình. Và tôi thấy đúng là đã có trường format ở trong đó. Có vẻ như nó khớp hoàn toàn với từng tác vụ. Tác vụ đầu tiên là tạo cấu hình JSON thì nhận được JSON, viết Python thì nhận được Python, và viết biểu thức chính quy thì nhận được regex. Được rồi, chuyển sang bước thứ ba. Ở bước này, chúng ta sẽ cập nhật mẫu prompt nháp để đảm bảo nêu thật rõ rằng chúng ta chỉ muốn nhận về JSON, Python hoặc biểu thức chính quy.

**[04:04]** Bởi vì hiện tại prompt nháp của chúng ta chỉ nói đại khái kiểu "Ừ, hãy thử giải quyết tác vụ này." Do đó chắc chắn chúng ta sẽ nhận lại những nội dung không phải JSON hay Python, và sẽ luôn trượt phần kiểm tra hợp lệ. Vì vậy chúng ta sẽ hỗ trợ cho prompt một chút, bổ sung thêm chỉ dẫn mà chúng ta biết là cần thiết. Đối với bước ba, hãy quay xuống phần run prompt, nơi chứa prompt nháp, và tôi sẽ chỉnh sửa prompt một chút. Tôi sẽ thêm vào một số ghi chú, yêu cầu mô hình chỉ phản hồi bằng Python, JSON hoặc một regex thuần túy. Và không thêm bất kỳ chú thích, bình luận hay lời giải thích nào.

**[04:48]** Tiếp theo, tôi sẽ đảm bảo chúng ta chỉ nhận lại phần nội dung thô mà mình thực sự quan tâm. Và một lần nữa, để làm được điều đó, chúng ta sẽ dùng tin nhắn Assistant điền sẵn kết hợp với một stop sequence. Vì vậy tôi sẽ thêm một tin nhắn Assistant ngay tại đây. Trong tin nhắn Assistant này, ở trường hợp này, tôi sẽ đặt ba dấu backtick — thông thường như chúng ta đã thấy trước đây, ta có thể ghi thêm thứ gì đó như JSON, Bash hoặc Python ngay tại đây. Nhưng trong trường hợp cụ thể này, chúng ta không thực sự biết trước định dạng chính xác mà mình mong đợi sẽ nhận lại.

**[05:26]** Chúng ta không biết liệu mình sẽ nhận lại Python, JSON hay regex. Vì vậy có một mẹo nhỏ ở đây, một cách giải quyết tạm thời: chúng ta có thể chỉ cần ghi là code, kiểu tin nhắn Assistant điền sẵn đó sẽ báo cho Claude biết rằng bạn sẽ đặt mã nguồn vào bên trong đây mà chúng ta không cần phải chỉ rõ đây sẽ là Python, JSON hay regex. Sau đó, tôi sẽ thêm stop sequence đóng lại bằng các dấu backtick như thế này. Cuối cùng, chúng ta cần gộp điểm số từ model grader và code grader lại với nhau. Để làm việc đó, quay lại đây, tôi sẽ cuộn xuống một lần nữa và chúng ta sẽ tìm đến hàm run test case.

**[06:06]** Đây là chỗ chúng ta chạy model grader. Ngay bên dưới nó, mình sẽ thiết lập syntax grader hay code grader, tùy bạn gọi thế nào cũng được. Mình sẽ gán syntax score bằng hàm grade syntax, truyền vào output và test case của chúng ta. Cuối cùng, chúng ta sẽ gộp syntax score với model score. Trước tiên, mình đổi tên score ở đây thành model score cho rõ ràng, rồi lấy trung bình cộng của hai điểm số này: score sẽ bằng model score cộng syntax score chia hai.

**[06:42]** Thế là xong. Chỉ cần vậy thôi là chúng ta đã thêm được phần chấm điểm bằng code (code grading). Việc cuối cùng là chạy thử toàn bộ. Để làm vậy, chúng ta kéo xuống một chút ở đây. Ngay bên dưới hàm run eval là chỗ chúng ta gọi run eval và tính điểm trung bình tổng thể. Giờ mình sẽ chạy lại đoạn này — lưu ý là thường sẽ mất kha khá giây để hoàn tất. Sau một lát chờ đợi, mình nhận được điểm cuối cùng là 8.166. Vậy câu hỏi đặt ra lúc này là: điểm số này đã tốt hay chưa? Câu trả lời thực tế là chúng ta chưa thể biết được. Cách duy nhất để biết là thử chỉnh sửa prompt theo một cách nào đó và hy vọng đạt được điểm số cao hơn.

**[07:19]** Hãy cùng làm một bài tập trong video tiếp theo, nơi chúng ta sẽ thử điều chỉnh nhẹ prompt và hy vọng cải thiện được điểm số.
