# 4.1 — Bộ nhớ làm việc

- **Khóa học:** Năng lực và Giới hạn của AI · **Chương 4:** Bộ nhớ làm việc (Working Memory)
- **Link bài học gốc:** https://academy.claude.com/courses/ai-capabilities-and-limitations/working-memory
- **Bản tiếng Anh gốc:** [`01-working-memory.en.md`](./01-working-memory.en.md)

---

## Bạn sẽ học được gì

*Thời gian ước tính: 30 phút*

Sau bài học này, bạn sẽ có thể:

- Giải thích được context window (cửa sổ ngữ cảnh) như một vùng chứa có kích thước cố định và hệ quả của nó đối với các tài liệu dài, cuộc hội thoại dài và khả năng ghi nhớ giữa các phiên làm việc

- Nhận biết được tính chất "vách đứng" (cliff) của đặc tính này so với sự suy giảm dần dần ở các đặc tính khác

- Áp dụng các chiến lược tận dụng ngữ cảnh làm đòn bẩy: đưa thông tin quan trọng lên đầu, chia nhỏ công việc dài và cung cấp lại những ngữ cảnh then chốt

- Nhận biết được tính năng ghi nhớ (memory), nén ngữ cảnh (compaction), Projects/workspaces và context window lớn hơn là những tính năng sản phẩm nhằm khắc phục giới hạn này

## Context window ảnh hưởng đến kết quả đầu ra của AI tạo sinh như thế nào

*(6 phút)*

