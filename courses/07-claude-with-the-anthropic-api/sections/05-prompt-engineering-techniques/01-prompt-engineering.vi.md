# 5.1 — Kỹ thuật Prompt Engineering

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 5:** Các kỹ thuật prompt engineering
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287745
- **Bản tiếng Anh gốc:** [`01-prompt-engineering.en.md`](./01-prompt-engineering.en.md)

---

Prompt engineering xoay quanh việc lấy một prompt bạn đã viết và cải thiện nó để thu được kết quả đầu ra ổn định và chất lượng cao hơn. Quá trình này diễn ra theo chu trình tinh chỉnh lặp đi lặp lại — bắt đầu từ một prompt cơ bản, đánh giá hiệu quả của nó, sau đó áp dụng có hệ thống các kỹ thuật prompt engineering để cải thiện.

## Quy trình cải thiện lặp đi lặp lại

Phương pháp này tuân theo một chu trình rõ ràng mà bạn có thể lặp lại cho đến khi đạt được kết quả mong muốn:

- **Đặt mục tiêu** - Xác định điều bạn muốn prompt của mình đạt được

- **Viết prompt ban đầu** - Tạo bản thử nghiệm đầu tiên ở mức cơ bản

- **Đánh giá prompt** - Kiểm thử prompt dựa trên các tiêu chí của bạn

- **Áp dụng các kỹ thuật prompt engineering** - Sử dụng các phương pháp cụ thể để cải thiện hiệu quả

- **Đánh giá lại** - Xác minh rằng các thay đổi của bạn thực sự giúp kết quả tốt hơn

Bạn lặp lại hai bước cuối cho đến khi hài lòng với hiệu quả đạt được. Mỗi vòng lặp cần cho thấy sự cải thiện đo lường được trong điểm đánh giá của bạn.

## Thiết lập pipeline đánh giá

Để minh họa quy trình này, chúng ta sẽ làm việc với một ví dụ thực tế: tạo một prompt lập thực đơn một ngày cho vận động viên. Prompt cần xét đến chiều cao, cân nặng, mục tiêu và các chế độ ăn kiêng hoặc hạn chế thực phẩm của vận động viên, sau đó tạo ra một kế hoạch bữa ăn toàn diện.

Hệ thống đánh giá sử dụng lớp `PromptEvaluator` để xử lý việc tạo bộ dữ liệu và chấm điểm bằng model. Khi khởi tạo đối tượng evaluator, bạn có thể kiểm soát mức độ xử lý đồng thời thông qua tham số `max_concurrent_tasks`:

```
evaluator = PromptEvaluator(max_concurrent_tasks=5)
```

Hãy bắt đầu với giá trị đồng thời thấp (như 3) để tránh lỗi giới hạn tốc độ (rate limit). Bạn có thể tăng giá trị này nếu hạn mức API của bạn cho phép xử lý nhanh hơn.

## Tạo dữ liệu kiểm thử

Hệ thống đánh giá có thể tự động tạo các test case dựa trên yêu cầu của prompt. Bạn chỉ cần định nghĩa những đầu vào mà prompt của bạn cần:

```
dataset = evaluator.generate_dataset(
 task_description="Write a compact, concise 1 day meal plan for a single athlete",
 prompt_inputs_spec={
 "height": "Athlete's height in cm",
 "weight": "Athlete's weight in kg",
 "goal": "Goal of the athlete",
 "restrictions": "Dietary restrictions of the athlete"
 },
 output_file="dataset.json",
 num_cases=3
)
```

Hãy giữ số lượng test case ở mức thấp (2-3) trong quá trình phát triển để đẩy nhanh chu kỳ lặp. Bạn có thể tăng số lượng này khi kiểm định cuối cùng.

## Viết prompt ban đầu

Hãy bắt đầu bằng một prompt đơn giản, thô sơ để thiết lập mốc cơ sở (baseline). Dưới đây là ví dụ về một bản thử đầu tiên được viết đơn giản một cách có chủ đích:

```
def run_prompt(prompt_inputs):
 prompt = f"""
What should this person eat?

- Height: {prompt_inputs["height"]}
- Weight: {prompt_inputs["weight"]}
- Goal: {prompt_inputs["goal"]}
- Dietary restrictions: {prompt_inputs["restrictions"]}
"""

 messages = []
 add_user_message(messages, prompt)
 return chat(messages)
```

