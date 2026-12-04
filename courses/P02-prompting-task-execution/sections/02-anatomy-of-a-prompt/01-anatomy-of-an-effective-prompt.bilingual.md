# 2.1 — Anatomy of an Effective Prompt
**Tiêu đề (VI):** Giải phẫu một Prompt hiệu quả
- **Khóa học:** Prompting & Task Execution · **Chương 2:** Anatomy of a Prompt
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/prompting-task-execution/486636/scorm/2dk4fzu1k4lj
- **Bản tiếng Anh nguyên gốc:** [`01-anatomy-of-an-effective-prompt.en.md`](./01-anatomy-of-an-effective-prompt.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Anatomy of a Prompt · · · 12 min*

**VI:** *Bài giảng · Cấu trúc của một Prompt · · · 12 phút*

> **EN:**
> A strong prompt is built from components, and most weak prompts are missing one or more of them.

**VI:** Một prompt mạnh được lắp ghép từ nhiều thành phần, và phần lớn prompt yếu đều đang thiếu một hoặc vài thành phần trong số đó.

> **EN:**
> Naming the components turns prompting from guesswork into a checklist you can run before sending any non-trivial request.

**VI:** Gọi tên rõ từng thành phần biến việc viết prompt từ phỏng đoán cảm tính thành một danh sách kiểm tra (checklist) bạn có thể rà nhanh trước khi gửi bất kỳ yêu cầu quan trọng nào.

## The component stack
## Bộ năm thành phần (Component stack)

> **EN:**
> Five components carry almost all the weight in a professional prompt. Flip each card to see what it controls.

**VI:** Năm thành phần gánh gần như toàn bộ sức nặng của một prompt chuyên nghiệp. Lật từng thẻ để xem mỗi thành phần kiểm soát điều gì.

> **EN:**
> Component

**VI:** Thành phần

#### Role
#### Role (Vai trò)

> **EN:**
> Flip ↻

**VI:** Lật thẻ ↻

> **EN:**
> Who you want Claude to be for this task: a financial analyst, an editor, a policy reviewer. Role sets the vocabulary, depth, and assumptions Claude brings.

**VI:** Bạn muốn Claude đóng vai ai cho tác vụ này: một chuyên viên phân tích tài chính, một biên tập viên hay một người rà soát chính sách. Role định hình vốn từ vựng, chiều sâu phân tích và các giả định nền mà Claude mang vào.

> **EN:**
> Component

**VI:** Thành phần

#### Context
#### Context (Ngữ cảnh)

> **EN:**
> Flip ↻

**VI:** Lật thẻ ↻

> **EN:**
> The background Claude cannot know unless you provide it: the audience, the situation, prior decisions, the source material. This is the component professionals most often omit.

**VI:** Thông tin nền mà Claude không thể tự biết nếu bạn không cung cấp: đối tượng người đọc, tình huống cụ thể, các quyết định trước đó, tài liệu nguồn. Đây là thành phần người dùng chuyên nghiệp hay bỏ sót nhất.

> **EN:**
> Component

**VI:** Thành phần

#### Task
#### Task (Nhiệm vụ)

> **EN:**
> Flip ↻

**VI:** Lật thẻ ↻

> **EN:**
> The specific action, stated as a clear instruction. "Summarize," "compare," "draft," "identify": one primary verb, stated unambiguously.

**VI:** Hành động cụ thể được phát biểu thành một chỉ dẫn rõ ràng. "Tóm tắt", "so sánh", "soạn thảo", "xác định": một động từ chính, diễn đạt không mơ hồ.

> **EN:**
> Component

**VI:** Thành phần

#### Constraints
#### Constraints (Ràng buộc)

> **EN:**
> Flip ↻

**VI:** Lật thẻ ↻

> **EN:**
> The boundaries: length, tone, what to include, what to leave out, what to avoid. Constraints are how you keep the output usable without heavy editing.

**VI:** Các đường biên giới hạn: độ dài, giọng điệu, cần đưa vào những gì, cần bỏ qua những gì, cần tránh điều gì. Constraints giúp bạn giữ đầu ra dùng được ngay mà không phải chỉnh sửa nặng tay.

> **EN:**
> Component

**VI:** Thành phần

#### Output format
#### Output format (Định dạng đầu ra)

> **EN:**
> Flip ↻

**VI:** Lật thẻ ↻

> **EN:**
> The shape of the result: a table, a bulleted list, a three-paragraph memo, a draft email. Stating the format up front saves an iteration.

**VI:** Hình hài của kết quả: một bảng biểu, danh sách gạch đầu dòng, bản ghi nhớ ba đoạn hay một email nháp. Nêu rõ định dạng ngay từ đầu giúp bạn tiết kiệm hẳn một vòng chỉnh sửa.

> **EN:**
> Not every prompt needs all five. A quick question needs a task and maybe a constraint. A client deliverable needs all five. The skill is noticing which components a given task requires.

**VI:** Không phải prompt nào cũng cần đủ cả năm thành phần. Một câu hỏi nhanh chỉ cần Task và có thể thêm một Constraint. Một tài liệu gửi khách hàng thì cần đủ cả năm. Kỹ năng nằm ở việc nhận biết tác vụ hiện tại cần những thành phần nào.

## Description in practice
## Thực hành Description

> **EN:**
> The Description competency is the habit of making each component explicit instead of assuming Claude will infer it. Unless you connect a source through a Connector, Claude cannot see your inbox, your org chart, or last week's meeting, and even with a connector, Claude sees only what you have allowed it to access. Anything that lives only in your head or outside a connected source is a context gap, and context gaps are the single most common reason a prompt underperforms for new users.

**VI:** Năng lực Description là thói quen nêu tường minh từng thành phần thay vì mặc định Claude sẽ tự suy ra. Trừ khi bạn kết nối một nguồn dữ liệu qua Connector, Claude không thể nhìn thấy hộp thư đến, sơ đồ tổ chức hay cuộc họp tuần trước của bạn; và ngay cả khi có Connector, Claude cũng chỉ thấy những gì bạn cấp quyền cho nó truy cập. Bất cứ điều gì chỉ nằm trong đầu bạn hoặc nằm ngoài nguồn đã kết nối đều là một khoảng trống ngữ cảnh (context gap) — và khoảng trống ngữ cảnh là nguyên nhân phổ biến số một khiến prompt kém hiệu quả với người dùng mới.

## Diagnosing a weak prompt
## Chẩn đoán một prompt yếu

> **EN:**
> Hold a disappointing prompt against the component stack and the gap usually becomes obvious. Missing context produces generic output. An ambiguous task verb produces the wrong action. Absent constraints produce output that is the wrong length or tone. The components are also a diagnostic checklist, which is why Lesson 4 returns to them when output falls short.

**VI:** Đối chiếu một prompt cho kết quả thất vọng với bộ năm thành phần và bạn sẽ thấy ngay lỗ hổng. Thiếu Context tạo ra đầu ra chung chung. Động từ Task mơ hồ dẫn đến hành động sai. Thiếu Constraints cho ra đầu ra sai độ dài hoặc sai giọng điệu. Các thành phần này đồng thời là một bảng kiểm tra chẩn đoán, đó là lý do Bài 4 quay lại dùng chúng khi đầu ra chưa đạt yêu cầu.
