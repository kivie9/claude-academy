# 4.4 — Chạy eval

- **Khóa học:** Claude trên Google Cloud · **Chương 4:** Đánh giá prompt
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289166
- **Bản tiếng Anh gốc:** [`04-running-the-eval.en.md`](./04-running-the-eval.en.md)

---

Giờ đây khi bộ dữ liệu đánh giá (evaluation dataset) đã sẵn sàng, đã đến lúc xây dựng quy trình đánh giá (evaluation pipeline) cốt lõi. Quy trình này bao gồm việc lấy từng test case, ghép với prompt của chúng ta, đưa vào Claude, rồi chấm điểm kết quả.

Quá trình đánh giá tuân theo một luồng xử lý rõ ràng: ta lấy bộ dữ liệu gồm các test case, kết hợp từng test case với prompt template, gửi đến Claude để xử lý, rồi đánh giá đầu ra bằng hệ thống chấm điểm (grader).

## Xây dựng các hàm cốt lõi

Evaluation pipeline gồm ba hàm chính, mỗi hàm đảm nhận một nhiệm vụ cụ thể. Hãy bắt đầu với hàm đơn giản nhất — hàm xử lý từng prompt riêng lẻ.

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

Hiện tại, chúng ta giữ prompt ở mức cực kỳ đơn giản. Vì chưa đưa vào bất kỳ hướng dẫn định dạng nào, Claude nhiều khả năng sẽ trả về đầu ra dài dòng hơn mức cần thiết. Chúng ta sẽ tinh chỉnh phần này sau khi cải tiến dần thiết kế prompt.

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

Tạm thời, chúng ta đang gán cứng điểm số là 10. Logic chấm điểm sẽ là phần chúng ta đầu tư nhiều thời gian trong các phần sắp tới, nhưng giá trị giữ chỗ này giúp ta kiểm thử được toàn bộ pipeline.

## Hàm run_eval

Hàm này điều phối toàn bộ quá trình đánh giá:

```
def run_eval(dataset):
    """Loads the dataset and calls run_test_case with each case"""
    results = []

    for test_case in dataset:
        result = run_test_case(test_case)
        results.append(result)

    return results
```

Hàm này xử lý mọi test case trong bộ dữ liệu và gom toàn bộ kết quả vào một danh sách duy nhất.

## Chạy đánh giá

Để thực thi evaluation pipeline, chúng ta nạp bộ dữ liệu và cho chạy qua các hàm vừa tạo:

```
with open("dataset.json", "r") as f:
    dataset = json.load(f)

results = run_eval(dataset)
```

Ở lần chạy đầu tiên, bạn hãy chuẩn bị tinh thần rằng quá trình này sẽ mất một khoảng thời gian — ngay cả với Claude Haiku, việc xử lý trọn bộ dữ liệu cũng có thể mất khoảng 30 giây. Chúng ta sẽ tìm hiểu các kỹ thuật tối ưu hóa ở phần sau.

## Kiểm tra kết quả

Quá trình đánh giá trả về một mảng JSON có cấu trúc, trong đó mỗi đối tượng đại diện cho kết quả của một test case:

```
print(json.dumps(results, indent=2))
```

Mỗi kết quả gồm ba thông tin chính:

- output : Phản hồi hoàn chỉnh từ Claude

- test_case : Test case gốc đã được xử lý

- score : Điểm đánh giá (hiện đang được hardcode)

Như bạn có thể thấy ở phần đầu ra, Claude tạo ra các phản hồi khá dài dòng vì chúng ta chưa cung cấp hướng dẫn định dạng cụ thể. Đây chính xác là kiểu vấn đề chúng ta sẽ giải quyết khi tinh chỉnh prompt.

## Những gì chúng ta đã hoàn thành

Đến thời điểm này, chúng ta đã xây dựng thành công evaluation pipeline cốt lõi. Ta có thể lấy bộ dữ liệu, xử lý qua Claude và thu thập các kết quả có cấu trúc. Mảnh ghép lớn còn thiếu là hệ thống chấm điểm — điểm số 10 đang gán cứng cần được thay thế bằng logic đánh giá thực tế.

Pipeline này chính là nền tảng của hầu hết các hệ thống đánh giá AI. Dù trông có vẻ đơn giản, bạn vừa xây dựng được phần lớn những gì một eval pipeline thực sự làm. Độ phức tạp nằm ở các chi tiết — prompt tốt hơn, cơ chế chấm điểm tinh vi hơn và các tối ưu về hiệu năng.