Prompt cơ bản này nhiều khả năng sẽ cho kết quả kém, nhưng nó cung cấp cho bạn điểm xuất phát để đo lường mức độ cải thiện về sau.

## Thêm tiêu chí đánh giá

Khi chạy đánh giá, bạn có thể chỉ định thêm các tiêu chí mà model chấm điểm cần cân nhắc:

```
results = evaluator.run_evaluation(
 run_prompt_function=run_prompt,
 dataset_file="dataset.json",
 extra_criteria="""
The output should include:
- Daily caloric total
- Macronutrient breakdown
- Meals with exact foods, portions, and timing
"""
)
```

Điều này giúp đảm bảo prompt của bạn được đánh giá dựa trên những yêu cầu cụ thể thực sự quan trọng đối với bài toán của bạn.

## Phân tích kết quả

Sau khi chạy đánh giá, bạn sẽ nhận được cả điểm số lẫn báo cáo HTML chi tiết. Báo cáo cho thấy chính xác từng test case hoạt động ra sao, bao gồm cả lập luận của model cho từng mức điểm.

Đừng nản lòng trước điểm số ban đầu thấp — mức điểm 2.3 trên 10 là điều bình thường ở lần thử đầu tiên. Mục tiêu là thấy được sự cải thiện ổn định khi bạn áp dụng các kỹ thuật prompt engineering.

Báo cáo đánh giá chi tiết giúp bạn hiểu chính xác prompt của mình đang yếu ở đâu và cần cải thiện những gì. Hãy sử dụng phản hồi này để định hướng cho vòng lặp tiếp theo.

## Các bước tiếp theo

Khi đã thiết lập xong mốc cơ sở, bạn đã sẵn sàng bắt đầu áp dụng các kỹ thuật prompt engineering cụ thể. Mỗi kỹ thuật bạn học đều sẽ mang lại sự cải thiện đo lường được trong điểm đánh giá, dần biến prompt cơ bản thành một công cụ đáng tin cậy và hiệu quả cao.

Hãy nhớ rằng prompt engineering là một quá trình lặp đi lặp lại. Bí quyết là mỗi lần chỉ thực hiện một thay đổi, đánh giá tác động của nó và phát triển tiếp trên những gì hiệu quả. Cách tiếp cận có hệ thống này đảm bảo bạn hiểu rõ kỹ thuật nào mang lại giá trị cao nhất cho trường hợp sử dụng cụ thể của mình.

#### Tải xuống

- [001_prompting.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287745) *(tải từ trang bài học)*

- [002_prompting_completed.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287745) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Bây giờ khi đã nắm vững cách đánh giá prompt, chúng ta sẽ bước sang thế giới của prompt engineering. Hãy nhớ rằng, prompt engineering xoay quanh việc lấy một prompt chúng ta đã viết và cải thiện nó theo một cách nào đó để nhận được kết quả đầu ra ổn định và chất lượng cao hơn. Để hiểu về prompt engineering, chúng ta sẽ đi qua một loạt video trong học phần này, và tôi muốn giới thiệu nhanh để bạn hiểu cách học phần được thiết kế. Trong video này và video tiếp theo, chúng ta sẽ viết ra một prompt ban đầu. Sau đó trong các video kế tiếp, chúng ta sẽ tìm cách cải thiện nó từng bước bằng cách áp dụng các kỹ thuật prompt engineering mới lên chính prompt gốc đó. Nói ngắn gọn, trong video này, chúng ta sẽ đặt ra một mục tiêu — tức là điều chúng ta muốn prompt thực hiện — rồi viết phiên bản đầu tiên cho prompt đó, một bản thử nghiệm đầu tiên còn rất sơ khai.

