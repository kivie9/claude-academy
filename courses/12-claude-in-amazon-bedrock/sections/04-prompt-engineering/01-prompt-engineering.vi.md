# 4.1 — Kỹ thuật Prompt Engineering

- **Khóa học:** Claude với Amazon Bedrock · **Chương 4:** Kỹ thuật thiết kế prompt (Prompt engineering)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276749
- **Bản tiếng Anh gốc:** [`01-prompt-engineering.en.md`](./01-prompt-engineering.en.md)

---

Prompt engineering là quá trình lấy một prompt bạn đã viết và cải thiện nó để thu được kết quả đầu ra đáng tin cậy hơn và có chất lượng cao hơn. Quy trình này bao gồm việc viết một prompt ban đầu, đánh giá hiệu suất của nó, sau đó áp dụng có hệ thống các kỹ thuật chuyên sâu để cải thiện dần qua từng bước.

## Quy trình cải thiện lặp đi lặp lại

Cách tiếp cận này tuân theo một chu trình rõ ràng: đặt mục tiêu, viết prompt ban đầu, đánh giá nó, áp dụng một kỹ thuật prompt engineering, rồi đánh giá lại để xác nhận hiệu suất đã cải thiện. Chu trình này lặp lại liên tục khi bạn tinh chỉnh prompt của mình.

Trong loạt bài hướng dẫn này, chúng ta sẽ làm việc với một ví dụ thực tế: tạo một prompt giúp xây dựng thực đơn một ngày cho vận động viên dựa trên chiều cao, cân nặng, mục tiêu thể chất và các chế độ ăn kiêng hoặc hạn chế dinh dưỡng của họ.

## Thiết lập pipeline đánh giá

Phần đánh giá sử dụng một phiên bản cải tiến của pipeline từ các học phần trước, được đóng gói trong lớp `PromptEvaluator` để xử lý việc tạo tập dữ liệu (dataset) và chấm điểm bằng mô hình. Lớp này hỗ trợ xử lý đồng thời (concurrency) nhằm tăng tốc quá trình đánh giá:

```
evaluator = PromptEvaluator(max_concurrent_tasks=5)
```

Hãy bắt đầu với giá trị concurrency thấp (như 3) để tránh lỗi giới hạn tốc độ (rate limit). Bạn có thể điều chỉnh con số này tùy theo hạn mức API của mình.

## Tạo dữ liệu kiểm thử

Phương thức `generate_dataset` tạo ra các test case cho prompt của bạn. Bạn cần chỉ định:

- Mô tả tác vụ giải thích những gì prompt của bạn cần thực hiện

- Đặc tả các đầu vào mà prompt của bạn yêu cầu

- Số lượng test case cần tạo

Đối với ví dụ lập thực đơn:

```
dataset = evaluator.generate_dataset(
task_description="Write a compact, concise 1 day meal plan for a single athlete",
prompt_inputs_spec={
"height": "Athlete's height in cm",
"weight": "Athlete's weight in kg",
"goal": "Goal of the athlete",
"restrictions": "Dietary restrictions of the athlete"
},
num_cases=3
)
```

## Viết prompt ban đầu

Hãy bắt đầu với một prompt đơn giản, cơ bản để thiết lập mức nền (baseline). Hàm `run_prompt` nhận các đầu vào từ test case và trả về phản hồi của mô hình:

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

## Chạy đánh giá

Quá trình đánh giá sẽ đối chiếu đầu ra của prompt với các tiêu chí kỳ vọng. Bạn có thể thêm các tiêu chí bổ sung để định hướng việc chấm điểm:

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

## Phân tích kết quả

Quá trình đánh giá sẽ tạo ra một tệp `output.html` mà bạn có thể mở trên trình duyệt. Báo cáo này hiển thị kết quả chi tiết cho từng test case, bao gồm điểm số, phần lập luận chấm điểm và đầu ra thực tế do prompt của bạn tạo ra.

Đừng nản lòng nếu điểm số ban đầu thấp — điều đó hoàn toàn bình thường! Prompt ban đầu trong ví dụ này chỉ đạt 2,3 trên 10 điểm, nhưng nó mang lại cho bạn một mốc tham chiếu rõ ràng để cải thiện.

