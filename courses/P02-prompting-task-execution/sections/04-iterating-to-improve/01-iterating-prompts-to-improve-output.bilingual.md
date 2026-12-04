# 4.1 — Iterating Prompts to Improve Output
**Tiêu đề (VI):** Lặp lại tinh chỉnh Prompt để cải thiện Đầu ra
- **Khóa học:** Prompting & Task Execution · **Chương 4:** Iterating to Improve
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/prompting-task-execution/486636/scorm/2dk4fzu1k4lj
- **Bản tiếng Anh nguyên gốc:** [`01-iterating-prompts-to-improve-output.en.md`](./01-iterating-prompts-to-improve-output.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Iterating to Improve · · · 8 min*

**VI:** *Bài giảng · Lặp lại để Cải thiện · · · 8 phút*

> **EN:**
> A first draft from Claude rarely lands perfectly. The skill is not rewriting the whole prompt when output disappoints. It is reading the output to diagnose which component fell short, then fixing that one thing.

**VI:** Bản nháp đầu tiên từ Claude hiếm khi đạt chuẩn ngay lập tức. Kỹ năng cần có không phải là viết lại toàn bộ prompt khi đầu ra chưa ưng ý, mà là đọc kết quả để chẩn đoán xem thành phần nào đang hụt, rồi sửa đúng điểm đó.

## Output deficiencies are prompt diagnostics
## Khiếm khuyết ở đầu ra là tín hiệu chẩn đoán prompt

> **EN:**
> Each kind of disappointment points back to a specific component:

**VI:** Mỗi kiểu kết quả chưa đạt đều trỏ ngược về một thành phần cụ thể:

> **EN:**
> | Symptom | Likely cause | Fix |
> | --- | --- | --- |
> | Output is generic or off-base | The context was thin | Add the background Claude could not infer |
> | Output answered the wrong question | The task verb was ambiguous | Sharpen the instruction |
> | Output is the wrong length, tone, or shape | A constraint or the format was missing | Add it |
> | Output is close but misses on one section |  | Iterate on that section only; do not discard a draft that is mostly right |

**VI:** | Triệu chứng | Nguyên nhân khả dĩ | Cách sửa |
| --- | --- | --- |
| Đầu ra chung chung hoặc lệch trọng tâm | Context (ngữ cảnh) bị mỏng | Bổ sung thông tin nền Claude không thể tự suy ra |
| Đầu ra trả lời sai câu hỏi | Động từ Task (nhiệm vụ) mơ hồ | Siết lại chỉ dẫn cho sắc nét |
| Đầu ra sai độ dài, giọng điệu hoặc hình thức | Thiếu Constraint hoặc Output format | Bổ sung thành phần còn thiếu |
| Đầu ra gần đạt nhưng hụt ở một phần |  | Chỉ lặp lại tinh chỉnh riêng phần đó; đừng bỏ đi cả bản nháp vốn đã đúng phần lớn |

## Targeted revision, not wholesale rewriting
## Sửa đúng điểm nghẽn, không viết lại toàn bộ

> **EN:**
> When you rewrite the entire prompt, you lose the parts that worked and you cannot tell which change fixed the problem. Change the one component the output told you to change, resend, and compare. The same diagnostic discipline applies to troubleshooting any underperforming workflow, covered in depth in Module 7.

**VI:** Khi viết lại toàn bộ prompt, bạn làm mất luôn những phần đang chạy tốt và không biết chính xác thay đổi nào đã sửa được lỗi. Hãy sửa đúng một thành phần mà đầu ra vừa chỉ ra cho bạn, gửi lại và đối chiếu. Kỷ luật chẩn đoán tương tự cũng áp dụng khi xử lý sự cố cho bất kỳ workflow kém hiệu quả nào — nội dung sẽ được đi sâu ở Học phần 7.

## A live iteration cycle
## Một chu trình lặp lại thực tế

> **EN:**
> Watch the diagnose-and-fix loop run on one deliberately weak prompt.

**VI:** Quan sát vòng lặp chẩn đoán-và-sửa chạy trên một prompt cố tình viết yếu.

> **EN:**
> Round 1 prompt

**VI:** Prompt vòng 1

> **EN:**
> "Write a follow-up email to the client about the delayed deliverable."

**VI:** "Viết một email theo dõi gửi khách hàng về việc giao sản phẩm bị trễ."

> **EN:**
> Round 1 output

**VI:** Đầu ra vòng 1

> **EN:**
> A generic, slightly defensive three-paragraph email that does not say when the deliverable will arrive or why it slipped. **Diagnosis:** the context is thin (no reason, no new date) and there is no tone constraint.

**VI:** Một email ba đoạn chung chung, hơi mang tính phòng thủ, không nói rõ khi nào sản phẩm sẽ tới hay vì sao bị trễ. **Chẩn đoán:** Context bị mỏng (không có lý do, không có ngày giao mới) và thiếu ràng buộc về giọng điệu.

> **EN:**
> Round 2 prompt

**VI:** Prompt vòng 2

> **EN:**
> "Write a follow-up to the client about the two-day delay on the analytics deliverable. The cause was a data-quality issue we have now fixed; new delivery is Thursday. Tone: accountable, not over-apologetic. Keep it under 120 words."

**VI:** "Viết email cập nhật gửi khách hàng về việc trễ hai ngày đối với báo cáo phân tích. Nguyên nhân là sự cố chất lượng dữ liệu mà chúng tôi hiện đã khắc phục xong; thời gian bàn giao mới là thứ Năm. Giọng điệu: nhận trách nhiệm thẳng thắn, không xin lỗi quá đà. Giữ độ dài dưới 120 từ."

> **EN:**
> Round 2 output

**VI:** Đầu ra vòng 2

> **EN:**
> A tight, accountable note with the cause, the new date, and a confident close. **Diagnosis:** strong; only the subject line is missing.

**VI:** Một thông điệp gọn gàng, có trách nhiệm với đầy đủ nguyên nhân, ngày giao mới và lời kết tự tin. **Chẩn đoán:** đã rất tốt; chỉ còn thiếu dòng tiêu đề (subject line).

> **EN:**
> Round 3 prompt

**VI:** Prompt vòng 3

> **EN:**
> "Good. Add a subject line that signals resolution, not just delay."

**VI:** "Tốt rồi. Hãy thêm một dòng tiêu đề thể hiện tinh thần đã có hướng giải quyết, chứ không chỉ nhấn mạnh việc trễ hạn."

> **EN:**
> Three rounds, each changing exactly the component the previous output exposed. No round threw away working text, and by round three the improvement was marginal, the signal to stop.

**VI:** Ba vòng lặp, mỗi vòng sửa đúng một thành phần mà đầu ra trước đó bộc lộ. Không vòng nào vứt bỏ phần nội dung đã ổn, và đến vòng ba mức cải thiện đã nhỏ dần — đó là tín hiệu nên dừng lại.

## Knowing when to stop
## Biết khi nào nên dừng

> **EN:**
> Iteration has converged when each additional round produces marginal change rather than improvement. At that point, further prompting yields less than a quick manual edit. Recognizing diminishing returns is part of the skill: the goal is a usable result, not a perfect prompt.

**VI:** Quá trình lặp lại đã hội tụ khi mỗi vòng bổ sung chỉ tạo ra thay đổi nhỏ chứ không còn cải thiện đáng kể. Tại điểm đó, tiếp tục viết thêm prompt mang lại ít giá trị hơn việc tự sửa tay nhanh một chút. Nhận biết quy luật hiệu suất giảm dần là một phần của kỹ năng: mục tiêu là kết quả dùng được, chứ không phải một câu prompt hoàn hảo.