**[00:42]** Sau đó, chúng ta sẽ chạy eval cho prompt và sẽ thấy ngay rằng kết quả nhận được một điểm đánh giá rất thấp. Tiếp theo, như tôi đã đề cập, trong các video tới chúng ta sẽ tìm hiểu và áp dụng một số kỹ thuật prompt engineering khác nhau. Khi áp dụng từng kỹ thuật đó, chúng ta sẽ chạy lại đánh giá và thấy hiệu quả được cải thiện sau mỗi lần tinh chỉnh. Để chạy các bài eval này, chúng ta sẽ dùng lại cùng kiểu pipeline eval đã xây dựng ở học phần trước. Chỉ có một điểm thay đổi nhỏ mà bạn cần lưu ý nếu muốn làm theo và viết code cùng tôi: tôi đã lấy pipeline eval ban đầu ở học phần trước và cải tiến thêm một vài chỗ để đảm bảo nó có thể hoạt động với hầu hết mọi prompt, thay vì chỉ phục vụ duy nhất prompt cụ thể mà chúng ta làm trước đây. Vì vậy, để tải notebook cập nhật có pipeline đánh giá linh hoạt hơn này, bạn nhớ tải xuống notebook đi kèm có tên 001_prompting. Tuy nhiên, trước khi mở notebook đó lên, tôi muốn nói nhanh với bạn về mục tiêu của prompt lần này.

**[01:42]** Tức là prompt ban đầu mà chúng ta sắp viết và chính xác thì nó được thiết kế để làm gì. Được rồi, chúng ta sẽ tạo một prompt nhằm lập ra thực đơn một ngày cho một vận động viên dựa trên chiều cao, cân nặng, một mục tiêu thể chất nào đó mà họ có, cũng như bất kỳ hạn chế ăn uống nào của họ. Bạn có thể hình dung chúng ta sẽ nhận vào một dữ liệu mẫu mô tả một vận động viên — có thể gồm chiều cao, cân nặng, mục tiêu và chế độ ăn kiêng. Sau đó chúng ta sẽ chèn toàn bộ các đầu vào đó vào prompt rồi gửi lên model. Và hy vọng chúng ta sẽ nhận lại được một kết quả đầu ra giống như những gì bạn thấy ở phía bên phải đây. Đây chính là thứ chúng ta đang hướng tới — đầu ra lý tưởng của chúng ta. Ở phiên bản đầu tiên của prompt, chúng ta sẽ nhận được kết quả chẳng giống chút nào với những gì hiển thị bên phải, nhưng thông qua nhiều kỹ thuật prompt engineering khác nhau, cuối cùng chúng ta sẽ tinh chỉnh prompt và hy vọng thu được kết quả gần như giống hệt như thế. Rồi, giờ khi đã hiểu rõ mục tiêu, hãy cùng mở notebook mới đó lên. Nhớ nhé, là 001_prompting. Tôi sẽ điểm qua thật nhanh nội dung bên trong vì có một vài

**[02:44]** điểm đã thay đổi so với học phần trước, và để đảm bảo mọi thứ bên trong đều hoàn toàn rõ ràng. Sau đó chúng ta sẽ dùng notebook này để tạo bộ dữ liệu ban đầu. Rồi, tôi đã mở notebook đó lên. Ngay lập tức, bạn sẽ thấy có một vài cell đang được thu gọn ở phía trên cùng. Đây là phần code thiết lập ban đầu. Bạn chỉ cần nhớ chạy các cell đó ít nhất một lần. Tôi sẽ chạy ngay bây giờ. Tiếp theo, bạn sẽ thấy tôi tạo một đối tượng từ một lớp gọi là PromptEvaluator. PromptEvaluator là lớp tôi tạo ra để gói gọn toàn bộ việc tạo bộ dữ liệu, chấm điểm bằng model — gần như mọi thứ đều nằm gọn trong lớp này. Lớp này nhận một tham số là max_concurrent_tasks, tức là nó có hỗ trợ xử lý đồng thời.

**[03:26]** Chúng ta có thể thực hiện nhiều API call cùng một lúc. Lợi ích của việc này là nó sẽ tăng tốc đáng kể quá trình eval cũng như quá trình tạo tập dữ liệu (dataset). Tuy nhiên, bạn cần lưu ý rằng tùy thuộc vào hạn mức dịch vụ (service quota) của mình, bạn có thể nhanh chóng gặp phải các lỗi rate limit. Vì vậy, nếu bạn gặp bất kỳ lỗi rate limit nào khi thực hành module này, tôi đặc biệt khuyến khích bạn giảm giá trị ngay tại đây xuống mức mặc định là 1, tức là hoàn toàn không chạy đồng thời (concurrency). Cá nhân tôi có mức rate limit rất cao, nên tôi sẽ tăng mức concurrency này lên hẳn 50. Rất có thể bạn sẽ không dùng được mức 50 đâu, nên đừng thử 50 nhé. Tôi khuyên bạn nên bắt đầu với mức 3.