## Bước tiếp theo

Sau khi đã có mức nền ban đầu, giờ đây bạn có thể áp dụng có hệ thống các kỹ thuật prompt engineering như: diễn đạt cụ thể hơn, bổ sung yêu cầu về định dạng đầu ra, sử dụng prompt có cấu trúc và đưa vào các ví dụ mẫu (multi-shot examples). Mỗi kỹ thuật sẽ giúp cải thiện điểm đánh giá, mang lại tiến bộ đo lường được hướng tới mục tiêu của bạn.

#### Tải xuống

- [002_prompting_completed.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276749) *(tải từ trang bài học)*

- [001_prompting.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276749) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Sau khi đã nắm vững cách đánh giá prompt, chúng ta sẽ bước sang thế giới của prompt engineering. Hãy nhớ rằng, prompt engineering xoay quanh việc lấy một prompt chúng ta đã viết và cải thiện nó theo một cách nào đó để nhận được kết quả đầu ra đáng tin cậy và chất lượng cao hơn. Để hiểu rõ về prompt engineering, chúng ta sẽ đi qua một loạt video trong học phần này. Trước tiên, tôi muốn giới thiệu nhanh cách tổ chức của học phần này để bạn dễ theo dõi. Trong video này và video tiếp theo, chúng ta sẽ viết ra một prompt ban đầu. Sau đó, ở các video kế tiếp, chúng ta sẽ từng bước cải thiện nó bằng cách áp dụng các kỹ thuật prompt engineering mới lên prompt gốc đó. Nói ngắn gọn, trong video này, chúng ta sẽ đặt ra một mục tiêu — tức là điều chúng ta muốn prompt thực hiện — rồi viết một phiên bản đầu tiên cho prompt đó, giống như một bản nháp sơ khai còn nhiều hạn chế, sau đó tiến hành eval prompt. Chúng ta sẽ thấy ngay lập tức rằng điểm đánh giá nhận được rất thấp. Tiếp theo, như tôi đã đề cập, trong những video tới chúng ta sẽ tìm hiểu và áp dụng nhiều kỹ thuật prompt engineering khác nhau. Và mỗi khi áp dụng một kỹ thuật, chúng ta sẽ chạy lại quá trình đánh giá để thấy hiệu suất được cải thiện sau từng lần tinh chỉnh. Để chạy các lượt đánh giá này, chúng ta sẽ sử dụng

**[01:03]** chính loại eval pipeline mà chúng ta đã xây dựng trong học phần trước. Chỉ có một điểm thay đổi nhỏ mà bạn cần lưu ý nếu muốn thực hành và viết code cùng tôi. Tôi đã lấy eval pipeline ban đầu từ học phần trước và thực hiện một vài cải tiến để đảm bảo nó có thể hoạt động với hầu hết mọi prompt, thay vì chỉ gắn với prompt rất cụ thể mà chúng ta đã làm trước đây. Vì vậy, để có được notebook đã cập nhật với quy trình đánh giá linh hoạt hơn này, bạn nhớ tải về notebook đi kèm có tên `001_prompting`. Tuy nhiên, trước khi mở notebook đó lên, tôi muốn nói nhanh với bạn về mục tiêu của prompt — tức là prompt ban đầu chúng ta sắp viết và chính xác thì nó được thiết kế để làm gì.

**[01:46]** Được rồi, chúng ta sẽ tạo một prompt nhằm xây dựng thực đơn một ngày cho một vận động viên dựa trên chiều cao, cân nặng, mục tiêu thể chất mà họ có thể đặt ra, cũng như bất kỳ hạn chế ăn uống nào của họ. Bạn có thể hình dung chúng ta sẽ nhận vào một dữ liệu đầu vào mẫu mô tả về vận động viên — chẳng hạn như chiều cao, cân nặng, mục tiêu và các lưu ý ăn kiêng. Sau đó, chúng ta sẽ chèn toàn bộ các đầu vào đó vào trong prompt rồi gửi cho mô hình, và hy vọng sẽ nhận lại được kết quả giống như những gì bạn thấy ở phía bên phải. Đây chính là điều chúng ta hướng tới — đầu ra lý tưởng của chúng ta. Ở phiên bản đầu tiên của prompt, kết quả trả về sẽ hoàn toàn không giống như hình bên phải, nhưng thông qua hàng loạt kỹ thuật prompt engineering khác nhau, cuối cùng chúng ta sẽ tinh chỉnh được prompt và hy vọng thu được kết quả gần như giống hệt như vậy. Bây giờ khi đã hiểu rõ mục tiêu, hãy cùng mở notebook mới đó lên. Nhớ là `001_prompting` nhé — tôi sẽ giới thiệu lướt qua một chút vì có một vài điểm đã thay đổi so với học phần trước, và

