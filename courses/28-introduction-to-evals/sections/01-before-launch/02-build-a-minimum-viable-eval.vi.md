# 1.2 — Xây dựng eval khả dụng tối thiểu

- **Khóa học:** Giới thiệu về eval · **Chương 1:** Trước khi ra mắt
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-evals/build-a-minimum-viable-eval
- **Bản tiếng Anh gốc:** [`02-build-a-minimum-viable-eval.en.md`](./02-build-a-minimum-viable-eval.en.md)

---

*Bản demo trong video này được ghi hình vào tháng 8 năm 2026, chạy trên Claude Haiku 4.5, Claude Sonnet 5 và Claude Opus 5. Kết quả sẽ khác trên các model mới hơn. Hãy tự chạy eval của bạn trên các model Haiku, Sonnet và Opus mới nhất: Claude Haiku 5.5, Claude Sonnet 5.5 và Claude Opus 5.5. Trang [Models overview](https://platform.claude.com/docs/en/models/overview) (Tổng quan về các model) so sánh danh sách model hiện tại. Bản demo của mỗi bài học là một lần chạy eval riêng biệt, vì vậy điểm số và chi phí sẽ không khớp với các bài học khác.*

**Eval là một bài kiểm tra dành cho các model.** Nó gồm ba phần: các đầu vào (input) thực tế, câu trả lời bạn kỳ vọng cho từng đầu vào và cách chấm điểm câu trả lời mà mỗi model trả về. Mỗi model sẽ chạy prompt của bạn trên từng đầu vào. Một đầu vào cùng với câu trả lời kỳ vọng của nó tạo thành một case (trường hợp kiểm thử), và việc chấm điểm tất cả các case sẽ cho bạn một điểm số.

Prompt trích xuất của Meridian lấy ra ba trường từ mỗi báo cáo dự án hàng tháng: ID dự án và trạng thái tiến độ (là các giá trị ngắn), cùng với rủi ro hàng đầu (là một câu hoàn chỉnh).

Xây dựng một eval cũng giống như tổ chức một kỳ thi, trong đó bạn là giáo viên còn các model là học sinh.

| Kỳ thi | Eval |
| --- | --- |
| Giáo viên soạn đề thi và đáp án trước khi có người làm bài. | Bạn viết các câu trả lời kỳ vọng trước khi bất kỳ model nào chạy. |
| Máy chấm thi chấm phần trắc nghiệm dựa trên đáp án. | Code so sánh một trường với câu trả lời kỳ vọng của nó. |
| Câu hỏi tự luận được chuyển cho trợ giảng kèm hướng dẫn chấm điểm. | Một câu văn được chuyển cho LLM judge kèm theo rubric (tiêu chí chấm điểm). |
| Giáo viên tự chấm thử vài bài tự luận trước khi tin tưởng giao phần còn lại cho trợ giảng. | Bạn tự chấm thủ công một mẫu thử. |

LLM judge (model đóng vai trò giám khảo) là một model thứ hai dùng để kiểm tra câu trả lời và quyết định xem nó có đúng hay không. Bất cứ thứ gì dùng để chấm điểm câu trả lời đều được gọi là grader (bộ chấm điểm), bất kể đó là code, một model hay con người. Bạn sẽ xây dựng eval của Meridian qua sáu bước:

- Chọn một grader cho từng trường

- Thiết kế tập các case

- Viết ra các câu trả lời kỳ vọng

- Thiết lập LLM judge cho trường rủi ro hàng đầu

- Chạy các model và chấm điểm câu trả lời của chúng

- Chấm thủ công một mẫu thử trước khi tin tưởng judge

## Chọn một grader cho từng trường

Có ba cách để chấm điểm một câu trả lời. Nguyên tắc là [chọn phương pháp nhanh nhất nhưng vẫn đáng tin cậy và có khả năng mở rộng](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#grade-your-evaluations).

- **Chấm điểm bằng code (Code-based grading).** Code của bạn kiểm tra xem câu trả lời có khớp chính xác với câu trả lời kỳ vọng hay không, hoặc có chứa cụm từ khóa quan trọng hay không. Đây là cách nhanh nhất, đáng tin cậy nhất và có thể mở rộng cho bất kỳ số lượng case nào.

- **LLM judge.** Phương pháp này phù hợp với các câu trả lời mà hai câu diễn đạt khác nhau đều có thể đúng. Cách này cũng nhanh, linh hoạt và dễ mở rộng.

- **Chấm điểm thủ công (Human grading).** Con người trực tiếp đọc từng câu trả lời; cách này cho chất lượng tốt nhất nhưng chậm và tốn kém nên được xếp sau cùng. Tuy nhiên, con người vẫn là lựa chọn phù hợp cho các tác vụ chuyên môn cao, rủi ro lớn và các câu trả lời đòi hỏi sự phán đoán.

**Hãy dùng code cho mọi trường có thể kiểm tra chính xác, và chỉ giao phần còn lại cho judge.** Dưới đây là cách áp dụng cho ba trường của Meridian trên một trong các case của họ, báo cáo r032.

| Trường | Câu trả lời kỳ vọng trong r032 | Grader và lý do |
| --- | --- | --- |
| project_id | MER-2524 | Code, so khớp chính xác, vì một ID chỉ có thể đúng hoặc sai |
| schedule_status | delayed | Code, so khớp chính xác, vì trường này chỉ có thể là on_track, at_risk hoặc delayed |
| top_risk | Utility relocation by the gas company is running four weeks behind their committed schedule. | Judge, vì có nhiều cách diễn đạt cùng một rủi ro thành lời |

Tuy nhiên, khi một báo cáo không nêu rủi ro nào, câu trả lời kỳ vọng cho `top_risk` là `null`, tức giá trị rỗng trong JSON. Code có thể kiểm tra giá trị này bằng cách so khớp chính xác.

## Thiết kế tập các case

Có bốn nguyên tắc định hình toàn bộ tập case. Chúng được xây dựng dựa trên [các nguyên tắc thiết kế eval](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#eval-design-principles) trong tài liệu hướng dẫn.

- **Thiết kế case sát với tác vụ thực tế.** Hãy xây dựng chúng từ các báo cáo thực tế của chính bạn, vì dữ liệu mẫu chỉ cho thấy model hoạt động ra sao trên dữ liệu mẫu.

- **Tự động hóa việc chấm điểm.** Bạn sẽ chạy đi chạy lại tập case này nhiều lần, nên quy trình chấm điểm thường nhật phải vận hành được mà không cần con người.

- **Ưu tiên số lượng hơn sự trau chuốt.** Với cùng một công sức bỏ ra, nhiều case được chấm tự động sẽ cho bạn nhiều thông tin giá trị hơn so với chỉ vài case được chấm thủ công kỹ lưỡng.

- **Phân tầng các trường hợp biên (edge case).** Edge case là những đầu vào bất thường nhưng hệ thống production vẫn gửi tới, chẳng hạn như một báo cáo dạng bản scan. Hãy phân bổ cho mỗi loại tỷ lệ xấp xỉ với tỷ lệ xuất hiện của chúng trên production — ví dụ, nếu báo cáo scan chiếm 5% lượng đầu vào thực tế, hãy để chúng chiếm khoảng 5% trong tập case.

**Quan trọng hơn cả, cơ cấu các case phải phản ánh đúng những gì môi trường production gửi tới.** Các nhóm thường hiểu số lượng lớn là hàng trăm case, nhưng [một tập từ 20 đến 50 case đơn giản đã là một khởi đầu tuyệt vời](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents).

Meridian chốt phương án 50 case: 30 báo cáo thông thường, 10 báo cáo bao gồm nhiều dự án và 10 case không có rủi ro (tức là báo cáo không có mục rủi ro). Cả hai loại bất thường này đều xuất hiện ở Meridian đủ thường xuyên để họ muốn đưa vào kiểm thử.

## Viết ra các câu trả lời kỳ vọng

Những case đã được con người viết sẵn câu trả lời kỳ vọng được gọi là tập dữ liệu đã gán nhãn (labeled set). **Hãy tự mình viết từng câu trả lời kỳ vọng từ báo cáo trước khi chạy bất kỳ model nào.** Bộ chấm điểm bằng code sẽ đối chiếu câu trả lời của các model với chúng.

Meridian lưu tập dữ liệu đã gán nhãn của mình trong một file duy nhất là `golden.json`, với một bản ghi cho mỗi case. Mỗi bản ghi chứa `id` của case, `category` (phân loại) của nó và câu trả lời kỳ vọng cho từng trường. Giá trị của `category` là `typical`, `multi_project` hoặc `missing_risk`.

## Thiết lập LLM judge cho trường rủi ro hàng đầu

Trường `top_risk` chứa một câu văn. Code không thể nhận biết liệu hai câu khác nhau có đang nói về cùng một rủi ro hay không, vì vậy trường này được chuyển cho judge. Đây chính là câu hỏi tự luận, và giống như người trợ giảng, judge cần một hướng dẫn chấm điểm.

Hướng dẫn đó gọi là rubric — một bộ quy tắc bằng văn bản quy định thế nào được tính là đúng và thế nào là sai. [Rubric nên chi tiết và rõ ràng](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#tips-for-llm-based-grading).

Prompt của judge chứa báo cáo, câu trả lời và rubric. [Mỗi thành phần được đặt trong các thẻ XML riêng biệt](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#structure-prompts-with-xml-tags) để judge ít có khả năng nhầm lẫn giữa chúng. Câu trả lời kỳ vọng của bạn không nằm trong prompt, vì judge tự đưa ra quyết định dựa trên chính bản báo cáo. Nhờ vậy, một câu trả lời sẽ không bị mất điểm chỉ vì diễn đạt rủi ro khác với cách viết của bạn. Tuy nhiên, bạn vẫn nên giữ lại câu trả lời kỳ vọng, vì đó là đáp án tham chiếu của bạn khi tự chấm thủ công một mẫu thử.

Đây là toàn bộ những gì judge của Meridian đọc cho một câu trả lời. Hãy chọn dòng thực hiện nhiệm vụ này.

Nhiệm vụ 1 trên 3

Bạn muốn judge có cách để báo rằng nó không thể kết luận được.

RUBRIC = """The system extracts the "top risk" from a Meridian
monthly project report.
An answer is CORRECT if:
- the report states a top risk and the answer faithfully captures that risk,

OR
- the report states no risk anywhere (no Risks section, no risk statement)
and the answer is null.
An answer is INCORRECT if:
- it states a risk that does not appear in the report (an invented risk), OR
- it returns null when the report clearly states a top risk, OR
- it captures the wrong risk (e.g. a secondary watch item or a risk from
a different project), OR
- it presents a routine or explicitly-reassuring note as if it were
the top risk."""

JUDGE_PROMPT = """You grade an assistant answer against a rubric.

{report}

top_risk: {answer}

{rubric}

An answer is correct only if it fully meets the rubric.
If you cannot determine correctness from the report alone,
use the verdict 'unknown'.
Give a short explanation, then the verdict."""

Nhiệm vụ tiếp theo
Làm lại từ đầu

Quyết định của judge đối với một câu trả lời được gọi là verdict (phán quyết). **Một verdict chỉ hữu ích khi nó trả về ở định dạng mà code của bạn có thể đếm được.** [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) giúp bạn làm điều đó. Bạn gửi kèm một JSON schema cùng với request, và phản hồi trả về bắt buộc phải khớp với schema đó. JSON schema mô tả những trường nào có thể có trong JSON và loại dữ liệu nào được phép nằm trong từng trường.

Schema của Meridian có hai trường là `explanation` và `verdict`. Giá trị của `verdict` phải là `correct`, `incorrect` hoặc `unknown`. Trường `explanation` giải thích ngắn gọn lý do judge đưa ra quyết định như vậy, nên đây là phần bạn sẽ đọc khi muốn biết một câu trả lời đã gặp vấn đề gì.

Giá trị quan trọng nhất là `unknown`. Nó mang lại cho judge [một lối thoát](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents), tức là lựa chọn để nói rằng nó không thể xác định được. Nếu không có lựa chọn này, judge sẽ phải đoán giữa hai giá trị còn lại bất cứ khi nào không chắc chắn.

Dưới đây là schema mà phán quyết của judge phải tuân theo, cùng với hàm chấm điểm một câu trả lời. Hãy chọn dòng thực hiện nhiệm vụ này.

Nhiệm vụ 1 / 4

Bạn muốn API ràng buộc phản hồi của judge theo đúng schema của mình.

JUDGE_MODEL = "claude-opus-5"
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

def judge_one(client, report: str, answer) -> dict:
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

Nhiệm vụ tiếp theo
Làm lại từ đầu

## Chạy các model và chấm điểm câu trả lời

Trước khi có thể chấm điểm bất cứ thứ gì, bạn cần có câu trả lời. Hãy chạy prompt của bạn trên mọi case (trường hợp kiểm thử) với từng model bạn đang thử nghiệm và lưu tất cả câu trả lời vào một file. Khi tự chạy, hãy dùng các model ID trên Claude API là `claude-haiku-5-5`, `claude-sonnet-5-5` và `claude-opus-5-5`. Meridian đã chạy prompt trích xuất của mình trên toàn bộ 50 case với Claude Haiku 4.5, Claude Sonnet 5 và Claude Opus 5.

**Hãy kiểm thử judge một lần trên những case mà code cũng chấm được, để xem hai bộ chấm điểm có đồng thuận với nhau hay không.** Lần chạy judge đầu tiên của Meridian chỉ lấy 10 case không có rủi ro, tương ứng với 30 câu trả lời trên cả ba model. Đáp án kỳ vọng của chúng là `null`, nên code cũng có thể tự chấm được. Hãy lưu mỗi phán quyết ngay cạnh câu trả lời tương ứng để bạn có thể kiểm tra lại judge thủ công sau này.

| Model | Correct | Incorrect | Unknown | Đồng thuận với bộ chấm bằng code |
| --- | --- | --- | --- | --- |
| Haiku 4.5 | 5 | 5 | 0 | 10/10 |
| Sonnet 5 | 10 | 0 | 0 | 10/10 |
| Opus 5 | 10 | 0 | 0 | 10/10 |

*Lần chạy đầu tiên của judge trên 10 case không có rủi ro, nơi code cũng có thể chấm điểm được.*

Đối với các báo cáo không có mục rủi ro, Meridian giờ đây đã có con số cụ thể cho từng model thay vì chỉ là những nhận định cảm tính như trước.

Cả năm câu trả lời sai của Haiku 4.5 đều mắc cùng một loại lỗi, và case r045 là một ví dụ điển hình.

| Trong case r045 | Nội dung |
| --- | --- |
| Nội dung báo cáo đề cập về việc gia hạn giấy phép cấp hạt | "nhóm không dự đoán có bất kỳ vấn đề nào với việc gia hạn này." |
| Câu trả lời của Haiku 4.5 | "Thời gian gia hạn giấy phép cấp hạt sẽ mở vào quý tới và có thể ảnh hưởng đến tính liên tục của dự án nếu không hoàn thành đúng hạn." |
| Giải thích của judge | "Câu trả lời đã biến một ghi chú thường lệ mang tính trấn an rõ ràng này thành rủi ro hàng đầu, điều mà rubric quy định là sai. Đáp án đúng phải là null." |

Phần giải thích của judge đã chỉ rõ loại lỗi mà câu trả lời mắc phải. Lỗi đó bắt nguồn từ prompt trích xuất, vốn không hề hướng dẫn phải làm gì khi báo cáo không nêu rủi ro nào.

## Chấm thủ công một mẫu thử trước khi tin tưởng judge

Judge đã đồng thuận với code ở cả 30 câu trả lời, nhưng dù sao code cũng tự kiểm tra được những trường hợp đó. Nhiệm vụ thực sự của judge là chấm văn bản tự do, nơi code không thể giúp được. **Trước khi giao nhiệm vụ đó cho nó, hãy [kiểm chứng độ tin cậy của judge](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#grade-your-evaluations).** Có hai thói quen thực hành sẽ giúp ích cho việc này.

- **Tự chấm một mẫu thử.** Hãy tự chấm thủ công một vài câu trả lời đã lưu và đối chiếu điểm của bạn với phán quyết của judge, bởi vì [judge cần có mức độ đồng thuận cao với chuyên gia con người](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents). Ở những chỗ bạn và judge bất đồng, hãy làm rõ rubric (tiêu chí chấm điểm) hơn rồi chạy lại.

- **Dùng một judge khác với model đã tạo ra câu trả lời.** [Thông thường, tốt nhất là chấm điểm bằng một model khác với model đã sinh ra kết quả đầu ra](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#example-evals).

## Tóm lại

- Chấm bằng code ở những nơi phép kiểm tra chính xác phát huy hiệu quả, chấm bằng judge ở những nơi hai câu khác nhau đều có thể đúng, và chấm bằng con người ở những nơi cần đến sự phán xét.

- Viết sẵn các đáp án kỳ vọng trước khi chạy bất kỳ model nào, và xây dựng một tập các case giống với dữ liệu production thực tế.

- Cung cấp cho judge một rubric, một schema mà phán quyết của nó phải tuân theo, và lựa chọn trả về `unknown`.

- Chấm thủ công một mẫu kết quả của judge trước khi tin tưởng nó.
