# 2.1 — Discernment: Evaluating Accuracy, Completeness, and Fitness
**Tiêu đề (VI):** Discernment: Đánh giá Độ chính xác, Tính đầy đủ và Mức độ phù hợp
- **Khóa học:** Evaluating & Validating Claude's Output · **Chương 2:** Discernment
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/evaluating-validating-claudes-output/486637/scorm/38okzl3o5djsl
- **Bản tiếng Anh nguyên gốc:** [`01-discernment-evaluating-accuracy-completeness-and-fitness.en.md`](./01-discernment-evaluating-accuracy-completeness-and-fitness.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Discernment · · · 12 min*

**VI:** *Bài giảng · Năng lực Đánh giá (Discernment) · · · 12 phút*

> **EN:**
> Evaluation is not a feeling about whether output looks good. It is a check against three fixed references: the requirements you set, the source material, and the professional standards of your field. The discernment protocol is running that check the same way every time, so quality does not depend on how rushed you happen to be.

**VI:** Đánh giá không phải là cảm giác xem đầu ra "trông có ổn không". Đó là phép đối chiếu với ba điểm quy chiếu cố định: các yêu cầu bạn đặt ra, tài liệu nguồn gốc và các chuẩn mực chuyên môn trong lĩnh vực của bạn. Quy trình Discernment là việc thực hiện phép đối chiếu đó theo cùng một cách ở mọi lần, nhờ vậy chất lượng không bị phụ thuộc vào việc lúc đó bạn đang vội đến đâu.

## Three evaluation references
## Ba điểm quy chiếu khi đánh giá

> **EN:**
> **Requirements.** Does the output reflect what you asked for? Re-read your own request and confirm each part is addressed, not just the easy parts.

**VI:** **Yêu cầu đặt ra (Requirements).** Đầu ra có phản ánh đúng những gì bạn yêu cầu không? Hãy đọc lại chính prompt của mình và xác nhận từng phần đều đã được xử lý, chứ không chỉ những phần dễ.

> **EN:**
> **Source material.** Where the output relies on documents you supplied, does it match them? Trace specific claims back to the source rather than trusting that Claude read carefully.

**VI:** **Tài liệu nguồn (Source material).** Với những chỗ đầu ra dựa vào tài liệu bạn cung cấp, nội dung có khớp với tài liệu đó không? Hãy truy ngược các nhận định cụ thể về tận văn bản gốc thay vì tin rằng Claude đã đọc kỹ.

> **EN:**
> **Professional standards.** Would this pass in your field? A number without units, a recommendation without reasoning, a citation you cannot locate. These fail professional standards even when they read fluently.

**VI:** **Chuẩn mực chuyên môn (Professional standards).** Kết quả này có đạt chuẩn trong ngành của bạn không? Một con số thiếu đơn vị đo, một khuyến nghị không có lập luận, một trích dẫn không thể tìm thấy nguồn — những lỗi này đều trượt chuẩn chuyên môn dù câu văn đọc rất trôi chảy.

## Stakes calibration
## Căn chỉnh theo mức độ rủi ro (Stakes calibration)

> **EN:**
> How deeply you review depends on the stakes, and the stakes are domain-dependent, not universal. In zero-tolerance work (legal analysis, financial figures, compliance reporting), accuracy outranks speed entirely, and every claim gets verified. In low-stakes internal brainstorming, a lighter review is appropriate. The risk is applying the same casual review to both. Determine the stakes before you decide the depth of review.

**VI:** Bạn rà soát sâu đến đâu phụ thuộc vào mức độ quan trọng của tác vụ, và mức độ này gắn với từng lĩnh vực cụ thể chứ không cào bằng. Với các công việc không chấp nhận sai sót (phân tích pháp lý, số liệu tài chính, báo cáo tuân thủ), độ chính xác hoàn toàn đứng trên tốc độ và mọi nhận định đều phải kiểm chứng. Với việc động não nội bộ rủi ro thấp, rà soát nhẹ nhàng hơn là hợp lý. Rủi ro nằm ở chỗ áp dụng cùng một kiểu rà soát qua loa cho cả hai. Hãy xác định mức độ hệ trọng trước khi quyết định độ sâu của khâu rà soát.

## A three-way triage
## Phân loại ba hướng (Three-way triage)

> **EN:**
> After review, sort each output into one of three states, with documented reasoning:

**VI:** Sau khi rà soát, hãy xếp mỗi đầu ra vào một trong ba trạng thái kèm lý do rõ ràng:

> **EN:**
> | Verdict | When it applies |
> | --- | --- |
> | Ready to use | Meets requirements, matches sources, clears professional standards. Ship it. |
> | Needs revision | Close, but a specific gap remains. Note the gap and iterate. |
> | Needs human override | The stakes, the errors, or the uncertainty mean this should not go out on Claude's draft alone. Escalate to a person. |

**VI:** | Kết luận | Khi nào áp dụng |
| --- | --- |
| Sẵn sàng sử dụng (Ready to use) | Đáp ứng yêu cầu, khớp tài liệu nguồn, vượt qua chuẩn mực chuyên môn. Có thể bàn giao. |
| Cần chỉnh sửa (Needs revision) | Gần đạt, nhưng còn một lỗ hổng cụ thể. Ghi chú lỗ hổng đó và lặp lại chỉnh sửa. |
| Cần con người tiếp quản (Needs human override) | Mức độ rủi ro, sai sót hoặc sự bất định quá lớn khiến bản nháp của Claude không thể tự đứng một mình. Chuyển lên chuyên gia xử lý. |

## Completeness is a separate review
## Tính đầy đủ là một lượt rà soát tách biệt

> **EN:**
> Accuracy asks whether what is present is correct. Completeness asks whether anything is missing. They fail independently: an output can be entirely accurate and still omit the one factor that impacts a decision. Review for both. Missing elements are harder to spot than wrong ones, because nothing on the screen draws your eye to them.

**VI:** Độ chính xác hỏi xem những gì đang có mặt có đúng không. Tính đầy đủ hỏi xem có điều gì bị bỏ sót không. Hai tiêu chí này có thể hỏng độc lập với nhau: một đầu ra có thể chính xác 100% ở mọi dòng chữ nhưng vẫn bỏ sót đúng yếu tố quyết định cục diện. Hãy rà soát cả hai. Những phần bị thiếu luôn khó phát hiện hơn phần bị sai, vì trên màn hình chẳng có gì nổi lên để thu hút ánh nhìn của bạn cả.

## The protocol on three real outputs
## Áp dụng quy trình trên ba đầu ra thực tế

> **EN:**
> The protocol is most effective on outputs that are not obviously good or bad. Here it is applied to three, each a different verdict.

**VI:** Quy trình này phát huy tác dụng mạnh nhất với những đầu ra ở vùng xám — không quá tệ cũng không hoàn hảo rõ rệt. Dưới đây là ví dụ áp dụng cho ba đầu ra ứng với ba kết luận khác nhau.

> **EN:**
> **Output 1: a competitor-pricing summary.** You asked Claude to summarize three competitors' published pricing from PDFs you uploaded. The summary is clean and well-organized. Running the three references: requirements met (it covers all three competitors), but the source review fails: one price is listed as "$40/user" when the uploaded PDF says "$40/user, minimum 10 seats." The omission changes the comparison. *Verdict: needs revision.* The fix is a source-restricted re-prompt, not a rewrite.

**VI:** **Đầu ra 1: bản tóm tắt bảng giá đối thủ.** Bạn nhờ Claude tóm tắt bảng giá công khai của ba đối thủ từ các tệp PDF tải lên. Bản tóm tắt trình bày sạch sẽ, mạch lạc. Đối chiếu ba điểm quy chiếu: đáp ứng yêu cầu (phủ đủ cả ba đối thủ), nhưng trượt ở bước kiểm tra nguồn: một mức giá được ghi là "$40/người dùng" trong khi PDF gốc ghi rõ "$40/người dùng, tối thiểu 10 seat". Sự thiếu sót này làm sai lệch phép so sánh. *Kết luận: Cần chỉnh sửa.* Cách xử lý là prompt lại với ràng buộc bám sát nguồn, không cần viết lại từ đầu.

> **EN:**
> **Output 2: an internal process recommendation.** You asked for three options to reduce invoice-processing time. The output gives three sensible options with trade-offs. Requirements met, no sources to check against, professional standards cleared, low stakes (internal discussion starter). *Verdict: ready to use.* Over-verifying this one wastes the time the tool saved.

**VI:** **Đầu ra 2: đề xuất quy trình nội bộ.** Bạn xin ba phương án để rút ngắn thời gian xử lý hóa đơn. Đầu ra đưa ra ba phương án hợp lý kèm điểm đánh đổi. Đáp ứng yêu cầu, không có tài liệu nguồn cần đối chiếu, đạt chuẩn chuyên môn, rủi ro thấp (mở đầu thảo luận nội bộ). *Kết luận: Sẵn sàng sử dụng.* Kiểm chứng quá mức trường hợp này sẽ làm mất đi phần thời gian mà công cụ vừa giúp bạn tiết kiệm.

> **EN:**
> **Output 3: a compliance-gap analysis.** You asked Claude to compare your data-handling policy against a regulation and flag gaps. It flags four gaps confidently. Requirements appear met, but the regulation was not uploaded, so Claude worked from training-data recall of a rule that may have changed, and the stakes are regulatory. *Verdict: needs human override.* The output is a useful prompt for a compliance expert, not a substitute for one.

**VI:** **Đầu ra 3: phân tích khoảng trống tuân thủ.** Bạn nhờ Claude đối chiếu chính sách xử lý dữ liệu của công ty với một bộ quy định pháp luật và chỉ ra các điểm thiếu sót. Claude tự tin liệt kê bốn khoảng trống. Nhìn qua tưởng đạt yêu cầu, nhưng văn bản quy định lại chưa từng được tải lên, nên Claude đã trả lời dựa trên trí nhớ huấn luyện về một điều luật có thể đã thay đổi, trong khi đây là tác vụ mang tính pháp lý - tuân thủ. *Kết luận: Cần con người tiếp quản.* Đầu ra này là gợi ý hữu ích cho chuyên gia tuân thủ, không thể thay thế họ.

> **EN:**
> Same protocol, three verdicts. The difference is never how polished the output looks; it is what the three references and the stakes return.

**VI:** Cùng một quy trình, ba kết luận khác nhau. Điểm phân biệt không bao giờ nằm ở việc đầu ra trông bóng bẩy ra sao; mà nằm ở kết quả trả về từ ba điểm quy chiếu và mức độ rủi ro.
