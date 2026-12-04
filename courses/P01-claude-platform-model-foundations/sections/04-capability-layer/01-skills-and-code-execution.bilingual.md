# 4.1 — Skills and Code Execution
**Tiêu đề (VI):** Skills và Code Execution
- **Khóa học:** Claude Platform & Model Foundations · **Chương 4:** Capability Layer
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-platform-model-foundations/486586/scorm/150nrjj19ybs6
- **Bản tiếng Anh nguyên gốc:** [`01-skills-and-code-execution.en.md`](./01-skills-and-code-execution.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Capability Layer · · · 12 min*

**VI:** *Bài giảng · Lớp tính năng năng lực · · · 12 phút*

> **EN:**
> Entry points determine where you work. The capability layer determines what Claude can do within that entry point.

**VI:** Điểm truy cập quyết định nơi bạn làm việc. Lớp tính năng năng lực quyết định những gì Claude có thể làm được bên trong điểm truy cập đó.

> **EN:**
> Three features extend Claude's default text-generation behavior in ways that matter for professional work: **Skills** for consistent procedures, **Code Execution** for verified computation, and **Memory** for continuity across sessions.

**VI:** Ba tính năng mở rộng hành vi tạo văn bản mặc định của Claude theo hướng thiết thực cho công việc chuyên môn gồm: **Skills** để chuẩn hóa quy trình, **Code Execution** để tính toán có kiểm chứng và **Memory** để duy trì tính liên tục giữa các phiên.

## The four-layer model
## Mô hình bốn lớp

> **EN:**
> Think of the relationship between layers in the following way:

**VI:** Hãy hình dung mối quan hệ giữa các lớp theo cách sau:

> **EN:**
> Layer

**VI:** Lớp

#### Projects carry context
#### Projects lưu giữ ngữ cảnh

> **EN:**
> Flip ↻

**VI:** Lật thẻ ↻

> **EN:**
> What background knowledge and standing instructions apply to this workstream.

**VI:** Kiến thức nền và các chỉ dẫn cố định áp dụng cho luồng công việc này.

> **EN:**
> Layer

**VI:** Lớp

#### Skills define procedures
#### Skills định nghĩa quy trình

> **EN:**
> Flip ↻

**VI:** Lật thẻ ↻

> **EN:**
> How a specific task should be executed, consistently, every time.

**VI:** Cách một tác vụ cụ thể cần được thực thi một cách nhất quán qua mọi lần chạy.

> **EN:**
> Layer

**VI:** Lớp

#### Code Execution verifies computations
#### Code Execution kiểm chứng phép tính

> **EN:**
> Flip ↻

**VI:** Lật thẻ ↻

> **EN:**
> When the result must be correct, not merely plausible.

**VI:** Khi kết quả bắt buộc phải chính xác, không chỉ dừng ở mức có vẻ hợp lý.

> **EN:**
> Layer

**VI:** Lớp

#### Memory persists continuity
#### Memory duy trì tính liên tục

> **EN:**
> Flip ↻

**VI:** Lật thẻ ↻

> **EN:**
> Relevant facts carry forward across sessions without re-entry.

**VI:** Các dữ kiện quan trọng được mang sang các phiên tiếp theo mà không cần nhập lại.

> **EN:**
> The layers are independent. Use any combination based on what the task requires. A one-off question needs none of them, while a recurring analytical workflow might use all four.

**VI:** Các lớp này hoạt động độc lập với nhau. Bạn có thể kết hợp tùy ý dựa trên yêu cầu tác vụ. Một câu hỏi đơn lẻ không cần lớp nào cả, trong khi một quy trình phân tích lặp lại hằng tuần có thể dùng cả bốn lớp.

### Tab: Skills
### Thẻ: Skills

> **EN:**
> Skills are reusable procedures. Anthropic provides built-in Skills for common professional tasks: creating, editing, and analyzing Excel spreadsheets, Word documents, PowerPoint decks, and PDFs. Custom Skills can be added via settings for task-specific workflows. Skills live at the account level, not inside any one Project, and Claude invokes them automatically when relevant in any conversation, inside or outside a Project. A Project's own configuration is its standing instructions and knowledge base; an active Skill tells Claude to follow a defined procedure for that task type, consistently, wherever it applies.

**VI:** Skills là các quy trình có thể tái sử dụng. Anthropic cung cấp sẵn các Skill tích hợp cho những tác vụ chuyên môn phổ biến: tạo, chỉnh sửa và phân tích bảng tính Excel, tài liệu Word, slide PowerPoint và tệp PDF. Bạn cũng có thể thêm Custom Skills trong phần cài đặt cho các quy trình đặc thù. Skills được lưu ở cấp độ tài khoản chứ không nằm riêng trong một Project nào, và Claude sẽ tự động kích hoạt chúng khi phù hợp ở bất kỳ cuộc trò chuyện nào, dù trong hay ngoài Project. Cấu hình riêng của Project là chỉ dẫn cố định và kho tri thức; còn một Skill đang bật sẽ hướng dẫn Claude tuân theo một quy trình xác định cho loại tác vụ đó một cách nhất quán ở mọi nơi áp dụng.

> **EN:**
> **There are two things to keep in mind about Skills:**

**VI:** **Có hai điều cần lưu ý về Skills:**

> **EN:**
> First, Skills reduce variance, but they do not eliminate it. A Skill that generates weekly reports in a consistent format will still produce different prose each time it is run. Review stays in your workflow regardless of how well the Skill is configured.

**VI:** Thứ nhất, Skills giúp giảm độ biến thiên nhưng không triệt tiêu hoàn toàn. Một Skill tạo báo cáo tuần theo đúng mẫu cố định vẫn sẽ viết ra câu chữ khác nhau ở mỗi lần chạy. Bước rà soát vẫn cần giữ lại trong quy trình của bạn bất kể Skill được cấu hình tốt đến đâu.

> **EN:**
> Second, Skills require a trust evaluation. A Skill has access to whatever you give Claude access to during the session. Before enabling a third-party Skill, review its source and the permissions it requests. Anthropic-provided Skills and Skills approved by your organization are the lower-risk starting point. Module 6 covers this evaluation in full.

**VI:** Thứ hai, Skills đòi hỏi bước đánh giá mức độ tin cậy. Một Skill có quyền truy cập vào mọi thứ bạn cấp cho Claude trong phiên làm việc. Trước khi bật một Skill của bên thứ ba, hãy kiểm tra nguồn gốc và các quyền mà nó yêu cầu. Skills do Anthropic cung cấp và Skills được tổ chức của bạn phê duyệt là điểm khởi đầu ít rủi ro hơn. Học phần 6 sẽ trình bày đầy đủ cách đánh giá này.

### Tab: Code Execution
### Thẻ: Code Execution

> **EN:**
> Code Execution is Claude's sandboxed computation environment. Claude writes and runs code internally, then returns the result. You do not write the code yourself.

**VI:** Code Execution là môi trường tính toán cô lập (sandbox) của Claude. Claude tự viết và chạy mã nguồn bên trong môi trường này rồi trả về kết quả. Bạn không cần tự viết code.

> **EN:**
> **Why this distinction matters:** Claude generates prose by producing the most probable next sequence of text. This works well for language tasks. For computation, it produces plausible-looking numbers that may or may not be accurate. Code Execution produces a verified result by running the calculation.

**VI:** **Vì sao sự khác biệt này quan trọng:** Claude tạo văn bản bằng cách dự đoán chuỗi từ tiếp theo có xác suất cao nhất. Cơ chế này rất tốt cho tác vụ ngôn ngữ. Nhưng với phép tính, nó có thể sinh ra những con số trông hợp lý nhưng chưa chắc đúng. Code Execution tạo ra kết quả đã kiểm chứng bằng cách thực sự chạy phép tính.

> **EN:**
> Use Code Execution instead of asking Claude to calculate when:

**VI:** Hãy dùng Code Execution thay vì yêu cầu Claude tự nhẩm tính khi:

> **EN:**
> - Any numeric output will be used or reported (calculations, projections, summaries of figures)

**VI:** - Bất kỳ đầu ra số học nào sẽ được sử dụng hoặc đưa vào báo cáo (phép tính, dự phóng, tổng hợp số liệu)

> **EN:**
> - Data needs to be transformed or cleaned (date normalization, deduplication, field formatting)

**VI:** - Dữ liệu cần được biến đổi hoặc làm sạch (chuẩn hóa ngày tháng, khử trùng lặp, định dạng trường dữ liệu)

> **EN:**
> - The output needs to be a chart or visualization

**VI:** - Đầu ra cần là biểu đồ hoặc hình ảnh trực quan hóa

> **EN:**
> - The output needs to be a real downloadable file (.xlsx, .pptx, .docx, .pdf)

**VI:** - Đầu ra cần là một tệp thực sự tải xuống được (.xlsx, .pptx, .docx, .pdf)