**[02:46]** đảm bảo mọi thứ bên trong đều thật rõ ràng. Sau đó chúng ta sẽ dùng notebook này để tạo tập dữ liệu ban đầu. Rồi, tôi đã mở notebook đó lên. Ngay lập tức, bạn sẽ thấy có một vài cell đang được thu gọn ở phía trên. Đây là phần code thiết lập ban đầu. Bạn chỉ cần nhớ chạy các cell đó ít nhất một lần, như tôi sẽ làm ngay bây giờ. Tiếp theo, bạn sẽ thấy tôi đang khởi tạo một đối tượng từ lớp có tên `PromptEvaluator`. `PromptEvaluator` là lớp tôi tạo ra để đóng gói toàn bộ quá trình tạo tập dữ liệu, chấm điểm bằng mô hình — gần như mọi thứ đều nằm gọn trong lớp này. Lớp này nhận một tham số là max concurrent tasks. Nhờ lớp này hỗ trợ xử lý đồng thời, chúng ta có thể thực hiện nhiều lời gọi API cùng một lúc. Ưu điểm là nó giúp tăng tốc đáng kể cả quá trình eval lẫn quá trình tạo tập dữ liệu. Tuy nhiên, tôi cần lưu ý bạn rằng tùy thuộc vào hạn mức dịch vụ của bạn, bạn có thể nhanh chóng gặp phải các lỗi rate limit. Vì vậy, nếu bạn thấy bất kỳ lỗi rate limit nào trong suốt quá trình thực hành học phần này,

**[03:48]** tôi thực sự khuyên bạn nên giảm giá trị ngay tại đây xuống mức mặc định là 1, tức là không chạy đồng thời nữa. Cá nhân tôi có giới hạn tốc độ rất cao nên tôi sẽ tăng mức concurrency lên tận 50. Nhiều khả năng bạn sẽ không dùng được mức 50 đâu, nên đừng thử 50 nhé. Tôi khuyên bạn nên bắt đầu ở mức 3, và nếu thấy lỗi rate limit thì giảm xuống 2 hoặc 1. Nhắc lại là tôi dùng 50 chỉ để bạn có thể thấy phản hồi ngay lập tức trên màn hình khi tôi chạy các bước này. Tôi sẽ chạy cell đó ngay bây giờ. Tiếp theo, hãy bắt đầu tạo tập dữ liệu thực tế. Để tạo tập dữ liệu, tôi đã bổ sung sẵn phương thức `generate_dataset` mới này. Khi sử dụng phương thức này, chúng ta sẽ mô tả mục đích tổng thể của prompt — tức là prompt của chúng ta cần làm gì. Đối với chúng ta, chúng ta đang xây dựng một prompt để viết một thực đơn một ngày ngắn gọn, súc tích cho một vận động viên. Và bên trong prompt input spec, chúng ta sẽ

**[04:51]** sẽ có một dictionary liệt kê toàn bộ các đầu vào khác nhau mà prompt của chúng ta yêu cầu. Như vừa thấy lúc nãy, prompt sẽ cần chiều cao, cân nặng, mục tiêu và một số hạn chế về chế độ ăn uống. Đây là các thuộc tính bổ sung được tạo ra như một phần của tập dữ liệu. Cuối cùng, chúng ta sẽ lấy chúng theo từng test case và nội suy vào trong prompt. Vì vậy, tôi sẽ điền đầy đủ cả bốn thuộc tính này. Trường `height` sẽ là chiều cao tính theo cm — để rõ ràng hơn, tôi sẽ ghi là chiều cao của vận động viên. Sau đó tôi sẽ nhân bản dòng đó vì cấu trúc gần như giống hệt, và đổi sang `weight` là cân nặng tính bằng kilôgam.

