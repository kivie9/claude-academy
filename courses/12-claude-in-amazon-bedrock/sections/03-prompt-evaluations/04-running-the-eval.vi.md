# 3.4 — Chạy eval

- **Khóa học:** Claude với Amazon Bedrock · **Chương 3:** Đánh giá prompt
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276736
- **Bản tiếng Anh gốc:** [`04-running-the-eval.en.md`](./04-running-the-eval.en.md)

---

Giờ đây khi bộ dữ liệu đánh giá (evaluation dataset) đã sẵn sàng, đã đến lúc xây dựng quy trình đánh giá (evaluation pipeline) cốt lõi. Quy trình này bao gồm việc lấy từng test case, ghép với prompt của chúng ta, đưa vào Claude, rồi chấm điểm kết quả.

Quá trình đánh giá tuân theo một luồng xử lý rõ ràng: ta lấy bộ dữ liệu gồm các test case, kết hợp từng test case với prompt template, gửi đến Claude để xử lý, rồi đánh giá đầu ra bằng hệ thống chấm điểm (grader).

## Xây dựng các hàm cốt lõi

Quy trình đánh giá (evaluation pipeline) gồm ba hàm chính, mỗi hàm đảm nhận một nhiệm vụ riêng. Hãy bắt đầu với hàm đơn giản nhất — hàm xử lý việc thực thi từng prompt riêng lẻ.

## Hàm run_prompt

Hàm này nhận vào một test case và ghép nó với prompt template của chúng ta:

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

Hiện tại, chúng ta giữ prompt ở mức cực kỳ đơn giản. Chúng ta chưa thêm bất kỳ hướng dẫn định dạng nào, điều này đồng nghĩa với việc Claude nhiều khả năng sẽ trả về kết quả dài dòng hơn mức cần thiết. Chúng ta sẽ tinh chỉnh phần này sau khi lặp lại và cải tiến quy trình eval.

## Hàm run_test_case

Hàm này điều phối việc chạy một test case đơn lẻ và chấm điểm kết quả:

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

Tạm thời, chúng ta sẽ gán cứng mức điểm là 10. Logic chấm điểm (grading) là phần chúng ta sẽ đầu tư nhiều thời gian trong các phần sắp tới, nhưng giá trị tạm thời này giúp bạn kiểm thử cấu trúc tổng thể của quy trình.

## Hàm run_eval

Đây là hàm điều phối chính xử lý toàn bộ bộ dữ liệu:

```
def run_eval(dataset):
"""Loads the dataset and calls run_test_case with each case"""
results = []

for test_case in dataset:
result = run_test_case(test_case)
results.append(result)

return results
```

Hàm này duyệt qua từng test case trong bộ dữ liệu, xử lý lần lượt từng trường hợp và gom toàn bộ kết quả vào một danh sách duy nhất.

## Chạy đánh giá

Để chạy quy trình eval, chúng ta tải bộ dữ liệu lên và gọi hàm chính:

```
with open("dataset.json", "r") as f:
dataset = json.load(f)

results = run_eval(dataset)
```

Lần đầu chạy, quá trình này sẽ mất một khoảng thời gian — ngay cả khi dùng Claude Haiku, việc xử lý toàn bộ bộ dữ liệu cũng có thể mất hơn 30 giây. Chúng ta sẽ tìm hiểu các kỹ thuật tối ưu sau, còn hiện tại bạn hãy kiên nhẫn chờ một chút nhé.

## Kiểm tra kết quả

Sau khi quá trình eval hoàn tất, bạn có thể kiểm tra kết quả dưới dạng đầu ra JSON đã được định dạng:

```
print(json.dumps(results, indent=2))
```

Cấu trúc kết quả chứa một mảng các đối tượng (object), trong đó mỗi đối tượng đại diện cho một lần thực thi test case. Bạn sẽ thấy đầu ra của Claude (thường khá dài dòng khi chưa có ràng buộc định dạng), định nghĩa test case ban đầu và điểm số.

## Những gì chúng ta đã hoàn thành

Đến đây, chúng ta đã triển khai thành công quy trình eval cốt lõi. Chúng ta có thể:

- Lấy các test case từ bộ dữ liệu

- Kết hợp chúng với các mẫu prompt (prompt template)

- Nhận phản hồi từ Claude

- Thu thập và sắp xếp toàn bộ kết quả

