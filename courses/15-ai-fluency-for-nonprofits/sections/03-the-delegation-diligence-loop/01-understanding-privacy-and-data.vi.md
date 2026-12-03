# 3.1 — Hiểu về quyền riêng tư và dữ liệu

- **Khóa học:** AI Fluency cho tổ chức phi lợi nhuận · **Chương 3:** Vòng lặp Delegation - Diligence (Ủy thác - Cẩn trọng)
- **Link bài học gốc:** https://academy.claude.com/courses/ai-fluency-for-nonprofits/understanding-privacy-and-data
- **Bản tiếng Anh gốc:** [`01-understanding-privacy-and-data.en.md`](./01-understanding-privacy-and-data.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Lưu ý về cài đặt quyền riêng tư của Claude
> Riêng đối với Claude, bạn có thể xem thông tin chi tiết về chính sách dữ liệu tại
> privacy.anthropic.com và
> trust.anthropic.com. Bạn có thể điều chỉnh
> cài đặt quyền riêng tư trực tiếp trong ứng dụng Claude, bao gồm việc từ chối cho phép
> sử dụng các cuộc hội thoại của bạn để huấn luyện mô hình. Các nhà cung cấp AI khác cũng nên có những tài nguyên
> tương tự—nếu không, đó có thể là một dấu hiệu đáng cảnh giác.

**Bạn sẽ học được gì**

*Thời lượng ước tính: 30 phút*

Sau bài học này, bạn sẽ có thể:

- Trình bày rõ các mối lo ngại về quyền riêng tư và đánh giá công cụ AI dựa trên chính sách xử lý dữ liệu

- Thực hành các chiến lược vệ sinh dữ liệu (data hygiene) để làm việc an toàn với thông tin nhạy cảm

## Hiểu về quyền riêng tư và dữ liệu

*(10 phút)*

[Embedded: iframe](https://www.youtube.com/embed/e-9J17_yo0c?si=0R4uiDPFrHr29gq5)

Video này giải đáp một trong những băn khoăn phổ biến nhất của các chuyên gia phi lợi nhuận về AI: quyền riêng tư dữ liệu. Bạn sẽ tìm hiểu điều gì thực sự xảy ra với dữ liệu bạn chia sẻ cho các công cụ AI, cách đánh giá mức độ bảo vệ quyền riêng tư của các nền tảng và gói dịch vụ khác nhau, cũng như cách chuẩn bị dữ liệu nhạy cảm để sử dụng AI an toàn.

#### Điểm chính cần nhớ

- **AI đặt ra những cân nhắc mới về quyền riêng tư—đặc biệt xoay quanh việc huấn luyện mô hình**: Một số hệ thống AI sử dụng dữ liệu đầu vào của bạn để huấn luyện các mô hình tương lai, nghĩa là các mẫu (pattern) từ dữ liệu của bạn có thể ảnh hưởng đến kết quả đầu ra sau này.

- **Mỗi công cụ có quy định khác nhau**: Công cụ AI miễn phí bạn dùng để lên ý tưởng chủ đề sự kiện không giống với tài khoản trả phí có chính sách lưu giữ dữ liệu nghiêm ngặt. Hãy chọn công cụ phù hợp với tác vụ—những công cụ có mức độ bảo vệ cao hơn cho phép bạn chia sẻ dữ liệu nhạy cảm an toàn hơn.

- **Sử dụng AI an toàn không phải là né tránh—mà là sử dụng có trách nhiệm**: Hãy áp dụng Nhận thức Vấn đề (Problem Awareness) và Nhận thức Nền tảng (Platform Awareness) trước khi bắt đầu một dự án mới. Thường thì bạn vẫn có thể khai thác tối đa lợi ích từ AI mà không cần chia sẻ thông tin nhạy cảm bằng cách chia nhỏ tác vụ thành từng phần

- **Bạn thường có thể loại bỏ hoàn toàn thông tin định danh**: Khi phân tích xu hướng hoặc quy luật, nhiều khả năng bạn không cần đến tên, thông tin liên hệ hay các PII (thông tin định danh cá nhân) khác. Hãy suy luận ngược từ mục tiêu thực tế của bạn để xác định dữ liệu nào mới thực sự cần thiết

- **Nếu có sự cố xảy ra, bạn vẫn có cách xử lý**: Xóa cuộc hội thoại, gửi yêu cầu xóa dữ liệu thông qua quy trình quyền riêng tư của nền tảng và tuân thủ các quy trình ứng phó của tổ chức bạn

#### Lưu ý về cài đặt quyền riêng tư của Claude

Riêng đối với Claude, bạn có thể xem thông tin chi tiết về chính sách dữ liệu tại [privacy.anthropic.com](https://privacy.anthropic.com) và [trust.anthropic.com](https://trust.anthropic.com). Bạn có thể điều chỉnh cài đặt quyền riêng tư trực tiếp trong ứng dụng Claude, bao gồm việc từ chối cho phép sử dụng các cuộc hội thoại của bạn để huấn luyện mô hình. Các nhà cung cấp AI khác cũng nên có những tài nguyên tương tự—nếu không, đó có thể là một dấu hiệu đáng cảnh giác.

## Bài tập 1: Đánh giá mức độ nhạy cảm của dữ liệu

*Bài tập này giúp bạn rèn luyện khả năng phán đoán xem dữ liệu nào an toàn để chia sẻ với các công cụ AI.*

**Phần I: Xem xét dữ liệu mẫu**

Hãy chọn một trong các tình huống sau phù hợp nhất với công việc của bạn:

- Một bảng tính lịch sử đóng góp của nhà tài trợ kèm tên, số tiền và thông tin liên hệ

- Các phản hồi khảo sát từ người tham gia chương trình bao gồm thông tin nhân khẩu học

- Một bản nháp báo cáo tài trợ chứa câu chuyện của người thụ hưởng và dữ liệu kết quả

**Phần II: Đánh dấu mức độ nhạy cảm**

Với tình huống bạn đã chọn, hãy xác định:

- Những trường hoặc phần nào chứa thông tin định danh cá nhân (PII)?

- Thông tin nào là thiết yếu cho phân tích bạn muốn thực hiện?

- Thông tin nào có thể loại bỏ hoặc ẩn danh mà không làm mất giá trị phân tích?

- Kịch bản tệ nhất nếu dữ liệu này bị lộ là gì?

**Phần III: Lên kế hoạch tiếp cận**

- Bạn sẽ xóa hoặc chỉnh sửa những gì trước khi chia sẻ với AI?

- Công cụ hoặc gói dịch vụ ở cấp độ nào sẽ phù hợp với mức độ nhạy cảm này?

- Bạn sẽ thực hiện những bước kiểm chứng nào sau khi nhận được phân tích từ AI?

## Bài tập 2: Thực hành vệ sinh dữ liệu

*Bài tập này hướng dẫn bạn từng bước chuẩn bị dữ liệu nhạy cảm thực tế để sử dụng AI an toàn.*

**Phần I: Chọn tài liệu của bạn**

Chọn một tài liệu thực tế từ công việc của bạn có chứa một số thông tin nhạy cảm (hoặc tạo một mẫu sát thực tế). Đó có thể là:

- Một báo cáo chương trình có thông tin chi tiết về khách hàng

- Một bản nháp thư trao đổi với nhà tài trợ có nhắc đến số tiền đóng góp cụ thể

- Biên bản cuộc họp có đề cập đến tên nhân viên hoặc tình nguyện viên

**Phần II: Làm sạch tài liệu**

Rà soát toàn bộ tài liệu và:

- Thay thế tên bằng mã định danh chung (Người A, Nhà tài trợ 1, v.v.)

- Xóa hoặc khái quát hóa thông tin vị trí địa lý nếu không thiết yếu

- Loại bỏ hoàn toàn thông tin liên hệ

- Cân nhắc xem các khoản tiền cụ thể có cần chính xác hay có thể chuyển thành khoảng giá trị

**Phần III: Thử nghiệm với AI**

Chia sẻ tài liệu đã làm sạch với AI và đặt một câu hỏi liên quan đến công việc của bạn. Hãy suy ngẫm:

- Việc xóa thông tin định danh có làm hạn chế khả năng hỗ trợ bạn của AI không?

- Bạn cần cung cấp thêm ngữ cảnh nào để bù đắp?

- Bạn có cảm thấy yên tâm với mức độ thông tin mình đã chia sẻ không?

## Chiêm nghiệm sau bài học

- Cách bạn cân nhắc về quyền riêng tư với AI so với cách bạn vốn suy nghĩ về các công cụ phần mềm khác (email, lưu trữ đám mây, CRM) như thế nào?

- Một thay đổi cụ thể bạn sẽ áp dụng vào cách chia sẻ dữ liệu với AI sau bài học này là gì?

## Bước tiếp theo

Trong bài học tiếp theo, chúng ta sẽ đưa các thực hành quyền riêng tư này vào áp dụng thực tế khi khám phá việc phân tích dữ liệu với AI—học cách phát hiện các quy luật, rút ra insight (nhận định chuyên sâu) và củng cố các chương trình của bạn mà vẫn bảo vệ an toàn cho thông tin nhạy cảm.

#### Góp ý

Trong quá trình học khóa này, chúng tôi rất mong nhận được chia sẻ từ bạn về cách bạn áp dụng các khái niệm của khóa học vào công việc cũng như bất kỳ góp ý nào bạn có. Hãy chia sẻ phản hồi của bạn [tại đây](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform?usp=header).

#### Ghi nhận và giấy phép

*Bản quyền 2025 thuộc về Anthropic và Giving Tuesday. Dựa trên Khung năng lực AI (AI Fluency Framework) do GS. Rick Dakan (Ringling College of Art and Design) và GS. Joseph Feller (University College Cork) phát triển. Phát hành theo giấy phép CC BY-NC-SA 4.0.*

---

## Phụ đề / Lời giảng Video

Trong video này, chúng ta sẽ đề cập đến một chủ đề mà rất nhiều người trong chúng ta đang quan tâm: quyền riêng tư dữ liệu và AI. Nếu bạn từng ngần ngại sử dụng AI vì lo lắng dữ liệu của mình sẽ đi đâu hoặc điều gì sẽ xảy ra với các thông tin nhạy cảm, chúng tôi rất trân trọng điều đó. Sự thận trọng ấy cho thấy bạn đang thực hiện rất nghiêm túc trách nhiệm đối với cộng đồng của mình.

Thực tế là không có một giải pháp chung nào phù hợp cho tất cả mọi trường hợp. Giống như bất kỳ cuộc thảo luận nào về bảo mật, luôn có những sự đánh đổi—những rủi ro bạn cần cân nhắc bên cạnh các lợi ích thiết thực cho đội ngũ của mình. Hy vọng của chúng tôi qua video này là giúp bạn hiểu rõ điều gì xảy ra với dữ liệu bạn chia sẻ cho AI, đặc biệt là khi đánh giá các gói dịch vụ và nền tảng khác nhau, đồng thời đối chiếu với những phần mềm khác mà bạn có thể đã quen sử dụng. Cuối cùng, bạn sẽ thấy mình được trang bị tốt hơn để sử dụng AI một cách hiệu quả và an toàn.

Trong các bài học trước, chúng ta đã nói về vòng lặp mô tả và nhận định (description discernment loop)—những năng lực nền tảng định hướng các tương tác hằng ngày của bạn với AI. Các vấn đề về quyền riêng tư chủ yếu nằm trong vòng lặp còn lại, vòng lặp thẩm định khi ủy thác (delegation diligence loop). Vòng lặp này dạy chúng ta cần cân nhắc kỹ lưỡng những tác vụ nào nên thực hiện cùng AI và ý thức rõ trách nhiệm của bản thân trong việc làm chủ kết quả từ đó. Nào, chúng ta cùng đi sâu vào chi tiết.

Điều gì xảy ra với dữ liệu bạn chia sẻ cho AI? Trước hết, hãy nhớ rằng mọi công cụ phần mềm bạn sử dụng—email, CRM hay phần mềm bảng tính—đều có quy định về xử lý dữ liệu: cách thức và nơi lưu trữ dữ liệu, thời gian lưu giữ, ai có quyền truy cập, và những yếu tố tương tự. Ngoại trừ một điểm khác biệt, bạn có thể đánh giá các công cụ AI tương tự như cách bạn đánh giá phần mềm thông thường.

Điểm ngoại lệ và cũng là mối quan tâm đặc thù đối với công cụ AI là liệu chúng có huấn luyện trên dữ liệu người dùng hay không. Một số điều khoản và điều kiện cho phép các công ty AI sử dụng dữ liệu đầu vào của bạn để huấn luyện mô hình, nghĩa là dữ liệu của bạn có thể ảnh hưởng đến các kết quả đầu ra trong tương lai. Điều quan trọng cần lưu ý là điều này hầu như không bao giờ có nghĩa là ai đó sẽ nhận được bản sao chính xác của dữ liệu bạn tải lên AI. Thay vào đó, nó có nghĩa là AI có thể học các quy luật từ dữ liệu của bạn, từ đó ảnh hưởng đến cách nó phản hồi những câu hỏi tương tự từ người dùng khác sau này. Điều này có thể làm lộ các chủ đề hoặc số liệu thống kê từ dữ liệu của tổ chức bạn, ngay cả khi không tái tạo lại nguyên văn câu chữ của bạn.

Yếu tố ủy thác (Delegation) xem xét mối lo ngại này và giúp chúng ta hiểu cách thức cũng như thời điểm phù hợp để làm việc với các công cụ AI. Nhận thức nền tảng (Platform awareness) cho chúng ta thấy rằng không phải mọi công cụ và gói dịch vụ đều giống nhau. Một số công ty huấn luyện trên dữ liệu người dùng, một số khác thì tuyên bố rõ ràng là không. Hầu hết sẽ xóa cuộc hội thoại của bạn sau một khoảng thời gian nhất định, và nhiều bên kết hợp tất cả các cơ chế trên, cung cấp các tùy chọn cài đặt và gói trả phí khác nhau với mức độ bảo vệ quyền riêng tư khác nhau. Điều này cũng áp dụng với các công cụ bên thứ ba có tích hợp tính năng AI, vì chúng có thể chuyển tiếp dữ liệu của bạn về cho nhà cung cấp AI tùy thuộc vào điều khoản sử dụng mà bạn đã đồng ý.

Khi cân nhắc sử dụng AI cho một tác vụ, điều quan trọng là bạn phải nắm rõ các chính sách nào được áp dụng cho mình. Công cụ AI an toàn nhất là công cụ không dùng dữ liệu người dùng để huấn luyện và có thời hạn lưu giữ dữ liệu rất ngắn, thường từ 30 ngày trở xuống. Với những công việc có độ nhạy cảm cao, việc thiết lập các lớp bảo vệ này rất đáng thực hiện. Còn với việc brainstorm (động não) đơn giản, điều này thường không cần thiết. Đối với Claude của Anthropic, bạn có thể xem thông tin chính sách dữ liệu tại privacy.claude.com và trust.anthropic.com, đồng thời điều chỉnh cài đặt quyền riêng tư ngay trong ứng dụng. Các công ty khác cũng cần có những nguồn thông tin tương tự. Nếu không có, đó có thể là một dấu hiệu đáng cảnh báo.

Nhận thức vấn đề (problem awareness) và phân công tác vụ (task delegation) giúp chúng ta biết cách chia nhỏ công việc thành các phần cấu thành, từ đó hiểu rõ đâu là việc AI có thể làm và đâu là việc con người nên đảm nhận. Rất nhiều trường hợp, bạn vẫn có thể tận dụng tối đa lợi ích của AI mà không phải mạo hiểm chia sẻ thông tin nhạy cảm. Tất cả chỉ đòi hỏi một chút lên kế hoạch trước.

Hãy cùng đi qua một tình huống thực tế. Tôi muốn chỉ cho bạn cách tiếp cận một công việc liên quan đến dữ liệu cực kỳ nhạy cảm — dạng dữ liệu mà chỉ một sai sót nhỏ cũng có thể gây ra tổn hại. Hãy hình dung bạn đang điều hành một ngân hàng thực phẩm phục vụ các gia đình trong cộng đồng. Bạn đã thực hiện một khảo sát với người thụ hưởng để tìm hiểu nhu cầu và trải nghiệm của họ khi tiếp cận dịch vụ. Bạn muốn phân tích dữ liệu này nhằm phát hiện các xu hướng nổi bật và cải thiện chương trình của mình. Đây chính xác là kiểu công việc mà AI có thể hỗ trợ vô cùng hiệu quả, nhưng đồng thời cũng đòi hỏi sự cẩn trọng cao độ. Nếu xảy ra sự cố rò rỉ làm ảnh hưởng đến bảo mật của dữ liệu này, hoặc nếu dữ liệu lọt vào tập huấn luyện (training set), bạn sẽ đứng trước nguy cơ làm lộ thông tin cá nhân của những nhóm người yếu thế.

Dữ liệu thô của bạn có thể bao gồm: họ tên, thông tin liên hệ, chi tiết về thu nhập hộ gia đình, tình trạng việc làm và câu trả lời cho các câu hỏi khảo sát. Vậy bạn sẽ tiếp cận công việc này như thế nào? Vòng lặp thẩm định khi phân công (delegation diligence loop) chính là lời giải.

Trước tiên, bạn có thể chia nhỏ tác vụ bằng cách áp dụng nhận thức vấn đề. Hãy tư duy phản biện: Bạn thực sự cần rút ra điều gì từ dữ liệu này? Có thể bạn sẽ tự mình đọc các câu chuyện riêng lẻ, còn khi làm việc với AI, mục tiêu của bạn nhiều khả năng là tìm ra các xu hướng chung trên toàn bộ nhóm người thụ hưởng. Hiểu rõ mục tiêu thực sự sẽ giúp bạn xác định chính xác những thông tin nào là thực sự cần thiết. Và trong trường hợp này, rõ ràng một trong những rủi ro lớn nhất — việc chia sẻ thông tin định danh cá nhân với AI — thực chất là hoàn toàn không cần thiết.

Trong tình huống này, bạn có thể nhận ra những thông tin chi tiết mình cần tìm hoàn toàn không đòi hỏi dữ liệu cá nhân. Tương tự, có thể bạn chỉ cần mã bưu chính (zip code) để phân tích theo khu vực địa lý và có thể loại bỏ mọi thông tin khác. Một lần nữa, nếu bạn đang dùng một model không huấn luyện trên dữ liệu người dùng, bạn có thể cân nhắc các quyết định này giống như khi cân nhắc đưa thông tin đó lên một công cụ đám mây khác. An toàn nhất là xóa các cột dữ liệu cá nhân trong bảng tính, nhưng bạn luôn nên suy luận ngược từ mục tiêu cuối cùng, kết hợp nhận thức nền tảng (platform awareness) và phân công tác vụ để đưa ra quyết định sáng suốt về rủi ro trong hoàn cảnh cụ thể của mình.

Giờ đây, ngay cả khi đã loại bỏ thông tin định danh, việc áp dụng nhận thức nền tảng khi lựa chọn công cụ AI vẫn là một thói quen tốt. Không phải công cụ AI nào và gói dịch vụ nào cũng phù hợp như nhau cho loại công việc này. Để phân tích dữ liệu có độ nhạy cảm cao, bạn cần một công cụ AI không huấn luyện trên dữ liệu đầu vào của bạn, có chính sách lưu giữ dữ liệu chặt chẽ, hoặc tốt hơn nữa là xóa ngay lập tức — hay còn gọi là không lưu giữ dữ liệu (zero data retention, viết tắt là ZDR).

Chúng ta thường dễ bấm bỏ qua phần điều khoản và điều kiện vì chúng dài dòng và đầy thuật ngữ pháp lý, nhưng trong trường hợp này, đọc kỹ chính là cách để bạn yên tâm rằng mình đã làm hết sức để giảm thiểu rủi ro. Bạn thậm chí có thể dán toàn bộ điều khoản, điều kiện và chính sách quyền riêng tư vào một cuộc trò chuyện với AI rồi đặt câu hỏi. Nếu làm vậy, hãy nhớ yêu cầu AI trích dẫn nguồn để bạn có thể đối chiếu lại văn bản gốc và kiểm chứng.

Trong quá trình làm việc với AI, khi sử dụng vòng lặp mô tả – đánh giá (description discernment loop) để tinh chỉnh kết quả, cuối cùng bạn sẽ có được một bản báo cáo hoàn chỉnh. Đây chính là lúc phần thẩm định (diligence) của vòng lặp phát huy vai trò. Hãy cân nhắc thẩm định tính minh bạch (transparency diligence): ai cần biết AI đã tham gia vào phân tích này và tham gia như thế nào? Đồng thời thực hiện thẩm định khi triển khai (deployment diligence), nghĩa là bạn đối chiếu các xu hướng tìm được với quan sát thực tế của chính mình. Bạn không chia sẻ kết quả phân tích nếu thiếu bối cảnh này, và nếu bạn viết hồ sơ xin tài trợ hoặc báo cáo dựa trên những nhận định đó, chính bạn là người chịu trách nhiệm về các tuyên bố ấy.

Hãy cùng tóm tắt lại. Nếu thiếu năng lực sử dụng AI (AI fluency), rất có thể bạn đã tải dữ liệu định danh lên một công cụ AI có huấn luyện và lưu giữ dữ liệu người dùng. Nhưng chỉ cần bỏ thêm vài phút, bạn đã giảm thiểu được rủi ro bằng cách chọn một công cụ an toàn hoặc thiết lập công cụ hiện tại an toàn hơn, đồng thời loại bỏ thông tin cá nhân khỏi dữ liệu. Quan trọng hơn cả, bạn vẫn hoàn thành trọn vẹn mục tiêu phân tích khảo sát của mình.

Đến đây, tôi biết một số bạn có thể đang tự hỏi: nhưng nếu mình lỡ mắc sai sót thì sao? Nếu mình vô tình chia sẻ thứ không nên chia sẻ thì phải làm gì? Chuyện này hoàn toàn có thể xảy ra, và việc biết trước các phương án xử lý là rất hữu ích. Nếu nhận ra mình đã chia sẻ nhầm thông tin vào nơi không phù hợp, có một vài bước bạn nên thực hiện ngay.

Thứ nhất, hãy xóa cuộc trò chuyện đó. Hầu hết các nền tảng AI đều cho phép bạn xóa từng cuộc trò chuyện khỏi lịch sử. Hãy tìm biểu tượng xóa hoặc thùng rác trong danh sách cuộc trò chuyện của bạn. Thứ hai, đối với những tình huống đặc biệt nhạy cảm, bạn có thể gửi yêu cầu xóa dữ liệu. Nhiều nhà cung cấp có quy trình riêng cho việc này. Với Claude, bạn có thể tìm thêm thông tin tại privacy.claude.com. Các nền tảng khác cũng thường liệt kê tùy chọn tương tự trong chính sách quyền riêng tư hoặc trung tâm trợ giúp. Thứ ba, hãy tuân thủ quy trình nội bộ của tổ chức. Nếu nơi làm việc của bạn có hướng dẫn về xử lý dữ liệu, hãy báo ngay cho người phụ trách phù hợp. Hãy xem công cụ AI giống như bất kỳ phần mềm nào khác bạn vẫn dùng: nếu lỡ gửi nhầm một email nhạy cảm cho sai người, bạn sẽ có các bước cần thực hiện. Ở đây cũng áp dụng nguyên tắc tương tự.

Hãy cùng khép lại bài học với ba điểm cốt lõi để bạn mang về áp dụng cho tổ chức của mình. Thứ nhất, dù AI có làm phát sinh những rủi ro mới về quyền riêng tư — đặc biệt liên quan đến việc huấn luyện mô hình — nhiều nguyên tắc nền tảng về bảo vệ dữ liệu vẫn giữ nguyên giá trị. Đừng chia sẻ những gì bạn không thể để lộ. Hãy gỡ bỏ thông tin định danh và chọn những công cụ có cơ chế bảo vệ quyền riêng tư tương xứng với mức độ nhạy cảm của dữ liệu. Bạn hiểu rõ dữ liệu của mình hơn ai hết, và thực tế bạn vốn đã quen đánh giá mức độ nhạy cảm đó mỗi khi cân nhắc giữa việc gửi email, nhắn tin mã hóa hay trao đổi trực tiếp.

Thứ hai, công cụ khác nhau thì quy tắc cũng khác nhau. Công cụ AI miễn phí mà bạn dùng để brainstorm chủ đề sự kiện không giống với tài khoản trả phí có các chính sách bảo vệ dữ liệu nghiêm ngặt. Hãy chọn công cụ phù hợp với từng tác vụ. Những công cụ có cơ chế bảo vệ tốt sẽ cho phép bạn chia sẻ dữ liệu nhạy cảm một cách an toàn hơn.

Và cuối cùng, như chúng ta đã thấy qua ví dụ này, sử dụng AI an toàn không có nghĩa là né tránh nó, mà là sử dụng một cách có trách nhiệm. Hãy chú ý cân nhắc nhận thức vấn đề, nhận thức nền tảng và phân công tác vụ trước khi bắt tay vào một dự án mới với AI.

Những nội dung này khá nặng và dễ gây rối, nhưng bạn đã thực hiện được bước quan trọng nhất: biết đặt câu hỏi. Đó chính là biểu hiện của việc sử dụng AI có trách nhiệm. Vấn đề không nằm ở việc phải có sẵn mọi câu trả lời, mà là biết cần kiểm tra điều gì trước khi bắt đầu và không ngừng học hỏi trong suốt quá trình.

Tiếp theo, chúng ta sẽ đi sâu vào cách làm việc thực tế với dữ liệu trong AI: tiến hành phân tích, phát hiện xu hướng và tạo ra những thông tin chi tiết giúp củng cố các chương trình của bạn.
