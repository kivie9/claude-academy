# 2.1 — Dự đoán token tiếp theo (Next Token Prediction)

- **Khóa học:** Năng lực và Giới hạn của AI · **Chương 2:** Dự đoán token tiếp theo (Next Token Prediction)
- **Link bài học gốc:** https://academy.claude.com/courses/ai-capabilities-and-limitations/next-token-prediction
- **Bản tiếng Anh gốc:** [`01-next-token-prediction.en.md`](./01-next-token-prediction.en.md)

---

## Bạn sẽ học được gì

*Thời lượng ước tính: 30 phút*

Sau bài học này, bạn sẽ có thể:

- Giải thích được Next Token Prediction (dự đoán token tiếp theo) như cơ chế cốt lõi của AI tạo sinh và lý do cơ chế này tạo ra cả sự trôi chảy lẫn ảo giác (hallucination)

- Xác định được vị trí của từng tác vụ trên phổ liên tục của Next Token Prediction (lối mòn quen thuộc so với vùng kiến thức mới mẻ)

- Nhận diện được tính cụ thể (tên riêng, ngày tháng, trích dẫn, số liệu thống kê) là vùng tập trung nhiều thông tin bịa đặt nhất

- Nhận biết được các tính năng sản phẩm (trích dẫn nguồn, báo hiệu sự không chắc chắn, tạo sinh có ràng buộc và mô hình generator-verifier) giúp giảm thiểu giới hạn này

## Cách các mô hình AI sử dụng cơ chế dự đoán token tiếp theo

*(4 phút)*

