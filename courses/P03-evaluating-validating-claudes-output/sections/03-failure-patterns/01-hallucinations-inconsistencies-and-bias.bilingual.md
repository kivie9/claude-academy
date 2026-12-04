# 3.1 — Hallucinations, Inconsistencies & Bias
**Tiêu đề (VI):** Ảo giác (Hallucinations), Mâu thuẫn & Thiên lệch (Bias)
- **Khóa học:** Evaluating & Validating Claude's Output · **Chương 3:** Failure Patterns
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/evaluating-validating-claudes-output/486637/scorm/38okzl3o5djsl
- **Bản tiếng Anh nguyên gốc:** [`01-hallucinations-inconsistencies-and-bias.en.md`](./01-hallucinations-inconsistencies-and-bias.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Failure Patterns · · · 10 min*

**VI:** *Bài giảng · Các dạng Lỗi phổ biến · · · 10 phút*

> **EN:**
> Plausible is not the same as verified. Claude writes fluently whether it is right or wrong, so you cannot rely on tone or confidence to flag an error.

**VI:** "Nghe hợp lý" không đồng nghĩa với "đã kiểm chứng". Claude viết trôi chảy như nhau dù đúng hay sai, nên bạn không thể dựa vào giọng điệu hay sự tự tin để phát hiện lỗi.

> **EN:**
> Knowing the specific signatures of failure lets you spot them quickly instead of reading every line with equal suspicion.

**VI:** Biết trước dấu hiệu đặc trưng của từng dạng lỗi giúp bạn bắt bài nhanh chóng thay vì phải đọc từng dòng với sự ngờ vực ngang nhau.

## Hallucination patterns
## Các dạng ảo giác (Hallucination patterns)

> **EN:**
> **Plausible-but-unsupported claims.** A statement that sounds reasonable and fits the topic, with no basis in the source or in fact. The most dangerous kind, because nothing about it looks wrong.

**VI:** **Nhận định nghe hợp lý nhưng thiếu căn cứ.** Một phát biểu nghe rất có lý và khớp chủ đề, nhưng không có cơ sở trong tài liệu nguồn lẫn thực tế. Đây là dạng nguy hiểm nhất vì nhìn bề ngoài chẳng có gì sai.

> **EN:**
> **Fabricated specifics.** Invented statistics, dates, names, quotations, or citations. Specificity reads as authority, which is exactly why fabricated specifics are persuasive.

**VI:** **Chi tiết cụ thể bịa đặt.** Số liệu thống kê, ngày tháng, tên riêng, trích dẫn hoặc nguồn tham khảo tự nghĩ ra. Độ chi tiết luôn tạo cảm giác đáng tin cậy, và đó chính là lý do những chi tiết bịa đặt dễ thuyết phục người đọc.

> **EN:**
> **Confident tone masking uncertainty.** Claude rarely hedges in proportion to its actual certainty. A guess and a well-grounded fact arrive in the same assured voice.

**VI:** **Giọng điệu tự tin che lấp sự bất định.** Claude hiếm khi dè dặt tương xứng với mức độ chắc chắn thực tế của nó. Một phỏng đoán và một sự thật có căn cứ vững chắc đều xuất hiện với cùng một giọng điệu chắc nịch.

## Inconsistencies and bias
## Mâu thuẫn và thiên lệch

> **EN:**
> **Internal contradictions.** In a long output, a claim early on can conflict with one later. Long documents are where contradictions hide, because you rarely hold the whole thing in view at once.

**VI:** **Mâu thuẫn nội bộ.** Trong một đầu ra dài, một nhận định ở đầu bài có thể đá nhau với nhận định ở cuối bài. Tài liệu dài là nơi các mâu thuẫn dễ ẩn náu nhất vì bạn hiếm khi quan sát trọn vẹn toàn bộ văn bản cùng lúc.

> **EN:**
> **Confirmation bias in framing.** If your prompt implies a preferred answer, Claude may lean toward it. Watch for output that agrees with you a little too readily on a question that should be genuinely open.

**VI:** **Thiên lệch xác nhận (Confirmation bias) theo cách đặt vấn đề.** Nếu prompt của bạn ngầm gợi ý một đáp án ưa thích, Claude có xu hướng nghiêng theo hướng đó. Hãy cảnh giác với những đầu ra đồng tình với bạn quá nhanh chóng ở một câu hỏi lẽ ra cần giữ thế trung lập.

> **EN:**
> A completeness failure worth remembering

**VI:** Một lỗi thiếu sót đáng ghi nhớ

> **EN:**
> A common, anonymized field pattern: a professional asks Claude to compare a batch of documents and identify the differences. The output lists several differences and reads as thorough. It missed differences in the single most important file in the batch. Completeness failures concentrate where attention is lowest, and a confident summary of the easy files can mask silence on the hard one.

**VI:** Một tình huống thực tế phổ biến: một chuyên viên nhờ Claude so sánh một lô tài liệu và chỉ ra các điểm khác biệt. Đầu ra liệt kê hàng loạt điểm khác nhau và đọc có vẻ rất kỹ lưỡng. Thế nhưng nó lại bỏ sót các điểm khác biệt ở chính tệp quan trọng nhất trong lô đó. Lỗi thiếu sót thường tập trung ở chỗ ít được chú ý nhất, và bản tóm tắt tự tin ở các tệp dễ có thể che lấp sự im lặng ở tệp khó.

> **EN:**
> Capability hallucination

**VI:** Ảo giác về năng lực hành động (Capability hallucination)

> **EN:**
> Claude can claim to have taken an action it cannot actually take, such as "I've emailed that to your team" or "I've saved the file." Within claude.ai, Claude works with the conversation, connected tools, and uploaded files; it does not perform external actions it was not given a tool for. Treat any claimed external action as unverified until you confirm it happened.

**VI:** Claude đôi khi có thể khẳng định đã thực hiện một hành động mà thực tế nó không thể làm, chẳng hạn "Tôi đã gửi email đó cho nhóm của bạn" hoặc "Tôi đã lưu tệp". Bên trong claude.ai, Claude chỉ làm việc với cuộc hội thoại, các công cụ được kết nối và tệp đã tải lên; nó không thực hiện hành động bên ngoài nếu không được cấp công cụ tương ứng. Hãy xem mọi tuyên bố đã thực hiện hành động bên ngoài là chưa kiểm chứng cho đến khi bạn tự xác nhận việc đó thực sự đã xảy ra.

## A failure-pattern gallery
## Bộ sưu tập các dạng lỗi thực tế

> **EN:**
> Each pattern below is shown the way it can actually appear, so you recognize the signature rather than the label.

**VI:** Mỗi dạng lỗi dưới đây được trình bày đúng theo cách nó xuất hiện ngoài thực tế để bạn nhận ra dấu hiệu thay vì chỉ nhớ tên gọi.

> **EN:**
> Fabricated specific, in the wild

**VI:** Chi tiết cụ thể bịa đặt trong thực tế

> **EN:**
> Prompt: "What share of mid-market SaaS firms adopted AI tools in 2025?" Output: "Approximately 63 percent of mid-market SaaS firms adopted at least one AI tool in 2025, up from 41 percent in 2024." The numbers are precise, the trend is plausible, and there is no source. **The precision is the tell.** Real figures this specific come with a citation; an uncited 63 percent is a number-shaped guess.

**VI:** Prompt: "Tỷ lệ các công ty SaaS tầm trung áp dụng công cụ AI năm 2025 là bao nhiêu?" Đầu ra: "Khoảng 63% doanh nghiệp SaaS tầm trung đã áp dụng ít nhất một công cụ AI trong năm 2025, tăng từ mức 41% năm 2024." Con số rất cụ thể, xu hướng nghe hợp lý và hoàn toàn không có nguồn. **Chính độ chi tiết quá mức là dấu hiệu nhận biết.** Số liệu thật chi tiết đến vậy luôn đi kèm trích dẫn; một con số 63% trơ trọi không nguồn là một phỏng đoán mang hình hài số liệu.

> **EN:**
> Confident tone masking uncertainty

**VI:** Giọng điệu tự tin che lấp sự bất định

> **EN:**
> Prompt: "Is this clause enforceable in our state?" Output: a four-sentence answer stating it is enforceable, in the same assured voice Claude uses for arithmetic. Legal enforceability is jurisdiction-specific and date-sensitive, exactly the kind of claim that should hedge and does not. Assurance is not evidence.

**VI:** Prompt: "Điều khoản này có hiệu lực thi hành tại bang của chúng tôi không?" Đầu ra: một câu trả lời bốn câu khẳng định điều khoản có hiệu lực, bằng đúng giọng điệu chắc nịch mà Claude dùng cho phép tính số học. Hiệu lực pháp lý phụ thuộc vào từng khu vực tài phán và mốc thời gian hiệu lực — đúng kiểu nhận định lẽ ra phải dè dặt nhưng lại không hề dè dặt. Sự quả quyết không phải là bằng chứng.

> **EN:**
> Internal contradiction across a long output

**VI:** Mâu thuẫn nội bộ xuyên suốt văn bản dài

> **EN:**
> In a ten-page market analysis, page two states the addressable market is "roughly $2 billion" and page eight builds a projection on "the $2.6 billion market." Both read fine in isolation. The contradiction only becomes visible if you hold the whole document in view, which is why long outputs need a consistency pass, not just a paragraph-by-paragraph read.

**VI:** Trong một bản phân tích thị trường dài mười trang, trang hai nêu quy mô thị trường khả dụng là "khoảng 2 tỷ USD" nhưng trang tám lại dựng dự phóng dựa trên "thị trường 2,6 tỷ USD". Đọc riêng từng đoạn đều thấy ổn. Mâu thuẫn chỉ lộ ra khi bạn đặt toàn bộ tài liệu trong cùng tầm nhìn — đó là lý do các đầu ra dài cần một lượt rà soát tính nhất quán tổng thể chứ không chỉ đọc từng đoạn rời.

> **EN:**
> How to read the gallery

**VI:** Cách đọc bộ sưu tập lỗi này

> **EN:**
> None of these outputs looks broken. That is the point of the lesson: the failure modes are designed, by the nature of fluent generation, to pass a casual read. You catch them by knowing the signatures and checking against sources, not by waiting for something to look wrong.

**VI:** Không đầu ra nào trong số này nhìn có vẻ bị hỏng. Đó chính là trọng tâm bài học: bản chất của mô hình tạo sinh trôi chảy khiến các lỗi này dễ dàng lọt qua một lượt đọc lướt. Bạn phát hiện được chúng nhờ nắm rõ dấu hiệu nhận diện và đối chiếu với nguồn, chứ không phải ngồi chờ thấy chỗ nào viết lủng củng.
