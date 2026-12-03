# 2.1 — Evals in production: CI, batch, and drift
**Tiêu đề (VI):** Eval trong production: CI, batch và drift
- **Khóa học:** Introduction to evals · **Chương 2:** After launch
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-evals/evals-in-production
- **Bản tiếng Anh nguyên gốc:** [`01-evals-in-production-ci-batch-and-drift.en.md`](./01-evals-in-production-ci-batch-and-drift.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *The demo in this video was recorded in August 2026. It ran on Claude Haiku 4.5, Claude Sonnet 5, and Claude Opus 5. Results will differ on newer models: the current Haiku is Claude Haiku 5.5, and Sonnet and Opus have 5.5 versions too. Each lesson's demo is a separate eval run, so its scores and costs won't match those in other lessons.*

**VI:** *Bản demo trong video này được ghi hình vào tháng 8 năm 2026, chạy trên Claude Haiku 4.5, Claude Sonnet 5 và Claude Opus 5. Kết quả sẽ khác trên các model mới hơn: phiên bản Haiku hiện tại là Claude Haiku 5.5, đồng thời Sonnet và Opus cũng đã có phiên bản 5.5. Bản demo của mỗi bài học là một lần chạy eval riêng biệt, nên điểm số và chi phí sẽ không khớp với các bài học khác.*

> **EN:**
> **Your eval still runs after launch, because two things keep changing.** Your team will edit the prompt, and an edit can break answers that were right. Real inputs change too, until they stop looking like the ones you tested. So the eval runs on every edit before it ships, and on live traffic after.

**VI:** **Eval của bạn vẫn tiếp tục chạy sau khi ra mắt, bởi vì có hai thứ luôn thay đổi.** Nhóm của bạn sẽ chỉnh sửa prompt, và một chỉnh sửa có thể làm hỏng những câu trả lời vốn đã đúng. Đầu vào thực tế cũng thay đổi theo thời gian, cho đến khi chúng không còn giống những mẫu bạn từng kiểm thử nữa. Vì vậy, eval cần chạy trên mọi chỉnh sửa trước khi phát hành, và trên lưu lượng truy cập thực tế (live traffic) sau khi vận hành.

> **EN:**
> This lesson follows Meridian, a fictional engineering consultancy whose prompt reads each monthly project report and returns three fields: the project ID, the schedule status, and the top risk. Meridian's eval has 50 cases. Each case is a report plus the answer you expect for it, and all 50 together make up the full suite.

**VI:** Bài học này theo chân Meridian, một công ty tư vấn kỹ thuật hư cấu có prompt đọc từng báo cáo dự án hằng tháng và trả về ba trường: ID dự án, trạng thái tiến độ và rủi ro lớn nhất. Bộ eval của Meridian có 50 case (trường hợp kiểm thử). Mỗi case gồm một báo cáo cùng câu trả lời kỳ vọng cho báo cáo đó, và cả 50 case hợp lại tạo thành bộ kiểm thử đầy đủ (full suite).

> **EN:**
> These four steps keep Meridian's eval working after launch:

**VI:** Bốn bước sau đây giúp bộ eval của Meridian tiếp tục phát huy hiệu quả sau khi ra mắt:

> **EN:**
> - Run a few cases on every pull request.

**VI:** - Chạy một vài case trên mỗi pull request.

> **EN:**
> - Keep a pull request from merging until it passes.

**VI:** - Chặn không cho merge pull request cho đến khi bài kiểm thử đạt yêu cầu.

> **EN:**
> - Run the full suite as one batch.

**VI:** - Chạy toàn bộ full suite dưới dạng một batch.

> **EN:**
> - Grade a sample of live traffic every night.

**VI:** - Chấm điểm một mẫu live traffic vào mỗi đêm.

## Run a few cases on every pull request
## Chạy một vài case trên mỗi pull request

> **EN:**
> **Add a workflow to CI, short for continuous integration, and have it run on each pull request.** The workflow runs a smoke eval, which takes few enough of the full suite's cases to finish while you wait. Its score passes or fails a check on the pull request. Meridian picks 10 of its 50 cases to cover every kind of report, and in the August 2026 demo they ran on Claude Haiku 4.5 in about a minute.

**VI:** **Thêm một workflow vào CI (viết tắt của continuous integration — tích hợp liên tục) và thiết lập để nó tự động chạy trên mỗi pull request.** Workflow này sẽ chạy một smoke eval — chỉ lấy một số lượng nhỏ case từ full suite để có thể chạy xong trong lúc bạn chờ. Điểm số của nó sẽ quyết định check trên pull request đạt hay trượt. Meridian chọn 10 trong số 50 case sao cho bao quát mọi loại báo cáo, và trong bản demo tháng 8 năm 2026, chúng chạy trên Claude Haiku 4.5 chỉ mất khoảng một phút.

> **EN:**
> The threshold is the lowest passing score, and Meridian's is 88%, so nine of the ten cases have to succeed. The workflow does four tasks, in this order:

**VI:** Ngưỡng đạt (threshold) là mức điểm tối thiểu để vượt qua bài kiểm thử, và ngưỡng của Meridian là 88%, nghĩa là 9 trên 10 case phải thành công. Workflow thực hiện bốn tác vụ theo đúng thứ tự sau:

> **EN:**
> - Run the eval script and save what it returns as JSON.

**VI:** - Chạy script eval và lưu kết quả trả về dưới dạng JSON.

> **EN:**
> - Score those results against the threshold.

**VI:** - Chấm điểm các kết quả đó và đối chiếu với ngưỡng đạt.

> **EN:**
> - Comment on the pull request with the results.

**VI:** - Bình luận kết quả lên pull request.

> **EN:**
> - Fail the check if the score is below the threshold.

**VI:** - Đánh trượt check nếu điểm số thấp hơn ngưỡng đạt.

> **EN:**
> Meridian uses GitHub Actions for this, but any CI system able to run your eval script can do the same four tasks. The file itself is in the box below.

**VI:** Meridian sử dụng GitHub Actions cho việc này, nhưng bất kỳ hệ thống CI nào có thể chạy script eval của bạn đều làm được bốn tác vụ tương tự. Nội dung tệp cấu hình nằm trong khung bên dưới.

> **EN:**
> This is Meridian's workflow file. Select the line that does this job.

**VI:** Đây là tệp workflow của Meridian. Hãy chọn dòng thực hiện tác vụ này.

> **EN:**
> Job 1 of 6

**VI:** Tác vụ 1 / 6

> **EN:**
> You want to run only the ten smoke cases and save the results.

**VI:** Bạn chỉ muốn chạy 10 smoke case và lưu lại kết quả.

> **EN:**
> name: Prompt eval

**VI:** name: Prompt eval

> **EN:**
> on:
> pull_request:

**VI:** on:
pull_request:

> **EN:**
> jobs:
> eval:
> name: Evaluate prompts
> runs-on: ubuntu-latest
> permissions:
> contents: read
> pull-requests: write
> steps:
> - uses: actions/checkout@v4
> - uses: actions/setup-python@v5
> with:
> python-version: "3.12"
> cache: pip
> - run: pip install -r requirements.txt

**VI:** jobs:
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

> **EN:**
> - name: Run the smoke suite
> env:
> ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
> run: python eval.py --suite smoke --output ci-results.json

**VI:** - name: Run the smoke suite
env:
ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
run: python eval.py --suite smoke --output ci-results.json

> **EN:**
> - name: Score the run
> id: eval
> run: python ci/report.py ci-results.json

**VI:** - name: Score the run
id: eval
run: python ci/report.py ci-results.json

> **EN:**
> - name: Post the results on the PR
> env:
> GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
> run: >
> gh pr comment ${{ github.event.pull_request.number }}
> --body-file comment.md

**VI:** - name: Post the results on the PR
env:
GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
run: >
gh pr comment ${{ github.event.pull_request.number }}
--body-file comment.md

> **EN:**
> - name: Gate the merge
> if: steps.eval.outputs.passed != 'true'
> run: exit 1

**VI:** - name: Gate the merge
if: steps.eval.outputs.passed != 'true'
run: exit 1

> **EN:**
> Next job
> Start over

**VI:** Tác vụ tiếp theo
Làm lại từ đầu

## Keep a pull request from merging until it passes
## Chặn không cho merge pull request cho đến khi đạt

> **EN:**
> **Turn on a branch protection rule that makes the smoke eval a [required check](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches#require-status-checks-before-merging), one that must pass before a pull request can merge.** The rule belongs to the branch, not the workflow file, and without it a red X is just a warning.

**VI:** **Hãy bật quy tắc bảo vệ nhánh (branch protection rule) để biến smoke eval thành một [required check](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches#require-status-checks-before-merging) — điều kiện bắt buộc phải đạt trước khi pull request có thể được merge.** Quy tắc này thuộc về nhánh (branch) chứ không nằm trong tệp workflow; nếu thiếu nó, dấu X đỏ chỉ mang tính cảnh báo.

> **EN:**
> At Meridian, an engineer opens a pull request called "Simplify extraction prompt" that drops two rules. One told Claude to return `null` when a report gives no top risk, and the other had Claude quote the line the risk comes from before answering.

**VI:** Tại Meridian, một kỹ sư mở pull request có tên "Simplify extraction prompt" để lược bỏ hai quy tắc. Một quy tắc yêu cầu Claude trả về `null` khi báo cáo không nêu rủi ro lớn nhất, và quy tắc còn lại yêu cầu Claude trích dẫn dòng chứa rủi ro đó trước khi đưa ra câu trả lời.

> **EN:**
> The run scores 80%, below the 88% threshold. Both failures are missing-risk cases, reports that have no risk section, so each should have come back `null`, but Claude named a risk anyway.

**VI:** Lần chạy này đạt 80%, thấp hơn ngưỡng 88%. Cả hai trường hợp trượt đều là các case không có rủi ro — những báo cáo không có mục rủi ro nên lẽ ra đều phải trả về `null`, nhưng Claude vẫn tự nêu ra một rủi ro.

![A github-actions comment on the pull request: Prompt eval at 80%, 8 of 10 cases passed, below the 88% threshold, with the two failing missing-risk cases listed](/assets/media/cc87d057f262bf70c4e3f51f8d80d16416e38bb7324350a5d5376e432ca2989e.png)

> **EN:**
> *The smoke eval scores 80% and falls short of the 88% threshold, because in two missing-risk cases Claude named a risk the report never gives.*

**VI:** *Smoke eval đạt 80% và không vượt qua ngưỡng 88%, vì ở hai case không có rủi ro, Claude đã nêu ra một rủi ro vốn không hề tồn tại trong báo cáo.*

> **EN:**
> The red check keeps the merge button grey, and its comment shows the engineer which cases broke: r041 and r042. Once the prompt is fixed and pushed, the check goes green and the merge can go ahead, so no customer ever saw the broken prompt.

**VI:** Dấu check đỏ giữ nút merge ở trạng thái xám (không thể nhấn), và bình luận đi kèm chỉ rõ cho kỹ sư biết những case nào bị lỗi: r041 và r042. Sau khi prompt được sửa và push lên lại, check chuyển sang màu xanh và có thể tiến hành merge, nhờ vậy không khách hàng nào từng gặp phải prompt bị lỗi.

![The same pull request after the fix: Prompt eval at 100%, all checks have passed, and the merge button is enabled](/assets/media/fa95b27cd7b5a83a851d1168a091525b04d73bc624e5489c87d57267d9610ced.png)

> **EN:**
> *After the fix every case passes at 100%, so the merge is no longer blocked.*

**VI:** *Sau khi sửa, toàn bộ các case đều đạt 100%, nên việc merge không còn bị chặn nữa.*

## Run the full suite as one batch
## Chạy toàn bộ full suite dưới dạng một batch

> **EN:**
> **Run the full suite [whenever you change the prompt or the model](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents#how-evals-fit-with-other-methods-for-a-holistic-understanding-of-agents), and send it through the [Batch API](https://platform.claude.com/docs/en/build-with-claude/batch-processing).** The August 2026 demo compared Haiku 4.5, Claude Sonnet 5, and Claude Opus 5, so its batch held 150 requests, all 50 cases for each. The Batch API runs them all for [half the usual price for input and output tokens](https://platform.claude.com/docs/en/about-claude/pricing#batch-processing), and you collect the answers later, [usually within the hour](https://platform.claude.com/docs/en/build-with-claude/batch-processing#message-batches-api).

**VI:** **Hãy chạy toàn bộ full suite [bất cứ khi nào bạn thay đổi prompt hoặc model](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents#how-evals-fit-with-other-methods-for-a-holistic-understanding-of-agents), và gửi nó qua [Batch API](https://platform.claude.com/docs/en/build-with-claude/batch-processing).** Bản demo tháng 8 năm 2026 so sánh Haiku 4.5, Claude Sonnet 5 và Claude Opus 5, nên batch của nó chứa 150 request — gồm đủ 50 case cho mỗi model. Batch API xử lý toàn bộ số request đó với [chi phí chỉ bằng một nửa giá thông thường cho cả input và output token](https://platform.claude.com/docs/en/about-claude/pricing#batch-processing), và bạn nhận lại kết quả sau đó, [thường trong vòng một giờ](https://platform.claude.com/docs/en/build-with-claude/batch-processing#message-batches-api).

> **EN:**
> | Model | Standard price | Batch API price |
> | --- | --- | --- |
> | Haiku 4.5 | $0.0468 | $0.0234 |
> | Sonnet 5 | $0.1301 | $0.0650 |
> | Opus 5 | $0.3432 | $0.1716 |

**VI:** | Model | Giá tiêu chuẩn | Giá Batch API |
| --- | --- | --- |
| Haiku 4.5 | $0.0468 | $0.0234 |
| Sonnet 5 | $0.1301 | $0.0650 |
| Opus 5 | $0.3432 | $0.1716 |

> **EN:**
> *Standard and Batch API prices for one pass through Meridian's 50 cases on each model, as of August 2026. [Today's prices](https://claude.com/pricing).*

**VI:** *Giá tiêu chuẩn và giá Batch API cho một lượt chạy qua 50 case của Meridian trên mỗi model, tính đến tháng 8 năm 2026. [Bảng giá hiện tại](https://claude.com/pricing).*

> **EN:**
> [Batch the requests no one waits on, and use standard ones where someone does](https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence#batch-work-that-can-wait). Only the smoke eval, which a merge waits on, stays on `client.messages.create(...)`.

**VI:** [Hãy gom batch cho những request không ai cần chờ ngay, và dùng request tiêu chuẩn khi có người đang đợi kết quả](https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence#batch-work-that-can-wait). Chỉ có smoke eval — thứ mà thao tác merge đang chờ — mới tiếp tục dùng `client.messages.create(...)`.

> **EN:**
> The eval script needs two changes.

**VI:** Script eval cần hai thay đổi sau.

> **EN:**
> **Label each request with a `custom_id`.** [Results can arrive in any order](https://platform.claude.com/docs/en/build-with-claude/batch-processing#best-practices-for-effective-batching), so you match them by this label, and it has to be unique in the batch. Each case goes to every model you compare, so join the case ID to the model, as in `r041_claude-haiku-5-5` for a run on Claude Haiku 5.5, the current Haiku.

**VI:** **Gắn nhãn cho mỗi request bằng một `custom_id`.** [Kết quả có thể trả về theo bất kỳ thứ tự nào](https://platform.claude.com/docs/en/build-with-claude/batch-processing#best-practices-for-effective-batching), nên bạn sẽ đối chiếu chúng bằng nhãn này, và nhãn này phải là duy nhất trong cùng một batch. Mỗi case được gửi tới từng model bạn muốn so sánh, vì vậy hãy ghép ID của case với tên model, chẳng hạn như `r041_claude-haiku-5-5` khi chạy trên Claude Haiku 5.5 (phiên bản Haiku hiện tại).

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

> **EN:**
> If you run this on Claude Haiku 5.5, leave room for thinking. [Thinking tokens count toward max_tokens](https://platform.claude.com/docs/en/models/haiku-5-5/migration-guide), so a small `max_tokens` can stop a request after a `thinking` block and before any text.

**VI:** Nếu bạn chạy tác vụ này trên Claude Haiku 5.5, hãy chừa dư giới hạn cho phần thinking. [Thinking token cũng được tính vào max_tokens](https://platform.claude.com/docs/en/models/haiku-5-5/migration-guide), nên việc đặt `max_tokens` quá nhỏ có thể khiến request dừng lại ngay sau một block `thinking` mà chưa xuất ra đoạn văn bản nào.

> **EN:**
> **Read `request_counts` before you score.** It counts how many requests ended each way, which shows when a run came back short. [A batch not done within 24 hours expires](https://platform.claude.com/docs/en/build-with-claude/batch-processing#batch-limitations), and [an expired request costs nothing but has no answer](https://platform.claude.com/docs/en/build-with-claude/batch-processing#retrieving-batch-results).

**VI:** **Đọc `request_counts` trước khi chấm điểm.** Trường này thống kê số lượng request kết thúc theo từng trạng thái, giúp bạn nhận biết khi nào một lần chạy bị thiếu kết quả. [Một batch không hoàn thành trong vòng 24 giờ sẽ hết hạn](https://platform.claude.com/docs/en/build-with-claude/batch-processing#batch-limitations), và [một request hết hạn tuy không tốn chi phí nhưng sẽ không có câu trả lời](https://platform.claude.com/docs/en/build-with-claude/batch-processing#retrieving-batch-results).

```python
batch = client.messages.batches.retrieve(batch.id)
print(batch.request_counts)

answers = {}
for result in client.messages.batches.results(batch.id):
    if result.result.type == "succeeded":
        answers[result.custom_id] = result.result.message
```

## Grade a sample of live traffic every night
## Chấm điểm một mẫu live traffic mỗi đêm

> **EN:**
> **Grade a small sample of live traffic, the real requests your app handles, every night.** The full suite only knows the reports you had when you built it, so if a new client starts sending reports in a format none of your cases covers, your CI stays green as the answers get worse. That slow loss of accuracy is drift.

**VI:** **Hãy chấm điểm một mẫu nhỏ từ live traffic — những request thực tế mà ứng dụng của bạn xử lý — vào mỗi đêm.** Bộ full suite chỉ biết những báo cáo có từ lúc bạn xây dựng nó, nên nếu một khách hàng mới bắt đầu gửi báo cáo theo định dạng mà chưa case nào của bạn bao phủ, CI vẫn báo xanh trong khi chất lượng câu trả lời ngày càng tệ đi. Sự suy giảm độ chính xác âm thầm đó được gọi là drift (trôi dữ liệu/hiệu năng).

> **EN:**
> Here's how:

**VI:** Cách thực hiện như sau:

> **EN:**
> - **Sample.** Pick out between 1 and 5% of live traffic.

**VI:** - **Lấy mẫu.** Chọn ngẫu nhiên khoảng 1 đến 5% lưu lượng live traffic.

> **EN:**
> - **Grade the sample with an [LLM judge](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#grade-your-evaluations).** That's a second model that scores each answer against a rubric of written rules, using only the report, Claude's answer, and the rubric, so it doesn't need expected answers, which live traffic lacks. Still, [read a few answers yourself now and then](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents#how-evals-fit-with-other-methods-for-a-holistic-understanding-of-agents), because a judge needs checking by a person too.

**VI:** - **Chấm điểm mẫu bằng một [LLM judge](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests#grade-your-evaluations).** Đây là một model thứ hai chấm điểm từng câu trả lời dựa trên bộ tiêu chí (rubric) viết sẵn, chỉ sử dụng báo cáo gốc, câu trả lời của Claude và bộ tiêu chí đó — nhờ vậy không cần đến đáp án kỳ vọng vốn không có sẵn ở live traffic. Dù vậy, [thỉnh thoảng bạn vẫn nên tự đọc một vài câu trả lời](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents#how-evals-fit-with-other-methods-for-a-holistic-understanding-of-agents), vì ngay cả model chấm điểm cũng cần con người kiểm tra chéo.

> **EN:**
> - **Alert only on a real drop.** That's a night's score more than two standard deviations below the trailing baseline, the average of recent nights. Two standard deviations is a bigger change than a normal night brings.

**VI:** - **Chỉ cảnh báo khi có sự sụt giảm thực sự.** Đó là khi điểm số của một đêm thấp hơn đường cơ sở trượt (trailing baseline — mức trung bình của các đêm gần đây) quá hai độ lệch chuẩn. Mức hai độ lệch chuẩn là biến động lớn hơn nhiều so với dao động bình thường hằng đêm.

> **EN:**
> - **Make a case of each answer the judge marks incorrect.** Write its expected answer, then add the case to the full suite, because [cases from real failures](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents#collect-tasks-for-the-initial-eval-dataset) keep the suite close to real use.

**VI:** - **Biến mỗi câu trả lời bị LLM judge đánh dấu là sai thành một case mới.** Hãy viết đáp án kỳ vọng cho nó rồi bổ sung vào bộ full suite, vì [những case rút ra từ lỗi thực tế](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents#collect-tasks-for-the-initial-eval-dataset) giúp bộ kiểm thử luôn bám sát tình huống sử dụng thực tế.

> **EN:**
> Live traffic shows you what the full suite misses, and each failure you add narrows that gap. Treat the 1 to 5% and the two standard deviations as starting points to tune for your own traffic.

**VI:** Lưu lượng thực tế cho bạn thấy những gì bộ eval đầy đủ bỏ sót, và mỗi lỗi bạn bổ sung vào sẽ thu hẹp khoảng cách đó. Hãy xem mức 1 đến 5% và hai độ lệch chuẩn như điểm khởi đầu để tinh chỉnh theo lưu lượng của riêng bạn.

## The bottom line
## Tóm lại

> **EN:**
> - Have a smoke eval run on each pull request, and let its score pass or fail the check.

**VI:** - Chạy một smoke eval trên mỗi pull request, và dùng điểm số của nó để quyết định check đạt hay không đạt.

> **EN:**
> - Make that check required, so a low score really does stop the merge.

**VI:** - Đặt check đó ở trạng thái bắt buộc (required) để điểm số thấp thực sự chặn được quá trình merge.

> **EN:**
> - Run the full suite as a batch, which costs half as much, because no one is waiting for it.

**VI:** - Chạy bộ eval đầy đủ dưới dạng batch để giảm một nửa chi phí, vì không có ai đang chờ kết quả ngay.

> **EN:**
> - Grade a nightly sample of live traffic, alert when the score drops further than usual, and turn every failure into a new case in the full suite.

**VI:** - Chấm điểm một mẫu lưu lượng thực tế hằng đêm, cảnh báo khi điểm số tụt sâu hơn bình thường, và biến mỗi lỗi phát hiện được thành một case mới trong bộ eval đầy đủ.