Mảnh ghép còn thiếu là cơ chế chấm điểm thông minh — hiện tại chúng ta mới chỉ gán một điểm số cố định cho mọi phản hồi. Bước tiếp theo là xây dựng các bộ chấm điểm (grader) thực sự có khả năng đánh giá xem đầu ra của Claude có chính xác hay không, và đó cũng là nơi thể hiện sự tinh tế thực sự của một hệ thống eval.

Cấu trúc quy trình này thoạt nhìn có vẻ đơn giản, nhưng lại là nền tảng mà hầu hết các hệ thống eval AI đều dựa trên đó. Độ phức tạp nằm ở logic chấm điểm và tối ưu hóa prompt, chứ không nằm ở phần điều phối cơ bản khi chạy kiểm thử.

---

## Phụ đề / Lời giảng Video

**[00:00]** Sau khi đã tạo xong bộ dữ liệu, bước tiếp theo là lấy từng bản ghi trong bộ dữ liệu đó — mà chúng ta sẽ gọi là một test case — kết hợp từng test case với prompt, rồi đưa nội dung đó vào Claude. Sau khi thu được tất cả các đầu ra này, chúng ta sẽ đưa chúng qua bộ chấm điểm (grader). Nhớ là chúng ta chưa bàn đến grader ngay lúc này, nhưng đừng lo, phần đó sẽ đến rất nhanh thôi. Một lần nữa, để tiết kiệm chút thời gian, tôi đã viết sẵn một đoạn mã nhỏ ở đây nhằm định hướng cho giai đoạn tiếp theo trong quy trình làm việc. Tôi đã chuẩn bị ba hàm riêng biệt với chú thích rất rõ ràng về chức năng của từng hàm. Hàm đầu tiên dễ hiểu nhất chính là hàm run prompt.

**[00:39]** Hàm này sẽ được gọi với đầu vào là một test case. Những đối tượng JSON mà chúng ta vừa tạo cách đây ít phút, mỗi đối tượng chính là một test case. Bạn có thể hình dung từng đối tượng này sẽ lần lượt đi vào hàm run prompt. Bên trong hàm này, mục tiêu của chúng ta là kết hợp tác vụ (task) đã tạo với prompt, nhờ Claude sinh văn bản, rồi trả về kết quả. Hãy làm điều đó ngay bây giờ. Tôi sẽ đưa vào đây prompt V1 rất đơn giản. Hãy nhớ rằng chúng ta bắt đầu ở mức đơn giản nhất có thể, nên prompt sẽ chỉ đại loại như: hãy giải quyết tác vụ sau đây. Và tôi muốn dùng một f-string để chèn task của test case vào.

**[01:27]** Tiếp theo, chúng ta cần gửi nội dung này cho Claude, nên tôi sẽ tạo một danh sách các tin nhắn (messages) và thêm vào một user message. Sau đó tôi gửi nó cho Claude bằng cách gọi hàm chat. Chúng ta sẽ nhận lại văn bản kết quả — hay lần này tôi sẽ gọi nó là output. Và tạm thời ở đây, tôi sẽ chỉ trả về output đó. Hãy nhớ rằng hiện tại chúng ta chưa đưa bất kỳ yêu cầu hay hướng dẫn định dạng nào vào trong prompt. Vì vậy, nhiều khả năng chúng ta sẽ nhận lại lượng đầu ra dài hơn nhiều so với mong muốn. Mục tiêu thực sự của prompt là đảm bảo chỉ nhận về mã Python, JSON hoặc biểu thức chính quy (regular expression), nhưng hiện tại chúng ta chưa có gì cho phần đó.

**[02:09]** Vì vậy gần như chắc chắn chúng ta sẽ phải quay lại để cải thiện thêm. Nhưng hiện tại, ít nhất chúng ta đã có bước khởi đầu cho hàm run prompt. Phần tiếp theo chúng ta sẽ làm là hàm run test case. Mục tiêu của hàm này là nhận vào một trong các test case riêng lẻ, gọi hàm run prompt vừa viết, lấy đầu ra từ Claude, rồi chấm điểm kết quả và trả về một dictionary mô tả toàn bộ những gì đã diễn ra. Nghe có vẻ rất phức tạp, nhưng thực tế lại đơn giản đến bất ngờ. Hãy để tôi cho bạn thấy tất cả những gì cần làm ở đây. Chúng ta sẽ tạo biến output nhận giá trị từ việc gọi hàm mà ta vừa xây dựng lúc nãy.

