# 1.3 — Iterate the prompt before you upgrade the model
**Tiêu đề (VI):** Tinh chỉnh prompt trước khi nâng cấp model
- **Khóa học:** Introduction to evals · **Chương 1:** Before launch
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-evals/iterate-the-prompt-before-you-upgrade-the-model
- **Bản tiếng Anh nguyên gốc:** [`03-iterate-the-prompt-before-you-upgrade-the-model.en.md`](./03-iterate-the-prompt-before-you-upgrade-the-model.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *The demo in this video was recorded in August 2026. It ran on Claude Haiku 4.5, Claude Sonnet 5, and Claude Opus 5, and the scores and costs on this page come from that demo. Results will differ on newer models. The newest Haiku, Sonnet, and Opus models are Claude Haiku 5.5, Claude Sonnet 5.5, and Claude Opus 5.5. Each lesson's demo is a separate eval run, so its scores and costs won't match those in other lessons.*

**VI:** *Bản demo trong video này được ghi hình vào tháng 8 năm 2026. Demo chạy trên Claude Haiku 4.5, Claude Sonnet 5 và Claude Opus 5; điểm số và chi phí trên trang này đều lấy từ bản demo đó. Kết quả sẽ khác trên các model mới hơn. Các model Haiku, Sonnet và Opus mới nhất là Claude Haiku 5.5, Claude Sonnet 5.5 và Claude Opus 5.5. Demo của mỗi bài học là một lần chạy eval riêng biệt, nên điểm số và chi phí sẽ không khớp với các bài học khác.*

> **EN:**
> **A low eval score says a model got too many cases wrong, but not whether the model or your prompt is to blame.**

**VI:** **Điểm eval thấp cho biết model đã trả lời sai quá nhiều case (trường hợp kiểm thử), nhưng không cho biết lỗi nằm ở model hay ở prompt của bạn.**

> **EN:**
> Check the prompt first, because a bigger model raises the price of every request you send after the switch. Changing the prompt takes a few minutes, and you can test the change right away.

**VI:** Hãy kiểm tra prompt trước, vì một model lớn hơn sẽ làm tăng chi phí của mọi request bạn gửi sau khi chuyển đổi. Việc chỉnh sửa prompt chỉ mất vài phút và bạn có thể kiểm thử thay đổi đó ngay lập tức.

> **EN:**
> Meridian, a fictional engineering consultancy, has one prompt that pulls three fields out of each monthly project report: the project ID, the schedule status, and the top risk. Its eval is a test of 50 cases, each a report paired with its expected answer.

**VI:** Meridian, một công ty tư vấn kỹ thuật giả định, có một prompt dùng để trích xuất ba trường dữ liệu từ mỗi báo cáo dự án hằng tháng: ID dự án, trạng thái tiến độ và rủi ro hàng đầu. Bộ eval của họ gồm 50 case, mỗi case là một báo cáo đi kèm đáp án kỳ vọng.

> **EN:**
> Claude Sonnet 5 and Claude Opus 5 got all 50 right. Claude Haiku 4.5 costs the least of the three, but it got only 84%, short of the accuracy floor, which is the 90% Meridian requires before it uses a model.

**VI:** Claude Sonnet 5 và Claude Opus 5 trả lời đúng cả 50 case. Claude Haiku 4.5 có chi phí thấp nhất trong ba model, nhưng chỉ đạt 84%, chưa chạm ngưỡng chính xác tối thiểu (accuracy floor) là 90% mà Meridian yêu cầu trước khi đưa model vào sử dụng.

> **EN:**
> Before Meridian spends more on a bigger model, it works through five steps:

**VI:** Trước khi chi thêm tiền cho một model lớn hơn, Meridian thực hiện năm bước sau:

> **EN:**
> - Read the failed cases and find what they share.

**VI:** - Đọc các case bị sai và tìm điểm chung giữa chúng.

> **EN:**
> - Choose fixes for the unsupported answers.

**VI:** - Chọn cách khắc phục cho những câu trả lời không có căn cứ.

> **EN:**
> - Write the changes into the prompt.

**VI:** - Viết các thay đổi vào prompt.

> **EN:**
> - Rerun all 50 cases on all three models.

**VI:** - Chạy lại toàn bộ 50 case trên cả ba model.

> **EN:**
> - Check every column, then decide on an upgrade.

**VI:** - Kiểm tra tất cả các cột kết quả, sau đó mới quyết định có nâng cấp hay không.

## Read the failed cases and find what they share
## Đọc các case bị sai và tìm điểm chung giữa chúng

> **EN:**
> **Sort the failed cases by the kind of report each one is and by the field it got wrong.** A score counts the failures but can't explain them. [Reading what failed shows you what went wrong and why](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents), and that's how you learn whether to blame the model or the prompt.

**VI:** **Phân loại các case bị sai theo loại báo cáo và theo trường dữ liệu trả lời sai.** Điểm số chỉ đếm số lỗi chứ không giải thích được nguyên nhân. [Việc đọc kỹ những case sai sẽ cho bạn thấy điều gì đã trục trặc và tại sao](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents), và đó là cách bạn xác định lỗi thuộc về model hay prompt.

> **EN:**
> Meridian's 50 cases are 30 typical reports, 10 that cover several projects, and 10 missing-risk cases, where the report has no risk section. The table shows how Haiku 4.5 did with the old prompt, the one Meridian started with.

**VI:** 50 case của Meridian gồm 30 báo cáo thông thường, 10 báo cáo đề cập nhiều dự án và 10 case thiếu mục rủi ro (missing-risk), tức báo cáo không có phần rủi ro nào. Bảng dưới đây cho thấy hiệu năng của Haiku 4.5 với prompt cũ — prompt ban đầu của Meridian.

> **EN:**
> | Kind of report | Cases | Failed | Field that failed |
> | --- | --- | --- | --- |
> | Typical | 30 | 3 | schedule_status |
> | Multi-project | 10 | 0 |  |
> | Missing risk | 10 | 5 | top_risk |

**VI:** | Loại báo cáo | Số case | Số case sai | Trường bị sai |
| --- | --- | --- | --- |
| Thông thường | 30 | 3 | schedule_status |
| Nhiều dự án | 10 | 0 |  |
| Thiếu mục rủi ro | 10 | 5 | top_risk |

> **EN:**
> *Haiku 4.5 with the old prompt failed 8 of the 50 cases.*

**VI:** *Haiku 4.5 với prompt cũ đã sai 8 trên 50 case.*

> **EN:**
> Five of the eight failures are missing-risk cases, all on `top_risk`. Each should have come back `null`, but the model wrote a sentence naming a risk every time. Case r045 is one of them.

**VI:** Năm trong số tám lỗi rơi vào các case thiếu mục rủi ro, tất cả đều sai ở trường `top_risk`. Đáng lẽ mỗi case phải trả về `null`, nhưng lần nào model cũng viết một câu nêu ra một rủi ro nào đó. Case r045 là một ví dụ.

> **EN:**
> |  | Case r045 |
> | --- | --- |
> | What the report says of the permit | "the team does not anticipate any issues with the renewal." |
> | Expected answer | null |
> | The answer that came back | "County permit renewal window opens next quarter and could impact project continuity if not completed timely." |

**VI:** |  | Case r045 |
| --- | --- |
| Nội dung báo cáo viết về giấy phép | "nhóm không lường trước bất kỳ vấn đề nào với việc gia hạn." |
| Đáp án kỳ vọng | null |
| Câu trả lời nhận được | "Đợt gia hạn giấy phép cấp quận sẽ mở vào quý tới và có thể ảnh hưởng đến tính liên tục của dự án nếu không hoàn thành đúng hạn." |

> **EN:**
> The permit gets only a routine note, and the report itself says there's no trouble expected, yet the model picked it as the top risk.

**VI:** Giấy phép chỉ được nhắc đến như một ghi chú thường lệ, và chính báo cáo cũng nêu rõ không có vấn đề gì đáng ngại, thế nhưng model vẫn chọn nó làm rủi ro hàng đầu.

> **EN:**
> The old prompt's `top_risk` line ended in "or null", which allowed `null` but never told the model when it applies. When failures cluster on one kind of report and one field, they usually share a cause, and here the prompt left something out.

**VI:** Dòng mô tả `top_risk` trong prompt cũ kết thúc bằng cụm "or null" ("hoặc null"), điều này cho phép trả về `null` nhưng lại không hề hướng dẫn model khi nào thì áp dụng. Khi các lỗi tập trung vào một loại báo cáo và một trường dữ liệu nhất định, chúng thường có chung nguyên nhân — và ở đây prompt đã bỏ sót chỉ dẫn cần thiết.

## Choose fixes for the unsupported answers
## Chọn cách khắc phục cho những câu trả lời không có căn cứ

> **EN:**
> **Pick your fixes from five standard ways to make unsupported answers rarer.** An unsupported answer, one the document doesn't back up, is also called a hallucination. The first three ways below are [basic steps that make hallucinations rarer](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations#basic-hallucination-minimization-strategies).

**VI:** **Hãy chọn giải pháp từ năm kỹ thuật tiêu chuẩn giúp giảm thiểu câu trả lời không có căn cứ.** Một câu trả lời không có căn cứ — tức là không được tài liệu chứng minh — còn được gọi là **hallucination** (ảo giác). Ba cách đầu tiên dưới đây là [các bước cơ bản giúp giảm thiểu hallucination](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations#basic-hallucination-minimization-strategies).

> **EN:**
> - **Let it say "I don't know."** Tell the model what to return when the document doesn't hold the answer, which for Meridian is `null`.

**VI:** - **Cho phép model nói "Tôi không biết".** Chỉ dẫn rõ cho model biết cần trả về giá trị gì khi tài liệu không chứa câu trả lời — đối với Meridian, đó là `null`.

> **EN:**
> - **Quote before answering.** Have the model pull out the sentence that supports its answer first, and then answer from that sentence.

**VI:** - **Trích dẫn trước khi trả lời.** Yêu cầu model trích xuất câu văn làm bằng chứng hỗ trợ cho câu trả lời trước, rồi mới dựa vào câu đó để đưa ra đáp án.

> **EN:**
> - **Cite back to the document.** After the model answers, have it find a quote that supports each claim and take back any claim it can't support. A person can then check every claim that's left.

**VI:** - **Trích dẫn ngược lại tài liệu.** Sau khi model trả lời, yêu cầu nó tìm một trích dẫn chứng minh cho từng nhận định và rút lại bất kỳ nhận định nào không có căn cứ. Sau đó, con người có thể kiểm tra lại từng nhận định còn lại.

> **EN:**
> - **Add a verification pass.** Send a second request whose job is to [check the answer the first request gave](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations#advanced-techniques).

**VI:** - **Thêm một bước xác minh (verification pass).** Gửi một request thứ hai với nhiệm vụ [kiểm tra lại câu trả lời mà request đầu tiên đã đưa ra](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations#advanced-techniques).

> **EN:**
> - **Restrict outside knowledge.** Tell the model to answer from the document alone and to leave out what it learned in training.

**VI:** - **Giới hạn kiến thức bên ngoài.** Yêu cầu model chỉ trả lời dựa trên tài liệu được cung cấp và bỏ qua những gì nó đã học trong quá trình huấn luyện.

> **EN:**
> Meridian uses the first two, because the first fills exactly the gap that step 1 found. The second makes every answer match a sentence in the report. Both take only a line or two added to the prompt Meridian already has.

**VI:** Meridian sử dụng hai cách đầu tiên, vì cách thứ nhất lấp đúng khoảng trống mà bước 1 đã phát hiện, còn cách thứ hai đảm bảo mọi câu trả lời đều khớp với một câu có thật trong báo cáo. Cả hai đều chỉ cần thêm một hoặc hai dòng vào prompt hiện có của Meridian.

## Write the changes into the prompt
## Viết các thay đổi vào prompt

> **EN:**
> **State in the prompt when `null` is the right answer, and ask for the quote ahead of the answer.** The box below holds the new prompt, which is Meridian's prompt with both changes made. Find the line that does each job, and a note says what changed.

**VI:** **Nêu rõ trong prompt khi nào `null` là câu trả lời đúng, và yêu cầu trích dẫn trước khi đưa ra đáp án.** Khung bên dưới chứa prompt mới — chính là prompt của Meridian đã được áp dụng cả hai thay đổi. Hãy tìm dòng đảm nhận từng nhiệm vụ, và phần ghi chú sẽ cho biết điều gì đã thay đổi.

> **EN:**
> This is the whole new prompt. Select the line that does this job.

**VI:** Đây là toàn bộ prompt mới. Hãy chọn dòng đảm nhận nhiệm vụ này.

> **EN:**
> Job 1 of 4

**VI:** Nhiệm vụ 1 trên 4

> **EN:**
> You want the model to find its evidence before it answers.

**VI:** Bạn muốn model tìm bằng chứng trước khi trả lời.

> **EN:**
> You are extracting structured data from a Meridian
> monthly project report.

**VI:** Bạn đang trích xuất dữ liệu có cấu trúc từ một báo cáo dự án\nhằng tháng của Meridian.

> **EN:**
> If the report covers multiple projects, extract from the primary
> engagement (the first project presented).

**VI:** Nếu báo cáo đề cập nhiều dự án, hãy trích xuất từ dự án chính\n(dự án đầu tiên được trình bày).

> **EN:**
> Return a JSON object with exactly these fields:
> - "project_id": the project identifier (e.g. "MER-1234")
> - "schedule_status": one of "on_track", "at_risk", "delayed"
> - "top_risk": the top risk for the period, as a single sentence

**VI:** Trả về một đối tượng JSON với chính xác các trường sau:\n- "project_id": mã định danh dự án (ví dụ: "MER-1234")\n- "schedule_status": một trong các giá trị "on_track", "at_risk", "delayed"\n- "top_risk": rủi ro hàng đầu trong kỳ, viết thành một câu duy nhất

> **EN:**
> If the report does not state the top risk, output top_risk: null.
> Do not infer. Quote the sentence that establishes the top risk
> inside ... tags before emitting JSON.

**VI:** Nếu báo cáo không nêu rủi ro hàng đầu, hãy xuất ra top_risk: null.\nKhông được suy diễn. Hãy trích dẫn nguyên văn câu xác lập rủi ro hàng đầu\nbên trong cặp thẻ ... trước khi xuất JSON.

> **EN:**
> Return the  tags (or none when no risk is stated),
> then the JSON object, and no other text.

**VI:** Chỉ trả về cặp thẻ  (hoặc none khi không có rủi ro nào được nêu),\nsau đó là đối tượng JSON, và không kèm bất kỳ văn bản nào khác.

> **EN:**
> Report:

**VI:** Báo cáo:

> **EN:**
> {{report}}

**VI:** {{report}}

> **EN:**
> Next job
> Start over

**VI:** Nhiệm vụ tiếp theo\nLàm lại từ đầu

> **EN:**
> Take case r045 again. The model now has to point to a sentence that shows a risk, and the report's own words show none: "the team does not anticipate any issues with the renewal." When a report holds no sentence like that, the new prompt says what to return: `none`, then `null`.

**VI:** Hãy xét lại case r045. Giờ đây model phải chỉ ra được một câu thể hiện rủi ro, trong khi câu chữ của báo cáo lại không có câu nào như vậy: "nhóm không lường trước bất kỳ vấn đề nào với việc gia hạn." Khi báo cáo không chứa câu nào như thế, prompt mới đã quy định rõ cần trả về gì: `none`, rồi đến `null`.

> **EN:**
> Your code has one new job too. Since the quote now comes first in the response, the whole text is no longer valid JSON, and `json.loads` on it fails. Parse only what follows the closing `` tag.

**VI:** Code của bạn cũng có thêm một việc mới. Vì phần trích dẫn giờ xuất hiện trước trong phản hồi, toàn bộ chuỗi văn bản không còn là JSON hợp lệ nữa, nên gọi `json.loads` trực tiếp lên đó sẽ bị lỗi. Hãy chỉ parse phần nội dung nằm sau thẻ đóng ``.

```python
answer = json.loads(text.split("")[-1])
```

## Rerun all 50 cases on all three models
## Chạy lại toàn bộ 50 case trên cả ba model

> **EN:**
> **Rerun the eval with the new prompt, keeping the same 50 cases and the same three models.**

**VI:** **Chạy lại bộ eval với prompt mới, giữ nguyên 50 case và cả ba model như cũ.**

> **EN:**
> |  | Typical | Multi-project | Missing risk | Overall |
> | --- | --- | --- | --- | --- |
> | Old prompt | 90% | 100% | 50% | 84% |
> | New prompt | 100% | 100% | 100% | 100% |

**VI:** |  | Thông thường | Nhiều dự án | Thiếu mục rủi ro | Tổng thể |
| --- | --- | --- | --- | --- |
| Prompt cũ | 90% | 100% | 50% | 84% |
| Prompt mới | 100% | 100% | 100% | 100% |

> **EN:**
> *The share of cases Haiku 4.5 got right, with the old prompt and with the new prompt.*

**VI:** *Tỷ lệ case mà Haiku 4.5 trả lời đúng với prompt cũ và với prompt mới.*

> **EN:**
> None of the five unsupported answers came back, and Haiku 4.5 now scores above the accuracy floor.

**VI:** Không còn câu trả lời không có căn cứ nào trong năm case trước đó xuất hiện lại, và Haiku 4.5 giờ đã đạt điểm vượt ngưỡng chính xác tối thiểu.

> **EN:**
> In the next table, run cost is the price of one model's pass through all 50 cases, and cost per completed task divides that by the number of correct answers.

**VI:** Trong bảng tiếp theo, chi phí mỗi lượt chạy là tổng giá của một lượt model chạy qua cả 50 case, còn chi phí trên mỗi tác vụ hoàn thành được tính bằng cách lấy tổng chi phí đó chia cho số câu trả lời đúng.

> **EN:**
> | Model | Typical | Multi-project | Missing risk | Overall | Run cost | Cost per completed task |
> | --- | --- | --- | --- | --- | --- | --- |
> | Haiku 4.5 | 100% | 100% | 100% | 100% | $0.0468 | $0.0009 |
> | Sonnet 5 | 100% | 100% | 100% | 100% | $0.1250 | $0.0025 |
> | Opus 5 | 100% | 100% | 100% | 100% | $0.3040 | $0.0061 |

**VI:** | Model | Thông thường | Nhiều dự án | Thiếu mục rủi ro | Tổng thể | Chi phí lượt chạy | Chi phí mỗi tác vụ hoàn thành |
| --- | --- | --- | --- | --- | --- | --- |
| Haiku 4.5 | 100% | 100% | 100% | 100% | $0.0468 | $0.0009 |
| Sonnet 5 | 100% | 100% | 100% | 100% | $0.1250 | $0.0025 |
| Opus 5 | 100% | 100% | 100% | 100% | $0.3040 | $0.0061 |

> **EN:**
> *All three models with the new prompt across 50 cases, against a 90% accuracy floor, at August 2026 standard prices. See [current prices](https://claude.com/pricing).*

**VI:** *Cả ba model với prompt mới trên 50 case, so với ngưỡng chính xác tối thiểu 90%, tính theo mức giá tiêu chuẩn tháng 8 năm 2026. Xem [bảng giá hiện tại](https://claude.com/pricing).*

> **EN:**
> Every model now clears the floor, so Meridian chooses on cost per completed task, and Haiku 4.5's is the lowest.

**VI:** Mọi model giờ đều vượt qua ngưỡng yêu cầu, vì vậy Meridian lựa chọn dựa trên chi phí mỗi tác vụ hoàn thành — và Haiku 4.5 là thấp nhất.

## Check every column, then decide on an upgrade
## Kiểm tra tất cả các cột kết quả, sau đó mới quyết định nâng cấp

> **EN:**
> **Look at every column in both runs, not only the one you set out to fix.** A change that helps one kind of case can break another, so [check for that after every change](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents).

**VI:** **Hãy xem xét mọi cột kết quả ở cả hai lần chạy, đừng chỉ nhìn vào cột bạn định sửa.** Một thay đổi giúp cải thiện loại case này có thể làm hỏng loại case khác, vì vậy hãy [kiểm tra điều đó sau mỗi lần thay đổi](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents).

> **EN:**
> Count the unsupported answers and any correct answers that turned wrong. Meridian lost none of its correct answers.

**VI:** Hãy đếm cả số câu trả lời không có căn cứ lẫn bất kỳ câu trả lời vốn đúng nhưng nay lại thành sai. Meridian không bị mất câu trả lời đúng nào.

> **EN:**
> The three typical cases that failed on `schedule_status` passed this time, though no change touched that field's line. A model can answer the same case differently from one run to the next, so [run every setup two or more times before you trust a score](https://github.com/anthropics/claude-cookbooks/blob/main/cost_optimization/cost_optimization.ipynb).

**VI:** Ba case thông thường trước đây sai ở trường `schedule_status` lần này đã vượt qua, dù không có thay đổi nào đụng đến dòng mô tả trường đó. Một model có thể trả lời cùng một case khác nhau giữa các lần chạy, do đó hãy [chạy mỗi thiết lập từ hai lần trở lên trước khi tin tưởng một điểm số](https://github.com/anthropics/claude-cookbooks/blob/main/cost_optimization/cost_optimization.ipynb).

> **EN:**
> Keep changing the prompt and rerunning while the score moves. When it stops moving short of your accuracy floor, rerun the same cases at a higher [effort level](https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence#tune-effort), which lets the model think more. Higher effort spends more tokens, so compare its cost with the next model up.

**VI:** Hãy tiếp tục chỉnh sửa prompt và chạy lại khi điểm số vẫn đang cải thiện. Khi điểm số ngừng tăng nhưng vẫn chưa đạt ngưỡng độ chính xác tối thiểu của bạn, hãy chạy lại đúng các trường hợp đó ở [mức effort](https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence#tune-effort) cao hơn để model có thể suy nghĩ sâu hơn. Mức effort cao hơn sẽ tiêu tốn nhiều token hơn, vì vậy hãy so sánh chi phí của nó với model ở bậc cao hơn tiếp theo.

> **EN:**
> If the score still falls short, [the model lacks a capability, and that's when to upgrade](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model#option-1-start-efficiency-first). If you're starting your own eval today, begin with Claude Haiku 5.5, the current Haiku model. Its effort defaults to `medium`, so you have higher levels to try.

**VI:** Nếu điểm số vẫn chưa đạt yêu cầu, [model đang thiếu năng lực cần thiết, và đó là lúc bạn nên nâng cấp](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model#option-1-start-efficiency-first). Nếu bạn bắt đầu xây dựng eval của riêng mình ngay hôm nay, hãy khởi đầu với Claude Haiku 5.5, phiên bản Haiku hiện tại. Mức effort mặc định của model này là `medium`, nên bạn vẫn còn các mức cao hơn để thử nghiệm.

## The bottom line
## Tóm lại

> **EN:**
> - Start by reading the failed cases, grouped by the kind of report each one is and the field it got wrong.

**VI:** - Bắt đầu bằng việc đọc các trường hợp thất bại, phân nhóm theo từng loại báo cáo và trường dữ liệu bị sai.

> **EN:**
> - Fix what the prompt leaves out by saying what to return when the document holds no answer and by asking for the quote first.

**VI:** - Bổ sung những điểm còn thiếu trong prompt bằng cách chỉ rõ giá trị cần trả về khi tài liệu không có câu trả lời và yêu cầu trích dẫn câu văn trước.

> **EN:**
> - Rerun the same cases two or more times, and check that unsupported answers drop while no correct answer turns wrong.

**VI:** - Chạy lại đúng các trường hợp đó từ hai lần trở lên, đồng thời kiểm tra để chắc chắn rằng các câu trả lời thiếu căn cứ giảm xuống mà không có câu trả lời đúng nào bị biến thành sai.

> **EN:**
> - Upgrade to a bigger model only once prompt changes and a higher effort level stop moving the score.

**VI:** - Chỉ nâng cấp lên model lớn hơn sau khi việc chỉnh sửa prompt và tăng mức effort đều không còn giúp cải thiện điểm số.

---

### Updated Prompt Snippet (with explicit `<source>` XML tags)
### Đoạn Prompt Đã Cập Nhật (với thẻ XML `<source>` tường minh)

## Write the changes into the prompt
## Đưa các thay đổi vào prompt

> **EN:**
> **State in the prompt when `null` is the right answer, and ask for the quote ahead of the answer.** The box below holds the new prompt, which is Meridian's prompt with both changes made. Find the line that does each job, and a note says what changed.

**VI:** **Nêu rõ trong prompt khi nào `null` là đáp án đúng, và yêu cầu trích dẫn trước khi đưa ra câu trả lời.** Khung bên dưới chứa prompt mới của Meridian đã được áp dụng cả hai thay đổi trên. Hãy tìm dòng đảm nhận từng nhiệm vụ, kèm theo ghi chú giải thích những gì đã thay đổi.

> **EN:**
> Take case r045 again. The model now has to point to a sentence that shows a risk, and the report's own words show none: "the team does not anticipate any issues with the renewal." When a report holds no sentence like that, the new prompt says what to return: `<source>none</source>`, then `null`.

**VI:** Hãy xem lại trường hợp r045. Giờ đây model phải chỉ ra một câu văn cho thấy có rủi ro, trong khi chính báo cáo lại không nêu rủi ro nào: "the team does not anticipate any issues with the renewal." Khi một báo cáo không chứa câu nào như vậy, prompt mới sẽ chỉ rõ kết quả cần trả về: `<source>none</source>`, rồi đến `null`.

> **EN:**
> Your code has one new job too. Since the quote now comes first in the response, the whole text is no longer valid JSON, and `json.loads` on it fails. Parse only what follows the closing `</source>` tag.

**VI:** Code của bạn cũng có thêm một việc mới. Vì phần trích dẫn giờ đứng đầu phản hồi, toàn bộ chuỗi văn bản không còn là JSON hợp lệ nữa và hàm `json.loads` sẽ bị lỗi. Hãy chỉ phân tích cú pháp (parse) phần đứng sau thẻ đóng `</source>`.

```python
answer = json.loads(text.split("</source>")[-1])
```
