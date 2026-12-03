# 2.1 — Eval trong production: CI, batch và drift

- **Khóa học:** Giới thiệu về eval · **Chương 2:** Sau khi ra mắt
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-evals/evals-in-production
- **Bản tiếng Anh gốc:** [`01-evals-in-production-ci-batch-and-drift.en.md`](./01-evals-in-production-ci-batch-and-drift.en.md)

---

*Bản demo trong video này được ghi hình vào tháng 8 năm 2026, chạy trên Claude Haiku 4.5, Claude Sonnet 5 và Claude Opus 5. Kết quả sẽ khác trên các model mới hơn: phiên bản Haiku hiện tại là Claude Haiku 5.5, đồng thời Sonnet và Opus cũng đã có phiên bản 5.5. Bản demo của mỗi bài học là một lần chạy eval riêng biệt, nên điểm số và chi phí sẽ không khớp với các bài học khác.*

**Eval của bạn vẫn tiếp tục chạy sau khi ra mắt, bởi vì có hai thứ luôn thay đổi.** Nhóm của bạn sẽ chỉnh sửa prompt, và một chỉnh sửa có thể làm hỏng những câu trả lời vốn đã đúng. Đầu vào thực tế cũng thay đổi theo thời gian, cho đến khi chúng không còn giống những mẫu bạn từng kiểm thử nữa. Vì vậy, eval cần chạy trên mọi chỉnh sửa trước khi phát hành, và trên lưu lượng truy cập thực tế (live traffic) sau khi vận hành.

Bài học này theo chân Meridian, một công ty tư vấn kỹ thuật hư cấu có prompt đọc từng báo cáo dự án hằng tháng và trả về ba trường: ID dự án, trạng thái tiến độ và rủi ro lớn nhất. Bộ eval của Meridian có 50 case (trường hợp kiểm thử). Mỗi case gồm một báo cáo cùng câu trả lời kỳ vọng cho báo cáo đó, và cả 50 case hợp lại tạo thành bộ kiểm thử đầy đủ (full suite).

Bốn bước sau đây giúp bộ eval của Meridian tiếp tục phát huy hiệu quả sau khi ra mắt:

- Chạy một vài case trên mỗi pull request.

- Chặn không cho merge pull request cho đến khi bài kiểm thử đạt yêu cầu.

- Chạy toàn bộ full suite dưới dạng một batch.

- Chấm điểm một mẫu live traffic vào mỗi đêm.

## Chạy một vài case trên mỗi pull request

**Thêm một workflow vào CI (viết tắt của continuous integration — tích hợp liên tục) và thiết lập để nó tự động chạy trên mỗi pull request.** Workflow này sẽ chạy một smoke eval — chỉ lấy một số lượng nhỏ case từ full suite để có thể chạy xong trong lúc bạn chờ. Điểm số của nó sẽ quyết định check trên pull request đạt hay trượt. Meridian chọn 10 trong số 50 case sao cho bao quát mọi loại báo cáo, và trong bản demo tháng 8 năm 2026, chúng chạy trên Claude Haiku 4.5 chỉ mất khoảng một phút.

Ngưỡng đạt (threshold) là mức điểm tối thiểu để vượt qua bài kiểm thử, và ngưỡng của Meridian là 88%, nghĩa là 9 trên 10 case phải thành công. Workflow thực hiện bốn tác vụ theo đúng thứ tự sau:

- Chạy script eval và lưu kết quả trả về dưới dạng JSON.

- Chấm điểm các kết quả đó và đối chiếu với ngưỡng đạt.

- Bình luận kết quả lên pull request.

- Đánh trượt check nếu điểm số thấp hơn ngưỡng đạt.

Meridian sử dụng GitHub Actions cho việc này, nhưng bất kỳ hệ thống CI nào có thể chạy script eval của bạn đều làm được bốn tác vụ tương tự. Nội dung tệp cấu hình nằm trong khung bên dưới.

Đây là tệp workflow của Meridian. Hãy chọn dòng thực hiện tác vụ này.

Tác vụ 1 / 6

Bạn chỉ muốn chạy 10 smoke case và lưu lại kết quả.

name: Prompt eval

on:
pull_request:

jobs:
eval:
name: Evaluate prompts
runs-on: ubuntu-latest
permissions:
contents: read
pull-requests: write
steps:
- uses: actions/checkout@v4
- uses: actions/setup-python@v5
with:
python-version: "3.12"
cache: pip
- run: pip install -r requirements.txt

- name: Run the smoke suite
env:
ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
run: python eval.py --suite smoke --output ci-results.json

- name: Score the run
id: eval
run: python ci/report.py ci-results.json

- name: Post the results on the PR
env:
GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
run: >
gh pr comment ${{ github.event.pull_request.number }}
--body-file comment.md

- name: Gate the merge
if: steps.eval.outputs.passed != 'true'
run: exit 1