**[02:47]** Chúng ta truyền test case vào hàm run prompt này, rồi sẽ thực hiện bước chấm điểm ngay tại đây. Phần đó tạm để là một việc cần làm sau (to-do). Hiện tại, tôi chỉ đặt cứng điểm số là 10, nên chắc chắn chúng ta sẽ phải quay lại và xử lý khá nhiều việc nặng nhọc ở chỗ này. Sau đó ở cuối hàm, chúng ta chỉ cần trả về thông tin tóm tắt mọi thứ về quá trình chạy test case này. Vì vậy tôi sẽ trả về một dictionary chứa output nhận được từ Claude, kèm theo test case và điểm số.

**[03:25]** Và bước cuối cùng ở đây là chúng ta phải triển khai hàm run eval. Hàm này sẽ tải bộ dữ liệu lên hoặc nhận bộ dữ liệu qua tham số, cách nào cũng được. Sau đó chúng ta sẽ duyệt qua bộ dữ liệu đó. Với mỗi test case, ta gọi hàm run test case rồi tổng hợp tất cả kết quả lại với nhau. Để triển khai, tôi sẽ khởi tạo results là một danh sách rỗng. Với từng test case trong bộ dữ liệu, tôi lấy kết quả bằng cách gọi run test case và truyền test case đó vào, sau đó thêm kết quả vào danh sách results.

**[04:08]** Và ở phía dưới này, tôi sẽ in toàn bộ kết quả ra. Thực ra thì, tốt hơn hết là chúng ta cứ trả về results luôn, như vậy sẽ hợp lý hơn một chút. Được rồi, đó là khung sườn cho ba hàm chính của chúng ta. Dù bạn có tin hay không thì đây gần như đã là phần lớn của một quy trình eval rồi. Chúng ta vừa dựng xong phần lớn quy trình, ngoại trừ phần chấm điểm là hiển nhiên chưa có. Như bạn thấy đấy, không cần phải viết quá nhiều mã cho phần này. Bây giờ hãy thử nghiệm nhé. Ở cell tiếp theo bên dưới, tôi sẽ mở tệp JSON chứa bộ dữ liệu của chúng ta.

**[04:51]** Rồi phân tích cú pháp (parse) nó dưới dạng JSON. Sau đó gọi hàm run eval — chính là hàm chúng ta vừa viết ở trên — với toàn bộ bộ dữ liệu. Cuối cùng, tôi gán kết quả trả về cho biến results. Tôi sẽ chạy lại toàn bộ các cell phía trên để đảm bảo tất cả đều đã được thực thi, rồi chạy cell này để xem điều gì xảy ra. Xin lưu ý trước rằng lần đầu bạn chạy đoạn này sẽ mất khá nhiều thời gian, ngay cả khi bạn đang dùng Haiku. Với tôi, chạy bằng Haiku mất khoảng 31 giây để hoàn tất. Tôi sẽ chỉ cho bạn một số kỹ thuật giúp tăng tốc thời gian chạy eval.

**[05:29]** Nhưng hiện tại cứ để nó chạy lâu hơn một chút đã, đừng lo vì rồi chúng ta sẽ tăng tốc nó lên. Bây giờ hãy xem biến results để biết ta thu được gì. Kết quả sẽ là một đối tượng JSON khá lớn, nên tôi sẽ in nó ra thật gọn đẹp bằng print JSON dumps với results và indent bằng 2. Xong rồi. Giờ chúng ta có một mảng các đối tượng, mỗi đối tượng đại diện cho đầu ra của một test case riêng lẻ. Tôi có phần output ngay đây — chính là đầu ra từ Claude. Bạn có thể thấy có rất nhiều nội dung được sinh ra ở đây. Và nếu cuộn xuống thêm một chút, tôi sẽ thấy định nghĩa của test case gốc được dùng để tạo ra kết quả này.

**[06:08]** Và tiếp theo là điểm số — như đã đề cập, hiện tại giá trị này vẫn đang được gán cứng là 10. Và quy trình đó cứ thế lặp đi lặp lại. Được rồi. Vậy là đến thời điểm này, chúng ta đã đi qua thành công bước ngay tại đây. Chúng ta đã kết hợp dataset với prompt thử nghiệm, nhận được output từ Claude và tổng hợp toàn bộ những thứ này lại với nhau. Vì vậy, việc cuối cùng chúng ta thực sự cần làm ở đây là lấy phần đầu vào cùng kết quả thu được từ Claude, rồi đưa vào một trong các grader (bộ chấm điểm) khác nhau này. Vậy là cuối cùng cũng đến lúc chúng ta bắt đầu tìm hiểu về grader. Chúng ta sẽ bắt đầu thảo luận về chúng trong video tiếp theo.