Tiếp theo, chúng ta sẽ đi sâu vào chủ đề then chốt về các grader (bộ chấm điểm), giúp chuyển đổi những điểm số gán cứng thành các đánh giá có ý nghĩa về hiệu suất của Claude.

---

## Phụ đề / Lời giảng Video

**[00:00]** Khi việc tạo bộ dữ liệu đã hoàn tất, giờ chúng ta cần lấy từng bản ghi trong bộ dữ liệu đó — thứ mà ta sẽ gọi là test case. Chúng ta sẽ lấy từng test case rồi ghép với prompt, sau đó đưa kết quả vào Claude. Khi đã có đầy đủ các đầu ra khác nhau này, ta sẽ đưa chúng qua grader. Hãy nhớ là chúng ta vẫn chưa bàn đến grader đâu nhé. Đừng lo, phần đó sẽ tới rất nhanh thôi. Một lần nữa, để tiết kiệm chút thời gian, mình đã viết sẵn một ít code ở đây nhằm dẫn dắt giai đoạn tiếp theo của quy trình. Mình đã gom thành ba hàm riêng biệt kèm chú thích rất rõ về nhiệm vụ của từng hàm. Hàm đầu tiên dễ hiểu nhất là hàm `run_prompt`. Hàm này sẽ được gọi với một test case.

**[00:42]** Và những đối tượng JSON mà chúng ta vừa tạo lúc nãy, mỗi đối tượng chính là một test case. Bạn có thể hình dung từng đối tượng này sẽ lần lượt đi vào hàm `run_prompt`. Bên trong hàm này, mục tiêu của chúng ta là ghép task vừa tạo với prompt, sinh văn bản bằng Claude rồi trả về kết quả. Hãy làm ngay nhé. Mình sẽ đặt prompt V1 ở đây, rất đơn giản thôi. Nhớ rằng ở bước này ta bắt đầu đơn giản nhất có thể. Vì vậy nội dung chỉ đại loại là: hãy giải quyết tác vụ sau đây. Và mình muốn nó là một f-string, rồi chèn phần task của test case vào.

**[01:27]** Tiếp theo, chúng ta muốn gửi nội dung này cho Claude. Vì thế mình sẽ tạo một danh sách `messages`, thêm vào một tin nhắn của user, rồi chuyển cho Claude bằng cách gọi `chat`. Ta sẽ nhận lại phần văn bản kết quả — hay lần này ta gọi nó là `output` đi. Hiện tại, mình chỉ cần trả về `output` là được. Lưu ý rằng lúc này chúng ta chưa đưa bất kỳ quy định định dạng hay hướng dẫn định dạng nào vào bên trong prompt cả. Do đó, nhiều khả năng ta sẽ nhận về lượng đầu ra dài hơn nhiều so với mong muốn. Mục tiêu thực sự của prompt là đảm bảo ta chỉ nhận đúng đoạn Python, JSON hay biểu thức chính quy (regular expression) đó thôi. Hiện tại chúng ta chưa có gì cho việc đó, nên gần như chắc chắn sẽ phải quay lại cải thiện thêm. Nhưng ít nhất lúc này ta đã có bước khởi đầu cho `run_prompt`. Phần tiếp theo chúng ta sẽ làm là `run_test_case`.

**[02:19]** Mục tiêu của hàm này là nhận vào một test case riêng lẻ, gọi hàm `run_prompt` mà ta vừa viết, lấy đầu ra từ Claude, rồi chấm điểm kết quả và trả về một dictionary mô tả toàn bộ những gì đã diễn ra. Nghe có vẻ rất phức tạp, nhưng thực tế lại đơn giản đến bất ngờ. Để mình chỉ cho bạn tất cả những gì cần làm ở đây. Chúng ta sẽ gán biến `output` bằng giá trị trả về từ việc gọi hàm vừa làm lúc nãy — chính là hàm `run_prompt` này — truyền test case vào, rồi thực hiện bước chấm điểm ngay tại đây, tạm thời phần đó sẽ là một việc cần làm sau (TODO).

