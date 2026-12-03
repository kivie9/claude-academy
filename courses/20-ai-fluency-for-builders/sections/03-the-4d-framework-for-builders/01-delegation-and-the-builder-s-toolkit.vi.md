# 3.1 — Ủy quyền & bộ công cụ của người xây dựng

- **Khóa học:** AI Fluency dành cho Builders · **Chương 3:** Khung 4D dành cho Builders
- **Link bài học gốc:** https://academy.claude.com/courses/ai-fluency-for-builders/delegation-the-builder-s-toolkit
- **Bản tiếng Anh gốc:** [`01-delegation-and-the-builder-s-toolkit.en.md`](./01-delegation-and-the-builder-s-toolkit.en.md)

---

## Bạn sẽ học được gì

*Thời lượng dự kiến: 45 phút*

Sau bài học này, bạn sẽ có thể:

- *Giới thiệu bộ công cụ của người xây dựng và nơi AI tạo ra giá trị ở từng giai đoạn*

- *Giải thích vì sao ủy quyền phần triển khai thì an toàn, còn ủy quyền sự phán đoán thì không*

- *Viết các bài kiểm thử chấp nhận (acceptance tests) để định nghĩa tiêu chí hoàn thành trước khi có một dòng code nào*

## Ủy quyền & bộ công cụ của người xây dựng

*(5 phút)*

Trước khi viết bất kỳ dòng code nào, bạn phải đưa ra hàng loạt quyết định định hình xem thứ mình xây dựng có thực sự giá trị hay không. Bài học này đặt lại góc nhìn về việc ủy quyền (delegation): câu hỏi không phải là “mình có nên dùng AI ở đây không?” mà là “mình đang có một vấn đề của khách hàng — làm sao để phân tách nó ra, và AI đóng vai trò gì?”