Tác vụ tiếp theo
Làm lại từ đầu

## Chặn không cho merge pull request cho đến khi đạt

**Hãy bật quy tắc bảo vệ nhánh (branch protection rule) để biến smoke eval thành một [required check](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches#require-status-checks-before-merging) — điều kiện bắt buộc phải đạt trước khi pull request có thể được merge.** Quy tắc này thuộc về nhánh (branch) chứ không nằm trong tệp workflow; nếu thiếu nó, dấu X đỏ chỉ mang tính cảnh báo.

Tại Meridian, một kỹ sư mở pull request có tên "Simplify extraction prompt" để lược bỏ hai quy tắc. Một quy tắc yêu cầu Claude trả về `null` khi báo cáo không nêu rủi ro lớn nhất, và quy tắc còn lại yêu cầu Claude trích dẫn dòng chứa rủi ro đó trước khi đưa ra câu trả lời.

Lần chạy này đạt 80%, thấp hơn ngưỡng 88%. Cả hai trường hợp trượt đều là các case không có rủi ro — những báo cáo không có mục rủi ro nên lẽ ra đều phải trả về `null`, nhưng Claude vẫn tự nêu ra một rủi ro.

![A github-actions comment on the pull request: Prompt eval at 80%, 8 of 10 cases passed, below the 88% threshold, with the two failing missing-risk cases listed](/assets/media/cc87d057f262bf70c4e3f51f8d80d16416e38bb7324350a5d5376e432ca2989e.png)

*Smoke eval đạt 80% và không vượt qua ngưỡng 88%, vì ở hai case không có rủi ro, Claude đã nêu ra một rủi ro vốn không hề tồn tại trong báo cáo.*

Dấu check đỏ giữ nút merge ở trạng thái xám (không thể nhấn), và bình luận đi kèm chỉ rõ cho kỹ sư biết những case nào bị lỗi: r041 và r042. Sau khi prompt được sửa và push lên lại, check chuyển sang màu xanh và có thể tiến hành merge, nhờ vậy không khách hàng nào từng gặp phải prompt bị lỗi.

![The same pull request after the fix: Prompt eval at 100%, all checks have passed, and the merge button is enabled](/assets/media/fa95b27cd7b5a83a851d1168a091525b04d73bc624e5489c87d57267d9610ced.png)

*Sau khi sửa, toàn bộ các case đều đạt 100%, nên việc merge không còn bị chặn nữa.*

## Chạy toàn bộ full suite dưới dạng một batch

**Hãy chạy toàn bộ full suite [bất cứ khi nào bạn thay đổi prompt hoặc model](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents#how-evals-fit-with-other-methods-for-a-holistic-understanding-of-agents), và gửi nó qua [Batch API](https://platform.claude.com/docs/en/build-with-claude/batch-processing).** Bản demo tháng 8 năm 2026 so sánh Haiku 4.5, Claude Sonnet 5 và Claude Opus 5, nên batch của nó chứa 150 request — gồm đủ 50 case cho mỗi model. Batch API xử lý toàn bộ số request đó với [chi phí chỉ bằng một nửa giá thông thường cho cả input và output token](https://platform.claude.com/docs/en/about-claude/pricing#batch-processing), và bạn nhận lại kết quả sau đó, [thường trong vòng một giờ](https://platform.claude.com/docs/en/build-with-claude/batch-processing#message-batches-api).

| Model | Giá tiêu chuẩn | Giá Batch API |
| --- | --- | --- |
| Haiku 4.5 | $0.0468 | $0.0234 |
| Sonnet 5 | $0.1301 | $0.0650 |
| Opus 5 | $0.3432 | $0.1716 |

*Giá tiêu chuẩn và giá Batch API cho một lượt chạy qua 50 case của Meridian trên mỗi model, tính đến tháng 8 năm 2026. [Bảng giá hiện tại](https://claude.com/pricing).*

[Hãy gom batch cho những request không ai cần chờ ngay, và dùng request tiêu chuẩn khi có người đang đợi kết quả](https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence#batch-work-that-can-wait). Chỉ có smoke eval — thứ mà thao tác merge đang chờ — mới tiếp tục dùng `client.messages.create(...)`.

Script eval cần hai thay đổi sau.

**Gắn nhãn cho mỗi request bằng một `custom_id`.** [Kết quả có thể trả về theo bất kỳ thứ tự nào](https://platform.claude.com/docs/en/build-with-claude/batch-processing#best-practices-for-effective-batching), nên bạn sẽ đối chiếu chúng bằng nhãn này, và nhãn này phải là duy nhất trong cùng một batch. Mỗi case được gửi tới từng model bạn muốn so sánh, vì vậy hãy ghép ID của case với tên model, chẳng hạn như `r041_claude-haiku-5-5` khi chạy trên Claude Haiku 5.5 (phiên bản Haiku hiện tại).

```python
batch = client.messages.batches.create(
    requests=[
        {
            "custom_id": f"{case['id']}_{model}",
            "params": {
                "model": model,
                "max_tokens": 1024,
                "messages": [{"role": "user", "content": case["prompt"]}],
            },
        }
        for model in MODELS
        for case in CASES
    ]
)
```

Nếu bạn chạy tác vụ này trên Claude Haiku 5.5, hãy chừa dư giới hạn cho phần thinking. [Thinking token cũng được tính vào max_tokens](https://platform.claude.com/docs/en/models/haiku-5-5/migration-guide), nên việc đặt `max_tokens` quá nhỏ có thể khiến request dừng lại ngay sau một block `thinking` mà chưa xuất ra đoạn văn bản nào.

**Đọc `request_counts` trước khi chấm điểm.** Trường này thống kê số lượng request kết thúc theo từng trạng thái, giúp bạn nhận biết khi nào một lần chạy bị thiếu kết quả. [Một batch không hoàn thành trong vòng 24 giờ sẽ hết hạn](https://platform.claude.com/docs/en/build-with-claude/batch-processing#batch-limitations), và [một request hết hạn tuy không tốn chi phí nhưng sẽ không có câu trả lời](https://platform.claude.com/docs/en/build-with-claude/batch-processing#retrieving-batch-results).

```python
batch = client.messages.batches.retrieve(batch.id)
print(batch.request_counts)

answers = {}
for result in client.messages.batches.results(batch.id):
    if result.result.type == "succeeded":
        answers[result.custom_id] = result.result.message
```

## Chấm điểm một mẫu live traffic mỗi đêm

**Hãy chấm điểm một mẫu nhỏ từ live traffic — những request thực tế mà ứng dụng của bạn xử lý — vào mỗi đêm.** Bộ full suite chỉ biết những báo cáo có từ lúc bạn xây dựng nó, nên nếu một khách hàng mới bắt đầu gửi báo cáo theo định dạng mà chưa case nào của bạn bao phủ, CI vẫn báo xanh trong khi chất lượng câu trả lời ngày càng tệ đi. Sự suy giảm độ chính xác âm thầm đó được gọi là drift (trôi dữ liệu/hiệu năng).

Cách thực hiện như sau:

- **Lấy mẫu.** Chọn ngẫu nhiên khoảng 1 đến 5% lưu lượng live traffic.

- **Chấm điểm mẫu bằng một [LLM judge](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#grade-your-evaluations).** Đây là một model thứ hai chấm điểm từng câu trả lời dựa trên bộ tiêu chí (rubric) viết sẵn, chỉ sử dụng báo cáo gốc, câu trả lời của Claude và bộ tiêu chí đó — nhờ vậy không cần đến đáp án kỳ vọng vốn không có sẵn ở live traffic. Dù vậy, [thỉnh thoảng bạn vẫn nên tự đọc một vài câu trả lời](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents#how-evals-fit-with-other-methods-for-a-holistic-understanding-of-agents), vì ngay cả model chấm điểm cũng cần con người kiểm tra chéo.

- **Chỉ cảnh báo khi có sự sụt giảm thực sự.** Đó là khi điểm số của một đêm thấp hơn đường cơ sở trượt (trailing baseline — mức trung bình của các đêm gần đây) quá hai độ lệch chuẩn. Mức hai độ lệch chuẩn là biến động lớn hơn nhiều so với dao động bình thường hằng đêm.

- **Biến mỗi câu trả lời bị LLM judge đánh dấu là sai thành một case mới.** Hãy viết đáp án kỳ vọng cho nó rồi bổ sung vào bộ full suite, vì [những case rút ra từ lỗi thực tế](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents#collect-tasks-for-the-initial-eval-dataset) giúp bộ kiểm thử luôn bám sát tình huống sử dụng thực tế.

Lưu lượng thực tế cho bạn thấy những gì bộ eval đầy đủ bỏ sót, và mỗi lỗi bạn bổ sung vào sẽ thu hẹp khoảng cách đó. Hãy xem mức 1 đến 5% và hai độ lệch chuẩn như điểm khởi đầu để tinh chỉnh theo lưu lượng của riêng bạn.

## Tóm lại

- Chạy một smoke eval trên mỗi pull request, và dùng điểm số của nó để quyết định check đạt hay không đạt.

- Đặt check đó ở trạng thái bắt buộc (required) để điểm số thấp thực sự chặn được quá trình merge.

- Chạy bộ eval đầy đủ dưới dạng batch để giảm một nửa chi phí, vì không có ai đang chờ kết quả ngay.

- Chấm điểm một mẫu lưu lượng thực tế hằng đêm, cảnh báo khi điểm số tụt sâu hơn bình thường, và biến mỗi lỗi phát hiện được thành một case mới trong bộ eval đầy đủ.
