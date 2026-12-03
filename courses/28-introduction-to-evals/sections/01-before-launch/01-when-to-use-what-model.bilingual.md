# 1.1 — When to use what model
**Tiêu đề (VI):** Khi nào nên dùng model nào
- **Khóa học:** Introduction to evals · **Chương 1:** Before launch
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-evals/when-to-use-what-model
- **Bản tiếng Anh nguyên gốc:** [`01-when-to-use-what-model.en.md`](./01-when-to-use-what-model.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *The demo in this video was recorded in August 2026. It ran on Claude Haiku 4.5, Claude Sonnet 5, and Claude Opus 5. Results will differ on newer models. Each lesson's demo is a separate eval run, so its scores and costs won't match those in other lessons.*

**VI:** *Bản demo trong video này được ghi hình vào tháng 8 năm 2026, chạy trên Claude Haiku 4.5, Claude Sonnet 5 và Claude Opus 5. Kết quả sẽ khác nhau trên các model mới hơn. Bản demo của mỗi bài học là một lần chạy eval riêng biệt, nên điểm số và chi phí sẽ không trùng khớp với các bài học khác.*

> **EN:**
> When you pick a Claude model for a task, you probably go on instinct, or on a colleague's word. Claude's models really do differ in [capability, speed, and cost](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model), but no published comparison has ever seen your specific prompt, so none of them can tell you how a model will do on your task. **The way to choose is to measure how often each model gets your task right, and only then to look at what each one costs.**

**VI:** Khi chọn một model Claude cho một tác vụ, có lẽ bạn thường dựa vào trực giác hoặc lời khuyên của đồng nghiệp. Các model của Claude thực sự khác nhau về [năng lực, tốc độ và chi phí](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model), nhưng không có bảng so sánh công khai nào từng chạy thử trên prompt cụ thể của bạn, vì vậy không tài liệu nào cho bạn biết trước một model sẽ hoạt động ra sao trên tác vụ của bạn. **Cách lựa chọn đúng là đo lường tần suất mỗi model xử lý chính xác tác vụ của bạn, rồi mới xét đến chi phí của từng model.**

> **EN:**
> It's a lot like buying a ladder to reach the top of a wall. Before you look at prices, you find out how high the wall is, because a ladder that's too short is useless at any price. Guessing won't tell you which ladders reach, so you measure them, and of those that reach, you buy the cheapest. A taller wall needs a longer ladder, and that's the right one to buy even though it costs more.

**VI:** Điều này cũng giống như việc mua một chiếc thang để trèo lên đỉnh bức tường. Trước khi nhìn vào bảng giá, bạn phải biết bức tường cao bao nhiêu, vì một chiếc thang quá ngắn thì dù rẻ đến mấy cũng vô dụng. Đoán mò sẽ không cho bạn biết chiếc thang nào đủ tầm, nên bạn phải đo thử, rồi trong số những chiếc đạt độ cao, hãy chọn chiếc rẻ nhất. Bức tường cao hơn đòi hỏi một chiếc thang dài hơn, và đó mới là lựa chọn đúng đắn dù giá có đắt hơn.

> **EN:**
> With models, that measuring is done by an eval, which is a set of cases you run every model on. Each case is one input your prompt will see and the answer you expect back, and a person writes that answer from the input before any model runs. Each run then gets a score for how many cases the model got right.

**VI:** Với các model, việc đo lường đó được thực hiện thông qua một **eval** (bộ đánh giá) — tức là tập hợp các case (tình huống kiểm thử) mà bạn cho mọi model chạy qua. Mỗi case gồm một đầu vào mà prompt của bạn sẽ nhận và đáp án kỳ vọng tương ứng, do con người tự viết từ đầu vào trước khi bất kỳ model nào chạy. Sau đó, mỗi lượt chạy sẽ nhận một điểm số dựa trên số lượng case mà model trả lời đúng.

> **EN:**
> This lesson follows Meridian. Each month it gets 50 project reports in Markdown, and one prompt pulls three fields out of each: the project ID, the schedule status, and the top risk. Its cases are one month's 50 reports, and what it doesn't know yet is which model should run that prompt.

**VI:** Bài học này theo sát ví dụ của Meridian. Mỗi tháng họ nhận 50 báo cáo dự án ở định dạng Markdown, và một prompt sẽ trích xuất ba trường từ mỗi báo cáo: mã dự án, trạng thái tiến độ và rủi ro lớn nhất. Bộ case của họ chính là 50 báo cáo trong một tháng, và điều họ chưa biết là nên dùng model nào để chạy prompt đó.

> **EN:**
> Meridian works it out in five steps, which you can follow with your own prompt:

**VI:** Meridian giải quyết bài toán này qua năm bước, và bạn cũng có thể áp dụng quy trình tương tự cho prompt của mình:

> **EN:**
> - Decide how accurate a model must be

**VI:** - Xác định mức độ chính xác tối thiểu của model

> **EN:**
> - Score each model on the same cases

**VI:** - Chấm điểm từng model trên cùng bộ case

> **EN:**
> - Work out what one call costs

**VI:** - Tính chi phí cho một lần gọi

> **EN:**
> - Compare models by what each completed task costs

**VI:** - So sánh các model dựa trên chi phí mỗi tác vụ hoàn thành

> **EN:**
> - Pick the model with the accuracy you need at the lowest cost

**VI:** - Chọn model đạt độ chính xác cần thiết với chi phí thấp nhất

## Decide how accurate a model must be
## Xác định mức độ chính xác tối thiểu của model

> **EN:**
> This is the height of the wall, and you settle it before you look at what anything costs. Your accuracy floor is the share of cases a model has to get right before you'd ship it. **To set the floor, work out what one wrong answer costs you, because the more it costs, the higher your floor should be.**

**VI:** Đây chính là "chiều cao bức tường", và bạn cần chốt con số này trước khi nhìn vào bất kỳ mức giá nào. **Ngưỡng độ chính xác** (accuracy floor) là tỷ lệ case tối thiểu mà một model phải làm đúng trước khi bạn chấp nhận đưa vào sử dụng. **Để đặt ngưỡng này, hãy tính xem một câu trả lời sai khiến bạn thiệt hại bao nhiêu, vì thiệt hại càng lớn thì ngưỡng cần đặt càng cao.**

> **EN:**
> For Meridian, a wrong answer means someone has to check that report by hand, which takes about 5 minutes. Its engineers can absorb 5 of those checks a month, and since 5 of 50 is 10%, Meridian's floor is 90%.

**VI:** Với Meridian, một câu trả lời sai đồng nghĩa với việc ai đó phải tự kiểm tra lại báo cáo bằng tay, mất khoảng 5 phút. Đội ngũ kỹ sư của họ có thể gánh tối đa 5 lần kiểm tra như vậy mỗi tháng; vì 5 trên 50 là 10%, nên ngưỡng độ chính xác của Meridian là 90%.

> **EN:**
> A different task can push the floor much higher. Say one wrong answer costs $1,000, perhaps because it reached a client. Then the floor goes to 100%, and what the model costs hardly matters.

**VI:** Một tác vụ khác có thể đẩy ngưỡng này lên cao hơn nhiều. Giả sử một câu trả lời sai gây thiệt hại $1,000, chẳng hạn vì dữ liệu sai đó đã gửi tới khách hàng. Khi ấy ngưỡng sẽ lên tới 100%, và chi phí của model gần như không còn quan trọng nữa.

## Score each model on the same cases
## Chấm điểm từng model trên cùng bộ case

> **EN:**
> A floor is just a number until you measure models against it. **Run every model on the same cases with the same prompt, so that the model is the only thing that changes from one run to the next.** Meridian ran its 50 reports through one prompt on three models: Claude Haiku 4.5, Claude Sonnet 5, and Claude Opus 5.

**VI:** Ngưỡng độ chính xác chỉ là một con số vô nghĩa cho đến khi bạn đo lường các model dựa trên nó. **Hãy chạy mọi model trên cùng một bộ case với cùng một prompt, sao cho model là yếu tố duy nhất thay đổi giữa các lượt chạy.** Meridian đã chạy 50 báo cáo qua cùng một prompt trên ba model: Claude Haiku 4.5, Claude Sonnet 5 và Claude Opus 5.

> **EN:**
> A script of Meridian's checks each field against the expected answer. The project ID and the schedule status must match exactly, but the top risk is a sentence, so the script compares it more loosely and allows slight changes in wording. Each case is one task, which for Meridian means one report to pull three fields from. A model completes the task only when it gets all three fields right.

**VI:** Một script của Meridian đối chiếu từng trường với đáp án kỳ vọng. Mã dự án và trạng thái tiến độ phải khớp chính xác tuyệt đối, còn rủi ro lớn nhất là một câu văn nên script so sánh thoáng hơn và chấp nhận sai khác nhẹ về cách diễn đạt. Mỗi case là một tác vụ — với Meridian là một báo cáo cần trích xuất đủ ba trường. Một model chỉ được tính là hoàn thành tác vụ khi trả lời đúng cả ba trường.

> **EN:**
> Of the 50 cases, 30 are typical reports, 10 cover several projects at once, and 10 have no risk section. The table breaks each model's score down by those three kinds.

**VI:** Trong 50 case, có 30 báo cáo thông thường, 10 báo cáo gộp nhiều dự án cùng lúc và 10 báo cáo không có mục rủi ro. Bảng dưới đây phân tách điểm số của từng model theo ba loại báo cáo đó.

> **EN:**
> | Model | Typical | Multi-project | Missing risk | Overall |
> | --- | --- | --- | --- | --- |
> | Haiku 4.5 | 90% | 100% | 50% | 84% |
> | Sonnet 5 | 100% | 100% | 100% | 100% |
> | Opus 5 | 100% | 100% | 100% | 100% |

**VI:** | Model | Thông thường | Đa dự án | Thiếu rủi ro | Tổng thể |
| --- | --- | --- | --- | --- |
| Haiku 4.5 | 90% | 100% | 50% | 84% |
| Sonnet 5 | 100% | 100% | 100% | 100% |
| Opus 5 | 100% | 100% | 100% | 100% |

> **EN:**
> *Share of cases each model got right, by kind of report, with the same prompt and a floor of 90%*

**VI:** *Tỷ lệ case mỗi model làm đúng theo từng loại báo cáo, với cùng một prompt và ngưỡng 90%*

> **EN:**
> Sonnet 5 and Opus 5 both got all 50 right. Haiku 4.5 got 42 of 50, which is 84%, so on this task and with this prompt it doesn't clear the floor.

**VI:** Cả Sonnet 5 và Opus 5 đều làm đúng toàn bộ 50 case. Haiku 4.5 đúng 42 trên 50 case, đạt 84%, nên với tác vụ và prompt này, nó không vượt qua được ngưỡng đặt ra.

## Work out what one call costs
## Tính chi phí cho một lần gọi

> **EN:**
> Now that two models have cleared the floor, cost comes in. You're billed by the token, a piece of the text that models process, and every response from the Messages API includes a `usage` block that holds the exact token counts you're billed for. The example below is an illustration, a Sonnet 5 call about the size of one of Meridian's, with 780 input tokens and 41 output tokens.

**VI:** Giờ đã có hai model vượt ngưỡng, yếu tố chi phí bắt đầu được xét đến. Bạn được tính phí theo token — một đơn vị văn bản mà model xử lý — và mọi phản hồi từ Messages API đều có khối `usage` chứa chính xác số token bạn bị tính phí. Ví dụ minh họa dưới đây là một lần gọi Sonnet 5 có kích thước tương đương một báo cáo của Meridian, với 780 input token và 41 output token.

> **EN:**
> json

**VI:** json

```
"usage": {
  "input_tokens": 780,
  "output_tokens": 41
}
```

> **EN:**
> Read those counts from `usage` for each model rather than estimating them from your text. A model's tokenizer is the part that splits text into tokens, and not every model uses the same one. So the same text can come to a different number of tokens on different models. Sonnet 5 and Opus 5 use [a newer tokenizer that produces approximately 30% more tokens for the same text](https://platform.claude.com/docs/en/about-claude/pricing#model-pricing), and Haiku 4.5 uses the previous one.

**VI:** Hãy đọc các con số đó từ `usage` cho từng model thay vì tự ước lượng từ văn bản của bạn. **Tokenizer** (bộ tách token) của mỗi model là thành phần chịu trách nhiệm chia văn bản thành các token, và không phải model nào cũng dùng cùng một tokenizer. Vì thế, cùng một đoạn văn bản có thể cho ra số lượng token khác nhau trên các model khác nhau. Sonnet 5 và Opus 5 sử dụng [một tokenizer mới hơn tạo ra nhiều hơn khoảng 30% số token cho cùng một văn bản](https://platform.claude.com/docs/en/about-claude/pricing#model-pricing), còn Haiku 4.5 dùng tokenizer trước đó.

> **EN:**
> Input tokens and output tokens have separate rates, each given per million tokens. The table shows the three models' rates as listed in August 2026, which is when Meridian ran the eval, and [Claude's pricing page](https://claude.com/pricing) has the rates that apply today.

**VI:** Input token và output token có đơn giá riêng, mỗi mức được tính trên một triệu token. Bảng sau hiển thị mức giá của ba model được niêm yết vào tháng 8 năm 2026 — thời điểm Meridian chạy eval — và [trang bảng giá của Claude](https://claude.com/pricing) luôn có mức giá áp dụng ở thời điểm hiện tại.

> **EN:**
> | Model | Input | Output |
> | --- | --- | --- |
> | Haiku 4.5 | $1 | $5 |
> | Sonnet 5 | $2 | $10 |
> | Opus 5 | $5 | $25 |

**VI:** | Model | Input | Output |
| --- | --- | --- |
| Haiku 4.5 | $1 | $5 |
| Sonnet 5 | $2 | $10 |
| Opus 5 | $5 | $25 |

> **EN:**
> *Each model's rate per million input and output tokens, as listed in August 2026*

**VI:** *Đơn giá của từng model trên một triệu input token và output token, theo niêm yết tháng 8 năm 2026*

> **EN:**
> **A call's cost is its input tokens times the input rate, plus its output tokens times the output rate.** The example is a Sonnet 5 call, so it uses Sonnet 5's rates from that table.

**VI:** **Chi phí của một lần gọi bằng số input token nhân với đơn giá input, cộng với số output token nhân với đơn giá output.** Ví dụ trên là một lần gọi Sonnet 5, nên nó áp dụng đơn giá của Sonnet 5 từ bảng đó.

> **EN:**
> text

**VI:** text

```
780 input tokens  × $2 per million  = $0.0016
 41 output tokens × $10 per million = $0.0004
                              total = $0.0020
```

## Compare models by what each completed task costs
## So sánh các model dựa trên chi phí mỗi tác vụ hoàn thành

> **EN:**
> Add up what every call in a run costs, and the total is called the run cost. **Divide the run cost by the number of tasks the model completed, and you get the cost per completed task, which is the figure you [compare models on](https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence#compare-models-on-cost-per-task).**

**VI:** Cộng chi phí của mọi lần gọi trong một lượt chạy, tổng đó được gọi là chi phí lượt chạy (run cost). **Lấy chi phí lượt chạy chia cho số tác vụ mà model đã hoàn thành chính xác, bạn sẽ có chi phí mỗi tác vụ hoàn thành — đây là chỉ số để bạn [so sánh các model với nhau](https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence#compare-models-on-cost-per-task).**

> **EN:**
> You divide by completed tasks, not by calls. That's because every call is billed, even one that gets the task wrong. So a model's wrong answers add to the cost of each task that same model does complete.

**VI:** Bạn chia cho số tác vụ hoàn thành, chứ không phải chia cho số lần gọi. Lý do là mọi lần gọi đều bị tính phí, kể cả những lần xử lý sai tác vụ. Vì vậy, những câu trả lời sai của một model sẽ đội thêm chi phí vào mỗi tác vụ mà chính model đó hoàn thành được.

> **EN:**
> | Model | Completed | Run cost | Cost per completed task |
> | --- | --- | --- | --- |
> | Haiku 4.5 | 42 of 50 | $0.0380 | $0.0009 |
> | Sonnet 5 | 50 of 50 | $0.0984 | $0.0020 |
> | Opus 5 | 50 of 50 | $0.2323 | $0.0046 |

**VI:** | Model | Hoàn thành | Chi phí lượt chạy | Chi phí mỗi tác vụ hoàn thành |
| --- | --- | --- | --- |
| Haiku 4.5 | 42/50 | $0.0380 | $0.0009 |
| Sonnet 5 | 50/50 | $0.0984 | $0.0020 |
| Opus 5 | 50/50 | $0.2323 | $0.0046 |

> **EN:**
> *Run cost and cost per completed task for the 50 cases, at the rates listed in August 2026*

**VI:** *Chi phí lượt chạy và chi phí mỗi tác vụ hoàn thành cho 50 case, theo mức giá niêm yết tháng 8 năm 2026*

## Pick the model with the accuracy you need at the lowest cost
## Chọn model đạt độ chính xác cần thiết với chi phí thấp nhất

> **EN:**
> **Your floor settles which models are candidates, and of those you pick the one whose cost per completed task is lowest.** Sonnet 5 and Opus 5 both got 50 of 50, at $0.0020 and $0.0046 per completed task, so on this task Meridian picks Sonnet 5. Haiku 4.5's $0.0009 is the lowest figure in the table, but it isn't a candidate, because it doesn't clear the floor.

**VI:** **Ngưỡng độ chính xác giúp bạn lọc ra các model đạt chuẩn, và trong nhóm đó hãy chọn model có chi phí mỗi tác vụ hoàn thành thấp nhất.** Sonnet 5 và Opus 5 đều hoàn thành 50 trên 50 case, với mức chi phí lần lượt là $0.0020 và $0.0046 mỗi tác vụ hoàn thành, nên với tác vụ này Meridian chọn Sonnet 5. Mức $0.0009 của Haiku 4.5 là thấp nhất bảng, nhưng nó không phải ứng viên hợp lệ vì không vượt qua được ngưỡng.

> **EN:**
> On a harder task, the most capable model might be the only one that clears the floor, and then it's the right choice. Each result is also tied to the prompt and the cases the eval used. Change the prompt or the cases, and the right model can change too, so run the eval again whenever you change either one.

**VI:** Ở một tác vụ khó hơn, model mạnh nhất có thể là lựa chọn duy nhất vượt qua được ngưỡng, và khi đó nó chính là lựa chọn đúng đắn. Mỗi kết quả cũng gắn chặt với prompt và bộ case mà eval đã dùng. Chỉ cần thay đổi prompt hoặc bộ case, model phù hợp nhất cũng có thể thay đổi theo, vì vậy hãy chạy lại eval mỗi khi bạn chỉnh sửa một trong hai yếu tố này.

> **EN:**
> This eval doesn't measure latency. If your users wait for the answers, time the responses on your own cases, just as you scored them here.

**VI:** Eval này không đo độ trễ (latency). Nếu người dùng của bạn phải chờ câu trả lời, hãy đo thời gian phản hồi trên chính bộ case của bạn, tương tự như cách bạn chấm điểm ở đây.

## Lower the cost of running the eval
## Giảm chi phí chạy eval

> **EN:**
> Those five steps give you a model, and there's one more way to lower what the eval itself costs. Nobody waits on an eval's answers, so you can send it through the [Batch API](https://platform.claude.com/docs/en/build-with-claude/batch-processing), which processes requests asynchronously. **The Batch API runs the same models at [half the price on input and output tokens](https://platform.claude.com/docs/en/about-claude/pricing#batch-processing).**

**VI:** Năm bước trên giúp bạn chọn được model phù hợp, và còn một cách nữa để giảm chi phí cho chính quá trình chạy eval. Không ai ngồi chờ trực tiếp kết quả của một eval, nên bạn có thể gửi nó qua [Batch API](https://platform.claude.com/docs/en/build-with-claude/batch-processing) để xử lý bất đồng bộ. **Batch API chạy cùng các model đó với [mức giá chỉ bằng một nửa cho cả input token và output token](https://platform.claude.com/docs/en/about-claude/pricing#batch-processing).**

> **EN:**
> When you compare models, don't mix batch rates and standard rates in one comparison. Work out every model's cost at batch rates, or every model's cost at standard rates.

**VI:** Khi so sánh các model, đừng trộn lẫn giá batch và giá tiêu chuẩn trong cùng một phép so sánh. Hãy tính chi phí của mọi model theo giá batch, hoặc tất cả theo giá tiêu chuẩn.

## The bottom line
## Tóm lại

> **EN:**
> - Set your accuracy floor first, from what a wrong answer would cost you.

**VI:** - Đặt ngưỡng độ chính xác trước tiên, dựa trên thiệt hại mà một câu trả lời sai gây ra cho bạn.

> **EN:**
> - Give every model the same cases, and drop any model that scores below the floor.

**VI:** - Chạy mọi model trên cùng bộ case, và loại bỏ bất kỳ model nào đạt điểm dưới ngưỡng.

> **EN:**
> - Take each call's cost from its `usage` block, then divide the run cost by the number of tasks the model completed.

**VI:** - Lấy chi phí của mỗi lần gọi từ khối `usage`, sau đó chia chi phí lượt chạy cho số tác vụ mà model hoàn thành.

> **EN:**
> - Of the models at or above the floor, pick the one whose cost per completed task is lowest.

**VI:** - Trong các model đạt từ ngưỡng trở lên, hãy chọn model có chi phí mỗi tác vụ hoàn thành thấp nhất.