[Nhúng: iframe](https://www.youtube.com/embed/AWSZoy3w_nE)

Bộ công cụ của người xây dựng

Nhấp vào từng năng lực để xem AI phù hợp ở đâu trong quy trình xây dựng của bạn.

▼ AI mạnh nhất ở đây

Thấu cảm Thiết kế Kiến trúc Triển khai Phán đoán Phát hành

Bước 1 / 6

Thấu cảm

AI yếu
Hiểu rõ bạn đang xây dựng sản phẩm cho ai. AI có thể tổng hợp dữ liệu và chân dung người dùng (personas) — nhưng không thể cảm nhận được khoảng trống thực tế.

→

#### Điểm chính cần nhớ

- **Ủy quyền (Delegation)** nghĩa là phân tách vấn đề trước, sau đó mới quyết định phần nào để AI xử lý ở từng bước.

- **Viết acceptance tests** (kiểm thử chấp nhận) trước khi viết code. Chúng giúp bạn và AI có chung một định nghĩa về thế nào là hoàn thành.

- Khi AI tăng tốc khâu triển khai, giá trị của bạn dịch chuyển sang việc **định hình vấn đề** và **nâng cao tiêu chuẩn**.

## Bài tập

### Dự án Thời gian chờ tại phòng khám, Phần 1

Dự án này xuyên suốt toàn bộ khóa học. Bạn sẽ quay lại với nó ở mọi bài học, và đến cuối khóa bạn sẽ xây dựng được một sản phẩm thực tế. Nhưng trong bài học này, bạn sẽ không viết bất kỳ dòng code nào. Điều đó là có chủ đích.

**Bối cảnh:** Một phòng khám cộng đồng cần một giải pháp để bệnh nhân kiểm tra thời gian chờ trước khi đến khám. Đó là toàn bộ thông tin bạn được cung cấp.

Nhiệm vụ của bạn trong buổi này là thực hiện các công việc diễn ra trước khâu xây dựng. Bạn sẽ tạo ra ba sản phẩm bàn giao.

### Sản phẩm bàn giao 1: Bản tóm tắt vấn đề (tối đa một trang)

Hãy trả lời các câu hỏi sau bằng ngôn ngữ đơn giản, dễ hiểu:

- Người dùng là ai? Hãy cụ thể. Bệnh nhân, đúng rồi — nhưng là nhóm bệnh nhân nào? Còn nhân viên phòng khám thì sao? Còn ai khác tương tác với hệ thống này?

- Họ thực sự cần gì? Không phải “một công cụ kiểm tra thời gian chờ.” Kết quả cuối cùng họ mong muốn đạt được là gì?

- Một giải pháp tuyệt vời sẽ mang lại cảm giác sử dụng như thế nào? Hãy mô tả trải nghiệm, đừng chỉ liệt kê tính năng.

- Những ràng buộc thực tế là gì? Hãy nghĩ đến ngân sách, trình độ kỹ thuật tại phòng khám, khả năng tiếp cận thiết bị của bệnh nhân và các yêu cầu về quyền riêng tư.

### Sản phẩm bàn giao 2: Kế hoạch ủy quyền

Ánh xạ quá trình xây dựng vào sáu năng lực trong bộ công cụ. Với mỗi năng lực, hãy quyết định chế độ cộng tác với AI nào phù hợp nhất: **Automation** (Tự động hóa — AI làm, bạn kiểm tra), **Augmentation** (Tăng cường — bạn và AI cùng làm), hoặc **Agency** (Tự chủ — AI hoạt động linh hoạt trong ranh giới bạn đặt ra). Hãy lập một bảng đơn giản — sáu dòng, mỗi dòng cho một năng lực.

### Sản phẩm bàn giao 3: Các bài kiểm thử chấp nhận (Acceptance Tests)

Viết từ năm đến bảy phát biểu định nghĩa thế nào là “hoàn thành”. Mỗi phát biểu phải đủ cụ thể để một người lạ cũng có thể xác định được sản phẩm cuối cùng đạt hay không đạt.

**Tốt:** “Một bệnh nhân dùng smartphone phổ thông có thể tìm thấy thời gian chờ hiện tại trong dưới 30 giây mà không cần tạo tài khoản.”**Chưa tốt:** “Hệ thống dễ sử dụng.”

## Chiêm nghiệm sau bài học

- Trong một dự án trước đây, bạn đã dành phần lớn thời gian vào năng lực nào trong sáu năng lực trên? Đáng lẽ bạn nên dành nhiều thời gian hơn cho phần nào?

- Nếu ngay ngày mai việc triển khai gần như không còn tốn chi phí nữa, giá trị của bạn với tư cách là người xây dựng sẽ đến từ đâu?

## Bước tiếp theo

Trong bài học tiếp theo, chúng ta sẽ chuyển từ ủy quyền (delegation) sang mô tả (description). Bạn đã quyết định xây dựng cái gì và ai làm phần nào — giờ bạn cần truyền đạt điều đó đủ rõ ràng để AI có thể thực sự thực thi.

#### Góp ý

Trong quá trình học khóa học này, chúng tôi rất mong nhận được chia sẻ từ bạn về cách bạn áp dụng các khái niệm trong khóa học vào công việc, cũng như bất kỳ góp ý nào bạn có. Hãy gửi phản hồi của bạn [tại đây](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform?usp=header).

#### Ghi nhận và giấy phép

*Bản quyền 2026 thuộc về Anthropic. Khóa học này được phát triển với sự hợp tác cùng CodePath, dựa trên Khung năng lực AI Fluency Framework do GS. Rick Dakan (Ringling College of Art and Design) và GS. Joseph Feller (University College Cork) xây dựng. Phát hành theo giấy phép CC BY-NC-SA 4.0.*

---

## Phụ đề / Lời giảng Video

Nếu đã từng dành thời gian xây dựng sản phẩm cùng AI, hẳn bạn đã nhận ra một điều. Phần khó không phải là khiến AI viết code, mà là biết mình muốn AI viết đoạn code nào. Nhiều người nghĩ việc ủy quyền một công việc cho AI chỉ đơn giản là câu hỏi có hoặc không. Nhưng với những người trực tiếp xây dựng sản phẩm, việc biết chính xác cần ủy quyền cái gì và ủy quyền như thế nào phức tạp hơn nhiều. Khách hàng tìm đến bạn với một vấn đề. Làm thế nào để bạn phân tách nó thành thứ thực sự xây dựng được? Và AI đóng vai trò gì ở từng giai đoạn của công việc đó?

Đây là một góc nhìn rất hữu ích. Hãy tưởng tượng bạn là người dẫn dắt dự án và AI là đội ngũ của bạn. Một người dẫn dắt giỏi không chỉ giao việc. Họ định hình vấn đề để mọi người hiểu rõ mình đang giải quyết điều gì. Họ đặt ra mục tiêu để cả đội biết thế nào là đạt chuẩn. Họ quyết định việc gì cần giải quyết trước. Và quan trọng nhất, họ biết quyết định nào mình phải tự đưa ra, quyết định nào có thể bàn giao. Đó chính là Delegation (ủy quyền) theo nghĩa của người xây dựng. Và nó bắt đầu từ rất lâu trước khi dòng code đầu tiên được viết ra.

Mỗi người xây dựng đều mang theo một bộ công cụ mà có thể chính họ cũng không nhận ra mình đang có. Bạn có thể gói gọn nó thành sáu năng lực mà bạn có thể vận dụng ở những thời điểm khác nhau trong quá trình xây dựng. AI có thể hỗ trợ cả sáu năng lực này, nhưng nó mạnh hơn hẳn ở một số khâu so với các khâu còn lại, và nhận biết được sự khác biệt đó là một phần cốt lõi của năng lực AI (AI fluency) dành cho người xây dựng.

Năng lực đầu tiên là thấu cảm. Người mà chúng ta đang xây dựng sản phẩm cho họ thực sự cần gì? Không phải điều họ nói rằng họ muốn, mà là thứ thực sự giúp ích cho công việc của họ. Đây là lúc bạn trò chuyện với người dùng và quan sát xem điều gì đang gây khó chịu cho họ. AI có thể giúp bạn hệ thống hóa những gì thu thập được ở bước này, nhưng nó không thể ngồi cạnh cô lễ tân phòng khám và nhận ra cô ấy phải kiểm tra điện thoại 40 lần mỗi ngày vì bệnh nhân liên tục gọi hỏi thời gian chờ. Sự quan sát đó hoàn toàn thuộc về bạn.

Thứ hai là thiết kế. Chúng ta nên xây dựng cái gì, và tại sao? Đây là nơi bạn cân nhắc các đánh đổi, đặt cược vào phương án lựa chọn và quyết định điều gì là quan trọng. Giải pháp nên là tin nhắn văn bản hay một trang web? Nên hiển thị thời gian chờ chính xác hay theo khoảng ước lượng? Đó đều là những quyết định mang tính phán đoán. Tất cả những gì AI có thể làm là đưa ra các phương án, còn phán đoán xem phương án nào phù hợp nhất là việc của bạn.

Thứ ba là kiến trúc. Hệ thống nên được cấu trúc như thế nào? Gồm những thành phần nào, và chúng khớp với nhau ra sao? AI nắm rất vững các mẫu thiết kế (patterns). Nó đã thấy hàng nghìn hệ thống giống như thứ bạn đang phác thảo, nhưng nó không biết những ràng buộc của bạn, kỹ năng của đội ngũ bạn, hay những gì bạn sẽ cần thay đổi sau sáu tháng nữa. Sự kết hợp “Con người cùng AI” phát huy hiệu quả cực kỳ tốt ở khâu này.

Thứ tư là triển khai, tức là trực tiếp viết code. Đây là nơi AI mạnh nhất. Một khi bạn đã biết mình đang xây dựng cái gì và cấu trúc của nó ra sao, AI có thể viết ra code chạy được một cách hiệu quả. Đây là năng lực bạn nên ủy quyền mạnh mẽ nhất. Nếu bạn bước vào giai đoạn này mà chưa có các bài kiểm thử và mốc đánh giá thành công được định nghĩa rõ ràng, rất có thể bạn đã bỏ sót một bước rồi.

Thứ năm là phán đoán. Nó có thực sự hoạt động đúng không? Nó có thực sự tốt không? Bạn có sẵn sàng gắn tên mình vào sản phẩm đó không? AI sẽ cho bạn biết code chạy được, nhưng nó không thể cho bạn biết trải nghiệm có ổn không, các trường hợp biên (edge cases) có đáng ngại không, hay liệu bạn đã giải quyết được vấn đề thực sự trước mắt chưa. Sự phán đoán đòi hỏi chuyên môn, tiêu chuẩn và góc nhìn của chính bạn.

Cuối cùng là phát hành. Đưa sản phẩm đến tay người dùng thực tế và học hỏi từ những gì diễn ra. Điều này đồng nghĩa với việc giao tiếp, đo lường và cải tiến lặp lại. AI có thể soạn thảo ghi chú phát hành (release notes), nhưng nó không thể đọc được sự do dự của người dùng ngay trước khi họ bấm chuột.

Giờ hãy nhìn vào cấu trúc của danh sách đó. Triển khai nằm ngay ở phần giữa, và đó là nơi AI mạnh nhất. Thấu cảm, phán đoán và phát hành nằm ở hai đầu rìa, và đó là nơi AI yếu nhất. Đây chính là điểm cốt lõi của khóa học này. AI mạnh nhất ở phần giữa của bộ công cụ, và yếu nhất ở hai đầu rìa. Hai đầu rìa mới là nơi công việc của con người diễn ra. Đó mới là nơi tạo ra giá trị.

Vậy việc ủy quyền hiệu quả trong thực tế trông như thế nào? Đó là việc bạn dành thời gian thực sự ở đầu dự án để làm rõ mình đang xây dựng cho ai và định nghĩa thành công là gì. Đó là việc kiểm tra kết quả một cách phản biện và giữ quyền phán đoán trong tay mình.

Khi đã có trong tay một công cụ viết code tức thì, bạn rất dễ bị cám dỗ nhảy thẳng vào phần xây dựng, xem công việc thấu cảm và thiết kế như những thủ tục rườm rà. Hãy cưỡng lại cảm giác đó. AI càng giúp việc triển khai nhanh hơn, giá trị của bạn càng dịch chuyển sang mọi thứ xoay quanh nó.

Những người xây dựng thành công trong kỷ nguyên này sẽ không phải là những người viết prompt nhanh nhất. Họ sẽ là những người định hình vấn đề rõ ràng, biết thế nào là tốt trước khi bắt tay vào làm, và phân biệt được giữa đoạn code chỉ chạy được với đoạn code thực sự có ý nghĩa. Công việc bắt đầu ngay bây giờ. Chúng ta cùng đi vào chi tiết nhé.
