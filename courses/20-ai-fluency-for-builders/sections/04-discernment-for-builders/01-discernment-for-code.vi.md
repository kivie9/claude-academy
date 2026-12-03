# 4.1 — Năng lực đánh giá code

- **Khóa học:** AI Fluency dành cho Builders · **Chương 4:** Kỹ năng thẩm định (Discernment) dành cho Builders
- **Link bài học gốc:** https://academy.claude.com/courses/ai-fluency-for-builders/discernment-for-code
- **Bản tiếng Anh gốc:** [`01-discernment-for-code.en.md`](./01-discernment-for-code.en.md)

---

## Bạn sẽ học được gì

*Thời lượng ước tính: 30 phút*

Sau bài học này, bạn sẽ có thể:

- *Đánh giá sản phẩm do AI tạo ra qua năm lăng kính: tính đúng đắn, chất lượng, mức độ phù hợp, trải nghiệm và tính trách nhiệm*

- *Nâng tiêu chuẩn chất lượng vượt qua mức "chạy được" bằng cách nhận diện các kiểu lỗi đặc thù của sản phẩm do AI xây dựng*

- *Phát hiện sớm những điểm mù kỹ thuật dễ đoán của AI trước khi sản phẩm lên môi trường production*

## Năng lực đánh giá code

*(5 phút)*

Khi AI có thể dựng xong một sản phẩm chạy được chỉ trong vài phút, "chạy được" không còn là thước đo đủ tốt nữa. Bạn sẽ tìm hiểu những điểm mà sản phẩm do AI xây dựng thường thất bại, các điểm mù kỹ thuật chỉ lộ ra trên môi trường production chứ không phải lúc phát triển, và cách rèn luyện gu thẩm định mà AI không có.