**[05:29]** Trường `goal` sẽ là mục tiêu của vận động viên, còn `restrictions` sẽ là các hạn chế về chế độ ăn uống của vận động viên đó. Đầu vào cuối cùng bạn cần lưu ý là số lượng test case cần tạo. Tôi thực sự khuyên bạn chỉ nên để giá trị này là 3, vì như vậy bạn sẽ hoàn thành học phần này nhanh hơn nhiều do các lượt chạy eval sẽ diễn ra nhanh hơn đáng kể. Chỉ cần nhớ rằng, như tôi đã nhắc nhiều lần, khi thực hiện eval trong thực tế, chúng ta luôn muốn có một số lượng test case thật sự lớn và chất lượng. Vì vậy, cá nhân tôi sẽ tăng con số này lên rất cao — nhưng tôi không khuyến khích bạn làm theo. Bạn nên để khoảng 2 hoặc 3 để đảm bảo mọi lượt chạy eval diễn ra thật nhanh. Còn ở đây, tôi sẽ tăng mức của mình lên hẳn 50.

**[06:21]** Sau khi hoàn thiện phần này, tôi sẽ chạy cell để tạo tập dữ liệu. Khi tập dữ liệu đã được tạo xong, tôi có thể mở tệp `dataset.json` vừa được sinh ra trong cùng thư mục. Chúng ta sẽ thấy toàn bộ các mẫu dữ liệu riêng lẻ đã được tạo với cấu trúc khá tương đồng với phần học trước khi chúng ta nói về prompt eval. Bây giờ, tôi sẽ quay lại notebook và cuộn xuống một chút đến hàm `run prompt`. Đây là nơi chúng ta sẽ viết prompt và từng bước cải thiện nó theo thời gian. Hàm này được gọi một lần cho mỗi test case mà bạn đã tạo. Mỗi lần gọi, hàm sẽ nhận `prompt inputs` của test case làm đối số duy nhất. Nói cách khác, `prompt inputs` ở đây chính là dictionary đó — lần gọi này nhận dictionary này, lần gọi tiếp theo nhận dictionary tiếp theo, và cứ thế tiếp tục. Chúng ta sẽ lấy dictionary này và nội suy các đầu vào đó vào trong prompt mà ta sắp viết ngay tại đây. Hãy bắt đầu viết ngay phiên bản đầu tiên của prompt. Nó sẽ rất đơn giản,

**[07:24]** rất sơ khai. Chúng ta sẽ nhận được điểm eval rất thấp, nhưng ít nhất nó giúp ta bắt đầu. Vậy nên tôi sẽ viết prompt khởi đầu ngay tại đây, và tôi sẽ cố tình dùng một prompt rất tệ. Tôi sẽ viết: "Người này nên ăn gì?", sau đó liệt kê chiều cao, cân nặng, mục tiêu và các hạn chế về chế độ ăn uống của họ. Với mỗi mục này, tôi sẽ nội suy một giá trị từ `prompt inputs`. Đầu tiên sẽ là `height`. Tôi sẽ sao chép và dán đoạn đó để tiết kiệm chút thời gian rồi cập nhật lại tên key cho từng dòng. Hãy đảm bảo bạn có `height` đầu tiên, tiếp theo là `weight`, rồi `goal`, và cuối cùng là `restrictions`.

**[08:08]** Được rồi, sau khi đã có prompt khởi đầu ở đây, tôi sẽ chạy cell đó rồi tiến hành chạy eval. Chúng ta có thể chạy eval ở phần dưới cùng này. Trước khi chạy eval, tôi muốn lưu ý rằng hàm thực sự khởi chạy quá trình đánh giá này có nhận thêm một keyword argument bổ sung mà tôi chưa hiển thị ở đây. Nó có tên là `extra criteria` và là một chuỗi (string).
