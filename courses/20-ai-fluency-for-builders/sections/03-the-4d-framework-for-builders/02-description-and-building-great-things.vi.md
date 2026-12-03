# 3.2 — Mô tả & xây dựng những sản phẩm tuyệt vời

- **Khóa học:** AI Fluency dành cho Builders · **Chương 3:** Khung 4D dành cho Builders
- **Link bài học gốc:** https://academy.claude.com/courses/ai-fluency-for-builders/description-building-great-things
- **Bản tiếng Anh gốc:** [`02-description-and-building-great-things.en.md`](./02-description-and-building-great-things.en.md)

---

## Bạn sẽ học được gì

*Thời lượng ước tính: 45 phút*

Sau bài học này, bạn sẽ có thể:

- *Chuyển hóa nhu cầu người dùng thành chỉ dẫn chính xác cho AI bằng Chuỗi Mô tả (Description Chain)*

- *Nhận diện khi lỗi mô tả gây hiệu ứng dây chuyền và truy ngược về mắt xích đã đứt gãy*

- *Diễn đạt ý định thông qua các bài kiểm thử (test) cho AI biết chính xác kết quả thành công là gì*

## Mô tả những gì người dùng cần

*(5 phút)*

Phần lớn các khóa đào tạo AI chỉ dạy bạn cách viết prompt tốt hơn. Điều đó là cần thiết nhưng chưa đủ để xây dựng những sản phẩm xuất sắc. Bài học này phác họa trọn vẹn Chuỗi Mô tả (Description Chain): hành trình từ một nhu cầu ngổn ngang của con người thành chỉ dẫn chính xác mà AI có thể thực thi, trong đó người xây dựng đóng vai trò là người biên dịch ở mọi bước.