[Nhúng: iframe](https://www.youtube.com/embed/7J2-HzHs4c8)

Năm lăng kính đánh giá (Discernment)

Lăng kính 1 rất dễ kiểm chứng — chỉ cần chạy thử là thấy. Đến Lăng kính 5, bạn sẽ phải tự đưa ra những phán đoán mà AI không thể làm thay bạn.

Lăng kính 1: Tính toàn vẹn chức năng
Lăng kính 2: Mức độ sẵn sàng cho production
Lăng kính 3: Mức độ phù hợp với bài toán
Lăng kính 4: Chất lượng trải nghiệm
Lăng kính 5: Tác động có trách nhiệm

Lăng kính 1

Tính toàn vẹn chức năng

Nó có hoạt động đúng không?

✓ Tạo ra kết quả chính xác với dữ liệu đầu vào thực tế, không chỉ với dữ liệu thử nghiệm

Lỗi phổ biến của AI

Code vượt qua các unit test nhưng lại hỏng khi gặp dữ liệu thực tế mà prompt chưa từng đề cập

#### Điểm chính cần nhớ

- **Code chạy được vẫn có thể thất bại.** Đầu ra mặc định của AI về mặt kỹ thuật có thể đầy đủ, nhưng thường đi lệch khỏi mục tiêu thực sự.

- **AI có những điểm mù dễ đoán** về xử lý đồng thời (concurrency), bảo mật và mọi vấn đề chỉ phát sinh khi hệ thống mở rộng quy mô.

- **Gu thẩm định là kỹ năng của người xây dựng sản phẩm.** AI tạo ra thứ chạy được; biến nó thành thứ đáng dùng là trách nhiệm của bạn.

## Bài tập

### Kiểm thử người dùng cho dự án Clinic

Hãy đưa bản dựng của bạn cho một người bạn đồng hành đóng vai bệnh nhân hoặc quản trị viên phòng khám dùng thử — không giải thích, không trợ giúp. Quan sát xem họ lúng túng ở đâu, bỏ qua phần nào và mong muốn tính năng gì mà bạn chưa từng xây dựng. Ghi lại ba điểm bạn sẽ thay đổi và xác định xem mỗi điểm thuộc lăng kính nào.

## Chiêm nghiệm sau bài học

- Trong năm lăng kính trên, bạn thường áp dụng tự nhiên những lăng kính nào và phải tự nhắc mình kiểm tra những lăng kính nào?

- Khi AI tạo ra kết quả chưa đủ tốt, phản xạ đầu tiên của bạn là gì: tự tay sửa lại hay mô tả yêu cầu rõ ràng hơn?

## Bước tiếp theo

Bạn vừa kiểm thử sức chịu đựng của công cụ Clinic Wait Time Checker qua những lăng kính mình thường bỏ qua. Tiếp theo, bạn sẽ nhìn nhận chính công cụ này qua một lăng kính khác: cảm giác thực tế khi sử dụng nó như thế nào?

#### Góp ý

Trong quá trình học khóa học này, chúng tôi rất mong nhận được chia sẻ từ bạn về cách bạn áp dụng các khái niệm đã học vào công việc, cũng như bất kỳ góp ý nào bạn muốn gửi gắm. Hãy chia sẻ phản hồi của bạn [tại đây](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform?usp=header).

#### Ghi nhận và giấy phép

*Bản quyền 2026 Anthropic. Khóa học này được phát triển với sự hợp tác của CodePath, dựa trên Khung năng lực sử dụng AI (AI Fluency Framework) do GS. Rick Dakan (Ringling College of Art and Design) và GS. Joseph Feller (University College Cork) xây dựng. Phát hành theo giấy phép CC BY-NC-SA 4.0.*

---

## Phụ đề / Lời giảng Video

Giờ bạn đã dùng AI xây dựng được một sản phẩm rồi. Nó chạy được. Các bài test đều vượt qua. Nhưng rồi sao nữa?

Hãy nghĩ về dự án mà chúng ta đang xây dựng. Liệu nó có xử lý được tình huống thời gian chờ dự kiến của một bệnh nhân đột ngột nhảy từ 10 phút lên 90 phút không? Nó có tính đến và giải quyết được các nhu cầu khác nhau của từng bệnh nhân không? Nó có vô tình mang theo những thiên kiến lịch sử từ dữ liệu sẵn có không? Một sản phẩm chạy được và một sản phẩm tốt không phải lúc nào cũng giống nhau. Và khi AI có thể tạo ra một sản phẩm chạy được chỉ trong vài phút, khả năng phân biệt được hai điều đó trở thành kỹ năng giá trị nhất của bạn.

Học phần này cung cấp cho bạn một khung tư duy cho sự phán đoán đó: năm lăng kính và năm câu hỏi cần đặt ra với bất kỳ thứ gì do AI xây dựng.

Lăng kính đầu tiên là tính toàn vẹn chức năng. Nó có thực sự hoạt động đúng không? Bug, lỗi, lỗ hổng bảo mật. Đây là điểm mà hầu hết các buổi review code thường dừng lại. Điều này là cần thiết, nhưng còn lâu mới đủ.

Trong dự án ví dụ của chúng ta, AI đã viết logic ổn để hiển thị thời gian chờ, nhưng nó có tính đến mức độ ưu tiên của bệnh nhân không? Còn trường hợp các điểm dữ liệu mâu thuẫn nhau thì sao, làm sao xác định nên hiển thị giá trị nào? Khi xây dựng, hãy cân nhắc đầy đủ các loại kiểm thử chức năng: unit test, integration test, regression test, các edge case (trường hợp biên) và kiểm thử end-to-end.

Và đây là một thói quen rất quan trọng. AI nên viết test song song với code, chứ không phải viết sau. Khi viết prompt, hãy yêu cầu AI tạo các test case ngay trong cùng một lượt, rồi thiết lập các điểm kiểm tra định kỳ. Một bộ test chưa từng được chạy không phải là lưới an toàn; nó chỉ tạo ra cảm giác an tâm giả tạo.

Lăng kính thứ hai là mức độ sẵn sàng cho production. Nó có thực sự vận hành tốt không? Hiệu năng, khả năng mở rộng, độ tin cậy — điều gì sẽ xảy ra khi hệ thống chịu tải cao? Điều gì xảy ra khi hàng trăm người cùng làm mới trang một lúc?

AI có những điểm mù khá rõ ở khía cạnh này. Vậy bạn kiểm chứng điều đó trong quy trình xây dựng như thế nào? Có vài bước cụ thể: yêu cầu AI tự kiểm thử sức chịu đựng (stress test) đối với đầu ra của chính nó, bảo nó tạo ra các kịch bản thực tế trên môi trường production và kiểm tra xem code xử lý ra sao. Hãy hỏi thẳng: "Đoạn code này đang đưa ra những giả định nào về môi trường production?" Bạn sẽ phát hiện ra những vấn đề bị bỏ sót ở lượt đầu tiên.

Trong dự án của bạn, code có tính đến trường hợp một lời gọi API mất thêm tận năm giây mới phản hồi không? Giao diện lúc đó có bị đơ, hiển thị dữ liệu cũ hay xử lý lỗi một cách êm đẹp? AI không tự nghĩ đến chuyện đó đâu. Phần đó nằm ở bạn.

Lăng kính thứ ba là mức độ phù hợp với bài toán. Đó có phải là thứ thực sự cần làm không? Nó có giải quyết đúng vấn đề thực tế của người dùng, hay chỉ giải quyết vấn đề mà người dùng tưởng mình đang gặp? Hai thứ đó có thể khác nhau, như bạn đã thấy ở bài học trước.

Bệnh nhân hỏi về thời gian chờ, và xét trên bề mặt, AI có thể dựng ngay màn hình hiển thị thời gian chờ ước tính. Nhưng điều bệnh nhân thực sự cần biết là liệu có bác sĩ nhi khoa nào rảnh trong 20 phút tới hay không, để họ đánh giá xem cơn sốt của con mình có nguy kịch không. AI đã giải quyết đúng vấn đề được nêu ra, nhưng bạn cần kiểm tra xem đó có phải là vấn đề cốt lõi thực sự hay không.

Lăng kính thứ tư là chất lượng trải nghiệm. Sản phẩm có thực sự tốt không? Trải nghiệm có rõ ràng, trực quan và dễ tiếp cận không?

AI không có gu thẩm mỹ hay sự tinh tế, nó chỉ có các khuôn mẫu (pattern). Nó sẽ tạo cho bạn một giao diện tạm ổn về mặt chức năng nhưng chẳng ai muốn dùng. Với một công cụ theo dõi thời gian chờ ở phòng khám, đó không chỉ là vấn đề thẩm mỹ mà còn là vấn đề an toàn cho bệnh nhân. Với vai trò người xây dựng sản phẩm, bạn cần nhận ra điều này và chuyển hóa nó thành những điểm cụ thể có thể chỉnh sửa được. Chúng ta sẽ nói sâu hơn về Đánh giá trải nghiệm (Experience Discernment) ở bài học tiếp theo.

Lăng kính thứ năm là tác động có trách nhiệm. Sản phẩm có trách nhiệm không? Có thiên kiến, rủi ro quyền riêng tư hay hệ quả ngoài ý muốn nào không? Nó có thể gây hại cho ai? Nó đang ngầm giả định điều gì về người dùng mà thực tế có thể không đúng?

Hãy nhìn lại công cụ ước tính thời gian chờ tại phòng khám. Thuật toán ước tính thời gian chờ có được huấn luyện trên dữ liệu lịch sử không? Nếu dữ liệu đó phản ánh những thiên kiến sẵn có — chẳng hạn sự bất bình đẳng mang tính hệ thống khiến một số nhóm nhân khẩu học phải chờ lâu hơn — thì mô hình có thể tái tạo lại chính khuôn mẫu đó. Nó sẽ không tự cảnh báo mà chỉ hiển thị một con số.

Hãy xây dựng các rào chắn an toàn (guardrails). Yêu cầu AI chỉ ra các thiên kiến tiềm ẩn ngay trong quá trình xây dựng. Và quan trọng nhất là luôn đặt câu hỏi với mọi giả định.

Hầu hết các chương trình đào tạo kỹ thuật thường dừng lại ở hai lăng kính đầu tiên, nhưng người xây dựng sản phẩm cần cả năm lăng kính. Và khi bắt đầu áp dụng chúng, bạn sẽ nhận ra một điều: những vấn đề lớn nhất hầu như không bao giờ nằm ở Lăng kính 1. AI rất giỏi viết ra đoạn code chạy được, nhưng nó cần sự giám sát của bạn để tạo nên một sản phẩm thực sự có giá trị.

Thêm một điều nữa: khi bạn phát hiện ra thứ gì đó chưa đủ tốt, hãy để ý phản xạ của chính mình. Bạn xắn tay vào tự sửa, hay quay lại mô tả rõ hơn điều mình cần? Không có cách nào là sai cả, nhưng thói quen đó sẽ cho bạn thấy cách bạn đang làm việc cùng AI, và liệu bạn đang rèn luyện năng lực đánh giá (Discernment) hay chỉ đơn thuần là tạo ra sản phẩm.

Được rồi, đã đến lúc áp dụng những lăng kính này vào thực tế. Bắt đầu thôi!