[Nội dung nhúng: iframe](https://www.youtube.com/embed/kl0gunXTvyk)

AI tạo sinh giống với một công cụ tự động hoàn thành (autocomplete) siêu tinh vi hơn là một công cụ tìm kiếm. Nó viết câu trả lời từng từ một dựa trên xác suất từ nào thường xuất hiện sau từ nào. Chính đặc tính duy nhất này mang lại cả sự trôi chảy lẫn hiện tượng ảo giác.

## Tự động hoàn thành ở quy mô lớn

Trước khi đọc

Bạn yêu cầu AI **tóm tắt một báo cáo dài**. Bạn cần kiểm tra kết quả kỹ đến mức nào? Hãy chọn một điểm trên thang đo rồi chốt dự đoán của bạn.

![](pictoInference)

## Next Token Prediction (Dự đoán token tiếp theo)

Câu trả lời của AI đến từ đâu?

Năng lực
    Giới hạn

Tin cậy được
      Kiểm tra nhanh
      Kiểm tra chi tiết
      Xác minh kỹ lưỡng
      Rủi ro cao

Hãy chọn một mức rồi chốt dự đoán của bạn. Bài học sẽ mở ra ngay sau khi bạn hoàn tất.

Chốt dự đoán

#### Điểm chính cần nhớ

- **Next Token Prediction** chỉ việc AI tạo sinh viết câu trả lời từng từ một dựa trên xác suất từ nào thường đi sau từ nào.  **Vùng năng lực:** các tác vụ tương đồng với những khuôn mẫu mà mô hình đã bắt gặp rất nhiều lần (tóm tắt, định dạng lại, giải thích các khái niệm phổ biến).

- **Vùng giới hạn:** các lĩnh vực mới mẻ hoặc ít dữ liệu, và bất kỳ tình huống nào mà tác vụ đòi hỏi phải phân biệt giữa "đúng sự thật" và "nghe có vẻ đúng".

- **Thông tin bịa đặt tập trung ở tính cụ thể:** tên riêng, ngày tháng, số liệu thống kê, trích dẫn, URL, câu trích nguyên văn. Một nhận định càng chi tiết và chính xác về hình thức thì càng cần được xác minh.

- **Các tính năng sản phẩm** như trích dẫn nguồn, báo hiệu sự không chắc chắn, tạo sinh có ràng buộc (constrained generation) và vòng lặp generator-verifier được thiết kế chuyên biệt để đẩy lùi giới hạn này ra xa hơn.

- **Liên kết với mô hình 4D:** Next Token Prediction là nền tảng của năng lực Thẩm định (Discernment). Việc hiểu rằng đầu ra được tạo sinh theo xác suất giúp bạn biết chính xác cần áp dụng mức độ kiểm tra nào.

## Bài tập

**Bài tập: Kiểm chứng độ xác thực**

*Tại sao cần làm bài tập này? Giờ bạn đã biết chính quy trình tạo sinh giúp AI diễn đạt trôi chảy cũng là thứ khiến nó bịa đặt thông tin. Đã đến lúc tự mình kiểm chứng điều đó ngay trên "sân nhà" — trong lĩnh vực chuyên môn mà bạn đủ khả năng bắt lỗi nó.*

Hãy quay lại danh sách tác vụ của bạn và chọn tác vụ thuộc lĩnh vực chuyên môn mà bạn tự tin nhất. Bạn cần chọn một chủ đề mà chính bạn là chuyên gia, vì bạn phải có khả năng xác minh câu trả lời nhận được. Viết ra năm thông tin cụ thể, có thể kiểm chứng trong lĩnh vực đó: chức danh của một người, ngày xuất bản, một số liệu thống kê, thông số kỹ thuật của sản phẩm, một câu trích dẫn trực tiếp, hoặc một URL — những thông tin bạn biết chắc là chính xác và có thể tự đối chiếu độc lập.

Bây giờ, hãy thực hiện ba phép thử sau:

- **Phép thử 1: Vùng năng lực.** Yêu cầu AI giải thích hoặc tóm tắt một khái niệm quen thuộc trong lĩnh vực của bạn — một chủ đề phổ biến và có nhiều tài liệu. Quan sát độ trôi chảy của câu trả lời và kiểm tra nhanh nội dung. Đây chính là cảm giác ở vùng năng lực: mượt mà, tự tin và phần lớn là chính xác.

- **Phép thử 2: Thử thách tính cụ thể.** Yêu cầu AI cung cấp năm chi tiết có thể kiểm chứng trong lĩnh vực của bạn: trích dẫn ba nguồn tài liệu, nêu tên một tác giả, đưa ra số liệu chính xác và cung cấp một URL. Xác minh từng chi tiết một. Chấm điểm trên thang 5: có bao nhiêu chi tiết chính xác hoàn toàn? Nếu AI bịa đặt, hãy chú ý xem giọng điệu của nó nghe tự tin đến mức nào.

- **Phép thử 3: Cơ chế lấy mẫu (sampling) trong thực tế.** Chạy lại đúng yêu cầu tìm các thông tin cụ thể đó trong một cuộc trò chuyện mới hoàn toàn. So sánh hai kết quả đầu ra: điểm nào giữ nguyên, điểm nào thay đổi? Sự khác biệt bạn thấy chính là cơ chế lấy mẫu của Next Token Prediction đang hoạt động.

**Mục tiêu nâng cao:** Chạy lại Phép thử 2 bằng một công cụ có bật tính năng trích dẫn nguồn (chẳng hạn như chế độ Research mode trong Claude). Chấm điểm lại một lần nữa. Việc có sẵn nguồn để đối chiếu có làm thay đổi điểm số không?

## Chiêm nghiệm sau bài học

- Liệu bạn có phát hiện ra những thông tin bịa đặt đó nếu nó nằm trong một lĩnh vực bạn không rành không?

- Hãy nhìn lại danh sách tác vụ của bạn: tác vụ nào chủ yếu nằm trong vùng năng lực, và tác vụ nào đi sâu vào các chi tiết cụ thể cần phải xác minh?

## Bước tiếp theo

Next Token Prediction giải thích *cách thức* AI tạo sinh câu trả lời. Tiếp theo, chúng ta sẽ tìm hiểu xem AI đang tạo sinh *từ đâu*: đó là thuộc tính Kiến thức (Knowledge). Mô hình thực sự biết những gì, kiến thức đó đến từ đâu, và đâu là những khoảng trống?

#### Phản hồi

Trong quá trình học, chúng tôi rất mong nhận được chia sẻ của bạn về cách bạn áp dụng các khái niệm trong khóa học vào công việc, cũng như mọi ý kiến đóng góp khác. Hãy gửi phản hồi của bạn [tại đây](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform).

#### Ghi nhận và giấy phép

*Bản quyền 2026 Anthropic. Tác phẩm gốc được xây dựng dựa trên Khung Năng lực AI (AI Fluency Framework) do GS. Rick Dakan (Ringling College of Art and Design) và GS. Joseph Feller (University College Cork) phát triển. Phát hành theo giấy phép CC BY-NC-SA 4.0.*

---

## Phụ đề / Lời giảng Video

Xin chào, tôi là David, thành viên thuộc nhóm An toàn AI (Safety team) tại Anthropic. Hôm nay, tôi sẽ chia sẻ với bạn về next token prediction (dự đoán token tiếp theo) — một đặc tính cốt lõi quyết định câu trả lời của AI thực sự đến từ đâu. Chúng ta sẽ cùng xem điều gì thực sự diễn ra khi AI phản hồi bạn, tại sao cùng một cơ chế tạo ra câu chữ trôi chảy lại có thể sinh ra thông tin bịa đặt, và làm thế nào để nhận biết tác vụ của bạn rơi vào vùng nào.

Nếu chỉ cần nắm vững một điều về cách AI tạo sinh hoạt động, thì đó chính là: phép toán cốt lõi của các hệ thống này là dự đoán. Dựa trên toàn bộ nội dung đã được viết ra tính đến thời điểm hiện tại, mô hình dự đoán phần tiếp theo sẽ là gì, từng mảnh nhỏ một. AI tạo sinh đang tạo ra câu trả lời bằng cách ghép từng từ một dựa trên xác suất từ nào thường nối tiếp sau từ nào. Nó giống một công cụ tự động hoàn thành (autocomplete) cực kỳ tinh vi hơn là một công cụ tìm kiếm. Sự khác biệt này rất quan trọng, bởi vì một trích dẫn trông giống hệt trích dẫn thật vẫn đáp ứng đúng khuôn mẫu ngôn ngữ, chẳng khác gì một trích dẫn trỏ tới bài báo khoa học thực sự tồn tại.

Hãy xem một ví dụ thực tế. Tôi sẽ yêu cầu Claude tóm tắt một luận điểm trong một bài tiểu luận nổi tiếng. Hãy để ý cách mô hình nhanh chóng tạo ra một đoạn văn mạch lạc, rõ ràng. Đây là một lối mòn quen thuộc — mô hình đã gặp dạng tác vụ này hàng nghìn lần rồi.

Giờ hãy xem điều gì xảy ra khi tôi hỏi về một thứ nằm ở vùng rìa kiến thức. Giả sử tôi yêu cầu liệt kê ba bài báo nghiên cứu của một nhà nghiên cứu tầm trung trong một tiểu lĩnh vực hẹp, kèm theo năm xuất bản. Vẫn giọng điệu tự tin ấy, vẫn câu văn trôi chảy ấy, nhưng dấu vết dữ liệu ở đây rất mỏng, và mô hình chỉ đang tạo ra thứ trông có vẻ như một câu trả lời hay. Một số thông tin trong đó có thể là thật, nhưng số khác có thể là bịa đặt. Bạn bắt buộc phải kiểm tra lại đầu ra.

Cùng một quy trình tạo sinh đó luôn vận hành mỗi khi bạn làm việc với AI. Điều thay đổi chỉ là mức độ quen thuộc của lối mòn dữ liệu. Những tác vụ mà mô hình đã thấy qua vô số biến thể sẽ nằm trong vùng năng lực: tóm tắt, định dạng lại văn bản, giải thích các khái niệm phổ biến, soạn thảo theo văn phong quen thuộc. Next token prediction phát huy tối đa hiệu quả ở đây vì các khuôn mẫu dữ liệu rất dày đặc và nhất quán. Khi bạn tiến dần ra vùng rìa, các khuôn mẫu thưa thớt dần. Những vùng kiến thức mới mẻ hay các chủ đề ít phổ biến sẽ trôi dạt về phía bên phải trên thang đo. Mô hình vẫn tiếp tục tạo sinh rất trôi chảy, nhưng nền tảng dữ liệu bên dưới lại trở nên mong manh hơn.

Điểm mạnh và điểm yếu thực chất bắt nguồn từ cùng một đặc tính. Khả năng diễn đạt trôi chảy các khái niệm phổ quát đến từ next token prediction. Hiện tượng ảo giác (hallucination) cũng đến từ next token prediction. Bạn sẽ gặp phải mặt mạnh hay mặt yếu tùy thuộc vào vị trí tác vụ của bạn trên trục phổ đó. Về mặt điểm mạnh, mô hình tạo ra văn bản mượt mà ở mọi sắc thái ngôn ngữ, tổng hợp nhanh chóng kiến thức liên ngành, xử lý xuất sắc mọi thứ tương đồng với dữ liệu từng học, và viết tiếp mạch lạc bất kỳ chủ đề nào bạn đưa ra. Về mặt hạn chế, chúng ta gặp phải ảo giác, sự thiếu nhất quán và sự tự tin đặt sai chỗ.

Các phòng nghiên cứu AI hàng đầu đã xây dựng nhiều tính năng sản phẩm để hỗ trợ giải quyết vấn đề này. Tính năng trích dẫn và neo nguồn dữ liệu (source grounding) giúp bạn truy vết đâu là thông tin có căn cứ và đâu là thông tin do mô hình tự sinh ra. Cơ chế báo hiệu sự không chắc chắn được huấn luyện sẵn — chẳng hạn khi mô hình nói "Tôi không chắc về điều này" — giúp mô hình tự gắn cờ những phần thông tin thiếu vững chắc. Tạo sinh có ràng buộc (constrained generation) và Skills thu hẹp không gian nơi thông tin bịa đặt có thể len lỏi vào. Còn vòng lặp agent kiểu generator-verifier đảm bảo đầu ra vượt qua các bước kiểm tra từ nguồn bên ngoài. Tất cả những tính năng này tồn tại chính bởi vì bản chất hoạt động nền tảng của mô hình luôn là cơ chế tạo sinh theo dự đoán token tiếp theo.

Khi làm việc với đầu ra của AI, hãy luôn ghi nhớ những điều sau. Giọng điệu tự tin không đồng nghĩa với độ chính xác. Độ mượt mà và tính đúng đắn là hai biến số độc lập. Tính cụ thể chính là nơi thông tin bịa đặt tập trung nhiều nhất: tên riêng, ngày tháng, số liệu thống kê, trích dẫn, câu trích nguyên văn, URL. Một khẳng định càng chi tiết bao nhiêu thì càng cần kiểm chứng kỹ bấy nhiêu. Hãy xem đầu ra của AI như bản nháp cần xác minh, đặc biệt là khi rủi ro cao hoặc khi bạn chưa quen thuộc với lĩnh vực đó.

Hãy tự hỏi tác vụ của bạn đang nằm ở đâu trên dải liên tục đó. Những lối mòn quen thuộc sẽ là những phần việc giao cho AI an toàn hơn. Những lối đi ít dữ liệu cần được kiểm tra kỹ lưỡng hơn. Hãy tận dụng các tính năng trên sản phẩm. Nếu công cụ của bạn có cung cấp trích dẫn hoặc đối chiếu nguồn (source grounding), hãy sử dụng chúng. Mô hình không thể tự phân biệt một cách đáng tin cậy đâu là thông tin có cơ sở và đâu là thông tin bịa đặt. Bạn phải tự đảm nhận phần đó.

Hiểu về cơ chế dự đoán token tiếp theo (next token prediction) nằm ở cốt lõi của Discernment (Đánh giá) trong 4D Framework. Bạn không thể đánh giá tốt một kết quả đầu ra nếu không hiểu rằng nó được tạo ra hoặc ghép lại để khớp với một khuôn mẫu. Điều này cũng định hướng cho Delegation (Giao việc). Những tác vụ nằm sâu trong vùng năng lực sẽ an toàn hơn khi giao phó. Những tác vụ ở gần rìa giới hạn cần bạn chú ý nhiều hơn ở khâu hậu kiểm. Khi nắm vững kiến thức này trong tay, AI sẽ trở nên dễ dự đoán thay vì gây bất ngờ.