**[02:57]** Hiện tại, mình cứ tạm gán cứng điểm số là 10. Chắc chắn chúng ta sẽ phải quay lại xử lý rất nhiều công việc nặng ký ở chỗ đó. Sau đó ở cuối hàm, ta chỉ cần trả về thông tin tóm tắt mọi thứ về lần chạy test case này. Mình sẽ trả về một dictionary gồm `output` — chứa mọi thứ nhận lại từ Claude, kèm theo `test_case`, và `score`. Rồi bước cuối cùng ở đây là cài đặt `run_eval`. Hàm này sẽ nạp bộ dữ liệu hoặc nhận nó làm tham số đầu vào, cách nào cũng được. Sau đó ta sẽ duyệt qua bộ dữ liệu đó, với mỗi test case thì gọi `run_test_case` và gom toàn bộ kết quả lại với nhau. Để cài đặt hàm này, mình sẽ tạo biến `results`.

**[03:46]** Nó sẽ bắt đầu bằng một danh sách rỗng. Với mỗi test case trong bộ dữ liệu, tôi sẽ lấy kết quả bằng cách gọi run test case và truyền test case đó vào. Sau đó thêm kết quả vào danh sách results của chúng ta. Tiếp theo ở phía dưới này, tôi sẽ in ra toàn bộ kết quả. Thực ra, cứ return results luôn đi, như vậy sẽ tốt hơn một chút. Được rồi, đó là phần khung cho ba hàm chính của chúng ta. Tin hay không thì tùy, nhưng đây gần như đã là phần lớn của một Eval pipeline rồi. Chúng ta vừa ghép nối xong phần lớn pipeline, ngoại trừ bước chấm điểm (grading) là rõ ràng chưa có. Như bạn thấy đấy, lượng code cần viết cho việc này không hề nhiều.

**[04:35]** Bây giờ hãy chạy thử xem sao. Ở cell tiếp theo ngay bên dưới này, tôi sẽ mở file JSON chứa bộ dữ liệu của chúng ta, parse nó dưới dạng JSON, rồi gọi hàm runEval — chính là hàm chúng ta vừa xây dựng ở đây — với toàn bộ bộ dữ liệu. Cuối cùng, tôi sẽ gán kết quả đó vào results. Tôi sẽ chạy lại toàn bộ các cell phía trên để chắc chắn rằng mình đã thực thi hết chúng, sau đó chạy cell này. Hãy xem điều gì sẽ xảy ra. Và để bạn biết trước, lần đầu tiên chạy đoạn này sẽ mất khá nhiều thời gian, ngay cả khi bạn đang dùng Haiku. Với Haiku, tôi cũng phải mất khoảng 31 giây mới hoàn thành. Tôi sẽ chỉ cho bạn một số kỹ thuật để tăng tốc thời gian chạy Eval, nhưng hiện tại thì cứ để nó chạy lâu hơn một chút nhé — đừng lo, chúng ta sẽ tăng tốc nó sau.

**[05:33]** Bây giờ hãy cùng xem qua results để xem chúng ta có gì nhé. Results sẽ là một đối tượng JSON khá lớn, vì vậy tôi sẽ in nó ra thật gọn đẹp bằng lệnh print, JSON dumps với results và mức thụt lề (indent) là 2. Xong rồi. Giờ chúng ta có một mảng các đối tượng. Mỗi đối tượng đại diện cho đầu ra từ một trong các test case riêng lẻ của chúng ta. Tôi có phần đầu ra ngay tại đây. Đó là đầu ra trả về từ Claude, và bạn có thể thấy có rất nhiều nội dung được tạo ra ở đây. Nếu cuộn xuống một chút, tôi sẽ thấy phần định nghĩa của test case làm cơ sở cho đầu ra này. Sau đó là điểm số, nhắc lại là hiện tại giá trị này vẫn đang được gán cứng (hard-code) là 10. Cấu trúc này sẽ cứ thế lặp lại cho các mục tiếp theo. Được rồi, vậy là đến thời điểm này, chúng ta đã hoàn thành bước ngay tại đây: chúng ta đã kết hợp dataset với test prompt của mình, nhận được đầu ra từ Claude và tổng hợp tất cả những dữ liệu này lại với nhau.

**[06:27]** Vậy việc cuối cùng chúng ta thực sự cần làm ở đây là lấy dữ liệu đầu vào cùng với kết quả thu được từ Claude, rồi đưa vào một trong các loại grader khác nhau này. Cuối cùng thì cũng đến lúc chúng ta bắt đầu tìm hiểu về grader. Chúng ta sẽ bắt đầu thảo luận về chúng trong video tiếp theo.
