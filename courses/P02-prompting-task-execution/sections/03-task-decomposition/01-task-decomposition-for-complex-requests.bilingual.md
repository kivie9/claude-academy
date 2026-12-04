# 3.1 — Task Decomposition for Complex Requests
**Tiêu đề (VI):** Phân rã Tác vụ cho các Yêu cầu Phức tạp
- **Khóa học:** Prompting & Task Execution · **Chương 3:** Task Decomposition
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/prompting-task-execution/486636/scorm/2dk4fzu1k4lj
- **Bản tiếng Anh nguyên gốc:** [`01-task-decomposition-for-complex-requests.en.md`](./01-task-decomposition-for-complex-requests.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Task Decomposition · · · 10 min*

**VI:** *Bài giảng · Phân rã Tác vụ · · · 10 phút*

> **EN:**
> Some requests are too large to specify as a single instruction.

**VI:** Một số yêu cầu quá lớn để gói gọn trong một chỉ dẫn đơn lẻ.

> **EN:**
> When a task has several distinct stages, packing it into one prompt produces shallow work on every stage. Decomposition is how you break a complex request into a sequence Claude can execute well.

**VI:** Khi một tác vụ gồm nhiều giai đoạn tách biệt, nhồi nhét tất cả vào một prompt sẽ khiến giai đoạn nào cũng bị xử lý hời hợt. Phân rã (Decomposition) là cách bạn chia nhỏ một yêu cầu phức tạp thành một chuỗi các bước để Claude thực thi thật tốt.

> **EN:**
> Decomposition means splitting a multi-part problem into discrete, ordered steps, then running them in sequence rather than asking for everything at once. A vendor evaluation is a good example: it is really four tasks wearing one sentence.

**VI:** Phân rã nghĩa là tách một bài toán nhiều phần thành các bước rời rạc, có thứ tự, rồi chạy tuần tự từng bước thay vì đòi hỏi mọi thứ cùng một lúc. Đánh giá nhà cung cấp là một ví dụ điển hình: thực chất đó là bốn tác vụ khác nhau khoác chung một câu yêu cầu.

## The single-prompt version that underperforms
## Phiên bản một-prompt-duy-nhất kém hiệu quả

> **EN:**
> Single prompt

**VI:** Prompt đơn lẻ

> **EN:**
> "Evaluate these three vendors and tell me which to pick."

**VI:** "Hãy đánh giá ba nhà cung cấp này và cho tôi biết nên chọn bên nào."

> **EN:**
> Claude has to invent criteria, apply them, weigh trade-offs, and recommend, all in one pass. It will do all four shallowly and you will not see the reasoning behind the recommendation.

**VI:** Claude phải tự nghĩ ra tiêu chí, tự chấm điểm, tự cân nhắc đánh đổi và tự đề xuất — tất cả trong một lượt. Nó sẽ làm cả bốn việc một cách nông cạn và bạn cũng không thấy được lập luận đằng sau khuyến nghị đó.

## The decomposed version
## Phiên bản đã phân rã

> **EN:**
> 1

**VI:** 1

> **EN:**
> Derive criteria

**VI:** Xây dựng bộ tiêu chí

> **EN:**
> 2

**VI:** 2

> **EN:**
> Score vendors

**VI:** Chấm điểm các nhà cung cấp

> **EN:**
> 3

**VI:** 3

> **EN:**
> Raise trade-offs

**VI:** Nêu các điểm đánh đổi

> **EN:**
> 4

**VI:** 4

> **EN:**
> Recommend

**VI:** Đưa ra khuyến nghị

> **EN:**
> Each step produces a checkable intermediate result. If the criteria in Step 1 are wrong, you catch it before scoring, not after the recommendation. Decomposition also makes the work auditable, which matters when someone asks how the recommendation was reached.

**VI:** Mỗi bước tạo ra một kết quả trung gian có thể kiểm tra được. Nếu bộ tiêu chí ở Bước 1 bị sai, bạn phát hiện ngay trước khi chấm điểm chứ không phải đợi đến sau khi đã có khuyến nghị. Phân rã cũng giúp công việc có thể kiểm toán (auditable), điều rất quan trọng khi có người hỏi vì sao lại đi đến khuyến nghị đó.

## One conversation or several
## Giữ trong một hội thoại hay tách nhiều hội thoại

> **EN:**
> Keep sequential steps that build on each other in one conversation, so each step sees the prior results. Move to a separate conversation when a step is genuinely independent, or when the conversation has grown long enough that early context is degrading. That judgment connects directly to the context-management skills from Module 1.

**VI:** Hãy giữ các bước tuần tự kế thừa lẫn nhau trong cùng một cuộc trò chuyện để mỗi bước đều nhìn thấy kết quả trước đó. Chuyển sang một cuộc trò chuyện riêng khi một bước thực sự độc lập, hoặc khi cuộc trò chuyện đã quá dài khiến ngữ cảnh ban đầu bị suy giảm. Phán đoán này gắn trực tiếp với kỹ năng quản lý ngữ cảnh ở Học phần 1.