[Nhúng: iframe](https://www.youtube.com/embed/wotzFHTKQ9Q)

#### Điểm chính cần nhớ

- **Chuỗi Mô tả (Description Chain)** kết nối tiếng nói người dùng với yêu cầu sản phẩm, đặc tả kỹ thuật và chỉ dẫn cho AI. Prompt engineering chỉ là một mắt xích trong đó.

- **Người xây dựng là người biên dịch** ở mọi bước. AI không thể nghe được những điều người dùng không nói ra.

- **Code chạy được nhưng sản phẩm thì không** chính là lỗi mô tả. Hãy tìm xem mắt xích nào ở thượng nguồn đã bị đứt.

- **Test là hình thức mô tả chính xác nhất.** Một bài test đạt nhưng người dùng vẫn không hài lòng nghĩa là bạn đã mô tả sai ý định.

- Mỗi bước đều đòi hỏi **những phán đoán chuyên môn** mà giai đoạn trước chưa đưa ra thay cho bạn.

## Bài tập thực hành

### Dự án Thời gian chờ tại Phòng khám, Phần 2

Bạn sẽ tiếp tục ngay từ điểm dừng của bài học trước. Hãy lấy ra bản tóm tắt vấn đề (problem brief), kế hoạch ủy thác (delegation plan) và các bài kiểm thử chấp nhận (acceptance test) của bạn.

### Bước 1: Viết yêu cầu sản phẩm

Viết trong một đoạn văn. Hãy lấy nhu cầu người dùng từ bản tóm tắt vấn đề và định phạm vi thành những tiêu chí đo lường được. Mỗi tính từ bạn dùng phải tương ứng với một quyết định có thể bảo vệ được. Nếu bạn viết “nhanh”, hãy nêu rõ nhanh đến mức nào. Nếu bạn viết “đơn giản”, hãy mô tả cụ thể đơn giản có nghĩa là gì đối với một bệnh nhân đang tra cứu bằng điện thoại ngay tại bãi đỗ xe.

### Bước 2: Viết đặc tả kỹ thuật

Viết khoảng nửa trang. Hãy mô tả những gì sẽ được xây dựng và cấu trúc của nó. Gọi tên các thành phần và cách chúng giao tiếp với nhau. Ở bước này, hãy dùng AI theo chế độ hỗ trợ tăng cường (augmentation mode): chia sẻ yêu cầu sản phẩm của bạn, nhờ AI đề xuất phương án kỹ thuật, rồi phản biện lại bất kỳ điểm nào không phù hợp với các ràng buộc của bạn.

### Bước 3: Siết chặt các bài test

Xem lại các bài kiểm thử chấp nhận từ bài học trước. Viết lại sao cho mỗi bài test đều là một tiêu chí mà code có thể kiểm tra đạt hoặc không đạt. Bổ sung ít nhất hai trường hợp biên (edge case): điều gì xảy ra khi phòng khám đóng cửa, khi không có dữ liệu, và khi thời gian chờ bằng 0.

### Bước 4: Viết prompt cho AI và xây dựng sản phẩm

Viết các chỉ dẫn để biến bản đặc tả thành code chạy được. Đưa vào đầy đủ các ràng buộc, lựa chọn tech stack và các bài test của bạn. Sau đó, xây dựng phiên bản đầu tiên.

### Bước 5: Chạy thử nghiệm (Demo)

Tìm một người đồng hành đóng vai bệnh nhân đến phòng khám — họ đang có con nhỏ bị ốm và chỉ có mười phút. Đưa cho họ sản phẩm bạn vừa xây dựng và quan sát cách họ sử dụng. Đừng giải thích bất cứ điều gì. Cũng đừng hỗ trợ.

Các bài test có đạt không? Bệnh nhân có hài lòng không? Nếu hai câu trả lời đó không khớp nhau, bạn sẽ quay lại xem xét mắt xích nào trong chuỗi?

## Chiêm nghiệm sau bài học

- Bước chuyển đổi nào trong Chuỗi Mô tả mang lại cảm giác tự nhiên nhất với bạn? Bước nào bạn thường có xu hướng làm qua loa cho nhanh?

- Trong buổi demo dự án Phòng khám, khoảng cách lớn nhất giữa điều bạn dự định và trải nghiệm thực tế của người đóng vai bệnh nhân nằm ở đâu?

## Bước tiếp theo

Trong bài học tiếp theo, chúng ta sẽ chuyển từ năng lực mô tả (description) sang năng lực thẩm định (discernment). Bạn đã xây dựng xong sản phẩm và code đã chạy — câu hỏi tiếp theo là liệu sản phẩm đó có thực sự tốt hay không.

#### Góp ý

Trong quá trình học khóa học này, chúng tôi rất mong nhận được chia sẻ từ bạn về cách bạn áp dụng các khái niệm trong khóa học vào công việc, cũng như mọi góp ý khác. Hãy gửi phản hồi của bạn [tại đây](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform?usp=header).

#### Ghi nhận và giấy phép

*Bản quyền 2026 thuộc về Anthropic. Khóa học này được phát triển với sự hợp tác cùng CodePath, dựa trên Khung Năng lực Sử dụng AI (AI Fluency Framework) do GS. Rick Dakan (Ringling College of Art and Design) và GS. Joseph Feller (University College Cork) xây dựng. Phát hành theo giấy phép CC BY-NC-SA 4.0.*

---

## Phụ đề / Lời giảng Video

Ở học phần trước, bạn đã dành thời gian nghiêm túc để thấu hiểu vấn đề trước khi chạm vào bất kỳ công cụ nào. Bạn đã viết bản tóm tắt vấn đề. Bạn đã viết các bài kiểm thử chấp nhận. Bạn đã quyết định phần nào mình tự giữ lại và phần nào ủy thác cho AI. Nhưng giờ đây, bạn phải biến toàn bộ những thứ đó thành một thứ cụ thể — thứ mà AI thực sự có thể hành động dựa trên đó.

Phần lớn các chương trình đào tạo AI xem “Mô tả” (Description) đồng nghĩa với prompt engineering. Chúng ta sẽ tiếp cận nhiệm vụ này theo cách khác, bằng việc xem xét toàn bộ các khía cạnh của việc Mô tả giúp bạn giải quyết bài toán mà mình đã định nghĩa rõ ràng. Mô tả là một năng lực cấp cao có giá trị bền vững, tồn tại lâu dài hơn nhiều so với các mẹo vặt vốn có thể thay đổi từ model này sang model khác.

Hãy nhớ lại sáu năng lực trong bộ công cụ của người xây dựng. Trước khi triển khai, chúng ta phải xác định nhu cầu người dùng. Đây là bức tranh toàn cảnh: bốn bước gắn trực tiếp với các năng lực trong bộ công cụ của bạn, với người xây dựng đóng vai trò người biên dịch và là trung tâm của từng bước. Hãy cùng áp dụng ngay vào dự án bạn đang thực hiện.

Bước đầu tiên là tiếng nói người dùng (user voice). Đây là những gì một người thật sự thốt ra. Ví dụ: “Tôi muốn xem thời gian chờ trước khi đến phòng khám.” Hãy chú ý đến giọng điệu và cảm xúc đằng sau đó. Nó mang theo những bối cảnh mà người nói không nói thành lời: rằng họ đã phải chờ đợi hai tiếng đồng hồ rồi, họ đang có con nhỏ ngồi trong xe, và họ đang phân vân giữa phòng khám này với khoa cấp cứu ở đầu bên kia thành phố. Hãy dùng sự đồng cảm của chính bạn để kết nối và quan sát những điều chưa được người dùng nói ra.

Tiếng nói người dùng mới chỉ là nguyên liệu thô. Nó chân thực, nhưng chưa thể đem đi lập trình ngay được. Vì vậy, phần thứ hai là yêu cầu sản phẩm (product requirement). Đây là lúc bạn lấy nhu cầu thô đó của người dùng và thu gọn phạm vi thành thứ đo lường được. Chẳng hạn: bệnh nhân có thể xem thời gian chờ ước tính qua một trang web thân thiện với di động, được cập nhật mỗi năm phút. Bạn thấy mình vừa làm gì không? Bạn đã đưa ra các quyết định. Thân thiện với di động, chứ không phải một ứng dụng riêng. Ước tính, chứ không phải chính xác tuyệt đối. Cập nhật mỗi năm phút, chứ không phải theo thời gian thực. Mỗi lựa chọn đều là một phán đoán quan trọng bạn đưa ra dựa trên những gì bạn thấu hiểu được từ quá trình đồng cảm. Việc đảm bảo có các tiêu chí rõ ràng và cụ thể sẽ giúp AI làm tốt hơn công việc của mình khi bước vào giai đoạn triển khai.

Mảnh ghép thứ ba là đặc tả kỹ thuật (technical spec). Lúc này bạn đã thực sự bước vào giai đoạn xây dựng. Ví dụ: một ứng dụng web gọi API của phòng khám để lấy dữ liệu thời gian chờ, hiển thị bằng giao diện responsive và tự động làm mới theo chu kỳ năm phút. Mô tả đó có thể triển khai được ngay. Một kỹ sư hoàn toàn có thể đọc nó và bắt tay vào xây dựng. AI cũng vậy. Tuy nhiên, hãy lưu ý rằng nó vẫn còn những khoảng trống: dùng tech stack nào? Xử lý lỗi ra sao? Điều gì xảy ra khi API gặp sự cố?

Bước thứ tư là chỉ dẫn cho AI (AI instruction). Cụ thể, gắn với ngữ cảnh cùng các ràng buộc và các trường hợp biên (edge case) được định nghĩa rõ ràng. Stack bạn sử dụng và cấu trúc dữ liệu ra sao. Cần làm gì khi không có dữ liệu. Những bài test mà code phải vượt qua. Điều cốt yếu là bạn phải cung cấp cho AI những tiêu chí cụ thể để nó tự kiểm chứng. Điều này giúp AI làm việc hiệu quả hơn và duy trì chất lượng lâu hơn.

Đây là lý do tại sao điều này lại quan trọng. Những người xây dựng chịu khó suy nghĩ kỹ lưỡng để mô tả mọi khía cạnh của vấn đề sẽ thu được kết quả tốt nhất từ AI. Mô tả càng thấu đáo, đầu ra càng chất lượng. AI không thể nghe được những điều người dùng không nói ra. AI không thể tự quyết định rằng “ước tính” mới là yêu cầu phù hợp, bởi vì đưa ra thời gian chính xác tuyệt đối sẽ khiến nhân viên phòng khám áp lực vì bị ràng buộc vào con số đó. AI cũng không thể tự biết giao diện responsive lại quan trọng vì bệnh nhân đang tra cứu thời gian chờ ngay trên đường di chuyển. Chính bạn là người biết những điều đó. Nhiệm vụ của bạn là truyền tải trọn vẹn chúng khi mô tả những gì bạn cần cho AI.

Đôi khi quá trình chuyển ngữ này bị đứt gãy, và khi đó, bạn sẽ gặp một dạng thất bại rất đặc trưng: code vẫn chạy đúng, nhưng sản phẩm thì không dùng được. Các bài test có thể vượt qua hết, nhưng người dùng vẫn bực bội. Đó không phải là bug kỹ thuật, đó là lỗi mô tả, và nguyên nhân thường nằm ở các bước trước khi viết prompt.

Vì vậy, một phần lớn công việc của người xây dựng thực chất giống như điều tra truy vết. Khi thứ bạn tạo ra không đạt kỳ vọng, bạn phải lần ngược lại dấu vết. Đó có phải là lỗi thấu hiểu người dùng, khi ngay từ đầu bạn đã không thực sự lắng nghe điều họ cần? Hay là lỗi yêu cầu sản phẩm, khi bạn đã nghe đúng nhưng lại định phạm vi sai? Hay là lỗi đặc tả kỹ thuật, khi yêu cầu vốn dĩ đã đúng nhưng bước chuyển đổi sang kỹ thuật lại làm rơi rớt mất điều gì đó? Hay chỉ đơn giản là lỗi prompt, khi mọi thứ ở thượng nguồn đều đã vững chắc, chỉ là bạn chỉ dẫn cho AI chưa tốt?

Có thêm một ý tưởng nữa trước khi chúng ta bắt tay vào xây dựng. Các bài kiểm thử chấp nhận (acceptance test) từ học phần trước cũng là một dạng Mô tả — thậm chí có thể là dạng mạnh mẽ nhất. Một bài test được viết tốt là bản mô tả ý định không thể bị hiểu sai, bởi vì kết quả chỉ có đạt hoặc không đạt. Khi bạn đưa cho AI một bộ test kèm theo prompt, bạn không chỉ nói cho nó biết cần xây dựng cái gì, mà còn cho nó biết cách bạn sẽ đánh giá xem nó đã thành công hay chưa. Điều đó sẽ thay đổi hoàn toàn chất lượng kết quả bạn nhận lại.

Vậy trong học phần này, bạn sẽ viết các mô tả chi tiết cho AI cho dự án phòng khám của mình: yêu cầu sản phẩm, đặc tả kỹ thuật, các bài test, các prompt, rồi lần đầu tiên trong khóa học này, chúng ta sẽ bắt tay vào xây dựng. Bạn sẽ demo những gì mình xây dựng cho một người đóng vai bệnh nhân của phòng khám, và bạn sẽ đặt ra hai câu hỏi. Thứ nhất, bài test có đạt không? Và thứ hai, người dùng có hài lòng không? Nếu câu trả lời cho câu thứ nhất là có và câu thứ hai là không, thì đó không phải là thất bại. Đó chính là điều hữu ích nhất có thể xảy ra với bạn trong học phần này. Điều đó có nghĩa là bài test của bạn đã mô tả sai thứ cần kiểm tra, và giờ bạn biết chính xác phải xem lại ở đâu trong chuỗi quy trình.

Hãy bắt đầu thôi.