**[04:08]** Sau đó, nếu thấy bất kỳ lỗi rate limit nào, hãy hạ xuống 2 hoặc 1. Nhắc lại là tôi dùng 50 chỉ để bạn có thể thấy phản hồi ngay lập tức trên màn hình khi tôi chạy các bước khác nhau. Tôi sẽ chạy cell đó trước, rồi chúng ta bắt đầu tạo tập dữ liệu thực tế nhé. Để tạo tập dữ liệu, tôi đã thêm phương thức tạo tập dữ liệu mới này cho chúng ta. Khi sử dụng phương thức này, chúng ta sẽ mô tả mục đích tổng thể của prompt — tức là những gì prompt của chúng ta cần thực hiện. Với bài này, chúng ta đang xây dựng một prompt để viết thực đơn ăn uống trong một ngày thật gọn gàng, súc tích cho một vận động viên. Tiếp theo, bên trong phần đặc tả đầu vào của prompt (prompt input spec), chúng ta sẽ có một dictionary liệt kê tất cả các đầu vào khác nhau mà prompt yêu cầu. Như đã thấy ban nãy, prompt của chúng ta sẽ cần chiều cao, cân nặng, mục tiêu và các hạn chế về chế độ ăn uống. Đây là những thuộc tính bổ sung sẽ được tạo ra như một phần của tập dữ liệu. Cuối cùng, chúng ta sẽ lấy từng test case một và nội suy (interpolate) các giá trị đó vào prompt.

**[05:12]** Vậy tôi sẽ điền đầy đủ cả bốn thuộc tính này. Chiều cao sẽ tính bằng cm, và để rõ ràng hơn tôi sẽ ghi là chiều cao của vận động viên. Tôi sẽ nhân bản dòng đó vì cấu trúc gần như giống nhau: cân nặng sẽ tính bằng kilôgam. Mục tiêu sẽ là mục tiêu của vận động viên, còn hạn chế sẽ là các hạn chế về chế độ ăn uống của vận động viên. Đầu vào cuối cùng bạn cần lưu ý là số lượng test case cần tạo. Tôi thực sự khuyên bạn chỉ nên để ở mức 3, vì điều này giúp bạn đi qua module này nhanh hơn nhiều do các eval sẽ chạy nhanh hơn hẳn. Chỉ cần nhớ rằng, như tôi đã nhắc nhiều lần, khi thực hiện eval trong thực tế, chúng ta luôn muốn có một số lượng test case thật vững chắc và thật lớn. Vì vậy, cá nhân tôi sẽ tăng con số của mình lên rất cao. Tôi không khuyên bạn làm theo; tôi khuyên bạn nên để ở mức 2 hoặc 3 thôi,

**[06:15]** để đảm bảo tất cả các eval của bạn chạy thật nhanh. Nhưng nhắc lại, tôi sẽ tăng mức của mình lên hẳn 50. Sau khi thiết lập xong xuôi, tôi sẽ chạy cell này để tạo tập dữ liệu của mình. Khi đã tạo xong, tôi có thể mở tệp dataset.json được tạo trong cùng thư mục. Chúng ta sẽ thấy toàn bộ các mục dữ liệu riêng lẻ đã được tạo ra — cấu trúc của chúng khá giống với những gì chúng ta đã làm ở module trước khi nói về prompt eval. Tôi sẽ quay lại notebook và cuộn xuống một chút tới hàm chạy prompt. Đây là nơi chúng ta sẽ viết prompt của mình và dần cải thiện nó theo thời gian. Hàm này sẽ được gọi một lần cho mỗi test case mà bạn đã tạo. Mỗi khi được gọi, hàm sẽ nhận các đầu vào prompt của test case làm đối số duy nhất. Nói cách khác, đầu vào prompt ngay tại đó chính là dictionary kia; rồi hàm lại được gọi tiếp với dictionary tiếp theo, cứ thế lặp lại. Vậy nên chúng ta sẽ lấy dictionary này và nội suy các đầu vào đó vào prompt mà chúng ta sắp viết ngay