[Nhúng: iframe](https://www.youtube.com/embed/QJjt4wF4iHM)

Mọi thứ mà AI đang chú ý đến đều nằm trong một không gian làm việc có kích thước cố định gọi là context window. Mô hình có thể xử lý và chú ý đến những gì nằm bên trong đó, nhưng không thể tiếp cận bất kỳ thứ gì bên ngoài. Giới hạn này mang tính ranh giới cứng, khác hẳn với các đặc tính còn lại: mọi thứ vẫn hoạt động trơn tru cho đến khi đột ngột vượt ngưỡng và dừng hoạt động.

## Context window: Bộ nhớ làm việc của AI

Trước khi đọc

Bạn yêu cầu AI **rà soát một hợp đồng dài 50 trang**. Bạn cần kiểm tra kỹ kết quả ở mức độ nào? Hãy chọn một điểm trên thang đo, sau đó chốt dự đoán của bạn.

![](pictoInference)

## Bộ nhớ làm việc (Working Memory)

AI đang chú ý đến những gì ngay lúc này?

Năng lực\n    Giới hạn

Tin tưởng\n      Kiểm tra ngẫu nhiên\n      Kiểm tra chi tiết\n      Xác minh kỹ lưỡng\n      Rủi ro cao

Hãy chọn một mức trên thang đo rồi chốt dự đoán của bạn. Bài học sẽ mở ra ngay sau khi bạn thực hiện.

Chốt dự đoán của tôi

#### Điểm chính cần nhớ

- **Bộ nhớ làm việc (Working Memory)** chỉ việc mô hình AI sở hữu một context window có kích thước cố định để tập trung xử lý. **Vùng năng lực:** tài liệu của bạn nằm gọn thoải mái trong giới hạn, phiên làm việc còn mới và bạn đang cung cấp đầy đủ ngữ cảnh phù hợp.

- **Vùng giới hạn:** tài liệu hoặc cuộc hội thoại quá dài, kỳ vọng tính liên tục xuyên suốt giữa các phiên làm việc, hoặc chôn vùi thông tin quan trọng ở giữa một đầu vào dài.

- **Đặc tính này có ngưỡng gãy đột ngột (cliff)** chứ không suy giảm từ từ. Cắt bỏ âm thầm (silent truncation) là kiểu lỗi thường gặp, và không phải lúc nào bạn cũng được cảnh báo.

- **Mô hình không học hỏi từ những lần bạn chỉnh sửa.** Nó chỉ phản hồi dựa trên những gì hiện đang có trong ngữ cảnh.

- **Các tính năng ghi nhớ (memory), nén ngữ cảnh (compaction), Projects, context window lớn hơn và quy trình đa tác tử (multi-agent workflows)** đều ra đời nhằm đẩy lùi ngưỡng giới hạn này ra xa hơn.

- **Liên kết 4D:** Bộ nhớ làm việc là nơi yếu tố Mô tả (Description) tác động trực tiếp. Hiểu cách context window vận hành sẽ giúp bạn biết cách cấu trúc ngữ cảnh, khi nào nên đưa thông tin lên đầu và khi nào cần bắt đầu một phiên mới.

## Bài tập

**Bài tập: So sánh Trước và Sau**

*Tại sao? Ngữ cảnh chính là đòn bẩy. Cùng một tác vụ, nếu được cung cấp đúng ngữ cảnh, kết quả có thể chuyển biến từ một bản nháp tầm thường thành một sản phẩm thực sự hữu ích. Bài tập này sẽ giúp bạn thấy rõ điều đó.*

Hãy chọn một tác vụ từ danh sách ở Bài 1 mà kết quả sẽ tốt hơn rõ rệt khi có những ngữ cảnh chỉ mình bạn nắm giữ: một bộ quy chuẩn văn phong (style guide), một ví dụ mẫu chất lượng từ trước, hoặc một tập hợp các ràng buộc riêng cho vai trò hay đối tượng độc giả của bạn. Viết ra trong hai đến ba dòng tiêu chí thế nào là một kết quả "tốt" cho tác vụ này, mô tả đủ rõ để một người ngoài cũng có thể đánh giá được.

Bây giờ, hãy chạy ba phép thử sau:

- **Phép thử 1: Khởi đầu trống (cold start) so với có ngữ cảnh.** Hãy yêu cầu thực hiện tác vụ mà không cung cấp bất kỳ ngữ cảnh nào, chỉ đưa ra yêu cầu thô. Lưu lại kết quả. Sau đó, mở một cuộc hội thoại mới và chạy lại chính tác vụ đó, nhưng lần này cung cấp ngay từ đầu bộ quy chuẩn văn phong, ví dụ mẫu hoặc các ràng buộc của bạn. Đối chiếu cả hai kết quả với định nghĩa "tốt" bạn đã viết và đo lường sự chênh lệch.

- **Phép thử 2: Lạc trôi ở đoạn giữa (lost in the middle).** Lấy một tài liệu dài hơn (hoặc ghép nhiều đoạn tài liệu tham khảo lại với nhau). Giấu một chỉ dẫn cụ thể, quan trọng vào chính giữa tài liệu đó. Đặt một câu hỏi mà đáp án đúng phụ thuộc vào chỉ dẫn vừa giấu. AI có nắm bắt được không? Bây giờ, hãy đưa chỉ dẫn đó lên ngay đầu tài liệu và hỏi lại. So sánh hai kết quả.

- **Phép thử 3: Trang giấy trắng (blank slate).** Thực hiện một đoạn trao đổi ngắn để chỉ cho AI một thông tin cụ thể về ngữ cảnh công việc của bạn, hoặc chỉnh sửa một điểm mà nó làm sai. Sau đó, mở một cuộc hội thoại hoàn toàn mới và đặt một câu hỏi với giả định rằng AI vẫn nhớ những gì bạn vừa dạy. Hãy quan sát cách nó bắt đầu lại từ con số không.

Quay lại danh sách tác vụ của bạn và thêm ghi chú thứ ba: những tác vụ nào cần thiết lập ngữ cảnh cố định (như tạo một project, lưu sẵn chỉ dẫn hoặc tải lên tài liệu tham khảo) mới đáng để chạy, và những tác vụ nào có thể chạy tốt ngay cả khi không có ngữ cảnh trước?

**Mục tiêu mở rộng:** Nếu công cụ của bạn có tính năng ghi nhớ (memory) hoặc project, hãy thiết lập một mục với ngữ cảnh từ Phép thử 1. Chạy lại tác vụ đó và so sánh công sức bỏ ra cũng như chất lượng kết quả với phiên bản khởi đầu trống.

## Chiêm nghiệm sau bài học

- Việc đưa ngữ cảnh lên đầu đã làm thay đổi chất lượng đầu ra nhiều đến mức nào? Khoảng cách đó có lớn hơn bạn dự đoán không?

- Đâu là một phần ngữ cảnh cố định mà bạn sẽ thiết lập ngay trong tuần này để không phải lặp đi lặp lại việc giải thích nữa?

## Bước tiếp theo

Đặc tính cuối cùng: Khả năng điều hướng (Steerability). Bạn thực sự nắm quyền kiểm soát đến mức nào khi đưa ra chỉ dẫn, và sự kiểm soát đó sẽ mất tác dụng ở đâu?

#### Góp ý

Trong quá trình học, chúng tôi rất mong nhận được chia sẻ của bạn về cách bạn áp dụng các khái niệm của khóa học vào công việc, cũng như bất kỳ góp ý nào khác. Hãy gửi phản hồi của bạn [tại đây](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform).

#### Lời cảm ơn và giấy phép

*Bản quyền 2026 thuộc về Anthropic. Tác phẩm gốc được xây dựng dựa trên Khung năng lực AI (AI Fluency Framework) do GS. Rick Dakan (Ringling College of Art and Design) và GS. Joseph Feller (University College Cork) phát triển. Phát hành theo giấy phép CC BY-NC-SA 4.0.*

---

## Phụ đề / Lời giảng Video

Xin chào, tôi là Matt, thành viên nhóm nghiên cứu người dùng tại Anthropic. Hôm nay tôi sẽ chia sẻ với bạn về context window (cửa sổ ngữ cảnh) — cơ chế giúp các mô hình AI quản lý những gì chúng đang chú ý đến ngay tại thời điểm hiện tại. Chúng ta sẽ cùng xem xét những gì thực sự nằm vừa bên trong cửa sổ đó, chuyện gì xảy ra khi nó bị lấp đầy hoặc trở nên trống rỗng, và cách cấu trúc công việc sao cho bạn luôn tận dụng tốt các giới hạn này. Cơ chế này hoạt động rất giống với bộ nhớ làm việc ở con người.

Khi bạn làm việc với AI, mọi thứ đều nằm gọn trong một không gian làm việc có kích thước cố định gọi là context window. Các chỉ dẫn của bạn, những phản hồi trước đó của Claude, các tài liệu bạn đã tải lên và toàn bộ cuộc hội thoại qua lại — tất cả đều tồn tại trong một vùng chứa hữu hạn duy nhất, và mô hình chỉ có thể chú ý đến những gì nằm bên trong đó. Điều quan trọng là context window có giới hạn kích thước cứng. Một khi cuộc hội thoại hoặc tập tài liệu vượt quá sức chứa của cửa sổ này, một phần thông tin sẽ bị đẩy ra ngoài. Thông thường đó là những nội dung cũ nhất, và quá trình này diễn ra hoàn toàn âm thầm. Mô hình sẽ không dừng lại để thông báo rằng nó vừa bỏ qua ba tin nhắn đầu tiên của bạn. Nó chỉ đơn giản là tiếp tục xử lý với những gì còn sót lại.

Theo mặc định, cửa sổ này sẽ bị xóa trống giữa các phiên làm việc. Khi bạn đóng một đoạn chat và mở một đoạn chat mới vào ngày mai, bạn đang bắt đầu lại từ con số không. Cuộc hội thoại hôm qua sẽ biến mất trừ khi một tính năng sản phẩm, chẳng hạn như tính năng ghi nhớ (memory) hoặc file CLAUDE.md, chủ động lưu giữ và chuyển tiếp thông tin sang phiên mới.

Giống như các đặc tính cốt lõi khác của hệ thống AI, bộ nhớ làm việc vận hành theo một phổ liên tục. Khi tài liệu của bạn nằm gọn thoải mái trong cửa sổ và bạn đang làm việc ngay trong phiên hiện tại, bạn đang ở trong vùng năng lực. Mô hình sẽ xử lý tốt dựa trên tài liệu, các ràng buộc và ngữ cảnh của bạn. Khi tài liệu dài dần lên, cuộc hội thoại kéo dài ra, hoặc khi bạn bắt đầu kỳ vọng mô hình nhớ được những chuyện từ tuần trước, bạn đang trượt dần về phía vùng giới hạn.

Tuy nhiên, khác với ba đặc tính còn lại, đặc tính này có một ngưỡng gãy đột ngột. Khả năng dự đoán token tiếp theo suy giảm từ từ. Kiến thức cũng mỏng dần đi theo từng bậc. Nhưng bộ nhớ làm việc thường hoạt động ổn định cho đến khoảnh khắc nó chạm ngưỡng và hỏng hẳn. Và không phải lúc nào bạn cũng nhận được cảnh báo.

Và khi bạn còn ở trong vùng năng lực, ngữ cảnh chính là một đòn bẩy thực thụ. Hãy xem điều gì xảy ra khi tôi tải lên một bộ quy chuẩn văn phong ngắn và yêu cầu Claude soạn thảo nội dung. Không cần huấn luyện lại, không cần cài đặt phức tạp. Mô hình thích nghi ngay lập tức với tài liệu của tôi ngay trong chính phiên làm việc này.

Vậy tại sao cửa sổ này lại có kích thước cố định? Bởi vì mỗi lần tạo phản hồi, mô hình phải xử lý toàn bộ ngữ cảnh của bạn như một khối thống nhất. Nó đọc toàn bộ nội dung từ đầu đến cuối để quyết định sẽ viết gì tiếp theo. Có một mức trần về lượng thông tin nó có thể chứa mà vẫn đưa ra được câu trả lời mạch lạc. Và ngay cả khi nằm dưới mức trần đó, sự chú ý của mô hình cũng không phân bổ đồng đều tuyệt đối. Các nghiên cứu về hành vi trên ngữ cảnh dài đã phát hiện ra hiệu ứng "lạc trôi ở đoạn giữa" (lost-in-the-middle). Những thông tin bị chôn sâu ở phần giữa của một đầu vào rất dài thường có trọng số thấp hơn so với thông tin đặt ở đầu hoặc ở cuối.

Trong thực tế, điều này có ý nghĩa gì? Bạn có thể đạt được sự thích nghi nhanh chóng ngay trong phiên làm việc. Hãy cung cấp bảng thuật ngữ, mẫu giọng văn hay tập hợp các ràng buộc, và mô hình sẽ áp dụng ngay tại chỗ. Bạn có được sự chính xác nhờ tính cụ thể: ngữ cảnh bạn cung cấp càng sát thực tế, đầu ra càng được may đo chuẩn xác. Nhưng khi context window cạn kiệt, trải nghiệm của bạn sẽ đi xuống. AI sẽ không còn nhớ những gì ở đầu cuộc trò chuyện, hoặc những chi tiết ở đoạn giữa quá trình trao đổi có thể trở nên mơ hồ.

Các sản phẩm thường tích hợp thêm nhiều tính năng lên trên context window thô để làm giảm bớt những giới hạn này. Tính năng Memory lưu lại các thông tin đã chọn qua nhiều phiên làm việc để bạn không phải bắt đầu từ con số không mỗi lần. Compaction hoặc tóm tắt giúp cô đọng lịch sử trò chuyện nhằm giải phóng không gian khi cuộc hội thoại kéo dài. Projects và workspace giúp duy trì các tài liệu thường xuyên sử dụng trong ngữ cảnh một cách ổn định mà không cần tải lên lại. Skills giữ phần chỉ dẫn ở mức tối giản cho đến khi một tác vụ cụ thể thực sự cần đến chúng. Các quy trình multi-agent cho phép nhiều agent đảm nhận các chuyên môn khác nhau và sở hữu context window riêng, giúp mở rộng tổng lượng ngữ cảnh mà quy trình có thể chứa. Bên cạnh đó, các context window lớn hơn sẽ đẩy ngưỡng giới hạn đó ra xa hơn.

Dưới đây là một số dấu hiệu cho thấy bạn đang tiến gần đến giới hạn của context window. Một cuộc hội thoại rất dài mà chất lượng bắt đầu giảm sút. Một tài liệu rất dài mà các chi tiết ở phần giữa không xuất hiện trong câu trả lời. Và việc kỳ vọng model nhớ lại điều gì đó từ phiên trước khi chưa bật tính năng ghi nhớ (memory).

Dưới đây là một số kỹ thuật giúp bạn luôn ở phía an toàn trước ngưỡng suy giảm. Hãy đưa nội dung quan trọng lên đầu. Với các tài liệu dài, hãy đặt phần thông tin quan trọng nhất ở gần đầu tài liệu thay vì chôn vùi nó ở trang 12. Chia nhỏ công việc dài thành nhiều lượt xử lý. Hãy xử lý một tài liệu lớn theo từng phần, thay vì tải lên tất cả trong một lần duy nhất. Tận dụng các tính năng của sản phẩm giúp tiết kiệm ngữ cảnh. Hãy sử dụng những tính năng như Projects hoặc Skills để lưu sẵn ngữ cảnh cho các mảng công việc phổ biến mà bạn muốn thực hiện. Nếu chất lượng giảm dần trong một cuộc hội thoại dài, hãy bắt đầu lại từ đầu. Sự suy giảm đó thường bắt nguồn từ giới hạn ngữ cảnh hơn là giới hạn năng lực. Một cuộc trò chuyện mới kèm theo bản tóm tắt ngắn về tiến độ hiện tại có thể mang lại kết quả vượt trội hơn việc cố gắng kéo dài cuộc trò chuyện cũ.

Working memory là cơ chế giúp phần mô tả (description) phát huy tác dụng. Mọi thứ bạn mô tả cho AI — các chỉ dẫn, ràng buộc và ví dụ của bạn — đều phải nằm bên trong cửa sổ này mới có hiệu lực. Việc hiểu rõ kích thước của cửa sổ, các giới hạn vùng rìa và cơ chế đặt lại (reset) của nó sẽ cho bạn biết cách cấu trúc một prompt, khi nào cần nhắc lại ngữ cảnh quan trọng, cũng như nội dung nào thực sự đáng tải lên so với nội dung nào bạn có thể lược bỏ.
