# 4.1 — Fact-Checking and Grounding Techniques
**Tiêu đề (VI):** Kỹ thuật Kiểm chứng Dữ kiện & Neo nguồn (Grounding)
- **Khóa học:** Evaluating & Validating Claude's Output · **Chương 4:** Fact-Checking & Grounding
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/evaluating-validating-claudes-output/486637/scorm/38okzl3o5djsl
- **Bản tiếng Anh nguyên gốc:** [`01-fact-checking-and-grounding-techniques.en.md`](./01-fact-checking-and-grounding-techniques.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Fact-Checking & Grounding · · · 10 min*

**VI:** *Bài giảng · Kiểm chứng Dữ kiện & Neo nguồn · · · 10 phút*

> **EN:**
> The strongest verification is built into the prompt, before the output exists.

**VI:** Lớp kiểm chứng mạnh nhất là lớp được cài sẵn ngay trong prompt, trước cả khi đầu ra hình thành.

> **EN:**
> A few prompt habits cut hallucinations at the source rather than catching them after the fact, and they make whatever remains far easier to audit.

**VI:** Chỉ cần vài thói quen viết prompt là bạn đã chặn được ảo giác từ gốc thay vì chạy theo sửa sau khi xong việc, đồng thời khiến phần còn lại dễ kiểm toán hơn rất nhiều.

### Tab: Prompt for verifiability
### Thẻ: Viết prompt để dễ kiểm chứng

> **EN:**
> **Permit "I don't know."** Tell Claude explicitly that admitting uncertainty is acceptable. Without that permission, a model under pressure to answer is more likely to fill the gap with something invented.

**VI:** **Cho phép nói "Tôi không biết".** Nêu rõ với Claude rằng thừa nhận sự không chắc chắn là hoàn toàn chấp nhận được. Nếu thiếu sự cho phép đó, một model chịu áp lực phải trả lời sẽ dễ điền vào chỗ trống bằng thông tin tự suy diễn.

> **EN:**
> **Restrict to provided sources.** For document work, instruct Claude to answer only from the materials you supplied and to flag anything those materials do not cover. This converts open-ended generation into bounded retrieval.

**VI:** **Giới hạn trong nguồn được cung cấp.** Khi làm việc với tài liệu, hãy chỉ dẫn Claude chỉ trả lời dựa trên tài liệu bạn đưa và gắn cờ mọi điểm mà tài liệu không đề cập. Cách này chuyển tác vụ từ sinh văn bản mở sang truy xuất có giới hạn.

> **EN:**
> **Require auditable citations.** Ask for the specific source and location behind each claim, in a form you can check. A citation you cannot trace is not a citation.

**VI:** **Yêu cầu trích dẫn kiểm chứng được.** Đòi hỏi nguồn cụ thể và vị trí chính xác đứng sau mỗi nhận định ở dạng bạn có thể tự tra cứu lại. Một trích dẫn không truy vết được thì không phải là trích dẫn.

### Tab: Grounding techniques
### Thẻ: Kỹ thuật neo nguồn (Grounding)

> **EN:**
> **Quote first, then analyze.** For long documents, ask Claude to extract the supporting quotes before drawing conclusions. Grounding the analysis in pulled quotes makes both the reasoning and the errors visible.

**VI:** **Trích dẫn trước, phân tích sau.** Với tài liệu dài, hãy yêu cầu Claude trích xuất nguyên văn các đoạn làm căn cứ trước khi rút ra kết luận. Neo phần phân tích vào các câu trích dẫn giúp cả mạch lập luận lẫn sai sót đều hiện rõ.

> **EN:**
> **Best-of-N comparison.** Re-run the same request and compare. Where the runs agree, confidence rises; where they diverge, you have found the soft spots that need a human look.

**VI:** **So sánh Best-of-N.** Chạy lại cùng một yêu cầu và đối chiếu kết quả. Chỗ nào các lần chạy trùng khớp thì độ tin cậy tăng lên; chỗ nào phân kỳ thì đó chính là điểm mờ cần con người xem kỹ.

> **EN:**
> **Validate against authoritative sources.** For claims that matter, check against a trusted external reference rather than a second Claude response. In-product aids help here: Claude for Excel can produce cell-level citations that tie figures back to their inputs.

**VI:** **Đối chiếu với nguồn thẩm quyền.** Với các nhận định quan trọng, hãy kiểm tra bằng nguồn tham chiếu tin cậy bên ngoài thay vì một câu trả lời thứ hai của Claude. Các công cụ tích hợp trong sản phẩm cũng hỗ trợ bước này: Claude for Excel có thể tạo trích dẫn tới từng ô tính, nối thẳng con số về dữ liệu đầu vào.

### Tab: Verbatim prompts
### Thẻ: Câu prompt mẫu nguyên văn

## The techniques as verbatim prompts
## Các kỹ thuật dưới dạng prompt dùng ngay

> **EN:**
> Each technique is a phrase you can paste. The wording is the skill.

**VI:** Mỗi kỹ thuật là một cụm câu bạn có thể dán vào dùng ngay. Cách chọn từ ngữ chính là kỹ năng.

> **EN:**
> Permission to not know

**VI:** Cho phép không biết

> **EN:**
> "If the answer is not supported by the documents I provided, say so explicitly rather than estimating. It is acceptable to answer 'the provided materials do not cover this.'"

**VI:** "Nếu câu trả lời không được chứng minh bởi các tài liệu tôi đã cung cấp, hãy nói rõ điều đó thay vì tự ước lượng. Bạn hoàn toàn có thể trả lời 'các tài liệu được cung cấp không đề cập đến nội dung này.'"

> **EN:**
> Source restriction

**VI:** Giới hạn nguồn tài liệu

> **EN:**
> "Answer using only the attached contract. Do not use general knowledge. For anything the contract does not address, list it under 'Not covered by this document.'"

**VI:** "Chỉ trả lời bằng thông tin trong hợp đồng đính kèm. Không sử dụng kiến thức tổng quát bên ngoài. Với bất kỳ nội dung nào hợp đồng không đề cập, hãy liệt kê dưới mục 'Không nằm trong phạm vi tài liệu này.'"

> **EN:**
> Auditable citation

**VI:** Trích dẫn kiểm toán được

> **EN:**
> "For every claim, cite the section and clause number it comes from, in parentheses, so I can verify it against the source."

**VI:** "Với mỗi nhận định, hãy trích dẫn số mục và số điều khoản tương ứng trong ngoặc đơn để tôi có thể đối chiếu lại với tài liệu gốc."

> **EN:**
> Quote-grounding

**VI:** Neo theo trích dẫn nguyên văn

> **EN:**
> "Before you analyze, extract the exact sentences from the document that bear on my question. Then base your analysis only on those quotes."

**VI:** "Trước khi phân tích, hãy trích xuất nguyên văn các câu trong tài liệu có liên quan trực tiếp đến câu hỏi của tôi. Sau đó chỉ xây dựng phần phân tích dựa trên các trích dẫn đó."

> **EN:**
> The verification checklist

**VI:** Danh sách kiểm tra trước khi tin dùng

> **EN:**
> Before relying on an output: did I allow uncertainty, restrict to sources where appropriate, require citations I can audit, and check the high-stakes claims against something authoritative? Building these into the prompt is cheaper than rebuilding trust in the output afterward.

**VI:** Trước khi dựa vào một đầu ra: tôi đã cho phép Claude thừa nhận sự bất định chưa, đã giới hạn phạm vi nguồn khi cần chưa, đã yêu cầu trích dẫn kiểm toán được chưa, và đã kiểm chứng các nhận định quan trọng bằng nguồn có thẩm quyền chưa? Cài sẵn những điều này vào prompt luôn rẻ hơn việc đi khôi phục niềm tin sau khi đầu ra gặp sự cố.