**[07:18]** tại đây. Hãy viết ngay phiên bản đầu tiên cho prompt của chúng ta. Nó sẽ rất đơn giản, rất sơ khai. Chúng ta sẽ nhận được điểm eval rất tệ, nhưng ít nhất nó giúp chúng ta bắt đầu. Vậy tôi sẽ viết vào prompt khởi đầu của mình — và tôi sẽ cố tình dùng một prompt rất tệ. Tôi sẽ viết: "Người này nên ăn gì?" rồi liệt kê chiều cao, cân nặng, mục tiêu và các hạn chế về chế độ ăn uống của họ. Với mỗi mục này, tôi sẽ nội suy giá trị từ các đầu vào prompt. Đầu tiên sẽ là chiều cao. Tôi sẽ sao chép và dán lại để tiết kiệm chút thời gian rồi cập nhật các khóa (key) cho từng mục. Hãy đảm bảo bạn có chiều cao trước, tiếp theo là cân nặng, rồi mục tiêu và các hạn chế. Được rồi, khi đã có prompt khởi đầu ở đây, tôi sẽ chạy cell đó. Tiếp theo hãy thực hiện eval — chúng ta có thể chạy eval ở ngay phía dưới cùng này. Trước khi chạy eval,

**[08:22]** tôi muốn bạn biết rằng hàm khởi chạy quá trình đánh giá (evaluation) này có nhận thêm một keyword argument nữa mà tôi chưa hiển thị ở đây. Nó được gọi là extra criteria (tiêu chí bổ sung) và có kiểu chuỗi (string). Chuỗi này sẽ được sử dụng trong quá trình model chấm điểm (grading). Tham số extra criteria này cho phép lập trình viên chúng ta đưa thêm một số tiêu chí mà model cần xem xét khi thực hiện chấm điểm. Vì vậy, tôi sẽ chỉ định cụ thể để đảm bảo đầu ra phải bao gồm tổng lượng calo hằng ngày, phân tích chi tiết các chất dinh dưỡng đa lượng (macronutrient), cùng các bữa ăn kèm món ăn, khẩu phần và thời gian cụ thể.

**[09:06]** Nhắc lại, phần này chỉ nhằm bổ sung thêm một chút kiểm tra hợp lệ (validation) hoặc tiêu chí chấm điểm phụ trợ. Được rồi, giờ hãy chạy đánh giá cho phiên bản đầu tiên của prompt và xem kết quả thế nào nhé. Chà, chúng ta nhận được một điểm số cực kỳ tệ — tôi chỉ được 2.32 điểm. Lưu ý rằng rất có thể bạn sẽ nhận được điểm cao hơn tôi nhiều. Lý do tôi bị điểm rất thấp ở đây là vì tôi đang dùng một model không quá thông minh, nên nó có xu hướng trả về kết quả rất tệ trừ khi tôi viết prompt thật cụ thể. Tôi cố tình dùng model kém này chỉ để bạn có thể thấy rõ điểm số tăng dần theo thời gian khi chúng ta đi qua module này và bổ sung các kỹ thuật prompt engineering khác nhau. Vậy nên nếu bạn đạt điểm cao hơn thì hoàn toàn bình thường nhé. Trước khi đi tiếp, có một điều cuối cùng tôi muốn nhắc nhanh: mỗi khi bạn chạy một lượt đánh giá, một tệp có tên `output.html` sẽ được tạo ra trong cùng thư mục với notebook của bạn. Nếu bạn

**[10:09]** mở tệp đó trong trình duyệt chỉ bằng thao tác kéo và thả đơn giản, bạn sẽ thấy một báo cáo được trình bày rất đẹp mắt, hiển thị kết quả của từng test case đã chạy kèm theo điểm số, phần lập luận, tiêu chí đánh giá, v.v. Bạn cũng có thể xem được cả đầu ra thực tế nữa. Tôi sẽ sử dụng bảng điều khiển nhỏ này khá thường xuyên để xem xét đầu ra của eval và hiểu rõ mình cần cải thiện prompt như thế nào. Được rồi, xin lỗi bạn vì video này hơi dài, nhưng hy vọng giờ đây bạn đã nắm được phần thiết lập mà chúng ta đang thực hiện trong module này. Như bạn thấy đấy, điểm số hiện tại của chúng ta đang rất tệ, nên việc cần làm tiếp theo chỉ đơn giản là bắt đầu cải thiện prompt. Hãy cùng tìm hiểu kỹ thuật prompt engineering đầu tiên trong video tiếp theo nhé.
