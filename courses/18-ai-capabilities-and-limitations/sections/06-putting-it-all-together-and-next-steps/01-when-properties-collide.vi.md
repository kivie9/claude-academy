# 6.1 — Khi các đặc tính va chạm

- **Khóa học:** Năng lực và Giới hạn của AI · **Chương 6:** Tổng hợp và các bước tiếp theo
- **Link bài học gốc:** https://academy.claude.com/courses/ai-capabilities-and-limitations/when-properties-collide
- **Bản tiếng Anh gốc:** [`01-when-properties-collide.en.md`](./01-when-properties-collide.en.md)

---

## Bạn sẽ học được gì

*Thời gian ước tính: 25 phút*

Sau bài học này, bạn sẽ có thể:

- Nhận ra rằng hầu hết các lỗi của AI đều bắt nguồn từ sự tương tác giữa hai hay nhiều đặc tính

- Chẩn đoán các dạng lỗi phổ biến (bịa đặt trích dẫn, trôi dạt ngữ cảnh trong hội thoại dài, tính toán sai nhưng rất tự tin, đồng tình với tiền đề sai) bằng cách xác định những đặc tính nào đang tác động

- Áp dụng cách khắc phục có trọng tâm dựa trên đặc tính đang đóng vai trò là yếu tố giới hạn

## Chẩn đoán các lỗi của AI

*(3 phút)*

