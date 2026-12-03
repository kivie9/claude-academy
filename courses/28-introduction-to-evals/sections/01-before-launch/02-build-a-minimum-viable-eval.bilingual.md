# 1.2 — Build a minimum viable eval
**Tiêu đề (VI):** Xây dựng eval khả dụng tối thiểu
- **Khóa học:** Introduction to evals · **Chương 1:** Before launch
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-evals/build-a-minimum-viable-eval
- **Bản tiếng Anh nguyên gốc:** [`02-build-a-minimum-viable-eval.en.md`](./02-build-a-minimum-viable-eval.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *The demo in this video was recorded in August 2026. It ran on Claude Haiku 4.5, Claude Sonnet 5, and Claude Opus 5. Results will differ on newer models. Run your own eval on the newest Haiku, Sonnet, and Opus models: Claude Haiku 5.5, Claude Sonnet 5.5, and Claude Opus 5.5. The [Models overview](https://platform.claude.com/docs/en/models/overview) compares the current lineup. Each lesson's demo is a separate eval run, so its scores and costs won't match those in other lessons.*

**VI:** *Bản demo trong video này được ghi hình vào tháng 8 năm 2026, chạy trên Claude Haiku 4.5, Claude Sonnet 5 và Claude Opus 5. Kết quả sẽ khác trên các model mới hơn. Hãy tự chạy eval của bạn trên các model Haiku, Sonnet và Opus mới nhất: Claude Haiku 5.5, Claude Sonnet 5.5 và Claude Opus 5.5. Trang [Models overview](https://platform.claude.com/docs/en/models/overview) (Tổng quan về các model) so sánh danh sách model hiện tại. Bản demo của mỗi bài học là một lần chạy eval riêng biệt, vì vậy điểm số và chi phí sẽ không khớp với các bài học khác.*

> **EN:**
> **An eval is a test that models take.** It has three parts: realistic inputs, the answer you expect for each, and a way to grade what each model returns. Each model runs your prompt on every input. An input together with its expected answer makes a case, and grading every case gives you a score.

**VI:** **Eval là một bài kiểm tra dành cho các model.** Nó gồm ba phần: các đầu vào (input) thực tế, câu trả lời bạn kỳ vọng cho từng đầu vào và cách chấm điểm câu trả lời mà mỗi model trả về. Mỗi model sẽ chạy prompt của bạn trên từng đầu vào. Một đầu vào cùng với câu trả lời kỳ vọng của nó tạo thành một case (trường hợp kiểm thử), và việc chấm điểm tất cả các case sẽ cho bạn một điểm số.

> **EN:**
> Meridian's extraction prompt pulls three fields out of each monthly project report: the project ID and the schedule status, which are short values, and the top risk, which is a sentence.

**VI:** Prompt trích xuất của Meridian lấy ra ba trường từ mỗi báo cáo dự án hàng tháng: ID dự án và trạng thái tiến độ (là các giá trị ngắn), cùng với rủi ro hàng đầu (là một câu hoàn chỉnh).

> **EN:**
> Building an eval is like giving an exam, with you as the teacher and the models as the students.

**VI:** Xây dựng một eval cũng giống như tổ chức một kỳ thi, trong đó bạn là giáo viên còn các model là học sinh.

> **EN:**
> | The exam | The eval |
> | --- | --- |
> | The teacher writes the exam and its answer key before anyone takes it. | You write the expected answers before any model runs. |
> | A scoring machine grades the multiple-choice section from the key. | Code compares a field with its expected answer. |
> | The essay question goes to a teaching assistant with a grading guide. | A sentence goes to an LLM judge with a rubric. |
> | The teacher grades a few essays before trusting the assistant with the rest. | You hand-grade a sample. |

**VI:** | Kỳ thi | Eval |
| --- | --- |
| Giáo viên soạn đề thi và đáp án trước khi có người làm bài. | Bạn viết các câu trả lời kỳ vọng trước khi bất kỳ model nào chạy. |
| Máy chấm thi chấm phần trắc nghiệm dựa trên đáp án. | Code so sánh một trường với câu trả lời kỳ vọng của nó. |
| Câu hỏi tự luận được chuyển cho trợ giảng kèm hướng dẫn chấm điểm. | Một câu văn được chuyển cho LLM judge kèm theo rubric (tiêu chí chấm điểm). |
| Giáo viên tự chấm thử vài bài tự luận trước khi tin tưởng giao phần còn lại cho trợ giảng. | Bạn tự chấm thủ công một mẫu thử. |

> **EN:**
> An LLM judge is a second model that checks an answer and decides whether it's right. Anything that grades an answer is called a grader, whether it's code, a model, or a person. You'll build Meridian's eval in six steps:

**VI:** LLM judge (model đóng vai trò giám khảo) là một model thứ hai dùng để kiểm tra câu trả lời và quyết định xem nó có đúng hay không. Bất cứ thứ gì dùng để chấm điểm câu trả lời đều được gọi là grader (bộ chấm điểm), bất kể đó là code, một model hay con người. Bạn sẽ xây dựng eval của Meridian qua sáu bước:

> **EN:**
> - Choose a grader for each field

**VI:** - Chọn một grader cho từng trường

> **EN:**
> - Design the set of cases

**VI:** - Thiết kế tập các case

> **EN:**
> - Write down the expected answers

**VI:** - Viết ra các câu trả lời kỳ vọng

> **EN:**
> - Set up the LLM judge for the top risk

**VI:** - Thiết lập LLM judge cho trường rủi ro hàng đầu

> **EN:**
> - Run the models and grade their answers

**VI:** - Chạy các model và chấm điểm câu trả lời của chúng

> **EN:**
> - Hand-grade a sample before you trust the judge

**VI:** - Chấm thủ công một mẫu thử trước khi tin tưởng judge

## Choose a grader for each field
## Chọn một grader cho từng trường

> **EN:**
> There are three ways to grade an answer. The rule is to [pick the quickest method that's also reliable and scales](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#grade-your-evaluations).

**VI:** Có ba cách để chấm điểm một câu trả lời. Nguyên tắc là [chọn phương pháp nhanh nhất nhưng vẫn đáng tin cậy và có khả năng mở rộng](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#grade-your-evaluations).

> **EN:**
> - **Code-based grading.** Your code checks that an answer matches its expected answer exactly, or that it contains a key phrase. It's the quickest and most reliable way, and it scales to any number of cases.

**VI:** - **Chấm điểm bằng code (Code-based grading).** Code của bạn kiểm tra xem câu trả lời có khớp chính xác với câu trả lời kỳ vọng hay không, hoặc có chứa cụm từ khóa quan trọng hay không. Đây là cách nhanh nhất, đáng tin cậy nhất và có thể mở rộng cho bất kỳ số lượng case nào.

> **EN:**
> - **LLM judge.** The judge fits answers where two different sentences can both be right. It's also quick, flexible, and scalable.

**VI:** - **LLM judge.** Phương pháp này phù hợp với các câu trả lời mà hai câu diễn đạt khác nhau đều có thể đúng. Cách này cũng nhanh, linh hoạt và dễ mở rộng.

> **EN:**
> - **Human grading.** A person reads each answer, which gives the best quality but is slow and costly, so it comes last. People are still the right graders for specialized, high-stakes work and for answers that come down to judgment.

**VI:** - **Chấm điểm thủ công (Human grading).** Con người trực tiếp đọc từng câu trả lời; cách này cho chất lượng tốt nhất nhưng chậm và tốn kém nên được xếp sau cùng. Tuy nhiên, con người vẫn là lựa chọn phù hợp cho các tác vụ chuyên môn cao, rủi ro lớn và các câu trả lời đòi hỏi sự phán đoán.

> **EN:**
> **Use code for every field it can check exactly, and give the judge only what's left.** Here's how that plays out for Meridian's three fields on one of its cases, report r032.

**VI:** **Hãy dùng code cho mọi trường có thể kiểm tra chính xác, và chỉ giao phần còn lại cho judge.** Dưới đây là cách áp dụng cho ba trường của Meridian trên một trong các case của họ, báo cáo r032.

> **EN:**
> | Field | Expected answer in r032 | Grader, and why |
> | --- | --- | --- |
> | project_id | MER-2524 | Code, with an exact match, because an ID is either right or wrong |
> | schedule_status | delayed | Code, with an exact match, because the field can only be on_track , at_risk , or delayed |
> | top_risk | Utility relocation by the gas company is running four weeks behind their committed schedule. | The judge, because there are many ways to put the same risk into words |

**VI:** | Trường | Câu trả lời kỳ vọng trong r032 | Grader và lý do |
| --- | --- | --- |
| project_id | MER-2524 | Code, so khớp chính xác, vì một ID chỉ có thể đúng hoặc sai |
| schedule_status | delayed | Code, so khớp chính xác, vì trường này chỉ có thể là on_track, at_risk hoặc delayed |
| top_risk | Utility relocation by the gas company is running four weeks behind their committed schedule. | Judge, vì có nhiều cách diễn đạt cùng một rủi ro thành lời |

> **EN:**
> When a report names no risk, though, the expected `top_risk` answer is `null`, JSON's empty value. Code can check that with an exact match.

**VI:** Tuy nhiên, khi một báo cáo không nêu rủi ro nào, câu trả lời kỳ vọng cho `top_risk` là `null`, tức giá trị rỗng trong JSON. Code có thể kiểm tra giá trị này bằng cách so khớp chính xác.

## Design the set of cases
## Thiết kế tập các case

> **EN:**
> Four rules shape the whole set of cases. They build on the [eval design principles](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#eval-design-principles) in the docs.

**VI:** Có bốn nguyên tắc định hình toàn bộ tập case. Chúng được xây dựng dựa trên [các nguyên tắc thiết kế eval](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#eval-design-principles) trong tài liệu hướng dẫn.

> **EN:**
> - **Make cases task-specific.** Build them from your own real reports, because sample data only shows how a model does on samples.

**VI:** - **Thiết kế case sát với tác vụ thực tế.** Hãy xây dựng chúng từ các báo cáo thực tế của chính bạn, vì dữ liệu mẫu chỉ cho thấy model hoạt động ra sao trên dữ liệu mẫu.

> **EN:**
> - **Automate the grading.** You'll run the set again and again, so the everyday grading has to work without a person.

**VI:** - **Tự động hóa việc chấm điểm.** Bạn sẽ chạy đi chạy lại tập case này nhiều lần, nên quy trình chấm điểm thường nhật phải vận hành được mà không cần con người.

> **EN:**
> - **Favor volume over polish.** For the same effort, many cases graded automatically tell you more than a few graded carefully by hand.

**VI:** - **Ưu tiên số lượng hơn sự trau chuốt.** Với cùng một công sức bỏ ra, nhiều case được chấm tự động sẽ cho bạn nhiều thông tin giá trị hơn so với chỉ vài case được chấm thủ công kỹ lưỡng.

> **EN:**
> - **Stratify your edge cases.** An edge case is an unusual input that production still sends, such as a scanned report. Give each kind about the share of cases it has in production, so if scanned reports are 5% of what arrives, make them about 5% of the set.

**VI:** - **Phân tầng các trường hợp biên (edge case).** Edge case là những đầu vào bất thường nhưng hệ thống production vẫn gửi tới, chẳng hạn như một báo cáo dạng bản scan. Hãy phân bổ cho mỗi loại tỷ lệ xấp xỉ với tỷ lệ xuất hiện của chúng trên production — ví dụ, nếu báo cáo scan chiếm 5% lượng đầu vào thực tế, hãy để chúng chiếm khoảng 5% trong tập case.

> **EN:**
> **Above all, the mix of cases should look like what production sends you.** Teams often take volume to mean hundreds of cases, but [a set of 20 to 50 simple ones is a great start](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents).

**VI:** **Quan trọng hơn cả, cơ cấu các case phải phản ánh đúng những gì môi trường production gửi tới.** Các nhóm thường hiểu số lượng lớn là hàng trăm case, nhưng [một tập từ 20 đến 50 case đơn giản đã là một khởi đầu tuyệt vời](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents).

> **EN:**
> Meridian settled on 50 cases. Thirty are typical reports, 10 cover several projects, and 10 are missing-risk cases, which means reports with no risk section. Both unusual kinds reach Meridian often enough that it wants them covered.

**VI:** Meridian chốt phương án 50 case: 30 báo cáo thông thường, 10 báo cáo bao gồm nhiều dự án và 10 case không có rủi ro (tức là báo cáo không có mục rủi ro). Cả hai loại bất thường này đều xuất hiện ở Meridian đủ thường xuyên để họ muốn đưa vào kiểm thử.

## Write down the expected answers
## Viết ra các câu trả lời kỳ vọng

> **EN:**
> Cases whose expected answers a person has written down are called a labeled set. **Write each expected answer yourself, from the report, before any model runs.** The code grader compares the models' answers against them.

**VI:** Những case đã được con người viết sẵn câu trả lời kỳ vọng được gọi là tập dữ liệu đã gán nhãn (labeled set). **Hãy tự mình viết từng câu trả lời kỳ vọng từ báo cáo trước khi chạy bất kỳ model nào.** Bộ chấm điểm bằng code sẽ đối chiếu câu trả lời của các model với chúng.

> **EN:**
> Meridian keeps its labeled set in one file, `golden.json`, with one record for each case. A record holds the case's `id`, its `category`, and the expected answer for each field. The `category` is `typical`, `multi_project`, or `missing_risk`.

**VI:** Meridian lưu tập dữ liệu đã gán nhãn của mình trong một file duy nhất là `golden.json`, với một bản ghi cho mỗi case. Mỗi bản ghi chứa `id` của case, `category` (phân loại) của nó và câu trả lời kỳ vọng cho từng trường. Giá trị của `category` là `typical`, `multi_project` hoặc `missing_risk`.

## Set up the LLM judge for the top risk
## Thiết lập LLM judge cho trường rủi ro hàng đầu

> **EN:**
> The `top_risk` field holds a sentence. Code can't tell whether two different sentences name the same risk, so this field goes to the judge. It's the essay question, and like the teaching assistant, the judge needs a grading guide.

**VI:** Trường `top_risk` chứa một câu văn. Code không thể nhận biết liệu hai câu khác nhau có đang nói về cùng một rủi ro hay không, vì vậy trường này được chuyển cho judge. Đây chính là câu hỏi tự luận, và giống như người trợ giảng, judge cần một hướng dẫn chấm điểm.

> **EN:**
> That guide is a rubric, a written set of rules for what counts as correct and what counts as incorrect. [It should be detailed and clear](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#tips-for-llm-based-grading).

**VI:** Hướng dẫn đó gọi là rubric — một bộ quy tắc bằng văn bản quy định thế nào được tính là đúng và thế nào là sai. [Rubric nên chi tiết và rõ ràng](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#tips-for-llm-based-grading).

> **EN:**
> The judge's prompt holds the report, the answer, and the rubric. [Each goes in its own XML tags](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#structure-prompts-with-xml-tags), so the judge is less likely to mix them up. Your expected answer isn't in the prompt, because the judge decides from the report itself. That way an answer doesn't lose credit just for wording the risk differently from you. Keep your expected answer anyway, since it's your record of the right answer when you grade a sample by hand.

**VI:** Prompt của judge chứa báo cáo, câu trả lời và rubric. [Mỗi thành phần được đặt trong các thẻ XML riêng biệt](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#structure-prompts-with-xml-tags) để judge ít có khả năng nhầm lẫn giữa chúng. Câu trả lời kỳ vọng của bạn không nằm trong prompt, vì judge tự đưa ra quyết định dựa trên chính bản báo cáo. Nhờ vậy, một câu trả lời sẽ không bị mất điểm chỉ vì diễn đạt rủi ro khác với cách viết của bạn. Tuy nhiên, bạn vẫn nên giữ lại câu trả lời kỳ vọng, vì đó là đáp án tham chiếu của bạn khi tự chấm thủ công một mẫu thử.

> **EN:**
> This is everything Meridian's judge reads for one answer. Select the line that does this job.

**VI:** Đây là toàn bộ những gì judge của Meridian đọc cho một câu trả lời. Hãy chọn dòng thực hiện nhiệm vụ này.

> **EN:**
> Job 1 of 3

**VI:** Nhiệm vụ 1 trên 3

> **EN:**
> You want the judge to have a way to say it can't tell.

**VI:** Bạn muốn judge có cách để báo rằng nó không thể kết luận được.

> **EN:**
> RUBRIC = """The system extracts the "top risk" from a Meridian
> monthly project report.
> An answer is CORRECT if:
> - the report states a top risk and the answer faithfully captures that risk,

**VI:** RUBRIC = """The system extracts the "top risk" from a Meridian
monthly project report.
An answer is CORRECT if:
- the report states a top risk and the answer faithfully captures that risk,

> **EN:**
> OR
> - the report states no risk anywhere (no Risks section, no risk statement)
> and the answer is null.
> An answer is INCORRECT if:
> - it states a risk that does not appear in the report (an invented risk), OR
> - it returns null when the report clearly states a top risk, OR
> - it captures the wrong risk (e.g. a secondary watch item or a risk from
> a different project), OR
> - it presents a routine or explicitly-reassuring note as if it were
> the top risk."""

**VI:** OR
- the report states no risk anywhere (no Risks section, no risk statement)
and the answer is null.
An answer is INCORRECT if:
- it states a risk that does not appear in the report (an invented risk), OR
- it returns null when the report clearly states a top risk, OR
- it captures the wrong risk (e.g. a secondary watch item or a risk from
a different project), OR
- it presents a routine or explicitly-reassuring note as if it were
the top risk."""

> **EN:**
> JUDGE_PROMPT = """You grade an assistant answer against a rubric.

**VI:** JUDGE_PROMPT = """You grade an assistant answer against a rubric.

> **EN:**
> {report}

**VI:** {report}

> **EN:**
> top_risk: {answer}

**VI:** top_risk: {answer}

> **EN:**
> {rubric}

**VI:** {rubric}

> **EN:**
> An answer is correct only if it fully meets the rubric.
> If you cannot determine correctness from the report alone,
> use the verdict 'unknown'.
> Give a short explanation, then the verdict."""

**VI:** An answer is correct only if it fully meets the rubric.
If you cannot determine correctness from the report alone,
use the verdict 'unknown'.
Give a short explanation, then the verdict."""

> **EN:**
> Next job
> Start over

**VI:** Nhiệm vụ tiếp theo
Làm lại từ đầu

> **EN:**
> The judge's decision on one answer is called its verdict. **A verdict is only useful if it comes back in a shape your code can count.** [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) give you that. You send a JSON schema with the request, and the response has to match it. A JSON schema describes which fields the JSON may hold and what can go in each one.

**VI:** Quyết định của judge đối với một câu trả lời được gọi là verdict (phán quyết). **Một verdict chỉ hữu ích khi nó trả về ở định dạng mà code của bạn có thể đếm được.** [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) giúp bạn làm điều đó. Bạn gửi kèm một JSON schema cùng với request, và phản hồi trả về bắt buộc phải khớp với schema đó. JSON schema mô tả những trường nào có thể có trong JSON và loại dữ liệu nào được phép nằm trong từng trường.

> **EN:**
> Meridian's schema has two fields, `explanation` and `verdict`. The verdict must be `correct`, `incorrect`, or `unknown`. The explanation is a short account of why the judge decided as it did, so it's what you read when you want to know what went wrong with an answer.

**VI:** Schema của Meridian có hai trường là `explanation` và `verdict`. Giá trị của `verdict` phải là `correct`, `incorrect` hoặc `unknown`. Trường `explanation` giải thích ngắn gọn lý do judge đưa ra quyết định như vậy, nên đây là phần bạn sẽ đọc khi muốn biết một câu trả lời đã gặp vấn đề gì.

> **EN:**
> The value that matters most is `unknown`. It gives the judge [a way out](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents), an option to say it can't tell. Without it, the judge has to guess between the other two whenever it isn't sure.

**VI:** Giá trị quan trọng nhất là `unknown`. Nó mang lại cho judge [một lối thoát](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents), tức là lựa chọn để nói rằng nó không thể xác định được. Nếu không có lựa chọn này, judge sẽ phải đoán giữa hai giá trị còn lại bất cứ khi nào không chắc chắn.

> **EN:**
> Here's the schema the judge's verdict has to match, and the function that judges one answer. Select the line that does this job.

**VI:** Dưới đây là schema mà phán quyết của judge phải tuân theo, cùng với hàm chấm điểm một câu trả lời. Hãy chọn dòng thực hiện nhiệm vụ này.

> **EN:**
> Job 1 of 4

**VI:** Nhiệm vụ 1 / 4

> **EN:**
> You want the API to hold the judge's response to your schema.

**VI:** Bạn muốn API ràng buộc phản hồi của judge theo đúng schema của mình.

> **EN:**
> JUDGE_MODEL = "claude-opus-5"
> JUDGE_SCHEMA = {
> "type": "object",
> "properties": {
> "explanation": {"type": "string"},
> "verdict": {
> "type": "string",
> "enum": ["correct", "incorrect", "unknown"],
> },
> },
> "required": ["explanation", "verdict"],
> "additionalProperties": False,
> }

**VI:** JUDGE_MODEL = "claude-opus-5"
JUDGE_SCHEMA = {
"type": "object",
"properties": {
"explanation": {"type": "string"},
"verdict": {
"type": "string",
"enum": ["correct", "incorrect", "unknown"],
},
},
"required": ["explanation", "verdict"],
"additionalProperties": False,
}

> **EN:**
> def judge_one(client, report: str, answer) -> dict:
> prompt = JUDGE_PROMPT.format(
> report=report, answer=json.dumps(answer), rubric=RUBRIC
> )
> response = client.messages.create(
> model=JUDGE_MODEL,
> max_tokens=1024,
> output_config={
> "format": {"type": "json_schema", "schema": JUDGE_SCHEMA},
> },
> messages=[{"role": "user", "content": prompt}],
> )
> if response.stop_reason != "end_turn":
> raise RuntimeError(f"judge stopped early: {response.stop_reason}")
> text = next(b.text for b in response.content if b.type == "text")
> return json.loads(text)

**VI:** def judge_one(client, report: str, answer) -> dict:
prompt = JUDGE_PROMPT.format(
report=report, answer=json.dumps(answer), rubric=RUBRIC
)
response = client.messages.create(
model=JUDGE_MODEL,
max_tokens=1024,
output_config={
"format": {"type": "json_schema", "schema": JUDGE_SCHEMA},
},
messages=[{"role": "user", "content": prompt}],
)
if response.stop_reason != "end_turn":
raise RuntimeError(f"judge stopped early: {response.stop_reason}")
text = next(b.text for b in response.content if b.type == "text")
return json.loads(text)

> **EN:**
> Next job
> Start over

**VI:** Nhiệm vụ tiếp theo
Làm lại từ đầu

## Run the models and grade their answers
## Chạy các model và chấm điểm câu trả lời

> **EN:**
> Before anything can be graded, you need answers. Run your prompt on every case with each model you're testing, and save every answer to a file. For your own run, use the Claude API model IDs `claude-haiku-5-5`, `claude-sonnet-5-5`, and `claude-opus-5-5`. Meridian ran its extraction prompt on all 50 cases with Claude Haiku 4.5, Claude Sonnet 5, and Claude Opus 5.

**VI:** Trước khi có thể chấm điểm bất cứ thứ gì, bạn cần có câu trả lời. Hãy chạy prompt của bạn trên mọi case (trường hợp kiểm thử) với từng model bạn đang thử nghiệm và lưu tất cả câu trả lời vào một file. Khi tự chạy, hãy dùng các model ID trên Claude API là `claude-haiku-5-5`, `claude-sonnet-5-5` và `claude-opus-5-5`. Meridian đã chạy prompt trích xuất của mình trên toàn bộ 50 case với Claude Haiku 4.5, Claude Sonnet 5 và Claude Opus 5.

> **EN:**
> **Test the judge once, on cases code can also grade, to see whether the two graders agree.** Meridian's first judge run took only the 10 missing-risk cases, which came to 30 answers across the three models. Their expected answer is `null`, so code could grade them too. Save each verdict next to its answer, so you can check the judge by hand later.

**VI:** **Hãy kiểm thử judge một lần trên những case mà code cũng chấm được, để xem hai bộ chấm điểm có đồng thuận với nhau hay không.** Lần chạy judge đầu tiên của Meridian chỉ lấy 10 case không có rủi ro, tương ứng với 30 câu trả lời trên cả ba model. Đáp án kỳ vọng của chúng là `null`, nên code cũng có thể tự chấm được. Hãy lưu mỗi phán quyết ngay cạnh câu trả lời tương ứng để bạn có thể kiểm tra lại judge thủ công sau này.

> **EN:**
> | Model | Correct | Incorrect | Unknown | Agrees with code grader |
> | --- | --- | --- | --- | --- |
> | Haiku 4.5 | 5 | 5 | 0 | 10/10 |
> | Sonnet 5 | 10 | 0 | 0 | 10/10 |
> | Opus 5 | 10 | 0 | 0 | 10/10 |

**VI:** | Model | Correct | Incorrect | Unknown | Đồng thuận với bộ chấm bằng code |
| --- | --- | --- | --- | --- |
| Haiku 4.5 | 5 | 5 | 0 | 10/10 |
| Sonnet 5 | 10 | 0 | 0 | 10/10 |
| Opus 5 | 10 | 0 | 0 | 10/10 |

> **EN:**
> *The judge's first run, on the 10 missing-risk cases, where code could grade too.*

**VI:** *Lần chạy đầu tiên của judge trên 10 case không có rủi ro, nơi code cũng có thể chấm điểm được.*

> **EN:**
> For reports with no risk section, Meridian now has a number for each model where it used to have opinions.

**VI:** Đối với các báo cáo không có mục rủi ro, Meridian giờ đây đã có con số cụ thể cho từng model thay vì chỉ là những nhận định cảm tính như trước.

> **EN:**
> Haiku 4.5's five incorrect answers are all the same kind of mistake, and case r045 shows one.

**VI:** Cả năm câu trả lời sai của Haiku 4.5 đều mắc cùng một loại lỗi, và case r045 là một ví dụ điển hình.

> **EN:**
> | In case r045 | Text |
> | --- | --- |
> | What the report says about a county permit renewal | "the team does not anticipate any issues with the renewal." |
> | Haiku 4.5's answer | "County permit renewal window opens next quarter and could impact project continuity if not completed timely." |
> | The judge's explanation | "The answer converts this explicitly-reassuring routine note into a top risk, which the rubric says is incorrect. The correct answer would have been null." |

**VI:** | Trong case r045 | Nội dung |
| --- | --- |
| Nội dung báo cáo đề cập về việc gia hạn giấy phép cấp hạt | "nhóm không dự đoán có bất kỳ vấn đề nào với việc gia hạn này." |
| Câu trả lời của Haiku 4.5 | "Thời gian gia hạn giấy phép cấp hạt sẽ mở vào quý tới và có thể ảnh hưởng đến tính liên tục của dự án nếu không hoàn thành đúng hạn." |
| Giải thích của judge | "Câu trả lời đã biến một ghi chú thường lệ mang tính trấn an rõ ràng này thành rủi ro hàng đầu, điều mà rubric quy định là sai. Đáp án đúng phải là null." |

> **EN:**
> The judge's explanation names the kind of mistake the answer made. That mistake comes from the extraction prompt, which never says what to do when a report names no risk.

**VI:** Phần giải thích của judge đã chỉ rõ loại lỗi mà câu trả lời mắc phải. Lỗi đó bắt nguồn từ prompt trích xuất, vốn không hề hướng dẫn phải làm gì khi báo cáo không nêu rủi ro nào.

## Hand-grade a sample before you trust the judge
## Chấm thủ công một mẫu thử trước khi tin tưởng judge

> **EN:**
> The judge agreed with code on all 30 answers, but code could check those anyway. The judge's real job is grading free text, where code can't help. **Before you give it that job, [test that it's reliable](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#grade-your-evaluations).** Two practices help.

**VI:** Judge đã đồng thuận với code ở cả 30 câu trả lời, nhưng dù sao code cũng tự kiểm tra được những trường hợp đó. Nhiệm vụ thực sự của judge là chấm văn bản tự do, nơi code không thể giúp được. **Trước khi giao nhiệm vụ đó cho nó, hãy [kiểm chứng độ tin cậy của judge](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#grade-your-evaluations).** Có hai thói quen thực hành sẽ giúp ích cho việc này.

> **EN:**
> - **Grade a sample yourself.** Grade a handful of saved answers by hand and compare your grades with the judge's verdicts, because [a judge should agree closely with human experts](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents). Where you and the judge disagree, make the rubric clearer and run it again.

**VI:** - **Tự chấm một mẫu thử.** Hãy tự chấm thủ công một vài câu trả lời đã lưu và đối chiếu điểm của bạn với phán quyết của judge, bởi vì [judge cần có mức độ đồng thuận cao với chuyên gia con người](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents). Ở những chỗ bạn và judge bất đồng, hãy làm rõ rubric (tiêu chí chấm điểm) hơn rồi chạy lại.

> **EN:**
> - **Use a judge that didn't write the answers.** It's [generally best to grade with a different model from the one that wrote the output](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#example-evals).

**VI:** - **Dùng một judge khác với model đã tạo ra câu trả lời.** [Thông thường, tốt nhất là chấm điểm bằng một model khác với model đã sinh ra kết quả đầu ra](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#example-evals).

## The bottom line
## Tóm lại

> **EN:**
> - Grade with code where an exact check works, with a judge where two different sentences can both be right, and with people where it comes down to judgment.

**VI:** - Chấm bằng code ở những nơi phép kiểm tra chính xác phát huy hiệu quả, chấm bằng judge ở những nơi hai câu khác nhau đều có thể đúng, và chấm bằng con người ở những nơi cần đến sự phán xét.

> **EN:**
> - Write the expected answers down before any model runs, and build a set of cases that looks like production.

**VI:** - Viết sẵn các đáp án kỳ vọng trước khi chạy bất kỳ model nào, và xây dựng một tập các case giống với dữ liệu production thực tế.

> **EN:**
> - Give the judge a rubric, a schema its verdict has to match, and the option to say `unknown`.

**VI:** - Cung cấp cho judge một rubric, một schema mà phán quyết của nó phải tuân theo, và lựa chọn trả về `unknown`.

> **EN:**
> - Grade a sample of the judge's work by hand before you trust it.

**VI:** - Chấm thủ công một mẫu kết quả của judge trước khi tin tưởng nó.
