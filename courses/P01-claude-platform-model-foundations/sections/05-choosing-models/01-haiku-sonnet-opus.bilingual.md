# 5.1 — Haiku, Sonnet, Opus
**Tiêu đề (VI):** Haiku, Sonnet và Opus
- **Khóa học:** Claude Platform & Model Foundations · **Chương 5:** Choosing Models
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-platform-model-foundations/486586/scorm/150nrjj19ybs6
- **Bản tiếng Anh nguyên gốc:** [`01-haiku-sonnet-opus.en.md`](./01-haiku-sonnet-opus.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Choosing Models · · · 8 min*

**VI:** *Bài giảng · Lựa chọn Model · · · 8 phút*

> **EN:**
> The capability layer determines what Claude does. The model determines how well Claude does it, and at what cost in speed.

**VI:** Lớp tính năng năng lực quyết định Claude làm được gì. Model quyết định Claude làm việc đó tốt đến đâu và với chi phí tốc độ như thế nào.

> **EN:**
> Different model tiers in the Claude family span a range from efficient-and-fast to thorough-and-capable. Matching the tier to the task avoids both over-engineering routine work and under-resourcing high-stakes analysis.

**VI:** Các cấp model khác nhau trong dòng Claude trải dài từ nhanh-tiết-kiệm đến chuyên-sâu-mạnh-mẽ. Chọn đúng cấp model cho từng tác vụ giúp tránh vừa lãng phí tài nguyên cho việc đơn giản vừa thiếu hụt năng lực cho phân tích quan trọng.

### Tab: Haiku
### Thẻ: Haiku

> **EN:**
> **Haiku** is the fastest and most efficient model in the Claude family. It handles structured tasks well: classification, extraction, formatting, straightforward summarization, and high-volume routine work where speed matters and the cost of an imperfect output is low. When a task runs at volume across hundreds of items in sequence, Haiku's speed advantage compounds.

**VI:** **Haiku** là model nhanh nhất và tiết kiệm nhất trong hệ sinh thái Claude. Nó xử lý tốt các tác vụ có cấu trúc rõ ràng: phân loại, trích xuất dữ liệu, định dạng, tóm tắt trực diện và các công việc thường nhật khối lượng lớn — nơi tốc độ là ưu tiên hàng đầu và chi phí cho một đầu ra chưa hoàn hảo ở mức thấp. Khi một tác vụ chạy nối tiếp qua hàng trăm mục, lợi thế tốc độ của Haiku nhân lên rất rõ rệt.

### Tab: Sonnet
### Thẻ: Sonnet

> **EN:**
> **Sonnet** is the balanced tier. It handles the full range of professional tasks with strong quality across task types: drafting, synthesis, analysis, research assistance, and document review. For most knowledge-worker work, Sonnet is the right starting point. If quality is falling short for a complex task, upgrade to Opus. If speed and volume are the primary requirements and the task is structured, then consider Haiku.

**VI:** **Sonnet** là cấp model cân bằng. Nó xử lý toàn diện các tác vụ chuyên môn với chất lượng vững vàng trên nhiều dạng việc: soạn thảo, tổng hợp, phân tích, hỗ trợ nghiên cứu và rà soát tài liệu. Với phần lớn công việc tri thức hằng ngày, Sonnet là điểm khởi đầu hợp lý nhất. Nếu chất lượng chưa đạt với một tác vụ phức tạp, hãy nâng lên Opus. Nếu tốc độ và khối lượng là yêu cầu chính và tác vụ có cấu trúc rõ, hãy cân nhắc Haiku.

### Tab: Opus
### Thẻ: Opus

> **EN:**
> **Opus** is a higher-capability tier, offering more advanced performance than Sonnet and Haiku. Use it for tasks that require nuanced judgment, complex multi-step reasoning, ambiguous inputs that require interpretation, or any work where quality outranks speed. Client-facing deliverables, complex document analysis, strategic planning, and high-stakes synthesis across multiple sources are typical Opus candidates.

**VI:** **Opus** là cấp model năng lực cao hơn, mang lại hiệu năng vượt trội so với Sonnet và Haiku. Hãy dùng Opus cho các tác vụ đòi hỏi phán đoán tinh tế, suy luận nhiều bước phức tạp, dữ liệu đầu vào mơ hồ cần diễn giải, hoặc bất kỳ công việc nào đặt chất lượng lên trên tốc độ. Các tài liệu gửi khách hàng, phân tích hồ sơ phức tạp, hoạch định chiến lược và tổng hợp đa nguồn mang tính quyết định là những trường hợp điển hình cho Opus.

## Decision logic
## Logic ra quyết định

> **EN:**
> | Task profile | Model |
> | --- | --- |
> | Routine, structured extraction or classification at volume | Haiku |
> | Most professional drafting, synthesis, and analysis | Sonnet |
> | Complex judgment, high-stakes output, ambiguous or multi-layered inputs | Opus |

**VI:** | Đặc điểm tác vụ | Model |
| --- | --- |
| Tác vụ thường nhật, trích xuất hoặc phân loại có cấu trúc ở khối lượng lớn | Haiku |
| Phần lớn công việc soạn thảo, tổng hợp và phân tích chuyên môn | Sonnet |
| Phán đoán phức tạp, đầu ra quan trọng cao, dữ liệu đầu vào mơ hồ hoặc đa tầng | Opus |

> **EN:**
> On usage and cost

**VI:** Về hạn mức sử dụng và chi phí

> **EN:**
> Opus produces better output on complex tasks, with the tradeoff of running slower. For most knowledge work, Sonnet handles the task well. Reserve Opus for work where the quality ceiling genuinely matters. Use Haiku where volume and speed are the primary requirements and the task has clear structure.

**VI:** Opus cho kết quả tốt hơn ở các tác vụ phức tạp, đánh đổi bằng tốc độ chạy chậm hơn. Với đa số công việc tri thức, Sonnet đã xử lý rất tốt. Hãy dành Opus cho những việc mà trần chất lượng thực sự tạo ra khác biệt. Dùng Haiku khi khối lượng và tốc độ là yêu cầu hàng đầu và tác vụ có cấu trúc rõ ràng.

> **EN:**
> One additional dimension to keep in mind: on metered or usage-budgeted plans (including API access), this speed-versus-capability trade-off also becomes a per-call cost trade-off. A higher-capability tier such as Opus consumes more usage per call than Haiku or Sonnet, so on those plans "efficiency" means cost as well as speed. On the standard claude.ai subscription surface, treat efficiency (speed and usage headroom) as the practical proxy for cost; the selection logic above does not change.

**VI:** Một khía cạnh nữa cần lưu ý: trên các gói tính phí theo mức sử dụng hoặc có ngân sách (bao gồm truy cập qua API), sự đánh đổi giữa tốc độ và năng lực này cũng đồng thời là sự đánh đổi chi phí trên mỗi lượt gọi. Cấp model cao hơn như Opus tiêu thụ nhiều hạn mức sử dụng mỗi lượt gọi hơn Haiku hoặc Sonnet, nên trên các gói đó "hiệu quả" đồng nghĩa với cả chi phí lẫn tốc độ. Trên giao diện thuê bao claude.ai tiêu chuẩn, hãy xem hiệu quả (tốc độ và dư địa hạn mức) như thước đo thực tế đại diện cho chi phí; logic lựa chọn ở trên vẫn giữ nguyên.

> **EN:**
> The model picker lineup, the default model, and automatic model-switching behavior vary by plan and change over time; verify all three in the product at publish. The decision logic above applies regardless of which tiers are available to you.

**VI:** Danh sách model có sẵn, model mặc định và cơ chế tự động chuyển model thay đổi tùy theo gói dịch vụ và theo thời gian; hãy kiểm tra cả ba yếu tố này trực tiếp trong sản phẩm tại thời điểm triển khai. Logic ra quyết định ở trên áp dụng bất kể bạn đang có những cấp model nào.

> **EN:**
> **Please note**: as of June 2026 the shipped model family includes a fourth tier above Opus (Claude Fable 5, GA 2026-06-09), and Opus-tier latency is currently characterized as moderate rather than slow. The certification pins the three-tier Haiku/Sonnet/Opus frame, so this lesson teaches that frame; treat tier names and characteristics as a verify-at-delivery item. Not exam-relevant.

**VI:** **Lưu ý thêm:** tính đến tháng 6/2026, dòng model phát hành chính thức có thêm cấp thứ tư cao hơn Opus (Claude Fable 5, GA ngày 09/06/2026), và độ trễ của cấp Opus hiện được đánh giá ở mức trung bình thay vì chậm. Chương trình chứng chỉ cố định khung ba cấp Haiku/Sonnet/Opus nên bài học này giảng dạy theo khung đó; hãy xem tên cấp và đặc tính cụ thể là mục cần kiểm tra lại tại thời điểm áp dụng thực tế. Nội dung lưu ý này không nằm trong đề thi.