[Nhúng: iframe](https://www.youtube.com/embed/SPkg5WRfnEE)

Bốn đặc tính không hoạt động tách rời nhau. Hầu hết các lỗi thực tế đều xảy ra khi hai đặc tính giao nhau. Một khi gọi tên được đúng hai đặc tính đó, bạn sẽ biết cần dùng cách khắc phục nào.

## Khi hai đặc tính gặp nhau: chẩn đoán nguyên nhân sai sót

# Khi các đặc tính va chạm

Hầu hết các lỗi AI trong thực tế là do hai đặc tính cùng tác động tại một thời điểm.

![](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2F6rh0oaxpxl8bv3641a1ejj76o%2Fpublic%2F1774568560%2FpictoInference.1774568559957.png)

Dự đoán token tiếp theo (Next Token Prediction)

Tạo ra nội dung nghe có vẻ hợp lý

![](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2F6rh0oaxpxl8bv3641a1ejj76o%2Fpublic%2F1774568560%2FpictoGlobe.1774568560630.png)

Kiến thức (Knowledge)

Biết những gì đã được huấn luyện

![](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2F6rh0oaxpxl8bv3641a1ejj76o%2Fpublic%2F1774568561%2FpictoChip.1774568561218.png)

Bộ nhớ làm việc (Working Memory)

Chú ý đến những thông tin ở gần

![](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2F6rh0oaxpxl8bv3641a1ejj76o%2Fpublic%2F1774568561%2FpictoKnobs.1774568561703.png)

Khả năng điều hướng (Steerability)

Tuân theo chỉ dẫn nổi bật nhất

Dự đoán token tiếp theo
        +
        Kiến thức

Bịa đặt trích dẫn

Mô hình tạo ra văn bản có hình thức giống trích dẫn — tiêu đề nghe thuyết phục, tên tạp chí tưởng như có thật — nhưng bên dưới lại tồn tại khoảng trống kiến thức. Mô hình không thể phân biệt giữa điều nó thực sự biết và điều nó đang tự tạo ra.

Cách khắc phục →
        Kiểm chứng độc lập các thông tin chi tiết, hoặc sử dụng phương pháp gắn kết nguồn (source grounding) để mô hình truy xuất tài liệu thật.

#### Điểm chính cần nhớ

- **Các lỗi thực tế thường do hai đặc tính tương tác với nhau**, chứ không phải chỉ một đặc tính.

- **Các cặp chẩn đoán cần nhận diện:** Dự đoán token tiếp theo + Kiến thức (bịa đặt thông tin chi tiết)

- Bộ nhớ làm việc + Khả năng điều hướng (trôi dạt ngữ cảnh trong hội thoại dài)

- **Việc gọi tên đúng các đặc tính đang tác động** sẽ chỉ thẳng cho bạn cách khắc phục: kiểm chứng thông tin chi tiết, cung cấp lại ngữ cảnh, chuyển phần xử lý sang chạy mã (code execution), hoặc chủ động đề nghị AI phản biện.

- **Bước chẩn đoán này chính là vận dụng năng lực Phán đoán (Discernment).** Bạn sẽ đánh giá tốt hơn khi biết chính xác mình đang đối mặt với kiểu sai sót nào.

## Bài tập

**Bài tập: Chẩn đoán lỗi**

*Vì sao? Hầu hết các lỗi AI trong thực tế không phải do một đặc tính đơn lẻ trục trặc, mà là do hai đặc tính gặp nhau cùng lúc. Gọi tên đúng hai đặc tính đó sẽ thay đổi hoàn toàn cách bạn xử lý.*

Hãy nhớ lại trải nghiệm làm việc với AI của bạn (bao gồm những gì bạn quan sát được trong khóa học này). Chọn ra hai hoặc ba lần kết quả từ AI thực sự khiến bạn thất vọng hoặc bất ngờ. Với mỗi trường hợp, hãy mô tả ngắn gọn trong một hoặc hai câu: bạn đã yêu cầu gì, nhận được gì, và điều gì khiến bạn thất vọng hoặc bất ngờ.

- **Cùng AI phân tích từng tình huống.** Mô tả lại chuyện gì đã xảy ra và hỏi: "Dựa trên bốn đặc tính (Dự đoán token tiếp theo, Kiến thức, Bộ nhớ làm việc, Khả năng điều hướng), những đặc tính nào có khả năng đã tác động ở đây, và vì sao?"

- **Đánh giá chẩn đoán của AI dựa trên những gì bạn đã biết.** Bạn có đồng ý không? Nếu không, hãy phản biện lại. (Hãy nhớ dấu hiệu nịnh hót từ Bài 3: AI có thể đồng tình với góc nhìn của bạn quá dễ dàng. Nếu bạn thấy nó sai, hãy nói thẳng.)

- **Với mỗi chẩn đoán, hãy hỏi:** "Với chẩn đoán đó, đâu là cách khắc phục trúng đích nhất?" Nếu có thể, hãy thử áp dụng ngay điều chỉnh này cho một tác vụ tương tự.

Bây giờ, hãy xem lại danh sách tác vụ từ Bài 1 cùng toàn bộ các ghi chú bạn đã tích lũy (thẻ đặc tính từ Bài 2, điểm mức độ cần kiểm chứng từ Bài 4, các điểm lưu ý về kiến thức từ Bài 5, nhu cầu ngữ cảnh từ Bài 6, tuyên bố mục tiêu từ Bài 7). Đối với những tác vụ gây cho bạn nhiều rắc rối nhất, hãy gọi tên hai đặc tính nào đang va chạm với nhau và ghi chẩn đoán đó ngay bên cạnh từng tác vụ.

## Chiêm nghiệm sau bài học

- Việc gọi tên cặp đặc tính có làm thay đổi giải pháp khắc phục bạn định chọn không? Trước khóa học này, liệu bạn có từng thử một cách xử lý khác (kém hiệu quả hơn) không?

- Bạn nghĩ mình sẽ gặp cặp đặc tính nào thường xuyên nhất trong công việc hằng ngày?

## Bước tiếp theo

Trong bài học cuối cùng, chúng ta sẽ hệ thống hóa lại những gì bạn đã xây dựng, kết nối tất cả vào Khung 4D (4D Framework) như một hệ thống hoàn chỉnh, đồng thời gợi ý những hướng đi tiếp theo để bạn tìm hiểu sâu hơn.

#### Góp ý

Trong quá trình học tập, chúng tôi rất mong nhận được chia sẻ của bạn về cách bạn áp dụng các khái niệm từ khóa học vào công việc, cũng như mọi ý kiến đóng góp khác. Hãy gửi phản hồi của bạn [tại đây](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform).

#### Ghi nhận và giấy phép

*Bản quyền 2026 Anthropic. Tác phẩm gốc được xây dựng dựa trên AI Fluency Framework do GS. Rick Dakan (Ringling College of Art and Design) và GS. Joseph Feller (University College Cork) phát triển. Phát hành theo giấy phép CC BY-NC-SA 4.0.*

---

## Phụ đề / Lời giảng Video

Qua vài bài học vừa rồi, chúng ta đã tìm hiểu bốn đặc tính định hình cách hệ thống AI vận hành: dự đoán token tiếp theo (next token prediction), kiến thức (knowledge), bộ nhớ làm việc (working memory) và khả năng điều hướng (steerability). Giờ bạn đã có bốn lăng kính, nhưng chúng không tồn tại tách rời mà có sự liên kết với nhau. Hầu hết các kết quả gây bất ngờ của AI trong thực tế không phải lỗi của một đặc tính đơn lẻ, mà là khi hai đặc tính gặp nhau cùng lúc. Và khi bạn gọi tên được đúng hai đặc tính đó, cách khắc phục sẽ trở nên rõ ràng.

Bạn hỏi Claude về một chủ đề chuyên sâu, và nó đưa ra tên một bài báo, tên tác giả nghe rất chuẩn. Nhưng khi bạn đi tra cứu thì bài báo đó không hề tồn tại. Đây chính là lúc dự đoán token tiếp theo gặp gỡ kiến thức. Đặc tính dự đoán token tiếp theo đang làm đúng việc nó vẫn làm: tạo ra một câu trả lời trông có vẻ hợp lý. Một trích dẫn chuẩn mực thường có tiêu đề đúng nhịp điệu, tên tạp chí nghe như thật và tên tác giả phù hợp với lĩnh vực đó. Trong khi đó, bên dưới lại tồn tại một khoảng trống kiến thức, và mô hình không biết khoảng trống ấy đang ở đó. Nó không phân biệt được đâu là điều mình biết và đâu là điều mình đang tự tạo ra.

Khi gặp tình huống này, hãy kiểm chứng độc lập các thông tin chi tiết. Hoặc tốt hơn nữa, hãy dùng một công cụ có gắn kết nguồn (source grounding) để mô hình truy xuất tài liệu thật thay vì tạo ra văn bản có hình thức giống trích dẫn.

Bạn đặt ra các ràng buộc rất cẩn thận ở đầu một cuộc hội thoại dài. Nhưng 20 tin nhắn sau, Claude lại bỏ qua một nửa số đó. Đây là lúc bộ nhớ làm việc gặp gỡ khả năng điều hướng. Ngữ cảnh ban đầu của bạn đã mờ nhạt đi — hoặc bị đẩy ra ngoài context window (cửa sổ ngữ cảnh), hoặc đơn giản là nhận được ít sự chú ý hơn so với những gì bạn vừa nói gần đây. Và vì khả năng điều hướng hoạt động bằng cách ưu tiên những chỉ dẫn nổi bật nhất tại thời điểm hiện tại, các tin nhắn về sau của bạn đã âm thầm ghi đè lên những chỉ dẫn ban đầu. Hãy cung cấp lại các ngữ cảnh quan trọng. Hoặc nếu cuộc hội thoại đã trở nên quá cồng kềnh, hãy mở một cuộc trò chuyện mới và đặt những thông tin cốt lõi lên ngay đầu.

Ngay cả trước khi bắt đầu trò chuyện với AI, hãy tự hỏi: "Với tác vụ mình sắp thực hiện, những đặc tính nào đang chi phối?" Câu hỏi đó phải đi trước, bởi chẩn đoán sẽ quyết định cách xử lý. Một vấn đề về kiến thức và một vấn đề về bộ nhớ làm việc có thể cho ra kết quả trông khá giống nhau trên bề mặt, nhưng lại đòi hỏi cách ứng phó hoàn toàn khác nhau. Nếu bạn nhảy thẳng vào câu hỏi "Mình phải sửa prompt thế nào?", bạn chỉ đang đoán mò. Còn nếu bạn gọi tên các đặc tính trước, bạn đang hành động một cách có chiến lược.

Bước chẩn đoán này chính là năng lực Phán đoán (Discernment) đi vào thực tế. Gọi tên lỗi ở cấp độ đặc tính chính là yếu tố biến cảm giác không hài lòng mơ hồ thành một vòng lặp cải thiện có mục tiêu. Bạn chuyển từ suy nghĩ "Kết quả này chưa ổn lắm" sang "Mình cần neo lại thông tin vào một nguồn cụ thể" hoặc "Mình cần mời AI phản biện lại".

Và điều này cũng phản hồi ngược lại cho năng lực Ủy quyền (Delegation). Nếu bạn liên tục bắt gặp cùng một dạng lỗi kết hợp trên cùng một loại tác vụ, đó là một tín hiệu. Nó cho bạn biết loại tác vụ nào cần tái cấu trúc, tác vụ nào cần chia nhỏ hơn, và tác vụ nào bạn nên tự mình đảm nhận. Những quy luật bạn chẩn đoán được hôm nay sẽ định hình cách bạn ủy quyền cho AI vào ngày mai.
